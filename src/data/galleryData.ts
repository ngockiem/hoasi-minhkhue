export interface ArtworkLocaleCopy {
  status: string;
  title: string;
  meta: string;
  note: string;
  award?: string;
  provenance?: string;
  rights?: string;
}

export interface HomepageWorkItem {
  id: string;
  image: string;
  vi: ArtworkLocaleCopy;
  en: ArtworkLocaleCopy;
}

export type WorkCategory = "oil" | "study" | "edition";

export interface CatalogWorkItem {
  id: string;
  code: string;
  category: WorkCategory;
  image: string;
  vi: ArtworkLocaleCopy & {
    categoryLabel: string;
    provenance: string;
    rights: string;
  };
  en: ArtworkLocaleCopy & {
    categoryLabel: string;
    provenance: string;
    rights: string;
  };
}

export interface ExhibitionCarouselSlide {
  src: string;
  altVi: string;
  altEn: string;
}

export interface UpcomingEventItem {
  id: string;
  category: "salon" | "exhibition";
  image: string;
  date: string;
  rsvpSubject: string;
  vi: {
    alt: string;
    label: string;
    title: string;
    details: string;
    cta: string;
  };
  en: {
    alt: string;
    label: string;
    title: string;
    details: string;
    cta: string;
  };
}

export interface PastExhibitionArchive {
  id: string;
  year: string;
  venue: string;
  meta: string;
  images: string[];
  vi: {
    title: string;
    type: string;
    desc: string;
  };
  en: {
    title: string;
    type: string;
    desc: string;
  };
}

export const HERO_SLIDE_IDS = ["hero", "slide-2", "slide-3"] as const;

export const HOMEPAGE_ARTWORKS: Record<string, HomepageWorkItem> = {
  hero: {
    id: "hero",
    image: "/images/hanoi-old-quarter-sunlight@2x.webp",
    vi: {
      title: "Nắng Sớm Phố Cổ",
      meta: "Sơn dầu trên vải lanh thô · 160 × 200 cm · 2025",
      status: "Tác phẩm gốc có sẵn",
      note: "Khung cảnh phố cổ Hà Nội buổi sớm với dáng người qua lại dưới nắng vàng dịu qua tán cây.",
    },
    en: {
      title: "Morning Light in the Old Quarter",
      meta: "Oil on raw linen · 160 × 200 cm · 2025",
      status: "Original Available",
      note: "Early morning life along Hanoi’s Old Quarter beneath dappled golden light and ochre facades.",
    },
  },
  "slide-2": {
    id: "slide-2",
    image: "/images/milan-navigli-evening-canal@2x.webp",
    vi: {
      title: "Hoàng Hôn Dưới Vòm Đá Brera",
      meta: "2025 · Sơn dầu trên vải lanh · 180 × 115 cm",
      status: "Tác phẩm gốc có sẵn",
      note: "Ánh đèn quán cà phê và những bước chân thong thả dưới vòm đá cổ khu Brera, Milan lúc chạng vạng.",
    },
    en: {
      title: "Twilight Under Brera Arcades",
      meta: "2025 · Oil on linen · 180 × 115 cm",
      status: "Original Available",
      note: "Warm café light and evening strollers beneath historic Milanese stone arcades.",
    },
  },
  "slide-3": {
    id: "slide-3",
    image: "/images/mekong-dawn-river-market@2x.webp",
    vi: {
      title: "Sương Sớm Trên Sông Bắc Bộ",
      meta: "2025 · Sơn dầu trên vải lanh · 140 × 100 cm",
      status: "Tác phẩm gốc có sẵn",
      note: "Những con thuyền mộc nhẹ lướt trong màn sương bình minh trên dòng sông miền Bắc.",
    },
    en: {
      title: "Morning Mist on the Northern River",
      meta: "2025 · Oil on raw linen · 140 × 100 cm",
      status: "Original Available",
      note: "Villagers paddling wooden sampans through tranquil golden river mist at daybreak.",
    },
  },
  "work-1": {
    id: "work-1",
    image: "/images/central-coast-early-fishermen@2x.webp",
    vi: {
      title: "Ngư Dân Lúc Bình Minh",
      meta: "2025 · Sơn dầu đắp nổi trên toan · 110 × 145 cm",
      status: "Tác phẩm gốc có sẵn",
      note: "Khung cảnh ngư dân kéo lưới lúc hừng đông với ánh sáng tương phản mạnh và sắc đỏ son ấm.",
    },
    en: {
      title: "Fishermen at Dawn",
      meta: "2025 · Impasto oil on canvas · 110 × 145 cm",
      status: "Original Available",
      note: "Vietnamese fishermen hauling heavy nets at daybreak, rendered in bold chiaroscuro impasto with a vermilion cloth accent.",
    },
  },
  "work-2": {
    id: "work-2",
    image: "/images/brera-courtyard-after-rain@2x.webp",
    vi: {
      title: "Sân Trong Brera Sau Mưa",
      meta: "2025 · Sơn dầu trên vải lanh · 95 × 95 cm",
      status: "Tác phẩm gốc có sẵn",
      note: "Khoảng sân đá cổ tại khu Brera, Milan dưới ánh sáng phương Bắc dịu mát sau cơn mưa.",
    },
    en: {
      title: "Brera Courtyard After Rain",
      meta: "2025 · Oil on linen · 95 × 95 cm",
      status: "Original Available",
      note: "A quiet Milanese stone courtyard in cool post-rain northern light with slate-blue and muted teal reflections.",
    },
  },
  "work-3": {
    id: "work-3",
    image: "/images/mu-cang-chai-golden-terraces@2x.webp",
    vi: {
      title: "Mùa Vàng Mù Cang Chải",
      meta: "2024 · Sơn dầu và bay vẽ trên toan · 100 × 135 cm",
      status: "Tác phẩm gốc có sẵn",
      note: "Những thửa ruộng bậc thang vùng cao rực rỡ dưới nắng chiều hổ phách, vàng đất và xanh ngọc.",
    },
    en: {
      title: "Golden Terraces of Mù Cang Chải",
      meta: "2024 · Palette-knife oil on canvas · 100 × 135 cm",
      status: "Original Available",
      note: "Sun-drenched highland rice terraces painted in thick impasto amber, ochre, burnt orange, and deep emerald.",
    },
  },
  "work-4": {
    id: "work-4",
    image: "/images/afternoon-window-portrait@2x.webp",
    vi: {
      title: "Bên Cửa Sổ Chiều",
      meta: "2024 · Sơn dầu trên vải lanh · 80 × 105 cm",
      status: "Đã có nhà sưu tập",
      note: "Khoảnh khắc tĩnh lặng của người phụ nữ ngồi bên khung cửa gỗ, với sắc da ấm áp nổi bật trên nền vải thô.",
    },
    en: {
      title: "Seated by the Window",
      meta: "2024 · Oil on raw linen · 80 × 105 cm",
      status: "Private Collection",
      note: "An intimate three-quarter back study of a seated woman in quiet afternoon light, balancing restrained linen neutrals with warm skin tones.",
    },
  },
  "work-5": {
    id: "work-5",
    image: "/images/milan-navigli-afternoon-cafe@2x.webp",
    vi: {
      title: "Chiều Muộn Quán Cà Phê Navigli",
      meta: "2025 · Sơn dầu trên toan khổ lớn · 180 × 115 cm",
      status: "Tác phẩm gốc có sẵn",
      note: "Góc phố và quán cà phê ven kênh Navigli, Milan trong nắng chiều ấm với sắc đất nung, hồng phai và xanh ô-liu.",
    },
    en: {
      title: "Late Afternoon at Navigli Café",
      meta: "2025 · Oil on large-format canvas · 180 × 115 cm",
      status: "Original Available",
      note: "A lively Milanese street corner and café terrace bathed in terracotta, faded rose plaster, cream, and olive green.",
    },
  },
  "work-6": {
    id: "work-6",
    image: "/images/hanoi-street-flower-vendor@2x.webp",
    vi: {
      title: "Gánh Hàng Hoa Hà Nội",
      meta: "2025 · Sơn dầu trên toan · 70 × 95 cm",
      status: "Tác phẩm gốc có sẵn",
      note: "Dáng người gánh hoa trên phố sớm Hà Nội với sắc xanh ngọc, đỏ thắm và nắng vàng ấm.",
    },
    en: {
      title: "Hanoi Flower Vendor",
      meta: "2025 · Oil on canvas · 70 × 95 cm",
      status: "Original Available",
      note: "Morning light catching bamboo flower baskets along a quiet Hanoi street in jade green, muted crimson, and ochre.",
    },
  },
  "work-7": {
    id: "work-7",
    image: "/images/lombardy-cypress-sunset@2x.webp",
    vi: {
      title: "Hoàng Hôn Vùng Lombardy",
      meta: "2024 · Sơn dầu trực họa trên toan · 120 × 90 cm",
      status: "Tác phẩm gốc có sẵn",
      note: "Cánh đồng vùng Lombardy lúc hoàng hôn với hàng bách sẫm, nhà đá cổ và điểm xuyết hoa anh túc đỏ.",
    },
    en: {
      title: "Lombardy Cypress & Poppies",
      meta: "2024 · Plein-air oil on canvas · 120 × 90 cm",
      status: "Original Available",
      note: "Northern Italian countryside at golden hour with tall cypresses, warm limestone, and muted poppy-red accents.",
    },
  },
};

