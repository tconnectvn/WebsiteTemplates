import type { FooterBlock } from "@/lib/blocks";
import { Container } from "@/components/ui/primitives";

export function Footer({ block }: { block: FooterBlock }) {
  return (
    <footer className="border-t border-line bg-surface-alt">
      <Container className="grid gap-10 py-14 sm:grid-cols-2 lg:grid-cols-[1.5fr_repeat(3,1fr)]">
        <div className="max-w-xs">
          <div className="font-heading text-lg font-bold text-ink">{block.brand}</div>
          {block.blurb ? <p className="mt-3 text-sm leading-relaxed text-ink-muted">{block.blurb}</p> : null}
        </div>
        {block.columns.map((col) => (
          <div key={col.title}>
            <h4 className="text-xs font-semibold uppercase tracking-wider text-ink-muted">{col.title}</h4>
            <ul className="mt-4 space-y-2.5">
              {col.links.map((l) => (
                <li key={l.label}>
                  <a href={l.href} className="text-sm text-ink transition-colors hover:text-brand">
                    {l.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>
        ))}
      </Container>
      <div className="border-t border-line">
        <Container className="flex flex-col items-center justify-between gap-2 py-6 text-xs text-ink-muted sm:flex-row">
          <span>{block.legal ?? `© ${block.brand}. Bảo lưu mọi quyền.`}</span>
          <span>Tạo bằng Thư viện Template.</span>
        </Container>
      </div>
    </footer>
  );
}
