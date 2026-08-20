import type {
  ProductsBlock,
  MenuBlock,
  ServicesBlock,
  PricingBlock,
  ScheduleBlock,
  EventsBlock,
} from "@/lib/blocks";
import { Container, Section, SectionHeading, Button, Media } from "@/components/ui/primitives";
import { Reveal } from "@/components/ui/reveal";
import { ProductCard } from "@/components/commerce/product-card";

export function Products({ block }: { block: ProductsBlock }) {
  return (
    <Section id="shop">
      <Container>
        <SectionHeading eyebrow={block.eyebrow} title={block.title} subtitle={block.subtitle} />
        <div className="mt-12 grid grid-cols-2 gap-5 sm:gap-6 lg:grid-cols-4">
          {block.items.map((p, i) => (
            <ProductCard key={p.name} product={p} index={i} />
          ))}
        </div>
      </Container>
    </Section>
  );
}

export function Menu({ block }: { block: MenuBlock }) {
  return (
    <Section id="menu" alt>
      <Container>
        <div className="grid gap-12 lg:grid-cols-[1fr_1.3fr] lg:gap-16">
          <div className="lg:sticky lg:top-28 lg:self-start">
            <SectionHeading eyebrow={block.eyebrow} title={block.title} subtitle={block.subtitle} />
            {block.image ? (
              <Reveal from="scale" delay={0.1}>
                <Media src={block.image} alt="" ratio="4 / 3" className="mt-8 shadow-xl" />
              </Reveal>
            ) : null}
          </div>
          <div className="space-y-10">
            {block.groups.map((g, gi) => (
              <Reveal key={g.name} delay={gi * 0.05}>
                <div>
                  <h3 className="font-heading text-xl font-bold text-ink">{g.name}</h3>
                  <div className="mt-4 divide-y divide-line">
                    {g.items.map((item) => (
                      <div key={item.name} className="flex items-start justify-between gap-4 py-4">
                        <div>
                          <div className="flex items-center gap-2">
                            <span className="font-medium text-ink">{item.name}</span>
                            {item.tags?.map((t) => (
                              <span key={t} className="rounded-full bg-brand-soft px-2 py-0.5 text-[10px] font-semibold uppercase tracking-wide text-brand">
                                {t}
                              </span>
                            ))}
                          </div>
                          {item.description ? <p className="mt-1 text-sm text-ink-muted">{item.description}</p> : null}
                        </div>
                        <span className="shrink-0 font-heading font-semibold text-brand">{item.price}</span>
                      </div>
                    ))}
                  </div>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </Container>
    </Section>
  );
}

export function Services({ block }: { block: ServicesBlock }) {
  return (
    <Section id="services">
      <Container>
        <SectionHeading eyebrow={block.eyebrow} title={block.title} subtitle={block.subtitle} />
        <div className="mt-12 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {block.items.map((s, i) => (
            <Reveal key={s.name} delay={(i % 3) * 0.07} from="up">
              <article className="group flex h-full flex-col overflow-hidden rounded-theme-lg border border-line bg-surface transition-shadow hover:shadow-xl">
                {s.image ? <Media src={s.image} alt="" ratio="16 / 9" rounded={false} /> : null}
                <div className="flex flex-1 flex-col p-6">
                  <div className="flex items-center justify-between gap-3">
                    <h3 className="font-heading text-lg font-bold text-ink">{s.name}</h3>
                    {s.price ? <span className="font-semibold text-brand">{s.price}</span> : null}
                  </div>
                  {s.duration ? <p className="mt-1 text-xs uppercase tracking-wide text-ink-muted">{s.duration}</p> : null}
                  <p className="mt-3 flex-1 text-sm leading-relaxed text-ink-muted">{s.description}</p>
                  <span className="mt-5 inline-flex items-center gap-1 text-sm font-semibold text-brand">
                    Đặt ngay <span className="transition-transform group-hover:translate-x-1">→</span>
                  </span>
                </div>
              </article>
            </Reveal>
          ))}
        </div>
      </Container>
    </Section>
  );
}

