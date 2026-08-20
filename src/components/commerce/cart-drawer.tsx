"use client";

import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import QRCode from "qrcode";
import { useCart, formatVnd } from "./cart-context";

type Step = "cart" | "qr" | "done";

export function CartDrawer() {
  const { lines, count, subtotal, setQty, remove, clear, cartOpen, closeCart } = useCart();
  const [step, setStep] = useState<Step>("cart");
  const [qr, setQr] = useState<string | null>(null);
  const [orderId, setOrderId] = useState<string | null>(null);

  // Khoá cuộn trang khi mở giỏ.
  useEffect(() => {
    if (!cartOpen) return;
    const prev = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    return () => {
      document.body.style.overflow = prev;
    };
  }, [cartOpen]);

  // Tạo mã QR thanh toán (hoàn toàn phía client, không cần backend).
  useEffect(() => {
    if (step !== "qr") return;
    const id = "DH" + Math.floor(100000 + Math.random() * 900000);
    setOrderId(id);
    const payload = `THANHTOAN|MaDH:${id}|Tong:${Math.round(subtotal)}VND|SP:${count}`;
    QRCode.toDataURL(payload, { width: 320, margin: 1 }).then(setQr).catch(() => setQr(null));
  }, [step, subtotal, count]);

  function reset() {
    setStep("cart");
    setQr(null);
    setOrderId(null);
  }
  function handleClose() {
    closeCart();
    // Đợi drawer trượt ra rồi mới reset để tránh giật.
    setTimeout(reset, 400);
  }

  return (
    <AnimatePresence>
      {cartOpen ? (
        <div className="fixed inset-0 z-[65]">
          {/* Lớp mờ nền */}
          <motion.div
            className="absolute inset-0 bg-black/50"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.35 }}
            onClick={handleClose}
          />
          {/* Ngăn giỏ trượt từ phải sang trái */}
          <motion.aside
            className="absolute right-0 top-0 flex h-full w-full max-w-md flex-col bg-page shadow-2xl"
            initial={{ x: "100%" }}
            animate={{ x: 0 }}
            exit={{ x: "100%" }}
            transition={{ duration: 0.35, ease: [0.4, 0, 0.2, 1] }}
          >
            <header className="flex items-center justify-between border-b border-line px-5 py-4">
              <h2 className="font-heading text-lg font-bold text-ink">
                {step === "cart" ? `Giỏ hàng (${count})` : step === "qr" ? "Thanh toán QR" : "Hoàn tất"}
              </h2>
              <button type="button" onClick={handleClose} aria-label="Đóng" className="grid h-9 w-9 place-items-center rounded-full text-xl text-ink hover:bg-surface-alt">
                ×
              </button>
            </header>

            {/* Bước 1: giỏ hàng */}
            {step === "cart" ? (
              <>
                <div className="flex-1 overflow-y-auto px-5 py-4">
                  {lines.length === 0 ? (
                    <div className="mt-20 text-center text-ink-muted">
                      <div className="text-4xl">🛍️</div>
                      <p className="mt-3">Giỏ hàng đang trống.</p>
                    </div>
                  ) : (
                    <ul className="space-y-4">
                      {lines.map((l) => (
                        <li key={l.id} className="flex gap-3">
                          {/* eslint-disable-next-line @next/next/no-img-element */}
                          <img src={l.image} alt={l.name} className="h-20 w-20 shrink-0 rounded-theme object-cover" />
                          <div className="flex min-w-0 flex-1 flex-col">
                            <div className="flex justify-between gap-2">
                              <span className="truncate font-medium text-ink">{l.name}</span>
                              <button type="button" onClick={() => remove(l.id)} className="text-xs text-ink-muted hover:text-brand">Xoá</button>
                            </div>
                            <span className="text-sm text-brand">{l.price}</span>
                            <div className="mt-auto inline-flex w-fit items-center rounded-theme border border-line">
                              <button type="button" onClick={() => setQty(l.id, l.qty - 1)} className="h-8 w-8 text-ink hover:text-brand" aria-label="Giảm">−</button>
                              <span className="w-8 text-center text-sm font-semibold text-ink">{l.qty}</span>
                              <button type="button" onClick={() => setQty(l.id, l.qty + 1)} className="h-8 w-8 text-ink hover:text-brand" aria-label="Tăng">+</button>
                            </div>
                          </div>
                        </li>
                      ))}
                    </ul>
                  )}
                </div>
                {lines.length > 0 ? (
                  <footer className="border-t border-line px-5 py-4">
                    <div className="flex items-center justify-between">
                      <span className="text-ink-muted">Tạm tính</span>
                      <span className="font-heading text-xl font-bold text-ink">{formatVnd(subtotal)}</span>
                    </div>
                    <button type="button" onClick={() => setStep("qr")} className="mt-4 w-full rounded-theme bg-brand px-5 py-3 text-sm font-semibold text-brand-fg transition-transform hover:-translate-y-0.5">
                      Thanh toán bằng QR
                    </button>
                    <button type="button" onClick={clear} className="mt-2 w-full text-center text-xs text-ink-muted hover:text-brand">Xoá tất cả</button>
                  </footer>
                ) : null}
              </>
            ) : null}

            {/* Bước 2: mã QR */}
            {step === "qr" ? (
              <div className="flex flex-1 flex-col items-center overflow-y-auto px-5 py-8 text-center">
                <p className="text-ink-muted">Quét mã để thanh toán</p>
                <div className="mt-1 font-heading text-2xl font-bold text-ink">{formatVnd(subtotal)}</div>
                <div className="mt-6 rounded-theme-lg border border-line bg-white p-4">
                  {qr ? (
                    // eslint-disable-next-line @next/next/no-img-element
                    <img src={qr} alt="Mã QR thanh toán" width={240} height={240} className="h-60 w-60" />
                  ) : (
                    <div className="grid h-60 w-60 place-items-center text-ink-muted">Đang tạo mã…</div>
                  )}
                </div>
                {orderId ? <div className="mt-3 text-xs text-ink-muted">Mã đơn hàng: {orderId}</div> : null}
                <p className="mt-2 max-w-xs text-xs text-ink-muted">Mã QR minh hoạ, tạo phía client — không thực hiện giao dịch thật.</p>
                <button type="button" onClick={() => setStep("done")} className="mt-6 w-full rounded-theme bg-brand px-5 py-3 text-sm font-semibold text-brand-fg">
                  Tôi đã thanh toán
                </button>
                <button type="button" onClick={() => setStep("cart")} className="mt-2 w-full text-center text-xs text-ink-muted hover:text-brand">← Quay lại giỏ hàng</button>
              </div>
            ) : null}

            {/* Bước 3: hoàn tất */}
            {step === "done" ? (
              <div className="flex flex-1 flex-col items-center justify-center px-5 py-8 text-center">
                <motion.div initial={{ scale: 0 }} animate={{ scale: 1 }} transition={{ type: "spring", stiffness: 300, damping: 18 }} className="grid h-20 w-20 place-items-center rounded-full bg-brand text-4xl text-brand-fg">
                  ✓
                </motion.div>
                <h3 className="mt-6 font-heading text-xl font-bold text-ink">Cảm ơn bạn!</h3>
                <p className="mt-2 text-ink-muted">Đơn hàng {orderId} đã được ghi nhận.</p>
                <button
                  type="button"
                  onClick={() => {
                    clear();
                    handleClose();
                  }}
                  className="mt-8 w-full rounded-theme bg-brand px-5 py-3 text-sm font-semibold text-brand-fg"
                >
                  Xong
                </button>
              </div>
            ) : null}
          </motion.aside>
        </div>
      ) : null}
    </AnimatePresence>
  );
}
