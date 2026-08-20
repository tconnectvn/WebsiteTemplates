# Thư viện Template — Giao diện web cho mọi ngành nghề

Thư viện **template website Next.js, tuỳ biến được, giao diện 100% tiếng Việt**, phân theo
ngành — **bán lẻ, nhà hàng, dịch vụ, thành viên, lớp học, sự kiện, thông tin** — với **5 template
theo ngành nhỏ cho mỗi nhóm (tổng 35 template)**.

- 🏭 **Theo ngành cụ thể** — ví dụ Bán lẻ có: Thời trang, Mỹ phẩm, Đồ uống nhà làm, Nón & Phụ
  kiện, Hoa tươi; Nhà hàng có: Cà phê, Pizza, Sushi, Tiệm bánh, Quán cocktail; v.v.
- 🛒 **Giỏ hàng + thanh toán QR** — với template bán lẻ: bấm sản phẩm → **chi tiết** → **thêm
  vào giỏ** → **ngăn giỏ trượt** → **mã QR tạo phía client** (không backend, không giao dịch thật).
- 🎨 **Tuỳ biến** — màu sắc, phông chữ, bo góc gói trong một đối tượng `theme`. Chỉnh trực tiếp
  trong bộ tuỳ biến hoặc override từ dự án khác. Có 7 preset dựng sẵn.
- ✨ **Hiệu ứng** — scroll-reveal, navbar dính, marquee, hover, lightbox ảnh (Framer Motion).
  Tôn trọng `prefers-reduced-motion`.
- 📱 **Xem trên khung thiết bị thật** — bộ tuỳ biến hiển thị template trong **khung điện thoại /
  máy tính bảng / trình duyệt** bằng iframe, nên mobile **reflow thật ở 390px** (menu trượt
  full-screen), không phải chỉ thu nhỏ. Menu mobile **trượt phải→trái, ~350ms**.
- 🖼 **Ảnh cục bộ** — script build tải ảnh royalty-free theo ngành vào `/public/static/photos`,
  runtime chỉ đọc file local (chạy offline trong Docker). Thiếu ảnh thì fallback SVG tự tạo.
- 🚫 **Không cần backend** — Next.js tĩnh, đóng gói thành Docker image standalone.

---

## Ảnh giao diện

**Gallery (trang chủ)** — lưới lọc/tìm kiếm 35 template theo 7 ngành:

![Trang chủ — gallery template](docs/screenshots/01-home.png)

**Bộ tuỳ biến (preview)** — xem template trong khung thiết bị + chỉnh màu/phông/bo góc, sinh sẵn đoạn `themeOverride`:

![Bộ tuỳ biến — khung máy tính](docs/screenshots/02-preview.png)

**Xem ở khung điện thoại** — cùng bộ tuỳ biến, template **reflow thật ở 390px** (menu hamburger):

![Bộ tuỳ biến — khung điện thoại](docs/screenshots/03-preview-mobile.png)

---

## Chạy nhanh

```bash
npm install
npm run dev            # tự tạo ảnh SVG rồi mở http://localhost:3000

# Tải ảnh royalty-free theo ngành (tuỳ chọn — xem mục bản quyền bên dưới)
npm run photos        # tải ảnh vào public/static/photos + tạo manifest
npm run build && npm start

# Docker (không backend)
docker compose up --build            # http://localhost:3000
docker compose --profile dev up      # hot-reload trong container
```

---

## Ảnh & bản quyền  ⚠️ đọc trước khi lên production

`npm run photos` tự chọn nguồn:

| Nguồn | Kích hoạt | Giấy phép | Ghi công |
|---|---|---|---|
| **Pexels** | có env `PEXELS_API_KEY` | Pexels License | Không cần |
| **Unsplash** | có env `UNSPLASH_ACCESS_KEY` | Unsplash License | Không cần |
| **loremflickr** (mặc định) | không cần key | Flickr **Creative Commons** | **Thường phải ghi công** |

Nguồn mặc định (loremflickr) trả ảnh Creative Commons, **một số ảnh yêu cầu ghi công**. Rất hợp
để demo, nhưng khi lên production nên: (1) đặt `PEXELS_API_KEY`/`UNSPLASH_ACCESS_KEY` rồi chạy
`npm run photos --force`, hoặc (2) thả ảnh bạn có bản quyền vào `public/static/photos/<ngành>/`,
hoặc (3) xoá manifest để dùng ảnh SVG gốc (0 nghĩa vụ bản quyền).

---

## Cấu trúc