export const CATALOG_WORKS: CatalogWorkItem[] = [
  {
    id: "w-01",
    code: "AMK-25-01",
    category: "oil",
    image: "/images/hanoi-old-quarter-sunlight@2x.webp",
    vi: {
      categoryLabel: "Sơn dầu · 2025",
      status: "Tác phẩm gốc có sẵn",
      title: "Nắng Sớm Phố Cổ",
      meta: "Sơn dầu và bột khoáng trên vải lanh · 160 × 200 cm",
      note: "Tác phẩm khổ lớn khắc họa khoảnh khắc bình minh chạm khẽ lên mái ngói và tán cây cổ thụ Hà Nội qua nhiều lớp sơn dầu trong mờ.",
      provenance:
        "Sáng tác tại Atelier Hà Nội. Kèm chữ ký tay, năm sáng tác ở mặt sau và hồ sơ bảo quản.",
      rights:
        "Chuyển giao quyền sở hữu vật lý kèm Chứng nhận Bản gốc (COA). Bản quyền hình ảnh, xuất bản và sao chép thuộc về Atelier Minh Khuê.",
    },
    en: {
      categoryLabel: "Oil on Linen · 2025",
      status: "Original Available",
      title: "Morning Light on Old Street",
      meta: "Oil and mineral pigment on linen · 160 × 200 cm",
      note: "A large-scale canvas capturing early dawn settling across old Hanoi rooftops and canopy foliage through translucent oil glazes.",
      provenance:
        "Painted at the Hanoi Atelier. Hand-signed and dated verso with studio conservation record.",
      rights:
        "Physical ownership transfers with a signed Certificate of Authenticity. Image reproduction and licensing rights remain with Atelier Minh Khuê.",
    },
  },
  {
    id: "w-02",
    code: "AMK-25-02",
    category: "oil",
    image: "/images/brera-courtyard-after-rain@2x.webp",
    vi: {
      categoryLabel: "Sơn dầu · 2025",
      status: "Tác phẩm gốc có sẵn",
      title: "Sân Trong Brera Sau Mưa",
      meta: "Sơn dầu trên vải lanh · 95 × 95 cm",
      note: "Khoảng sân đá cổ tại khu Brera, Milan dưới ánh sáng phương Bắc dịu mát sau cơn mưa, cân bằng giữa sắc xám đá và xanh lam trầm.",
      provenance:
        "Sáng tác tại xưởng Brera, Milan. Hiện trưng bày theo lịch hẹn tại Galleria di Brera Privata.",
      rights:
        "Kèm Chứng nhận Bản gốc (COA). Quyền mượn tranh triển lãm bảo tàng và cấp phép hình ảnh do đại diện ủy quyền Elena Conti điều phối.",
    },
    en: {
      categoryLabel: "Oil on Linen · 2025",
      status: "Original Available",
      title: "Brera Courtyard After Rain",
      meta: "Oil on linen · 95 × 95 cm",
      note: "A quiet Milanese stone courtyard in cool post-rain northern light with slate-blue and muted teal reflections.",
      provenance:
        "Created at the Brera studio, Milan. Available for private viewing at Galleria di Brera Privata.",
      rights:
        "Includes signed Certificate of Authenticity. Exhibition loan and image licensing inquiries are managed by representative Elena Conti.",
    },
  },
  {
    id: "w-03",
    code: "AMK-25-03",
    category: "oil",
    image: "/images/milan-navigli-afternoon-cafe@2x.webp",
    vi: {
      categoryLabel: "Sơn dầu · 2025",
      status: "Tác phẩm gốc có sẵn",
      title: "Chiều Muộn Quán Cà Phê Navigli",
      meta: "Sơn dầu trên toan khổ lớn · 180 × 115 cm",
      note: "Góc phố và quán cà phê ven kênh Navigli, Milan trong nắng chiều ấm với sắc đất nung, hồng phai và xanh ô-liu.",
      provenance:
        "Tác phẩm tiêu biểu mùa Thu 2025 tại Milan, căng trên khung gỗ thông Ý.",
      rights:
        "Kèm Chứng nhận Bản gốc (COA). Chủ sở hữu được quyền trưng bày cá nhân; mọi quyền in ấn thương mại thuộc Atelier Minh Khuê.",
    },
    en: {
      categoryLabel: "Oil on Linen · 2025",
      status: "Original Available",
      title: "Late Afternoon at Navigli Café",
      meta: "Oil on large-format canvas · 180 × 115 cm",
      note: "A lively Milanese street corner and café terrace bathed in terracotta, faded rose plaster, cream, and olive green.",
      provenance:
        "Autumn 2025 Milan showcase work, stretched on Italian pine stretcher bars.",
      rights:
        "Includes Certificate of Authenticity. Collector holds private display rights; commercial reproduction rights remain with Atelier Minh Khuê.",
    },
  },
  {
    id: "w-04",
    code: "AMK-24-04",
    category: "oil",
    image: "/images/mu-cang-chai-golden-terraces@2x.webp",
    vi: {
      categoryLabel: "Sơn dầu · 2024",
      status: "Tác phẩm gốc có sẵn",
      title: "Mùa Vàng Mù Cang Chải",
      meta: "Sơn dầu và bay vẽ trên toan · 100 × 135 cm",
      note: "Những thửa ruộng bậc thang vùng cao rực rỡ dưới nắng chiều hổ phách, vàng đất và xanh ngọc với kỹ thuật đắp bay dày.",
      provenance:
        "Hoàn thiện sau chuyến điền dã Tây Bắc 2024. Lưu giữ tại Atelier Hoàng Thành, Hà Nội.",
      rights:
        "Kèm Chứng nhận Bản gốc (COA). Mọi thỏa thuận mượn tranh triển lãm hoặc bản quyền xuất bản thực hiện qua Cô Hoàng Thanh.",
    },
    en: {
      categoryLabel: "Oil on Linen · 2024",
      status: "Original Available",
      title: "Golden Terraces of Mù Cang Chải",
      meta: "Palette-knife oil on canvas · 100 × 135 cm",
      note: "Sun-drenched highland rice terraces painted in thick impasto amber, ochre, burnt orange, and deep emerald.",
      provenance:
        "Completed after the 2024 Northwest field study. Housed at Atelier Hoàng Thành, Hanoi.",
      rights:
        "Includes Certificate of Authenticity. Exhibition loan and publication licensing are coordinated through Ms. Hoàng Thanh.",
    },
  },
  {
    id: "w-05",
    code: "AMK-24-05",
    category: "oil",
    image: "/images/afternoon-window-portrait@2x.webp",
    vi: {
      categoryLabel: "Sơn dầu · 2024",
      status: "Đã có nhà sưu tập",
      title: "Bên Cửa Sổ Chiều",
      meta: "Sơn dầu trên vải lanh · 80 × 105 cm",
      note: "Khoảnh khắc tĩnh lặng của người phụ nữ ngồi bên khung cửa gỗ, với sắc da ấm áp nổi bật trên nền vải thô.",
      provenance:
        "Thuộc bộ sưu tập tư nhân tại Zürich, Thụy Sĩ (chuyển giao năm 2024).",
      rights:
        "Tác phẩm đã có chủ sở hữu. Quyền mượn trưng bày hồi cố và bản quyền hình ảnh lưu trữ thuộc Atelier Minh Khuê.",
    },
    en: {
      categoryLabel: "Oil on Linen · 2024",
      status: "Private Collection",
      title: "Seated by the Window",
      meta: "Oil on raw linen · 80 × 105 cm",
      note: "An intimate three-quarter back study of a seated woman in quiet afternoon light, balancing restrained linen neutrals with warm skin tones.",
      provenance: "Private collection, Zürich, Switzerland (acquired 2024).",
      rights:
        "Acquired work. Retrospective exhibition loan requests and archival image rights are managed by Atelier Minh Khuê.",
    },
  },
  {
    id: "w-06",
    code: "AMK-25-06",
    category: "oil",
    image: "/images/hanoi-street-flower-vendor@2x.webp",
    vi: {
      categoryLabel: "Sơn dầu · 2025",
      status: "Tác phẩm gốc có sẵn",
      title: "Gánh Hàng Hoa Hà Nội",
      meta: "Sơn dầu trên toan · 70 × 95 cm",
      note: "Dáng người gánh hoa trên phố sớm Hà Nội với sắc xanh ngọc, đỏ thắm và nắng vàng ấm áp.",
      provenance:
        "Sáng tác tại Hà Nội đầu năm 2025. Kèm khung gỗ sồi tự nhiên chế tác thủ công.",
      rights:
        "Kèm Chứng nhận Bản gốc (COA). Bản quyền hình ảnh và ấn phẩm thuộc Atelier Minh Khuê.",
    },
    en: {
      categoryLabel: "Oil on Linen · 2025",
      status: "Original Available",
      title: "Hanoi Flower Vendor",
      meta: "Oil on canvas · 70 × 95 cm",
      note: "Morning light catching bamboo flower baskets along a quiet Hanoi street in jade green, muted crimson, and ochre.",
      provenance:
        "Painted in Hanoi in early 2025. Framed in hand-finished natural oak.",
      rights:
        "Includes Certificate of Authenticity. Image copyright and editorial licensing remain with Atelier Minh Khuê.",
    },
  },
  {
    id: "w-07",
    code: "AMK-23-07",
    category: "study",
    image: "/images/vietnam-coastal-horizon-sketch@2x.webp",
    vi: {
      categoryLabel: "Ký họa · 2023",
      status: "Tác phẩm gốc có sẵn",
      title: "Nghiên Cứu Đường Chân Trời",
      meta: "Than chì và màu nước trên giấy cotton · 42 × 58 cm",
      note: "Bản phác thảo trực họa nghiên cứu sự chuyển sắc của bầu trời và đường chân trời trước bình minh.",
      provenance:
        "Giấy cotton không axit 300gsm, có chữ ký chì và dấu nổi của họa sĩ ở góc phải.",
      rights:
        "Tác phẩm trên giấy độc bản kèm Chứng nhận Bản gốc. Quyền sao chép và xuất bản thuộc về Atelier Minh Khuê.",
    },
    en: {
      categoryLabel: "Study · 2023",
      status: "Original Available",
      title: "Horizon Light Study",
      meta: "Graphite & wash on cotton rag · 42 × 58 cm",
      note: "An observational plein-air study examining tonal shifts along the pre-dawn horizon.",
      provenance:
        "300gsm acid-free cotton rag, pencil-signed with artist blind stamp lower right.",
      rights:
        "Unique work on paper with Certificate of Authenticity. Reproduction rights remain with Atelier Minh Khuê.",
    },
  },
  {
    id: "w-08",
    code: "AMK-24-08",
    category: "study",
    image: "/images/brera-colonnade-ink-sketch@2x.webp",
    vi: {
      categoryLabel: "Ký họa · 2024",
      status: "Tác phẩm gốc có sẵn",
      title: "Bóng Đổ Khu Brera",
      meta: "Bút sắt và mực nâu trên giấy Fabriano · 38 × 50 cm",
      note: "Nghiên cứu tỷ lệ vòm đá và bóng nắng buổi trưa trên mặt tiền cổ kính tại Milan.",
      provenance:
        "Sáng tác trực tiếp trên giấy Fabriano Rosaspina, đóng khung kính bảo tàng chống tia UV.",
      rights:
        "Độc bản kèm Chứng nhận Bản gốc. Mọi yêu cầu sử dụng hình ảnh báo chí liên hệ đại diện ủy quyền.",
    },
    en: {
      categoryLabel: "Study · 2024",
      status: "Original Available",
      title: "Brera Architectural Shadow",
      meta: "Ink & sepia wash on Fabriano paper · 38 × 50 cm",
      note: "A tonal study of arched stone facades and noon shadows in Milan’s Brera district.",
      provenance:
        "Executed on Fabriano Rosaspina paper, housed in UV-filtering museum glass.",
      rights:
        "Unique original with Certificate of Authenticity. Editorial and press licensing coordinated via authorized representative.",
    },
  },
  {
    id: "w-09",
    code: "AMK-23-09",
    category: "study",
    image: "/images/red-river-morning-mist-oil@2x.webp",
    vi: {
      categoryLabel: "Ký họa · 2023",
      status: "Đã có nhà sưu tập",
      title: "Sương Sớm Sông Hồng",
      meta: "Sơn dầu mỏng trên giấy lanh · 45 × 60 cm",
      note: "Lớp sương bảng lảng trên mặt nước sông Hồng lúc tinh mơ, thể hiện bằng bút pháp tối giản.",
      provenance: "Thuộc bộ sưu tập tư nhân tại Hà Nội (2023).",
      rights:
        "Tác phẩm đã chuyển nhượng. Quyền lưu trữ tư liệu và tái bản sách chuyên khảo thuộc Atelier Minh Khuê.",
    },
    en: {
      categoryLabel: "Study · 2023",
      status: "Private Collection",
      title: "Morning Mist on the Red River",
      meta: "Thinned oil on linen paper · 45 × 60 cm",
      note: "Soft dawn mist drifting across the Red River rendered in restrained, translucent brushwork.",
      provenance: "Private collection, Hanoi (acquired 2023).",
      rights:
        "Acquired work. Archival documentation and monograph reproduction rights remain with Atelier Minh Khuê.",
    },
  },
  {
    id: "w-10",
    code: "AMK-ED-10",
    category: "edition",
    image: "/images/stoneware-raw-linen-still-life@2x.webp",
    vi: {
      categoryLabel: "Ấn bản · 2024",
      status: "Ấn bản giới hạn (12/25)",
      title: "Tĩnh Vật Gốm & Vải Thô",
      meta: "In nghệ thuật Giclée trên giấy Hahnemühle · 60 × 75 cm",
      note: "Ấn bản giới hạn 25 bản từ nguyên tác sơn dầu cùng tên, giữ trọn sắc độ ấm và độ sần bề mặt vải lanh.",
      provenance:
        "Đánh số thứ tự và ký tay trực tiếp bởi họa sĩ Trần Minh Khuê. Kèm dấu xác nhận ấn bản.",
      rights:
        "Kèm Chứng nhận Ấn bản Giới hạn. Không được phép tái bản hoặc sao chép dưới mọi hình thức.",
    },
    en: {
      categoryLabel: "Edition · 2024",
      status: "Limited Edition (12/25)",
      title: "Stoneware & Raw Linen Still Life",
      meta: "Archival Giclée on Hahnemühle rag · 60 × 75 cm",
      note: "A strictly limited edition of 25 archival prints from the original oil canvas, preserving warm tonal depth.",
      provenance:
        "Hand-numbered and signed by Trần Minh Khuê with studio edition seal.",
      rights:
        "Includes Limited Edition Certificate. Further reproduction or commercial duplication is strictly prohibited.",
    },
  },
  {
    id: "w-11",
    code: "AMK-ED-11",
    category: "edition",
    image: "/images/lombardy-cypress-sunset@2x.webp",
    vi: {
      categoryLabel: "Ấn bản · 2024",
      status: "Ấn bản giới hạn (08/20)",
      title: "Hoàng Hôn Vùng Lombardy",
      meta: "Ấn bản lưu trữ có chữ ký tay · 70 × 52 cm",
      note: "Ấn bản giới hạn 20 bản ghi lại khung cảnh cánh đồng vùng Lombardy lúc hoàng hôn với hàng bách sẫm.",
      provenance:
        "In pigment archival trên giấy cotton Đức, đóng khung gỗ óc chó hoặc giao ống bảo quản.",
      rights:
        "Kèm Chứng nhận Ấn bản Giới hạn. Mọi quyền xuất bản và cấp phép thuộc Atelier Minh Khuê.",
    },
    en: {
      categoryLabel: "Edition · 2024",
      status: "Limited Edition (08/20)",
      title: "Lombardy Cypress & Poppies",
      meta: "Hand-signed archival edition · 70 × 52 cm",
      note: "An edition of 20 museum-grade pigment prints capturing Lombardy countryside at golden hour.",
      provenance:
        "Printed on German cotton rag; available framed in walnut or unframed in archival tube.",
      rights:
        "Includes Limited Edition Certificate. Publishing and licensing rights belong to Atelier Minh Khuê.",
    },
  },
  {
    id: "w-12",
    code: "AMK-AR-12",
    category: "edition",
    image: "/images/lombardy-terracotta-rooftops-oil@2x.webp",
    vi: {
      categoryLabel: "Lưu trữ · 2022",
      status: "Lưu trữ phòng tranh",
      title: "Mái Ngói Hoàng Hôn Lombardy",
      meta: "Ấn bản sưu tập bảo tàng · 50 × 65 cm",
      note: "Bức phong cảnh sơn dầu ghi lại những mái ngói đất nung và hàng bách vùng Lombardy trong ánh hoàng hôn ấm áp.",
      provenance:
        "Lưu trữ tại kho tư liệu Atelier Minh Khuê, phục vụ trưng bày chuyên đề.",
      rights:
        "Chỉ phục vụ nghiên cứu và mượn trưng bày triển lãm theo thỏa thuận với người đại diện ủy quyền.",
    },
    en: {
      categoryLabel: "Archive · 2022",
      status: "Gallery Archive",
      title: "Lombardy Terracotta Rooftops",
      meta: "Museum archival print · 50 × 65 cm",
      note: "An impressionist landscape capturing Lombardy’s terracotta rooftops and cypress silhouettes at golden dusk.",
      provenance:
        "Held in the Atelier Minh Khuê permanent archive for curatorial reference.",
      rights:
        "Reserved for curatorial research and exhibition loans through the authorized representative.",
    },
  },
  {
    id: "w-13",
    code: "AMK-21-13",
    category: "oil",
    image: "/images/mekong-dawn-river-market@2x.webp",
    vi: {
      categoryLabel: "Sơn dầu · 2021",
      status: "Đã có nhà sưu tập",
      title: "Chợ Nổi Sáng Sớm",
      meta: "Sơn dầu trên vải lanh · 140 × 180 cm",
      award: "Giải Xuất sắc Triển lãm Mùa Thu Hà Nội 2021",
      note: "Bức tranh khổ lớn ghi lại nhịp sống sông nước miền Tây trong làn sương sớm, hòa quyện sắc vàng nắng và nâu trầm.",
      provenance:
        "Sáng tác năm 2021, từng trưng bày tại Triển lãm Mùa Thu Hà Nội. Hiện thuộc bộ sưu tập tư nhân tại TP. Hồ Chí Minh.",
      rights:
        "Tác phẩm đã có nhà sưu tập. Quyền mượn trưng bày bảo tàng và bản quyền hình ảnh lưu trữ thuộc Atelier Minh Khuê.",
    },
    en: {
      categoryLabel: "Oil on Linen · 2021",
      status: "Private Collection",
      title: "Dawn River Market",
      meta: "Oil on linen · 140 × 180 cm",
      award: "Excellence Prize · Hanoi Autumn Salon 2021",
      note: "A large-scale canvas capturing morning river life in the Mekong Delta through warm golden mist and earthy umber tones.",
      provenance:
        "Painted in 2021; exhibited at the Hanoi Autumn Salon. Private collection, Ho Chi Minh City.",
      rights:
        "Acquired work. Museum loan requests and archival image rights are managed by Atelier Minh Khuê.",
    },
  },
  {
    id: "w-14",
    code: "AMK-19-14",
    category: "oil",
    image: "/images/milan-navigli-evening-canal@2x.webp",
    vi: {
      categoryLabel: "Sơn dầu · 2019",
      status: "Đã có nhà sưu tập",
      title: "Hoàng Hôn Kênh Navigli",
      meta: "Sơn dầu trên vải lanh · 130 × 165 cm",
      award: "Giải Nhì Salon de Mai Paris 2019",
      note: "Ánh chiều tà phản chiếu trên mặt nước kênh Navigli cổ kính, đánh dấu bước chuyển mình trong bút pháp ánh sáng của họa sĩ tại châu Âu.",
      provenance:
        "Sáng tác tại Milan năm 2019, trưng bày và đoạt giải tại Paris cùng năm. Thuộc bộ sưu tập tư nhân tại Lyon, Pháp.",
      rights:
        "Tác phẩm đã chuyển nhượng. Mọi quyền sao chép ấn phẩm chuyên khảo thuộc Atelier Minh Khuê.",
    },
    en: {
      categoryLabel: "Oil on Linen · 2019",
      status: "Private Collection",
      title: "Milan Evening Along Navigli",
      meta: "Oil on linen · 130 × 165 cm",
      award: "2nd Prize · Salon de Mai Paris 2019",
      note: "Late evening light shimmering across Milan’s historic Navigli canal, marking a turning point in the artist’s European luminosity.",
      provenance:
        "Painted in Milan in 2019; awarded in Paris. Private collection, Lyon, France.",
      rights:
        "Acquired work. Monograph reproduction and archival rights belong to Atelier Minh Khuê.",
    },
  },
  {
    id: "w-15",
    code: "AMK-20-15",
    category: "oil",
    image: "/images/central-coast-early-fishermen@2x.webp",
    vi: {
      categoryLabel: "Sơn dầu · 2020",
      status: "Tác phẩm gốc có sẵn",
      title: "Thuyền Đánh Cá Sớm",
      meta: "Sơn dầu trên toan · 90 × 120 cm",
      note: "Những con thuyền trở về lúc bình minh vùng duyên hải miền Trung với bảng màu xanh lam dịu và đất đỏ.",
      provenance:
        "Hoàn thiện năm 2020 tại Atelier Hà Nội, mặt sau có chữ ký và dấu triện xưởng vẽ.",
      rights:
        "Kèm Chứng nhận Bản gốc (COA). Bản quyền hình ảnh và quyền cấp phép thuộc Atelier Minh Khuê.",
    },
    en: {
      categoryLabel: "Oil on Linen · 2020",
      status: "Original Available",
      title: "Early Morning Fishermen",
      meta: "Oil on canvas · 90 × 120 cm",
      note: "Fishing boats returning at dawn along the central Vietnamese coast in muted cobalt and warm terracotta.",
      provenance:
        "Completed in 2020 at the Hanoi Atelier; signed and stamped verso.",
      rights:
        "Includes Certificate of Authenticity. Image copyright and licensing remain with Atelier Minh Khuê.",
    },
  },
  {
    id: "w-16",
    code: "AMK-20-16",
    category: "study",
    image: "/images/hanoi-banyan-lake-graphite-sketch@2x.webp",
    vi: {
      categoryLabel: "Ký họa · 2020",
      status: "Tác phẩm gốc có sẵn",
      title: "Ký Họa Hồ Gươm & Cây Đa",
      meta: "Than chì và chì sáp trên giấy Arches · 35 × 48 cm",
      award: "Giải Nghệ thuật Trẻ Milan 2020",
      note: "Bản ký họa trực họa tán cây đa cổ thụ và mái đình ven hồ Hà Nội trên nền giấy cotton thô, được vinh danh tại Milan năm 2020.",
      provenance:
        "Giấy Arches 300gsm, đóng khung gỗ tần bì tối giản kèm kính bảo tàng.",
      rights:
        "Độc bản kèm Chứng nhận Bản gốc (COA). Bản quyền hình ảnh thuộc Atelier Minh Khuê.",
    },
    en: {
      categoryLabel: "Study · 2020",
      status: "Original Available",
      title: "Hanoi Banyan & Lake Study",
      meta: "Graphite & charcoal on Arches paper · 35 × 48 cm",
      award: "Milan Young Talent Award 2020",
      note: "A plein-air graphite and charcoal sketch of ancient banyan trees and lakeside temple roofs in Hanoi, honored in Milan in 2020.",
      provenance:
        "Arches 300gsm paper, framed in minimalist ash with museum glass.",
      rights:
        "Unique original with Certificate of Authenticity. Image rights remain with Atelier Minh Khuê.",
    },
  },
  {
    id: "w-17",
    code: "AMK-19-17",
    category: "study",
    image: "/images/lombardy-ochre-hills-oil@2x.webp",
    vi: {
      categoryLabel: "Ký họa · 2019",
      status: "Tác phẩm gốc có sẵn",
      title: "Khúc Tĩnh Hoàng Thổ",
      meta: "Bột khoáng và keo da trên giấy lanh · 40 × 52 cm",
      note: "Thử nghiệm chất liệu màu khoáng tự nhiên nghiền tay, tạo bề mặt mịn lì như tường vôi cổ.",
      provenance:
        "Sáng tác năm 2019 trong thời gian lưu trú tại vùng Lombardy.",
      rights:
        "Độc bản kèm Chứng nhận Bản gốc. Quyền sao chép và xuất bản thuộc Atelier Minh Khuê.",
    },
    en: {
      categoryLabel: "Study · 2019",
      status: "Original Available",
      title: "Ochre Silence Study",
      meta: "Mineral pigment & tempera on linen · 40 × 52 cm",
      note: "An experiment in hand-ground natural mineral pigments yielding a matte, fresco-like surface.",
      provenance: "Created in 2019 during the Lombardy residency.",
      rights:
        "Unique original with Certificate of Authenticity. Reproduction rights belong to Atelier Minh Khuê.",
    },
  },
  {
    id: "w-18",
    code: "AMK-18-18",
    category: "study",
    image: "/images/ninh-binh-limestone-do-paper-sketch@2x.webp",
    vi: {
      categoryLabel: "Ký họa · 2018",
      status: "Lưu trữ phòng tranh",
      title: "Ký Họa Núi Đá Ninh Bình",
      meta: "Mực nho và màu nâu trên giấy dó · 32 × 44 cm",
      note: "Bản ký họa phong cảnh núi đá vôi Ninh Bình năm 2018, kết hợp giấy dó truyền thống Việt Nam với mực nho và màu nâu sepia.",
      provenance:
        "Lưu trữ tại Atelier Hoàng Thành, Hà Nội phục vụ trưng bày chuyên đề.",
      rights:
        "Tác phẩm lưu trữ; liên hệ đại diện ủy quyền cho nhu cầu nghiên cứu hoặc mượn triển lãm.",
    },
    en: {
      categoryLabel: "Study · 2018",
      status: "Gallery Archive",
      title: "Ninh Bình Limestone Study",
      meta: "Sumi ink & sepia wash on Dó paper · 32 × 44 cm",
      note: "An early 2018 landscape sketch of Ninh Bình limestone karsts uniting traditional Vietnamese Dó paper with sumi ink and sepia wash.",
      provenance:
        "Held in the Atelier Hoàng Thành archive, Hanoi, for curatorial exhibitions.",
      rights:
        "Archival work; contact the authorized representative for research or exhibition loans.",
    },
  },
  {
    id: "w-19",
    code: "AMK-ED-19",
    category: "edition",
    image: "/images/milan-navigli-indigo-nocturne-oil@2x.webp",
    vi: {
      categoryLabel: "Ấn bản · 2018",
      status: "Ấn bản giới hạn (04/15)",
      title: "Dạ Khúc Xanh Chàm",
      meta: "In khắc đá thạch bản trên giấy Somerset · 55 × 70 cm",
      award: "Giải Lưu trú Bảo tàng Brera 2018",
      note: "Ấn bản thạch bản thủ công thực hiện tại xưởng in Milan, ghi dấu ấn sắc chàm sâu thẳm.",
      provenance:
        "Đánh số và ký tay trực tiếp bởi họa sĩ Trần Minh Khuê (15 bản toàn cầu).",
      rights:
        "Kèm Chứng nhận Ấn bản Giới hạn. Nghiêm cấm sao chép hoặc tái bản dưới mọi hình thức.",
    },
    en: {
      categoryLabel: "Edition · 2018",
      status: "Limited Edition (04/15)",
      title: "Indigo Nocturne Edition",
      meta: "Lithograph on Somerset rag · 55 × 70 cm",
      award: "Brera Residency Distinction 2018",
      note: "A hand-pulled stone lithograph produced in Milan, notable for its deep indigo tonal range.",
      provenance:
        "Hand-numbered and signed by Trần Minh Khuê (edition of 15 worldwide).",
      rights:
        "Includes Limited Edition Certificate. Any reproduction or commercial duplication is prohibited.",
    },
  },
  {
    id: "w-20",
    code: "AMK-ED-20",
    category: "edition",
    image: "/images/vietnamese-woman-ivory-ao-dai-portrait@2x.webp",
    vi: {
      categoryLabel: "Ấn bản · 2020",
      status: "Ấn bản giới hạn (09/20)",
      title: "Chân Dung Áo Dài Ngà",
      meta: "In pigment lưu trữ từ nguyên tác chân dung · 50 × 65 cm",
      note: "Ấn bản lưu trữ từ bức chân dung sơn dầu trên vải lanh thô, khắc họa nét dịu dàng của tà áo dài lụa ngà bên ánh sáng cửa sổ sớm.",
      provenance:
        "In trên giấy cotton không axit, có dấu triện nổi của Atelier Minh Khuê.",
      rights:
        "Kèm Chứng nhận Ấn bản Giới hạn. Bản quyền hình ảnh thuộc Atelier Minh Khuê.",
    },
    en: {
      categoryLabel: "Edition · 2020",
      status: "Limited Edition (09/20)",
      title: "Portrait in Ivory Silk",
      meta: "Archival pigment edition from oil portrait · 50 × 65 cm",
      note: "An archival edition from the figurative oil portrait on raw linen, capturing a Vietnamese woman in ivory silk áo dài by morning window light.",
      provenance:
        "Printed on acid-free cotton rag with Atelier Minh Khuê blind stamp.",
      rights:
        "Includes Limited Edition Certificate. Image rights belong to Atelier Minh Khuê.",
    },
  },
  {
    id: "w-21",
    code: "AMK-AR-21",
    category: "edition",
    image: "/images/exhibition-archive-2018-photo-01@2x.webp",
    vi: {
      categoryLabel: "Lưu trữ · 2021",
      status: "Lưu trữ phòng tranh",
      title: "Ký Ức Phố Cổ Hà Nội",
      meta: "Bộ ấn bản chuyên khảo · 48 × 62 cm",
      award: "Giải Ấn phẩm Mỹ thuật Đông Dương 2021",
      note: "Ấn bản lưu trữ đặc biệt nằm trong bộ chuyên khảo đầu tiên về chuỗi tranh phố cổ Hà Nội.",
      provenance:
        "Lưu giữ tại thư viện tư liệu Atelier Minh Khuê và một số bảo tàng đối tác.",
      rights:
        "Phục vụ trưng bày và lưu trữ văn hóa; liên hệ đại diện ủy quyền để cấp phép sử dụng.",
    },
    en: {
      categoryLabel: "Archive · 2021",
      status: "Gallery Archive",
      title: "Hanoi Old Quarter Folio",
      meta: "Monograph archival folio · 48 × 62 cm",
      award: "Indochina Fine Arts Folio Prize 2021",
      note: "A special archival plate from the artist’s inaugural monograph on Hanoi’s Old Quarter.",
      provenance:
        "Held in the Atelier Minh Khuê archive and partner museum libraries.",
      rights:
        "Reserved for cultural archiving and exhibitions; contact authorized representative for licensing.",
    },
  },
];

