import caseBrandingImg from '../assets/media/case-branding.png';
import caseTiktokImg from '../assets/media/case-tiktok.png';
import caseTvcImg from '../assets/media/case-tvc.png';
import caseWebsiteImg from '../assets/media/case-website.png';
import heroStage01Img from '../assets/media/hero-stage-01.png';
import heroStage02Img from '../assets/media/hero-stage-02.png';
import heroStage03Img from '../assets/media/hero-stage-03.png';
import heroStage04Img from '../assets/media/hero-stage-04.png';
import reel1Img from '../assets/media/reel-1.png';
import reel2Img from '../assets/media/reel-2.png';
import reel3Img from '../assets/media/reel-3.png';
import reel4Img from '../assets/media/reel-4.png';
import reel5Img from '../assets/media/reel-5.png';

export type ServiceNumber = '01' | '02' | '03' | '04';

export type PortfolioCategory =
  | 'Tất cả'
  | 'Branding'
  | 'Video/TVC'
  | 'TikTok Viral'
  | 'Website';

export interface NavItem {
  id: string;
  label: string;
  href: string;
}

export interface HeroFloatingCard {
  id: string;
  iconName: 'layers' | 'clapperboard' | 'camera';
  title: string;
  subtitle: string;
}

export interface HeroSlide {
  id: string;
  indexLabel: string;
  tagline: string;
  headlineSolidTop: string;
  headlineAccent: string;
  headlineOutline: string;
  description: string;
  image: string;
  imageAlt: string;
  floatingCards: HeroFloatingCard[];
}

export interface MarqueeItem {
  id: string;
  label: string;
}

export interface ServiceItem {
  id: string;
  number: ServiceNumber;
  title: string;
  shortTag: string;
  description: string;
  deliverables: string[];
  featured?: boolean;
  iconName: 'palette' | 'compass' | 'film' | 'globe';
  accentStat: string;
}

export interface CaseStudyItem {
  id: string;
  title: string;
  client: string;
  category: Exclude<PortfolioCategory, 'Tất cả'>;
  year: string;
  summary: string;
  metrics: string[];
  deliverables: string[];
  thumbnail: string;
  thumbnailAlt: string;
  videoPreviewLabel?: string;
  videoUrl?: string;
}

export interface PocketReelItem {
  id: string;
  title: string;
  categoryTag: string;
  viewsLabel: string;
  duration: string;
  thumbnail: string;
  thumbnailAlt: string;
  hookNote: string;
  tiktokUrl: string;
  videoUrl?: string;
}

export interface DjiSpecBadge {
  id: string;
  label: string;
  detail: string;
  iconName: 'video' | 'aperture' | 'mic';
}

export interface DjiRentalPackage {
  id: string;
  name: string;
  durationLabel: string;
  price: string;
  depositNote: string;
  includes: string[];
  recommended?: boolean;
}

export interface CoreValueItem {
  id: string;
  title: string;
  description: string;
  iconName: 'zap' | 'target' | 'sparkles' | 'shield';
}

export interface ProcessStepItem {
  id: string;
  step: string;
  title: string;
  subtitle: string;
  description: string;
}

export interface ContactChannel {
  zaloUrl: string;
  messengerUrl: string;
  hotlineDisplay: string;
  hotlineTel: string;
  email: string;
  facebookUrl: string;
  tiktokUrl: string;
  address: string;
}

export interface FooterLinkGroup {
  title: string;
  links: { label: string; href: string; external?: boolean }[];
}

export interface FooterData {
  brandDescription: string;
  copyright: string;
  groups: FooterLinkGroup[];
}

export interface ContactModalPayload {
  mode: 'consultation' | 'dji-rental';
  subjectLabel: string;
  prefillMessage: string;
}

export interface PreviewModalPayload {
  kind: 'showreel' | 'case-study' | 'reel';
  title: string;
  subtitle: string;
  category: string;
  image: string;
  description: string;
  metrics: string[];
  deliverables?: string[];
  externalUrl?: string;
  videoUrl?: string;
}

