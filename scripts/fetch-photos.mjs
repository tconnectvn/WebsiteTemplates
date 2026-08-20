// Downloads royalty-free, industry-specific photos into /public/static/photos
// and writes src/data/photos-manifest.json. The app reads only the local files
// at runtime, so production/Docker stays fully offline.
//
// Providers (auto-selected):
//   PEXELS_API_KEY set     -> Pexels API      (royalty-free, Pexels License)
//   UNSPLASH_ACCESS_KEY    -> Unsplash API     (royalty-free, Unsplash License)
//   otherwise              -> loremflickr      (keyless, Flickr Creative Commons)
//
// Usage:
//   npm run photos                 # fetch everything (skips already-downloaded)
//   node scripts/fetch-photos.mjs --force        # re-download
//   node scripts/fetch-photos.mjs --only fashion,cafe   # subset by slug
//   node scripts/fetch-photos.mjs --roles hero,tile-1   # subset of roles
import { mkdir, writeFile, stat } from "node:fs/promises";
import { fileURLToPath } from "node:url";
import { dirname, join } from "node:path";
import { industries, ROLES, ROLE_SIZE } from "./image-targets.mjs";

const __dirname = dirname(fileURLToPath(import.meta.url));
const PHOTOS_DIR = join(__dirname, "..", "public", "static", "photos");
const MANIFEST = join(__dirname, "..", "src", "data", "photos-manifest.json");

const args = process.argv.slice(2);
const has = (f) => args.includes(f);
const val = (f) => {
  const i = args.indexOf(f);
  return i >= 0 ? args[i + 1] : undefined;
};
const FORCE = has("--force");
// Re-fetch ONLY the generic fallback images (those whose pixel size exactly matches
// the requested role size = a Picsum/loremflickr fallback), keeping real photos.
// Run this repeatedly (spaced out) to accumulate on-topic images past rate limits.
const RETRY_FALLBACKS = has("--retry-fallbacks");
const ONLY = val("--only")?.split(",").map((s) => s.trim());
const ROLE_FILTER = val("--roles")?.split(",").map((s) => s.trim());
const CONCURRENCY = Number(val("--concurrency") ?? 8);

// Minimal JPEG dimension reader (SOF marker) so we can tell a real photo from a
// fixed-size fallback without any dependency.
function jpegSize(buf) {
  if (buf.length < 4 || buf[0] !== 0xff || buf[1] !== 0xd8) return null;
  let i = 2;
  while (i < buf.length - 8) {
    if (buf[i] !== 0xff) { i++; continue; }
    const m = buf[i + 1];
    if (m >= 0xc0 && m <= 0xcf && m !== 0xc4 && m !== 0xc8 && m !== 0xcc) {
      return [buf.readUInt16BE(i + 7), buf.readUInt16BE(i + 5)];
    }
    i += 2 + buf.readUInt16BE(i + 2);
  }
  return null;
}

