"use client";

import { createContext, useContext, useEffect, useMemo, useState, type ReactNode } from "react";
import type { Product } from "@/lib/blocks";

export type CartLine = {
  id: string;
  name: string;
  price: string;
  priceValue: number;
  image: string;
  qty: number;
};

type CartContextValue = {
  lines: CartLine[];
  count: number;
  subtotal: number;
  add: (product: Product, qty?: number) => void;
  setQty: (id: string, qty: number) => void;
  remove: (id: string) => void;
  clear: () => void;
  // giao diện
  cartOpen: boolean;
  openCart: () => void;
  closeCart: () => void;
  activeProduct: Product | null;
  openProduct: (product: Product) => void;
  closeProduct: () => void;
};

const CartContext = createContext<CartContextValue | null>(null);

export function useCart() {
  const ctx = useContext(CartContext);
  if (!ctx) throw new Error("useCart phải nằm trong <CartProvider>");
  return ctx;
}

/** Lấy giá trị số từ chuỗi giá kiểu "89.000₫", "từ 60.000₫"… */
export function parsePrice(price: string): number {
  const match = price.replace(/\./g, "").match(/\d+/);
  return match ? Number(match[0]) : 0;
}

/** Định dạng số thành tiền Việt: 89000 -> "89.000₫". */
export function formatVnd(value: number): string {
  return `${Math.round(value).toLocaleString("vi-VN")}₫`;
}

const STORAGE_KEY = "tpl-cart";

export function CartProvider({ children }: { children: ReactNode }) {
  const [lines, setLines] = useState<CartLine[]>([]);
  const [cartOpen, setCartOpen] = useState(false);
  const [activeProduct, setActiveProduct] = useState<Product | null>(null);

  // Nạp giỏ hàng từ localStorage (chỉ client, tránh lệch hydration).
  useEffect(() => {
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      if (raw) setLines(JSON.parse(raw));
    } catch {
      /* bỏ qua */
    }
  }, []);

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(lines));
    } catch {
      /* bỏ qua */
    }
  }, [lines]);

  const value = useMemo<CartContextValue>(() => {
    const count = lines.reduce((n, l) => n + l.qty, 0);
    const subtotal = lines.reduce((s, l) => s + l.priceValue * l.qty, 0);
    return {
      lines,
      count,
      subtotal,
      add: (product, qty = 1) =>
        setLines((prev) => {
          const id = product.name;
          const existing = prev.find((l) => l.id === id);
          if (existing) return prev.map((l) => (l.id === id ? { ...l, qty: l.qty + qty } : l));
          return [...prev, { id, name: product.name, price: product.price, priceValue: parsePrice(product.price), image: product.image, qty }];
        }),
      setQty: (id, qty) => setLines((prev) => prev.flatMap((l) => (l.id === id ? (qty <= 0 ? [] : [{ ...l, qty }]) : [l]))),
      remove: (id) => setLines((prev) => prev.filter((l) => l.id !== id)),
      clear: () => setLines([]),
      cartOpen,
      openCart: () => setCartOpen(true),
      closeCart: () => setCartOpen(false),
      activeProduct,
      openProduct: (product) => setActiveProduct(product),
      closeProduct: () => setActiveProduct(null),
    };
  }, [lines, cartOpen, activeProduct]);

  return <CartContext.Provider value={value}>{children}</CartContext.Provider>;
}
