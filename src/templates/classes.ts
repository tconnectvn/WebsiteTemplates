import type { TemplateDefinition, ScheduleDay, PricingPlan } from "@/lib/blocks";
import { themePresets } from "@/lib/theme";
import { thumb } from "@/lib/images";
import { type BaseSpec, img, nav, features, gallery, faq, cta, simpleFooter } from "./_shared";

type ClassSpec = BaseSpec & {
  ctaLabel: string;
  types: { icon: string; title: string; body: string }[];
  /** Nhóm lớp được rải vào thời khoá biểu tuần. */
  sessions: { name: string; coach: string; level: string }[];
  passes: PricingPlan[];
};

const DAYS = ["Thứ Hai", "Thứ Tư", "Thứ Bảy"];
const TIMES = ["7:00", "12:00", "18:00"];
const SPOTS = ["Còn chỗ", "Còn 3 chỗ", "Sắp đầy"];

// Rải nhóm lớp thành thời khoá biểu 3 ngày gọn gàng.
function buildSchedule(sessions: ClassSpec["sessions"]): ScheduleDay[] {
  return DAYS.map((day, d) => ({
    day,
    classes: TIMES.map((time, t) => {
      const s = sessions[(d * TIMES.length + t) % sessions.length];
      return { time, name: s.name, coach: s.coach, level: s.level, spots: SPOTS[(d + t) % SPOTS.length] };
    }),
  }));
}

function buildClasses(s: ClassSpec): TemplateDefinition {
  return {
    slug: s.slug,
    name: s.label,
    category: "classes",
    description: s.description,
    tags: s.tags,
    thumbnail: thumb(s.slug),
    theme: themePresets[s.preset],
    blocks: [
      nav(s.brand, [["Lịch học", "#schedule"], ["Lớp học", "#about"], ["Học phí", "#pricing"], ["Câu hỏi", "#faq"]], [s.ctaLabel, "#schedule"]),
      {
        type: "hero",
        variant: "split",
        eyebrow: s.eyebrow,
        title: s.title,
        subtitle: s.subtitle,
        primaryCta: { label: s.ctaLabel, href: "#" },
        secondaryCta: { label: "Xem thời khoá biểu", href: "#schedule" },
        image: img(s.slug, "hero"),
        highlights: [
          { value: `${s.sessions.length}+`, label: "Lớp học" },
          { value: "Mọi", label: "Trình độ" },
          { value: "Miễn phí", label: "Buổi đầu" },
        ],
      },
      features("Có kiểu cho mọi người", s.types, { eyebrow: "Loại lớp", columns: 4 }),
      { type: "schedule", eyebrow: "Thời khoá biểu", title: "Lớp học tuần này", subtitle: "Đặt online trong vài giây. Chỗ cập nhật trực tiếp — giữ chỗ sớm nhé.", days: buildSchedule(s.sessions) },
      { type: "pricing", eyebrow: "Học phí", title: "Học phí đơn giản, linh hoạt", subtitle: "Học lẻ hay trọn gói — không ràng buộc.", plans: s.passes },
      gallery(s.slug, ["wide-1", "tile-1", "tile-2", "wide-2", "tile-3", "tile-5"], "Không gian", "Nơi bạn học"),
      faq("Mới đến?", [
        { q: "Mình mới hoàn toàn, có sao không?", a: "Hoàn toàn ổn. Lớp cơ bản và mọi trình độ được thiết kế cho người mới, giáo viên luôn có phương án phù hợp." },
        { q: "Cần mang gì?", a: "Chỉ cần bản thân và trang phục thoải mái. Dụng cụ cần thiết đều có sẵn hoặc cho thuê." },
        { q: "Đặt lớp thế nào?", a: "Đặt online hoặc qua app. Chỗ cập nhật trực tiếp và có thể huỷ miễn phí trước giờ học 4 tiếng." },
        { q: "Gói có hết hạn không?", a: "Gói lớp lẻ có hạn vài tháng; gói không giới hạn theo tháng, không ràng buộc." },
      ]),
      cta("Buổi học đầu tiên miễn phí", "Không áp lực, không hợp đồng — cứ đến xem có hợp không.", ["Nhận buổi học miễn phí", "#"], undefined, img(s.slug, "hero-alt")),
      simpleFooter(s.brand, s.subtitle, "Học tập", "Ghé thăm", "Theo dõi"),
    ],
  };
}