export const EXHIBITION_CAROUSEL_SLIDES: ExhibitionCarouselSlide[] = [
  {
    src: "/images/exhibition-main-gallery-hall@2x.webp",
    altVi: "Không gian phòng trưng bày chính tại Milan",
    altEn: "Main exhibition hall in Milan",
  },
  {
    src: "/images/exhibition-curatorial-wall-view@2x.webp",
    altVi: "Khách thưởng lãm trong sảnh triển lãm ban ngày",
    altEn: "Curatorial wall view in natural daylight",
  },
  {
    src: "/images/exhibition-opening-night-reception@2x.webp",
    altVi: "Đêm khai mạc triển lãm riêng tư",
    altEn: "Private opening night reception",
  },
  {
    src: "/images/exhibition-milan-silent-light-installation@2x.webp",
    altVi: "Góc tường trưng bày hai tác phẩm khổ lớn",
    altEn: "Large-format painting installation in Milan",
  },
  {
    src: "/images/exhibition-milan-solferino-salon@2x.webp",
    altVi: "Phòng trưng bày thứ hai tại Galleria di Brera, Milan",
    altEn: "Second viewing room at Galleria di Brera, Milan",
  },
];

export const UPCOMING_EVENTS: UpcomingEventItem[] = [
  {
    id: "event-1",
    category: "salon",
    image: "/images/event-artist-talk-dialogue@2x.webp",
    date: "08.11.2026",
    rsvpSubject: "Khoáng Thô Trên Vải Lanh — Milan (08.11.2026)",
    vi: {
      alt: "Salon trò chuyện chuyên đề tại Milan",
      label: "Trò chuyện chuyên đề",
      title: "Khoáng Thô Trên Vải Lanh",
      details: "18:00 · Galleria di Brera Privata, Milan · Giới hạn 25 khách mời.",
      cta: "Đăng ký tham dự",
    },
    en: {
      alt: "Artist dialogue salon in Milan",
      label: "Artist Talk",
      title: "Pigments on Raw Linen",
      details: "18:00 · Galleria di Brera Privata, Milan · Limited to 25 guests.",
      cta: "Reserve Seat",
    },
  },
  {
    id: "event-2",
    category: "salon",
    image: "/images/event-monograph-book-launch@2x.webp",
    date: "29.11.2026",
    rsvpSubject: "Đêm Thưởng Lãm Riêng Tư — Milan (29.11.2026)",
    vi: {
      alt: "Đêm thưởng lãm riêng tư và ký tặng ấn phẩm",
      label: "Salon riêng tư",
      title: "Đêm Thưởng Lãm Riêng Tư",
      details: "19:30 · Via Solferino 18, Milan · Ký tặng ấn phẩm lưu niệm.",
      cta: "Nhận thư mời",
    },
    en: {
      alt: "Private collector evening and monograph signing",
      label: "Private Salon",
      title: "Private Collector Evening",
      details:
        "19:30 · Via Solferino 18, Milan · Signed edition monograph launch.",
      cta: "Request Invitation",
    },
  },
  {
    id: "event-3",
    category: "exhibition",
    image: "/images/exhibition-hanoi-dawn-preview@2x.webp",
    date: "12.01.2027",
    rsvpSubject: "Nhịp Thở Đồng Bằng — Hà Nội (12.01 – 28.02.2027)",
    vi: {
      alt: "Chuẩn bị triển lãm Nhịp Thở Đồng Bằng tại Hà Nội",
      label: "Sắp khai mạc · Hà Nội",
      title: "Nhịp Thở Đồng Bằng",
      details: "12.01 – 28.02.2027 · Galerie Hoàng Thành, Hà Nội.",
      cta: "Đăng ký xem trước",
    },
    en: {
      alt: "Preview installation of Breath of the Delta in Hanoi",
      label: "Upcoming · Hanoi",
      title: "Breath of the Delta",
      details: "12.01 – 28.02.2027 · Galerie Hoàng Thành, Hanoi.",
      cta: "Preview Access",
    },
  },
];