export const NAV_ITEMS: NavItem[] = [
  { id: 'services', label: 'Dịch vụ', href: '#dich-vu' },
  { id: 'portfolio', label: 'Dự án', href: '#du-an' },
  { id: 'dji', label: 'Thuê DJI Pocket', href: '#dji-pocket' },
  { id: 'process', label: 'Quy trình', href: '#quy-trinh' },
];

const HERO_FLOATING_CARDS: HeroFloatingCard[] = [
  {
    id: 'fc-marketing',
    iconName: 'layers',
    title: 'Full-Stack Marketing',
    subtitle: 'Branding, Plan Social & Website chuyển đổi cao',
  },
  {
    id: 'fc-video',
    iconName: 'clapperboard',
    title: 'Video & TikTok Viral',
    subtitle: 'TVC điện ảnh 4K & chuỗi Reels giữ nhịp 3 giây đầu',
  },
  {
    id: 'fc-dji',
    iconName: 'camera',
    title: 'Thuê DJI Pocket 24/7',
    subtitle: 'Osmo Pocket 3 Creator Combo giao nhanh trong 60 phút',
  },
];

export const HERO_SLIDES: HeroSlide[] = [
  {
    id: 'slide-01',
    indexLabel: '01',
    tagline: 'CREATIVE STUDIO • TP.HCM',
    headlineSolidTop: 'SÁNG TẠO',
    headlineAccent: 'ĐỊNH HÌNH',
    headlineOutline: 'THƯƠNG HIỆU.',
    description:
      'Pocket Media đồng hành cùng doanh nghiệp từ chiến lược Branding, Plan Marketing đa kênh đến sản xuất TVC, TikTok Viral và Website tối ưu chuyển đổi.',
    image: heroStage01Img,
    imageAlt: 'Mô hình studio 3D Pocket Media cùng biểu tượng khẩu độ, clapperboard và ánh sáng cam-vàng',
    floatingCards: HERO_FLOATING_CARDS,
  },
  {
    id: 'slide-02',
    indexLabel: '02',
    tagline: 'VIDEO PRODUCTION • 4K 120FPS',
    headlineSolidTop: 'KHUNG HÌNH',
    headlineAccent: 'CHẠM ĐÚNG',
    headlineOutline: 'NHỊP CẢM XÚC.',
    description:
      'TVC thương mại, Brand Film và Event Recap được dàn dựng sắc nét với ngôn ngữ thị giác hiện đại, ánh sáng điện ảnh và màu sắc chuẩn bản sắc thương hiệu.',
    image: heroStage02Img,
    imageAlt: 'Máy quay điện ảnh 3D Pocket Media cùng clapperboard và dải sáng cam-vàng',
    floatingCards: HERO_FLOATING_CARDS,
  },
  {
    id: 'slide-03',
    indexLabel: '03',
    tagline: 'SHORT-FORM • #POCKETREELS',
    headlineSolidTop: 'BÙNG NỔ',
    headlineAccent: 'TRIỆU VIEW',
    headlineOutline: 'TIKTOK VIRAL.',
    description:
      'Kịch bản hook 3 giây sắc bén, nhịp cắt dựng giàu năng lượng và hệ thống phân phối nội dung giúp thương hiệu tăng trưởng lượt xem tự nhiên bền vững.',
    image: heroStage03Img,
    imageAlt: 'Điện thoại trình chiếu video dọc TikTok Viral 3D cùng vòng sáng cam-vàng Pocket Media',
    floatingCards: HERO_FLOATING_CARDS,
  },
  {
    id: 'slide-04',
    indexLabel: '04',
    tagline: 'GEAR RENTAL • CREATOR COMBO',
    headlineSolidTop: 'OSMO POCKET 3',
    headlineAccent: 'QUAY MƯỢT',
    headlineOutline: 'MỌI KHOẢNH KHẮC.',
    description:
      'Dịch vụ cho thuê DJI Osmo Pocket 3 Creator Combo kèm DJI Mic 2, ND filter và pin mở rộng — kiểm tra kỹ thuật chuẩn studio, thủ tục nhận máy siêu gọn.',
    image: heroStage04Img,
    imageAlt: 'Gimbal DJI Osmo Pocket 3 3D cùng DJI Mic 2 và ND Filter tại Pocket Media',
    floatingCards: HERO_FLOATING_CARDS,
  },
];

