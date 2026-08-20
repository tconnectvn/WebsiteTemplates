import type { CSSProperties, ReactNode } from "react";
import { themeToCssVars, type TemplateTheme } from "@/lib/theme";

/**
 * Wraps a template and applies its theme as scoped CSS variables. Because the
 * variables live on this wrapper (not :root), multiple templates with different
 * themes can coexist on the same page — useful for the gallery preview grid.
 */
export function ThemeProvider({
  theme,
  children,
  className = "",
  style,
}: {
  theme: TemplateTheme;
  children: ReactNode;
  className?: string;
  style?: CSSProperties;
}) {
  const vars = themeToCssVars(theme) as CSSProperties;
  return (
    <div
      className={`bg-page text-ink font-body ${className}`}
      style={{ ...vars, ...style }}
      data-theme-root
    >
      {children}
    </div>
  );
}
