// Block types — a template is an ordered list of these blocks. This is the
// "page builder" data model: every visible section is just data, so a consuming
// project can add, remove, reorder or override any block without touching JSX.

import type { CategoryId } from "./categories";
import type { TemplateTheme } from "./theme";

export type Cta = { label: string; href: string };

export type NavbarBlock = {
  type: "navbar";
  brand: string;
  links: { label: string; href: string }[];
  cta?: Cta;
  /** Sticky, translucent bar that condenses on scroll. */
  sticky?: boolean;
  /** When true the CTA becomes a cart button (opens the cart drawer, shows count). */
  cart?: boolean;
};

export type HeroBlock = {
  type: "hero";
  /** Layout variant. */
  variant: "split" | "centered" | "fullbleed";
  eyebrow?: string;
  title: string;
  subtitle?: string;
  primaryCta?: Cta;
  secondaryCta?: Cta;
  image: string;
  /** Small trust stats under the hero. */
  highlights?: { value: string; label: string }[];
};

export type MarqueeBlock = {
  type: "marquee";
  items: string[];
};

export type FeatureItem = { icon?: string; title: string; body: string };
export type FeaturesBlock = {
  type: "features";
  eyebrow?: string;
  title: string;
  subtitle?: string;
  columns?: 2 | 3 | 4;
  items: FeatureItem[];
};

export type Product = { name: string; price: string; image: string; badge?: string; description?: string };
export type ProductsBlock = {
  type: "products";
  eyebrow?: string;
  title: string;
  subtitle?: string;
  items: Product[];
};

export type MenuItem = { name: string; price: string; description?: string; tags?: string[] };
export type MenuGroup = { name: string; items: MenuItem[] };
export type MenuBlock = {
  type: "menu";
  eyebrow?: string;
  title: string;
  subtitle?: string;
  groups: MenuGroup[];
  image?: string;
};

export type Service = { name: string; price?: string; duration?: string; description: string; image?: string };
export type ServicesBlock = {
  type: "services";
  eyebrow?: string;
  title: string;
  subtitle?: string;
  items: Service[];
};

export type PricingPlan = {
  name: string;
  price: string;
  cadence?: string;
  description?: string;
  features: string[];
  cta: Cta;
  featured?: boolean;
};
export type PricingBlock = {
  type: "pricing";
  eyebrow?: string;
  title: string;
  subtitle?: string;
  plans: PricingPlan[];
};

export type ScheduleClass = { time: string; name: string; coach?: string; level?: string; spots?: string };
export type ScheduleDay = { day: string; classes: ScheduleClass[] };
export type ScheduleBlock = {
  type: "schedule";
  eyebrow?: string;
  title: string;
  subtitle?: string;
  days: ScheduleDay[];
};

export type EventItem = {
  date: string;
  name: string;
  venue?: string;
  time?: string;
  price?: string;
  image?: string;
  soldOut?: boolean;
  cta?: Cta;
};
export type EventsBlock = {
  type: "events";
  eyebrow?: string;
  title: string;
  subtitle?: string;
  items: EventItem[];
};

export type GalleryBlock = {
  type: "gallery";
  eyebrow?: string;
  title?: string;
  images: string[];
};

export type Testimonial = { quote: string; name: string; role?: string; avatar?: string };
export type TestimonialsBlock = {
  type: "testimonials";
  eyebrow?: string;
  title: string;
  items: Testimonial[];
};

export type StatsBlock = {
  type: "stats";
  items: { value: string; label: string }[];
};

export type ContentSection = { heading: string; body: string; image?: string };
export type ContentBlock = {
  type: "content";
  eyebrow?: string;
  title: string;
  subtitle?: string;
  /** Alternating image/text rows. */
  sections: ContentSection[];
};

export type FaqBlock = {
  type: "faq";
  eyebrow?: string;
  title: string;
  items: { q: string; a: string }[];
};

export type CtaBlock = {
  type: "cta";
  title: string;
  subtitle?: string;
  primaryCta?: Cta;
  secondaryCta?: Cta;
  image?: string;
};

export type FooterBlock = {
  type: "footer";
  brand: string;
  blurb?: string;
  columns: { title: string; links: { label: string; href: string }[] }[];
  legal?: string;
};

export type Block =
  | NavbarBlock
  | HeroBlock
  | MarqueeBlock
  | FeaturesBlock
  | ProductsBlock
  | MenuBlock
  | ServicesBlock
  | PricingBlock
  | ScheduleBlock
  | EventsBlock
  | GalleryBlock
  | TestimonialsBlock
  | StatsBlock
  | ContentBlock
  | FaqBlock
  | CtaBlock
  | FooterBlock;

export type BlockType = Block["type"];

/** A complete, self-contained template definition. */
export type TemplateDefinition = {
  slug: string;
  name: string;
  category: CategoryId;
  /** One-line description for the gallery card. */
  description: string;
  /** Search/filter tags. */
  tags: string[];
  /** Thumbnail shown in the gallery (path under /public). */
  thumbnail: string;
  /** Default theme — override per project for customization. */
  theme: TemplateTheme;
  /** Ordered page blocks. */
  blocks: Block[];
};

/** Local generated-asset path helper. */
export function asset(name: string): string {
  return `/static/generated/${name}`;
}