const pass = (name: string, price: string, cadence: string, description: string, feats: string[], featured = false): PricingPlan => ({
  name, price, cadence, description, features: feats, cta: { label: `Chọn ${name}`, href: "#" }, featured,
});

const specs: ClassSpec[] = [
  {
    slug: "yoga",
    label: "Yoga",
    brand: "Grove Yoga",
    preset: "grove",
    description: "Trang web tĩnh tại, ưu tiên lịch học cho studio yoga và vận động.",
    tags: ["yoga", "vận động", "lịch học", "studio"],
    eyebrow: "Chuyển động · Hơi thở · Phát triển",
    title: "Tìm dòng chảy của bạn, theo lịch của bạn.",
    subtitle: "Yoga nhóm nhỏ cho mọi trình độ, bảy ngày một tuần. Buổi đầu chúng tôi mời.",
    ctaLabel: "Đặt lớp",
    types: [
      { icon: "🧘", title: "Vinyasa", body: "Dòng chảy theo hơi thở, năng động." },
      { icon: "🌙", title: "Phục hồi", body: "Chậm rãi, tiếp đất, thư giãn." },
      { icon: "💪", title: "Power", body: "Mạnh mẽ, sinh nhiệt." },
      { icon: "🌿", title: "Yin", body: "Giãn sâu và tĩnh lặng." },
    ],
    sessions: [
      { name: "Dòng chảy bình minh", coach: "Ava", level: "Mọi trình độ" },
      { name: "Power Vinyasa", coach: "Leo", level: "Trung cấp" },
      { name: "Phục hồi chậm", coach: "Mia", level: "Cơ bản" },
      { name: "Yin & Hơi thở", coach: "Mia", level: "Mọi trình độ" },
    ],
    passes: [
      pass("Học lẻ", "220.000₫", "buổi", "Trả theo buổi.", ["Một buổi bất kỳ", "Đặt trước 14 ngày", "Kèm thảm & dụng cụ"]),
      pass("Không giới hạn", "1.490.000₫", "tháng", "Đáng giá nhất.", ["Lớp không giới hạn", "Ưu tiên đặt lớp", "2 vé khách / tháng", "Workshop miễn phí"], true),
      pass("Gói 10 buổi", "1.800.000₫", "gói", "Tín chỉ linh hoạt.", ["10 buổi", "Dùng trong 4 tháng", "Chia sẻ được"]),
    ],
  },
  {
    slug: "cooking",
    label: "Nấu ăn",
    brand: "The Kitchen Table",
    preset: "ember",
    description: "Trang web ấm áp, thực hành cho trường dạy nấu ăn và workshop.",
    tags: ["nấu ăn", "workshop", "ẩm thực", "lớp học"],
    eyebrow: "Lớp nấu ăn thực hành",
    title: "Nấu ăn cho ra trò.",
    subtitle: "Lớp nhỏ, thực hành trực tiếp: tự nấu, cùng ăn và mang công thức về nhà. Mọi trình độ.",
    ctaLabel: "Giữ chỗ",
    types: [
      { icon: "🍝", title: "Mì Ý", body: "Pasta tươi làm từ đầu." },
      { icon: "🥖", title: "Bánh mì", body: "Sourdough và hơn thế." },
      { icon: "🍜", title: "Châu Á", body: "Sủi cảo, cà ri, ramen." },
      { icon: "🍰", title: "Bánh ngọt", body: "Tart, bánh kem và tráng miệng." },
    ],
    sessions: [
      { name: "Pasta tươi", coach: "Bếp Marco", level: "Mọi trình độ" },
      { name: "Sourdough cơ bản", coach: "Bếp Bea", level: "Cơ bản" },
      { name: "Đêm sủi cảo", coach: "Bếp Lin", level: "Mọi trình độ" },
      { name: "Bánh ngọt Pháp", coach: "Bếp Bea", level: "Trung cấp" },
    ],
    passes: [
      pass("Một buổi", "950.000₫", "buổi", "Một buổi, trọn gói.", ["Lớp 3 tiếng", "Toàn bộ nguyên liệu", "Công thức mang về", "Ăn món mình nấu"]),
      pass("Gói lớp", "4.200.000₫", "5 buổi", "Năm buổi, tiết kiệm hơn.", ["5 buổi", "Dùng trong 6 tháng", "Dẫn theo bạn một lần", "Ưu tiên đặt lớp"], true),
      pass("Tiệc riêng", "8.000.000₫", "nhóm", "Đặt cả bếp.", ["Tối đa 10 khách", "Thực đơn riêng", "Hợp cho team", "Kèm đồ uống"]),
    ],
  },
  {
    slug: "music",
    label: "Âm nhạc",
    brand: "Crescendo",
    preset: "midnight",
    description: "Trang web thân thiện cho trường nhạc và lớp học nhạc cụ.",
    tags: ["âm nhạc", "lớp học", "nhạc cụ", "trường nhạc"],
    eyebrow: "Học 1 kèm 1 & nhóm",
    title: "Chơi thứ âm nhạc trong bạn.",
    subtitle: "Guitar, piano, thanh nhạc và hơn thế — mọi lứa tuổi và trình độ, từ giáo viên tận tâm.",
    ctaLabel: "Đặt buổi học thử",
    types: [
      { icon: "🎸", title: "Guitar", body: "Acoustic, điện, bass." },
      { icon: "🎹", title: "Piano", body: "Cổ điển đến hiện đại." },
      { icon: "🎤", title: "Thanh nhạc", body: "Kỹ thuật và sự tự tin." },
      { icon: "🥁", title: "Trống", body: "Nhịp điệu và groove." },
    ],
    sessions: [
      { name: "Guitar 1:1", coach: "Thầy Reyes", level: "Mọi trình độ" },
      { name: "Piano 1:1", coach: "Cô Kato", level: "Mọi trình độ" },
      { name: "Thanh nhạc nhóm", coach: "Cô Bell", level: "Cơ bản" },
      { name: "Workshop ban nhạc", coach: "Thầy Reyes", level: "Trung cấp" },
    ],
    passes: [
      pass("Học thử", "250.000₫", "một lần", "Thử trước khi cam kết.", ["Buổi 1:1 30 phút", "Nhạc cụ bất kỳ", "Không ràng buộc"]),
      pass("1:1 hằng tuần", "1.400.000₫", "tháng", "Tiến bộ đều đặn.", ["Buổi 30 phút mỗi tuần", "Kế hoạch luyện tập", "Tham gia recital", "Nhạc cụ bất kỳ"], true),
      pass("Lớp nhóm", "900.000₫", "tháng", "Học cùng nhau.", ["Lớp nhóm hằng tuần", "Nhóm nhỏ", "Đủ tài liệu", "Từ 8 tuổi"]),
    ],
  },
  {
    slug: "art",
    label: "Mỹ thuật",
    brand: "Palette",
    preset: "blossom",
    description: "Trang web sáng tạo, nhiều màu cho trường mỹ thuật và workshop thủ công.",
    tags: ["mỹ thuật", "vẽ", "thủ công", "workshop"],
    eyebrow: "Vẽ · Ký hoạ · Sáng tạo",
    title: "Tạo nên điều đẹp đẽ.",
    subtitle: "Lớp mỹ thuật và thủ công thư giãn cho mọi trình độ. Đủ vật liệu — chỉ cần mang bản thân đến.",
    ctaLabel: "Đặt lớp",
    types: [
      { icon: "🎨", title: "Hội hoạ", body: "Acrylic, sơn dầu và màu nước." },
      { icon: "✏️", title: "Ký hoạ", body: "Vẽ dáng và phác thảo." },
      { icon: "🏺", title: "Gốm", body: "Nặn tay và bàn xoay." },
      { icon: "🧵", title: "Thủ công", body: "Vải, in ấn và hơn thế." },
    ],
    sessions: [
      { name: "Màu nước", coach: "Ines", level: "Cơ bản" },
      { name: "Vẽ dáng người", coach: "Omar", level: "Mọi trình độ" },
      { name: "Bàn xoay gốm", coach: "Petra", level: "Mọi trình độ" },
      { name: "Xưởng acrylic", coach: "Ines", level: "Trung cấp" },
    ],
    passes: [
      pass("Học lẻ", "450.000₫", "buổi", "Một buổi thư giãn.", ["Lớp 2 tiếng", "Đủ vật liệu", "Mang tác phẩm về"]),
      pass("Gói khoá", "3.200.000₫", "8 tuần", "Cam kết và tiến bộ.", ["8 buổi hằng tuần", "Đủ vật liệu", "Triển lãm cuối khoá", "Tiết kiệm 15%"], true),
      pass("Lớp cho bé", "300.000₫", "buổi", "Cho hoạ sĩ nhí.", ["Lớp 90 phút", "6–12 tuổi", "Đủ vật liệu", "Nhóm nhỏ"]),
    ],
  },
  {
    slug: "coding",
    label: "Lập trình",
    brand: "Devschool",
    preset: "slate",
    description: "Trang web hiện đại, bài bản cho trường lập trình và bootcamp.",
    tags: ["lập trình", "bootcamp", "công nghệ", "khoá học"],
    eyebrow: "Học lập trình",
    title: "Từ số 0 đến sản phẩm.",
    subtitle: "Khoá học theo dự án về lập trình web và dữ liệu — bán thời gian, online hoặc trực tiếp.",
    ctaLabel: "Đăng ký ngay",
    types: [
      { icon: "🌐", title: "Web Dev", body: "HTML, JS, React, full-stack." },
      { icon: "📊", title: "Dữ liệu", body: "Python, SQL và phân tích." },
      { icon: "📱", title: "Mobile", body: "Xây app iOS và Android." },
      { icon: "🤖", title: "Nhập môn AI", body: "Machine learning thực hành." },
    ],
    sessions: [
      { name: "Nhập môn Web", coach: "Dana", level: "Cơ bản" },
      { name: "React chuyên sâu", coach: "Kofi", level: "Trung cấp" },
      { name: "Python cho dữ liệu", coach: "Sara", level: "Cơ bản" },
      { name: "Lab hướng nghiệp", coach: "Dana", level: "Mọi trình độ" },
    ],
    passes: [
      pass("Khoá ngắn", "4.900.000₫", "4 tuần", "Thử sức.", ["Khoá tối 4 tuần", "Học trực tiếp", "Dự án thật", "Chứng chỉ"]),
      pass("Bootcamp", "59.000.000₫", "12 tuần", "Đổi nghề.", ["Toàn thời gian 12 tuần", "Mentor 1:1", "Dự án portfolio", "Hỗ trợ việc làm"], true),
      pass("Bán thời gian", "32.000.000₫", "24 tuần", "Học khi vẫn đi làm.", ["Tối & cuối tuần", "Cùng giáo trình", "Trả góp", "Hỗ trợ việc làm"]),
    ],
  },
];

export const classTemplates: TemplateDefinition[] = specs.map(buildClasses);
