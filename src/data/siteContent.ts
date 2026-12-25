import caseBrandingImg from '../assets/media/case-branding.avif';
import caseTiktokImg from '../assets/media/case-tiktok.avif';
import caseTvcImg from '../assets/media/case-tvc.avif';
import caseWebsiteImg from '../assets/media/case-website.avif';
import djiPocketImg from '../assets/media/dji-pocket-3.avif';
import djiComboBodyImg from '../assets/media/dji/dji-combo-body.avif';
import djiFiltersLensImg from '../assets/media/dji/dji-filters-lens.avif';
import djiMic2Img from '../assets/media/dji/dji-mic-2.avif';
import djiMountsStorageImg from '../assets/media/dji/dji-mounts-storage.avif';
import djiPowerTripodImg from '../assets/media/dji/dji-power-tripod.avif';
import khangFounderImg from '../assets/media/founders/khang.avif';
import nguyenFounderImg from '../assets/media/founders/nguyen.avif';
import phucFounderImg from '../assets/media/founders/phuc.avif';
import quanFounderImg from '../assets/media/founders/quan.avif';
import heroProductionImg from '../assets/media/hero-production.avif';
import heroStage01Img from '../assets/media/hero-stage-01.avif';
import heroStage02Img from '../assets/media/hero-stage-02.avif';
import heroStage03Img from '../assets/media/hero-stage-03.avif';
import heroStage04Img from '../assets/media/hero-stage-04.avif';
import reel1Img from '../assets/media/reel-1.avif';
import reel2Img from '../assets/media/reel-2.avif';
import reel3Img from '../assets/media/reel-3.avif';
import reel4Img from '../assets/media/reel-4.avif';
import reel5Img from '../assets/media/reel-5.avif';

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
  /** Optional path under /videos/<file>.mp4 (checked against virtual:available-videos) */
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
  /** Optional path under /videos/<file>.mp4 (checked against virtual:available-videos) */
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

export interface DjiAccessoryItem {
  id: string;
  name: string;
  category: string;
  availability: 'included' | 'addon';
  addonPrice?: string;
  description: string;
  specs: string[];
  image: string;
  imageAlt: string;
}

export interface DjiRentalTier {
  id: string;
  name: string;
  durationBadge: string;
  price: string;
  unitLabel: string;
  savingsBadge?: string;
  depositSummary: string;
  highlights: string[];
  recommended?: boolean;
}

export interface DjiAddonRate {
  id: string;
  name: string;
  pricePerDay: string;
  weeklyCap?: string;
  note: string;
}

export interface DjiPolicyItem {
  id: string;
  title: string;
  badge: string;
  summary: string;
  bullets: string[];
  highlight?: boolean;
  iconName: 'id-card' | 'wallet' | 'shield-check' | 'clock' | 'alert-triangle';
}

export interface DjiFaqItem {
  id: string;
  question: string;
  answer: string;
}

export interface DjiSampleClip {
  id: string;
  title: string;
  specLabel: string;
  poster: string;
  posterAlt: string;
  /** Optional path under /videos/<file>.mp4 (checked against virtual:available-videos) */
  videoUrl?: string;
}

export interface DjiRentalHeroData {
  tagline: string;
  headlineTop: string;
  headlineAccent: string;
  headlineOutline: string;
  description: string;
  image: string;
  imageAlt: string;
  quickHighlights: string[];
}

export interface FounderItem {
  id: string;
  name: string;
  role: 'Founder' | 'Co-Founder';
  specialty: string;
  bio: string;
  image: string;
  imageAlt: string;
}

export interface PhilosophyItem {
  id: string;
  number: string;
  title: string;
  description: string;
}

export interface AboutHeroData {
  tagline: string;
  sloganVi: string;
  sloganEn: string;
  description: string;
  highlights: string[];
}

export interface AboutStoryData {
  badge: string;
  title: string;
  lead: string;
  paragraphs: string[];
  pocketEdgeTitle: string;
  pocketEdgeBody: string;
  capabilities: { title: string; detail: string }[];
  image: string;
  imageAlt: string;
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
  /** Optional path under /videos/<file>.mp4 (checked against virtual:available-videos) */
  videoUrl?: string;
}

