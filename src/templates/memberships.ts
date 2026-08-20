import type { TemplateDefinition, PricingPlan } from "@/lib/blocks";
import { themePresets } from "@/lib/theme";
import { thumb } from "@/lib/images";
import { type BaseSpec, img, nav, features, stats, gallery, testimonials, faq, cta, simpleFooter } from "./_shared";

type MembershipSpec = BaseSpec & {
  benefits: { icon: string; title: string; body: string }[];
  plans: PricingPlan[];
  stats: { value: string; label: string }[];
};

function buildMembership(s: MembershipSpec): TemplateDefinition {
  return {
    slug: s.slug,
    name: s.label,
    category: "memberships",
    description: s.description,
    tags: s.tags,
    thumbnail: thumb(s.slug),
    theme: themePresets[s.preset],
    blocks: [
      nav(s.brand, [["Gói", "#pricing"], ["Quyền lợi", "#about"], ["Cộng đồng", "#gallery"], ["Câu hỏi", "#faq"]], ["Tham gia", "#pricing"]),
      {
        type: "hero",
        variant: "centered",
        eyebrow: s.eyebrow,
        title: s.title,
        subtitle: s.subtitle,
        primaryCta: { label: "Xem các gói", href: "#pricing" },
        secondaryCta: { label: "Có gì bên trong", href: "#about" },
        image: img(s.slug, "hero"),
      },
      features("Một tư cách thành viên đúng nghĩa", s.benefits, { eyebrow: "Quyền lợi", columns: 4 }),
      { type: "pricing", eyebrow: "Các gói", title: "Chọn hạng của bạn", subtitle: "Theo tháng, huỷ bất cứ lúc nào. Trả năm tiết kiệm hai tháng.", plans: s.plans },
      stats(s.stats),
      gallery(s.slug, ["wide-1", "tile-1", "tile-2", "wide-2", "tile-3", "tile-5"], "Cộng đồng", "Bạn không đơn độc"),
      testimonials("Đáng từng đồng", [
        { quote: "Chỉ tháng đầu đã hoàn vốn thẻ thành viên. Quyết định quá đúng.", name: "Khánh Vy", role: "Thành viên" },
        { quote: "Cộng đồng mới là điểm cộng lớn. Mình gặp được bạn và cộng sự ở đây.", name: "Trọng Nhân", role: "Thành viên" },
        { quote: "Chẳng bao giờ nghĩ tới việc huỷ. Gói đăng ký tốt nhất mình có.", name: "Phương Nga", role: "Thành viên" },
      ]),
      faq("Câu hỏi thành viên", [
        { q: "Có thể huỷ bất cứ lúc nào?", a: "Có. Huỷ một chạm trong tài khoản — không gọi điện, không níu kéo, vẫn dùng đến hết kỳ." },
        { q: "Đổi hạng được không?", a: "Bất cứ lúc nào. Nâng hạng áp dụng ngay; hạ hạng áp dụng từ kỳ sau." },
        { q: "Có gói theo năm không?", a: "Có — trả năm được tặng hai tháng cho mọi hạng." },
        { q: "Có thời hạn tối thiểu không?", a: "Không hề ràng buộc. Ở lại khi nào bạn còn thấy đáng." },
      ]),
      cta("Tham gia ngay hôm nay", "Bắt đầu với gói bất kỳ — tháng đầu hoàn tiền toàn bộ.", ["Chọn một gói", "#pricing"], undefined, img(s.slug, "hero-alt")),
      simpleFooter(s.brand, s.subtitle, "Thành viên", "Hỗ trợ", "Công ty"),
    ],
  };
}

const plan = (name: string, price: string, cadence: string, description: string, featuresList: string[], featured = false): PricingPlan => ({
  name, price, cadence, description, features: featuresList, cta: { label: `Chọn ${name}`, href: "#" }, featured,
});

