import type { TemplateDefinition, MenuGroup } from "@/lib/blocks";
import { themePresets } from "@/lib/theme";
import { thumb } from "@/lib/images";
import { type BaseSpec, img, nav, marquee, gallery, testimonials, faq, cta, simpleFooter } from "./_shared";

type RestaurantSpec = BaseSpec & {
  ctaLabel: string;
  marquee: string[];
  menu: MenuGroup[];
  story: { heading: string; body: string }[];
};

function buildRestaurant(s: RestaurantSpec): TemplateDefinition {
  return {
    slug: s.slug,
    name: s.label,
    category: "restaurants",
    description: s.description,
    tags: s.tags,
    thumbnail: thumb(s.slug),
    theme: themePresets[s.preset],
    blocks: [
      nav(s.brand, [["Thực đơn", "#menu"], ["Câu chuyện", "#story"], ["Không gian", "#gallery"], ["Ghé thăm", "#faq"]], [s.ctaLabel, "#"]),
      {
        type: "hero",
        variant: "fullbleed",
        eyebrow: s.eyebrow,
        title: s.title,
        subtitle: s.subtitle,
        primaryCta: { label: s.ctaLabel, href: "#" },
        secondaryCta: { label: "Xem thực đơn", href: "#menu" },
        image: img(s.slug, "hero"),
      },
      marquee(s.marquee),
      { type: "menu", eyebrow: "Thực đơn", title: "Chúng tôi phục vụ", subtitle: "Làm tươi mỗi ngày, thường xuyên đổi món. Hỏi chúng tôi món đặc biệt hôm nay.", image: img(s.slug, "wide-1"), groups: s.menu },
      {
        type: "content",
        eyebrow: "Câu chuyện",
        title: "Đôi nét về chúng tôi",
        sections: s.story.map((sec, i) => ({ ...sec, image: img(s.slug, (`tile-${i + 1}`) as `tile-${number}`) })),
      },
      gallery(s.slug, ["wide-2", "tile-3", "tile-4", "wide-3", "tile-5", "tile-6"], "Không gian", "Ghé thăm chúng tôi"),
      testimonials("Khách quen nói gì", [
        { quote: "Ngon nhất khu này, không bàn cãi. Không gian ấm cúng dễ chịu.", name: "Lan Chi" },
        { quote: "Ghé một lần rồi thành quán ruột của cả nhà. Lần nào cũng tuyệt.", name: "Quốc Bảo" },
        { quote: "Mình vẫn nhớ mãi bữa đó. Đặt bàn tiếp thôi.", name: "Mỹ Duyên" },
      ]),
      faq("Trước khi ghé", [
        { q: "Có nhận đặt bàn không?", a: "Có — đặt online trước tối đa 30 ngày. Chúng tôi luôn giữ vài bàn cho khách vãng lai mỗi ngày." },
        { q: "Có phục vụ món chay/ăn kiêng không?", a: "Chắc chắn. Luôn có món chay, thuần chay và không gluten; hãy báo dị ứng khi đặt bàn." },
        { q: "Quán ở đâu?", a: "Ngay trung tâm. Địa chỉ, giờ mở cửa và chỉ đường có trên trang liên hệ." },
        { q: "Có nhận đặt tiệc riêng không?", a: "Có — liên hệ chúng tôi để đặt nhóm và thực đơn set." },
      ]),
      cta("Ghé thăm chúng tôi", "Cuối tuần rất nhanh hết bàn — đặt ngay nhé.", [s.ctaLabel, "#"], ["Gọi cho chúng tôi", "#"], img(s.slug, "hero-alt")),
      simpleFooter(s.brand, s.subtitle, "Ghé thăm", "Ẩm thực", "Theo dõi"),
    ],
  };
}