export const SHOWREEL_PREVIEW: PreviewModalPayload = {
  kind: 'showreel',
  title: 'Pocket Media Showreel 2025 — Vision in Motion',
  subtitle: 'Tổng hợp dự án TVC, Brand Film, TikTok Viral & Digital Flagship',
  category: 'SHOWREEL TỔNG HỢP',
  image: heroStage01Img,
  description:
    'Tuyển tập các khung hình ấn tượng nhất do đội ngũ Pocket Media trực tiếp lên ý tưởng, bấm máy và hậu kỳ trong 12 tháng qua — từ chiến dịch ra mắt sản phẩm F&B, thời trang streetwear đến phim doanh nghiệp chuẩn điện ảnh.',
  metrics: ['45+ Chiến dịch hoàn tất', '28M+ Lượt xem tự nhiên', '96% Khách hàng tái ký'],
  deliverables: [
    'Creative Direction & Storyboard',
    'Quay 4K 120fps / Color Grading',
    'Sound Design & Motion Graphics',
    'Cutdown đa định dạng 16:9 & 9:16',
  ],
};

export const MARQUEE_ITEMS: MarqueeItem[] = [
  { id: 'mq-1', label: 'BRANDING' },
  { id: 'mq-2', label: 'MARKETING PLAN' },
  { id: 'mq-3', label: 'QUAY DỰNG PHIM' },
  { id: 'mq-4', label: 'TIKTOK VIRAL' },
  { id: 'mq-5', label: 'WEBSITE' },
  { id: 'mq-6', label: 'THUÊ DJI POCKET' },
];

export const SERVICES: ServiceItem[] = [
  {
    id: 'svc-branding',
    number: '01',
    title: 'Logo & Nhận diện Thương hiệu',
    shortTag: 'BRANDING IDENTITY',
    description:
      'Xây dựng hệ thống nhận diện nhất quán từ cốt lõi định vị: Logo, bảng màu, typography, ấn phẩm bao bì và bộ Brand Guideline sẵn sàng mở rộng.',
    deliverables: [
      'Thiết kế Logo & Biểu tượng độc bản',
      'Brand Guideline & Hệ thống màu/chữ',
      'Bao bì, POSM & Bộ ấn phẩm văn phòng',
    ],
    iconName: 'palette',
    accentStat: '30+ Bộ nhận diện',
  },
  {
    id: 'svc-plan',
    number: '02',
    title: 'Chiến lược & Plan Marketing',
    shortTag: 'GROWTH & SOCIAL PLAN',
    description:
      'Định hướng chiến lược doanh nghiệp, thiết kế Master Plan Marketing theo quý và lịch biên tập Social đa kênh bám sát phễu chuyển đổi.',
    deliverables: [
      'Định vị & Phễu khách hàng mục tiêu',
      'Master Plan Chiến dịch & Ngân sách',
      'Content Pillar & Lịch đăng bài Social',
    ],
    iconName: 'compass',
    accentStat: '3.4x Tỉ lệ tiếp cận',
  },
  {
    id: 'svc-video',
    number: '03',
    title: 'Quay Dựng Phim & TikTok Viral',
    shortTag: 'TVC • RECAP • SHORT-FORM',
    description:
      'Sản xuất trọn gói TVC thương mại, Event Recap, Brand Film và chuỗi video TikTok/Reels tốc độ cao với kịch bản hook 3 giây giữ chân người xem.',
    deliverables: [
      'TVC Quảng cáo, Brand Film & Event Recap',
      'Chuỗi TikTok / Reels kịch bản bắt trend',
      'Color Grading điện ảnh & Motion Title',
    ],
    featured: true,
    iconName: 'film',
    accentStat: '28M+ Views thực tế',
  },
  {
    id: 'svc-web',
    number: '04',
    title: 'Thiết kế & Phát triển Website',
    shortTag: 'DIGITAL FLAGSHIP',
    description:
      'Kiến tạo Landing Page và Website Portfolio/Doanh nghiệp chuẩn UI/UX hiện đại, tốc độ tải tức thì, hiệu ứng chuyển động mượt và chuẩn SEO.',
    deliverables: [
      'UI/UX Design độc quyền theo Brand',
      'Phát triển React / Tailwind tối ưu 60fps',
      'Chuẩn SEO kỹ thuật & Responsive Mobile',
    ],
    iconName: 'globe',
    accentStat: '99 Lighthouse Score',
  },
];

