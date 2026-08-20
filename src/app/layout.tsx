import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Thư viện Template — Giao diện web cho mọi ngành nghề",
  description:
    "Thư viện template website Next.js sạch bản quyền, tuỳ biến được, phân theo ngành: bán lẻ, nhà hàng, dịch vụ, thành viên, lớp học, sự kiện và thông tin.",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      {/* Web fonts referenced by the theme presets. Falls back to system-ui offline. */}
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link
          href="https://fonts.googleapis.com/css2?family=Space+Grotesk:wght@400;500;700&family=Fraunces:opsz,wght@9..144,400;9..144,600&family=Plus+Jakarta+Sans:wght@400;500;700;800&family=Poppins:wght@400;500;600;700&display=swap"
          rel="stylesheet"
        />
      </head>
      <body>{children}</body>
    </html>
  );
}
