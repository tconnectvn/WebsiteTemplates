import { notFound } from "next/navigation";
import { getTemplate, allTemplateParams } from "@/lib/registry";
import type { CategoryId } from "@/lib/categories";
import { Customizer } from "@/components/gallery/customizer";

// Pre-render every template preview at build time (fully static, no backend).
export function generateStaticParams() {
  return allTemplateParams();
}

export default async function PreviewPage({
  params,
}: {
  params: Promise<{ category: string; slug: string }>;
}) {
  const { category, slug } = await params;
  const template = getTemplate(category as CategoryId, slug);
  if (!template) notFound();
  return <Customizer template={template} />;
}