const specs: RestaurantSpec[] = [
  {
    slug: "cafe",
    label: "Cà phê",
    brand: "Nhâm Nhi",
    preset: "ember",
    description: "Trang web ấm cúng, chú trọng thực đơn cho quán cà phê và brunch.",
    tags: ["cà phê", "thực đơn", "brunch", "quán"],
    eyebrow: "Cà phê đặc sản · Brunch cả ngày",
    title: "Buổi sáng yêu thích mới của bạn.",
    subtitle: "Cà phê nguyên bản, brunch cả ngày và một góc bàn dành riêng cho bạn.",
    ctaLabel: "Tìm đường tới quán",
    marquee: ["Mở cửa 7h sáng", "Hạt nguyên bản", "Brunch cả ngày", "Thân thiện thú cưng"],
    menu: [
      { name: "Cà phê", items: [
        { name: "Bạc xỉu", price: "45.000₫", description: "Cà phê sữa mịn, béo nhẹ" },
        { name: "Cà phê pha phin", price: "40.000₫", description: "Đậm đà kiểu Việt", tags: ["chay"] },
        { name: "Latte đá", price: "55.000₫", description: "Hai shot espresso trên đá" },
      ]},
      { name: "Brunch", items: [
        { name: "Bơ nghiền bánh mì", price: "89.000₫", description: "Bánh mì chua, phô mai feta, ớt, chanh", tags: ["chay"] },
        { name: "Bữa sáng đầy đủ", price: "129.000₫", description: "Trứng, thịt xông khói, nấm, cà chua, bánh mì" },
        { name: "Bánh chuối nướng", price: "49.000₫", description: "Nướng nóng, kèm bơ đánh" },
      ]},
    ],
    story: [
      { heading: "Rang tận tâm", body: "Chúng tôi rang mẻ nhỏ mỗi tuần để ly nào cũng tươi. Hỏi barista hôm nay có gì hay." },
      { heading: "Chốn để nán lại", body: "Không vội vàng. Chọn góc cửa sổ, mang theo laptop hay chú cún, ngồi bao lâu tuỳ thích." },
    ],
  },
  {
    slug: "pizzeria",
    label: "Pizza",
    brand: "Lò Củi",
    preset: "ember",
    description: "Trang web ấm áp kiểu Ý cho tiệm pizza và pasta.",
    tags: ["pizza", "món Ý", "nhà hàng", "lò củi"],
    eyebrow: "Nướng lò củi · Kiểu Napoli",
    title: "Pizza chuẩn vị, lửa chuẩn.",
    subtitle: "Bột ủ 72 giờ, cà chua San Marzano và lò củi 450°C. Đơn giản, làm đúng cách.",
    ctaLabel: "Đặt bàn",
    marquee: ["Lò củi", "Bột ủ 72 giờ", "Rượu vang Ý", "Có mang về"],
    menu: [
      { name: "Pizza", items: [
        { name: "Margherita", price: "180.000₫", description: "Cà chua San Marzano, mozzarella, húng quế", tags: ["chay"] },
        { name: "Diavola", price: "220.000₫", description: "Salami cay, ớt, oregano" },
        { name: "Funghi", price: "210.000₫", description: "Nấm rừng, phô mai taleggio, húng tây", tags: ["chay"] },
      ]},
      { name: "Món chia sẻ", items: [
        { name: "Burrata", price: "160.000₫", description: "Burrata Puglia, dầu ô liu, focaccia" },
        { name: "Arancini", price: "120.000₫", description: "Cơm risotto nghệ tây, mozzarella" },
        { name: "Tiramisù", price: "110.000₫", description: "Món kinh điển, làm mỗi ngày" },
      ]},
    ],
    story: [
      { heading: "Bột là trên hết", body: "Chúng tôi ủ bột 72 giờ cho vỏ nhẹ và giòn. Chậm hơn — nhưng hoàn toàn xứng đáng." },
      { heading: "Nhập từ Ý", body: "Bột, cà chua và phô mai từ các nhà sản xuất nhỏ ở Ý. Bạn sẽ cảm nhận được khác biệt." },
    ],
  },
  {
    slug: "sushi",
    label: "Sushi Nhật",
    brand: "Umi",
    preset: "onyx",
    description: "Trang web tinh tế, tối giản cho quán sushi và ẩm thực Nhật.",
    tags: ["sushi", "món Nhật", "omakase", "cao cấp"],
    eyebrow: "Omakase · Quầy sushi",
    title: "Sự tinh tế trên từng đĩa.",
    subtitle: "Cá tươi theo chợ mỗi ngày, nắn tay bởi đầu bếp. Ngồi quầy và để chúng tôi dẫn dắt.",
    ctaLabel: "Đặt bàn omakase",
    marquee: ["Cá tươi theo chợ", "Quầy omakase", "Kết hợp sake", "Nên đặt trước"],
    menu: [
      { name: "Nigiri", items: [
        { name: "Cá hồi", price: "60.000₫", description: "Áp lửa, yuzu kosho" },
        { name: "Cá ngừ akami", price: "70.000₫", description: "Cá ngừ vây xanh nạc" },
        { name: "Sò điệp", price: "80.000₫", description: "Sò Hokkaido, muối biển" },
      ]},
      { name: "Set", items: [
        { name: "Omakase đầu bếp", price: "950.000₫", description: "12 món, đầu bếp chọn" },
        { name: "Set sashimi", price: "380.000₫", description: "Chín miếng, cá theo ngày" },
        { name: "Set matcha", price: "140.000₫", description: "Matcha nghi thức, bánh wagashi", tags: ["chay"] },
      ]},
    ],
    story: [
      { heading: "Chợ quyết định", body: "Thực đơn đổi theo cá về mỗi sáng. Nếu chưa hoàn hảo, chúng tôi không phục vụ." },
      { heading: "Ngồi tại quầy", body: "Chỗ đẹp nhất là ở quầy, xem từng miếng được nắn và trao tận tay bạn." },
    ],
  },
  {
    slug: "bakery",
    label: "Tiệm bánh",
    brand: "Bột & Vụn",
    preset: "ember",
    description: "Trang web dễ thương cho tiệm bánh, bánh ngọt và bánh mì.",
    tags: ["tiệm bánh", "bánh ngọt", "bánh mì", "bánh kem"],
    eyebrow: "Nướng từ tinh mơ",
    title: "Bánh mì nóng, mỗi buổi sáng.",
    subtitle: "Bánh mì men tự nhiên, bánh ngàn lớp và bánh kem đặt trước. Nhớ tới sớm.",
    ctaLabel: "Đặt bánh kem",
    marquee: ["Nướng tươi mỗi ngày", "Sourdough thứ Sáu", "Bánh kem theo yêu cầu", "Hết rất nhanh"],
    menu: [
      { name: "Bánh mì", items: [
        { name: "Sourdough quê", price: "90.000₫", description: "Ủ men 48 giờ", tags: ["chay"] },
        { name: "Croissant bơ", price: "55.000₫", description: "Bơ Pháp, cán lớp thủ công", tags: ["chay"] },
        { name: "Pain au chocolat", price: "60.000₫", description: "Sô cô la đen", tags: ["chay"] },
      ]},
      { name: "Ngọt", items: [
        { name: "Bánh quế cuộn", price: "65.000₫", description: "Phủ kem phô mai" },
        { name: "Tart chanh", price: "80.000₫", description: "Meringue áp lửa" },
        { name: "Bánh kem đặt", price: "từ 600.000₫", description: "Làm theo yêu cầu, báo trước 48h" },
      ]},
    ],
    story: [
      { heading: "Bắt đầu từ 3h sáng", body: "Thợ bánh vào lò trước bình minh để kệ bánh còn ấm khi mở cửa. Hết là hết." },
      { heading: "Nguyên liệu thật", body: "Bột xay đá, bơ lên men và thời gian. Không đi tắt — chỉ là làm bánh tử tế." },
    ],
  },
  {
    slug: "cocktail-bar",
    label: "Quán cocktail",
    brand: "Nhà Giả Kim",
    preset: "onyx",
    description: "Trang web sang, huyền ảo cho quán cocktail, lounge và speakeasy.",
    tags: ["quán bar", "cocktail", "lounge", "về đêm"],
    eyebrow: "Cocktail thủ công · Đêm muộn",
    title: "Nơi đêm bắt đầu.",
    subtitle: "Thực đơn cocktail nhà pha đổi thường xuyên, góc tối dịu và bản nhạc dễ vương vấn.",
    ctaLabel: "Đặt bàn",
    marquee: ["Mở tới khuya", "Cocktail đặc trưng", "DJ tối T6–T7", "Giờ vàng 17–19h"],
    menu: [
      { name: "Đặc trưng", items: [
        { name: "Smoke & Mirrors", price: "190.000₫", description: "Mezcal, ớt, dứa xông khói" },
        { name: "Velvet Sour", price: "180.000₫", description: "Bourbon, mâm xôi, lòng trắng trứng" },
        { name: "Garden Martini", price: "200.000₫", description: "Gin, dưa leo, hoa cơm cháy" },
      ]},
      { name: "Món nhắm", items: [
        { name: "Khoai tây truffle", price: "120.000₫", description: "Parmesan, muối thảo mộc", tags: ["chay"] },
        { name: "Slider (3 cái)", price: "160.000₫", description: "Bò wagyu, cheddar ủ" },
        { name: "Ô liu & hạnh nhân", price: "90.000₫", description: "Ướp, hâm nóng", tags: ["chay"] },
      ]},
    ],
    story: [
      { heading: "Cocktail là nghề", body: "Siro nhà nấu, nước ép lọc trong, đá cắt tay. Bartender coi mỗi ly là chuyện quan trọng." },
      { heading: "Căn phòng có gu", body: "Ánh sáng dịu, ghế sâu và đúng nhạc. Ghé một ly, ở lại cả đêm." },
    ],
  },
];

export const restaurantTemplates: TemplateDefinition[] = specs.map(buildRestaurant);
