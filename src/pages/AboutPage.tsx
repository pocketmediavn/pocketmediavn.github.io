import {
  Aperture,
  ArrowRight,
  ArrowUpRight,
  Camera,
  Check,
  Compass,
  Sparkles,
  Users,
} from 'lucide-react';
import { useRef } from 'react';
import { Link } from 'react-router-dom';
import { ApertureMotif } from '../components/ui/ApertureMotif';
import { LiquidGlassCard } from '../components/ui/LiquidGlassCard';
import type { ContactModalPayload } from '../data/siteContent';
import {
  ABOUT_HERO,
  ABOUT_PHILOSOPHIES,
  ABOUT_STORY,
  FOUNDERS,
} from '../data/siteContent';
import { gsap, useGSAP } from '../lib/gsap';

export interface AboutPageProps {
  onOpenContact: (payload: ContactModalPayload) => void;
}

const ABOUT_CONSULT_PAYLOAD: ContactModalPayload = {
  mode: 'consultation',
  subjectLabel: 'Hợp tác & Tư vấn chiến lược cùng Pocket Media',
  prefillMessage:
    'Xin chào đội ngũ Pocket Media, mình vừa xem trang Giới thiệu và muốn trao đổi về Branding / Plan Marketing / Video Production / Website.',
};

export function AboutPage({ onOpenContact }: AboutPageProps) {
  const pageRef = useRef<HTMLDivElement>(null);

  useGSAP(
    () => {
      const root = pageRef.current;
      if (!root) return;

      const mm = gsap.matchMedia();

      mm.add('(prefers-reduced-motion: no-preference)', () => {
        gsap.from('.about-hero-stagger', {
          y: 22,
          opacity: 0,
          duration: 0.68,
          stagger: 0.08,
          ease: 'power3.out',
          clearProps: 'transform,opacity',
        });

        gsap.from('.about-story-reveal', {
          y: 24,
          opacity: 0,
          duration: 0.7,
          stagger: 0.08,
          ease: 'power3.out',
          clearProps: 'transform,opacity',
          scrollTrigger: {
            trigger: '.about-story-section',
            start: 'top 84%',
            once: true,
          },
        });

        gsap.from('.founder-card', {
          y: 28,
          opacity: 0,
          duration: 0.68,
          stagger: 0.1,
          ease: 'power3.out',
          clearProps: 'transform,opacity',
          scrollTrigger: {
            trigger: '.founders-grid',
            start: 'top 86%',
            once: true,
          },
        });

        gsap.from('.philosophy-card', {
          y: 24,
          opacity: 0,
          duration: 0.65,
          stagger: 0.09,
          ease: 'power3.out',
          clearProps: 'transform,opacity',
          scrollTrigger: {
            trigger: '.philosophies-grid',
            start: 'top 88%',
            once: true,
          },
        });
      });

      mm.add('(prefers-reduced-motion: no-preference) and (pointer: fine)', () => {
        const cards = gsap.utils.toArray<HTMLElement>('.founder-card', root);
        const cleanups: Array<() => void> = [];

        cards.forEach((card) => {
          const onEnter = () => {
            gsap.to(card, {
              y: -8,
              duration: 0.28,
              ease: 'power2.out',
              overwrite: 'auto',
            });
          };
          const onLeave = () => {
            gsap.to(card, {
              y: 0,
              duration: 0.32,
              ease: 'power2.out',
              overwrite: 'auto',
            });
          };

          card.addEventListener('mouseenter', onEnter);
          card.addEventListener('mouseleave', onLeave);
          cleanups.push(() => {
            card.removeEventListener('mouseenter', onEnter);
            card.removeEventListener('mouseleave', onLeave);
          });
        });

        return () => {
          cleanups.forEach((fn) => fn());
        };
      });
    },
    { scope: pageRef },
  );

  return (
    <div ref={pageRef} className="bg-[#050505] text-white">
      {/* 1. Hero Giới thiệu & Slogan song ngữ */}
      <section className="relative overflow-hidden pt-28 pb-18 sm:pt-36 sm:pb-24">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 overflow-hidden"
        >
          <div
            className="absolute -top-24 left-1/2 h-[540px] w-[780px] -translate-x-1/2 rounded-full opacity-35 blur-[130px]"
            style={{
              background:
                'radial-gradient(circle, rgba(255,85,0,0.5) 0%, rgba(255,184,0,0.22) 45%, transparent 74%)',
            }}
          />
          <div className="absolute top-28 right-8 hidden opacity-25 xl:block">
            <ApertureMotif variant="ring" size={220} />
          </div>
          <div className="absolute bottom-14 left-6 hidden opacity-40 lg:block">
            <ApertureMotif variant="streaks" size={110} />
          </div>
        </div>

        <div className="relative z-10 mx-auto max-w-7xl px-4 sm:px-6">
          <div className="max-w-4xl">
            <div className="about-hero-stagger mb-5 inline-flex max-w-full items-center gap-2 rounded-full border border-[#FF7A00]/35 bg-[#120D0A]/85 px-3.5 py-1.5 text-center text-[11px] leading-snug font-semibold tracking-[0.12em] whitespace-normal text-[#FFB800] uppercase sm:px-4 sm:text-xs sm:tracking-[0.16em] sm:whitespace-nowrap">
              <span
                className="h-2 w-2 shrink-0 rounded-full bg-[#FF5500] shadow-[0_0_10px_#FF5500]"
                aria-hidden="true"
              />
              <span>{ABOUT_HERO.tagline}</span>
            </div>

            <h1 className="about-hero-stagger font-display py-1 text-4xl leading-[1.08] font-extrabold tracking-tight uppercase sm:text-6xl lg:text-[4.25rem]">
              <span className="text-white">POCKET MEDIA - </span>
              <span className="text-brand-gradient">THƯƠNG HIỆU CỦA BẠN, </span>
              <span className="text-outline block sm:inline">NẰM GỌN TRONG TÚI.</span>
            </h1>

            <p className="about-hero-stagger mt-4 inline-flex items-center gap-2.5 text-base font-bold tracking-wide text-[#FFB800] italic sm:text-xl">
              <Aperture className="h-5 w-5 shrink-0 text-[#FF5500]" aria-hidden="true" />
              <span>&ldquo;{ABOUT_HERO.sloganEn}&rdquo;</span>
            </p>

            <p className="about-hero-stagger mt-5 max-w-2xl text-sm leading-relaxed text-zinc-300 sm:text-base">
              {ABOUT_HERO.description}
            </p>

            {/* Selective Liquid Glass Hero Highlight Pills */}
            <div className="about-hero-stagger mt-8 grid grid-cols-1 gap-3 sm:grid-cols-3">
              {ABOUT_HERO.highlights.map((highlight, idx) => (
                <LiquidGlassCard
                  key={highlight}
                  as="div"
                  variant={idx === 1 ? 'regular' : 'clear'}
                  className="rounded-2xl"
                  contentClassName="flex items-start gap-2.5 p-3.5"
                >
                  <span className="mt-0.5 inline-flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-[#FF5500]/20 text-[#FFB800]">
                    <Check className="h-3.5 w-3.5" aria-hidden="true" />
                  </span>
                  <span className="text-xs leading-snug font-semibold text-zinc-100 sm:text-sm">
                    {highlight}
                  </span>
                </LiquidGlassCard>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* 2. Câu chuyện thương hiệu (Brand Story) */}
      <section className="about-story-section border-t border-white/10 bg-[#08080A] py-20 sm:py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6">
          <div className="grid grid-cols-1 items-start gap-10 lg:grid-cols-12 lg:gap-12">
            {/* Left Story Narrative */}
            <div className="about-story-reveal lg:col-span-6">
              <div className="mb-3.5 inline-flex items-center gap-2 rounded-full border border-white/10 bg-[#0E0E11] px-3.5 py-1.5 text-[11px] font-semibold tracking-[0.14em] text-[#FFB800] uppercase">
                <Compass className="h-3.5 w-3.5 text-[#FF5500]" aria-hidden="true" />
                <span>{ABOUT_STORY.badge}</span>
              </div>

              <h2 className="font-display text-3xl leading-[1.08] font-extrabold tracking-tight text-white uppercase sm:text-5xl">
                {ABOUT_STORY.title}
              </h2>

              <p className="mt-5 text-base leading-relaxed font-semibold text-zinc-100 sm:text-lg">
                {ABOUT_STORY.lead}
              </p>

              <div className="mt-4 space-y-4 text-sm leading-relaxed text-[#A1A1AA] sm:text-base">
                {ABOUT_STORY.paragraphs.map((paragraph) => (
                  <p key={paragraph}>{paragraph}</p>
                ))}
              </div>

              {/* Capabilities 2x2 Grid */}
              <div className="mt-8 grid grid-cols-1 gap-3.5 sm:grid-cols-2">
                {ABOUT_STORY.capabilities.map((cap) => (
                  <div
                    key={cap.title}
                    className="rounded-2xl border border-white/8 bg-[#0E0E11] p-4"
                  >
                    <h3 className="text-sm font-bold text-white">{cap.title}</h3>
                    <p className="mt-1.5 text-xs leading-relaxed text-[#A1A1AA]">{cap.detail}</p>
                  </div>
                ))}
              </div>
            </div>

            {/* Right Studio Visual + DJI Pocket Agile Edge */}
            <div className="about-story-reveal space-y-5 lg:col-span-6">
              <div className="relative overflow-hidden rounded-3xl border border-white/10 bg-[#050505] shadow-[0_24px_70px_rgba(0,0,0,0.65)]">
                <div className="aspect-[16/11] w-full overflow-hidden">
                  <img
                    src={ABOUT_STORY.image}
                    alt={ABOUT_STORY.imageAlt}
                    loading="lazy"
                    className="h-full w-full object-cover object-center"
                  />
                </div>
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#050505]/80 via-transparent to-transparent"
                />
                <div className="absolute right-5 bottom-5 left-5 flex flex-wrap items-center justify-between gap-3">
                  <span className="rounded-full border border-white/15 bg-[#050505]/85 px-3.5 py-1 text-xs font-bold tracking-wider text-[#FFB800] uppercase">
                    LEAN ALL-IN-ONE STUDIO
                  </span>
                  <span className="tnum rounded-full border border-white/15 bg-[#050505]/85 px-3 py-1 text-xs font-semibold text-zinc-200">
                    ĐỒNG NAI • TOÀN QUỐC
                  </span>
                </div>
              </div>

              <div className="rounded-3xl border border-[#FF7A00]/35 bg-[#0E0E11] p-6">
                <div className="flex items-start gap-3.5">
                  <span className="inline-flex h-11 w-11 shrink-0 items-center justify-center rounded-2xl border border-[#FFB800]/40 bg-[#FF5500]/18">
                    <Camera className="h-5 w-5 text-[#FFB800]" aria-hidden="true" />
                  </span>
                  <div>
                    <h3 className="font-display text-xl font-extrabold tracking-wide text-white uppercase sm:text-2xl">
                      {ABOUT_STORY.pocketEdgeTitle}
                    </h3>
                    <p className="mt-2 text-sm leading-relaxed text-[#A1A1AA]">
                      {ABOUT_STORY.pocketEdgeBody}
                    </p>
                    <Link
                      to="/thue-dji-pocket"
                      className="mt-4 inline-flex items-center gap-1.5 text-sm font-bold text-[#FFB800] transition-colors hover:text-white"
                    >
                      <span>Khám phá hệ sinh thái thuê DJI Pocket 4 Pro</span>
                      <ArrowRight className="h-4 w-4" aria-hidden="true" />
                    </Link>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 3. Đội ngũ Sáng lập (4 Founders — Transparent .avif Cutout Cards) */}
      <section className="border-t border-white/10 bg-[#050505] py-20 sm:py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6">
          <div className="flex flex-col gap-5 lg:flex-row lg:items-end lg:justify-between">
            <div className="max-w-2xl">
              <div className="mb-3.5 inline-flex items-center gap-2 rounded-full border border-white/10 bg-[#0E0E11] px-3.5 py-1.5 text-[11px] font-semibold tracking-[0.14em] text-[#FFB800] uppercase">
                <Users className="h-3.5 w-3.5 text-[#FF5500]" aria-hidden="true" />
                <span>ĐỘI NGŨ SÁNG LẬP</span>
              </div>

              <h2 className="font-display text-3xl leading-[1.06] font-extrabold tracking-tight text-white uppercase sm:text-5xl">
                4 MẢNH GHÉP ĐỒNG HÀNH —{' '}
                <span className="text-brand-gradient">MỘT TẦM NHÌN CHUNG</span>
              </h2>
            </div>

            <p className="max-w-md text-sm leading-relaxed text-[#A1A1AA] sm:text-base">
              Mỗi Founder trực tiếp cầm trịch một trụ cột chuyên môn: Chiến lược thương hiệu, Hệ
              thống số &amp; Website, Sản xuất phim ảnh và Vận hành tăng trưởng Social.
            </p>
          </div>

          <div className="founders-grid mt-12 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {FOUNDERS.map((founder) => {
              const isFounder = founder.role === 'Founder';

              return (
                <article
                  key={founder.id}
                  className="founder-card group relative flex flex-col justify-between overflow-hidden rounded-3xl border border-white/10 bg-[#0E0E11] transition-colors duration-300 hover:border-[#FF7A00]/50"
                >
                  {/* Portrait Stage with Warm Orange Radial Halo */}
                  <div className="relative h-[300px] w-full overflow-hidden sm:h-[320px]">
                    <div
                      aria-hidden="true"
                      className="pointer-events-none absolute inset-0 transition-opacity duration-300 group-hover:opacity-100"
                      style={{
                        background:
                          'radial-gradient(circle at 50% 42%, rgba(255, 85, 0, 0.34), rgba(255, 184, 0, 0.1) 46%, transparent 72%)',
                      }}
                    />

                    <div
                      aria-hidden="true"
                      className="pointer-events-none absolute top-4 right-4 opacity-25 transition-transform duration-500 group-hover:rotate-45"
                    >
                      <ApertureMotif variant="ring" size={38} />
                    </div>

                    <img
                      src={founder.image}
                      alt={founder.imageAlt}
                      loading="lazy"
                      className="relative z-10 h-full w-full object-contain object-bottom px-3 pt-5 transition-transform duration-500 select-none group-hover:scale-[1.03]"
                    />

                    <div
                      aria-hidden="true"
                      className="pointer-events-none absolute inset-x-0 bottom-0 z-10 h-20 bg-gradient-to-t from-[#0E0E11] via-[#0E0E11]/60 to-transparent"
                    />
                  </div>

                  {/* Liquid Glass Nameplate Footer */}
                  <div className="relative z-20 -mt-5 px-3 pb-3">
                    <LiquidGlassCard
                      as="div"
                      variant="regular"
                      className="rounded-2xl"
                      contentClassName="p-4"
                    >
                      <div className="flex flex-wrap items-center justify-between gap-2">
                        <span
                          className={`rounded-full px-2.5 py-0.5 text-[11px] font-bold tracking-wider uppercase ${
                            isFounder
                              ? 'bg-brand-gradient text-[#050505]'
                              : 'border border-[#FF7A00]/45 bg-[#FF5500]/16 text-[#FFB800]'
                          }`}
                        >
                          {founder.role}
                        </span>
                      </div>

                      <h3 className="mt-2.5 font-display text-2xl leading-tight font-extrabold tracking-wide text-white uppercase">
                        {founder.name}
                      </h3>
                      <p className="mt-0.5 text-xs font-semibold text-[#FF7A00]">
                        {founder.specialty}
                      </p>
                      <p className="mt-2.5 text-xs leading-relaxed text-zinc-300">
                        {founder.bio}
                      </p>
                    </LiquidGlassCard>
                  </div>
                </article>
              );
            })}
          </div>
        </div>
      </section>

      {/* 4. Triết lý làm việc & CTA hợp tác */}
      <section className="border-t border-white/10 bg-[#08080A] py-20 sm:py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6">
          <div className="max-w-2xl">
            <div className="mb-3.5 inline-flex items-center gap-2 rounded-full border border-white/10 bg-[#0E0E11] px-3.5 py-1.5 text-[11px] font-semibold tracking-[0.14em] text-[#FFB800] uppercase">
              <Sparkles className="h-3.5 w-3.5 text-[#FF5500]" aria-hidden="true" />
              <span>TRIẾT LÝ LÀM VIỆC</span>
            </div>

            <h2 className="font-display text-3xl leading-[1.06] font-extrabold tracking-tight text-white uppercase sm:text-5xl">
              TINH GỌN TRONG CÁCH LÀM —{' '}
              <span className="text-brand-gradient">SẮC NÉT TRONG KẾT QUẢ</span>
            </h2>
          </div>

          <div className="philosophies-grid mt-10 grid grid-cols-1 gap-5 md:grid-cols-3">
            {ABOUT_PHILOSOPHIES.map((item) => (
              <article
                key={item.id}
                className="philosophy-card card-surface flex flex-col justify-between rounded-3xl p-6 sm:p-7"
              >
                <div>
                  <span className="tnum text-brand-gradient font-display text-4xl font-extrabold">
                    {item.number}
                  </span>
                  <h3 className="mt-4 text-xl font-bold leading-snug text-white">
                    {item.title}
                  </h3>
                  <p className="mt-2.5 text-sm leading-relaxed text-[#A1A1AA]">
                    {item.description}
                  </p>
                </div>

                <div className="mt-6 h-0.5 w-14 rounded-full bg-brand-gradient" aria-hidden="true" />
              </article>
            ))}
          </div>

          {/* Closing Collaboration CTA */}
          <div className="relative mt-14 overflow-hidden rounded-[2rem] border border-white/12 bg-[#0E0E11] p-7 sm:p-10 lg:p-12">
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_85%_20%,rgba(255,122,0,0.18),transparent_55%)]"
            />
            <div className="relative z-10 flex flex-col items-start justify-between gap-8 lg:flex-row lg:items-center">
              <div className="max-w-2xl">
                <p className="text-xs font-bold tracking-[0.16em] text-[#FFB800] uppercase">
                  ĐỒNG HÀNH CÙNG POCKET MEDIA
                </p>
                <h2 className="mt-2 font-display text-3xl leading-[1.06] font-extrabold tracking-tight text-white uppercase sm:text-5xl">
                  SẴN SÀNG ĐƯA THƯƠNG HIỆU CỦA BẠN{' '}
                  <span className="text-brand-gradient">GỌN TRONG MỘT HỆ SINH THÁI?</span>
                </h2>
                <p className="mt-3 text-sm leading-relaxed text-[#A1A1AA] sm:text-base">
                  Trao đổi trực tiếp cùng đội ngũ sáng lập để nhận lộ trình Branding, Marketing Plan,
                  quay dựng TikTok hoặc thuê DJI Osmo Pocket 4 Pro cho chiến dịch sắp tới.
                </p>
              </div>

              <div className="flex flex-wrap items-center gap-3.5">
                <button
                  type="button"
                  onClick={() => onOpenContact(ABOUT_CONSULT_PAYLOAD)}
                  className="bg-brand-gradient inline-flex min-h-[48px] cursor-pointer items-center gap-2 rounded-full px-6 text-sm font-bold tracking-wide text-[#050505] shadow-[0_8px_28px_-4px_rgba(255,106,0,0.5)] transition-[filter,transform] hover:brightness-110 active:scale-[0.98]"
                >
                  <span>Nhận tư vấn cùng Founders</span>
                  <ArrowUpRight className="h-4 w-4 shrink-0" aria-hidden="true" />
                </button>

                <Link
                  to="/#portfolio"
                  className="inline-flex min-h-[48px] items-center gap-2 rounded-full border border-white/15 bg-white/5 px-5 text-sm font-semibold text-white transition-colors hover:border-[#FF7A00]/65 hover:bg-white/10"
                >
                  <span>Xem dự án thực chiến</span>
                  <ArrowRight className="h-4 w-4 shrink-0" aria-hidden="true" />
                </Link>

                <Link
                  to="/thue-dji-pocket"
                  className="inline-flex min-h-[48px] items-center gap-2 rounded-full border border-[#FF7A00]/35 bg-[#FF5500]/10 px-5 text-sm font-semibold text-[#FFB800] transition-colors hover:bg-[#FF5500]/20"
                >
                  <span>Thuê DJI Pocket 4 Pro</span>
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
