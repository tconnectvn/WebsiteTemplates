import type { TemplateDefinition, EventItem } from "@/lib/blocks";
import { themePresets } from "@/lib/theme";
import { thumb } from "@/lib/images";
import { type BaseSpec, img, nav, marquee, features, stats, gallery, faq, cta, simpleFooter } from "./_shared";

type EventSpec = BaseSpec & {
  ctaLabel: string;
  marquee: string[];
  highlights: { icon: string; title: string; body: string }[];
  events: Omit<EventItem, "cta">[];
  stats: { value: string; label: string }[];
};

function buildEvents(s: EventSpec): TemplateDefinition {
  return {
    slug: s.slug,
    name: s.label,
    category: "events",
    description: s.description,
    tags: s.tags,
    thumbnail: thumb(s.slug),
    theme: themePresets[s.preset],
    blocks: [
      nav(s.brand, [["Lịch diễn", "#events"], ["Giới thiệu", "#about"], ["Hình ảnh", "#gallery"], ["Câu hỏi", "#faq"]], [s.ctaLabel, "#events"]),
      {
        type: "hero",
        variant: "fullbleed",
        eyebrow: s.eyebrow,
        title: s.title,
        subtitle: s.subtitle,
        primaryCta: { label: s.ctaLabel, href: "#events" },
        secondaryCta: { label: "Xem lịch diễn", href: "#events" },
        image: img(s.slug, "hero"),
      },
      marquee(s.marquee),
      features("Hơn cả một sự kiện", s.highlights, { eyebrow: "Trải nghiệm", columns: 3 }),
      {
        type: "events",
        eyebrow: "Lịch diễn & vé",
        title: "Có gì đang diễn ra",
        subtitle: "Giá tăng dần khi các hạng vé hết — mua sớm nhé.",
        items: s.events.map((e, i) => ({ ...e, image: img(s.slug, (`tile-${(i % 6) + 1}`) as `tile-${number}`), cta: { label: "Mua vé", href: "#" } })),
      },
      gallery(s.slug, ["wide-1", "tile-1", "tile-2", "wide-2", "tile-3", "wide-3"], "Lần trước", "Nếm thử không khí"),
      stats(s.stats),
      faq("Cần biết trước khi đến", [
        { q: "Sự kiện ở đâu?", a: "Địa điểm, bản đồ và phương tiện di chuyển có trên trang sự kiện. Điểm trả khách có biển chỉ dẫn." },
        { q: "Chính sách hoàn vé?", a: "Vé không hoàn nhưng chuyển nhượng được. Sự kiện diễn ra bất kể thời tiết." },
        { q: "Vé có giới hạn không?", a: "Có — mỗi hạng vé có số lượng và giá tăng khi hết. Vé sớm luôn tốt nhất." },
        { q: "Có hỗ trợ tiếp cận không?", a: "Địa điểm có lối và tiện ích cho xe lăn. Liên hệ chúng tôi nếu bạn có nhu cầu riêng." },
      ]),
      cta("Vé đang bán rất nhanh", "Chốt giá thấp nhất trước khi lên hạng tiếp theo.", ["Mua vé ngay", "#events"], undefined, img(s.slug, "hero-alt")),
      simpleFooter(s.brand, s.subtitle, "Sự kiện", "Thông tin", "Theo dõi"),
    ],
  };
}