export function Pricing({ block }: { block: PricingBlock }) {
  return (
    <Section id="pricing" alt>
      <Container>
        <SectionHeading eyebrow={block.eyebrow} title={block.title} subtitle={block.subtitle} align="center" />
        <div className="mx-auto mt-14 grid max-w-5xl gap-6 md:grid-cols-3">
          {block.plans.map((plan, i) => (
            <Reveal key={plan.name} delay={i * 0.08} from="up">
              <div
                className={`flex h-full flex-col rounded-theme-lg border p-7 ${
                  plan.featured
                    ? "border-brand bg-surface shadow-2xl md:-translate-y-4 ring-1 ring-brand"
                    : "border-line bg-surface"
                }`}
              >
                {plan.featured ? (
                  <span className="mb-4 inline-block w-fit rounded-theme bg-brand px-3 py-1 text-xs font-semibold text-brand-fg">
                    Phổ biến nhất
                  </span>
                ) : null}
                <h3 className="font-heading text-lg font-bold text-ink">{plan.name}</h3>
                {plan.description ? <p className="mt-1 text-sm text-ink-muted">{plan.description}</p> : null}
                <div className="mt-5 flex items-baseline gap-1">
                  <span className="font-heading text-4xl font-bold text-ink">{plan.price}</span>
                  {plan.cadence ? <span className="text-sm text-ink-muted">/{plan.cadence}</span> : null}
                </div>
                <ul className="mt-6 flex-1 space-y-3">
                  {plan.features.map((f) => (
                    <li key={f} className="flex items-start gap-2.5 text-sm text-ink">
                      <span className="mt-0.5 flex h-4 w-4 shrink-0 items-center justify-center rounded-full bg-brand-soft text-[10px] font-bold text-brand">
                        ✓
                      </span>
                      {f}
                    </li>
                  ))}
                </ul>
                <Button cta={plan.cta} variant={plan.featured ? "primary" : "secondary"} className="mt-7 w-full" />
              </div>
            </Reveal>
          ))}
        </div>
      </Container>
    </Section>
  );
}

export function Schedule({ block }: { block: ScheduleBlock }) {
  return (
    <Section id="schedule">
      <Container>
        <SectionHeading eyebrow={block.eyebrow} title={block.title} subtitle={block.subtitle} />
        <div className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {block.days.map((day, i) => (
            <Reveal key={day.day} delay={(i % 3) * 0.06} from="up">
              <div className="rounded-theme-lg border border-line bg-surface p-5">
                <h3 className="font-heading text-sm font-bold uppercase tracking-wide text-brand">{day.day}</h3>
                <div className="mt-4 space-y-3">
                  {day.classes.map((c) => (
                    <div key={c.time + c.name} className="rounded-theme bg-surface-alt p-3">
                      <div className="flex items-center justify-between gap-2">
                        <span className="font-medium text-ink">{c.name}</span>
                        <span className="text-xs font-semibold text-ink-muted">{c.time}</span>
                      </div>
                      <div className="mt-1 flex flex-wrap gap-x-3 gap-y-1 text-xs text-ink-muted">
                        {c.coach ? <span>with {c.coach}</span> : null}
                        {c.level ? <span>· {c.level}</span> : null}
                        {c.spots ? <span className="font-semibold text-brand">· {c.spots}</span> : null}
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </Reveal>
          ))}
        </div>
      </Container>
    </Section>
  );
}

export function Events({ block }: { block: EventsBlock }) {
  return (
    <Section id="events">
      <Container>
        <SectionHeading eyebrow={block.eyebrow} title={block.title} subtitle={block.subtitle} />
        <div className="mt-12 space-y-4">
          {block.items.map((ev, i) => (
            <Reveal key={ev.name} delay={(i % 4) * 0.05} from="up">
              <article className="group grid grid-cols-[auto_1fr] items-center gap-5 rounded-theme-lg border border-line bg-surface p-4 transition-shadow hover:shadow-lg sm:grid-cols-[auto_auto_1fr_auto] sm:gap-6 sm:p-5">
                <div className="flex h-16 w-16 shrink-0 flex-col items-center justify-center rounded-theme bg-brand text-brand-fg">
                  <span className="text-[10px] font-semibold uppercase">{ev.date.split(" ")[0]}</span>
                  <span className="font-heading text-2xl font-bold leading-none">{ev.date.split(" ")[1]}</span>
                </div>
                {ev.image ? (
                  <Media src={ev.image} alt="" className="hidden h-16 w-24 sm:block" rounded ratio="3 / 2" />
                ) : (
                  <div className="hidden sm:block" />
                )}
                <div className="min-w-0">
                  <h3 className="truncate font-heading text-lg font-bold text-ink">{ev.name}</h3>
                  <p className="mt-1 text-sm text-ink-muted">
                    {[ev.time, ev.venue, ev.price].filter(Boolean).join(" · ")}
                  </p>
                </div>
                <div className="col-span-2 sm:col-span-1">
                  {ev.soldOut ? (
                    <span className="inline-block rounded-theme bg-surface-alt px-4 py-2 text-sm font-semibold text-ink-muted">
                      Hết vé
                    </span>
                  ) : (
                    <Button cta={ev.cta ?? { label: "Mua vé", href: "#" }} />
                  )}
                </div>
              </article>
            </Reveal>
          ))}
        </div>
      </Container>
    </Section>
  );
}