const specs: MembershipSpec[] = [
  {
    slug: "gym",
    label: "Phòng gym",
    brand: "Iron Union",
    preset: "onyx",
    description: "Trang web mạnh mẽ, chia hạng gói cho phòng gym và câu lạc bộ thể hình.",
    tags: ["gym", "thể hình", "thành viên", "gói tập"],
    eyebrow: "Câu lạc bộ 24/7",
    title: "Tập theo cách của bạn.",
    subtitle: "Toàn quyền dùng gym, lớp học và huấn luyện — một thẻ, không ràng buộc. Tuần đầu miễn phí.",
    benefits: [
      { icon: "🏋️", title: "Toàn quyền", body: "Mọi máy, tạ và rig, 24/7." },
      { icon: "🔥", title: "Kèm lớp học", body: "Lớp nhóm không giới hạn ở hạng cao." },
      { icon: "📊", title: "Theo dõi tiến độ", body: "Theo dõi qua app và check-in với HLV." },
      { icon: "🚿", title: "Tiện nghi cao cấp", body: "Vòi sen, xông hơi, khăn và bãi đỗ." },
    ],
    plans: [
      plan("Giờ thấp điểm", "290.000₫", "tháng", "Dùng ban ngày trong tuần.", ["Vào khu tập", "Giờ thấp điểm", "Bài tập trên app"]),
      plan("Toàn phần", "490.000₫", "tháng", "Gói phổ biến nhất.", ["Vào gym 24/7", "Lớp học không giới hạn", "Xông hơi & vòi sen", "1 buổi PT miễn phí"], true),
      plan("Elite", "890.000₫", "tháng", "Dành cho người tập nghiêm túc.", ["Mọi thứ ở Toàn phần", "PT hằng tuần", "Kế hoạch dinh dưỡng", "Vé mời khách"]),
    ],
    stats: [{ value: "24/7", label: "Mở cửa" }, { value: "60+", label: "Lớp/tuần" }, { value: "8k", label: "Thành viên" }, { value: "4.8★", label: "Đánh giá" }],
  },
  {
    slug: "coworking",
    label: "Coworking",
    brand: "The Desk",
    preset: "slate",
    description: "Trang web hiện đại, gọn gàng cho không gian làm việc chung.",
    tags: ["coworking", "văn phòng", "workspace", "thành viên"],
    eyebrow: "Không gian linh hoạt",
    title: "Làm việc theo cách hợp với bạn.",
    subtitle: "Bàn linh hoạt, phòng riêng và phòng họp ngay trung tâm. Từ vé ngày đến trọn tháng.",
    benefits: [
      { icon: "🪑", title: "Bàn nào cũng được", body: "Bàn linh hoạt ở mọi tầng và cơ sở." },
      { icon: "📶", title: "Mọi thứ đều nhanh", body: "Wifi gigabit, in ấn và phòng gọi điện." },
      { icon: "☕", title: "Cà phê thả ga", body: "Cà phê barista và bếp đầy đủ." },
      { icon: "🤝", title: "Sự kiện cộng đồng", body: "Giao lưu, talk và workshop hằng tuần." },
    ],
    plans: [
      plan("Vé ngày", "290.000₫", "ngày", "Ghé khi cần.", ["Bàn linh hoạt một ngày", "Wifi & cà phê", "Vào cộng đồng"]),
      plan("Thường trú", "2.990.000₫", "tháng", "Chốn làm việc của bạn.", ["Bàn linh hoạt không giới hạn", "10h phòng họp", "Địa chỉ đăng ký KD", "Vào 24/7"], true),
      plan("Văn phòng riêng", "8.990.000₫", "tháng", "Cho nhóm nhỏ.", ["Văn phòng khoá riêng", "Mọi thứ ở Thường trú", "Bàn cố định", "Ưu đãi nhóm"]),
    ],
    stats: [{ value: "3", label: "Cơ sở" }, { value: "24/7", label: "Ra vào" }, { value: "1GB", label: "Wifi" }, { value: "1.2k", label: "Thành viên" }],
  },
  {
    slug: "yoga-club",
    label: "Câu lạc bộ Yoga",
    brand: "Prana",
    preset: "grove",
    description: "Trang web tĩnh tại, chia hạng cho studio yoga và wellness.",
    tags: ["yoga", "wellness", "thành viên", "studio"],
    eyebrow: "CLB yoga không giới hạn",
    title: "Buổi tập của bạn, không giới hạn.",
    subtitle: "Lớp học, workshop và bài tập online không giới hạn trong một thẻ tĩnh tại. Buổi đầu miễn phí.",
    benefits: [
      { icon: "🧘", title: "Lớp không giới hạn", body: "Mọi lớp, mỗi ngày, đủ trình độ." },
      { icon: "📱", title: "Thư viện online", body: "Tập tại nhà với hơn 200 video." },
      { icon: "🌿", title: "Workshop", body: "Workshop và retreat riêng cho thành viên." },
      { icon: "🎁", title: "Ưu đãi", body: "Giảm giá đồ dùng, khách mời và sự kiện." },
    ],
    plans: [
      plan("Nhẹ nhàng", "190.000₫", "tháng", "Bốn buổi mỗi tháng.", ["4 buổi / tháng", "Thư viện online", "Giá thành viên"]),
      plan("Không giới hạn", "990.000₫", "tháng", "Tập bao nhiêu tuỳ thích.", ["Lớp không giới hạn", "Thư viện online", "Workshop miễn phí", "2 vé khách / tháng"], true),
      plan("Theo năm", "9.900.000₫", "năm", "Tặng hai tháng.", ["Mọi thứ ở Không giới hạn", "Đáng giá nhất", "Ưu tiên đặt lớp", "Giảm giá retreat"]),
    ],
    stats: [{ value: "40+", label: "Lớp/tuần" }, { value: "200+", label: "Video" }, { value: "12", label: "Giáo viên" }, { value: "4.9★", label: "Đánh giá" }],
  },
  {
    slug: "wine-club",
    label: "CLB rượu vang",
    brand: "Cellar Club",
    preset: "ember",
    description: "Trang web tinh tế theo hình thức đăng ký cho câu lạc bộ rượu vang.",
    tags: ["rượu vang", "đăng ký", "câu lạc bộ", "giao hàng"],
    eyebrow: "CLB rượu vang hằng tháng",
    title: "Hầm rượu giao tận nhà.",
    subtitle: "Những chai chọn lọc từ nhà làm rượu nhỏ, giao hằng tháng kèm ghi chú thưởng thức. Bỏ qua bất cứ lúc nào.",
    benefits: [
      { icon: "🍷", title: "Tuyển chọn kỹ", body: "Sommelier chọn mỗi tháng." },
      { icon: "📦", title: "Giao miễn phí", body: "Tận nhà, giữ nhiệt và có mã theo dõi." },
      { icon: "📝", title: "Ghi chú thưởng thức", body: "Hiểu bạn đang uống gì và vì sao." },
      { icon: "🎉", title: "Sự kiện thành viên", body: "Buổi nếm, tiệc tối và giao lưu nhà làm rượu." },
    ],
    plans: [
      plan("Nếm thử", "590.000₫", "tháng", "Hai chai mỗi tháng.", ["2 chai tuyển chọn", "Ghi chú thưởng thức", "Bỏ qua/huỷ bất cứ lúc nào"]),
      plan("Đam mê", "1.090.000₫", "tháng", "Phổ biến nhất.", ["4 chai tuyển chọn", "Giao miễn phí", "Sự kiện thành viên", "Giảm 10% mua thêm"], true),
      plan("Sưu tầm", "2.190.000₫", "tháng", "Cho hầm rượu nghiêm túc.", ["6 chai cao cấp", "Chai hiếm phân bổ", "Trò chuyện 1:1 với sommelier", "Sự kiện VIP"]),
    ],
    stats: [{ value: "60+", label: "Nhà làm rượu" }, { value: "12", label: "Quốc gia" }, { value: "5k", label: "Thành viên" }, { value: "4.8★", label: "Đánh giá" }],
  },
  {
    slug: "makers-community",
    label: "Cộng đồng Makers",
    brand: "Makers",
    preset: "midnight",
    description: "Trang web sôi động theo hình thức thành viên cho xưởng sáng tạo và cộng đồng.",
    tags: ["cộng đồng", "sáng tạo", "xưởng", "thành viên"],
    eyebrow: "Thành viên sáng tạo",
    title: "Làm nhiều hơn, cùng nhau.",
    subtitle: "Không gian xưởng, dụng cụ, workshop và một cộng đồng người làm. Cùng sáng tạo với chúng tôi.",
    benefits: [
      { icon: "🛠️", title: "Dụng cụ & xưởng", body: "Xưởng, thiết bị và không gian dùng chung." },
      { icon: "🎨", title: "Workshop", body: "Học kỹ năng mới từ các maker tại xưởng." },
      { icon: "👥", title: "Cộng đồng", body: "Hợp tác, trao đổi và nhận góp ý." },
      { icon: "🖼️", title: "Trưng bày", body: "Chợ phiên và triển lãm cho thành viên." },
    ],
    plans: [
      plan("Online", "150.000₫", "tháng", "Cộng đồng + online.", ["Vào cộng đồng", "Workshop online", "Giảm giá thành viên"]),
      plan("Xưởng", "790.000₫", "tháng", "Toàn quyền dùng xưởng.", ["Dùng xưởng không giới hạn", "Dùng dụng cụ & thiết bị", "Mọi workshop", "Gian hàng chợ phiên"], true),
      plan("Thường trú", "1.890.000₫", "tháng", "Bàn làm việc riêng.", ["Bàn riêng", "Vào 24/7", "Chỗ để đồ", "Được giới thiệu ở triển lãm"]),
    ],
    stats: [{ value: "1.5k", label: "Thành viên" }, { value: "50+", label: "Workshop/năm" }, { value: "24/7", label: "Ra vào" }, { value: "12", label: "Chợ phiên" }],
  },
];

export const membershipTemplates: TemplateDefinition[] = specs.map(buildMembership);
