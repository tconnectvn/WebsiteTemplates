// Shared helpers for the template builders. Each category builder composes a
// TemplateDefinition from an industry spec + these generic blocks, so 35
// templates stay consistent without copy-pasting whole page structures.
import type {
  NavbarBlock,
  FooterBlock,
  TestimonialsBlock,
  FaqBlock,
  CtaBlock,
  GalleryBlock,
  MarqueeBlock,
  StatsBlock,
  FeaturesBlock,
  FeatureItem,
} from "@/lib/blocks";
import { img, avatar, patternAsset, type ImageRole } from "@/lib/images";
import type { ThemePresetName } from "@/lib/theme";

export { img, avatar, patternAsset };
export type { ImageRole };

/** Base fields every industry spec shares. */
export type BaseSpec = {
  slug: string;
  /** Display name for the gallery card. */
  label: string;
  /** The demo brand shown inside the template. */
  brand: string;
  preset: ThemePresetName;
  /** Gallery card description. */
  description: string;
  tags: string[];
  /** Hero copy. */
  eyebrow: string;
  title: string;
  subtitle: string;
};

export function nav(brand: string, links: string[][], cta?: [string, string], cart = false): NavbarBlock {
  return {
    type: "navbar",
    brand,
    sticky: true,
    links: links.map(([label, href]) => ({ label, href })),
    cta: cta ? { label: cta[0], href: cta[1] } : undefined,
    cart,
  };
}

export function marquee(items: string[]): MarqueeBlock {
  return { type: "marquee", items };
}

export function features(
  title: string,
  items: FeatureItem[],
  opts: { eyebrow?: string; subtitle?: string; columns?: 2 | 3 | 4 } = {},
): FeaturesBlock {
  return { type: "features", title, items, eyebrow: opts.eyebrow, subtitle: opts.subtitle, columns: opts.columns ?? (items.length === 4 ? 4 : 3) };
}

export function stats(items: { value: string; label: string }[]): StatsBlock {
  return { type: "stats", items };
}

export function gallery(slug: string, roles: ImageRole[], eyebrow: string, title: string): GalleryBlock {
  return { type: "gallery", eyebrow, title, images: roles.map((r) => img(slug, r)) };
}

export function testimonials(
  title: string,
  quotes: { quote: string; name: string; role?: string }[],
): TestimonialsBlock {
  return {
    type: "testimonials",
    eyebrow: "Đánh giá",
    title,
    items: quotes.map((q, i) => ({ ...q, avatar: avatar(i + 1) })),
  };
}

export function faq(title: string, items: { q: string; a: string }[]): FaqBlock {
  return { type: "faq", eyebrow: "Câu hỏi thường gặp", title, items };
}

export function cta(
  title: string,
  subtitle: string,
  primary: [string, string],
  secondary?: [string, string],
  image = patternAsset,
): CtaBlock {
  return {
    type: "cta",
    title,
    subtitle,
    primaryCta: { label: primary[0], href: primary[1] },
    secondaryCta: secondary ? { label: secondary[0], href: secondary[1] } : undefined,
    image,
  };
}

export function footer(brand: string, blurb: string, columns: FooterBlock["columns"]): FooterBlock {
  return { type: "footer", brand, blurb, columns };
}

/** A generic 3-column footer used by most templates. */
export function simpleFooter(brand: string, blurb: string, c1: string, c2: string, c3: string): FooterBlock {
  const col = (title: string, labels: string[]) => ({
    title,
    links: labels.map((label) => ({ label, href: "#" })),
  });
  return footer(brand, blurb, [
    col(c1, ["Tổng quan", "Nổi bật", "Liên hệ"]),
    col(c2, ["Chi tiết", "Bảng giá", "Câu hỏi"]),
    col(c3, ["Instagram", "Facebook", "Bản tin"]),
  ]);
}
