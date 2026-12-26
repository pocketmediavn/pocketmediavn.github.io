import {
  Aperture,
  ArrowRight,
  ArrowUpRight,
  Check,
  Mic,
  Sparkles,
  Video,
} from 'lucide-react';
import { useRef } from 'react';
import { Link } from 'react-router-dom';
import djiPocketImg from '../../assets/media/dji-pocket-3.avif';
import type {
  ContactModalPayload,
  DjiRentalPackage,
  DjiSpecBadge,
} from '../../data/siteContent';
import { gsap, useGSAP } from '../../lib/gsap';
import { ApertureMotif } from '../ui/ApertureMotif';
import { LiquidGlassCard } from '../ui/LiquidGlassCard';

export interface DjiSpotlightSectionProps {
  specBadges: DjiSpecBadge[];
  packages: DjiRentalPackage[];
  onOpenContact: (payload: ContactModalPayload) => void;
}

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

const FLOATING_BADGE_POSITIONS = [
  'lg:top-6 lg:left-6',
  'lg:top-10 lg:right-6',
  'lg:right-6 lg:bottom-6',
] as const;

export function DjiSpotlightSection({
  specBadges,
  packages,
  onOpenContact,
}: DjiSpotlightSectionProps) {
  const sectionRef = useRef<HTMLElement>(null);

  useGSAP(
    () => {
      const root = sectionRef.current;
      if (!root) return;

      const mm = gsap.matchMedia();
      mm.add('(prefers-reduced-motion: no-preference)', () => {
        gsap.from('.dji-reveal', {
          y: 28,
          opacity: 0,
          duration: 0.72,
          stagger: 0.08,
          ease: 'power3.out',
          clearProps: 'transform,opacity',
          scrollTrigger: {
            trigger: root,
            start: 'top 78%',
            once: true,
          },
        });

        gsap.from('.dji-package-card', {
          y: 30,
          opacity: 0,
          duration: 0.7,
          stagger: 0.1,
          ease: 'power3.out',
          clearProps: 'transform,opacity',
          scrollTrigger: {
            trigger: '.dji-packages-grid',
            start: 'top 90%',
            once: true,
          },
        });
      });
    },
    { scope: sectionRef },
  );

  const handleBookPackage = (pkg: DjiRentalPackage) => {
    onOpenContact({
      mode: 'dji-rental',
      subjectLabel: `Đặt thuê DJI Osmo Pocket 4 Pro — ${pkg.name}`,
      prefillMessage: [
        `Xin chào Pocket Media, mình muốn đặt thuê DJI Osmo Pocket 4 Pro (${pkg.name} - ${pkg.durationLabel}, giá tham khảo ${pkg.price}${pkg.unitLabel ? ` ${pkg.unitLabel}` : ''}).`,
        'Ngày nhận máy dự kiến: ...',
        'Thời gian sử dụng & địa điểm giao nhận tại Đồng Nai: ...',
      ].join('\n'),
    });
  };

  return (
    <section
      id="dji-pocket"
      ref={sectionRef}
      className="relative scroll-mt-28 overflow-hidden border-y border-white/10 bg-[#09090B] py-20 sm:py-24 lg:py-28"
    >
      {/* Product-launch radial key-light & optical accents */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 overflow-hidden"
      >
        <div
          className="absolute top-12 left-1/2 h-[560px] w-[760px] -translate-x-1/2 rounded-full opacity-35 blur-[130px]"
          style={{
            background:
              'radial-gradient(circle, rgba(255,184,0,0.42) 0%, rgba(255,77,0,0.28) 45%, transparent 74%)',
          }}
        />
        <div className="absolute top-14 left-6 hidden opacity-45 lg:block">
          <ApertureMotif variant="streaks" size={110} />
        </div>
        <div className="absolute top-16 right-8 hidden opacity-25 xl:block">
          <ApertureMotif variant="ring" size={220} />
        </div>
      </div>

      <div className="relative z-10 mx-auto max-w-7xl px-4 sm:px-6">
        {/* Spotlight Header */}
        <div className="dji-reveal flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
          <div className="max-w-3xl">
            <div className="mb-4 inline-flex items-center gap-2 rounded-full border border-[#FF7A00]/35 bg-[#FF5500]/10 px-3.5 py-1.5 text-[11px] font-semibold tracking-[0.12em] whitespace-nowrap text-[#FFB800] uppercase sm:gap-2.5 sm:px-4 sm:text-xs sm:tracking-[0.18em]">
              <span
                className="h-2 w-2 shrink-0 rounded-full bg-[#FF5500]"
                aria-hidden="true"
              />
              <span>EQUIPMENT RENTAL SPOTLIGHT • 24/7</span>
            </div>

            <h2 className="font-display text-4xl leading-[1.03] font-extrabold tracking-tight uppercase sm:text-6xl lg:text-[4.25rem]">
              <span className="text-white">THUÊ </span>
              <span className="text-brand-gradient">DJI OSMO POCKET 4 PRO</span>
              <span className="text-outline block sm:inline">
                {' '}
                VLOG COMBO.
              </span>
            </h2>
          </div>

          <div className="flex max-w-md flex-col items-start gap-4">
            <p className="text-sm leading-relaxed text-[#A1A1AA] sm:text-base">
              Giải pháp thiết bị quay dựng bỏ túi dành riêng cho nhà sáng tạo nội
              dung, ekip sự kiện và thương hiệu cần quay nhanh — giao nhận nhanh
              tại Đồng Nai (Phường Trấn Biên và khu vực lân cận).
            </p>
            <Link
              to="/thue-dji-pocket"
              className="bg-brand-gradient inline-flex min-h-[48px] items-center gap-2 rounded-full px-6 text-sm font-bold tracking-wide text-[#050505] shadow-[0_8px_28px_-4px_rgba(255,106,0,0.48)] transition-[filter,transform] hover:brightness-110 active:scale-[0.98]"
            >
              <span>Xem bảng giá &amp; phụ kiện</span>
              <ArrowRight className="h-4 w-4 shrink-0" aria-hidden="true" />
            </Link>
          </div>
        </div>

        {/* Product Launch Stage + Floating Liquid Glass Spec Badges */}
        <div className="dji-reveal relative mt-10 overflow-hidden rounded-3xl border border-white/10 bg-[#050505] shadow-[0_24px_80px_rgba(0,0,0,0.65)]">
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_50%_45%,rgba(255,122,0,0.16),transparent_62%)]"
          />

          <div className="relative aspect-[16/10] w-full overflow-hidden sm:aspect-[16/9] lg:aspect-[21/10]">
            <img
              src={djiPocketImg}
              alt="DJI Osmo Pocket 4 Pro Vlog Combo kèm DJI Mic Mini 2, Fill Light và tay cầm pin TELESIN 5000mAh tại Pocket Media"
              loading="lazy"
              className="h-full w-full object-cover object-center"
            />
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#050505]/70 via-transparent to-[#050505]/30"
            />
          </div>

          {/* Desktop Floating Liquid Glass Spec Badges */}
          <div className="pointer-events-none absolute inset-0 hidden lg:block">
            {specBadges.slice(0, 3).map((badge, index) => (
              <div
                key={badge.id}
                className={`pointer-events-auto absolute max-w-[270px] ${
                  FLOATING_BADGE_POSITIONS[index] ?? 'lg:bottom-6 lg:left-6'
                }`}
              >
                <LiquidGlassCard
                  as="div"
                  variant={index === 1 ? 'regular' : 'clear'}
                  className="rounded-2xl"
                  contentClassName="flex items-start gap-3 p-3.5"
                >
                  <span className="mt-0.5 inline-flex h-8 w-8 shrink-0 items-center justify-center rounded-xl border border-[#FF7A00]/35 bg-[#FF5500]/15">
                    {renderSpecIcon(badge.iconName)}
                  </span>
                  <div className="min-w-0">
                    <p className="text-sm font-bold text-white">
                      {badge.label}
                    </p>
                    <p className="mt-0.5 text-xs leading-snug text-zinc-300">
                      {badge.detail}
                    </p>
                  </div>
                </LiquidGlassCard>
              </div>
            ))}
          </div>

          {/* Mobile & Tablet Spec Badges Strip */}
          <div className="grid grid-cols-1 gap-3 border-t border-white/10 bg-[#09090B]/95 p-4 sm:grid-cols-3 sm:p-5 lg:hidden">
            {specBadges.map((badge, index) => (
              <LiquidGlassCard
                key={badge.id}
                as="div"
                variant={index === 1 ? 'regular' : 'clear'}
                className="rounded-2xl"
                contentClassName="flex items-start gap-3 p-3.5"
              >
                <span className="mt-0.5 inline-flex h-8 w-8 shrink-0 items-center justify-center rounded-xl border border-[#FF7A00]/35 bg-[#FF5500]/15">
                  {renderSpecIcon(badge.iconName)}
                </span>
                <div className="min-w-0">
                  <p className="text-sm font-bold text-white">{badge.label}</p>
                  <p className="mt-0.5 text-xs leading-snug text-[#A1A1AA]">
                    {badge.detail}
                  </p>
                </div>
              </LiquidGlassCard>
            ))}
          </div>
        </div>

        {/* Concise Rental Packages Teaser */}
        <div className="dji-packages-grid mt-8 grid grid-cols-1 gap-5 lg:grid-cols-3 lg:gap-6">
          {packages.map((pkg) => {
            const cardBody = (
              <div className="flex h-full flex-col justify-between gap-5">
                <div>
                  <div className="flex items-center justify-between gap-3">
                    <span className="inline-flex items-center rounded-full border border-white/12 bg-white/5 px-3 py-1 text-xs font-semibold tracking-wider text-zinc-300 uppercase">
                      {pkg.durationLabel}
                    </span>

                    {pkg.recommended ? (
                      <span className="bg-brand-gradient inline-flex items-center gap-1 rounded-full px-3 py-1 text-xs font-bold text-[#050505]">
                        <Sparkles className="h-3.5 w-3.5" aria-hidden="true" />
                        <span>Phổ biến</span>
                      </span>
                    ) : pkg.savingsBadge ? (
                      <span className="tnum inline-flex items-center rounded-full border border-[#FF7A00]/40 bg-[#FF5500]/15 px-3 py-1 text-xs font-bold text-[#FFB800]">
                        {pkg.savingsBadge}
                      </span>
                    ) : null}
                  </div>

                  <h3 className="mt-4 font-display text-2xl font-extrabold tracking-wide text-white uppercase sm:text-[1.75rem]">
                    {pkg.name}
                  </h3>

                  <div className="mt-2.5 flex items-baseline gap-2">
                    <span className="tnum text-brand-gradient font-display text-4xl font-extrabold tracking-tight sm:text-5xl">
                      {pkg.price}
                    </span>
                    <span className="text-xs font-medium text-[#A1A1AA]">
                      {pkg.unitLabel ?? '/ trọn gói'}
                    </span>
                  </div>

                  <p className="mt-2 text-xs leading-relaxed text-[#A1A1AA]">
                    {pkg.depositNote}
                  </p>

                  <div className="my-4 h-px w-full bg-white/10" aria-hidden="true" />

                  <ul className="space-y-2">
                    {pkg.includes.slice(0, 3).map((item) => (
                      <li
                        key={item}
                        className="flex items-start gap-2.5 text-sm leading-snug text-zinc-200"
                      >
                        <span className="mt-0.5 inline-flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-[#FF5500]/18 text-[#FFB800]">
                          <Check className="h-3.5 w-3.5" aria-hidden="true" />
                        </span>
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <button
                  type="button"
                  onClick={() => handleBookPackage(pkg)}
                  className={
                    pkg.recommended
                      ? 'bg-brand-gradient inline-flex min-h-[46px] w-full cursor-pointer items-center justify-center gap-2 rounded-full px-6 text-sm font-bold tracking-wide text-[#050505] transition-[filter,transform] hover:brightness-110 active:scale-[0.98]'
                      : 'inline-flex min-h-[46px] w-full cursor-pointer items-center justify-center gap-2 rounded-full border border-white/15 bg-white/6 px-6 text-sm font-bold tracking-wide text-white transition-[border-color,background-color,transform] hover:border-[#FF7A00]/70 hover:bg-[#FF5500]/15 active:scale-[0.98]'
                  }
                >
                  <span>Đặt lịch thuê nhanh</span>
                  <ArrowUpRight className="h-4 w-4 shrink-0" aria-hidden="true" />
                </button>
              </div>
            );

            if (pkg.recommended) {
              return (
                <LiquidGlassCard
                  key={pkg.id}
                  as="article"
                  variant="accent"
                  className="dji-package-card rounded-3xl"
                  contentClassName="h-full p-6 sm:p-7"
                >
                  {cardBody}
                </LiquidGlassCard>
              );
            }

            return (
              <article
                key={pkg.id}
                className="dji-package-card card-surface rounded-3xl p-6 sm:p-7"
              >
                {cardBody}
              </article>
            );
          })}
        </div>

        {/* Dedicated Full Rental Page CTA Strip */}
        <div className="dji-reveal mt-8 flex flex-col items-start justify-between gap-4 rounded-2xl border border-[#FF7A00]/25 bg-[#0E0E11] px-5 py-5 sm:flex-row sm:items-center sm:px-7">
          <div>
            <p className="text-sm font-bold text-white sm:text-base">
              Cần xem chi tiết toàn bộ phụ kiện, bảng giá theo ngày &amp; chính sách đặt cọc?
            </p>
            <p className="mt-1 text-xs text-[#A1A1AA] sm:text-sm">
              Trang thuê chuyên biệt có danh sách phụ kiện kèm theo/thuê lẻ, quy định kiểm tra máy và form tính lịch nhanh.
            </p>
          </div>
          <Link
            to="/thue-dji-pocket"
            className="bg-brand-gradient inline-flex min-h-[46px] shrink-0 items-center gap-2 rounded-full px-6 text-sm font-bold tracking-wide text-[#050505] transition-[filter,transform] hover:brightness-110 active:scale-[0.98]"
          >
            <span>Xem bảng giá &amp; phụ kiện</span>
            <ArrowRight className="h-4 w-4 shrink-0" aria-hidden="true" />
          </Link>
        </div>
      </div>
    </section>
  );
}
