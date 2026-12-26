import {
  AlertTriangle,
  Aperture,
  ArrowDown,
  ArrowRight,
  ArrowUpRight,
  Calendar,
  Check,
  ChevronDown,
  Clock,
  Copy,
  CreditCard,
  Film,
  IdCard,
  MapPin,
  MessageCircle,
  Mic,
  PackageCheck,
  Phone,
  PlusCircle,
  Send,
  ShieldCheck,
  Sparkles,
  Video,
  Wallet,
} from 'lucide-react';
import { useEffect, useId, useMemo, useRef, useState } from 'react';
import { scrollToHashTarget } from '../lib/scroll';
import { ApertureMotif } from '../components/ui/ApertureMotif';
import { LiquidGlassCard } from '../components/ui/LiquidGlassCard';
import { VideoShowcase } from '../components/ui/VideoShowcase';
import type {
  ContactModalPayload,
  DjiPolicyItem,
  DjiRentalTier,
  DjiSpecBadge,
} from '../data/siteContent';
import {
  CONTACT_CHANNELS,
  DJI_ACCESSORIES,
  DJI_ADDON_RATES,
  DJI_FAQS,
  DJI_POLICIES,
  DJI_RENTAL_HERO,
  DJI_RENTAL_TIERS,
  DJI_SAMPLE_CLIPS,
  DJI_SPEC_BADGES,
} from '../data/siteContent';
import { copyToClipboard } from '../lib/clipboard';
import { gsap, ScrollTrigger, useGSAP } from '../lib/gsap';

export interface DjiRentalPageProps {
  onOpenContact: (payload: ContactModalPayload) => void;
}

type AccessoryFilter = 'all' | 'included' | 'addon';
type DeliveryPreference = 'studio' | 'dongnai-express';

const DEFAULT_DAYS_BY_TIER: Record<string, number> = {
  'tier-6h': 1,
  'tier-1day': 1,
  'tier-3plus': 3,
};

function renderSpecIcon(iconName: DjiSpecBadge['iconName']) {
  switch (iconName) {
    case 'video':
      return <Video className="h-4 w-4 text-[#FFB800]" aria-hidden="true" />;
    case 'aperture':
      return <Aperture className="h-4 w-4 text-[#FF7A00]" aria-hidden="true" />;
    case 'mic':
      return <Mic className="h-4 w-4 text-[#FF5500]" aria-hidden="true" />;
  }
}

function renderPolicyIcon(iconName: DjiPolicyItem['iconName'], isHighlight: boolean) {
  const iconClass = isHighlight ? 'h-5 w-5 text-[#FFB800]' : 'h-5 w-5 text-[#FF7A00]';
  switch (iconName) {
    case 'id-card':
      return <IdCard className={iconClass} aria-hidden="true" />;
    case 'wallet':
      return <Wallet className={iconClass} aria-hidden="true" />;
    case 'shield-check':
      return <ShieldCheck className={iconClass} aria-hidden="true" />;
    case 'clock':
      return <Clock className={iconClass} aria-hidden="true" />;
    case 'alert-triangle':
      return <AlertTriangle className={iconClass} aria-hidden="true" />;
  }
}

const FLOATING_BADGE_POSITIONS = [
  'lg:top-5 lg:left-5',
  'lg:top-5 lg:right-5',
  'lg:right-5 lg:bottom-5',
] as const;

