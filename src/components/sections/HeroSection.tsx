import { ArrowUpRight, Camera, Clapperboard, Layers, Play } from 'lucide-react';
import { useRef, useState } from 'react';
import type {
  ContactModalPayload,
  HeroFloatingCard,
  HeroSlide,
  PreviewModalPayload,
} from '../../data/siteContent';
import { gsap, useGSAP } from '../../lib/gsap';
import { ApertureMotif } from '../ui/ApertureMotif';
import { LiquidGlassCard } from '../ui/LiquidGlassCard';

export interface HeroSectionProps {
  slides: HeroSlide[];
  showreel: PreviewModalPayload;
  onOpenContact: (payload: ContactModalPayload) => void;
  onOpenPreview: (payload: PreviewModalPayload) => void;
}

const HERO_CONSULT_PAYLOAD: ContactModalPayload = {
  mode: 'consultation',
  subjectLabel: 'Bắt đầu dự án cùng Pocket Media',
  prefillMessage:
    'Xin chào Pocket Media, mình muốn trao đổi brief và nhận đề xuất kế hoạch triển khai dự án mới.',
};

function renderCardIcon(iconName: HeroFloatingCard['iconName']) {
  switch (iconName) {
    case 'layers':
      return <Layers className="h-4 w-4 text-[#FFB800]" aria-hidden="true" />;
    case 'clapperboard':
      return <Clapperboard className="h-4 w-4 text-[#FF7A00]" aria-hidden="true" />;
    case 'camera':
      return <Camera className="h-4 w-4 text-[#FF5500]" aria-hidden="true" />;
  }
}