export const PORTFOLIO_CATEGORIES: PortfolioCategory[] = [
  'Tất cả',
  'Branding',
  'Video/TVC',
  'TikTok Viral',
  'Website',
];

export const CASE_STUDIES: CaseStudyItem[] = [
  {
    id: 'cs-atelier-k',
    title: 'Atelier K — Tái định vị Hệ thống Nhận diện & Packaging',
    client: 'Atelier K Coffee Roastery',
    category: 'Branding',
    year: '2025',
    summary:
      'Thiết kế lại toàn bộ nhận diện thương hiệu theo phong cách tối giản cao cấp với chất liệu đen mờ ép kim cam đồng và bộ guideline đồng bộ tại 6 cửa hàng.',
    metrics: ['+64% Nhận diện tại điểm bán', '6 Cửa hàng đồng bộ', '14 Ngày hoàn thiện'],
    deliverables: [
      'Logo & Hệ thống chữ độc quyền',
      'Packaging túi hạt & ly giấy Foil',
      'Brand Guideline 48 trang',
    ],
    thumbnail: caseBrandingImg,
    thumbnailAlt: 'Hệ thống nhận diện thương hiệu và bao bì Atelier K tông đen cam-vàng',
    videoPreviewLabel: 'Xem Case Study',
  },
  {
    id: 'cs-solaris-tvc',
    title: 'Solaris Audio — TVC Ra mắt Tai nghe Flagship 4K',
    client: 'Solaris Vietnam',
    category: 'Video/TVC',
    year: '2025',
    summary:
      'Quay dựng TVC 45 giây chuẩn anamorphic kết hợp kỹ thuật ánh sáng rim-light, macro sản phẩm và sound design đa lớp cho chiến dịch launching toàn quốc.',
    metrics: ['4K 120fps Anamorphic', '1.6M Views Tuần đầu', '+42% Pre-order'],
    deliverables: [
      'Creative Concept & Storyboard',
      'Bấm máy Studio & High-speed Motion',
      'Master TVC 45s + Cutdown 15s',
    ],
    thumbnail: caseTvcImg,
    thumbnailAlt: 'Monitor đạo diễn trường quay TVC Solaris Audio',
    videoPreviewLabel: 'Xem TVC Preview',
  },
  {
    id: 'cs-kuro-tiktok',
    title: 'Kuro Streetwear — Chuỗi 20 Video TikTok Lookbook & BTS',
    client: 'Kuro Studio',
    category: 'TikTok Viral',
    year: '2025',
    summary:
      'Sản xuất series video dọc 9:16 với nhịp dựng whip-pan, sound effect đồng bộ và hook 3 giây đánh trúng tệp Gen Z yêu thích thời trang đường phố.',
    metrics: ['2.4M Views Trung bình', '185K Lượt tương tác', '4.8% CTR TikTok Shop'],
    deliverables: [
      '20 Kịch bản Hook & Transition',
      'Quay Gimbal & Dựng nhịp beat-sync',
      'Tối ưu Thumbnail & Caption SEO',
    ],
    thumbnail: caseTiktokImg,
    thumbnailAlt: 'Giao diện chuỗi video dọc TikTok Viral Kuro Streetwear',
    videoPreviewLabel: 'Xem Reel Tổng hợp',
  },
  {
    id: 'cs-velox-web',
    title: 'Velox Mobility — Website Ra mắt Xe Điện Đô Thị',
    client: 'Velox Motors',
    category: 'Website',
    year: '2025',
    summary:
      'Xây dựng trải nghiệm web flagship tương tác cuộn mượt mà, giới thiệu thông số kỹ thuật trực quan và hệ thống đặt lịch lái thử liên kết Zalo/Hotline.',
    metrics: ['0.7s First Contentful Paint', '+118% Lượt đặt lái thử', '100% Responsive'],
    deliverables: [
      'UI/UX Editorial Dark Mode',
      'GSAP ScrollTrigger Storytelling',
      'Form đặt lịch & Tracking chuyển đổi',
    ],
    thumbnail: caseWebsiteImg,
    thumbnailAlt: 'Mockup website flagship Velox Mobility trên Desktop và Mobile',
    videoPreviewLabel: 'Xem Giao diện',
  },
];

