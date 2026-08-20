import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./src/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      // Templates are themed at runtime via CSS variables (see ThemeProvider).
      // These map Tailwind color utilities onto those variables so any template
      // section can use e.g. `bg-brand text-brand-fg` and follow the active theme.
      colors: {
        brand: {
          DEFAULT: "var(--tpl-primary)",
          fg: "var(--tpl-primary-fg)",
          soft: "var(--tpl-primary-soft)",
        },
        accent: {
          DEFAULT: "var(--tpl-accent)",
          fg: "var(--tpl-accent-fg)",
        },
        surface: {
          DEFAULT: "var(--tpl-surface)",
          alt: "var(--tpl-surface-alt)",
        },
        ink: {
          DEFAULT: "var(--tpl-text)",
          muted: "var(--tpl-muted)",
        },
        line: "var(--tpl-border)",
        page: "var(--tpl-bg)",
      },
      fontFamily: {
        heading: "var(--tpl-font-heading)",
        body: "var(--tpl-font-body)",
      },
      borderRadius: {
        theme: "var(--tpl-radius)",
        "theme-lg": "calc(var(--tpl-radius) * 1.75)",
      },
      maxWidth: {
        content: "1200px",
      },
      keyframes: {
        marquee: {
          "0%": { transform: "translateX(0)" },
          "100%": { transform: "translateX(-50%)" },
        },
        "fade-up": {
          "0%": { opacity: "0", transform: "translateY(16px)" },
          "100%": { opacity: "1", transform: "translateY(0)" },
        },
      },
      animation: {
        marquee: "marquee 28s linear infinite",
        "fade-up": "fade-up 0.6s ease both",
      },
    },
  },
  plugins: [],
};

export default config;
