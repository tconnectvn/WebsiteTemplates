// The theme system: every template is driven by a `TemplateTheme` object.
// Consuming projects customize a template purely by overriding this object —
// no CSS edits required. The theme is applied as CSS variables (see ThemeProvider)
// which the Tailwind config maps onto `bg-brand`, `text-ink`, etc.

export type TemplateTheme = {
  /** Design token colors. All accept any valid CSS color. */
  colors: {
    /** Primary brand color (buttons, links, highlights). */
    primary: string;
    /** Readable text color on top of `primary`. */
    primaryFg: string;
    /** A tinted, low-saturation version of primary for soft backgrounds. */
    primarySoft: string;
    /** Secondary accent color. */
    accent: string;
    accentFg: string;
    /** Page background. */
    bg: string;
    /** Card / raised surface background. */
    surface: string;
    /** Alternate section background (zebra striping between sections). */
    surfaceAlt: string;
    /** Body text color. */
    text: string;
    /** Muted / secondary text. */
    muted: string;
    /** Hairline border color. */
    border: string;
  };
  fonts: {
    /** CSS font-family stack for headings. */
    heading: string;
    /** CSS font-family stack for body copy. */
    body: string;
  };
  /** Base corner radius, e.g. "0px" (sharp), "12px" (soft), "9999px" (pill). */
  radius: string;
};

/**
 * Named starter palettes. Templates pick a default preset, and any project can
 * swap presets or pass a fully custom TemplateTheme.
 */
export const themePresets = {
  midnight: {
    colors: {
      primary: "#6d28d9",
      primaryFg: "#ffffff",
      primarySoft: "#ede9fe",
      accent: "#f59e0b",
      accentFg: "#1c1917",
      bg: "#ffffff",
      surface: "#ffffff",
      surfaceAlt: "#f5f3ff",
      text: "#1e1b2e",
      muted: "#6b7280",
      border: "#e9e5f5",
    },
    fonts: {
      heading: "'Space Grotesk', system-ui, sans-serif",
      body: "system-ui, -apple-system, Segoe UI, Roboto, sans-serif",
    },
    radius: "14px",
  },
  ember: {
    colors: {
      primary: "#c2410c",
      primaryFg: "#fff7ed",
      primarySoft: "#ffedd5",
      accent: "#1c1917",
      accentFg: "#fafaf9",
      bg: "#fffaf5",
      surface: "#ffffff",
      surfaceAlt: "#fff1e6",
      text: "#2a1409",
      muted: "#8a5a3b",
      border: "#f2dcc8",
    },
    fonts: {
      heading: "'Fraunces', Georgia, serif",
      body: "system-ui, -apple-system, Segoe UI, Roboto, sans-serif",
    },
    radius: "6px",
  },
  lagoon: {
    colors: {
      primary: "#0891b2",
      primaryFg: "#ffffff",
      primarySoft: "#cffafe",
      accent: "#0d9488",
      accentFg: "#ffffff",
      bg: "#f8fafc",
      surface: "#ffffff",
      surfaceAlt: "#ecfeff",
      text: "#0f2b33",
      muted: "#5b7480",
      border: "#d7e6ea",
    },
    fonts: {
      heading: "'Plus Jakarta Sans', system-ui, sans-serif",
      body: "system-ui, -apple-system, Segoe UI, Roboto, sans-serif",
    },
    radius: "16px",
  },
  blossom: {
    colors: {
      primary: "#be185d",
      primaryFg: "#ffffff",
      primarySoft: "#fce7f3",
      accent: "#7c3aed",
      accentFg: "#ffffff",
      bg: "#fffbfd",
      surface: "#ffffff",
      surfaceAlt: "#fdf2f8",
      text: "#3b0a24",
      muted: "#9b6b82",
      border: "#f6dce8",
    },
    fonts: {
      heading: "'Poppins', system-ui, sans-serif",
      body: "system-ui, -apple-system, Segoe UI, Roboto, sans-serif",
    },
    radius: "20px",
  },
  grove: {
    colors: {
      primary: "#15803d",
      primaryFg: "#ffffff",
      primarySoft: "#dcfce7",
      accent: "#4d7c0f",
      accentFg: "#ffffff",
      bg: "#fbfdf9",
      surface: "#ffffff",
      surfaceAlt: "#f0fdf4",
      text: "#12271a",
      muted: "#5f7263",
      border: "#dcebdf",
    },
    fonts: {
      heading: "'Space Grotesk', system-ui, sans-serif",
      body: "system-ui, -apple-system, Segoe UI, Roboto, sans-serif",
    },
    radius: "12px",
  },
  onyx: {
    colors: {
      primary: "#f59e0b",
      primaryFg: "#1c1917",
      primarySoft: "#292524",
      accent: "#db2777",
      accentFg: "#ffffff",
      bg: "#0c0a09",
      surface: "#1c1917",
      surfaceAlt: "#161311",
      text: "#f5f5f4",
      muted: "#a8a29e",
      border: "#2a2522",
    },
    fonts: {
      heading: "'Space Grotesk', system-ui, sans-serif",
      body: "system-ui, -apple-system, Segoe UI, Roboto, sans-serif",
    },
    radius: "10px",
  },
  slate: {
    colors: {
      primary: "#2563eb",
      primaryFg: "#ffffff",
      primarySoft: "#dbeafe",
      accent: "#0ea5e9",
      accentFg: "#ffffff",
      bg: "#ffffff",
      surface: "#ffffff",
      surfaceAlt: "#f1f5f9",
      text: "#0f172a",
      muted: "#64748b",
      border: "#e2e8f0",
    },
    fonts: {
      heading: "'Plus Jakarta Sans', system-ui, sans-serif",
      body: "system-ui, -apple-system, Segoe UI, Roboto, sans-serif",
    },
    radius: "10px",
  },
} satisfies Record<string, TemplateTheme>;

export type ThemePresetName = keyof typeof themePresets;

/** Convert a theme object into the CSS custom properties consumed by Tailwind. */
export function themeToCssVars(theme: TemplateTheme): Record<string, string> {
  return {
    "--tpl-primary": theme.colors.primary,
    "--tpl-primary-fg": theme.colors.primaryFg,
    "--tpl-primary-soft": theme.colors.primarySoft,
    "--tpl-accent": theme.colors.accent,
    "--tpl-accent-fg": theme.colors.accentFg,
    "--tpl-bg": theme.colors.bg,
    "--tpl-surface": theme.colors.surface,
    "--tpl-surface-alt": theme.colors.surfaceAlt,
    "--tpl-text": theme.colors.text,
    "--tpl-muted": theme.colors.muted,
    "--tpl-border": theme.colors.border,
    "--tpl-font-heading": theme.fonts.heading,
    "--tpl-font-body": theme.fonts.body,
    "--tpl-radius": theme.radius,
  };
}

/** Deep-merge partial overrides onto a base theme (for lightweight customization). */
export function mergeTheme(base: TemplateTheme, overrides?: DeepPartial<TemplateTheme>): TemplateTheme {
  if (!overrides) return base;
  return {
    colors: { ...base.colors, ...(overrides.colors ?? {}) },
    fonts: { ...base.fonts, ...(overrides.fonts ?? {}) },
    radius: overrides.radius ?? base.radius,
  };
}

export type DeepPartial<T> = {
  [P in keyof T]?: T[P] extends object ? DeepPartial<T[P]> : T[P];
};
