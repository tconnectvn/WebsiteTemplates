import type { ReactNode } from "react";
import type { Cta } from "@/lib/blocks";

export function Container({ children, className = "" }: { children: ReactNode; className?: string }) {
  return <div className={`mx-auto w-full max-w-content px-5 sm:px-8 ${className}`}>{children}</div>;
}

export function Section({
  children,
  className = "",
  alt = false,
  id,
}: {
  children: ReactNode;
  className?: string;
  /** Use the alternate surface background for zebra striping. */
  alt?: boolean;
  id?: string;
}) {
  return (
    <section id={id} className={`py-16 sm:py-24 ${alt ? "bg-surface-alt" : "bg-page"} ${className}`}>
      {children}
    </section>
  );
}

export function Eyebrow({ children }: { children: ReactNode }) {
  return (
    <span className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.18em] text-brand">
      <span className="h-1.5 w-1.5 rounded-full bg-brand" />
      {children}
    </span>
  );
}

export function SectionHeading({
  eyebrow,
  title,
  subtitle,
  align = "left",
}: {
  eyebrow?: string;
  title?: string;
  subtitle?: string;
  align?: "left" | "center";
}) {
  return (
    <div className={`max-w-2xl ${align === "center" ? "mx-auto text-center" : ""}`}>
      {eyebrow ? <Eyebrow>{eyebrow}</Eyebrow> : null}
      {title ? (
        <h2 className="mt-4 font-heading text-3xl font-bold leading-tight tracking-tight text-ink sm:text-4xl">
          {title}
        </h2>
      ) : null}
      {subtitle ? <p className="mt-4 text-base leading-relaxed text-ink-muted sm:text-lg">{subtitle}</p> : null}
    </div>
  );
}

type ButtonProps = {
  cta: Cta;
  variant?: "primary" | "secondary" | "ghost";
  size?: "md" | "lg";
  className?: string;
};

export function Button({ cta, variant = "primary", size = "md", className = "" }: ButtonProps) {
  const base =
    "inline-flex items-center justify-center gap-2 rounded-theme font-semibold transition-all duration-200 will-change-transform hover:-translate-y-0.5 active:translate-y-0 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand";
  const sizes = { md: "px-5 py-2.5 text-sm", lg: "px-7 py-3.5 text-base" };
  const variants = {
    primary: "bg-brand text-brand-fg shadow-sm hover:shadow-lg",
    secondary: "bg-surface text-ink ring-1 ring-line hover:ring-brand",
    ghost: "text-ink hover:text-brand",
  };
  return (
    <a href={cta.href} className={`${base} ${sizes[size]} ${variants[variant]} ${className}`}>
      {cta.label}
      {variant !== "ghost" ? <span aria-hidden>→</span> : null}
    </a>
  );
}

/** Themed background image tile with a subtle overlay. Uses generated SVGs. */
export function Media({
  src,
  alt = "",
  className = "",
  rounded = true,
  ratio,
}: {
  src: string;
  alt?: string;
  className?: string;
  rounded?: boolean;
  ratio?: string;
}) {
  return (
    <div
      className={`relative overflow-hidden ${rounded ? "rounded-theme-lg" : ""} bg-surface-alt ${className}`}
      style={ratio ? { aspectRatio: ratio } : undefined}
    >
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img src={src} alt={alt} loading="lazy" className="h-full w-full object-cover" />
    </div>
  );
}
