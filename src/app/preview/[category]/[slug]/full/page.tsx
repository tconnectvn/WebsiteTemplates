import { notFound } from "next/navigation";
import { getTemplate, allTemplateParams } from "@/lib/registry";
import type { CategoryId } from "@/lib/categories";
import { FullPreview } from "@/components/gallery/full-preview";

// Clean, full-screen render of a template with no chrome — this is what a
// consuming project effectively ships, and what the customizer embeds per device.
export function generateStaticParams() {
  return allTemplateParams();
}

export default async function FullPreviewPage({
  params,
}: {
  params: Promise<{ category: string; slug: string }>;
}) {
  const { category, slug } = await params;
  const template = getTemplate(category as CategoryId, slug);
  if (!template) notFound();
  return <FullPreview template={template} />;
}
