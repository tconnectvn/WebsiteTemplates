// ============================================================================
// TEMPLATE REGISTRY  —  the single "index" of every template in the library.
//
// This is the file other projects import from. To pull a template into another
// app you have three options:
//   1. Copy the matching files under src/templates + src/components into it.
//   2. Publish this folder as a package and `import { getTemplate } from "..."`.
//   3. Point that project's config at this registry to render a live preview.
//
// Adding a template = create a TemplateDefinition and register it here. It then
// appears automatically in the gallery, category pages, and preview routes.
// ============================================================================

import type { TemplateDefinition } from "./blocks";
import type { CategoryId } from "./categories";
import { categories } from "./categories";

import { retailTemplates } from "@/templates/retail";
import { restaurantTemplates } from "@/templates/restaurants";
import { serviceTemplates } from "@/templates/services";
import { membershipTemplates } from "@/templates/memberships";
import { classTemplates } from "@/templates/classes";
import { eventTemplates } from "@/templates/events";
import { informationTemplates } from "@/templates/information";

/** Every template in the library, in gallery order. */
export const templates: TemplateDefinition[] = [
  ...retailTemplates,
  ...restaurantTemplates,
  ...serviceTemplates,
  ...membershipTemplates,
  ...classTemplates,
  ...eventTemplates,
  ...informationTemplates,
];

/** Look up a single template by category + slug (used by preview routes). */
export function getTemplate(category: CategoryId, slug: string): TemplateDefinition | undefined {
  return templates.find((t) => t.category === category && t.slug === slug);
}

/** All templates within a category. */
export function templatesByCategory(category: CategoryId): TemplateDefinition[] {
  return templates.filter((t) => t.category === category);
}

/** Category list annotated with how many templates each contains. */
export function categoriesWithCounts() {
  return categories.map((c) => ({
    ...c,
    count: templatesByCategory(c.id).length,
  }));
}

/** Flat list of {category, slug} for static generation. */
export function allTemplateParams(): { category: CategoryId; slug: string }[] {
  return templates.map((t) => ({ category: t.category, slug: t.slug }));
}
