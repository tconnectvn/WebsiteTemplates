"use client";

import { useEffect, useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import type { NavbarBlock } from "@/lib/blocks";
import { Container, Button } from "@/components/ui/primitives";
import { useCart } from "@/components/commerce/cart-context";

export function Navbar({ block }: { block: NavbarBlock }) {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  const reduce = useReducedMotion();
  const { count, openCart } = useCart();

  useEffect(() => {
    if (!block.sticky) return;
    const onScroll = () => setScrolled(window.scrollY > 12);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, [block.sticky]);

  useEffect(() => {
    if (!open) return;
    const prev = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setOpen(false);
    window.addEventListener("keydown", onKey);
    return () => {
      document.body.style.overflow = prev;
      window.removeEventListener("keydown", onKey);
    };
  }, [open]);

  const DURATION = 0.35;
  const ease = [0.4, 0, 0.2, 1] as const;

  const cartLabel = block.cta?.label ?? "Giỏ hàng";

  return (
    <header
      className={`${block.sticky ? "sticky top-0 z-50" : ""} transition-all duration-300 ${
        scrolled ? "border-b border-line bg-page/80 backdrop-blur-md" : "bg-transparent"
      }`}
    >
      <Container className="flex h-16 items-center justify-between sm:h-20">
        <a href="#top" className="font-heading text-lg font-bold tracking-tight text-ink">
          {block.brand}
        </a>

        <nav className="hidden items-center gap-8 md:flex">
          {block.links.map((l) => (
            <a key={l.label} href={l.href} className="text-sm font-medium text-ink-muted transition-colors hover:text-brand">
              {l.label}
            </a>
          ))}
        </nav>

        <div className="flex items-center gap-2">
          {/* CTA / giỏ hàng cho desktop */}
          <div className="hidden md:block">
            {block.cta ? (
              block.cart ? (
                <button
                  type="button"
                  onClick={openCart}
                  className="inline-flex items-center gap-2 rounded-theme bg-brand px-5 py-2.5 text-sm font-semibold text-brand-fg transition-transform hover:-translate-y-0.5"
                >
                  🛒 {cartLabel} ({count})
                </button>
              ) : (
                <Button cta={block.cta} />
              )
            ) : null}
          </div>

          {/* Nút giỏ hàng trên thanh mobile */}
          {block.cart ? (
            <button
              type="button"
              onClick={openCart}
              aria-label="Mở giỏ hàng"
              className="relative inline-flex h-10 w-10 items-center justify-center rounded-theme text-ink md:hidden"
            >
              <span className="text-xl">🛒</span>
              {count > 0 ? (
                <span className="absolute -right-0.5 -top-0.5 grid h-5 min-w-5 place-items-center rounded-full bg-brand px-1 text-[11px] font-bold text-brand-fg">
                  {count}
                </span>
              ) : null}
            </button>
          ) : null}

          {/* Hamburger */}
          <button
            type="button"
            aria-label="Mở menu"
            aria-expanded={open}
            onClick={() => setOpen(true)}
            className="inline-flex h-10 w-10 items-center justify-center rounded-theme text-ink md:hidden"
          >
            <div className="space-y-1.5">
              <span className="block h-0.5 w-6 bg-current" />
              <span className="block h-0.5 w-6 bg-current" />
              <span className="block h-0.5 w-6 bg-current" />
            </div>
          </button>
        </div>
      </Container>

      {/* Menu mobile trượt toàn màn hình */}
      <AnimatePresence>
        {open ? (
          <motion.div
            key="mobile-menu"
            className="fixed inset-0 z-[60] flex flex-col bg-page md:hidden"
            initial={reduce ? { opacity: 0 } : { x: "100%" }}
            animate={reduce ? { opacity: 1 } : { x: 0 }}
            exit={reduce ? { opacity: 0 } : { x: "100%" }}
            transition={{ duration: DURATION, ease }}
          >
            <div className="flex h-16 items-center justify-between px-5 sm:h-20 sm:px-8">
              <span className="font-heading text-lg font-bold tracking-tight text-ink">{block.brand}</span>
              <button type="button" aria-label="Đóng menu" onClick={() => setOpen(false)} className="inline-flex h-10 w-10 items-center justify-center rounded-theme text-ink">
                <div className="relative h-6 w-6">
                  <span className="absolute left-0 top-1/2 block h-0.5 w-6 -translate-y-1/2 rotate-45 bg-current" />
                  <span className="absolute left-0 top-1/2 block h-0.5 w-6 -translate-y-1/2 -rotate-45 bg-current" />
                </div>
              </button>
            </div>

            <nav className="flex flex-1 flex-col justify-center gap-2 px-5 sm:px-8">
              {block.links.map((l, i) => (
                <motion.a
                  key={l.label}
                  href={l.href}
                  onClick={() => setOpen(false)}
                  className="border-b border-line py-4 font-heading text-3xl font-bold text-ink transition-colors hover:text-brand"
                  initial={reduce ? undefined : { opacity: 0, x: 24 }}
                  animate={reduce ? undefined : { opacity: 1, x: 0 }}
                  transition={{ duration: 0.3, delay: 0.12 + i * 0.06, ease }}
                >
                  {l.label}
                </motion.a>
              ))}
            </nav>

            {block.cta ? (
              <div className="px-5 pb-10 sm:px-8">
                {block.cart ? (
                  <button
                    type="button"
                    onClick={() => {
                      setOpen(false);
                      openCart();
                    }}
                    className="w-full rounded-theme bg-brand px-7 py-3.5 text-base font-semibold text-brand-fg"
                  >
                    🛒 {cartLabel} ({count})
                  </button>
                ) : (
                  <Button cta={block.cta} size="lg" className="w-full" />
                )}
              </div>
            ) : null}
          </motion.div>
        ) : null}
      </AnimatePresence>
    </header>
  );
}
