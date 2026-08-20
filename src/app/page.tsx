import { templates, categoriesWithCounts } from "@/lib/registry";
import { categoryById } from "@/lib/categories";
import { GalleryGrid } from "@/components/gallery/gallery-grid";

export default function HomePage() {
  const filters = categoriesWithCounts();
  const items = templates.map((t) => ({
    slug: t.slug,
    name: t.name,
    category: t.category,
    categoryLabel: categoryById[t.category].label,
    description: t.description,
    tags: t.tags,
    thumbnail: t.thumbnail,
    href: `/preview/${t.category}/${t.slug}`,
  }));

  return (
    <main className="min-h-screen bg-[var(--shell-bg)] text-[var(--shell-text)]">
      {/* Top bar */}
      <header className="border-b border-[var(--shell-border)]">
        <div className="mx-auto flex max-w-6xl items-center justify-between px-5 py-4 sm:px-8">
          <div className="flex items-center gap-2 font-semibold">
            <span className="grid h-8 w-8 place-items-center rounded-lg bg-[var(--shell-accent)] text-white">◧</span>
            Thư viện Template
          </div>
          <a
            href="https://nextjs.org"
            className="hidden text-sm text-[var(--shell-muted)] hover:text-[var(--shell-text)] sm:block"
          >
            Next.js · Tailwind · Framer Motion
          </a>
        </div>
      </header>

      {/* Hero */}
      <section className="relative overflow-hidden border-b border-[var(--shell-border)]">
        <div
          className="pointer-events-none absolute inset-0 opacity-40"
          style={{
            background:
              "radial-gradient(600px circle at 20% 0%, rgba(99,102,241,0.25), transparent 60%), radial-gradient(700px circle at 90% 20%, rgba(236,72,153,0.18), transparent 55%)",
          }}
        />
        <div className="relative mx-auto max-w-6xl px-5 py-16 sm:px-8 sm:py-24">
          <span className="inline-flex items-center gap-2 rounded-full border border-[var(--shell-border)] bg-[var(--shell-panel)] px-3 py-1 text-xs text-[var(--shell-muted)]">
            <span className="h-1.5 w-1.5 rounded-full bg-[var(--shell-accent)]" />
            {templates.length} template · {filters.length} ngành · tuỳ biến hoàn toàn
          </span>
          <h1 className="mt-6 max-w-3xl text-4xl font-bold leading-[1.05] tracking-tight sm:text-6xl">
            Một template website cho mọi loại hình kinh doanh.
          </h1>
          <p className="mt-5 max-w-2xl text-lg text-[var(--shell-muted)]">
            Chọn một ngành, xem trước giao diện hoàn chỉnh, rồi tuỳ biến màu sắc, phông chữ và nội dung — tất cả
            đều sạch bản quyền, có hiệu ứng và responsive. Các dự án khác lấy template trực tiếp từ thư viện này.
          </p>
          <div className="mt-8 flex flex-wrap gap-3">
            <a href="#gallery" className="rounded-xl bg-[var(--shell-accent)] px-5 py-3 text-sm font-semibold text-white hover:opacity-90">
              Xem template
            </a>
            <a
              href="https://github.com"
              className="rounded-xl border border-[var(--shell-border)] px-5 py-3 text-sm font-semibold text-[var(--shell-text)] hover:border-[var(--shell-accent)]"
            >
              Cách tái sử dụng trong dự án
            </a>
          </div>
        </div>
      </section>

      {/* Gallery */}
      <section id="gallery" className="mx-auto max-w-6xl px-5 py-14 sm:px-8 sm:py-20">
        <GalleryGrid items={items} filters={filters} />
      </section>

      <footer className="border-t border-[var(--shell-border)]">
        <div className="mx-auto max-w-6xl px-5 py-8 text-sm text-[var(--shell-muted)] sm:px-8">
          Template gốc, sạch bản quyền.
        </div>
      </footer>
    </main>
  );
}