export function HeroSection({
  slides,
  showreel,
  onOpenContact,
  onOpenPreview,
}: HeroSectionProps) {
  const sectionRef = useRef<HTMLElement>(null);
  const apertureWrapRef = useRef<HTMLDivElement>(null);
  const [activeIndex, setActiveIndex] = useState(0);

  const safeSlides = slides.length > 0 ? slides : [];
  const activeSlide = safeSlides[activeIndex] ?? safeSlides[0];

  useGSAP(
    () => {
      const root = sectionRef.current;
      if (!root) return;

      const mm = gsap.matchMedia();

      mm.add('(prefers-reduced-motion: no-preference)', () => {
        const tl = gsap.timeline({ defaults: { ease: 'power3.out' } });
        tl.from('.hero-stagger', {
          y: 26,
          opacity: 0,
          duration: 0.72,
          stagger: 0.08,
          clearProps: 'transform,opacity',
        }).from(
          '.hero-glass-card',
          {
            x: 24,
            opacity: 0,
            duration: 0.65,
            stagger: 0.1,
            clearProps: 'transform,opacity',
          },
          '-=0.42',
        );
      });

      mm.add('(prefers-reduced-motion: no-preference) and (pointer: fine)', () => {
        const apertureEl = apertureWrapRef.current;
        if (!apertureEl) return;

        const xTo = gsap.quickTo(apertureEl, 'x', { duration: 0.65, ease: 'power3.out' });
        const yTo = gsap.quickTo(apertureEl, 'y', { duration: 0.65, ease: 'power3.out' });
        const rotTo = gsap.quickTo(apertureEl, 'rotation', {
          duration: 0.8,
          ease: 'power3.out',
        });

        const onMouseMove = (event: MouseEvent) => {
          const rect = root.getBoundingClientRect();
          const nx = (event.clientX - rect.left) / rect.width - 0.5;
          const ny = (event.clientY - rect.top) / rect.height - 0.5;
          xTo(nx * 36);
          yTo(ny * 26);
          rotTo(nx * 24);
        };

        const onMouseLeave = () => {
          xTo(0);
          yTo(0);
          rotTo(0);
        };

        root.addEventListener('mousemove', onMouseMove);
        root.addEventListener('mouseleave', onMouseLeave);

        return () => {
          root.removeEventListener('mousemove', onMouseMove);
          root.removeEventListener('mouseleave', onMouseLeave);
        };
      });
    },
    { scope: sectionRef },
  );

  if (!activeSlide) {
    return null;
  }

  return (
    <section
      id="top"
      ref={sectionRef}
      className="relative flex min-h-[100svh] w-full flex-col justify-between overflow-hidden bg-[#050505] pt-28 pb-12 sm:pt-32 sm:pb-16 lg:pt-36"
    >
      {/* Background studio visual & atmospheric cam-vang glow */}
      <div className="pointer-events-none absolute inset-0 z-0 overflow-hidden">
        <div
          aria-hidden="true"
          className="absolute -top-24 right-[-10%] h-[520px] w-[520px] rounded-full opacity-30 blur-[120px]"
          style={{
            background:
              'radial-gradient(circle, rgba(255,122,0,0.65) 0%, rgba(255,77,0,0.18) 55%, transparent 75%)',
          }}
        />
        <img
          key={activeSlide.id}
          src={activeSlide.image}
          alt={activeSlide.imageAlt}
          className="h-full w-full object-cover object-center opacity-70 transition-opacity duration-500 sm:opacity-80"
        />
        <div
          aria-hidden="true"
          className="absolute inset-0 bg-gradient-to-r from-[#050505] via-[#050505]/82 to-[#050505]/30"
        />
        <div
          aria-hidden="true"
          className="absolute inset-0 bg-gradient-to-t from-[#050505] via-transparent to-[#050505]/75"
        />

        {/* Editorial Outline Watermark */}
        <div
          aria-hidden="true"
          className="font-display text-outline absolute right-4 bottom-10 hidden text-[10rem] leading-none font-extrabold tracking-tight uppercase opacity-12 select-none lg:block xl:text-[13rem]"
        >
          POCKET
        </div>

        {/* Mouse-reactive Aperture Ring */}
        <div
          ref={apertureWrapRef}
          aria-hidden="true"
          className="absolute top-[18%] right-[12%] hidden opacity-55 will-change-transform lg:block"
        >
          <ApertureMotif variant="ring" size={340} animated />
        </div>
      </div>

      {/* Main Content */}
      <div className="relative z-10 mx-auto my-auto grid w-full max-w-7xl grid-cols-1 items-end gap-10 px-4 sm:px-6 lg:grid-cols-12 lg:gap-8">
        {/* Left Editorial Column */}
        <div className="lg:col-span-7">
          <div className="hero-stagger mb-5 inline-flex items-center gap-2 rounded-full border border-white/12 bg-[#0E0E11]/85 px-3.5 py-1.5 text-[11px] font-semibold tracking-[0.12em] whitespace-nowrap text-[#FFB800] uppercase sm:gap-2.5 sm:px-4 sm:text-xs sm:tracking-[0.18em]">
            <span className="h-2 w-2 shrink-0 rounded-full bg-[#FF5500]" aria-hidden="true" />
            <span>{activeSlide.tagline}</span>
          </div>

          <h1 className="hero-stagger font-display text-5xl leading-[1.03] font-extrabold tracking-[-0.02em] uppercase sm:text-7xl xl:text-[5.5rem]">
            <span className="block text-white">{activeSlide.headlineSolidTop}</span>
            <span className="text-brand-gradient block">{activeSlide.headlineAccent}</span>
            <span className="text-outline block">{activeSlide.headlineOutline}</span>
          </h1>

          <p className="hero-stagger mt-5 max-w-xl text-sm leading-relaxed text-[#A1A1AA] sm:text-base">
            {activeSlide.description}
          </p>

          <div className="hero-stagger mt-7 flex flex-wrap items-center gap-3.5">
            <button
              type="button"
              onClick={() => onOpenContact(HERO_CONSULT_PAYLOAD)}
              className="bg-brand-gradient inline-flex min-h-[48px] cursor-pointer items-center gap-2 rounded-full px-6 text-sm font-bold tracking-wide text-[#050505] transition-[filter,transform] hover:brightness-110 active:scale-[0.97] sm:px-7 sm:text-base"
            >
              <span>Bắt đầu dự án</span>
              <ArrowUpRight className="h-4 w-4 shrink-0" aria-hidden="true" />
            </button>

            <LiquidGlassCard
              as="button"
              variant="clear"
              onClick={() => onOpenPreview(showreel)}
              ariaLabel="Xem Showreel Pocket Media"
              className="cursor-pointer rounded-full transition-transform hover:brightness-110 active:scale-[0.97]"
              contentClassName="inline-flex min-h-[48px] items-center gap-2.5 px-5 text-sm font-semibold text-white sm:px-6 sm:text-base"
            >
              <span className="bg-brand-gradient inline-flex h-6 w-6 items-center justify-center rounded-full text-[#050505]">
                <Play className="h-3 w-3 fill-current" aria-hidden="true" />
              </span>
              <span>Xem Showreel</span>
            </LiquidGlassCard>
          </div>
        </div>

        {/* Right Floating Liquid Glass Cards & Slide Switcher */}
        <div className="flex flex-col items-stretch justify-end gap-3.5 lg:col-span-5 lg:items-end">
          {activeSlide.floatingCards.map((card) => (
            <LiquidGlassCard
              key={card.id}
              as="div"
              variant="regular"
              className="hero-glass-card w-full rounded-2xl lg:max-w-[340px]"
              contentClassName="flex items-start gap-3.5 p-3.5 sm:p-4"
            >
              <span className="mt-0.5 inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-xl border border-[#FF7A00]/30 bg-[#FF5500]/12">
                {renderCardIcon(card.iconName)}
              </span>
              <div className="min-w-0">
                <p className="text-sm font-bold text-white">{card.title}</p>
                <p className="mt-0.5 text-xs leading-snug text-[#A1A1AA]">{card.subtitle}</p>
              </div>
            </LiquidGlassCard>
          ))}

          {/* Slide Switcher 01 — 04 */}
          <div className="hero-stagger mt-2 flex w-full items-center justify-between gap-4 rounded-full border border-white/10 bg-[#0E0E11]/85 px-4 py-2 lg:max-w-[340px]">
            <div className="flex items-center gap-1.5" role="tablist" aria-label="Chuyển nội dung nổi bật">
              {safeSlides.map((slide, idx) => {
                const isActive = idx === activeIndex;
                return (
                  <button
                    key={slide.id}
                    type="button"
                    role="tab"
                    aria-selected={isActive}
                    aria-label={`Slide ${slide.indexLabel}: ${slide.tagline}`}
                    onClick={() => setActiveIndex(idx)}
                    className={`tnum min-h-[36px] min-w-[36px] cursor-pointer rounded-full px-2.5 text-xs font-bold transition-colors ${
                      isActive
                        ? 'bg-brand-gradient text-[#050505]'
                        : 'text-zinc-400 hover:bg-white/8 hover:text-white'
                    }`}
                  >
                    {slide.indexLabel}
                  </button>
                );
              })}
            </div>

            <div className="tnum flex items-center gap-2 text-xs font-semibold text-zinc-400">
              <span className="text-white">{activeSlide.indexLabel}</span>
              <span className="h-[1px] w-6 bg-white/25" aria-hidden="true" />
              <span>0{safeSlides.length}</span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
