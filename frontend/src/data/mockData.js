/**
 * DỮ LIỆU MOCK CÓ THỂ CHỈNH SỬA DỄ DÀNG
 * Bạn có thể sửa trực tiếp file này HOẶC bấm nút "Chỉnh sửa UI" trên thanh điều hướng
 * để chỉnh tiêu đề, mô tả, giá, tồn kho ngay trên trình duyệt.
 */

export const CATEGORIES = [
  { id: 'all', slug: 'all', name: 'Tất cả', en: 'ALL' },
  { id: 'bikes', slug: 'bikes', name: 'Xe đạp', en: 'BIKES' },
  { id: 'equipment', slug: 'equipment', name: 'Phụ kiện', en: 'EQUIPMENT' },
  { id: 'parts', slug: 'parts', name: 'Phụ tùng', en: 'PARTS' },
]

export const BRANDS = [
  { id: 'homesheel', name: 'HOMESHEEL', tagline: 'Trail Performance' },
  { id: 'fascino', name: 'FASCINO', tagline: 'All-Terrain Series' },
  { id: 'giant', name: 'GIANT', tagline: 'Ride Unleashed' },
  { id: 'shimano', name: 'SHIMANO', tagline: 'Precision Drive' },
  { id: 'rockbros', name: 'ROCKBROS', tagline: 'Touring Craft' },
  { id: 'gforce', name: 'G-FORCE', tagline: 'Urban Mobility' },
]

