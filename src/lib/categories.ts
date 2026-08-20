// The category taxonomy — organized by business type.
// Other projects pull templates by these category ids.

export type CategoryId =
  | "retail"
  | "restaurants"
  | "services"
  | "memberships"
  | "classes"
  | "events"
  | "information";

export type Category = {
  id: CategoryId;
  label: string;
  /** Short blurb shown on the gallery. */
  tagline: string;
  /** Emoji/glyph used as a lightweight category marker. */
  glyph: string;
};

export const categories: Category[] = [
  { id: "retail", label: "Bán lẻ", tagline: "Cửa hàng ưu tiên sản phẩm cho shop và boutique.", glyph: "🛍️" },
  { id: "restaurants", label: "Nhà hàng", tagline: "Trang web theo thực đơn cho quán ăn, cà phê, bar.", glyph: "🍽️" },
  { id: "services", label: "Dịch vụ", tagline: "Trang đặt lịch, tạo tin cậy cho dân dịch vụ.", glyph: "🧰" },
  { id: "memberships", label: "Thành viên", tagline: "Gói theo hạng và cộng đồng đăng ký định kỳ.", glyph: "🎟️" },
  { id: "classes", label: "Lớp học", tagline: "Thời khoá biểu và ghi danh cho studio, khoá học.", glyph: "🧘" },
  { id: "events", label: "Sự kiện", tagline: "Lịch diễn, bán vé và tạo sức hút cho sự kiện.", glyph: "🎫" },
  { id: "information", label: "Thông tin", tagline: "Trang nhiều nội dung cho tổ chức và cộng đồng.", glyph: "📰" },
];

export const categoryById: Record<CategoryId, Category> = Object.fromEntries(
  categories.map((c) => [c.id, c]),
) as Record<CategoryId, Category>;
