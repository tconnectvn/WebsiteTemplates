// Resolves an image for a given (industry, role). Prefers a fetched royalty-free
// photo (recorded in photos-manifest.json by scripts/fetch-photos.mjs); otherwise
// falls back to the locally-generated SVG. Either way the returned path is a
// local /static asset — nothing is loaded from a remote host at runtime.
import manifest from "@/data/photos-manifest.json";

type PhotoManifest = Record<string, Record<string, string>>;
const photos = manifest as PhotoManifest;

export type ImageRole =
  | "hero"
  | "hero-alt"
  | "tile-1"
  | "tile-2"
  | "tile-3"
  | "tile-4"
  | "tile-5"
  | "tile-6"
  | "wide-1"
  | "wide-2"
  | "wide-3";

/** Image for an industry + role — photo if available, else generated SVG.
 * `role` keeps ImageRole autocomplete but also accepts computed `tile-3` strings. */
export function img(industrySlug: string, role: ImageRole | (string & {})): string {
  return photos[industrySlug]?.[role] ?? `/static/generated/${industrySlug}-${role}.svg`;
}

/** The gallery thumbnail: the industry's hero photo when present, else its SVG thumb. */
export function thumb(industrySlug: string): string {
  return photos[industrySlug]?.["hero"] ?? `/static/generated/${industrySlug}-thumb.svg`;
}

/** Shared assets that are always generated locally. */
export const avatar = (i: number) => `/static/generated/avatar-${((i - 1) % 8) + 1}.svg`;
export const patternAsset = "/static/generated/pattern.svg";

/** True if any real photos were fetched (used for a UI hint). */
export const hasPhotos = Object.keys(photos).length > 0;
