import type {
  MarqueeBlock,
  FeaturesBlock,
  StatsBlock,
  TestimonialsBlock,
  ContentBlock,
  CtaBlock,
} from "@/lib/blocks";
import { Container, Section, SectionHeading, Button, Media } from "@/components/ui/primitives";
import { Reveal } from "@/components/ui/reveal";

export function Marquee({ block }: { block: MarqueeBlock }) {
  // Duplicate the list so the CSS translateX(-50%) loop is seamless.
  const row = [...block.items, ...block.items];
  return (
    <div className="overflow-hidden border-y border-line bg-brand py-4 text-brand-fg">
      <div className="flex w-max animate-marquee gap-10 whitespace-nowrap">
        {row.map((item, i) => (
          <span key={i} className="flex items-center gap-10 text-sm font-semibold uppercase tracking-[0.18em]">
            {item} <span aria-hidden className="opacity-60">✦</span>
          </span>
        ))}
      </div>
    </div>
  );
}

const columnClass: Record<number, string> = {
  2: "sm:grid-cols-2",
  3: "sm:grid-cols-2 lg:grid-cols-3",
  4: "sm:grid-cols-2 lg:grid-cols-4",
};

export function Features({ block }: { block: FeaturesBlock }) {
  const cols = block.columns ?? 3;
  return (
    <Section id="about">
      <Container>
        <SectionHeading eyebrow={block.eyebrow} title={block.title} subtitle={block.subtitle} align="center" />
        <div className={`mt-14 grid grid-cols-1 gap-6 ${columnClass[cols]}`}>
          {block.items.map((f, i) => (
            <Reveal key={f.title} delay={(i % cols) * 0.07} from="up">
              <div className="h-full rounded-theme-lg border border-line bg-surface p-6 transition-transform hover:-translate-y-1">
                {f.icon ? (
                  <div className="flex h-12 w-12 items-center justify-center rounded-theme bg-brand-soft text-2xl">
                    {f.icon}
                  </div>
                ) : null}
                <h3 className="mt-5 font-heading text-lg font-bold text-ink">{f.title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-ink-muted">{f.body}</p>
              </div>
            </Reveal>
          ))}
        </div>
      </Container>
    </Section>
  );
}

export function Stats({ block }: { block: StatsBlock }) {
  return (
    <Section className="!py-14">
      <Container>
        <div className="grid grid-cols-2 gap-8 rounded-theme-lg bg-brand px-8 py-12 text-center text-brand-fg sm:grid-cols-4">
          {block.items.map((s, i) => (
            <Reveal key={s.label} delay={i * 0.08} from="scale">
              <div>
                <div className="font-heading text-3xl font-bold sm:text-5xl">{s.value}</div>
                <div className="mt-2 text-xs uppercase tracking-widest opacity-80 sm:text-sm">{s.label}</div>
              </div>
            </Reveal>
          ))}
        </div>
      </Container>
    </Section>
  );
}

export function Testimonials({ block }: { block: TestimonialsBlock }) {
  return (
    <Section alt>
      <Container>
        <SectionHeading eyebrow={block.eyebrow} title={block.title} align="center" />
        <div className="mt-12 grid gap-6 md:grid-cols-3">
          {block.items.map((t, i) => (
            <Reveal key={t.name} delay={i * 0.08} from="up">
              <figure className="flex h-full flex-col rounded-theme-lg border border-line bg-surface p-7">
                <div className="text-3xl leading-none text-brand" aria-hidden>“</div>
                <blockquote className="mt-2 flex-1 text-base leading-relaxed text-ink">{t.quote}</blockquote>
                <figcaption className="mt-6 flex items-center gap-3">
                  {t.avatar ? (
                    // eslint-disable-next-line @next/next/no-img-element
                    <img src={t.avatar} alt="" className="h-11 w-11 rounded-full object-cover" />
                  ) : null}
                  <div>
                    <div className="text-sm font-semibold text-ink">{t.name}</div>
                    {t.role ? <div className="text-xs text-ink-muted">{t.role}</div> : null}
                  </div>
                </figcaption>
              </figure>
            </Reveal>
          ))}
        </div>
      </Container>
    </Section>
  );
}

export function Content({ block }: { block: ContentBlock }) {
  return (
    <Section id="story">
      <Container>
        <SectionHeading eyebrow={block.eyebrow} title={block.title} subtitle={block.subtitle} />
        <div className="mt-14 space-y-16">
          {block.sections.map((s, i) => {
            const flip = i % 2 === 1;
            return (
              <div key={s.heading} className="grid items-center gap-8 lg:grid-cols-2 lg:gap-14">
                <Reveal from={flip ? "left" : "right"} className={flip ? "lg:order-2" : ""}>
                  {s.image ? (
                    <Media src={s.image} alt="" ratio="4 / 3" className="shadow-xl" />
                  ) : (
                    <div className="aspect-[4/3] rounded-theme-lg bg-brand-soft" />
                  )}
                </Reveal>
                <Reveal from={flip ? "right" : "left"} delay={0.05}>
                  <div>
                    <h3 className="font-heading text-2xl font-bold text-ink">{s.heading}</h3>
                    <p className="mt-4 leading-relaxed text-ink-muted">{s.body}</p>
                  </div>
                </Reveal>
              </div>
            );
          })}
        </div>
      </Container>
    </Section>
  );
}

export function Cta({ block }: { block: CtaBlock }) {
  return (
    <Section className="!pb-24">
      <Container>
        <div className="relative isolate overflow-hidden rounded-theme-lg bg-brand px-8 py-16 text-center text-brand-fg sm:px-16 sm:py-20">
          {block.image ? (
            <>
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img src={block.image} alt="" className="absolute inset-0 -z-10 h-full w-full object-cover opacity-25" />
              <div className="absolute inset-0 -z-10 bg-brand/70" />
            </>
          ) : null}
          <Reveal from="scale">
            <h2 className="mx-auto max-w-2xl font-heading text-3xl font-bold leading-tight sm:text-4xl">{block.title}</h2>
            {block.subtitle ? <p className="mx-auto mt-4 max-w-xl text-base opacity-90">{block.subtitle}</p> : null}
            <div className="mt-8 flex flex-wrap justify-center gap-3">
              {block.primaryCta ? (
                <Button cta={block.primaryCta} variant="secondary" size="lg" />
              ) : null}
              {block.secondaryCta ? <Button cta={block.secondaryCta} variant="ghost" size="lg" className="!text-brand-fg" /> : null}
            </div>
          </Reveal>
        </div>
      </Container>
    </Section>
  );
}
