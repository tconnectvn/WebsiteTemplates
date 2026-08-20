"use client";

import { useMemo, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import type { CategoryId } from "@/lib/categories";

type Item = {
  slug: string;
  name: string;
  category: CategoryId;
  categoryLabel: string;
  description: string;
  tags: string[];
  thumbnail: string;
  href: string;
};

type Filter = { id: CategoryId; label: string; count: number; glyph: string };

export function GalleryGrid({ items, filters }: { items: Item[]; filters: Filter[] }) {
  const [active, setActive] = useState<CategoryId | "all">("all");
  const [query, setQuery] = useState("");

  const visible = useMemo(() => {
    const q = query.trim().toLowerCase();
    return items.filter((it) => {
      const matchCat = active === "all" || it.category === active;
      const matchQuery =
        !q ||
        it.name.toLowerCase().includes(q) ||
        it.description.toLowerCase().includes(q) ||
        it.tags.some((t) => t.toLowerCase().includes(q));
      return matchCat && matchQuery;
    });
  }, [items, active, query]);

  return (
    <div>
      {/* Controls */}
      <div className="flex flex-col gap-4 lg:flex-row lg:items-center lg:justify-between">
        <div className="flex flex-wrap gap-2">
          <FilterChip label="Tất cả" count={items.length} glyph="✦" active={active === "all"} onClick={() => setActive("all")} />
          {filters.map((f) => (
            <FilterChip
              key={f.id}
              label={f.label}
              count={f.count}
              glyph={f.glyph}
              active={active === f.id}
              onClick={() => setActive(f.id)}
            />
          ))}
        </div>
        <div className="relative w-full lg:w-72">
          <span className="pointer-events-none absolute left-3 top-1/2 -translate-y-1/2 text-[var(--shell-muted)]">⌕</span>
          <input
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Tìm template…"
            className="w-full rounded-xl border border-[var(--shell-border)] bg-[var(--shell-panel)] py-2.5 pl-9 pr-3 text-sm text-[var(--shell-text)] placeholder:text-[var(--shell-muted)] focus:border-[var(--shell-accent)] focus:outline-none"
          />
        </div>
      </div>

      {/* Grid */}
      <motion.div layout className="mt-8 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
        <AnimatePresence mode="popLayout">
          {visible.map((it) => (
            <motion.a
              layout
              key={`${it.category}-${it.slug}`}
              href={it.href}
              initial={{ opacity: 0, scale: 0.96 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.96 }}
              transition={{ duration: 0.3 }}
              className="group overflow-hidden rounded-2xl border border-[var(--shell-border)] bg-[var(--shell-panel)] transition-colors hover:border-[var(--shell-accent)]"
            >
              <div className="relative aspect-[16/11] overflow-hidden">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                  src={it.thumbnail}
                  alt={`${it.name} template preview`}
                  className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
                />
                <span className="absolute left-3 top-3 rounded-full bg-black/60 px-2.5 py-1 text-xs font-medium capitalize text-white backdrop-blur">
                  {it.categoryLabel}
                </span>
                <div className="absolute inset-x-0 bottom-0 flex translate-y-2 items-center justify-center gap-2 bg-gradient-to-t from-black/70 to-transparent p-4 opacity-0 transition-all duration-300 group-hover:translate-y-0 group-hover:opacity-100">
                  <span className="rounded-lg bg-white px-4 py-2 text-sm font-semibold text-slate-900">Xem & tuỳ biến →</span>
                </div>
              </div>
              <div className="p-5">
                <h3 className="text-lg font-semibold text-[var(--shell-text)]">{it.name}</h3>
                <p className="mt-1.5 text-sm leading-relaxed text-[var(--shell-muted)]">{it.description}</p>
                <div className="mt-3 flex flex-wrap gap-1.5">
                  {it.tags.slice(0, 3).map((t) => (
                    <span key={t} className="rounded-md bg-white/5 px-2 py-0.5 text-xs text-[var(--shell-muted)]">
                      {t}
                    </span>
                  ))}
                </div>
              </div>
            </motion.a>
          ))}
        </AnimatePresence>
      </motion.div>

      {visible.length === 0 ? (
        <div className="mt-16 text-center text-[var(--shell-muted)]">
          Không có template nào khớp “{query}”. Thử từ khoá khác hoặc bỏ bộ lọc.
        </div>
      ) : null}
    </div>
  );
}

function FilterChip({
  label,
  count,
  glyph,
  active,
  onClick,
}: {
  label: string;
  count: number;
  glyph: string;
  active: boolean;
  onClick: () => void;
}) {
  return (
    <button
      type="button"
      onClick={onClick}
      className={`inline-flex items-center gap-2 rounded-full border px-4 py-2 text-sm font-medium transition-colors ${
        active
          ? "border-transparent bg-[var(--shell-accent)] text-white"
          : "border-[var(--shell-border)] bg-[var(--shell-panel)] text-[var(--shell-muted)] hover:text-[var(--shell-text)]"
      }`}
    >
      <span aria-hidden>{glyph}</span>
      {label}
      <span className={`rounded-full px-1.5 text-xs ${active ? "bg-white/20" : "bg-white/5"}`}>{count}</span>
    </button>
  );
}
