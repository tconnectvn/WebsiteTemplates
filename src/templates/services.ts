import type { TemplateDefinition, Service } from "@/lib/blocks";
import { themePresets } from "@/lib/theme";
import { thumb } from "@/lib/images";
import { type BaseSpec, img, nav, stats, gallery, testimonials, faq, cta, simpleFooter } from "./_shared";

type ServiceSpec = BaseSpec & {
  ctaLabel: string;
  services: { name: string; price?: string; duration?: string; description: string }[];
  stats: { value: string; label: string }[];
  process: { heading: string; body: string }[];
};

function buildService(s: ServiceSpec): TemplateDefinition {
  const services: Service[] = s.services.map((sv, i) => ({ ...sv, image: img(s.slug, (`tile-${(i % 6) + 1}`) as `tile-${number}`) }));
  return {
    slug: s.slug,
    name: s.label,
    category: "services",
    description: s.description,
    tags: s.tags,
    thumbnail: thumb(s.slug),
    theme: themePresets[s.preset],
    blocks: [
      nav(s.brand, [["Dịch vụ", "#services"], ["Portfolio", "#gallery"], ["Giới thiệu", "#about"], ["Đánh giá", "#reviews"]], [s.ctaLabel, "#"]),
      {
        type: "hero",
        variant: "split",
        eyebrow: s.eyebrow,
        title: s.title,
        subtitle: s.subtitle,
        primaryCta: { label: s.ctaLabel, href: "#" },
        secondaryCta: { label: "Xem tác phẩm", href: "#gallery" },
        image: img(s.slug, "hero"),
        highlights: s.stats.slice(0, 3),
      },
      { type: "services", eyebrow: "Chúng tôi làm gì", title: "Dịch vụ & bảng giá", subtitle: "Mọi lịch hẹn bắt đầu bằng một buổi trao đổi nhanh, không ràng buộc.", items: services },
      stats(s.stats),
      {
        type: "content",
        eyebrow: "Quy trình",
        title: "Đơn giản từ đầu đến cuối",
        sections: s.process.map((p, i) => ({ ...p, image: img(s.slug, (`wide-${i + 1}`) as `wide-${number}`) })),
      },
      gallery(s.slug, ["tile-1", "tile-3", "tile-5", "wide-1", "tile-4", "wide-2"], "Portfolio", "Công việc gần đây"),
      testimonials("Khách hàng nói gì", [
        { quote: "Trải nghiệm tốt nhất mình từng có. Chuyên nghiệp, thân thiện, đáng đồng tiền.", name: "Ngọc Trâm", role: "Khách hàng" },
        { quote: "Dùng một lần là không muốn đổi chỗ khác. Cực kỳ khuyến khích.", name: "Hoàng Nam", role: "Khách hàng" },
        { quote: "Được chăm sóc từ tin nhắn đầu đến phút cuối. Năm sao.", name: "Thanh Vy", role: "Khách hàng" },
      ]),
      faq("Cần biết", [
        { q: "Đặt lịch thế nào?", a: "Đặt online chỉ vài chạm, hoặc nhắn tin để chúng tôi sắp xếp thời gian phù hợp." },
        { q: "Chi phí ra sao?", a: "Giá niêm yết theo từng dịch vụ ở trên. Chúng tôi luôn xác nhận tổng trước khi bắt đầu." },
        { q: "Có được đổi lịch không?", a: "Tất nhiên — báo trước 24 giờ, chúng tôi dời lịch miễn phí." },
        { q: "Ở khu vực nào?", a: "Địa chỉ và giờ mở cửa có trên trang liên hệ. Chúng tôi cũng nhận lịch tại nhà." },
      ]),
      cta("Sẵn sàng khi bạn cần", "Đặt lịch online hôm nay — chỉ mất một phút.", [s.ctaLabel, "#"], ["Nhắn tin", "#"]),
      simpleFooter(s.brand, s.subtitle, "Dịch vụ", "Liên hệ", "Mạng xã hội"),
    ],
  };
}