export const DEFAULT_SITE_CONFIG = {
  brandName: 'Velozone',
  brandTagline: 'VELOZONE CYCLING ATELIER',
  accentColor: '#A08264',
  sinceYear: '2016',
  hashtag: '#velozone',
  heroSlides: [
    {
      id: 'slide-1',
      title: 'Homesheel',
      subtitle: 'TRAILBLAZER B1',
      description:
        'Khung hợp kim nhôm siêu nhẹ phối màu thể thao ấn tượng, phuộc giảm xóc êm ái cùng phanh đĩa cơ chính xác cho mọi cung đường.',
      ctaText: 'KHÁM PHÁ MẪU XE',
      secondaryText: 'Xem toàn bộ danh mục',
      image: '/clean/homesheel-b1.png',
      productSlug: 'homesheel-b1-trailblazer',
      badge: '01 / 03',
    },
    {
      id: 'slide-2',
      title: 'Fascino 328',
      subtitle: 'ALL-TERRAIN PRO',
      description:
        'Thiết kế địa hình bền bỉ kèm baga sau, chắn bùn đồng bộ và bình nước hợp kim — sẵn sàng chinh phục cả phố thị lẫn đường trường.',
      ctaText: 'KHÁM PHÁ MẪU XE',
      secondaryText: 'Xem toàn bộ danh mục',
      image: '/clean/fascino-328-black.png',
      productSlug: 'fascino-328-matte-blue',
      badge: '02 / 03',
    },
    {
      id: 'slide-3',
      title: 'Fascino 328',
      subtitle: 'URBAN TOURING 26"',
      description:
        'Phiên bản xám xi măng phối vàng tinh tế, bộ truyền động 21 tốc độ mượt mà và tư thế lái công thái học cho hành trình dài.',
      ctaText: 'KHÁM PHÁ MẪU XE',
      secondaryText: 'Xem toàn bộ danh mục',
      image: '/clean/fascino-328-grey.png',
      productSlug: 'fascino-328-slate-touring',
      badge: '03 / 03',
    },
  ],
  featuredTitle: 'Bộ sưu tập nổi bật',
  featuredWatermark: 'Our best stuff',
  featuredCta: 'XEM TOÀN BỘ DANH MỤC',
  featuredCards: {
    tall: {
      eyebrow: 'Mới 2026',
      title: 'Bộ sưu tập Homesheel',
      cta: 'Xem thêm',
      image: '/clean/homesheel-b1.png',
      link: '/products/homesheel-b1-trailblazer',
    },
    topMid: {
      eyebrow: '-25%',
      title: 'Bộ truyền động Shimano',
      cta: 'Xem thêm',
      image: '/clean/shimano-deore-groupset.png',
      link: '/products/shimano-deore-m5100-11s',
    },
    topRight: {
      eyebrow: '2026',
      title: 'Xe địa hình Fascino',
      cta: 'Xem thêm',
      image: '/clean/fascino-328-black.png',
      link: '/products/fascino-328-matte-blue',
    },
    bottomMid: {
      eyebrow: 'Mới về',
      title: 'Túi da & canvas Rockbros',
      cta: 'Xem thêm',
      image: '/clean/rockbros-h45-bag.png',
      link: '/products/rockbros-h45-heritage-bag',
    },
    bottomRight: {
      eyebrow: 'Công thái học',
      title: 'Yên thể thao Giant Ergo',
      cta: 'Xem thêm',
      image: '/clean/yen-giant-ergo.png',
      link: '/products/giant-ergo-contact-saddle',
    },
  },
  aboutTitle: 'Về chúng tôi',
  aboutWatermark: 'Since 2016',
  storyTitle: 'Câu chuyện của chúng tôi',
  storyText:
    'Velozone khai trương xưởng xe đạp đầu tiên từ năm 2016 với niềm tin rằng mỗi chuyến đi xứng đáng có một cỗ máy hoàn hảo.',
  storyCta: 'TÌM HIỂU THÊM',
  newsletterTitle: 'Đăng ký nhận bản tin',
  newsletterCta: 'ĐĂNG KÝ',
  communityTitle: 'Tham gia cộng đồng',
  momentsTitle: 'Chia sẻ khoảnh khắc cùng chúng tôi',
  momentsWatermark: '#velozone',
  moments: [
    {
      id: 'm1',
      handle: '@minh.cycling',
      image: '/editorial/moment-trail.jpg',
      caption: 'Chinh phục cung đường đèo ven biển cuối tuần cùng Homesheel Trailblazer.',
      likes: 247,
      comments: 19,
    },
    {
      id: 'm2',
      handle: '@linh.touring',
      image: '/clean/rockbros-h45-bag.png',
      caption: 'Túi Rockbros H45 vừa gọn vừa mang hơi hướng cổ điển cho chuyến dạo phố.',
      likes: 184,
      comments: 12,
      studioSurface: true,
    },
    {
      id: 'm3',
      handle: '@khoa.mtb',
      image: '/clean/fascino-328-black.png',
      caption: 'Nâng cấp nhẹ cùng bộ Shimano Deore 11s — chuyển số cực kỳ dứt khoát.',
      likes: 312,
      comments: 27,
      studioSurface: true,
    },
    {
      id: 'm4',
      handle: '@velozone.atelier',
      image: '/clean/homesheel-b1.png',
      caption: 'Phiên bản Homesheel B1 2026 đã sẵn sàng trải nghiệm trực tiếp tại showroom.',
      likes: 429,
      comments: 31,
      studioSurface: true,
    },
  ],
}