export const NAV_ITEMS: NavItem[] = [
  { id: 'home', label: 'Trang chủ', href: '/' },
  { id: 'about', label: 'Giới thiệu', href: '/gioi-thieu' },
  { id: 'services', label: 'Dịch vụ', href: '/#services' },
  { id: 'portfolio', label: 'Dự án', href: '/#portfolio' },
  { id: 'dji', label: 'Thuê DJI Pocket', href: '/thue-dji-pocket' },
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
  // Thêm file .mp4 <= 15MB vào public/videos/showreel.mp4 rồi gán videoUrl: '/videos/showreel.mp4'
  videoUrl: undefined,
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
    videoUrl: undefined,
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
    videoUrl: undefined,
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
    // Thêm file .mp4 <= 15MB vào public/videos/reel-01.mp4 rồi cập nhật '/videos/reel-01.mp4'
    videoUrl: undefined,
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
    videoUrl: undefined,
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
    videoUrl: undefined,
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
    videoUrl: undefined,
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
    videoUrl: undefined,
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

// ============================================================================
// R3 — DỮ LIỆU TRANG CHUYÊN BIỆT /thue-dji-pocket
// ============================================================================

export const DJI_RENTAL_HERO: DjiRentalHeroData = {
  tagline: 'DỊCH VỤ CHO THUÊ THIẾT BỊ • POCKET MEDIA TP.HCM',
  headlineTop: 'THUÊ DJI OSMO',
  headlineAccent: 'POCKET 3',
  headlineOutline: 'CREATOR COMBO.',
  description:
    'Trọn bộ máy quay chống rung cảm biến 1-inch kèm DJI Mic 2, Battery Handle và phụ kiện quay dựng chuyên sâu — bảo dưỡng chuẩn studio, giao nhận hỏa tốc nội thành TP.HCM trong 60 phút.',
  image: djiPocketImg,
  imageAlt: 'DJI Osmo Pocket 3 Creator Combo kèm DJI Mic 2 và phụ kiện tại Pocket Media',
  quickHighlights: [
    'Test máy, gimbal & mic kỹ lưỡng trước khi nhận',
    'Giá thuê từ 250.000đ/ngày khi thuê từ 3 ngày',
    'Thủ tục nhanh gọn — CCCD gắn chip / VNeID mức 2',
  ],
};

export const DJI_ACCESSORIES: DjiAccessoryItem[] = [
  {
    id: 'acc-body',
    name: 'Thân máy DJI Osmo Pocket 3 + Màn hình xoay 2"',
    category: 'Thân máy chính',
    availability: 'included',
    description:
      'Cảm biến CMOS 1-inch thu sáng vượt trội, xoay dọc/ngang tức thì 9:16 – 16:9, ActiveTrack 6.0 bám nét khuôn mặt chuẩn xác.',
    specs: ['4K 120fps Slow-Motion', '10-bit D-Log M / HLG', 'Gimbal cơ học 3 trục'],
    image: djiComboBodyImg,
    imageAlt: 'Thân máy DJI Osmo Pocket 3 với màn hình cảm ứng xoay 2 inch',
  },
  {
    id: 'acc-mic2',
    name: 'DJI Mic 2 Không dây + Lọc gió & Nam châm kẹp',
    category: 'Thu âm chuyên nghiệp',
    availability: 'included',
    description:
      'Kết nối Bluetooth trực tiếp không cần đầu thu rời, ghi âm 32-bit float chống vỡ tiếng khi quay phỏng vấn, vlog hoặc sự kiện đông người.',
    specs: ['Chống ồn thông minh', 'Bông lọc gió Deadcat', 'Nam châm kẹp giấu áo'],
    image: djiMic2Img,
    imageAlt: 'Bộ thu âm không dây DJI Mic 2 kèm lọc gió và nam châm kẹp',
  },
  {
    id: 'acc-power-tripod',
    name: 'Battery Handle + Mini Tripod + Dây sạc nhanh PD',
    category: 'Pin & Chân máy',
    availability: 'included',
    description:
      'Tay cầm tích hợp pin dự phòng giúp tăng thêm 62% thời lượng quay, cổng ren 1/4" gắn chắc chắn lên Mini Tripod để quay tĩnh hoặc timelapse.',
    specs: ['Pin mở rộng 950mAh', 'Mini Tripod gọn nhẹ', 'Hỗ trợ sạc nhanh 30W'],
    image: djiPowerTripodImg,
    imageAlt: 'Pin tay cầm Battery Handle và chân máy Mini Tripod cho Osmo Pocket 3',
  },
  {
    id: 'acc-wide-case',
    name: 'Ống kính Góc Rộng Wide-Angle + Hộp chống sốc',
    category: 'Quang học & Bảo vệ',
    availability: 'included',
    description:
      'Ống kính từ tính mở rộng góc nhìn lên 108° (tương đương 15mm) cực hợp quay vlog cầm tay, nội thất và bất động sản; đi kèm hộp bảo vệ chống va đập.',
    specs: ['Ngàm hít nam châm nhanh', 'Góc rộng 108° FOV', 'Hộp Creator Bag chính hãng'],
    image: djiFiltersLensImg,
    imageAlt: 'Ống kính góc rộng nam châm và hộp bảo vệ chống sốc cho DJI Pocket 3',
  },
  {
    id: 'acc-sd-v30',
    name: 'Thẻ nhớ SanDisk Extreme Pro V30 128GB',
    category: 'Lưu trữ tốc độ cao',
    availability: 'included',
    description:
      'Đủ không gian ghi hơn 3 giờ video 4K 60fps 10-bit ổn định không drop frame, đi kèm đầu đọc thẻ USB-C hỗ trợ chép file nhanh ra laptop/iPhone.',
    specs: ['Chuẩn U3 / V30 200MB/s', 'Chép file tại chỗ miễn phí', 'Kèm hộp đựng thẻ'],
    image: djiMountsStorageImg,
    imageAlt: 'Thẻ nhớ tốc độ cao SanDisk Extreme Pro và phụ kiện lưu trữ',
  },
  {
    id: 'acc-nd-filters',
    name: 'Bộ Filter ND16 / ND64 / ND256, CPL & Black Mist 1/4',
    category: 'Filter điện ảnh',
    availability: 'addon',
    addonPrice: '+60.000đ/ngày',
    description:
      'Giữ tốc độ màn trập chuẩn 1/50s – 1/100s khi quay ngoài trời nắng gắt, khử bóng phản chiếu kính (CPL) và làm dịu vùng highlight điện ảnh (Black Mist).',
    specs: ['Nam châm siêu mỏng', 'Không cấn gimbal khi gập', 'Kính quang học phủ Nano'],
    image: djiFiltersLensImg,
    imageAlt: 'Bộ filter nam châm ND, CPL và Black Mist cho DJI Osmo Pocket 3',
  },
  {
    id: 'acc-mounts-v60',
    name: 'Ngàm Ngực / Kẹp Ba Lô / Giác Hút Ô Tô + Thẻ V60 256GB',
    category: 'Ngàm hành động & Lưu trữ Pro',
    availability: 'addon',
    addonPrice: '+50.000đ/ngày',
    description:
      'Gắn chắc chắn lên kính lái xe hơi quay car rolling shot, dây đeo ngực POV chạy bộ/review xe máy hoặc nâng cấp thẻ V60 256GB cho dự án quay cả ngày.',
    specs: ['Giác hút chân không đôi', 'Kẹp xoay 360° Quick-Release', 'Thẻ V60 256GB (tùy chọn)'],
    image: djiMountsStorageImg,
    imageAlt: 'Bộ ngàm gắn ngực, kẹp ba lô, giác hút ô tô và thẻ nhớ V60',
  },
];

export const DJI_RENTAL_TIERS: DjiRentalTier[] = [
  {
    id: 'tier-1day',
    name: 'Gói 1 Ngày',
    durationBadge: '1 Ngày (24h)',
    price: '320.000đ',
    unitLabel: '/ 24 giờ',
    depositSummary: 'Cọc CCCD gắn chip + 2.000.000đ (hoặc phương án linh hoạt)',
    highlights: [
      'Full Creator Combo (Thân máy + Mic 2 + Battery Handle)',
      'Ống kính góc rộng + Mini Tripod + Thẻ 128GB V30',
      'Miễn phí hướng dẫn set màu D-Log M & góc quay cơ bản',
    ],
  },
  {
    id: 'tier-weekend',
    name: 'Gói 2 Ngày Cuối Tuần',
    durationBadge: '2 Ngày (Cuối tuần)',
    price: '580.000đ',
    unitLabel: '/ 48 giờ',
    savingsBadge: 'Tiết kiệm 10%',
    depositSummary: 'Nhận máy tối T6 (sau 19h) miễn phí đêm đầu khi chốt lịch sớm',
    highlights: [
      'Trọn bộ Creator Combo + 01 Pin dự phòng mở rộng',
      'Ưu đãi nhận máy sớm trước ngày quay 2 tiếng (nếu trống lịch)',
      'Hỗ trợ giao & thu hồi tận nơi nội thành TP.HCM',
    ],
    recommended: true,
  },
  {
    id: 'tier-3plus',
    name: 'Gói 3+ Ngày Ekip',
    durationBadge: '3 – 6 Ngày',
    price: '250.000đ',
    unitLabel: '/ ngày',
    savingsBadge: 'Tiết kiệm 22%',
    depositSummary: 'Tổng 3 ngày chỉ 750.000đ • Tặng kèm 01 ngày Filter ND/Mist',
    highlights: [
      'Áp dụng đơn giá 250.000đ/ngày cho toàn bộ kỳ thuê từ 3 ngày',
      'Kèm 02 thẻ nhớ 128GB V30 + Đầu đọc thẻ USB-C tốc độ cao',
      'Ưu tiên đổi máy dự phòng trong 2h nếu phát sinh lỗi kỹ thuật',
    ],
  },
  {
    id: 'tier-week',
    name: 'Gói Thuê Tuần (7 Ngày)',
    durationBadge: '7 Ngày Trọn Tour',
    price: '1.650.000đ',
    unitLabel: '/ 7 ngày',
    savingsBadge: 'Tiết kiệm 26%',
    depositSummary: 'Chỉ ~235.000đ/ngày • Xuất hóa đơn VAT theo yêu cầu doanh nghiệp',
    highlights: [
      'Full Creator Combo + Bộ Filter ND/CPL + Ngàm gắn xe/balo',
      '02 thẻ nhớ V30 128GB + Sạc nhanh 65W + Hộp chống sốc',
      'Hỗ trợ kỹ thuật online 24/7 cho ekip đi tỉnh / công tác',
    ],
  },
];

export const DJI_ADDON_RATES: DjiAddonRate[] = [
  {
    id: 'addon-filter',
    name: 'Bộ Filter ND16/64/256 + CPL + Black Mist 1/4',
    pricePerDay: '60.000đ/ngày',
    weeklyCap: 'Tối đa 250.000đ/tuần',
    note: 'Khuyên dùng khi quay ngoài trời nắng, quay xe hoặc skin-tone mềm mại.',
  },
  {
    id: 'addon-mounts',
    name: 'Combo Ngàm Ngực + Kẹp Ba Lô + Giác Hút Ô Tô',
    pricePerDay: '50.000đ/ngày',
    weeklyCap: 'Tối đa 200.000đ/tuần',
    note: 'Đủ dây an toàn chống rơi khi gắn kính ô tô hoặc xe máy.',
  },
  {
    id: 'addon-sd256',
    name: 'Nâng cấp / Thuê thêm Thẻ nhớ SanDisk V60 256GB',
    pricePerDay: '40.000đ/ngày',
    weeklyCap: 'Tối đa 160.000đ/tuần',
    note: 'Phù hợp quay 4K 120fps liên tục hoặc chuyến đi không có laptop backup.',
  },
  {
    id: 'addon-mic2-second',
    name: 'Thuê thêm Transmitter DJI Mic 2 thứ 2 (Phỏng vấn 2 người)',
    pricePerDay: '80.000đ/ngày',
    weeklyCap: 'Tối đa 350.000đ/tuần',
    note: 'Kết nối đồng thời 2 mic thu song song 2 kênh riêng biệt.',
  },
];

export const DJI_POLICIES: DjiPolicyItem[] = [
  {
    id: 'pol-docs',
    title: 'Giấy tờ cần chuẩn bị',
    badge: 'XÁC MINH NHANH',
    summary: 'Thủ tục tinh gọn trong 5 phút cho cá nhân, freelancer và doanh nghiệp.',
    bullets: [
      'CCCD gắn chip bản gốc (đối chiếu trực tiếp hoặc giữ bản gốc kèm biên nhận) hoặc tài khoản VNeID định danh mức 2.',
      'Cung cấp số điện thoại chính chủ, link Facebook/Zalo cá nhân và địa chỉ lưu trú hiện tại.',
      'Khách hàng doanh nghiệp / agency đặt thuê theo hợp đồng hoặc giấy giới thiệu công ty sẽ được lược giản tiền cọc.',
    ],
    iconName: 'id-card',
  },
  {
    id: 'pol-deposit',
    title: 'Phương án Đặt cọc & Thế chấp Linh hoạt',
    badge: 'LINH HOẠT NHẤT',
    summary: 'Chọn 1 trong 3 hình thức thế chấp phù hợp nhất khi nhận thiết bị.',
    bullets: [
      'Phương án 1: Giữ CCCD gắn chip bản gốc + cọc tiền mặt/chuyển khoản 2.000.000đ (hoàn trả ngay 100% khi kiểm tra trả máy xong).',
      'Phương án 2 (Không giữ giấy tờ): Cọc chuyển khoản/tiền mặt tương đương 80% giá trị combo thiết bị (~11.000.000đ).',
      'Phương án 3 (Thế chấp tài sản): Gửi tài sản tương đương như Laptop/MacBook/iPad hoặc xe máy chính chủ kèm giấy tờ xe (tùy trường hợp xác minh).',
    ],
    highlight: true,
    iconName: 'wallet',
  },
  {
    id: 'pol-inspection',
    title: 'Giao nhận & Kiểm tra Thiết bị 2 Chiều',
    badge: 'MINH BẠCH 100%',
    summary: 'Kiểm tra kỹ thuật cùng nhân viên Pocket Media trước khi ký nhận.',
    bullets: [
      'Test trực tiếp độ mượt gimbal 3 trục, mặt kính lens không trầy xước, màn hình xoay cảm ứng và khả năng thu âm DJI Mic 2.',
      'Quay video ngắn & chụp ảnh check tình trạng ngoại quan + danh sách phụ kiện đính kèm biên bản bàn giao qua Zalo hai bên.',
      'Ship hỏa tốc nội thành TP.HCM (Bình Thạnh, Q1, Q3, Phú Nhuận, Thủ Đức...) phí giao chỉ từ 30.000đ – 50.000đ/chiều.',
    ],
    iconName: 'shield-check',
  },
  {
    id: 'pol-overtime',
    title: 'Thời gian thuê & Chính sách Trễ giờ',
    badge: 'THOẢI MÁI CHỦ ĐỘNG',
    summary: 'Tính tròn 24 giờ cho 1 ngày thuê, hỗ trợ linh hoạt nếu báo trước.',
    bullets: [
      '1 ngày thuê = 24 giờ kể từ thời điểm bàn giao máy thực tế (Ví dụ nhận 09:00 hôm nay, trả trước 09:00 ngày hôm sau).',
      'Miễn phí gia hạn tối đa 60 phút nếu thông báo trước qua Zalo/Hotline ít nhất 2 tiếng trước giờ trả.',
      'Trễ từ 1 – 4 giờ tính phụ thu 50.000đ/giờ; trễ quá 4 giờ tính tròn thành 01 ngày thuê tiếp theo (ưu tiên giữ máy nếu không trùng lịch khách kế tiếp).',
    ],
    iconName: 'clock',
  },
  {
    id: 'pol-damage',
    title: 'Bảo quản & Xử lý Hư hỏng / Mất phụ kiện',
    badge: 'CAM KẾT RÕ RÀNG',
    summary: 'Không sử dụng thiết bị trong môi trường vượt chuẩn kháng nước/va đập.',
    bullets: [
      'DJI Osmo Pocket 3 KHÔNG chống nước — vui lòng không quay dưới mưa lớn hoặc ngâm nước.',
      'Nếu phát sinh trầy xước nhẹ ngoài vỏ không ảnh hưởng quang học/gimbal: miễn phí bỏ qua.',
      'Trường hợp rơi vỡ lens, gãy gimbal, vào nước hoặc mất phụ kiện (lọc gió, nam châm, nắp che, filter...): xử lý theo báo giá linh kiện chính hãng DJI hoặc giá trị phụ kiện niêm yết trên biên bản.',
    ],
    iconName: 'alert-triangle',
  },
];

export const DJI_FAQS: DjiFaqItem[] = [
  {
    id: 'faq-01',
    question: 'Mình chưa từng dùng DJI Osmo Pocket 3 có dễ quay không?',
    answer:
      'Rất dễ. Khi nhận máy, kỹ thuật viên Pocket Media sẽ cài sẵn profile màu đẹp (Normal 10-bit hoặc D-Log M), hướng dẫn cách bật chống rung FPV/Tilt Locked và kết nối DJI Mic 2 chỉ mất 3 phút.',
  },
  {
    id: 'faq-02',
    question: 'Pin Creator Combo quay liên tục được bao lâu?',
    answer:
      'Thân máy quay được khoảng 110–140 phút ở 4K 60fps; gắn thêm Battery Handle (có sẵn trong combo) sẽ tăng lên hơn 3.5 giờ quay liên tục và có thể vừa sạc vừa quay qua cổng USB-C PD.',
  },
  {
    id: 'faq-03',
    question: 'Làm sao để chép video từ máy qua iPhone hoặc Android nhanh nhất?',
    answer:
      'Bạn có thể tải ứng dụng DJI Mimo kết nối Wi-Fi trực tiếp để tải clip 4K về điện thoại ngay tại điểm quay, hoặc dùng đầu đọc thẻ nhớ USB-C (tặng kèm) cắm thẳng vào iPhone 15/16, iPad và Laptop.',
  },
  {
    id: 'faq-04',
    question: 'Mình cần thuê gấp trong ngày hoặc giao tận nơi ở TP.HCM thì sao?',
    answer:
      'Pocket Media hỗ trợ giữ lịch và giao máy hỏa tốc trong 45–60 phút tại khu vực nội thành TP.HCM (từ 07:30 đến 22:00 hàng ngày). Hãy điền form đặt lịch nhanh bên dưới hoặc nhắn Zalo để kiểm tra máy trống ngay.',
  },
  {
    id: 'faq-05',
    question: 'Nếu cần thuê kèm người quay (Camera Operator) bằng DJI Pocket 3 thì chi phí thế nào?',
    answer:
      'Bên cạnh cho thuê thiết bị tự quay, Pocket Media có dịch vụ quay nhanh social/event trọn gói kèm cameraman sử dụng Pocket 3 + hậu kỳ TikTok/Reels hoàn chỉnh. Nhắn ghi chú trong form để nhận báo giá combo.',
  },
];

export const DJI_SAMPLE_CLIPS: DjiSampleClip[] = [
  {
    id: 'clip-01',
    title: 'Quay Event & Streetwear Night Walk — 4K 60fps D-Log M',
    specLabel: '1-INCH CMOS • LOW LIGHT',
    poster: reel3Img,
    posterAlt: 'Khung hình quay đêm 4K bằng DJI Osmo Pocket 3',
    // Thêm file .mp4 <= 15MB vào public/videos/dji-night.mp4 rồi gán '/videos/dji-night.mp4'
    videoUrl: undefined,
  },
  {
    id: 'clip-02',
    title: 'BTS Gimbal Rig & Slow-Motion 120fps — Pocket Studio',
    specLabel: '4K 120FPS • ACTIVE TRACK 6.0',
    poster: reel5Img,
    posterAlt: 'Hậu trường quay slow-motion với DJI Osmo Pocket 3',
    // Thêm file .mp4 <= 15MB vào public/videos/dji-bts.mp4 rồi gán '/videos/dji-bts.mp4'
    videoUrl: undefined,
  },
];

// ============================================================================
// R4 — DỮ LIỆU TRANG GIỚI THIỆU & ĐỘI NGŨ SÁNG LẬP (/gioi-thieu)
// ============================================================================

export const ABOUT_HERO: AboutHeroData = {
  tagline: 'VỀ POCKET MEDIA • CREATIVE STUDIO & GEAR',
  sloganVi: 'Pocket Media - Thương hiệu của bạn, Nằm gọn trong túi.',
  sloganEn: 'Pocket Media - Your brand, One pocket.',
  description:
    'Chúng tôi tin rằng một thương hiệu mạnh không cần hệ thống vận hành cồng kềnh. Pocket Media gom trọn chiến lược Branding, Plan Marketing, quay dựng TVC/TikTok và thiết kế Website vào một đầu mối tinh gọn — nhanh, sắc nét và tối ưu ngân sách thực tế.',
  highlights: [
    'All-in-One Creative Partner cho SME & Startup',
    'Quay dựng Social tốc độ cao chuẩn điện ảnh với DJI Pocket',
    '45+ Chiến dịch thực chiến • 28M+ Lượt xem tự nhiên',
  ],
};

export const ABOUT_STORY: AboutStoryData = {
  badge: 'CÂU CHUYỆN THƯƠNG HIỆU',
  title: 'MỌI BÀI TOÁN THƯƠNG HIỆU — GỌN TRONG MỘT TÚI ÁO.',
  lead: 'Cái tên "Pocket Media" bắt nguồn từ một nguyên tắc đơn giản: thay vì doanh nghiệp phải làm việc rời rạc với 4–5 đơn vị cho Logo, Plan Marketing, Team Quay phim và Team Web, mọi thứ được gói gọn đồng bộ tại Pocket Media.',
  paragraphs: [
    'Khi từng mảnh ghép sáng tạo nằm chung dưới một mái nhà, bộ nhận diện thương hiệu không bị đứt gãy khi lên video TikTok, chiến dịch Social ăn khớp từng nhịp với Website chuyển đổi, và ngân sách của doanh nghiệp không bị đội lên bởi chi phí trung gian.',
    'Không dừng lại ở tư duy chiến lược, Pocket Media sở hữu thế mạnh sản xuất video thực chiến cơ động cao với hệ sinh thái DJI Osmo Pocket 3: triển khai nhanh gọn tại cửa hàng, sự kiện hay phim trường mà vẫn đảm bảo chất lượng khung hình 4K 120fps, chuẩn màu 10-bit và âm thanh sạch chuẩn studio.',
  ],
  pocketEdgeTitle: 'Thế mạnh Thực chiến cùng DJI Pocket',
  pocketEdgeBody:
    'Ekip gọn nhẹ 1–2 người nhưng cho ra thành phẩm chuẩn điện ảnh trong 48–72 giờ, giúp thương hiệu bắt kịp mọi nhịp trend TikTok/Reels với chi phí sản xuất tối ưu nhất.',
  capabilities: [
    {
      title: 'Branding & Định hướng Doanh nghiệp',
      detail: 'Logo, hệ thống nhận diện, bao bì và định vị thương hiệu nhất quán.',
    },
    {
      title: 'Plan Marketing & Social Growth',
      detail: 'Kế hoạch truyền thông theo quý, content pillar và kịch bản tăng trưởng tự nhiên.',
    },
    {
      title: 'Quay dựng Phim & TikTok Viral',
      detail: 'TVC, Event Recap, chuỗi Reels 9:16 hook 3 giây và dịch vụ thuê DJI Pocket 3.',
    },
    {
      title: 'Website Flagship Chuyển đổi',
      detail: 'Thiết kế UI/UX độc quyền, tối ưu tốc độ 60fps và chuẩn SEO bền vững.',
    },
  ],
  image: heroProductionImg,
  imageAlt: 'Không gian sản xuất sáng tạo và thiết bị quay dựng của Pocket Media',
};

export const FOUNDERS: FounderItem[] = [
  {
    id: 'founder-quan',
    name: 'Phan Trung Quân',
    role: 'Founder',
    specialty: 'Brand Strategy & Creative Direction',
    bio: 'Định hướng chiến lược thương hiệu, cấu trúc thông điệp và giám sát tiêu chuẩn sáng tạo xuyên suốt mọi dự án tại Pocket Media.',
    image: quanFounderImg,
    imageAlt: 'Chân dung Phan Trung Quân — Founder tại Pocket Media',
  },
  {
    id: 'founder-phuc',
    name: 'Nguyễn Đức Bảo Phúc',
    role: 'Co-Founder',
    specialty: 'Digital Experience & Marketing Systems',
    bio: 'Phụ trách kiến trúc trải nghiệm số, hệ thống Website flagship và tối ưu hóa phễu chuyển đổi đa kênh cho khách hàng.',
    image: phucFounderImg,
    imageAlt: 'Chân dung Nguyễn Đức Bảo Phúc — Co-Founder tại Pocket Media',
  },
  {
    id: 'founder-khang',
    name: 'Lê Nguyễn Hoàng Khang',
    role: 'Co-Founder',
    specialty: 'Film Production & Visual Storytelling',
    bio: 'Chỉ đạo sản xuất hình ảnh, kỹ thuật quay dựng 4K, màu sắc điện ảnh và vận hành hệ thống thiết bị DJI Osmo Pocket 3.',
    image: khangFounderImg,
    imageAlt: 'Chân dung Lê Nguyễn Hoàng Khang — Co-Founder tại Pocket Media',
  },
  {
    id: 'founder-nguyen',
    name: 'Nguyễn Sĩ Nguyên',
    role: 'Co-Founder',
    specialty: 'Social Growth & Content Operations',
    bio: 'Xây dựng chiến lược nội dung ngắn TikTok/Reels, phát triển kịch bản viral hook 3 giây và điều phối vận hành chiến dịch.',
    image: nguyenFounderImg,
    imageAlt: 'Chân dung Nguyễn Sĩ Nguyên — Co-Founder tại Pocket Media',
  },
];

export const ABOUT_PHILOSOPHIES: PhilosophyItem[] = [
  {
    id: 'phil-01',
    number: '01',
    title: 'Tinh gọn nhưng Không Cắt giảm Chất lượng',
    description:
      'Loại bỏ quy trình rườm rà để dồn toàn bộ nguồn lực vào ý tưởng, khung hình và hiệu quả chuyển đổi cuối cùng.',
  },
  {
    id: 'phil-02',
    number: '02',
    title: 'Đồng bộ từ Chiến lược đến Điểm chạm',
    description:
      'Logo, kịch bản Social, video DJI Pocket và Website cùng nói một ngôn ngữ thương hiệu thống nhất.',
  },
  {
    id: 'phil-03',
    number: '03',
    title: 'Tốc độ Thực chiến & Minh bạch Tuyệt đối',
    description:
      'Cam kết tiến độ theo từng mốc ngày, báo giá rõ ràng từng hạng mục và bàn giao đầy đủ file gốc cho khách hàng.',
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
        { label: 'Branding & Logo', href: '/#services' },
        { label: 'Plan Marketing & Social', href: '/#services' },
        { label: 'Quay TVC & TikTok Viral', href: '/#services' },
        { label: 'Thiết kế Website', href: '/#services' },
      ],
    },
    {
      title: 'Khám phá',
      links: [
        { label: 'Giới thiệu Pocket Media', href: '/gioi-thieu' },
        { label: 'Dự án tiêu biểu', href: '/#portfolio' },
        { label: 'Thuê DJI Osmo Pocket 3', href: '/thue-dji-pocket' },
        { label: 'DJI Pocket Spotlight', href: '/#dji-pocket' },
        { label: 'Quy trình làm việc', href: '/#quy-trinh' },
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