```
scripts/
  image-targets.mjs      # nguồn duy nhất: 35 ngành + từ khoá + vai trò ảnh
  generate-assets.mjs    # ảnh SVG fallback theo từng ngành
  fetch-photos.mjs       # tải ảnh royalty-free -> public/static/photos + manifest
src/
  app/
    page.tsx             # GALLERY — lưới lọc/tìm kiếm (35 template)
    preview/[category]/[slug]/
      page.tsx            #   → bộ TUỲ BIẾN (chỉnh theme + xem theo khung thiết bị)
      full/page.tsx       #   → bản render đầy đủ (được nhúng trong iframe khung thiết bị)
  lib/
    categories.ts         # phân loại 7 ngành
    theme.ts              # TemplateTheme + preset + helper
    blocks.ts             # kiểu block/section + TemplateDefinition
    images.ts             # resolver img()/thumb(): ảnh-hoặc-SVG
    registry.ts           # ★ CHỈ MỤC — mọi template, để dự án khác import
  templates/
    _shared.ts            # helper builder (nav, features, gallery, faq, cta, footer…)
    retail.ts … information.ts   # 1 builder + 5 spec ngành cho mỗi nhóm
  components/
    template-renderer.tsx # TemplateDefinition → trang hoàn chỉnh (bọc CartProvider)
    blocks/*              # component section (hero, menu, pricing, schedule…)
    commerce/*            # cart-context, product-card, product-detail, cart-drawer (QR)
    gallery/*             # lưới gallery, bộ tuỳ biến, full-preview khung thiết bị
```

`src/lib/registry.ts` là **file tổng hợp**: gom mọi template và là nơi các dự án khác import.

---

## Dùng một template trong dự án khác

Mọi `TemplateDefinition` là dữ liệu thuần, serialize được.

```tsx
import { getTemplate, templatesByCategory } from "@/lib/registry";
import { TemplateRenderer } from "@/components/template-renderer";

const template = getTemplate("retail", "florist")!;   // một template ngành
const banLe = templatesByCategory("retail");           // mọi template bán lẻ

export default function Page() {
  return (
    <TemplateRenderer
      template={template}
      themeOverride={{ colors: { primary: "#0f766e" }, radius: "8px" }}  // tuỳ biến
      // blocks={template.blocks.filter(b => b.type !== "testimonials")}  // hoặc sửa section
    />
  );
}
```

Bộ tuỳ biến (`/preview/<category>/<slug>`) sinh sẵn đoạn `themeOverride` — chỉnh màu/phông/bo góc
rồi bấm **Sao chép**.

---

## Giỏ hàng & thanh toán QR (frontend-only)

Bật cho template bán lẻ qua cờ `cart: true` trên block `navbar`. Toàn bộ trạng thái nằm ở
`CartProvider` (client, lưu `localStorage`), không backend:

- `ProductCard` → mở `ProductDetail` (chi tiết + chọn số lượng + thêm vào giỏ).
- `CartDrawer` → ngăn giỏ trượt từ phải, sửa số lượng, "Tạm tính".
- Thanh toán → **mã QR sinh phía client** (thư viện `qrcode`), có mã đơn hàng và xác nhận.
  Đây là QR minh hoạ — **không thực hiện giao dịch thật**.

Muốn thêm "đặt món" cho nhà hàng chỉ cần tái dùng cơ chế này cho block `menu`.

---

## Thêm một template mới

1. Thêm dòng từ khoá vào `scripts/image-targets.mjs` (để tạo/tải ảnh).
2. Thêm spec ngành vào mảng trong `src/templates/<category>.ts` tương ứng.
3. Chạy `npm run assets` (và tuỳ chọn `npm run photos --only <slug>`).

Template sẽ tự xuất hiện trong gallery, số đếm theo ngành và các route xem trước.

## Danh mục & ngành (35 template)

| Nhóm | Template |
|---|---|
| Bán lẻ | Thời trang · Mỹ phẩm · Đồ uống nhà làm · Nón & Phụ kiện · Hoa tươi |
| Nhà hàng | Cà phê · Pizza · Sushi · Tiệm bánh · Quán cocktail |
| Dịch vụ | Salon tóc · Barber · Chụp ảnh · Vệ sinh nhà · Huấn luyện cá nhân |
| Thành viên | Phòng gym · Coworking · CLB Yoga · CLB rượu vang · Cộng đồng Makers |
| Lớp học | Yoga · Nấu ăn · Âm nhạc · Mỹ thuật · Lập trình |
| Sự kiện | Lễ hội âm nhạc · Hội nghị · Triển lãm cưới · Lễ hội ẩm thực · Triển lãm nghệ thuật |
| Thông tin | Phi lợi nhuận · Nhà thờ · Trường học · Phòng khám · Bất động sản |
