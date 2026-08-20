"use client";

import type { Product } from "@/lib/blocks";
import { Media } from "@/components/ui/primitives";
import { Reveal } from "@/components/ui/reveal";
import { useCart } from "./cart-context";

/** Thẻ sản phẩm trong lưới — bấm để mở chi tiết, hoặc thêm nhanh vào giỏ. */
export function ProductCard({ product, index }: { product: Product; index: number }) {
  const { openProduct, add, openCart } = useCart();
  return (
    <Reveal delay={(index % 4) * 0.06} from="up">
      <div className="group block">
        <button type="button" onClick={() => openProduct(product)} className="relative block w-full overflow-hidden rounded-theme-lg bg-surface-alt text-left">
          <Media src={product.image} alt={product.name} ratio="1 / 1" rounded={false} className="transition-transform duration-500 group-hover:scale-105" />
          {product.badge ? (
            <span className="absolute left-3 top-3 rounded-theme bg-brand px-2.5 py-1 text-xs font-semibold text-brand-fg">{product.badge}</span>
          ) : null}
          <span
            role="button"
            tabIndex={0}
            onClick={(e) => {
              e.stopPropagation();
              add(product);
              openCart();
            }}
            onKeyDown={(e) => {
              if (e.key === "Enter" || e.key === " ") {
                e.stopPropagation();
                add(product);
                openCart();
              }
            }}
            className="absolute bottom-3 right-3 inline-flex h-10 w-10 translate-y-2 items-center justify-center rounded-full bg-brand text-lg font-bold text-brand-fg opacity-0 shadow-lg transition-all duration-300 group-hover:translate-y-0 group-hover:opacity-100"
            aria-label={`Thêm ${product.name} vào giỏ`}
          >
            +
          </span>
        </button>
        <button type="button" onClick={() => openProduct(product)} className="mt-3 flex w-full items-baseline justify-between gap-2 text-left">
          <h3 className="font-medium text-ink group-hover:text-brand">{product.name}</h3>
          <span className="font-heading font-semibold text-ink">{product.price}</span>
        </button>
      </div>
    </Reveal>
  );
}