const specs: ServiceSpec[] = [
  {
    slug: "hair-salon",
    label: "Salon tóc",
    brand: "Mane Studio",
    preset: "blossom",
    description: "Trang web sành điệu, đặt lịch được cho salon tóc và nhuộm màu.",
    tags: ["salon", "tóc", "làm đẹp", "đặt lịch"],
    eyebrow: "Studio cắt & nhuộm",
    title: "Mái tóc bạn sẽ yêu.",
    subtitle: "Cắt, balayage và nhuộm chuyên nghiệp trong không gian thư giãn. Khách mới được tư vấn miễn phí.",
    ctaLabel: "Đặt lịch",
    services: [
      { name: "Cắt & tạo kiểu", price: "từ 250.000₫", duration: "60 phút", description: "Tư vấn, cắt, gội và tạo kiểu." },
      { name: "Balayage", price: "từ 1.200.000₫", duration: "3 giờ", description: "Nhuộm loang màu tự nhiên, vẽ tay." },
      { name: "Nhuộm phủ", price: "từ 700.000₫", duration: "2 giờ", description: "Nhuộm từ chân đến ngọn, phủ bóng." },
      { name: "Sấy tạo kiểu", price: "180.000₫", duration: "45 phút", description: "Gội và tạo kiểu chuyên nghiệp." },
      { name: "Hấp phục hồi", price: "150.000₫", duration: "30 phút", description: "Hấp phục hồi, tái tạo liên kết tóc." },
      { name: "Gói cô dâu", price: "từ 2.500.000₫", duration: "Theo báo giá", description: "Thử kiểu và làm tóc ngày cưới." },
    ],
    stats: [{ value: "10 năm", label: "Kinh nghiệm" }, { value: "4.9★", label: "Đánh giá" }, { value: "6", label: "Stylist" }, { value: "2k+", label: "Khách hài lòng" }],
    process: [
      { heading: "1 · Tư vấn", body: "Mỗi buổi bắt đầu bằng việc hiểu bạn muốn gì — và điều gì thực sự hợp với bạn." },
      { heading: "2 · Thực hiện", body: "Thư giãn để stylist làm việc, có trà, tạp chí và tuyệt đối không áp lực." },
      { heading: "3 · Giữ đẹp lâu", body: "Chúng tôi hướng dẫn tạo kiểu tại nhà và đặt lịch lần sau trước khi bạn về." },
    ],
  },
  {
    slug: "barbershop",
    label: "Barber",
    brand: "Sharp & Co",
    preset: "onyx",
    description: "Trang web bụi bặm, cổ điển cho barbershop và grooming nam.",
    tags: ["barber", "grooming", "cắt tóc", "cạo râu"],
    eyebrow: "Barber truyền thống",
    title: "Một kiểu tóc chuẩn, mỗi lần.",
    subtitle: "Fade da đầu, cạo khăn nóng và tỉa râu từ những barber coi trọng tay nghề.",
    ctaLabel: "Đặt ghế",
    services: [
      { name: "Fade da đầu", price: "150.000₫", duration: "40 phút", description: "Fade sắc nét, tạo kiểu hoàn thiện." },
      { name: "Cắt & râu", price: "220.000₫", duration: "55 phút", description: "Cắt tóc trọn gói kèm tạo dáng râu." },
      { name: "Cạo khăn nóng", price: "180.000₫", duration: "45 phút", description: "Cạo dao thẳng truyền thống." },
      { name: "Tỉa râu", price: "100.000₫", duration: "25 phút", description: "Tạo dáng, viền và dưỡng dầu." },
      { name: "Cắt cho bé", price: "100.000₫", duration: "30 phút", description: "Dưới 12 tuổi, nhẹ nhàng, kiên nhẫn." },
      { name: "Trọn gói", price: "320.000₫", duration: "80 phút", description: "Cắt, cạo, tỉa râu và tạo kiểu." },
    ],
    stats: [{ value: "15 năm", label: "Nghề barber" }, { value: "4.9★", label: "Đánh giá" }, { value: "5", label: "Ghế" }, { value: "Vãng lai", label: "Chào đón" }],
    process: [
      { heading: "1 · Chọn ghế", body: "Đặt trước hoặc ghé trực tiếp. Kiểu gì cũng có cà phê và ghế êm đợi bạn." },
      { heading: "2 · Tay nghề", body: "Tông đơ, kéo và dao cạo thẳng trong tay những barber thực sự có tâm." },
      { heading: "3 · Bảnh bao", body: "Ra về đẹp nhất, kèm mẹo giữ phom giữa các lần cắt." },
    ],
  },
  {
    slug: "photography",
    label: "Chụp ảnh",
    brand: "Frame Studio",
    preset: "slate",
    description: "Trang web sạch sẽ, chú trọng portfolio cho nhiếp ảnh gia và studio.",
    tags: ["nhiếp ảnh", "chân dung", "cưới", "studio"],
    eyebrow: "Chụp chân dung & sự kiện",
    title: "Khoảnh khắc, lưu giữ mãi.",
    subtitle: "Nhiếp ảnh tự nhiên, kể chuyện cho cưới hỏi, chân dung và thương hiệu. Đang nhận lịch.",
    ctaLabel: "Kiểm tra lịch trống",
    services: [
      { name: "Buổi chân dung", price: "từ 3.500.000₫", duration: "1 giờ", description: "Studio hoặc ngoại cảnh, 20 ảnh chỉnh." },
      { name: "Cưới nửa ngày", price: "từ 18.000.000₫", duration: "6 giờ", description: "Chụp, chỉnh ảnh và album online." },
      { name: "Cưới trọn ngày", price: "từ 29.000.000₫", duration: "10 giờ", description: "Kể chuyện cả ngày, hơn 500 ảnh chỉnh." },
      { name: "Thương hiệu & sản phẩm", price: "từ 6.000.000₫", duration: "Nửa ngày", description: "Hình ảnh đúng chất cho doanh nghiệp." },
      { name: "Chụp gia đình", price: "từ 4.000.000₫", duration: "90 phút", description: "Ảnh gia đình tự nhiên, gần gũi." },
      { name: "Chụp sự kiện", price: "từ 7.000.000₫", duration: "4 giờ", description: "Hội nghị, ra mắt và tiệc tùng." },
    ],
    stats: [{ value: "200+", label: "Đám cưới" }, { value: "12 năm", label: "Cầm máy" }, { value: "48h", label: "Ảnh xem trước" }, { value: "5★", label: "Đánh giá" }],
    process: [
      { heading: "1 · Trò chuyện", body: "Một cuộc gọi thoải mái để nghe câu chuyện của bạn và lên kế hoạch quanh điều quan trọng." },
      { heading: "2 · Ngày chụp", body: "Định hướng tự nhiên, không tạo dáng gượng — chỉ những khoảnh khắc thật, đẹp." },
      { heading: "3 · Album của bạn", body: "Album online riêng tư với ảnh chỉnh tay, sẵn sàng tải về và chia sẻ." },
    ],
  },
  {
    slug: "home-cleaning",
    label: "Vệ sinh nhà",
    brand: "SparkleHome",
    preset: "lagoon",
    description: "Trang web đáng tin cậy, đặt lịch được cho dịch vụ vệ sinh nhà.",
    tags: ["vệ sinh", "dọn nhà", "dịch vụ", "đặt lịch"],
    eyebrow: "Vệ sinh nhà đáng tin",
    title: "Về nhà là sạch tinh tươm.",
    subtitle: "Nhân viên được kiểm tra, có bảo hiểm và một căn nhà sạch bong — đặt online dưới một phút.",
    ctaLabel: "Nhận báo giá ngay",
    services: [
      { name: "Dọn định kỳ", price: "từ 120.000₫/giờ", duration: "Hằng tuần", description: "Giữ nhà sạch sẽ, tuần này qua tuần khác." },
      { name: "Tổng vệ sinh", price: "từ 900.000₫", duration: "Một lần", description: "Dọn kỹ từ trên xuống dưới." },
      { name: "Dọn trả nhà", price: "từ 1.300.000₫", duration: "Một lần", description: "Cam kết lấy lại cọc." },
      { name: "Vệ sinh văn phòng", price: "Theo báo giá", duration: "Linh hoạt", description: "Dọn văn phòng ngoài giờ." },
      { name: "Giặt thảm & sofa", price: "từ 500.000₫", duration: "Thêm", description: "Giặt hơi nước, tươi mới." },
      { name: "Lau kính", price: "từ 300.000₫", duration: "Thêm", description: "Sạch bóng, trong và ngoài." },
    ],
    stats: [{ value: "9k+", label: "Lượt dọn" }, { value: "4.9★", label: "Đánh giá" }, { value: "100%", label: "Có bảo hiểm" }, { value: "60 giây", label: "Để đặt" }],
    process: [
      { heading: "1 · Báo giá ngay", body: "Cho biết diện tích và nhu cầu — nhận giá cố định ngay lập tức." },
      { heading: "2 · Nhân viên đến", body: "Nhân viên đã kiểm tra, có bảo hiểm, đến đúng giờ với đầy đủ dụng cụ." },
      { heading: "3 · Thư giãn", body: "Về nhà sạch bong. Chưa hài lòng? Chúng tôi dọn lại miễn phí." },
    ],
  },
  {
    slug: "personal-training",
    label: "Huấn luyện cá nhân",
    brand: "Peak PT",
    preset: "grove",
    description: "Trang web truyền cảm hứng, đặt lịch được cho PT và huấn luyện viên.",
    tags: ["thể hình", "PT", "huấn luyện", "gym"],
    eyebrow: "Huấn luyện 1 kèm 1",
    title: "Khỏe hơn, từng tuần.",
    subtitle: "Huấn luyện và dinh dưỡng cá nhân hoá, phù hợp cuộc sống của bạn. Buổi đầu miễn phí.",
    ctaLabel: "Nhận buổi tập miễn phí",
    services: [
      { name: "Buổi 1 kèm 1", price: "300.000₫", duration: "60 phút", description: "Buổi tập cá nhân hoá hoàn toàn." },
      { name: "Gói 10 buổi", price: "2.700.000₫", duration: "Linh hoạt", description: "Tiết kiệm khi mua theo block." },
      { name: "Coaching online", price: "1.200.000₫/tháng", duration: "Hằng tháng", description: "Giáo án riêng và theo dõi mỗi tuần." },
      { name: "Kế hoạch dinh dưỡng", price: "800.000₫", duration: "Một lần", description: "Thực đơn phù hợp, bền vững." },
      { name: "Tập đôi", price: "200.000₫/người", duration: "60 phút", description: "Tập với bạn bè, chia đôi chi phí." },
      { name: "Chuyển hoá 12 tuần", price: "8.900.000₫", duration: "Chương trình", description: "Tập, dinh dưỡng và đồng hành." },
    ],
    stats: [{ value: "500+", label: "Học viên" }, { value: "8 năm", label: "Kinh nghiệm" }, { value: "1:1", label: "Tận tâm" }, { value: "Miễn phí", label: "Buổi đầu" }],
    process: [
      { heading: "1 · Đánh giá", body: "Bắt đầu từ mục tiêu, tiền sử và kiểm tra vận động — không phán xét, chỉ có kế hoạch." },
      { heading: "2 · Tập thông minh", body: "Mỗi buổi được lên riêng cho bạn và điều chỉnh khi bạn khỏe hơn." },
      { heading: "3 · Giữ nhịp", body: "Theo dõi, dinh dưỡng và đồng hành giúp kết quả đến đều đặn." },
    ],
  },
];

export const serviceTemplates: TemplateDefinition[] = specs.map(buildService);
