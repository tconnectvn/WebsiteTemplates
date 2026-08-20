import type { TemplateDefinition } from "@/lib/blocks";
import { themePresets } from "@/lib/theme";
import { thumb } from "@/lib/images";
import { type BaseSpec, img, nav, features, stats, gallery, faq, cta, simpleFooter } from "./_shared";

type InfoSpec = BaseSpec & {
  ctaLabel: string;
  ctaTitle?: string;
  ctaSubtitle?: string;
  programs: { icon: string; title: string; body: string }[];
  story: { heading: string; body: string }[];
  stats: { value: string; label: string }[];
  faqs: { q: string; a: string }[];
};

function buildInfo(s: InfoSpec): TemplateDefinition {
  return {
    slug: s.slug,
    name: s.label,
    category: "information",
    description: s.description,
    tags: s.tags,
    thumbnail: thumb(s.slug),
    theme: themePresets[s.preset],
    blocks: [
      nav(s.brand, [["Giới thiệu", "#story"], ["Hoạt động", "#about"], ["Tin tức", "#gallery"], ["Câu hỏi", "#faq"]], [s.ctaLabel, "#"]),
      {
        type: "hero",
        variant: "split",
        eyebrow: s.eyebrow,
        title: s.title,
        subtitle: s.subtitle,
        primaryCta: { label: s.ctaLabel, href: "#" },
        secondaryCta: { label: "Đọc câu chuyện", href: "#story" },
        image: img(s.slug, "hero"),
        highlights: s.stats.slice(0, 3),
      },
      features("Chúng tôi làm gì", s.programs, { eyebrow: "Hoạt động", columns: 3 }),
      {
        type: "content",
        eyebrow: "Câu chuyện",
        title: "Đôi nét về chúng tôi",
        sections: s.story.map((sec, i) => ({ ...sec, image: img(s.slug, (`wide-${i + 1}`) as `wide-${number}`) })),
      },
      stats(s.stats),
      gallery(s.slug, ["tile-1", "wide-1", "tile-2", "tile-3", "wide-2", "tile-5"], "Hình ảnh", "Hoạt động của chúng tôi"),
      faq("Câu hỏi", s.faqs),
      cta(s.ctaTitle ?? "Chung tay hôm nay", s.ctaSubtitle ?? "Ở đây có chỗ cho tất cả — rất mong được đón bạn.", [s.ctaLabel, "#"], ["Liên hệ", "#"]),
      simpleFooter(s.brand, s.subtitle, "Giới thiệu", "Tham gia", "Liên hệ"),
    ],
  };
}

