"use client";

import { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { Media } from "@/components/ui/primitives";
import { useCart } from "./cart-context";

/** Cửa sổ chi tiết sản phẩm — mở khi bấm vào một sản phẩm trong lưới. */
export function ProductDetail() {
  const { activeProduct, closeProduct, add, openCart } = useCart();
  const [qty, setQty] = useState(1);

  const product = activeProduct;

  return (
    <AnimatePresence
      onExitComplete={() => setQty(1)}
    >
      {product ? (
        <motion.div
          className="fixed inset-0 z-[70] flex items-end justify-center bg-black/60 p-0 sm:items-center sm:p-6"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.3 }}
          onClick={closeProduct}
        >
          <motion.div
            className="relative flex max-h-[92vh] w-full max-w-3xl flex-col overflow-hidden rounded-t-theme-lg bg-surface sm:rounded-theme-lg"
            initial={{ y: 40, opacity: 0, scale: 0.98 }}
            animate={{ y: 0, opacity: 1, scale: 1 }}
            exit={{ y: 40, opacity: 0, scale: 0.98 }}
            transition={{ duration: 0.35, ease: [0.4, 0, 0.2, 1] }}
            onClick={(e) => e.stopPropagation()}
          >
            <button
              type="button"
              onClick={closeProduct}
              aria-label="Đóng"
              className="absolute right-3 top-3 z-10 grid h-10 w-10 place-items-center rounded-full bg-black/40 text-xl text-white backdrop-blur hover:bg-black/60"
            >
              ×
            </button>
            <div className="grid gap-0 overflow-y-auto sm:grid-cols-2">
              <Media src={product.image} alt={product.name} ratio="1 / 1" rounded={false} className="sm:h-full" />
              <div className="flex flex-col p-6 sm:p-8">
                {product.badge ? (
                  <span className="mb-3 inline-block w-fit rounded-theme bg-brand-soft px-2.5 py-1 text-xs font-semibold text-brand">{product.badge}</span>
                ) : null}
                <h2 className="font-heading text-2xl font-bold text-ink">{product.name}</h2>
                <div className="mt-2 font-heading text-2xl font-bold text-brand">{product.price}</div>
                <p className="mt-4 text-sm leading-relaxed text-ink-muted">
                  {product.description ??
                    "Sản phẩm được tuyển chọn kỹ lưỡng, chất lượng cao và giao nhanh. Thêm vào giỏ để tiếp tục mua sắm hoặc thanh toán bằng mã QR."}
                </p>

                <div className="mt-6 flex items-center gap-4">
                  <span className="text-sm font-medium text-ink">Số lượng</span>
                  <div className="inline-flex items-center rounded-theme border border-line">
                    <button type="button" onClick={() => setQty((q) => Math.max(1, q - 1))} className="h-9 w-9 text-lg text-ink hover:text-brand" aria-label="Giảm">−</button>
                    <span className="w-8 text-center text-sm font-semibold text-ink">{qty}</span>
                    <button type="button" onClick={() => setQty((q) => q + 1)} className="h-9 w-9 text-lg text-ink hover:text-brand" aria-label="Tăng">+</button>
                  </div>
                </div>

                <div className="mt-auto flex flex-col gap-3 pt-6">
                  <button
                    type="button"
                    onClick={() => {
                      add(product, qty);
                      closeProduct();
                      openCart();
                    }}
                    className="w-full rounded-theme bg-brand px-5 py-3 text-sm font-semibold text-brand-fg transition-transform hover:-translate-y-0.5"
                  >
                    Thêm vào giỏ hàng
                  </button>
                  <button type="button" onClick={closeProduct} className="w-full rounded-theme border border-line px-5 py-3 text-sm font-semibold text-ink">
                    Tiếp tục xem
                  </button>
                </div>
              </div>
            </div>
          </motion.div>
        </motion.div>
      ) : null}
    </AnimatePresence>
  );
}