export const DEFAULT_PRODUCTS = [
  {
    id: 1,
    slug: 'homesheel-b1-trailblazer',
    name: 'Homesheel Trailblazer B1',
    subtitle: 'Xe đạp địa hình khung nhôm 26 inch',
    category: 'bikes',
    categoryName: 'Xe đạp địa hình',
    brand: { id: 'homesheel', name: 'HOMESHEEL' },
    badge: 'Mới 2026',
    rating: 4.9,
    reviewCount: 42,
    shortDescription:
      'Mẫu xe đạp địa hình nổi bật với sơn chuyển sắc xanh ngọc — vàng chanh, khung hợp kim nhôm nhẹ, phuộc nhún khóa hành trình và phanh đĩa trước sau.',
    description:
      'Homesheel Trailblazer B1 được thiết kế cân bằng giữa khả năng vượt địa hình linh hoạt và cảm giác lái êm ái hàng ngày. Khung hợp kim nhôm gia công mối hàn tinh gọn kết hợp bộ lốp gai 26x2.1 inch giúp bám đường vượt trội trên cả đường nhựa và đường mòn sỏi đá.',
    images: [
      { id: 101, image_url: '/clean/homesheel-b1.png', is_primary: true, alt: 'Homesheel Trailblazer B1 góc nghiêng' },
      { id: 102, image_url: '/clean/shimano-deore-groupset.png', is_primary: false, alt: 'Tùy chọn nâng cấp bộ truyền động' },
      { id: 103, image_url: '/clean/yen-giant-ergo.png', is_primary: false, alt: 'Tương thích yên công thái học' },
    ],
    variants: [
      { id: 1001, sku: 'HS-B1-M-TL', color: 'Xanh Ngọc / Vàng', colorHex: '#2FB5D8', size: 'M (1m60 - 1m75)', price: 7890000, sale_price: 6950000, stock: 12 },
      { id: 1002, sku: 'HS-B1-L-TL', color: 'Xanh Ngọc / Vàng', colorHex: '#2FB5D8', size: 'L (1m72 - 1m85)', price: 7990000, sale_price: 7090000, stock: 7 },
    ],
    specs: [
      { label: 'Khung xe', value: 'Hợp kim nhôm 6061 dây âm sườn' },
      { label: 'Phuộc trước', value: 'Giảm xóc lò xo hành trình 100mm' },
      { label: 'Hệ thống phanh', value: 'Phanh đĩa cơ trước & sau 160mm' },
      { label: 'Kích thước bánh', value: '26 inch · Vành nhôm 2 lớp' },
      { label: 'Trọng lượng', value: '13.4 kg' },
      { label: 'Bảo hành', value: 'Khung 5 năm · Phụ tùng 12 tháng' },
    ],
    reviews: [
      {
        id: 'r1',
        author: 'Nguyễn Minh Quân',
        rating: 5,
        date: '2026-11-28',
        comment: 'Xe ngoài đời sơn đẹp hơn ảnh nhiều, đạp nhẹ và phanh đĩa ăn rất êm. Đóng gói giao hàng cực kỳ cẩn thận.',
      },
      {
        id: 'r2',
        author: 'Trần Hoàng Anh',
        rating: 5,
        date: '2026-11-12',
        comment: 'Mình cao 1m70 đi size M rất vừa vặn. Tư vấn chọn size chuẩn, lắp sẵn 90% về chỉ vặn ghi-đông và bàn đạp.',
      },
    ],
  },
  {
    id: 2,
    slug: 'fascino-328-matte-blue',
    name: 'Fascino 328 All-Terrain Pro',
    subtitle: 'Xe đạp địa hình kèm baga & chắn bùn',
    category: 'bikes',
    categoryName: 'Xe đạp địa hình',
    brand: { id: 'fascino', name: 'FASCINO' },
    badge: 'Bán chạy',
    rating: 4.8,
    reviewCount: 36,
    shortDescription:
      'Phiên bản đen nhám phối xanh dương mạnh mẽ, trang bị sẵn chắn bùn, baga chịu lực và bình nước thể thao cho hành trình đa dụng.',
    description:
      'Fascino 328 All-Terrain Pro là lựa chọn lý tưởng cho người tìm kiếm một chiếc xe vừa đi làm, vừa dã ngoại cuối tuần. Trang bị sẵn bộ chắn bùn full-coverage, baga sau chắc chắn và bộ truyền động 21 tốc độ dễ làm quen.',
    images: [
      { id: 201, image_url: '/clean/fascino-328-black.png', is_primary: true, alt: 'Fascino 328 Đen Xanh' },
      { id: 202, image_url: '/clean/fascino-328-grey.png', is_primary: false, alt: 'Fascino 328 Xám Vàng' },
    ],
    variants: [
      { id: 2001, sku: 'FS-328-BLK-M', color: 'Đen Nhám / Xanh', colorHex: '#1F2937', size: '26" - Size M', price: 5490000, sale_price: 4890000, stock: 15 },
      { id: 2002, sku: 'FS-328-GRY-M', color: 'Xám Xi Măng / Vàng', colorHex: '#7A838C', size: '26" - Size M', price: 5490000, sale_price: 4890000, stock: 9 },
      { id: 2003, sku: 'FS-328-BLK-L', color: 'Đen Nhám / Xanh', colorHex: '#1F2937', size: '26" - Size L', price: 5590000, sale_price: 4990000, stock: 5 },
    ],
    specs: [
      { label: 'Khung xe', value: 'Thép cường lực sơn tĩnh điện mờ' },
      { label: 'Bộ truyền động', value: '21 tốc độ (3 đĩa x 7 líp)' },
      { label: 'Trang bị đi kèm', value: 'Baga sau, chắn bùn, gọng & bình nước' },
      { label: 'Hệ thống phanh', value: 'Phanh đĩa cơ đôi' },
      { label: 'Kích thước bánh', value: '26 inch · Lốp địa hình đa dụng' },
      { label: 'Tải trọng baga', value: 'Tối đa 35 kg' },
    ],
    reviews: [
      {
        id: 'r3',
        author: 'Lê Đức Thịnh',
        rating: 5,
        date: '2026-11-20',
        comment: 'Rất đáng tiền vì có sẵn chắn bùn và baga chắc chắn, đi trời mưa không lo bắn bẩn.',
      },
    ],
  },
  {
    id: 3,
    slug: 'fascino-328-slate-touring',
    name: 'Fascino 328 Urban Touring 26"',
    subtitle: 'Xe đạp dã ngoại & đi phố phối màu Slate Grey',
    category: 'bikes',
    categoryName: 'Xe đạp Touring',
    brand: { id: 'fascino', name: 'FASCINO' },
    badge: 'Edition',
    rating: 4.7,
    reviewCount: 21,
    shortDescription:
      'Tông xám xi măng hiện đại nhấn vàng tinh tế, hoàn hảo cho những chuyến đi phố và hành trình ngoại ô cuối tuần.',
    description:
      'Sở hữu hình học khung thoải mái giúp giảm mỏi lưng và cổ tay khi đạp đường dài. Fascino 328 Urban Touring đi kèm trọn bộ phụ kiện thực dụng từ nhà máy, chỉ cần lên xe và tận hưởng.',
    images: [
      { id: 301, image_url: '/clean/fascino-328-grey.png', is_primary: true, alt: 'Fascino 328 Slate Grey' },
      { id: 302, image_url: '/clean/fascino-328-black.png', is_primary: false, alt: 'Fascino 328 Matte Black' },
    ],
    variants: [
      { id: 3001, sku: 'FS-328T-GRY-S', color: 'Xám Slate / Vàng', colorHex: '#7A838C', size: '26" - Size S', price: 5290000, sale_price: 0, stock: 10 },
      { id: 3002, sku: 'FS-328T-GRY-M', color: 'Xám Slate / Vàng', colorHex: '#7A838C', size: '26" - Size M', price: 5290000, sale_price: 0, stock: 8 },
    ],
    specs: [
      { label: 'Khung xe', value: 'Hợp kim thép cường lực phủ nhám' },
      { label: 'Truyền động', value: '21 tốc độ mượt mà' },
      { label: 'Phuộc', value: 'Phuộc nhún địa hình tiêu chuẩn' },
      { label: 'Phụ kiện kèm', value: 'Chắn bùn, baga, chân chống, bình nước' },
    ],
    reviews: [
      {
        id: 'r4',
        author: 'Phạm Thu Hà',
        rating: 5,
        date: '2026-10-30',
        comment: 'Màu xám vàng nhìn sang và rất sạch, đạp đi làm mỗi ngày cực kỳ thoải mái.',
      },
    ],
  },
  {
    id: 4,
    slug: 'shimano-deore-m5100-11s',
    name: 'Bộ Truyền Động Shimano Deore 11-Speed',
    subtitle: 'Full Groupset M5100 (Giò đĩa, Líp, Củ đề, Tay đề, Xích)',
    category: 'parts',
    categoryName: 'Phụ tùng nâng cấp',
    brand: { id: 'shimano', name: 'SHIMANO' },
    badge: '-25%',
    rating: 5.0,
    reviewCount: 29,
    shortDescription:
      'Trọn bộ groupset MTB 1x11 tốc độ chính hãng Shimano Deore với công nghệ Shadow RD+ ổn định xích tối ưu trên địa hình gồ ghề.',
    description:
      'Nâng tầm hiệu suất sang số cho chiếc xe đạp địa hình của bạn với Shimano Deore M5100 11-Speed. Bộ sản phẩm bao gồm giò đĩa rỗng 1 tầng răng, líp thả dải rộng leo dốc mượt, củ đề sau có khóa căng xích, tay bấm xả Rapidfire Plus và xích chính hãng.',
    images: [
      { id: 401, image_url: '/clean/shimano-deore-groupset.png', is_primary: true, alt: 'Shimano Deore 11-Speed Groupset' },
    ],
    variants: [
      { id: 4001, sku: 'SH-M5100-11-51T', color: 'Đen Graphite', colorHex: '#232325', size: 'Líp 11-51T · 32T', price: 4650000, sale_price: 3490000, stock: 6 },
      { id: 4002, sku: 'SH-M5100-11-42T', color: 'Đen Graphite', colorHex: '#232325', size: 'Líp 11-42T · 34T', price: 4450000, sale_price: 3350000, stock: 4 },
    ],
    specs: [
      { label: 'Số tốc độ', value: '1x11 Speed MTB' },
      { label: 'Giò đĩa', value: 'Hollowtech II · 170mm' },
      { label: 'Củ đề sau', value: 'Shimano Deore RD-M5100 Shadow RD+' },
      { label: 'Xuất xứ', value: 'Chính hãng Shimano Japan/Malaysia' },
    ],
    reviews: [
      {
        id: 'r5',
        author: 'Đỗ Văn Khoa',
        rating: 5,
        date: '2026-11-24',
        comment: 'Lắp lên xe địa hình chạy leo dốc quá đã, chuyển số dứt khoát không hề trễ nhịp.',
      },
    ],
  },
  {
    id: 5,
    slug: 'rockbros-h45-heritage-bag',
    name: 'Túi Ghi-Đông Da & Canvas Rockbros H45',
    subtitle: 'Balo & túi treo đầu xe phong cách Heritage',
    category: 'equipment',
    categoryName: 'Túi & Phụ kiện',
    brand: { id: 'rockbros', name: 'ROCKBROS' },
    badge: 'Cao cấp',
    rating: 4.9,
    reviewCount: 18,
    shortDescription:
      'Chất liệu vải canvas dày chống thấm nhẹ phối quai khóa da nâu thủ công — linh hoạt vừa gắn ghi-đông vừa đeo vai thời trang.',
    description:
      'Lấy cảm hứng từ phong cách touring cổ điển châu Âu, Rockbros H45 mang lại diện mạo tinh tế cho những chiếc xe gấp và xe đi phố. Ngăn chính rộng rãi đựng vừa laptop 14 inch, đi kèm khung cài tháo lắp nhanh trong 3 giây.',
    images: [
      { id: 501, image_url: '/clean/rockbros-h45-bag.png', is_primary: true, alt: 'Túi Rockbros H45 Navy Leather' },
      { id: 502, image_url: '/clean/rockbros-h48-bag.png', is_primary: false, alt: 'Dòng túi Rockbros Touring' },
    ],
    variants: [
      { id: 5001, sku: 'RB-H45-NVY', color: 'Xanh Navy / Da Nâu', colorHex: '#35506B', size: '14L Tiêu chuẩn', price: 1290000, sale_price: 0, stock: 14 },
    ],
    specs: [
      { label: 'Chất liệu', value: 'Canvas phủ sáp + Da tổng hợp cao cấp' },
      { label: 'Dung tích', value: '14 Lít (đựng vừa laptop 14")' },
      { label: 'Cơ chế gắn', value: 'Ngàm tháo lắp nhanh cho xe gấp / ghi-đông' },
      { label: 'Khối lượng', value: '780g' },
    ],
    reviews: [
      {
        id: 'r6',
        author: 'Ngô Khánh Linh',
        rating: 5,
        date: '2026-11-18',
        comment: 'Đường may và chi tiết khóa da nhìn cực kỳ tinh tế, gắn lên xe đi cà phê ai cũng hỏi.',
      },
    ],
  },
  {
    id: 6,
    slug: 'rockbros-h48-rolltop-bag',
    name: 'Túi Cuộn Chống Nước Rockbros H48',
    subtitle: 'Túi treo ghi-đông dung tích mở rộng cho xe gấp & touring',
    category: 'equipment',
    categoryName: 'Túi & Phụ kiện',
    brand: { id: 'rockbros', name: 'ROCKBROS' },
    badge: 'Ưu đãi',
    rating: 4.8,
    reviewCount: 15,
    shortDescription:
      'Thiết kế miệng cuộn Roll-top mở rộng linh hoạt, tông cam đất nổi bật với đai chữ X giữ chặt hành lý khi di chuyển.',
    description:
      'Rockbros H48 được thiết kế dành cho những chuyến đi xa nhiều thời tiết. Ngăn lưới hai bên tiện đựng bình nước, khóa gài chữ X chắc chắn giúp túi không rung lắc ngay cả trên đường xấu.',
    images: [
      { id: 601, image_url: '/clean/rockbros-h48-bag.png', is_primary: true, alt: 'Túi Rockbros H48 Terracotta' },
      { id: 602, image_url: '/clean/rockbros-h45-bag.png', is_primary: false, alt: 'Túi Rockbros H45' },
    ],
    variants: [
      { id: 6001, sku: 'RB-H48-TER', color: 'Cam Đất Terracotta', colorHex: '#B96436', size: '12L - 16L', price: 1150000, sale_price: 950000, stock: 11 },
    ],
    specs: [
      { label: 'Chất liệu', value: 'Polyester dệt chống thấm nước' },
      { label: 'Kiểu đóng mở', value: 'Cuộn miệng Roll-top + Khóa đai chữ X' },
      { label: 'Dung tích', value: '12L mở rộng tối đa 16L' },
    ],
    reviews: [],
  },
  {
    id: 7,
    slug: 'giant-ergo-contact-saddle',
    name: 'Yên Thể Thao Giant Ergo Contact',
    subtitle: 'Yên rãnh thoáng khí công thái học chính hãng Giant',
    category: 'parts',
    categoryName: 'Yên & Cockpit',
    brand: { id: 'giant', name: 'GIANT' },
    badge: 'Ergonomic',
    rating: 4.9,
    reviewCount: 24,
    shortDescription:
      'Bề mặt đục lỗ thoáng khí kết hợp rãnh giảm áp lực trung tâm, mang lại sự êm ái bền bỉ cho các cự ly trên 50km.',
    description:
      'Giant Ergo Contact ứng dụng đệm mật độ cao kết hợp thiết kế cắt rãnh khoa học giúp phân tán áp lực vùng xương chậu đều hơn. Phù hợp cho cả xe đạp địa hình, xe touring lẫn xe đua đường dài.',
    images: [
      { id: 701, image_url: '/clean/yen-giant-ergo.png', is_primary: true, alt: 'Yên Giant Ergo Contact' },
      { id: 702, image_url: '/clean/yen-sport-cutout.png', is_primary: false, alt: 'Góc nhìn rãnh thoáng khí' },
    ],
    variants: [
      { id: 7001, sku: 'GT-ERGO-145', color: 'Đen Matte', colorHex: '#1C1C1E', size: 'Rộng 145mm', price: 1450000, sale_price: 0, stock: 19 },
      { id: 7002, sku: 'GT-ERGO-155', color: 'Đen Matte', colorHex: '#1C1C1E', size: 'Rộng 155mm', price: 1450000, sale_price: 0, stock: 8 },
    ],
    specs: [
      { label: 'Gọng yên', value: 'Thép Chromoly nhẹ chịu lực' },
      { label: 'Bề mặt', value: 'Microfiber thoáng khí chống trượt' },
      { label: 'Trọng lượng', value: '275g' },
    ],
    reviews: [
      {
        id: 'r7',
        author: 'Hoàng Việt Dũng',
        rating: 5,
        date: '2026-11-05',
        comment: 'Thay yên zin sang Giant Ergo thấy khác hẳn, đạp 40km cuối tuần không còn tê mỏi.',
      },
    ],
  },
  {
    id: 8,
    slug: 'gforce-cnc-easy-wheels',
    name: 'Bánh Phụ Trợ Lực Nhôm CNC G-Force',
    subtitle: 'Bộ bánh xe kéo đẩy nhôm nguyên khối cho xe đạp gấp',
    category: 'parts',
    categoryName: 'Phụ tùng xe gấp',
    brand: { id: 'gforce', name: 'G-FORCE' },
    badge: 'CNC Alloy',
    rating: 4.8,
    reviewCount: 14,
    shortDescription:
      'Gia công CNC từ hợp kim nhôm hàng không 6061, bạc đạn siêu trớn giúp đẩy xe đạp gấp nhẹ nhàng như vali kéo.',
    description:
      'Phụ kiện không thể thiếu cho người dùng xe đạp gấp di chuyển trong trung tâm thương mại, thang máy hoặc ga tàu. Vành cao su chống mài mòn êm ái, hai phiên bản màu Bạc Anode và Đen Anode sắc nét.',
    images: [
      { id: 801, image_url: '/gforce-banh-phu-tro-luc-cho-xe-dap-4.webp', is_primary: true, alt: 'Bánh phụ CNC G-Force Bạc & Đen', blendMultiply: true },
    ],
    variants: [
      { id: 8001, sku: 'GF-EW-SLV', color: 'Bạc Anode', colorHex: '#C5C7CA', size: 'Tiêu chuẩn 60mm', price: 890000, sale_price: 0, stock: 16 },
      { id: 8002, sku: 'GF-EW-BLK', color: 'Đen Anode', colorHex: '#1F1F21', size: 'Tiêu chuẩn 60mm', price: 890000, sale_price: 0, stock: 11 },
    ],
    specs: [
      { label: 'Vật liệu', value: 'Hợp kim nhôm 6061-T6 gia công CNC' },
      { label: 'Vòng bi', value: 'Bạc đạn kín chống bụi siêu trớn' },
      { label: 'Tương thích', value: 'Xe đạp gấp Brompton, G-Force, 3Sixty...' },
    ],
    reviews: [],
  },
  {
    id: 9,
    slug: 'dyu-tbike-front-seat-kit',
    name: 'Bộ Yên Trước & Tay Lái Trẻ Em DYU Tbike',
    subtitle: 'Ghế ngồi trước kèm tay cầm chống trượt an toàn',
    category: 'equipment',
    categoryName: 'Phụ kiện gia đình',
    brand: { id: 'gforce', name: 'G-FORCE' },
    badge: 'Gia đình',
    rating: 4.7,
    reviewCount: 11,
    shortDescription:
      'Trọn bộ yên đệm dày, tay cầm phụ có vân chống trượt và kẹp khóa thép chắc chắn giúp chở bé an toàn mỗi buổi chiều.',
    description:
      'Bộ ghế ngồi trước DYU Tbike lắp đặt nhanh chóng lên khung xe đạp hoặc xe đạp điện gấp, trang bị đệm da PU mềm mại cùng tay nắm riêng cho bé giữ thăng bằng thoải mái.',
    images: [
      { id: 901, image_url: '/clean/yen-truoc-dyu.png', is_primary: true, alt: 'Bộ yên trước DYU Tbike' },
    ],
    variants: [
      { id: 9001, sku: 'DYU-FS-BLK', color: 'Đen Cổ Điển', colorHex: '#222222', size: 'Universal', price: 680000, sale_price: 590000, stock: 13 },
    ],
    specs: [
      { label: 'Bộ sản phẩm', value: '01 Yên đệm + 01 Tay nắm phụ + Đệm chân' },
      { label: 'Tải trọng', value: 'Tối đa 30 kg (bé 2 - 6 tuổi)' },
      { label: 'Chất liệu kẹp', value: 'Thép sơn tĩnh điện kèm đệm cao su chống xước' },
    ],
    reviews: [],
  },
  {
    id: 10,
    slug: 'royal-alloy-fenders-set',
    name: 'Bộ Chắn Bùn Hợp Kim Sơn Tĩnh Điện Pro',
    subtitle: 'Chắn bùn trước sau full-length kèm thanh giằng inox',
    category: 'equipment',
    categoryName: 'Chắn bùn & Bảo vệ',
    brand: { id: 'fascino', name: 'FASCINO' },
    badge: 'All-Weather',
    rating: 4.8,
    reviewCount: 19,
    shortDescription:
      'Thiết kế ôm sát lốp 26"–700c với thanh giằng thép không gỉ cứng vững, bảo vệ tối đa khỏi bùn đất và nước mưa.',
    description:
      'Giữ cho chiếc xe và trang phục luôn sạch sẽ trên mọi cung đường ẩm ướt. Có 2 tùy chọn bề mặt: Đen Bóng (Gloss Piano) và Đen Nhám (Stealth Matte) dễ phối cùng mọi dòng xe.',
    images: [
      { id: 1001, image_url: '/clean/chan-bun-gloss.png', is_primary: true, alt: 'Chắn bùn Đen Bóng' },
      { id: 1002, image_url: '/clean/chan-bun-matte.png', is_primary: false, alt: 'Chắn bùn Đen Nhám' },
    ],
    variants: [
      { id: 10001, sku: 'RY-FND-GLS', color: 'Đen Bóng Gloss', colorHex: '#141414', size: '26" / 700c', price: 490000, sale_price: 0, stock: 22 },
      { id: 10002, sku: 'RY-FND-MAT', color: 'Đen Nhám Matte', colorHex: '#333336', size: '26" / 700c', price: 490000, sale_price: 0, stock: 17 },
    ],
    specs: [
      { label: 'Chất liệu', value: 'Nhựa kỹ thuật gia cường / Hợp kim sơn tĩnh điện' },
      { label: 'Thanh giằng', value: 'Inox 304 chống gỉ' },
      { label: 'Trọn bộ', value: 'Chắn bùn trước + sau + ốc vít lắp đặt' },
    ],
    reviews: [],
  },
  {
    id: 11,
    slug: 'sport-hollow-saddle-pro',
    name: 'Yên Rỗng Khí Động Học Carbon Flow',
    subtitle: 'Yên thể thao siêu nhẹ cho xe Road & MTB',
    category: 'parts',
    categoryName: 'Yên & Cockpit',
    brand: { id: 'giant', name: 'GIANT' },
    badge: 'Nhẹ 230g',
    rating: 4.6,
    reviewCount: 9,
    shortDescription:
      'Form khí động học thon gọn kết hợp khoét rãnh giữa thông thoáng, giảm tích nhiệt khi đạp tốc độ cao.',
    description:
      'Thiết kế tối giản cho những tay lái yêu thích tốc độ và phản hồi mặt đường sắc nét. Mũi yên vát nhẹ hạn chế cọ xát đùi trong suốt quá trình tăng tốc.',
    images: [
      { id: 1101, image_url: '/clean/yen-sport-cutout.png', is_primary: true, alt: 'Yên rỗng khí động học Carbon Flow' },
    ],
    variants: [
      { id: 11001, sku: 'CF-SAD-140', color: 'Đen Carbon', colorHex: '#252528', size: '140mm x 275mm', price: 620000, sale_price: 540000, stock: 14 },
    ],
    specs: [
      { label: 'Kích thước', value: '140mm x 275mm' },
      { label: 'Trọng lượng', value: '230g' },
      { label: 'Phù hợp', value: 'Road, Gravel, XC MTB' },
    ],
    reviews: [],
  },
]

export const INITIAL_CART_ITEMS = [
  {
    id: 'cart-seed-1',
    productId: 1,
    slug: 'homesheel-b1-trailblazer',
    name: 'Homesheel Trailblazer B1',
    brand: 'HOMESHEEL',
    image: '/clean/homesheel-b1.png',
    variantId: 1001,
    color: 'Xanh Ngọc / Vàng',
    size: 'M (1m60 - 1m75)',
    unit_price: 6950000,
    original_price: 7890000,
    quantity: 1,
    stock: 12,
  },
  {
    id: 'cart-seed-2',
    productId: 5,
    slug: 'rockbros-h45-heritage-bag',
    name: 'Túi Ghi-Đông Da & Canvas Rockbros H45',
    brand: 'ROCKBROS',
    image: '/clean/rockbros-h45-bag.png',
    variantId: 5001,
    color: 'Xanh Navy / Da Nâu',
    size: '14L Tiêu chuẩn',
    unit_price: 1290000,
    original_price: 1290000,
    quantity: 1,
    stock: 14,
  },
]