export const POCKET_REELS: PocketReelItem[] = [
  {
    id: 'reel-01',
    title: 'Cold Brew Pour — Slow Motion 120fps',
    categoryTag: 'F&B MACRO',
    viewsLabel: '1.9M Views',
    duration: '0:24',
    thumbnail: reel1Img,
    thumbnailAlt: 'Khung hình dọc F&B rót cold brew slow-motion ánh sáng cam-vàng',
    hookNote: 'Hook 1.5s cận cảnh dòng rót & hiệu ứng âm thanh ASMR giòn tan.',
    tiktokUrl: 'https://www.tiktok.com/@pocketmedia.vn',
  },
  {
    id: 'reel-02',
    title: 'Streetwear Drop — Editorial Whip Cut',
    categoryTag: 'LOOKBOOK',
    viewsLabel: '1.4M Views',
    duration: '0:28',
    thumbnail: reel2Img,
    thumbnailAlt: 'Khung hình dọc lookbook thời trang streetwear ánh sáng rim cam',
    hookNote: 'Chuyển cảnh whip-pan theo nhịp bass, khoe form áo trong 6 giây đầu.',
    tiktokUrl: 'https://www.tiktok.com/@pocketmedia.vn',
  },
  {
    id: 'reel-03',
    title: 'Midnight Roller — Car Rolling Shot',
    categoryTag: 'AUTOMOTIVE',
    viewsLabel: '3.1M Views',
    duration: '0:32',
    thumbnail: reel3Img,
    thumbnailAlt: 'Khung hình dọc quay xe ban đêm hiệu ứng tốc độ cam-vàng',
    hookNote: 'Quay rolling ban đêm bằng Osmo Pocket 3 kết hợp ND filter & âm thanh pô.',
    tiktokUrl: 'https://www.tiktok.com/@pocketmedia.vn',
  },
  {
    id: 'reel-04',
    title: 'Noir Essence — Macro Studio Caustics',
    categoryTag: 'PRODUCT',
    viewsLabel: '980K Views',
    duration: '0:19',
    thumbnail: reel4Img,
    thumbnailAlt: 'Khung hình dọc macro chai nước hoa trên bệ đá tối ánh sáng hổ phách',
    hookNote: 'Ánh sáng khúc xạ thủy tinh tạo cảm giác xa xỉ ngay khung hình mở đầu.',
    tiktokUrl: 'https://www.tiktok.com/@pocketmedia.vn',
  },
  {
    id: 'reel-05',
    title: 'BTS Gimbal Rig — Hậu trường Pocket 3',
    categoryTag: 'BTS SET',
    viewsLabel: '1.2M Views',
    duration: '0:35',
    thumbnail: reel5Img,
    thumbnailAlt: 'Khung hình dọc hậu trường quay phim với gimbal DJI Osmo Pocket 3',
    hookNote: 'Chia sẻ góc máy thấp di chuyển linh hoạt bằng combo DJI Pocket 3.',
    tiktokUrl: 'https://www.tiktok.com/@pocketmedia.vn',
  },
];