// Load API keys from .env.local if present, so you never have to paste a key on
// the command line. Put `PEXELS_API_KEY=...` (or `UNSPLASH_ACCESS_KEY=...`) there.
try {
  const { readFileSync } = await import("node:fs");
  const env = readFileSync(join(dirname(fileURLToPath(import.meta.url)), "..", ".env.local"), "utf8");
  for (const line of env.split("\n")) {
    const m = line.match(/^\s*([A-Z0-9_]+)\s*=\s*(.+?)\s*$/);
    if (m && !process.env[m[1]]) process.env[m[1]] = m[2].replace(/^["']|["']$/g, "");
  }
} catch {
  /* no .env.local — fine */
}

const PEXELS_KEY = process.env.PEXELS_API_KEY;
const UNSPLASH_KEY = process.env.UNSPLASH_ACCESS_KEY;
// Provider priority: Pexels/Unsplash (need a free key, best + on-topic) → the
// `--source` flag → Picsum (keyless, clean, no watermark, but generic imagery).
// Openverse is available via --source openverse but is often Cloudflare-gated.
const SOURCE = val("--source");
const PROVIDER = PEXELS_KEY ? "pexels" : UNSPLASH_KEY ? "unsplash" : SOURCE || "wikimedia";

const roles = ROLE_FILTER ?? ROLES;
const targets = industries.filter((i) => !ONLY || ONLY.includes(i.slug));

function seedNum(str) {
  let h = 2166136261;
  for (let i = 0; i < str.length; i++) {
    h ^= str.charCodeAt(i);
    h = Math.imul(h, 16777619);
  }
  return (h >>> 0) % 100000;
}

// Descriptive UA (Wikimedia policy) + a small sleep helper for backoff.
const OV_HEADERS = { "User-Agent": "WebTemplateLibrary/1.0 (local demo asset fetch; contact: demo@localhost)" };
const sleep = (ms) => new Promise((r) => setTimeout(r, ms));
const ovCache = new Map(); // slug -> Promise<string[]>
function openverseUrls(ind) {
  if (!ovCache.has(ind.slug)) {
    ovCache.set(
      ind.slug,
      (async () => {
        const url = `https://api.openverse.org/v1/images/?q=${encodeURIComponent(ind.keyword)}&page_size=24&mature=false&size=large&license_type=commercial`;
        const res = await fetch(url, { headers: OV_HEADERS });
        if (!res.ok) throw new Error(`openverse ${res.status}`);
        const data = await res.json();
        return (data.results || [])
          .filter((r) => r.url)
          .sort((a, b) => (b.width || 0) * (b.height || 0) - (a.width || 0) * (a.height || 0))
          .map((r) => r.url);
      })().catch((e) => {
        ovCache.delete(ind.slug); // allow a later retry
        throw e;
      }),
    );
  }
  return ovCache.get(ind.slug);
}

// Wikimedia Commons: keyless keyword search, real photos, no watermark. One
// cached search per industry; returns resized thumbnail URLs on upload.wikimedia.
const wikiCache = new Map(); // slug -> Promise<string[]>
function wikimediaUrls(ind) {
  if (!wikiCache.has(ind.slug)) {
    wikiCache.set(
      ind.slug,
      (async () => {
        const api =
          "https://commons.wikimedia.org/w/api.php?action=query&generator=search" +
          `&gsrsearch=${encodeURIComponent(ind.keyword)}&gsrnamespace=6&gsrlimit=20` +
          "&prop=imageinfo&iiprop=url|size|mime&iiurlwidth=1600&format=json";
        const res = await fetch(api, { headers: OV_HEADERS });
        if (!res.ok) throw new Error(`wikimedia ${res.status}`);
        const data = await res.json();
        const pages = Object.values(data.query?.pages || {});
        return pages
          .map((p) => p.imageinfo && p.imageinfo[0])
          .filter((i) => i && /jpe?g|png/i.test(i.mime) && (i.width || 0) >= 800)
          .sort((a, b) => (b.width || 0) * (b.height || 0) - (a.width || 0) * (a.height || 0))
          .map((i) => i.thumburl)
          .filter(Boolean);
      })().catch((e) => {
        wikiCache.delete(ind.slug);
        throw e;
      }),
    );
  }
  return wikiCache.get(ind.slug);
}

// Pexels: one search per industry (cached) so a 385-image run stays well under
// the free-tier 200 requests/hour limit (35 searches total).
const pexelsCache = new Map(); // slug -> Promise<string[]>
function pexelsUrls(ind) {
  if (!pexelsCache.has(ind.slug)) {
    pexelsCache.set(
      ind.slug,
      (async () => {
        const res = await fetch(
          `https://api.pexels.com/v1/search?query=${encodeURIComponent(ind.keyword)}&per_page=24&page=1`,
          { headers: { Authorization: PEXELS_KEY } },
        );
        if (!res.ok) throw new Error(`pexels ${res.status}`);
        const data = await res.json();
        return (data.photos || []).map((p) => p.src.large2x ?? p.src.large).filter(Boolean);
      })().catch((e) => {
        pexelsCache.delete(ind.slug);
        throw e;
      }),
    );
  }
  return pexelsCache.get(ind.slug);
}

// Fallback when the main provider misses: Picsum (clean, no watermark). We prefer
// this over loremflickr so a failed image is never watermarked — just generic.
function fallbackUrl(ind, role) {
  const [w, h] = ROLE_SIZE[role] ?? [800, 800];
  return `https://picsum.photos/seed/${ind.slug}-${role}-${seedNum(ind.slug + role)}/${w}/${h}`;
}

// Returns a downloadable image URL for one (industry, role, index).
async function resolveUrl(ind, role, idx) {
  const [w, h] = ROLE_SIZE[role] ?? [800, 800];
  const query = ind.keyword;

  if (PROVIDER === "wikimedia") {
    const urls = await wikimediaUrls(ind);
    if (!urls.length) throw new Error("wikimedia: no results");
    return urls[idx % urls.length];
  }

  if (PROVIDER === "picsum") {
    // Keyless, curated, watermark-free — but generic (not industry-specific).
    // Deterministic seed per (industry, role) so images are stable and varied.
    return `https://picsum.photos/seed/${ind.slug}-${role}-${seedNum(ind.slug + role)}/${w}/${h}`;
  }

  if (PROVIDER === "openverse") {
    const urls = await openverseUrls(ind);
    if (!urls.length) throw new Error("openverse: no results");
    return urls[idx % urls.length];
  }

  if (PROVIDER === "pexels") {
    const urls = await pexelsUrls(ind);
    if (!urls.length) throw new Error("pexels: no results");
    return urls[idx % urls.length];
  }

  if (PROVIDER === "unsplash") {
    const res = await fetch(
      `https://api.unsplash.com/search/photos?query=${encodeURIComponent(query)}&per_page=20`,
      { headers: { Authorization: `Client-ID ${UNSPLASH_KEY}` } },
    );
    if (!res.ok) throw new Error(`unsplash ${res.status}`);
    const data = await res.json();
    const photo = data.results?.[idx % (data.results?.length || 1)];
    if (!photo) throw new Error("unsplash: no results");
    return `${photo.urls.raw}&w=${w}&h=${h}&fit=crop`;
  }

  // loremflickr: keyless, keyword-tagged Flickr CC images. `lock` = deterministic.
  const tags = query.split(/\s+/).join(",");
  const lock = seedNum(ind.slug + role);
  return `https://loremflickr.com/${w}/${h}/${tags}?lock=${lock}`;
}

async function download(url, dest, attempt = 0) {
  const res = await fetch(url, { redirect: "follow", headers: OV_HEADERS });
  // upload.wikimedia.org rate-limits bursts — back off and retry a few times.
  if ((res.status === 429 || res.status === 503) && attempt < 4) {
    await sleep(1500 * (attempt + 1) + Math.floor(seedNum(dest) % 500));
    return download(url, dest, attempt + 1);
  }
  if (!res.ok) throw new Error(`HTTP ${res.status}`);
  const buf = Buffer.from(await res.arrayBuffer());
  if (buf.length < 2048) throw new Error("suspiciously small image");
  await writeFile(dest, buf);
  return buf.length;
}

async function exists(p) {
  try {
    await stat(p);
    return true;
  } catch {
    return false;
  }
}

async function loadManifest() {
  // Merge into the existing manifest so partial runs (--only/--roles) never
  // wipe entries for industries they didn't touch.
  try {
    const { readFile } = await import("node:fs/promises");
    return JSON.parse(await readFile(MANIFEST, "utf8"));
  } catch {
    return {};
  }
}

async function run() {
  console.log(`[photos] provider=${PROVIDER}  industries=${targets.length}  roles=${roles.length}`);
  const manifest = await loadManifest();
  const jobs = [];
  for (const ind of targets) {
    if (!manifest[ind.slug]) manifest[ind.slug] = {};
    roles.forEach((role, i) => jobs.push({ ind, role, i }));
  }

  let done = 0;
  let failed = 0;
  let cached = 0;
  let fellBack = 0;

  async function worker(queue) {
    for (;;) {
      const job = queue.shift();
      if (!job) return;
      const { ind, role, i } = job;
      const dir = join(PHOTOS_DIR, ind.slug);
      const file = join(dir, `${role}.jpg`);
      const publicPath = `/static/photos/${ind.slug}/${role}.jpg`;
      await mkdir(dir, { recursive: true });

      if (!FORCE && (await exists(file))) {
        // In retry-fallbacks mode, keep the file only if it's a real photo
        // (dimensions differ from the requested role size); otherwise re-fetch it.
        let keep = true;
        if (RETRY_FALLBACKS) {
          try {
            const { readFile } = await import("node:fs/promises");
            const dims = jpegSize(await readFile(file));
            const [rw, rh] = ROLE_SIZE[role] ?? [800, 800];
            if (dims && dims[0] === rw && dims[1] === rh) keep = false; // it's a fallback
          } catch {
            keep = false;
          }
        }
        if (keep) {
          manifest[ind.slug][role] = publicPath;
          cached++;
          done++;
          continue;
        }
      }
      try {
        const url = await resolveUrl(ind, role, i);
        await download(url, file);
        manifest[ind.slug][role] = publicPath;
      } catch (err) {
        // Main provider missed — fall back to a clean (watermark-free) Picsum image.
        try {
          await download(fallbackUrl(ind, role), file);
          manifest[ind.slug][role] = publicPath;
          fellBack++;
        } catch {
          failed++;
          process.stdout.write(`\n[photos] miss ${ind.slug}/${role}: ${err.message}`);
        }
      }
      done++;
      if (done % 15 === 0) process.stdout.write(`\r[photos] ${done}/${jobs.length} (cached ${cached}, failed ${failed})`);
    }
  }

  const queue = [...jobs];
  await Promise.all(Array.from({ length: CONCURRENCY }, () => worker(queue)));

  // Drop industries that ended up with zero images so the resolver is clean.
  for (const slug of Object.keys(manifest)) {
    if (Object.keys(manifest[slug]).length === 0) delete manifest[slug];
  }

  await mkdir(dirname(MANIFEST), { recursive: true });
  await writeFile(MANIFEST, JSON.stringify(manifest, null, 2));
  const fromProvider = done - failed - fellBack;
  console.log(`\n[photos] done. ${fromProvider}/${jobs.length} from ${PROVIDER}, ${fellBack} fell back to picsum, ${failed} to SVG. Manifest -> src/data/photos-manifest.json`);
}

run().catch((e) => {
  console.error(e);
  process.exit(1);
});