const specs: InfoSpec[] = [
  {
    slug: "nonprofit",
    label: "Tổ chức phi lợi nhuận",
    brand: "Quỹ Bờ Sông",
    preset: "slate",
    description: "Trang web nhiều nội dung cho tổ chức phi lợi nhuận, từ thiện và cộng đồng.",
    tags: ["phi lợi nhuận", "từ thiện", "cộng đồng", "tình nguyện"],
    eyebrow: "Quỹ cộng đồng · Từ 1998",
    title: "Chung tay giữ gìn dòng sông.",
    subtitle: "Chúng tôi bảo vệ và phục hồi lưu vực Bờ Sông bằng khoa học, tình nguyện và các chương trình cộng đồng.",
    ctaLabel: "Trở thành tình nguyện viên",
    ctaTitle: "Góp một tay cuối tuần này",
    ctaSubtitle: "Tham gia ngày cộng đồng sắp tới — mỗi bàn tay đều quý.",
    programs: [
      { icon: "🌊", title: "Phục hồi", body: "Trồng lại bờ và theo dõi chất lượng nước." },
      { icon: "🧪", title: "Khoa học cộng đồng", body: "Đào tạo người dân thu thập dữ liệu định hướng." },
      { icon: "🎓", title: "Chương trình trường học", body: "Buổi thực địa miễn phí cho 40+ trường." },
    ],
    story: [
      { heading: "Bắt đầu từ một buổi dọn dẹp", body: "Năm 1998 vài người hàng xóm dọn con lạch. Nay chúng tôi là quỹ đăng ký với hàng nghìn tình nguyện viên." },
      { heading: "Dựa trên khoa học", body: "Mọi dự án đều được đo lường. Chúng tôi công bố dữ liệu công khai để cả cộng đồng thấy sự khác biệt." },
      { heading: "Sức mạnh từ con người", body: "Từ ngày trồng cây đến buổi thăm trường, hoạt động dựa vào tình nguyện viên và những khoản đóng góp nhỏ." },
    ],
    stats: [{ value: "26 năm", label: "Hoạt động" }, { value: "3.400", label: "Tình nguyện viên" }, { value: "180ha", label: "Đã phục hồi" }, { value: "62k", label: "Cây đã trồng" }],
    faqs: [
      { q: "Làm tình nguyện thế nào?", a: "Đăng ký online và đến ngày trồng cây hằng tháng — không cần kinh nghiệm. Có sẵn dụng cụ và hướng dẫn." },
      { q: "Tiền quyên góp đi đâu?", a: "Hơn 90% mỗi đồng đi thẳng vào hoạt động thực địa. Báo cáo thường niên minh bạch từng khoản." },
      { q: "Trường tôi tham gia được không?", a: "Được — chương trình trường học có buổi thực địa và tài liệu miễn phí. Email cho phụ trách giáo dục." },
      { q: "Có phải tổ chức được cấp phép không?", a: "Có, và khoản đóng góp đủ điều kiện được miễn thuế." },
    ],
  },
  {
    slug: "church",
    label: "Nhà thờ",
    brand: "Nhà nguyện Ân Điển",
    preset: "ember",
    description: "Trang web thân thiện, cung cấp thông tin cho nhà thờ và cộng đồng đức tin.",
    tags: ["nhà thờ", "đức tin", "cộng đồng", "thờ phượng"],
    eyebrow: "Một cộng đồng đức tin",
    title: "Bạn được chào đón ở đây.",
    subtitle: "Một cộng đồng ấm áp gặp nhau mỗi tuần để thờ phượng, kết nối và phục vụ. Cứ đến như bạn vốn là.",
    ctaLabel: "Lên kế hoạch ghé thăm",
    ctaTitle: "Cùng chúng tôi Chủ Nhật này",
    ctaSubtitle: "Gương mặt mới luôn được chào đón — rất mong gặp bạn.",
    programs: [
      { icon: "🙏", title: "Lễ Chủ Nhật", body: "Thờ phượng lúc 9h và 11h, ai cũng được đón." },
      { icon: "👨‍👩‍👧", title: "Thiếu nhi & thanh niên", body: "Chương trình an toàn, vui cho mọi lứa tuổi." },
      { icon: "🤲", title: "Chăm sóc cộng đồng", body: "Bữa ăn, hỗ trợ và phục vụ trong khu phố." },
    ],
    story: [
      { heading: "Chúng tôi là ai", body: "Một gia đình đa dạng gắn kết bởi đức tin, hy vọng và tình yêu — những con người chưa hoàn hảo đón nhau." },
      { heading: "Điều bạn sẽ thấy", body: "Cứ đến như bạn vốn là. Gương mặt thân thiện, lời giảng chân thành và cà phê sau lễ — không áp lực." },
      { heading: "Kết nối", body: "Nhóm nhỏ, tình nguyện và sự kiện giúp bạn dễ tìm chỗ của mình và xây tình bạn." },
    ],
    stats: [{ value: "1930", label: "Thành lập" }, { value: "2", label: "Buổi lễ" }, { value: "800", label: "Thành viên" }, { value: "12", label: "Nhóm nhỏ" }],
    faqs: [
      { q: "Giờ lễ thế nào?", a: "Chủ Nhật lúc 9h và 11h, có chương trình thiếu nhi song song cả hai buổi." },
      { q: "Nên mặc gì?", a: "Bất cứ gì bạn thấy thoải mái. Từ quần jeans đến trang phục lịch sự đều có." },
      { q: "Có gì cho trẻ em không?", a: "Có — chương trình an toàn, hấp dẫn cho từ em bé đến thiếu niên trong mỗi buổi lễ." },
      { q: "Tham gia thế nào?", a: "Vào nhóm nhỏ hoặc đội tình nguyện — chào chúng tôi ở quầy tiếp đón và chúng tôi sẽ giúp." },
    ],
  },
  {
    slug: "school",
    label: "Trường học",
    brand: "Học viện Oakfield",
    preset: "lagoon",
    description: "Trang web cung cấp thông tin, tạo tin cậy cho trường học và cơ sở giáo dục.",
    tags: ["trường học", "giáo dục", "học sinh", "tuyển sinh"],
    eyebrow: "Tuyển sinh 2026",
    title: "Nơi trí tò mò lớn lên.",
    subtitle: "Một ngôi trường nuôi dưỡng, nơi mỗi em được thấu hiểu, thử thách và hỗ trợ để bừng nở. Tham quan hằng tuần.",
    ctaLabel: "Đặt lịch tham quan trường",
    ctaTitle: "Đến và cảm nhận tận nơi",
    ctaSubtitle: "Đặt lịch tham quan và gặp những thầy cô làm nên Oakfield.",
    programs: [
      { icon: "📚", title: "Học tập xuất sắc", body: "Chương trình phong phú với hỗ trợ cá nhân." },
      { icon: "🎭", title: "Nghệ thuật & thể thao", body: "Âm nhạc, kịch và thể thao cho mọi em." },
      { icon: "🌏", title: "Chăm sóc tinh thần", body: "Đặt trẻ em lên hàng đầu." },
    ],
    story: [
      { heading: "Cách tiếp cận", body: "Lớp ít học sinh và thầy cô tận tâm để mỗi em được gọi tên và hỗ trợ phát huy tối đa." },
      { heading: "Vượt ra ngoài lớp học", body: "Từ sân khấu đến sân bóng, các em khám phá những thế mạnh chưa từng biết mình có." },
      { heading: "Một cộng đồng phụ huynh", body: "Phụ huynh là đối tác. Cùng nhau xây một ngôi trường trẻ yêu thích đến mỗi ngày." },
    ],
    stats: [{ value: "1962", label: "Thành lập" }, { value: "18:1", label: "Tỉ lệ lớp" }, { value: "96%", label: "Sẽ giới thiệu" }, { value: "40+", label: "Hoạt động" }],
    faqs: [
      { q: "Nhập học thế nào?", a: "Đặt lịch tham quan, rồi nộp hồ sơ nhập học. Bộ phận tuyển sinh hướng dẫn từng bước." },
      { q: "Học phí ra sao?", a: "Biểu học phí và thông tin học bổng có khi yêu cầu và tại mỗi buổi tham quan." },
      { q: "Có xe đưa đón không?", a: "Có — tuyến xe phủ các khu lân cận. Bản đồ tuyến có trên trang tuyển sinh." },
      { q: "Trường có những khối lớp nào?", a: "Chúng tôi đón học sinh từ mẫu giáo đến lớp 12 tại hai cơ sở." },
    ],
  },
  {
    slug: "clinic",
    label: "Phòng khám",
    brand: "Y tế Wellspring",
    preset: "lagoon",
    description: "Trang web điềm tĩnh, đáng tin cho phòng khám và cơ sở y tế.",
    tags: ["phòng khám", "sức khoẻ", "y tế", "đặt lịch"],
    eyebrow: "Chăm sóc gia đình",
    title: "Chăm sóc biết lắng nghe.",
    subtitle: "Phòng khám gia đình hiện đại với lịch hẹn trong ngày, đặt online và bác sĩ dành thời gian cho bạn.",
    ctaLabel: "Đặt lịch khám",
    ctaTitle: "Sức khoẻ của bạn, thật đơn giản",
    ctaSubtitle: "Đặt online dưới một phút — có lịch hẹn trong ngày.",
    programs: [
      { icon: "🩺", title: "Khám tổng quát", body: "Chăm sóc hằng ngày cho cả gia đình." },
      { icon: "💉", title: "Dự phòng", body: "Khám định kỳ, tiêm chủng và tầm soát." },
      { icon: "🧠", title: "Y tế liên chuyên", body: "Vật lý trị liệu, tâm lý và dinh dưỡng tại chỗ." },
    ],
    story: [
      { heading: "Đặt bệnh nhân lên đầu", body: "Chúng tôi không vội các cuộc hẹn để bác sĩ thực sự lắng nghe — và bạn ra về với hướng đi rõ ràng." },
      { heading: "Mọi thứ một nơi", body: "Bác sĩ, điều dưỡng và y tế liên chuyên dưới một mái nhà, chăm sóc liền mạch không chạy vòng." },
      { heading: "Dễ tiếp cận", body: "Đặt online, khám từ xa và lịch trong ngày khiến việc chăm sóc đơn giản như nó nên thế." },
    ],
    stats: [{ value: "15", label: "Bác sĩ" }, { value: "Trong ngày", label: "Lịch hẹn" }, { value: "7 ngày", label: "Mở cửa" }, { value: "4.9★", label: "Đánh giá" }],
    faqs: [
      { q: "Đặt lịch thế nào?", a: "Đặt online, qua app hoặc gọi điện. Thường có lịch trong ngày và khám từ xa." },
      { q: "Có bảo hiểm y tế không?", a: "Áp dụng cho bệnh nhân đủ điều kiện. Biểu phí niêm yết minh bạch trên trang thanh toán." },
      { q: "Có được khám cùng một bác sĩ không?", a: "Hoàn toàn — bạn có thể chọn bác sĩ quen mỗi khi đặt lịch." },
      { q: "Có khám từ xa không?", a: "Có, tư vấn qua điện thoại và video cho nhiều loại lịch hẹn." },
    ],
  },
  {
    slug: "real-estate",
    label: "Bất động sản",
    brand: "Habitat",
    preset: "slate",
    description: "Trang web sang trọng, cung cấp thông tin cho công ty và môi giới bất động sản.",
    tags: ["bất động sản", "nhà đất", "môi giới", "danh sách"],
    eyebrow: "Công ty bất động sản boutique",
    title: "Tìm địa chỉ tiếp theo của bạn.",
    subtitle: "Công ty địa phương bán và quản lý nhà bằng sự trung thực, am hiểu thị trường và tận tâm thật sự.",
    ctaLabel: "Yêu cầu định giá",
    ctaTitle: "Đang muốn bán nhà?",
    ctaSubtitle: "Nhận định giá miễn phí, không ràng buộc từ môi giới hiểu rõ khu phố bạn.",
    programs: [
      { icon: "🏡", title: "Bán nhà", body: "Marketing và đàm phán mang lại kết quả." },
      { icon: "🔑", title: "Mua nhà", body: "Tiếp cận hàng chưa lên sàn và tư vấn thật lòng." },
      { icon: "📋", title: "Quản lý cho thuê", body: "Cho thuê nhẹ nhàng cho chủ nhà." },
    ],
    story: [
      { heading: "Chuyên gia bản địa", body: "Chúng tôi sống và làm việc tại đây. Am hiểu địa phương giúp định giá sắc bén và người mua thực sự sẵn sàng." },
      { heading: "Luôn trung thực", body: "Không thổi giá hay ép buộc. Chỉ có tư vấn thẳng thắn và chiến lược quanh mục tiêu của bạn." },
      { heading: "Trọn hành trình", body: "Từ định giá đầu đến ngày sang tên, một môi giới tận tâm đồng hành suốt chặng." },
    ],
    stats: [{ value: "600+", label: "Căn đã bán" }, { value: "22", label: "Ngày TB" }, { value: "98%", label: "Của giá chào" }, { value: "4.9★", label: "Đánh giá" }],
    faqs: [
      { q: "Nhà tôi đáng bao nhiêu?", a: "Yêu cầu định giá miễn phí và môi giới địa phương sẽ đưa khoảng giá thực tế, dựa trên bằng chứng." },
      { q: "Phí của bạn là bao nhiêu?", a: "Hoa hồng minh bạch và cạnh tranh — chúng tôi giải thích rõ trước khi đăng bán." },
      { q: "Có quản lý cho thuê không?", a: "Có, đội quản lý lo cho thuê, kiểm tra và bảo trì thay chủ nhà." },
      { q: "Marketing một căn nhà thế nào?", a: "Ảnh chuyên nghiệp, sơ đồ mặt bằng, chiến dịch online và tệp khách hàng — đã bao gồm sẵn." },
    ],
  },
];

export const informationTemplates: TemplateDefinition[] = specs.map(buildInfo);