export const DJI_SPEC_BADGES: DjiSpecBadge[] = [
  {
    id: 'dji-4k',
    label: 'Quay 4K 120fps',
    detail: 'Cảm biến 1-inch CMOS, chuẩn màu 10-bit D-Log M quay đêm siêu sạch.',
    iconName: 'video',
  },
  {
    id: 'dji-gimbal',
    label: 'Gimbal 3 trục',
    detail: 'Chống rung cơ học mượt như slider, bỏ túi gọn nhẹ chỉ 179g.',
    iconName: 'aperture',
  },
  {
    id: 'dji-mic',
    label: 'Mic thu âm chuẩn',
    detail: 'Kết nối thẳng DJI Mic 2 không dây, lọc ồn thông minh thu vlog/phỏng vấn.',
    iconName: 'mic',
  },
];

export const DJI_RENTAL_PACKAGES: DjiRentalPackage[] = [
  {
    id: 'pkg-1day',
    name: 'Gói 1 Ngày Linh Hoạt',
    durationLabel: '24 giờ sử dụng',
    price: '320.000đ',
    depositNote: 'Cọc CCCD gắn chip hoặc giữ cọc theo thỏa thuận',
    includes: [
      'DJI Osmo Pocket 3 + Màn hình xoay 2 inch',
      'Thẻ nhớ Sandisk Extreme Pro 128GB',
      'Tay cầm nối dài & Túi chống sốc',
    ],
  },
  {
    id: 'pkg-weekend',
    name: 'Creator Combo Cuối Tuần',
    durationLabel: '3 ngày (T6 – CN)',
    price: '790.000đ',
    depositNote: 'Tiết kiệm 18% • Hỗ trợ giao nhận nhanh nội thành',
    includes: [
      'Full bộ Osmo Pocket 3 Creator Combo chính hãng',
      'DJI Mic 2 không dây + Bông lọc gió + Nam châm kẹp',
      'Battery Handle (pin kép) + Mini Tripod + Bộ Filter ND/Mist',
    ],
    recommended: true,
  },
  {
    id: 'pkg-week',
    name: 'Gói Production 7 Ngày',
    durationLabel: '7 ngày trọn chiến dịch',
    price: '1.650.000đ',
    depositNote: 'Ưu đãi ekip quay du lịch, sự kiện & dự án dài ngày',
    includes: [
      'Full Creator Combo + 2 Thẻ nhớ 128GB tốc độ cao',
      '2x Pin mở rộng + Sạc nhanh 65W + Ngàm gắn xe/balo',
      'Hướng dẫn set D-Log M & hỗ trợ kỹ thuật 24/7',
    ],
  },
];

export const CORE_VALUES: CoreValueItem[] = [
  {
    id: 'cv-speed',
    title: 'Tốc độ & Đúng Deadline',
    description:
      'Quy trình tinh gọn giúp từ lúc chốt brief đến bản dựng đầu tiên diễn ra nhanh chóng, không chậm nhịp chiến dịch.',
    iconName: 'zap',
  },
  {
    id: 'cv-target',
    title: 'Tư duy Chuyển đổi Thực tế',
    description:
      'Mọi khung hình, chiến dịch và dòng chữ đều hướng tới mục tiêu tăng nhận diện, tương tác và đơn hàng thật.',
    iconName: 'target',
  },
  {
    id: 'cv-craft',
    title: 'Thẩm mỹ Điện ảnh & Hiện đại',
    description:
      'Chuẩn mực ánh sáng, màu sắc và nhịp dựng đồng bộ từ Branding, Video TVC cho đến giao diện Website.',
    iconName: 'sparkles',
  },
  {
    id: 'cv-trust',
    title: 'Minh bạch & Đồng hành 24/7',
    description:
      'Báo giá rõ từng hạng mục, file gốc bàn giao đầy đủ và luôn có đội ngũ hỗ trợ kỹ thuật xuyên suốt dự án.',
    iconName: 'shield',
  },
];

