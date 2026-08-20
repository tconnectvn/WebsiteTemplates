import type { HeroBlock } from "@/lib/blocks";
import { Container, Button, Media } from "@/components/ui/primitives";
import { Reveal } from "@/components/ui/reveal";

function Highlights({ items }: { items: NonNullable<HeroBlock["highlights"]> }) {
  return (
    <dl className="mt-10 grid grid-cols-3 gap-6 border-t border-line pt-8">
      {items.map((h, i) => (
        <Reveal key={h.label} delay={0.1 * i}>
          <dt className="font-heading text-2xl font-bold text-ink sm:text-3xl">{h.value}</dt>
          <dd className="mt-1 text-xs text-ink-muted sm:text-sm">{h.label}</dd>
        </Reveal>
      ))}
    </dl>
  );
}

function Ctas({ block, size = "lg" }: { block: HeroBlock; size?: "md" | "lg" }) {
  if (!block.primaryCta && !block.secondaryCta) return null;
  return (
    <div className="mt-8 flex flex-wrap gap-3">
      {block.primaryCta ? <Button cta={block.primaryCta} size={size} /> : null}
      {block.secondaryCta ? <Button cta={block.secondaryCta} variant="secondary" size={size} /> : null}
    </div>
  );
}

export function Hero({ block }: { block: HeroBlock }) {
  if (block.variant === "centered") {
    return (
      <section id="top" className="relative overflow-hidden bg-page py-20 sm:py-28">
        <Container className="text-center">
          {block.eyebrow ? (
            <Reveal>
              <span className="inline-block rounded-theme bg-brand-soft px-4 py-1.5 text-xs font-semibold uppercase tracking-widest text-brand">
                {block.eyebrow}
              </span>
            </Reveal>
          ) : null}
          <Reveal delay={0.05}>
            <h1 className="mx-auto mt-6 max-w-3xl font-heading text-4xl font-bold leading-[1.05] tracking-tight text-ink sm:text-6xl">
              {block.title}
            </h1>
          </Reveal>
          {block.subtitle ? (
            <Reveal delay={0.1}>
              <p className="mx-auto mt-6 max-w-2xl text-lg leading-relaxed text-ink-muted">{block.subtitle}</p>
            </Reveal>
          ) : null}
          <Reveal delay={0.15}>
            <div className="flex justify-center">
              <Ctas block={block} />
            </div>
          </Reveal>
          <Reveal delay={0.2} from="scale">
            <Media src={block.image} alt="" ratio="16 / 8" className="mt-14 shadow-2xl" />
          </Reveal>
        </Container>
      </section>
    );
  }

  if (block.variant === "fullbleed") {
    return (
      <section id="top" className="relative isolate flex min-h-[88vh] items-center overflow-hidden">
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img src={block.image} alt="" className="absolute inset-0 -z-10 h-full w-full object-cover" />
        <div className="absolute inset-0 -z-10 bg-gradient-to-r from-black/70 via-black/45 to-black/10" />
        <Container className="text-white">
          <div className="max-w-2xl">
            {block.eyebrow ? (
              <Reveal>
                <span className="text-xs font-semibold uppercase tracking-[0.2em] text-white/80">{block.eyebrow}</span>
              </Reveal>
            ) : null}
            <Reveal delay={0.05}>
              <h1 className="mt-4 font-heading text-4xl font-bold leading-[1.05] tracking-tight sm:text-6xl">
                {block.title}
              </h1>
            </Reveal>
            {block.subtitle ? (
              <Reveal delay={0.1}>
                <p className="mt-6 max-w-xl text-lg leading-relaxed text-white/85">{block.subtitle}</p>
              </Reveal>
            ) : null}
            <Reveal delay={0.15}>
              <Ctas block={block} />
            </Reveal>
          </div>
        </Container>
      </section>
    );
  }

  // split (default)
  return (
    <section id="top" className="relative overflow-hidden bg-page py-14 sm:py-20">
      <Container className="grid items-center gap-10 lg:grid-cols-2 lg:gap-16">
        <div>
          {block.eyebrow ? (
            <Reveal>
              <span className="inline-block rounded-theme bg-brand-soft px-4 py-1.5 text-xs font-semibold uppercase tracking-widest text-brand">
                {block.eyebrow}
              </span>
            </Reveal>
          ) : null}
          <Reveal delay={0.05}>
            <h1 className="mt-6 font-heading text-4xl font-bold leading-[1.05] tracking-tight text-ink sm:text-5xl xl:text-6xl">
              {block.title}
            </h1>
          </Reveal>
          {block.subtitle ? (
            <Reveal delay={0.1}>
              <p className="mt-6 max-w-lg text-lg leading-relaxed text-ink-muted">{block.subtitle}</p>
            </Reveal>
          ) : null}
          <Reveal delay={0.15}>
            <Ctas block={block} />
          </Reveal>
          {block.highlights ? <Highlights items={block.highlights} /> : null}
        </div>
        <Reveal from="left" delay={0.1}>
          <div className="relative">
            <div className="absolute -inset-4 -z-10 rounded-theme-lg bg-brand-soft/60 blur-2xl" />
            <Media src={block.image} alt="" ratio="4 / 5" className="shadow-2xl" />
          </div>
        </Reveal>
      </Container>
    </section>
  );
}
