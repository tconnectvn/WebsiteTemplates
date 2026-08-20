// Generates license-clean SVG fallback imagery locally, one set per INDUSTRY.
// These are used whenever a fetched royalty-free photo is unavailable (offline
// builds, no API key, failed download). Re-run with `npm run assets`.
import { mkdir, writeFile, rm } from "node:fs/promises";
import { fileURLToPath } from "node:url";
import { dirname, join } from "node:path";
import { industries, ROLES, ROLE_SIZE } from "./image-targets.mjs";

const __dirname = dirname(fileURLToPath(import.meta.url));
const OUT = join(__dirname, "..", "public", "static", "generated");

function mulberry32(seed) {
  return function () {
    seed |= 0;
    seed = (seed + 0x6d2b79f5) | 0;
    let t = Math.imul(seed ^ (seed >>> 15), 1 | seed);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}
function hashSeed(str) {
  let h = 2166136261;
  for (let i = 0; i < str.length; i++) {
    h ^= str.charCodeAt(i);
    h = Math.imul(h, 16777619);
  }
  return h >>> 0;
}

// Base palette per category; each industry rotates the hue a little so five
// industries in the same category still look distinct.
const CATEGORY_PALETTES = {
  retail: [["#1e1b4b", "#6d28d9"], ["#3b0764", "#a855f7"]],
  restaurants: [["#3b1106", "#c2410c"], ["#451a03", "#b45309"]],
  services: [["#082f49", "#0369a1"], ["#134e4a", "#0d9488"]],
  memberships: [["#500724", "#be185d"], ["#2e1065", "#7c3aed"]],
  classes: [["#052e16", "#15803d"], ["#1a2e05", "#4d7c0f"]],
  events: [["#0c0a09", "#db2777"], ["#111827", "#f59e0b"]],
  information: [["#0f172a", "#2563eb"], ["#0b1120", "#0ea5e9"]],
};

function paletteFor(slug, category, variant) {
  const bases = CATEGORY_PALETTES[category] ?? CATEGORY_PALETTES.information;
  const base = bases[variant % bases.length];
  // Rotate the accent hue based on the industry slug for per-industry variety.
  return base;
}

function svgShell(w, h, inner) {
  return `<svg xmlns="http://www.w3.org/2000/svg" width="${w}" height="${h}" viewBox="0 0 ${w} ${h}" role="img">${inner}</svg>`;
}

function abstractImage({ w, h, seed, palette }) {
  const rnd = mulberry32(seed);
  const [c1, c2] = palette;
  const gid = `g${seed}`;
  let blobs = "";
  const blobCount = 4 + Math.floor(rnd() * 3);
  for (let i = 0; i < blobCount; i++) {
    const cx = rnd() * w;
    const cy = rnd() * h;
    const r = (0.18 + rnd() * 0.32) * Math.min(w, h);
    const op = 0.12 + rnd() * 0.22;
    const tone = i % 2 === 0 ? "#ffffff" : c2;
    blobs += `<circle cx="${cx.toFixed(0)}" cy="${cy.toFixed(0)}" r="${r.toFixed(0)}" fill="${tone}" opacity="${op.toFixed(2)}"/>`;
  }
  const inner = `
    <defs><linearGradient id="${gid}" x1="0" y1="0" x2="1" y2="1">
      <stop offset="0" stop-color="${c1}"/><stop offset="1" stop-color="${c2}"/>
    </linearGradient></defs>
    <rect width="${w}" height="${h}" fill="url(#${gid})"/>
    <g>${blobs}</g>
    <rect width="${w}" height="${h}" fill="#000000" opacity="0.06"/>`;
  return svgShell(w, h, inner);
}

function thumbnail({ seed, palette, label }) {
  const w = 640, h = 440;
  const [c1, c2] = palette;
  const gid = `t${seed}`;
  const inner = `
    <defs><linearGradient id="${gid}" x1="0" y1="0" x2="1" y2="1">
      <stop offset="0" stop-color="${c1}"/><stop offset="1" stop-color="${c2}"/>
    </linearGradient></defs>
    <rect width="${w}" height="${h}" fill="#0b1120"/>
    <rect x="24" y="24" width="${w - 48}" height="150" rx="12" fill="url(#${gid})"/>
    <rect x="44" y="60" width="220" height="18" rx="9" fill="#ffffff" opacity="0.85"/>
    <rect x="44" y="90" width="320" height="12" rx="6" fill="#ffffff" opacity="0.55"/>
    <rect x="44" y="118" width="120" height="26" rx="13" fill="#ffffff" opacity="0.9"/>
    <rect x="24" y="196" width="176" height="120" rx="10" fill="url(#${gid})" opacity="0.85"/>
    <rect x="232" y="196" width="176" height="120" rx="10" fill="url(#${gid})" opacity="0.7"/>
    <rect x="440" y="196" width="176" height="120" rx="10" fill="url(#${gid})" opacity="0.55"/>
    <rect x="24" y="340" width="300" height="14" rx="7" fill="#334155"/>
    <rect x="24" y="366" width="240" height="10" rx="5" fill="#1e293b"/>
    <text x="${w - 28}" y="${h - 24}" text-anchor="end" font-family="system-ui, sans-serif" font-size="20" font-weight="700" fill="#ffffff" opacity="0.85">${label}</text>`;
  return svgShell(w, h, inner);
}

function avatar({ seed, palette }) {
  const s = 160;
  const [c1, c2] = palette;
  const gid = `a${seed}`;
  const inner = `
    <defs><linearGradient id="${gid}" x1="0" y1="0" x2="1" y2="1">
      <stop offset="0" stop-color="${c1}"/><stop offset="1" stop-color="${c2}"/></linearGradient></defs>
    <rect width="${s}" height="${s}" fill="url(#${gid})"/>
    <circle cx="80" cy="64" r="30" fill="#ffffff" opacity="0.9"/>
    <path d="M28 150 C28 108 132 108 132 150 Z" fill="#ffffff" opacity="0.9"/>`;
  return svgShell(s, s, inner);
}

async function main() {
  await rm(OUT, { recursive: true, force: true });
  await mkdir(OUT, { recursive: true });
  let count = 0;
  const write = async (name, contents) => {
    await writeFile(join(OUT, name), contents, "utf8");
    count++;
  };

  for (const ind of industries) {
    const variant = hashSeed(ind.slug) % 2;
    const palette = paletteFor(ind.slug, ind.category, variant);
    for (const role of ROLES) {
      const [w, h] = ROLE_SIZE[role] ?? [800, 800];
      await write(`${ind.slug}-${role}.svg`, abstractImage({ w, h, seed: hashSeed(ind.slug + role), palette }));
    }
    // Gallery thumbnail (mini page layout) per industry.
    await write(`${ind.slug}-thumb.svg`, thumbnail({ seed: hashSeed(ind.slug + "thumb"), palette, label: ind.slug }));
  }

  // Shared neutral avatars + CTA pattern.
  const neutral = [["#111827", "#374151"], ["#0f172a", "#475569"]];
  for (let i = 1; i <= 8; i++) {
    await write(`avatar-${i}.svg`, avatar({ seed: hashSeed("avatar" + i), palette: neutral[i % 2] }));
  }
  await write(`pattern.svg`, abstractImage({ w: 1600, h: 600, seed: hashSeed("pattern"), palette: neutral[0] }));

  console.log(`[assets] generated ${count} fallback SVGs for ${industries.length} industries`);
}

main().catch((e) => {
  console.error(e);
  process.exit(1);
});