export function DjiRentalPage({ onOpenContact }: DjiRentalPageProps) {
  const pageRef = useRef<HTMLDivElement>(null);
  const bookingSectionId = useId();

  const [accessoryFilter, setAccessoryFilter] = useState<AccessoryFilter>('all');
  const [openFaqId, setOpenFaqId] = useState<string>(DJI_FAQS[0]?.id ?? '');

  // Quick booking form state
  const defaultTier =
    DJI_RENTAL_TIERS.find((tier) => tier.recommended) ?? DJI_RENTAL_TIERS[0];
  const [selectedTierId, setSelectedTierId] = useState<string>(
    defaultTier?.id ?? 'tier-1day',
  );
  const [rentalDays, setRentalDays] = useState<number>(
    DEFAULT_DAYS_BY_TIER[defaultTier?.id ?? 'tier-1day'] ?? 1,
  );
  const [pickupDate, setPickupDate] = useState<string>('');
  const [selectedAddonIds, setSelectedAddonIds] = useState<string[]>([]);
  const [customerName, setCustomerName] = useState<string>('');
  const [customerPhone, setCustomerPhone] = useState<string>('');
  const [deliveryMethod, setDeliveryMethod] = useState<DeliveryPreference>('studio');
  const [bookingNotes, setBookingNotes] = useState<string>('');
  const [copyStatus, setCopyStatus] = useState<'idle' | 'copied' | 'fallback'>('idle');

  const filteredAccessories = useMemo(() => {
    if (accessoryFilter === 'all') return DJI_ACCESSORIES;
    return DJI_ACCESSORIES.filter((item) => item.availability === accessoryFilter);
  }, [accessoryFilter]);

  const includedCount = useMemo(
    () => DJI_ACCESSORIES.filter((item) => item.availability === 'included').length,
    [],
  );
  const addonCount = useMemo(
    () => DJI_ACCESSORIES.filter((item) => item.availability === 'addon').length,
    [],
  );

  const activeTier = useMemo<DjiRentalTier | undefined>(
    () => DJI_RENTAL_TIERS.find((tier) => tier.id === selectedTierId) ?? DJI_RENTAL_TIERS[0],
    [selectedTierId],
  );

  useEffect(() => {
    const rafId = requestAnimationFrame(() => {
      ScrollTrigger.refresh();
    });
    return () => cancelAnimationFrame(rafId);
  }, [accessoryFilter, openFaqId]);

  useGSAP(
    () => {
      const root = pageRef.current;
      if (!root) return;

      const mm = gsap.matchMedia();
      mm.add('(prefers-reduced-motion: no-preference)', () => {
        gsap.from('.dji-hero-stagger', {
          y: 22,
          opacity: 0,
          duration: 0.65,
          stagger: 0.08,
          ease: 'power3.out',
          clearProps: 'transform,opacity',
        });

        gsap.from('.dji-tier-card', {
          y: 26,
          opacity: 0,
          duration: 0.65,
          stagger: 0.08,
          ease: 'power3.out',
          clearProps: 'transform,opacity',
          scrollTrigger: {
            trigger: '.dji-tiers-grid',
            start: 'top 86%',
            once: true,
          },
        });

        gsap.from('.dji-policy-card', {
          y: 24,
          opacity: 0,
          duration: 0.6,
          stagger: 0.07,
          ease: 'power3.out',
          clearProps: 'transform,opacity',
          scrollTrigger: {
            trigger: '.dji-policies-grid',
            start: 'top 88%',
            once: true,
          },
        });
      });
    },
    { scope: pageRef },
  );

  const handleSelectTierAndScroll = (tier: DjiRentalTier) => {
    setSelectedTierId(tier.id);
    setRentalDays(DEFAULT_DAYS_BY_TIER[tier.id] ?? 1);
    setCopyStatus('idle');
    scrollToHashTarget('dat-thue');
  };

  const toggleAddon = (addonId: string) => {
    setSelectedAddonIds((prev) =>
      prev.includes(addonId)
        ? prev.filter((id) => id !== addonId)
        : [...prev, addonId],
    );
    if (copyStatus !== 'idle') setCopyStatus('idle');
  };

  const selectedAddons = useMemo(
    () => DJI_ADDON_RATES.filter((addon) => selectedAddonIds.includes(addon.id)),
    [selectedAddonIds],
  );

  const bookingSummaryText = useMemo(() => {
    const tierLabel = activeTier
      ? `${activeTier.name} (${activeTier.price} ${activeTier.unitLabel})`
      : 'Gói tiêu chuẩn';
    const durationSummary =
      selectedTierId === 'tier-6h' && rentalDays === 1
        ? '1 ca (6 tiếng)'
        : `${rentalDays} ngày`;
    const addonNames =
      selectedAddons.length > 0
        ? selectedAddons.map((addon) => `${addon.name} (${addon.pricePerDay})`).join('; ')
        : 'Không thuê thêm phụ kiện lẻ';
    const deliveryLabel =
      deliveryMethod === 'studio'
        ? 'Nhận & test máy trực tiếp tại Studio (Phường Trấn Biên, Thành phố Đồng Nai)'
        : 'Giao nhận tận nơi tại Đồng Nai (Phường Trấn Biên và khu vực lân cận)';
    const cleanDate = pickupDate.trim() || 'Trao đổi trực tiếp để giữ lịch trống';
    const cleanName = customerName.trim() || 'Khách hàng đặt lịch qua website';
    const cleanPhone = customerPhone.trim() || 'Liên hệ qua Zalo/Messenger';
    const cleanNotes =
      bookingNotes.trim() || 'Cần tư vấn kiểm tra lịch máy trống và phương án đặt cọc phù hợp.';

    return [
      '[POCKET MEDIA — ĐẶT THUÊ DJI OSMO POCKET 4 PRO]',
      `• Gói thuê: ${tierLabel}`,
      `• Thời lượng dự kiến: ${durationSummary}`,
      `• Ngày nhận máy dự kiến: ${cleanDate}`,
      `• Phụ kiện thuê thêm: ${addonNames}`,
      `• Hình thức giao nhận: ${deliveryLabel}`,
      `• Khách hàng: ${cleanName}`,
      `• SĐT / Zalo: ${cleanPhone}`,
      `• Ghi chú: ${cleanNotes}`,
    ].join('\n');
  }, [
    activeTier,
    bookingNotes,
    customerName,
    customerPhone,
    deliveryMethod,
    pickupDate,
    rentalDays,
    selectedAddons,
    selectedTierId,
  ]);

  const handleCopyBooking = () => {
    void copyToClipboard(bookingSummaryText).then((copied) => {
      setCopyStatus(copied ? 'copied' : 'fallback');
    });
  };

  const handleOpenExternalWithCopy = (url: string) => {
    window.open(url, '_blank', 'noopener,noreferrer');
    void copyToClipboard(bookingSummaryText).then((copied) => {
      setCopyStatus(copied ? 'copied' : 'fallback');
    });
  };

  const handleOpenDetailedContactModal = () => {
    onOpenContact({
      mode: 'dji-rental',
      subjectLabel: `Đặt thuê DJI Osmo Pocket 4 Pro — ${activeTier?.name ?? 'Vlog Combo'}`,
      prefillMessage: bookingSummaryText,
    });
  };

  return (
    <div ref={pageRef} className="bg-[#050505] text-white">
      {/* 1. Product Hero Section */}
      <section className="relative overflow-hidden pt-28 pb-16 sm:pt-36 sm:pb-24">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 overflow-hidden"
        >
          <div
            className="absolute -top-24 left-1/2 h-[540px] w-[780px] -translate-x-1/2 rounded-full opacity-35 blur-[130px]"
            style={{
              background:
                'radial-gradient(circle, rgba(255,184,0,0.45) 0%, rgba(255,77,0,0.28) 46%, transparent 74%)',
            }}
          />
          <div className="absolute top-28 right-8 hidden opacity-25 xl:block">
            <ApertureMotif variant="ring" size={220} />
          </div>
        </div>

        <div className="relative z-10 mx-auto max-w-7xl px-4 sm:px-6">
          <div className="grid grid-cols-1 items-center gap-10 lg:grid-cols-12 lg:gap-10">
            {/* Left Copy */}
            <div className="lg:col-span-6">
              <div className="dji-hero-stagger mb-5 inline-flex max-w-full items-center gap-2 rounded-full border border-[#FF7A00]/35 bg-[#120D0A]/85 px-3.5 py-1.5 text-center text-[11px] leading-snug font-semibold tracking-[0.12em] whitespace-normal text-[#FFB800] uppercase sm:px-4 sm:text-xs sm:tracking-[0.16em] sm:whitespace-nowrap">
                <span
                  className="h-2 w-2 shrink-0 rounded-full bg-[#FF5500] shadow-[0_0_10px_#FF5500]"
                  aria-hidden="true"
                />
                <span>{DJI_RENTAL_HERO.tagline}</span>
              </div>

              <h1 className="dji-hero-stagger font-display text-4xl leading-[1.02] font-extrabold tracking-tight uppercase sm:text-6xl xl:text-[4.25rem]">
                <span className="block text-white">{DJI_RENTAL_HERO.headlineTop}</span>
                <span className="text-brand-gradient block">{DJI_RENTAL_HERO.headlineAccent}</span>
                <span className="text-outline block">{DJI_RENTAL_HERO.headlineOutline}</span>
              </h1>

              <p className="dji-hero-stagger mt-5 max-w-xl text-sm leading-relaxed text-zinc-300 sm:text-base">
                {DJI_RENTAL_HERO.description}
              </p>

              <ul className="dji-hero-stagger mt-6 space-y-2.5">
                {DJI_RENTAL_HERO.quickHighlights.map((item) => (
                  <li
                    key={item}
                    className="flex items-start gap-2.5 text-sm text-zinc-200"
                  >
                    <span className="mt-0.5 inline-flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-[#FF5500]/18 text-[#FFB800]">
                      <Check className="h-3.5 w-3.5" aria-hidden="true" />
                    </span>
                    <span>{item}</span>
                  </li>
                ))}
              </ul>

              <div className="dji-hero-stagger mt-8 flex flex-wrap items-center gap-3.5">
                <button
                  type="button"
                  onClick={() => scrollToHashTarget('dat-thue')}
                  className="bg-brand-gradient inline-flex min-h-[48px] cursor-pointer items-center gap-2 rounded-full px-6 text-sm font-bold tracking-wide text-[#050505] shadow-[0_8px_30px_-4px_rgba(255,106,0,0.52)] transition-[filter,transform] hover:brightness-110 active:scale-[0.98]"
                >
                  <span>Đặt lịch thuê nhanh</span>
                  <ArrowRight className="h-4 w-4 shrink-0" aria-hidden="true" />
                </button>

                <button
                  type="button"
                  onClick={() => scrollToHashTarget('bang-gia')}
                  className="inline-flex min-h-[48px] cursor-pointer items-center gap-2 rounded-full border border-white/15 bg-white/5 px-6 text-sm font-semibold text-white transition-colors hover:border-[#FF7A00]/65 hover:bg-white/10"
                >
                  <span>Xem bảng giá</span>
                  <ArrowDown className="h-4 w-4 shrink-0 text-[#FFB800]" aria-hidden="true" />
                </button>
              </div>
            </div>

            {/* Right Product Stage + Selective Liquid Glass Spec Badges */}
            <div className="dji-hero-stagger lg:col-span-6">
              <div className="relative overflow-hidden rounded-3xl border border-white/10 bg-[#09090B] shadow-[0_24px_80px_rgba(0,0,0,0.7)]">
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_50%_45%,rgba(255,122,0,0.18),transparent_65%)]"
                />

                <div className="relative aspect-[16/11] w-full overflow-hidden sm:aspect-[16/10]">
                  <img
                    src={DJI_RENTAL_HERO.image}
                    alt={DJI_RENTAL_HERO.imageAlt}
                    className="h-full w-full object-cover object-center"
                  />
                  <div
                    aria-hidden="true"
                    className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#050505]/75 via-transparent to-[#050505]/30"
                  />
                </div>

                {/* Desktop Floating Liquid Glass Spec Badges */}
                <div className="pointer-events-none absolute inset-0 hidden lg:block">
                  {DJI_SPEC_BADGES.slice(0, 3).map((badge, index) => (
                    <div
                      key={badge.id}
                      className={`pointer-events-auto absolute max-w-[235px] ${
                        FLOATING_BADGE_POSITIONS[index] ?? 'lg:bottom-5 lg:left-5'
                      }`}
                    >
                      <LiquidGlassCard
                        as="div"
                        variant={index === 1 ? 'regular' : 'clear'}
                        className="rounded-2xl"
                        contentClassName="flex items-start gap-2.5 p-3"
                      >
                        <span className="mt-0.5 inline-flex h-8 w-8 shrink-0 items-center justify-center rounded-xl border border-[#FF7A00]/35 bg-[#FF5500]/15">
                          {renderSpecIcon(badge.iconName)}
                        </span>
                        <div className="min-w-0">
                          <p className="text-xs font-bold text-white">{badge.label}</p>
                          <p className="mt-0.5 text-[11px] leading-snug text-zinc-300">
                            {badge.detail}
                          </p>
                        </div>
                      </LiquidGlassCard>
                    </div>
                  ))}
                </div>

                {/* Mobile & Tablet Spec Strip */}
                <div className="grid grid-cols-1 gap-3 border-t border-white/10 bg-[#09090B]/95 p-4 sm:grid-cols-3 lg:hidden">
                  {DJI_SPEC_BADGES.map((badge, index) => (
                    <LiquidGlassCard
                      key={badge.id}
                      as="div"
                      variant={index === 1 ? 'regular' : 'clear'}
                      className="rounded-2xl"
                      contentClassName="flex items-start gap-2.5 p-3"
                    >
                      <span className="mt-0.5 inline-flex h-8 w-8 shrink-0 items-center justify-center rounded-xl border border-[#FF7A00]/35 bg-[#FF5500]/15">
                        {renderSpecIcon(badge.iconName)}
                      </span>
                      <div className="min-w-0">
                        <p className="text-xs font-bold text-white">{badge.label}</p>
                        <p className="mt-0.5 text-[11px] leading-snug text-[#A1A1AA]">
                          {badge.detail}
                        </p>
                      </div>
                    </LiquidGlassCard>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 2. Combo & Accessories Breakdown */}
      <section
        id="phu-kien"
        className="scroll-mt-28 border-t border-white/10 bg-[#08080A] py-20 sm:py-24"
      >
        <div className="mx-auto max-w-7xl px-4 sm:px-6">
          <div className="flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
            <div className="max-w-2xl">
              <div className="mb-3.5 inline-flex items-center gap-2 rounded-full border border-white/10 bg-[#0E0E11] px-3.5 py-1.5 text-[11px] font-semibold tracking-[0.14em] text-[#FFB800] uppercase">
                <PackageCheck className="h-3.5 w-3.5 text-[#FF5500]" aria-hidden="true" />
                <span>CHI TIẾT COMBO &amp; PHỤ KIỆN ĐI KÈM</span>
              </div>

              <h2 className="font-display text-3xl leading-[1.05] font-extrabold tracking-tight text-white uppercase sm:text-5xl">
                ĐẦY ĐỦ TRONG TÚI —{' '}
                <span className="text-brand-gradient">SẴN SÀNG BẤM MÁY</span>
              </h2>
              <p className="mt-3 text-sm leading-relaxed text-[#A1A1AA] sm:text-base">
                Phân biệt minh bạch giữa trang bị tiêu chuẩn có sẵn trong mọi gói Vlog Combo (7 món)
                và các nhóm phụ kiện chuyên sâu có thể thuê thêm lẻ theo nhu cầu quay.
              </p>
            </div>

            {/* Lightweight Filter Pills */}
            <div
              role="group"
              aria-label="Lọc phụ kiện theo tình trạng gói"
              className="flex flex-wrap items-center gap-2"
            >
              <button
                type="button"
                aria-pressed={accessoryFilter === 'all'}
                onClick={() => setAccessoryFilter('all')}
                className={`tnum min-h-[44px] cursor-pointer rounded-full px-4 text-xs font-bold tracking-wide uppercase transition-colors ${
                  accessoryFilter === 'all'
                    ? 'bg-brand-gradient text-[#050505]'
                    : 'border border-white/12 bg-[#0E0E11] text-zinc-300 hover:border-[#FF7A00]/50 hover:text-white'
                }`}
              >
                Tất cả ({DJI_ACCESSORIES.length})
              </button>
              <button
                type="button"
                aria-pressed={accessoryFilter === 'included'}
                onClick={() => setAccessoryFilter('included')}
                className={`tnum min-h-[44px] cursor-pointer rounded-full px-4 text-xs font-bold tracking-wide uppercase transition-colors ${
                  accessoryFilter === 'included'
                    ? 'bg-brand-gradient text-[#050505]'
                    : 'border border-white/12 bg-[#0E0E11] text-zinc-300 hover:border-[#FF7A00]/50 hover:text-white'
                }`}
              >
                Có sẵn trong Combo ({includedCount})
              </button>
              <button
                type="button"
                aria-pressed={accessoryFilter === 'addon'}
                onClick={() => setAccessoryFilter('addon')}
                className={`tnum min-h-[44px] cursor-pointer rounded-full px-4 text-xs font-bold tracking-wide uppercase transition-colors ${
                  accessoryFilter === 'addon'
                    ? 'bg-brand-gradient text-[#050505]'
                    : 'border border-white/12 bg-[#0E0E11] text-zinc-300 hover:border-[#FF7A00]/50 hover:text-white'
                }`}
              >
                Thuê thêm lẻ ({addonCount})
              </button>
            </div>
          </div>

          <div className="mt-10 grid grid-cols-1 gap-5 md:grid-cols-2 lg:grid-cols-3 lg:gap-6">
            {filteredAccessories.map((item) => {
              const isIncluded = item.availability === 'included';

              return (
                <article
                  key={item.id}
                  className="card-surface flex h-full flex-col overflow-hidden rounded-3xl"
                >
                  <div className="relative aspect-[16/10] w-full overflow-hidden border-b border-white/8 bg-[#121216]">
                    <img
                      src={item.image}
                      alt={item.imageAlt}
                      loading="lazy"
                      className="h-full w-full object-cover object-center"
                    />
                    <div
                      aria-hidden="true"
                      className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#0E0E11] via-transparent to-transparent opacity-70"
                    />

                    {/* Availability Badge */}
                    <div className="absolute top-3.5 left-3.5 right-3.5 flex flex-wrap items-center justify-between gap-2">
                      {isIncluded ? (
                        <span className="inline-flex items-center gap-1.5 rounded-full border border-emerald-400/35 bg-[#050505]/85 px-3 py-1 text-[11px] font-bold tracking-wide text-emerald-300 uppercase">
                          <Check className="h-3.5 w-3.5 text-emerald-400" aria-hidden="true" />
                          <span>Có sẵn trong Combo</span>
                        </span>
                      ) : (
                        <span className="inline-flex items-center gap-1.5 rounded-full border border-[#FFB800]/45 bg-[#050505]/85 px-3 py-1 text-[11px] font-bold tracking-wide text-[#FFB800] uppercase">
                          <PlusCircle className="h-3.5 w-3.5" aria-hidden="true" />
                          <span>Thuê thêm lẻ</span>
                        </span>
                      )}

                      {item.addonPrice && (
                        <span className="tnum rounded-full border border-[#FF7A00]/45 bg-[#FF5500]/20 px-2.5 py-1 text-[11px] font-bold text-white">
                          {item.addonPrice}
                        </span>
                      )}
                    </div>
                  </div>

                  <div className="flex flex-1 flex-col justify-between p-5 sm:p-6">
                    <div>
                      <p className="text-[11px] font-bold tracking-[0.16em] text-[#FF7A00] uppercase">
                        {item.category}
                      </p>
                      <h3 className="mt-1.5 text-lg font-bold leading-snug text-white">
                        {item.name}
                      </h3>
                      <p className="mt-2.5 text-sm leading-relaxed text-[#A1A1AA]">
                        {item.description}
                      </p>
                    </div>

                    <div className="mt-5 flex flex-wrap gap-1.5 border-t border-white/8 pt-4">
                      {item.specs.map((spec) => (
                        <span
                          key={spec}
                          className="rounded-full border border-white/10 bg-[#141418] px-2.5 py-1 text-[11px] font-medium text-zinc-200"
                        >
                          {spec}
                        </span>
                      ))}
                    </div>
                  </div>
                </article>
              );
            })}
          </div>
        </div>
      </section>

      {/* 3. Detailed Pricing Tiers + Add-on Rate Table */}
      <section
        id="bang-gia"
        className="scroll-mt-28 border-t border-white/10 bg-[#050505] py-20 sm:py-24"
      >
        <div className="mx-auto max-w-7xl px-4 sm:px-6">
          <div className="flex flex-col gap-5 lg:flex-row lg:items-end lg:justify-between">
            <div className="max-w-2xl">
              <div className="mb-3.5 inline-flex items-center gap-2 rounded-full border border-white/10 bg-[#0E0E11] px-3.5 py-1.5 text-[11px] font-semibold tracking-[0.14em] text-[#FFB800] uppercase">
                <CreditCard className="h-3.5 w-3.5 text-[#FF5500]" aria-hidden="true" />
                <span>BẢNG GIÁ THUÊ CHI TIẾT</span>
              </div>

              <h2 className="font-display text-3xl leading-[1.05] font-extrabold tracking-tight text-white uppercase sm:text-5xl">
                ƯU ĐÃI TĂNG DẦN THEO{' '}
                <span className="text-brand-gradient">SỐ NGÀY THUÊ</span>
              </h2>
            </div>

            <p className="max-w-md text-sm leading-relaxed text-[#A1A1AA] sm:text-base">
              Mọi gói đều sử dụng full bộ DJI Osmo Pocket 4 Pro Vlog Combo chính hãng (kèm Fill
              Light, DJI Mic Mini 2 Transmitter, Osmo FrameTap, Osmo Mini Tripod, Carrying Bag &amp;
              tay cầm pin TELESIN 5000mAh). Bấm chọn gói bất kỳ để tính lịch thuê nhanh ở bên dưới.
            </p>
          </div>

          {/* 3-Column Responsive Tier Cards */}
          <div className="dji-tiers-grid mt-10 grid grid-cols-1 gap-5 md:grid-cols-2 lg:grid-cols-3">
            {DJI_RENTAL_TIERS.map((tier) => {
              const isSelected = selectedTierId === tier.id;
              const tierContent = (
                <div className="flex h-full flex-col justify-between gap-5">
                  <div>
                    <div className="flex flex-wrap items-center justify-between gap-2">
                      <span className="tnum inline-flex items-center rounded-full border border-white/12 bg-white/5 px-3 py-1 text-[11px] font-semibold tracking-wider text-zinc-200 uppercase">
                        {tier.durationBadge}
                      </span>

                      {tier.recommended ? (
                        <span className="bg-brand-gradient inline-flex items-center gap-1 rounded-full px-2.5 py-1 text-[11px] font-bold text-[#050505]">
                          <Sparkles className="h-3 w-3" aria-hidden="true" />
                          <span>Phổ biến</span>
                        </span>
                      ) : tier.savingsBadge ? (
                        <span className="tnum rounded-full border border-[#FF7A00]/40 bg-[#FF5500]/15 px-2.5 py-1 text-[11px] font-bold text-[#FFB800]">
                          {tier.savingsBadge}
                        </span>
                      ) : null}
                    </div>

                    <h3 className="mt-4 font-display text-2xl font-extrabold tracking-wide text-white uppercase">
                      {tier.name}
                    </h3>

                    <div className="mt-3 flex flex-wrap items-baseline gap-1.5">
                      <span className="tnum text-brand-gradient font-display text-4xl font-extrabold tracking-tight">
                        {tier.price}
                      </span>
                      <span className="text-xs font-medium text-[#A1A1AA]">{tier.unitLabel}</span>
                    </div>

                    {tier.savingsBadge && tier.recommended && (
                      <p className="tnum mt-1.5 text-xs font-bold text-[#FFB800]">
                        {tier.savingsBadge} so với thuê lẻ từng ngày
                      </p>
                    )}

                    <p className="mt-2.5 text-xs leading-relaxed text-[#A1A1AA]">
                      {tier.depositSummary}
                    </p>

                    <div className="my-4 h-px w-full bg-white/10" aria-hidden="true" />

                    <ul className="space-y-2.5">
                      {tier.highlights.map((bullet) => (
                        <li
                          key={bullet}
                          className="flex items-start gap-2 text-xs leading-relaxed text-zinc-200 sm:text-sm"
                        >
                          <span className="mt-0.5 inline-flex h-4 w-4 shrink-0 items-center justify-center rounded-full bg-[#FF5500]/20 text-[#FFB800]">
                            <Check className="h-3 w-3" aria-hidden="true" />
                          </span>
                          <span>{bullet}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  <button
                    type="button"
                    onClick={() => handleSelectTierAndScroll(tier)}
                    className={
                      tier.recommended || isSelected
                        ? 'bg-brand-gradient inline-flex min-h-[46px] w-full cursor-pointer items-center justify-center gap-2 rounded-full px-5 text-sm font-bold text-[#050505] transition-[filter,transform] hover:brightness-110 active:scale-[0.98]'
                        : 'inline-flex min-h-[46px] w-full cursor-pointer items-center justify-center gap-2 rounded-full border border-white/15 bg-white/5 px-5 text-sm font-bold text-white transition-colors hover:border-[#FF7A00]/70 hover:bg-[#FF5500]/15'
                    }
                  >
                    <span>{isSelected ? 'Đang chọn gói này →' : 'Chọn gói này →'}</span>
                  </button>
                </div>
              );

              if (tier.recommended) {
                return (
                  <LiquidGlassCard
                    key={tier.id}
                    as="article"
                    variant="accent"
                    className="dji-tier-card rounded-3xl"
                    contentClassName="h-full p-6"
                  >
                    {tierContent}
                  </LiquidGlassCard>
                );
              }

              return (
                <article
                  key={tier.id}
                  className={`dji-tier-card card-surface rounded-3xl p-6 ${
                    isSelected ? 'border-[#FF7A00]/70' : ''
                  }`}
                >
                  {tierContent}
                </article>
              );
            })}
          </div>

          {/* Optional Add-on Rates Table */}
          <div className="mt-10 rounded-3xl border border-white/10 bg-[#0E0E11] p-5 sm:p-7">
            <div className="flex flex-col justify-between gap-3 border-b border-white/10 pb-4 sm:flex-row sm:items-center">
              <div>
                <h3 className="font-display text-xl font-bold tracking-wide text-white uppercase sm:text-2xl">
                  BẢNG GIÁ PHỤ KIỆN THUÊ THÊM LẺ
                </h3>
                <p className="mt-1 text-xs text-[#A1A1AA] sm:text-sm">
                  Áp dụng trần giá tuần siêu tiết kiệm khi thuê dài ngày — bấm để tick sẵn vào đơn đặt lịch.
                </p>
              </div>
              <span className="tnum inline-flex self-start rounded-full border border-[#FF7A00]/35 bg-[#FF5500]/12 px-3 py-1 text-xs font-semibold text-[#FFB800] sm:self-auto">
                {selectedAddonIds.length} phụ kiện đã chọn
              </span>
            </div>

            <div className="mt-5 grid grid-cols-1 gap-4 md:grid-cols-2">
              {DJI_ADDON_RATES.map((addon) => {
                const checked = selectedAddonIds.includes(addon.id);
                return (
                  <div
                    key={addon.id}
                    className={`flex flex-col justify-between gap-3 rounded-2xl border p-4 transition-colors ${
                      checked
                        ? 'border-[#FF7A00]/65 bg-[#FF5500]/10'
                        : 'border-white/8 bg-[#141418]/80'
                    }`}
                  >
                    <div className="flex items-start justify-between gap-3">
                      <div className="min-w-0">
                        <p className="text-sm font-bold text-white">{addon.name}</p>
                        <p className="mt-1 text-xs leading-relaxed text-[#A1A1AA]">{addon.note}</p>
                      </div>
                      <div className="shrink-0 text-right">
                        <p className="tnum text-sm font-extrabold text-[#FFB800]">
                          {addon.pricePerDay}
                        </p>
                        {addon.weeklyCap && (
                          <p className="tnum mt-0.5 text-[11px] text-zinc-400">
                            {addon.weeklyCap}
                          </p>
                        )}
                      </div>
                    </div>

                    <button
                      type="button"
                      onClick={() => toggleAddon(addon.id)}
                      aria-pressed={checked}
                      className={`inline-flex min-h-[44px] w-fit cursor-pointer items-center gap-1.5 rounded-full px-3.5 text-xs font-bold transition-colors ${
                        checked
                          ? 'bg-brand-gradient text-[#050505]'
                          : 'border border-white/15 bg-white/5 text-zinc-200 hover:border-[#FF7A00]/60 hover:text-white'
                      }`}
                    >
                      {checked ? (
                        <>
                          <Check className="h-3.5 w-3.5" aria-hidden="true" />
                          <span>Đã thêm vào đơn</span>
                        </>
                      ) : (
                        <>
                          <PlusCircle className="h-3.5 w-3.5 text-[#FFB800]" aria-hidden="true" />
                          <span>Thêm vào đơn thuê</span>
                        </>
                      )}
                    </button>
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      </section>

      {/* 4. Sample Clips Showcase (VideoShowcase with .avif poster fallback) */}
      <section className="border-t border-white/10 bg-[#08080A] py-20 sm:py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6">
          <div className="mb-10 flex flex-col gap-4 lg:flex-row lg:items-end lg:justify-between">
            <div>
              <div className="mb-3.5 inline-flex items-center gap-2 rounded-full border border-white/10 bg-[#0E0E11] px-3.5 py-1.5 text-[11px] font-semibold tracking-[0.14em] text-[#FFB800] uppercase">
                <Film className="h-3.5 w-3.5 text-[#FF5500]" aria-hidden="true" />
                <span>VIDEO MẪU THỰC CHIẾN</span>
              </div>

              <h2 className="font-display text-3xl leading-[1.05] font-extrabold tracking-tight text-white uppercase sm:text-5xl">
                CHẤT LƯỢNG <span className="text-brand-gradient">1-INCH CMOS</span> THỰC TẾ
              </h2>
            </div>

            <p className="max-w-md text-sm leading-relaxed text-[#A1A1AA] sm:text-base">
              Khả năng giữ chi tiết vùng tối ban đêm và chống rung 3 trục giúp khung hình cầm tay
              mượt như slider chuyên dụng.
            </p>
          </div>

          <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
            {DJI_SAMPLE_CLIPS.map((clip) => (
              <article
                key={clip.id}
                className="card-surface overflow-hidden rounded-3xl p-4 sm:p-5"
              >
                <VideoShowcase
                  src={clip.videoUrl}
                  poster={clip.poster}
                  posterAlt={clip.posterAlt}
                  title={clip.title}
                  badgeLabel={clip.specLabel}
                  aspectClass="aspect-video"
                />
                <div className="mt-4 flex flex-wrap items-center justify-between gap-2 px-1">
                  <h3 className="text-base font-bold text-white sm:text-lg">{clip.title}</h3>
                  <span className="rounded-full border border-[#FF7A00]/35 bg-[#FF5500]/12 px-3 py-1 text-[11px] font-bold tracking-wider text-[#FFB800] uppercase">
                    {clip.specLabel}
                  </span>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* 5. Rental Policies & Collateral Terms */}
      <section
        id="chinh-sach"
        className="scroll-mt-28 border-t border-white/10 bg-[#050505] py-20 sm:py-24"
      >
        <div className="mx-auto max-w-7xl px-4 sm:px-6">
          <div className="max-w-2xl">
            <div className="mb-3.5 inline-flex items-center gap-2 rounded-full border border-white/10 bg-[#0E0E11] px-3.5 py-1.5 text-[11px] font-semibold tracking-[0.14em] text-[#FFB800] uppercase">
              <ShieldCheck className="h-3.5 w-3.5 text-[#FF5500]" aria-hidden="true" />
              <span>ĐIỀU KHOẢN THUÊ &amp; CHÍNH SÁCH THẾ CHẤP</span>
            </div>

            <h2 className="font-display text-3xl leading-[1.05] font-extrabold tracking-tight text-white uppercase sm:text-5xl">
              THỦ TỤC <span className="text-brand-gradient">MINH BẠCH</span> — NHẬN MÁY TRONG 5 PHÚT
            </h2>
            <p className="mt-3 text-sm leading-relaxed text-[#A1A1AA] sm:text-base">
              Quy trình kiểm tra 2 chiều có biên bản và video đối chiếu rõ ràng, hỗ trợ phương án đặt
              cọc linh hoạt cho cá nhân, freelancer lẫn doanh nghiệp.
            </p>
          </div>

          <div className="dji-policies-grid mt-10 grid grid-cols-1 gap-5 md:grid-cols-2 lg:grid-cols-3">
            {DJI_POLICIES.map((policy) => {
              const isHighlight = Boolean(policy.highlight);

              const policyContent = (
                <div className="flex h-full flex-col justify-between">
                  <div>
                    <div className="flex items-center justify-between gap-3">
                      <span
                        className={`inline-flex h-11 w-11 items-center justify-center rounded-2xl border ${
                          isHighlight
                            ? 'border-[#FFB800]/45 bg-[#FF5500]/20'
                            : 'border-white/12 bg-[#141418]'
                        }`}
                      >
                        {renderPolicyIcon(policy.iconName, isHighlight)}
                      </span>

                      <span
                        className={`rounded-full px-3 py-1 text-[11px] font-bold tracking-wider uppercase ${
                          isHighlight
                            ? 'bg-brand-gradient text-[#050505]'
                            : 'border border-white/12 bg-white/5 text-[#FFB800]'
                        }`}
                      >
                        {policy.badge}
                      </span>
                    </div>

                    <h3 className="mt-4 text-lg font-bold text-white sm:text-xl">
                      {policy.title}
                    </h3>
                    <p className="mt-2 text-sm leading-relaxed text-[#A1A1AA]">{policy.summary}</p>

                    <div className="my-4 h-px w-full bg-white/10" aria-hidden="true" />

                    <ul className="space-y-2.5">
                      {policy.bullets.map((bullet) => (
                        <li
                          key={bullet}
                          className="flex items-start gap-2.5 text-xs leading-relaxed text-zinc-200 sm:text-sm"
                        >
                          <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-[#FF7A00]" aria-hidden="true" />
                          <span>{bullet}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>
              );

              if (isHighlight) {
                return (
                  <LiquidGlassCard
                    key={policy.id}
                    as="article"
                    variant="accent"
                    className="dji-policy-card rounded-3xl md:col-span-2 lg:col-span-1"
                    contentClassName="h-full p-6"
                  >
                    {policyContent}
                  </LiquidGlassCard>
                );
              }

              return (
                <article
                  key={policy.id}
                  className="dji-policy-card card-surface rounded-3xl p-6"
                >
                  {policyContent}
                </article>
              );
            })}
          </div>
        </div>
      </section>

      {/* 6. FAQ Accordion & Interactive Quick Booking (#dat-thue) */}
      <section
        id="dat-thue"
        className="scroll-mt-28 border-t border-white/10 bg-[#08080A] py-20 sm:py-24"
      >
        <div className="mx-auto max-w-7xl px-4 sm:px-6">
          <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:gap-10">
            {/* Left Column: FAQ Accordion */}
            <div className="lg:col-span-5">
              <div className="mb-3.5 inline-flex items-center gap-2 rounded-full border border-white/10 bg-[#0E0E11] px-3.5 py-1.5 text-[11px] font-semibold tracking-[0.14em] text-[#FFB800] uppercase">
                <span>CÂU HỎI THƯỜNG GẶP</span>
              </div>

              <h2 className="font-display text-3xl leading-[1.05] font-extrabold tracking-tight text-white uppercase sm:text-4xl">
                GIẢI ĐÁP <span className="text-brand-gradient">NHANH</span> TRƯỚC KHI NHẬN MÁY
              </h2>

              <div className="mt-7 space-y-3">
                {DJI_FAQS.map((faq) => {
                  const isOpen = openFaqId === faq.id;
                  const panelId = `${bookingSectionId}-faq-${faq.id}`;
                  return (
                    <div
                      key={faq.id}
                      className="rounded-2xl border border-white/10 bg-[#0E0E11] transition-colors hover:border-[#FF7A00]/45"
                    >
                      <button
                        type="button"
                        aria-expanded={isOpen}
                        aria-controls={panelId}
                        onClick={() => setOpenFaqId(isOpen ? '' : faq.id)}
                        className="flex min-h-[52px] w-full cursor-pointer items-center justify-between gap-3 px-4 py-3.5 text-left text-sm font-bold text-white sm:px-5 sm:text-base"
                      >
                        <span>{faq.question}</span>
                        <ChevronDown
                          className={`h-4 w-4 shrink-0 text-[#FFB800] transition-transform duration-200 ${
                            isOpen ? 'rotate-180' : ''
                          }`}
                          aria-hidden="true"
                        />
                      </button>
                      <div
                        id={panelId}
                        hidden={!isOpen}
                        className="border-t border-white/8 px-4 pt-3 pb-4 text-sm leading-relaxed text-[#A1A1AA] sm:px-5"
                      >
                        {faq.answer}
                      </div>
                    </div>
                  );
                })}
              </div>

              {/* Studio Direct Info Card */}
              <div className="mt-6 rounded-2xl border border-white/10 bg-[#0E0E11] p-5">
                <p className="text-xs font-bold tracking-[0.16em] text-[#FF7A00] uppercase">
                  ĐIỂM GIAO NHẬN &amp; TEST MÁY TRỰC TIẾP
                </p>
                <p className="mt-2 flex items-center gap-2 text-sm font-semibold text-white">
                  <MapPin className="h-4 w-4 shrink-0 text-[#FFB800]" aria-hidden="true" />
                  <span>{CONTACT_CHANNELS.address}</span>
                </p>
                <p className="mt-1.5 text-xs leading-relaxed text-[#A1A1AA]">
                  Thời gian phục vụ: 07:30 – 22:00 hàng ngày (kể cả Thứ 7, Chủ nhật &amp; Ngày lễ).
                </p>
              </div>
            </div>

            {/* Right Column: Interactive Quick Booking Form */}
            <div className="lg:col-span-7">
              <div className="rounded-3xl border border-white/12 bg-[#0E0E11] p-5 shadow-[0_24px_70px_rgba(0,0,0,0.6)] sm:p-8">
                <div className="flex flex-wrap items-start justify-between gap-3 border-b border-white/10 pb-5">
                  <div>
                    <span className="inline-flex items-center gap-2 rounded-full border border-[#FF7A00]/35 bg-[#FF5500]/12 px-3 py-1 text-[11px] font-bold tracking-[0.14em] text-[#FFB800] uppercase">
                      ĐẶT LỊCH THUÊ NHANH
                    </span>
                    <h2 className="mt-3 font-display text-2xl font-extrabold tracking-wide text-white uppercase sm:text-3xl">
                      TỔNG HỢP ĐƠN THUÊ &amp; GIỮ LỊCH NGAY
                    </h2>
                  </div>
                  <span className="text-xs font-medium text-[#A1A1AA]">
                    Tự động tổng hợp trên trình duyệt
                  </span>
                </div>

                <div className="mt-6 space-y-5">
                  {/* Tier & Days Row */}
                  <div className="grid grid-cols-1 gap-4 sm:grid-cols-12">
                    <div className="sm:col-span-8">
                      <label
                        htmlFor={`${bookingSectionId}-tier`}
                        className="mb-1.5 block text-xs font-semibold tracking-wider text-zinc-300 uppercase"
                      >
                        Chọn gói thuê
                      </label>
                      <select
                        id={`${bookingSectionId}-tier`}
                        value={selectedTierId}
                        onChange={(event) => {
                          const nextId = event.target.value;
                          setSelectedTierId(nextId);
                          setRentalDays(DEFAULT_DAYS_BY_TIER[nextId] ?? 1);
                          setCopyStatus('idle');
                        }}
                        className="min-h-[46px] w-full cursor-pointer rounded-xl border border-white/12 bg-[#050505] px-3.5 text-sm text-white focus:border-[#FF7A00] focus:outline-none"
                      >
                        {DJI_RENTAL_TIERS.map((tier) => (
                          <option
                            key={tier.id}
                            value={tier.id}
                            className="bg-[#0E0E11] text-white"
                          >
                            {tier.name} — {tier.price} {tier.unitLabel}
                          </option>
                        ))}
                      </select>
                    </div>

                    <div className="sm:col-span-4">
                      <label
                        htmlFor={`${bookingSectionId}-days`}
                        className="mb-1.5 block text-xs font-semibold tracking-wider text-zinc-300 uppercase"
                      >
                        Số ngày thuê
                      </label>
                      <input
                        id={`${bookingSectionId}-days`}
                        type="number"
                        min={1}
                        max={60}
                        value={rentalDays}
                        onChange={(event) => {
                          const val = Number.parseInt(event.target.value, 10);
                          setRentalDays(Number.isNaN(val) || val < 1 ? 1 : val);
                          setCopyStatus('idle');
                        }}
                        className="tnum min-h-[46px] w-full rounded-xl border border-white/12 bg-[#050505] px-3.5 text-sm text-white focus:border-[#FF7A00] focus:outline-none"
                      />
                    </div>
                  </div>

                  {/* Date & Delivery Preference */}
                  <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                    <div>
                      <label
                        htmlFor={`${bookingSectionId}-date`}
                        className="mb-1.5 flex items-center gap-1.5 text-xs font-semibold tracking-wider text-zinc-300 uppercase"
                      >
                        <Calendar className="h-3.5 w-3.5 text-[#FFB800]" aria-hidden="true" />
                        <span>Ngày nhận máy dự kiến</span>
                      </label>
                      <input
                        id={`${bookingSectionId}-date`}
                        type="text"
                        value={pickupDate}
                        onChange={(event) => {
                          setPickupDate(event.target.value);
                          setCopyStatus('idle');
                        }}
                        placeholder="VD: 28/06 lúc 09:00"
                        className="tnum min-h-[46px] w-full rounded-xl border border-white/12 bg-[#050505] px-3.5 text-sm text-white placeholder:text-zinc-400 focus:border-[#FF7A00] focus:outline-none"
                      />
                    </div>

                    <div>
                      <span className="mb-1.5 block text-xs font-semibold tracking-wider text-zinc-300 uppercase">
                        Hình thức nhận máy
                      </span>
                      <div className="grid grid-cols-2 gap-2">
                        <button
                          type="button"
                          aria-pressed={deliveryMethod === 'studio'}
                          onClick={() => {
                            setDeliveryMethod('studio');
                            setCopyStatus('idle');
                          }}
                          className={`min-h-[46px] cursor-pointer rounded-xl border px-3 text-xs font-bold transition-colors ${
                            deliveryMethod === 'studio'
                              ? 'border-[#FF7A00] bg-[#FF5500]/18 text-white'
                              : 'border-white/12 bg-[#050505] text-zinc-300 hover:border-white/25'
                          }`}
                        >
                          Tại Studio
                        </button>
                        <button
                          type="button"
                          aria-pressed={deliveryMethod === 'dongnai-express'}
                          onClick={() => {
                            setDeliveryMethod('dongnai-express');
                            setCopyStatus('idle');
                          }}
                          className={`min-h-[46px] cursor-pointer rounded-xl border px-3 text-xs font-bold transition-colors ${
                            deliveryMethod === 'dongnai-express'
                              ? 'border-[#FF7A00] bg-[#FF5500]/18 text-white'
                              : 'border-white/12 bg-[#050505] text-zinc-300 hover:border-white/25'
                          }`}
                        >
                          Giao nhận Đồng Nai
                        </button>
                      </div>
                    </div>
                  </div>

                  {/* Optional Add-ons Toggle Pills */}
                  <div>
                    <span className="mb-2 block text-xs font-semibold tracking-wider text-zinc-300 uppercase">
                      Phụ kiện thuê thêm lẻ (Tùy chọn)
                    </span>
                    <div className="grid grid-cols-1 gap-2 sm:grid-cols-2">
                      {DJI_ADDON_RATES.map((addon) => {
                        const checked = selectedAddonIds.includes(addon.id);
                        return (
                          <button
                            key={addon.id}
                            type="button"
                            aria-pressed={checked}
                            onClick={() => toggleAddon(addon.id)}
                            className={`flex min-h-[48px] cursor-pointer items-center justify-between gap-2 rounded-xl border px-3.5 py-2 text-left text-xs transition-colors ${
                              checked
                                ? 'border-[#FF7A00] bg-[#FF5500]/15 text-white'
                                : 'border-white/10 bg-[#050505] text-zinc-300 hover:border-white/25'
                            }`}
                          >
                            <span className="line-clamp-1 font-medium">{addon.name}</span>
                            <span className="tnum shrink-0 font-bold text-[#FFB800]">
                              {addon.pricePerDay}
                            </span>
                          </button>
                        );
                      })}
                    </div>
                  </div>

                  {/* Customer Info */}
                  <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                    <div>
                      <label
                        htmlFor={`${bookingSectionId}-name`}
                        className="mb-1.5 block text-xs font-semibold tracking-wider text-zinc-300 uppercase"
                      >
                        Tên của bạn / Ekip
                      </label>
                      <input
                        id={`${bookingSectionId}-name`}
                        type="text"
                        value={customerName}
                        onChange={(event) => {
                          setCustomerName(event.target.value);
                          setCopyStatus('idle');
                        }}
                        placeholder="Nguyễn Văn A"
                        className="min-h-[46px] w-full rounded-xl border border-white/12 bg-[#050505] px-3.5 text-sm text-white placeholder:text-zinc-400 focus:border-[#FF7A00] focus:outline-none"
                      />
                    </div>

                    <div>
                      <label
                        htmlFor={`${bookingSectionId}-phone`}
                        className="mb-1.5 block text-xs font-semibold tracking-wider text-zinc-300 uppercase"
                      >
                        Số điện thoại / Zalo
                      </label>
                      <input
                        id={`${bookingSectionId}-phone`}
                        type="tel"
                        value={customerPhone}
                        onChange={(event) => {
                          setCustomerPhone(event.target.value);
                          setCopyStatus('idle');
                        }}
                        placeholder="09xx xxx xxx"
                        className="tnum min-h-[46px] w-full rounded-xl border border-white/12 bg-[#050505] px-3.5 text-sm text-white placeholder:text-zinc-400 focus:border-[#FF7A00] focus:outline-none"
                      />
                    </div>
                  </div>

                  <div>
                    <label
                      htmlFor={`${bookingSectionId}-notes`}
                      className="mb-1.5 block text-xs font-semibold tracking-wider text-zinc-300 uppercase"
                    >
                      Ghi chú thêm (Địa chỉ giao máy, yêu cầu đặt cọc...)
                    </label>
                    <textarea
                      id={`${bookingSectionId}-notes`}
                      rows={2}
                      value={bookingNotes}
                      onChange={(event) => {
                        setBookingNotes(event.target.value);
                        setCopyStatus('idle');
                      }}
                      placeholder="VD: Giao giúp mình tại Phường Trấn Biên, Thành phố Đồng Nai trước 08:30 sáng, đặt cọc CCCD gắn chip + 2tr..."
                      className="w-full resize-none rounded-xl border border-white/12 bg-[#050505] p-3.5 text-sm text-white placeholder:text-zinc-400 focus:border-[#FF7A00] focus:outline-none"
                    />
                  </div>

                  {/* Live Formatted Summary Block */}
                  <div className="rounded-2xl border border-[#FF7A00]/30 bg-[#050505] p-4">
                    <div className="mb-2 flex items-center justify-between gap-2">
                      <span className="text-[11px] font-bold tracking-[0.14em] text-[#FFB800] uppercase">
                        Bản tóm tắt đơn đặt lịch (Xem trước)
                      </span>
                      <button
                        type="button"
                        onClick={handleOpenDetailedContactModal}
                        className="cursor-pointer text-xs font-semibold text-zinc-300 underline decoration-white/30 underline-offset-4 hover:text-white"
                      >
                        Mở trong hộp thoại lớn
                      </button>
                    </div>
                    <pre className="overflow-x-auto font-sans text-xs leading-relaxed whitespace-pre-wrap text-zinc-200">
                      {bookingSummaryText}
                    </pre>
                  </div>

                  {/* Copy Confirmation */}
                  {copyStatus === 'copied' && (
                    <div
                      role="status"
                      aria-live="polite"
                      className="flex items-center gap-2 rounded-xl border border-emerald-500/35 bg-emerald-500/10 px-4 py-3 text-xs text-emerald-200"
                    >
                      <Check className="h-4 w-4 shrink-0 text-emerald-400" aria-hidden="true" />
                      <span>
                        <strong>Đã sao chép đơn đặt lịch!</strong> Dán (Ctrl+V) vào khung chat Zalo
                        hoặc Messenger để Pocket Media chốt lịch giữ máy ngay.
                      </span>
                    </div>
                  )}

                  {copyStatus === 'fallback' && (
                    <div
                      role="status"
                      aria-live="polite"
                      className="rounded-xl border border-[#FF7A00]/40 bg-[#FF5500]/10 px-4 py-3 text-xs text-amber-200"
                    >
                      Trình duyệt không hỗ trợ sao chép tự động — bạn có thể bôi đen khung bản tóm
                      tắt phía trên để sao chép thủ công.
                    </div>
                  )}

                  {/* Action Buttons */}
                  <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
                    <button
                      type="button"
                      onClick={handleCopyBooking}
                      className="inline-flex min-h-[48px] cursor-pointer items-center justify-center gap-2 rounded-full border border-white/15 bg-white/6 px-5 text-sm font-bold text-white transition-colors hover:border-[#FF7A00]/70 hover:bg-white/12"
                    >
                      <Copy className="h-4 w-4 shrink-0" aria-hidden="true" />
                      <span>Sao chép đơn đặt lịch</span>
                    </button>

                    <button
                      type="button"
                      onClick={() => handleOpenExternalWithCopy(CONTACT_CHANNELS.zaloUrl)}
                      className="bg-brand-gradient inline-flex min-h-[48px] cursor-pointer items-center justify-center gap-2 rounded-full px-5 text-sm font-bold text-[#050505] transition-[filter,transform] hover:brightness-110 active:scale-[0.98]"
                    >
                      <Send className="h-4 w-4 shrink-0" aria-hidden="true" />
                      <span>Sao chép &amp; Nhắn Zalo</span>
                      <ArrowUpRight className="h-4 w-4 shrink-0" aria-hidden="true" />
                    </button>
                  </div>

                  <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
                    <button
                      type="button"
                      onClick={() => handleOpenExternalWithCopy(CONTACT_CHANNELS.messengerUrl)}
                      className="inline-flex min-h-[46px] cursor-pointer items-center justify-center gap-2 rounded-full border border-white/12 bg-[#050505] px-5 text-sm font-semibold text-zinc-200 transition-colors hover:border-[#FF7A00]/60 hover:text-white"
                    >
                      <MessageCircle className="h-4 w-4 text-[#FFB800]" aria-hidden="true" />
                      <span>Nhắn Messenger</span>
                      <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
                    </button>

                    <a
                      href={CONTACT_CHANNELS.hotlineTel}
                      className="inline-flex min-h-[46px] items-center justify-center gap-2 rounded-full border border-white/12 bg-[#050505] px-5 text-sm font-semibold text-zinc-200 transition-colors hover:border-[#FF7A00]/60 hover:text-white"
                    >
                      <Phone className="h-4 w-4 text-[#FF7A00]" aria-hidden="true" />
                      <span className="tnum">Hotline {CONTACT_CHANNELS.hotlineDisplay}</span>
                    </a>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