export const PAST_EXHIBITIONS: PastExhibitionArchive[] = [
  {
    id: "archive-2025",
    year: "2025",
    venue: "Fondazione Brera, Milan",
    meta: "2025 · Fondazione Brera, Milan",
    images: [
      "/images/exhibition-archive-2025-photo-01@2x.webp",
      "/images/exhibition-archive-2025-photo-02@2x.webp",
      "/images/exhibition-archive-2025-photo-03@2x.webp",
      "/images/exhibition-archive-2025-photo-04@2x.webp",
      "/images/exhibition-archive-2025-photo-05@2x.webp",
      "/images/exhibition-archive-2025-photo-06@2x.webp",
    ],
    vi: {
      title: "Sắc Độ Im Lặng",
      type: "Cá nhân",
      desc: "Tư liệu không gian trưng bày và đêm khai mạc triển lãm cá nhân tại Milan.",
    },
    en: {
      title: "Tones of Silence",
      type: "Solo",
      desc: "Installation views and opening evening scenes from the solo presentation in Milan.",
    },
  },
  {
    id: "archive-2023",
    year: "2023",
    venue: "Manzi Art Space, Hà Nội",
    meta: "2023 · Manzi Art Space, Hà Nội",
    images: [
      "/images/exhibition-archive-2023-photo-01@2x.webp",
      "/images/exhibition-archive-2023-photo-02@2x.webp",
      "/images/exhibition-archive-2023-photo-03@2x.webp",
      "/images/exhibition-archive-2023-photo-04@2x.webp",
      "/images/exhibition-archive-2023-photo-05@2x.webp",
      "/images/exhibition-archive-2023-photo-06@2x.webp",
    ],
    vi: {
      title: "Mùa Vàng Trên Toan",
      type: "Cá nhân",
      desc: "Hình ảnh phòng tranh, góc trưng bày tác phẩm và buổi trò chuyện cùng công chúng tại Hà Nội.",
    },
    en: {
      title: "Golden Season on Canvas",
      type: "Solo",
      desc: "Exhibition rooms, curatorial wall views, and artist talk moments in Hanoi.",
    },
  },
  {
    id: "archive-2020",
    year: "2020",
    venue: "Galerie Saint-Germain, Paris",
    meta: "2020 · Galerie Saint-Germain, Paris",
    images: [
      "/images/exhibition-archive-2020-photo-01@2x.webp",
      "/images/exhibition-archive-2020-photo-02@2x.webp",
      "/images/exhibition-archive-2020-photo-03@2x.webp",
      "/images/exhibition-archive-2020-photo-04@2x.webp",
      "/images/exhibition-archive-2020-photo-05@2x.webp",
      "/images/exhibition-archive-2020-photo-06@2x.webp",
    ],
    vi: {
      title: "Dialogue Across Light",
      type: "Nhóm",
      desc: "Khung cảnh phòng trưng bày tại Saint-Germain và các buổi gặp gỡ nhà sưu tập.",
    },
    en: {
      title: "Dialogue Across Light",
      type: "Group",
      desc: "Gallery rooms in Saint-Germain and private collector walkthroughs.",
    },
  },
  {
    id: "archive-2018",
    year: "2018",
    venue: "VCCA, Hà Nội",
    meta: "2018 · VCCA, Hà Nội",
    images: [
      "/images/exhibition-archive-2018-photo-01@2x.webp",
      "/images/exhibition-archive-2018-photo-02@2x.webp",
      "/images/exhibition-archive-2018-photo-03@2x.webp",
      "/images/exhibition-archive-2018-photo-04@2x.webp",
      "/images/exhibition-archive-2018-photo-05@2x.webp",
      "/images/exhibition-archive-2018-photo-06@2x.webp",
    ],
    vi: {
      title: "Đất & Nước",
      type: "Nhóm",
      desc: "Ghi hình không gian triển lãm nhóm và các tác phẩm sắp đặt ánh sáng tại Hà Nội.",
    },
    en: {
      title: "Earth & Water",
      type: "Group",
      desc: "Group exhibition installation photography and gallery lighting views in Hanoi.",
    },
  },
];