export const PROCESS_STEPS: ProcessStepItem[] = [
  {
    id: 'step-01',
    step: '01',
    title: 'Tiếp nhận',
    subtitle: 'Brief & Mục tiêu',
    description:
      'Lắng nghe bài toán thương hiệu, sản phẩm, ngân sách và thời gian triển khai để xác định đúng trọng tâm.',
  },
  {
    id: 'step-02',
    step: '02',
    title: 'Lên Plan',
    subtitle: 'Concept & Lộ trình',
    description:
      'Đề xuất ý tưởng sáng tạo, storyboard, moodboard nhận diện hoặc kế hoạch truyền thông chi tiết theo mốc ngày.',
  },
  {
    id: 'step-03',
    step: '03',
    title: 'Sản xuất',
    subtitle: 'Thiết kế & Bấm máy',
    description:
      'Triển khai quay dựng, thiết kế branding, lập trình website và kiểm duyệt chất lượng khắt khe từng khung hình.',
  },
  {
    id: 'step-04',
    step: '04',
    title: 'Bàn giao',
    subtitle: 'Nghiệm thu & Tối ưu',
    description:
      'Bàn giao đầy đủ master file đa nền tảng, source thiết kế và hướng dẫn vận hành giúp thương hiệu tăng trưởng ngay.',
  },
];

export const CONTACT_CHANNELS: ContactChannel = {
  zaloUrl: 'https://zalo.me/0909888686',
  messengerUrl: 'https://m.me/pocketmedia.vn',
  hotlineDisplay: '0909 888 686',
  hotlineTel: 'tel:0909888686',
  email: 'hello@pocketmedia.vn',
  facebookUrl: 'https://www.facebook.com/pocketmedia.vn',
  tiktokUrl: 'https://www.tiktok.com/@pocketmedia.vn',
  address: 'Quận Bình Thạnh, TP. Hồ Chí Minh',
};

export const FOOTER_DATA: FooterData = {
  brandDescription:
    'Creative Marketing Agency & Video Production Studio — Đồng hành cùng thương hiệu Việt tạo dấu ấn thị giác khác biệt và nội dung chuyển đổi cao.',
  copyright: '© 2026 Pocket Media. Bảo lưu mọi quyền.',
  groups: [
    {
      title: 'Dịch vụ',
      links: [
        { label: 'Branding & Logo', href: '#dich-vu' },
        { label: 'Plan Marketing & Social', href: '#dich-vu' },
        { label: 'Quay TVC & TikTok Viral', href: '#dich-vu' },
        { label: 'Thiết kế Website', href: '#dich-vu' },
      ],
    },
    {
      title: 'Khám phá',
      links: [
        { label: 'Dự án tiêu biểu', href: '#du-an' },
        { label: '#POCKETREELS 9:16', href: '#du-an' },
        { label: 'Thuê DJI Osmo Pocket 3', href: '#dji-pocket' },
        { label: 'Quy trình làm việc', href: '#quy-trinh' },
      ],
    },
    {
      title: 'Kết nối',
      links: [
        { label: 'Zalo Tư vấn 24/7', href: 'https://zalo.me/0909888686', external: true },
        { label: 'Facebook Fanpage', href: 'https://www.facebook.com/pocketmedia.vn', external: true },
        { label: 'TikTok @pocketmedia.vn', href: 'https://www.tiktok.com/@pocketmedia.vn', external: true },
        { label: 'Hotline: 0909 888 686', href: 'tel:0909888686' },
      ],
    },
  ],
};
