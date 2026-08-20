import type { TemplateDefinition, Product } from "@/lib/blocks";
import { themePresets } from "@/lib/theme";
import { thumb } from "@/lib/images";
import { type BaseSpec, img, nav, marquee, features, gallery, testimonials, cta, simpleFooter } from "./_shared";

type RetailSpec = BaseSpec & {
  products: { name: string; price: string; badge?: string; description?: string }[];
  perks: { icon: string; title: string; body: string }[];
  marquee: string[];
};

// Một builder → năm cửa hàng thời trang/mỹ phẩm/đồ uống/phụ kiện/hoa.
function buildRetail(s: RetailSpec): TemplateDefinition {
  const products: Product[] = s.products.map((p, i) => ({
    ...p,
    image: img(s.slug, (`tile-${(i % 6) + 1}`) as `tile-${number}`),
  }));
  return {
    slug: s.slug,
    name: s.label,
    category: "retail",
    description: s.description,
    tags: s.tags,
    thumbnail: thumb(s.slug),
    theme: themePresets[s.preset],
    blocks: [
      nav(s.brand, [["Cửa hàng", "#shop"], ["Giới thiệu", "#about"], ["Bộ sưu tập", "#gallery"], ["Đánh giá", "#reviews"]], ["Giỏ hàng", "#shop"], true),
      {
        type: "hero",
        variant: "split",
        eyebrow: s.eyebrow,
        title: s.title,
        subtitle: s.subtitle,
        primaryCta: { label: "Mua ngay", href: "#shop" },
        secondaryCta: { label: "Câu chuyện", href: "#about" },
        image: img(s.slug, "hero"),
        highlights: [
          { value: "4.9★", label: "Khách hàng đánh giá" },
          { value: "48h", label: "Giao nhanh" },
          { value: "30 ngày", label: "Đổi trả dễ dàng" },
        ],
      },
      marquee(s.marquee),
      {
        type: "products",
        eyebrow: "Nổi bật",
        title: "Sản phẩm bán chạy",
        subtitle: "Được tuyển chọn kỹ, luôn sẵn hàng và giao nhanh.",
        items: products,
      },
      features("Vì sao chọn chúng tôi", s.perks, { eyebrow: "Cam kết", columns: 3 }),
      gallery(s.slug, ["wide-1", "tile-1", "wide-2", "tile-4", "wide-3", "tile-5"], "Khoảnh khắc", `#${s.brand.replace(/[^A-Za-z]/g, "")}`),
      testimonials("Được khách hàng yêu thích", [
        { quote: "Chất lượng vượt xa mức giá. Dùng lâu vẫn như mới.", name: "Phương Anh", role: "Khách đã mua" },
        { quote: "Đóng gói đẹp, giao hàng nhanh. Mình sẽ ủng hộ dài lâu.", name: "Minh Đức", role: "Khách đã mua" },
        { quote: "Cuối cùng cũng tìm được shop mà món nào cũng ưng.", name: "Thu Hà", role: "Khách đã mua" },
      ]),
      cta("Giảm 10% cho đơn đầu tiên", "Đăng ký nhận tin để được ưu tiên mua hàng mới và giá thành viên.", ["Tham gia ngay", "#"], undefined, img(s.slug, "hero-alt")),
      simpleFooter(s.brand, s.subtitle, "Cửa hàng", "Hỗ trợ", "Theo dõi"),
    ],
  };
}