const specs: EventSpec[] = [
  {
    slug: "music-festival",
    label: "Lễ hội âm nhạc",
    brand: "Neon Nights",
    preset: "onyx",
    description: "Trang web sôi động cho lễ hội, show diễn và nhạc sống.",
    tags: ["lễ hội", "âm nhạc", "vé", "lineup"],
    eyebrow: "T7 14/9 · Quảng trường Bờ Sông",
    title: "Ba sân khấu. Một đêm bùng nổ.",
    subtitle: "Những cái tên táo bạo nhất của âm nhạc và nghệ thuật, dưới một bầu trời. Vé sớm sắp hết.",
    ctaLabel: "Mua vé",
    marquee: ["Vé sớm sắp hết", "Sự kiện 18+", "3 sân khấu", "Food truck + quầy bar"],
    highlights: [
      { icon: "🎵", title: "3 sân khấu sống", body: "Headliner và DJ nối nhau tới khuya." },
      { icon: "🎨", title: "Nghệ thuật & ánh sáng", body: "Sắp đặt nhập vai khắp khuôn viên." },
      { icon: "🍔", title: "Ẩm thực đường phố", body: "20+ gian hàng, quầy bar, khu chill." },
    ],
    events: [
      { date: "Th9 14", name: "Đêm khai mạc — Headline Show", time: "18:00", venue: "Sân khấu chính", price: "từ 490K" },
      { date: "Th9 15", name: "Ngày 2 — Indie & Electronic", time: "16:00", venue: "Sân khấu Sông", price: "từ 550K" },
      { date: "Th9 16", name: "Tiệc bế mạc — DJ Marathon", time: "20:00", venue: "Nhà kho", price: "từ 390K" },
      { date: "Th9 14", name: "Vé VIP cả cuối tuần", time: "Cả cuối tuần", venue: "Mọi sân khấu + lounge", price: "1.800K", soldOut: true },
    ],
    stats: [{ value: "24", label: "Nghệ sĩ" }, { value: "3", label: "Sân khấu" }, { value: "12k", label: "Khán giả" }, { value: "8 giờ", label: "Không nghỉ" }],
  },
  {
    slug: "conference",
    label: "Hội nghị",
    brand: "Summit",
    preset: "slate",
    description: "Trang web chuyên nghiệp cho hội nghị, summit và sự kiện doanh nghiệp.",
    tags: ["hội nghị", "doanh nghiệp", "vé", "diễn giả"],
    eyebrow: "3–4/10 · Trung tâm Hội nghị",
    title: "Những ý tưởng làm chuyển động ngành.",
    subtitle: "Hai ngày, bốn mươi diễn giả và những người định hình tương lai. Vé sớm đang mở.",
    ctaLabel: "Đăng ký ngay",
    marquee: ["40 diễn giả", "2 ngày", "Kèm workshop", "Tiệc networking"],
    highlights: [
      { icon: "🎤", title: "Diễn giả hàng đầu", body: "Lãnh đạo và nhà sáng lập chia sẻ điều hiệu quả." },
      { icon: "🧠", title: "Workshop thực hành", body: "Những buổi bạn áp dụng được ngay thứ Hai." },
      { icon: "🤝", title: "Networking thật", body: "Kết nối chọn lọc, tiệc tối và after-party." },
    ],
    events: [
      { date: "Th10 03", name: "Ngày 1 — Keynote & Panel", time: "9:00", venue: "Hội trường chính", price: "từ 2.9tr" },
      { date: "Th10 03", name: "Track Workshop", time: "14:00", venue: "Studio A–D", price: "đã bao gồm" },
      { date: "Th10 04", name: "Ngày 2 — Chuyên sâu", time: "9:00", venue: "Hội trường chính", price: "từ 2.9tr" },
      { date: "Th10 04", name: "VIP trọn quyền", time: "Cả hai ngày", venue: "Mọi thứ + tiệc tối", price: "6.9tr", soldOut: true },
    ],
    stats: [{ value: "40", label: "Diễn giả" }, { value: "24", label: "Phiên" }, { value: "1.5k", label: "Khách" }, { value: "30", label: "Quốc gia" }],
  },
  {
    slug: "wedding-expo",
    label: "Triển lãm cưới",
    brand: "Forever Fair",
    preset: "blossom",
    description: "Trang web thanh lịch cho triển lãm cưới và sự kiện cô dâu.",
    tags: ["cưới", "triển lãm", "cô dâu", "vé"],
    eyebrow: "CN 12/5 · The Glasshouse",
    title: "Mọi thứ cho ngày trọng đại.",
    subtitle: "100+ nhà cung cấp tuyển chọn, trình diễn runway và nếm thử — lên kế hoạch trọn vẹn trong một buổi chiều.",
    ctaLabel: "Mua vé",
    marquee: ["100+ nhà cung cấp", "Trình diễn runway", "Nếm thử bánh", "Trúng tuần trăng mật"],
    highlights: [
      { icon: "💍", title: "100+ nhà cung cấp", body: "Địa điểm, nhiếp ảnh, hoa và hơn thế." },
      { icon: "👗", title: "Trình diễn runway", body: "Thời trang cưới trực tiếp suốt ngày." },
      { icon: "🍰", title: "Nếm thử", body: "Thử bánh, tiệc và cocktail." },
    ],
    events: [
      { date: "Th5 12", name: "Vé phổ thông", time: "10:00", venue: "The Glasshouse", price: "250K" },
      { date: "Th5 12", name: "Runway — Phiên 1", time: "12:00", venue: "Sân khấu chính", price: "đã bao gồm" },
      { date: "Th5 12", name: "Runway — Phiên 2", time: "15:00", venue: "Sân khấu chính", price: "đã bao gồm" },
      { date: "Th5 12", name: "Vé VIP kèm brunch", time: "9:00", venue: "Garden Room", price: "750K", soldOut: true },
    ],
    stats: [{ value: "100+", label: "Nhà cung cấp" }, { value: "2", label: "Show runway" }, { value: "5k", label: "Khách" }, { value: "100tr", label: "Giải thưởng" }],
  },
  {
    slug: "food-festival",
    label: "Lễ hội ẩm thực",
    brand: "Feast",
    preset: "ember",
    description: "Trang web hấp dẫn cho lễ hội ẩm thực và sự kiện chợ phiên.",
    tags: ["ẩm thực", "lễ hội", "chợ phiên", "vé"],
    eyebrow: "21–22/6 · Công viên Bến Cảng",
    title: "Một cuối tuần ăn ngon.",
    subtitle: "Năm mươi gian bếp, chef demo trực tiếp và cả một trời hương vị. Trẻ dưới 12 tuổi ăn miễn phí.",
    ctaLabel: "Mua vé",
    marquee: ["50 gian bếp", "Chef demo", "Nhạc sống", "Trẻ em ăn miễn phí"],
    highlights: [
      { icon: "🍢", title: "50 gian bếp", body: "Ẩm thực đường phố khắp thế giới." },
      { icon: "👨‍🍳", title: "Chef demo", body: "Xem và học từ các đầu bếp địa phương." },
      { icon: "🎶", title: "Nhạc sống", body: "Ban nhạc và DJ suốt cuối tuần." },
    ],
    events: [
      { date: "Th6 21", name: "Ngày 1 — Khai mạc lớn", time: "11:00", venue: "Công viên Bến Cảng", price: "150K" },
      { date: "Th6 21", name: "Chef Demo — Lửa sống", time: "14:00", venue: "Sân khấu Demo", price: "đã bao gồm" },
      { date: "Th6 22", name: "Ngày 2 — Ngày gia đình", time: "11:00", venue: "Công viên Bến Cảng", price: "150K" },
      { date: "Th6 22", name: "Passport nếm thử", time: "Cả hai ngày", venue: "Mọi gian bếp", price: "490K", soldOut: true },
    ],
    stats: [{ value: "50", label: "Gian bếp" }, { value: "20", label: "Đầu bếp" }, { value: "30k", label: "Tín đồ ẩm thực" }, { value: "2", label: "Ngày" }],
  },
  {
    slug: "art-exhibition",
    label: "Triển lãm nghệ thuật",
    brand: "Canvas",
    preset: "midnight",
    description: "Trang web ấn tượng cho triển lãm nghệ thuật và khai mạc gallery.",
    tags: ["nghệ thuật", "triển lãm", "gallery", "vé"],
    eyebrow: "Đến 30/8 · Warehouse Gallery",
    title: "Xem trước khi khép lại.",
    subtitle: "Triển lãm dấu ấn với tác phẩm đương đại của ba mươi nghệ sĩ. Vé theo khung giờ.",
    ctaLabel: "Đặt vé vào cửa",
    marquee: ["30 nghệ sĩ", "Tour có hướng dẫn", "Đêm muộn thứ Sáu", "Thành viên miễn phí"],
    highlights: [
      { icon: "🖼️", title: "30 nghệ sĩ", body: "Hội hoạ, điêu khắc, phim và sắp đặt." },
      { icon: "🗣️", title: "Tour hướng dẫn", body: "Giám tuyển dẫn tour mỗi chiều." },
      { icon: "🌃", title: "Đêm muộn thứ Sáu", body: "Mở tới 22h với đồ uống và DJ." },
    ],
    events: [
      { date: "Th7 20", name: "Vé vào cửa — theo giờ", time: "10:00–18:00", venue: "The Warehouse", price: "220K" },
      { date: "Th7 25", name: "Đêm muộn thứ Sáu", time: "18:00–22:00", venue: "The Warehouse", price: "280K" },
      { date: "Th7 26", name: "Tour giám tuyển", time: "14:00", venue: "Gallery 2", price: "350K" },
      { date: "Th7 19", name: "Gala đêm khai mạc", time: "19:00", venue: "Hội trường chính", price: "900K", soldOut: true },
    ],
    stats: [{ value: "30", label: "Nghệ sĩ" }, { value: "120", label: "Tác phẩm" }, { value: "10 tuần", label: "Trưng bày" }, { value: "4.9★", label: "Đánh giá" }],
  },
];

export const eventTemplates: TemplateDefinition[] = specs.map(buildEvents);