const specs: RetailSpec[] = [
  {
    slug: "fashion",
    label: "Thời trang",
    brand: "Nhà May",
    preset: "midnight",
    description: "Cửa hàng tinh tế cho thời trang, may mặc và phong cách sống.",
    tags: ["thời trang", "quần áo", "may mặc", "boutique"],
    eyebrow: "Bộ sưu tập mới",
    title: "Những món đồ thường ngày, nâng tầm.",
    subtitle: "Thời trang may số lượng nhỏ cho tủ đồ tinh giản. Miễn phí giao cho đơn từ 500K.",
    marquee: ["Miễn phí giao từ 500K", "Hàng mới mỗi tuần", "Sản xuất có trách nhiệm", "Thành viên giảm 10%"],
    products: [
      { name: "Áo khoác linen", price: "890.000₫", badge: "Mới", description: "Linen thoáng mát, form rộng vừa phải, dễ phối." },
      { name: "Quần ống rộng", price: "1.100.000₫", description: "Chất vải rũ, tôn dáng, mặc cả ngày vẫn thoải mái." },
      { name: "Áo len merino", price: "950.000₫", badge: "Bán chạy", description: "Len merino mềm, giữ ấm tốt, không gây ngứa." },
      { name: "Áo thun cotton", price: "320.000₫", description: "Cotton 100%, form cơ bản, dễ mặc hằng ngày." },
      { name: "Đầm lụa", price: "1.400.000₫", description: "Lụa mát, dáng suông thanh lịch cho mọi dịp." },
      { name: "Áo khoác dạ", price: "2.200.000₫", badge: "Sắp hết", description: "Dạ ấm, đường may chắc chắn, phom cổ điển." },
    ],
    perks: [
      { icon: "🌱", title: "Sản xuất tử tế", body: "Chất liệu tự nhiên, xưởng may minh bạch." },
      { icon: "📦", title: "Đóng gói xanh", body: "Bao bì tái chế trên mọi đơn hàng." },
      { icon: "↩️", title: "Đổi trả dễ", body: "30 ngày, miễn phí, không hỏi lý do." },
    ],
  },
  {
    slug: "cosmetics",
    label: "Mỹ phẩm",
    brand: "Lụa Beauty",
    preset: "blossom",
    description: "Cửa hàng trong trẻo cho dưỡng da, trang điểm và làm đẹp.",
    tags: ["mỹ phẩm", "dưỡng da", "làm đẹp", "trang điểm"],
    eyebrow: "Làm đẹp lành tính",
    title: "Làn da tự lên tiếng.",
    subtitle: "Dưỡng da được kiểm nghiệm da liễu, thành phần rõ ràng, dễ hiểu.",
    marquee: ["Không thử trên động vật", "Kiểm nghiệm da liễu", "Tặng sample mỗi đơn", "Công thức thuần chay"],
    products: [
      { name: "Serum sáng da", price: "420.000₫", badge: "Bán chạy", description: "Dưỡng sáng đều màu, thấm nhanh, không bết dính." },
      { name: "Kem cấp ẩm", price: "380.000₫", description: "Khoá ẩm suốt ngày dài, dịu nhẹ cho da nhạy cảm." },
      { name: "Sữa rửa mặt dịu", price: "260.000₫", description: "Làm sạch nhẹ nhàng, không gây khô căng." },
      { name: "Bộ son tint 3 màu", price: "340.000₫", badge: "Mới", description: "Chất tint mỏng nhẹ, lên màu tự nhiên." },
      { name: "Tinh chất Vitamin C", price: "480.000₫", description: "Chống oxy hoá, làm mờ thâm, đều màu da." },
      { name: "Kem nền lụa", price: "400.000₫", description: "Lớp nền mỏng mịn, tự nhiên, bền màu." },
    ],
    perks: [
      { icon: "🐰", title: "Không thử trên động vật", body: "Chứng nhận thuần chay, an toàn." },
      { icon: "🔬", title: "Kiểm nghiệm lâm sàng", body: "Được da liễu khuyên dùng cho da nhạy cảm." },
      { icon: "🎁", title: "Tặng sample", body: "Hai mẫu thử trong mỗi đơn hàng." },
    ],
  },
  {
    slug: "homemade-drinks",
    label: "Đồ uống nhà làm",
    brand: "Ép & Rót",
    preset: "grove",
    description: "Cửa hàng tươi ngon cho nước ép, kombucha và đồ uống thủ công.",
    tags: ["đồ uống", "nước ép", "kombucha", "nhà làm"],
    eyebrow: "Ép lạnh mỗi ngày",
    title: "Đóng chai tươi mỗi sáng.",
    subtitle: "Nước ép lạnh và kombucha mẻ nhỏ, giao tận nhà hằng tuần.",
    marquee: ["Ép lạnh mỗi ngày", "Không thêm đường", "Giao trong khu vực", "Đổi vỏ tiết kiệm"],
    products: [
      { name: "Nước ép xanh", price: "80.000₫", badge: "Ưa chuộng", description: "Rau xanh cải kale, táo, chanh — tươi mát." },
      { name: "Kombucha gừng", price: "70.000₫", description: "Lên men tự nhiên, vị gừng ấm, tốt cho tiêu hoá." },
      { name: "Ép củ dền & berry", price: "80.000₫", description: "Củ dền, dâu, việt quất — màu đẹp, giàu chất chống oxy hoá." },
      { name: "Cam tăng đề kháng", price: "80.000₫", badge: "Mới", description: "Cam, nghệ, gừng — bổ sung vitamin C." },
      { name: "Liệu trình 3 ngày", price: "650.000₫", description: "Bộ nước ép thanh lọc trong 3 ngày." },
      { name: "Hộp tuần (6 chai)", price: "420.000₫", badge: "Tiết kiệm 15%", description: "Sáu chai tuỳ chọn, giao mỗi tuần." },
    ],
    perks: [
      { icon: "🥬", title: "Ép lạnh", body: "Giữ trọn dưỡng chất, không xử lý nhiệt." },
      { icon: "🚲", title: "Giao trong khu vực", body: "Tận nhà trong vòng 24 giờ." },
      { icon: "♻️", title: "Đổi vỏ chai", body: "Trả vỏ để được giảm giá đơn sau." },
    ],
  },
  {
    slug: "hats",
    label: "Nón & Phụ kiện",
    brand: "Nón Việt",
    preset: "ember",
    description: "Cửa hàng cá tính cho nón, mũ và phụ kiện thủ công.",
    tags: ["nón", "mũ", "phụ kiện", "thủ công"],
    eyebrow: "Làm thủ công",
    title: "Điểm nhấn hoàn hảo cho phong cách.",
    subtitle: "Nón mũ làm thủ công theo lối truyền thống, bền đẹp qua nhiều năm.",
    marquee: ["Làm theo yêu cầu", "Hướng dẫn chọn size", "Giao toàn quốc", "Sửa chữa trọn đời"],
    products: [
      { name: "Nón phớt dạ", price: "1.200.000₫", badge: "Bán chạy", description: "Dạ ép thủ công, phom cổ điển, hợp mọi mùa." },
      { name: "Nón cói Panama", price: "950.000₫", description: "Cói dệt tay, nhẹ và thoáng cho ngày nắng." },
      { name: "Mũ nồi", price: "680.000₫", description: "Kiểu baker boy, chất len ấm áp." },
      { name: "Nón vành rộng", price: "1.350.000₫", badge: "Mới", description: "Vành rộng che nắng, dáng thanh lịch." },
      { name: "Nón lưỡi trai sáp", price: "540.000₫", description: "Vải sáp chống nước nhẹ, cá tính." },
      { name: "Nón bucket", price: "480.000₫", description: "Trẻ trung, dễ phối, gọn gàng." },
    ],
    perks: [
      { icon: "✋", title: "Ép phom thủ công", body: "Từng chiếc tạo dáng bằng tay theo lối truyền thống." },
      { icon: "📏", title: "Vừa vặn", body: "Làm theo số đo, đúng size của bạn." },
      { icon: "🧵", title: "Sửa trọn đời", body: "Miễn phí chỉnh phom và sửa chữa." },
    ],
  },
  {
    slug: "florist",
    label: "Hoa tươi",
    brand: "Fleur Hoa",
    preset: "blossom",
    description: "Cửa hàng lãng mạn cho hoa tươi, bó hoa và hoa sự kiện.",
    tags: ["hoa", "bó hoa", "quà tặng", "sự kiện"],
    eyebrow: "Tươi từ vườn",
    title: "Hoa cho mọi khoảnh khắc.",
    subtitle: "Bó hoa theo mùa, bó tay mỗi sáng và giao trong ngày.",
    marquee: ["Giao trong ngày", "Theo mùa & địa phương", "Cưới hỏi & sự kiện", "Đăng ký hằng tuần"],
    products: [
      { name: "Bó hoa signature", price: "650.000₫", badge: "Bán chạy", description: "Bó hoa đặc trưng của shop, phối màu tinh tế." },
      { name: "Bó mẫu đơn", price: "780.000₫", badge: "Theo mùa", description: "Mẫu đơn tươi, mềm mại và sang trọng." },
      { name: "Hoa khô everlasting", price: "520.000₫", description: "Hoa khô để được lâu, trang trí đẹp." },
      { name: "Bình hoa posy", price: "380.000₫", description: "Bình hoa nhỏ xinh cho bàn làm việc." },
      { name: "Hộp hoa letterbox", price: "450.000₫", badge: "Mới", description: "Hộp hoa dẹp gửi qua bưu điện, bất ngờ thú vị." },
      { name: "Gói đăng ký tháng", price: "550.000₫", description: "Hoa tươi giao định kỳ mỗi tháng." },
    ],
    perks: [
      { icon: "🌸", title: "Bó tay mỗi ngày", body: "Nghệ nhân bó tươi mỗi sáng." },
      { icon: "🚚", title: "Giao trong ngày", body: "Đặt trước 13h để nhận trong ngày." },
      { icon: "💐", title: "Cưới hỏi & sự kiện", body: "Trang trí hoa theo yêu cầu cho ngày trọng đại." },
    ],
  },
];

export const retailTemplates: TemplateDefinition[] = specs.map(buildRetail);
