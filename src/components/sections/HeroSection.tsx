import { ArrowRight, Camera, Clapperboard, Layers, Play } from 'lucide-react';
import { Fragment, useRef, useState } from 'react';
import type {
  ContactModalPayload,
  HeroFloatingCard,
  HeroSlide,
  PreviewModalPayload,
} from '../../data/siteContent';
import { gsap, useGSAP } from '../../lib/gsap';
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
      return <Clapperboard className="h-4 w-4 text-[#FFA200]" aria-hidden="true" />;
    case 'camera':
      return <Camera className="h-4 w-4 text-[#FF8A00]" aria-hidden="true" />;
  }
}

export function HeroSection({
  slides,
  showreel,
  onOpenContact,
  onOpenPreview,
}: HeroSectionProps) {
  const sectionRef = useRef<HTMLElement>(null);
  const stageParallaxRef = useRef<HTMLDivElement>(null);
  const stageFloatRef = useRef<HTMLDivElement>(null);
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
          y: 24,
          opacity: 0,
          duration: 0.68,
          stagger: 0.08,
          clearProps: 'transform,opacity',
        });

        if (stageParallaxRef.current) {
          tl.from(
            stageParallaxRef.current,
            {
              scale: 0.94,
              opacity: 0,
              duration: 0.85,
              clearProps: 'transform,opacity',
            },
            '-=0.52',
          );
        }

        tl.from(
          '.hero-glass-card',
          {
            x: 24,
            opacity: 0,
            duration: 0.65,
            stagger: 0.1,
            clearProps: 'transform,opacity',
          },
          '-=0.55',
        );

        if (stageFloatRef.current) {
          gsap.to(stageFloatRef.current, {
            y: -4,
            scale: 1.012,
            duration: 3.6,
            ease: 'sine.inOut',
            repeat: -1,
            yoyo: true,
          });
        }
      });

      mm.add('(prefers-reduced-motion: no-preference) and (pointer: fine)', () => {
        const stageEl = stageParallaxRef.current;
        if (!stageEl) return;

        const xTo = gsap.quickTo(stageEl, 'x', { duration: 0.75, ease: 'power3.out' });
        const yTo = gsap.quickTo(stageEl, 'y', { duration: 0.75, ease: 'power3.out' });
        const rotTo = gsap.quickTo(stageEl, 'rotation', {
          duration: 0.9,
          ease: 'power3.out',
        });

        const onMouseMove = (event: MouseEvent) => {
          const rect = root.getBoundingClientRect();
          const nx = (event.clientX - rect.left) / rect.width - 0.5;
          const ny = (event.clientY - rect.top) / rect.height - 0.5;
          xTo(nx * 16);
          yTo(ny * 8);
          rotTo(nx * 1.5);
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

  const headlineThird = activeSlide.headlineOutline.trim();
  const hasTrailingDot = headlineThird.endsWith('.');
  const headlineThirdBase = hasTrailingDot ? headlineThird.slice(0, -1) : headlineThird;

  return (
    <section
      id="top"
      ref={sectionRef}
      className="relative flex min-h-[100svh] w-full flex-col justify-center overflow-hidden bg-[#050505] pt-28 pb-12 sm:pt-32 sm:pb-16 lg:pt-28 lg:pb-10"
    >
      {/* Atmospheric Studio Lighting Backdrop */}
      <div className="pointer-events-none absolute inset-0 z-0 overflow-hidden">
        {/* Diagonal warm amber light rays from top-right */}
        <div
          aria-hidden="true"
          className="absolute -top-40 right-[-8%] h-[135%] w-[460px] rotate-[-32deg] opacity-35 blur-[85px]"
          style={{
            background:
              'linear-gradient(180deg, rgba(255, 168, 38, 0.42) 0%, rgba(255, 94, 0, 0.14) 55%, transparent 90%)',
          }}
        />
        <div
          aria-hidden="true"
          className="absolute -top-28 right-[14%] h-[120%] w-[180px] rotate-[-32deg] opacity-25 blur-[55px]"
          style={{
            background:
              'linear-gradient(180deg, rgba(255, 198, 72, 0.36) 0%, rgba(255, 102, 0, 0.1) 50%, transparent 85%)',
          }}
        />

        {/* Warm centered radial backlight behind the 3D stage */}
        <div
          aria-hidden="true"
          className="absolute top-[46%] left-1/2 h-[540px] w-[540px] -translate-x-1/2 -translate-y-1/2 rounded-full opacity-55 blur-[115px] lg:left-[52%]"
          style={{
            background:
              'radial-gradient(circle, rgba(255, 106, 0, 0.34) 0%, rgba(255, 77, 0, 0.12) 48%, transparent 74%)',
          }}
        />

        {/* Subtle warm pedestal horizon sweep near bottom */}
        <div
          aria-hidden="true"
          className="absolute inset-x-0 bottom-0 h-28 opacity-75"
          style={{
            background:
              'radial-gradient(ellipse 65% 90% at 52% 100%, rgba(255, 122, 0, 0.16) 0%, rgba(255, 85, 0, 0.04) 52%, transparent 80%)',
          }}
        />
        <div
          aria-hidden="true"
          className="absolute inset-x-0 bottom-0 h-px opacity-55"
          style={{
            background:
              'linear-gradient(90deg, transparent 5%, rgba(255, 138, 0, 0.55) 50%, transparent 95%)',
          }}
        />
      </div>

      {/* 3-Column Hero Content */}
      <div className="relative z-10 mx-auto my-auto grid w-full max-w-7xl grid-cols-1 items-center gap-8 px-4 sm:px-6 lg:grid-cols-12 lg:gap-4">
        {/* Left Editorial Column */}
        <div className="relative z-20 lg:col-span-5">
          <div className="hero-stagger mb-5 inline-flex items-center gap-2 rounded-full border border-[#FF7A00]/35 bg-[#120D0A]/80 px-3.5 py-1.5 text-[11px] font-semibold tracking-[0.14em] whitespace-nowrap text-[#FFB800] uppercase backdrop-blur-md sm:gap-2.5 sm:px-4 sm:text-xs sm:tracking-[0.18em]">
            <span
              className="h-2 w-2 shrink-0 rounded-full bg-[#FF6600] shadow-[0_0_10px_#FF6600]"
              aria-hidden="true"
            />
            <span>{activeSlide.tagline}</span>
          </div>

          <h1 className="hero-stagger font-sans font-black italic uppercase tracking-[-0.025em]">
            <span className="block pr-3 text-[2.6rem] leading-[1.06] text-white sm:text-[3.4rem] lg:text-[3.45rem] xl:text-[4.1rem]">
              {activeSlide.headlineSolidTop}
            </span>

            <span className="block">
              <span className="text-hero-accent-gradient inline-block py-0.5 pr-4 text-[2.75rem] leading-[1.08] sm:text-[3.6rem] lg:text-[3.65rem] xl:text-[4.35rem]">
                {activeSlide.headlineAccent}
              </span>
            </span>

            <span className="block pr-3 text-[2rem] leading-[1.12] text-white sm:text-[2.65rem] lg:text-[2.55rem] xl:text-[3.05rem]">
              {headlineThirdBase}
              {hasTrailingDot && <span className="text-[#FF7A00]">.</span>}
            </span>
          </h1>

          <p className="hero-stagger mt-5 max-w-[440px] text-sm leading-[1.68] text-zinc-300/90 sm:text-[15px]">
            {activeSlide.description}
          </p>

          <div className="hero-stagger mt-7 flex flex-wrap items-center gap-3.5">
            <button
              type="button"
              onClick={() => onOpenContact(HERO_CONSULT_PAYLOAD)}
              className="bg-brand-gradient inline-flex min-h-[48px] cursor-pointer items-center gap-2 rounded-full px-6 text-sm font-bold tracking-wide text-[#050505] shadow-[0_8px_30px_-4px_rgba(255,106,0,0.52)] transition-[filter,transform] hover:brightness-110 active:scale-[0.97] sm:px-7 sm:text-base"
            >
              <span>Bắt đầu dự án</span>
              <ArrowRight className="h-4 w-4 shrink-0" aria-hidden="true" />
            </button>

            <LiquidGlassCard
              as="button"
              variant="flat"
              onClick={() => onOpenPreview(showreel)}
              ariaLabel="Xem Showreel Pocket Media"
              className="lg-flat-btn cursor-pointer rounded-full transition-[background-color,border-color,transform] duration-200 hover:bg-white/[0.07] hover:border-white/30 active:scale-[0.97]"
              contentClassName="inline-flex min-h-[48px] items-center gap-2.5 px-5 text-sm font-semibold text-white sm:px-6 sm:text-base"
            >
              <span className="inline-flex h-6 w-6 items-center justify-center rounded-full border border-[#FF9900] bg-transparent text-[#FFB800]">
                <Play className="ml-0.5 h-2.5 w-2.5 fill-current" aria-hidden="true" />
              </span>
              <span>Xem Showreel</span>
            </LiquidGlassCard>
          </div>
        </div>

        {/* Center 3D Studio Stage */}
        <div className="relative z-10 flex items-center justify-center lg:col-span-4">
          <div
            ref={stageParallaxRef}
            className="relative flex w-full items-center justify-center will-change-transform"
          >
            <div ref={stageFloatRef} className="relative flex w-full items-center justify-center">
              <div
                aria-hidden="true"
                className="pointer-events-none absolute bottom-[4%] h-24 w-[78%] rounded-full bg-[#FF6A00]/22 blur-[42px]"
              />
              <img
                key={activeSlide.id}
                src={activeSlide.image}
                alt={activeSlide.imageAlt}
                className="hero-stage-mask pointer-events-none mx-auto w-full max-w-[380px] object-contain select-none sm:max-w-[460px] lg:w-[144%] lg:max-w-none lg:-mx-[22%]"
              />
            </div>
          </div>
        </div>

        {/* Right Floating Liquid Glass Cards & Open Slide Timeline */}
        <div className="relative z-20 flex flex-col items-stretch justify-center gap-3.5 lg:col-span-3 lg:items-end">
          {activeSlide.floatingCards.map((card) => (
            <LiquidGlassCard
              key={card.id}
              as="div"
              variant="flat"
              className="hero-glass-card lg-flat-card w-full rounded-[20px] transition-[transform,background-color,border-color] duration-200 hover:-translate-y-0.5 hover:bg-white/[0.05] hover:border-white/[0.14] lg:max-w-[300px] xl:max-w-[316px]"
              contentClassName="flex items-start gap-3.5 p-3.5 sm:p-4"
            >
              <span className="mt-0.5 inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-white/[0.05]">
                {renderCardIcon(card.iconName)}
              </span>
              <div className="min-w-0">
                <p className="text-sm font-bold text-white">{card.title}</p>
                <p className="mt-0.5 text-xs leading-snug text-[#A1A1AA]">{card.subtitle}</p>
              </div>
            </LiquidGlassCard>
          ))}

          {/* Open Inline Slide Timeline 01 — 02 — 03 — 04 */}
          <div
            role="tablist"
            aria-label="Chuyển nội dung nổi bật"
            className="hero-stagger mt-2 flex w-full items-center justify-between gap-2 px-1 lg:max-w-[300px] xl:max-w-[316px]"
          >
            {safeSlides.map((slide, idx) => {
              const isActive = idx === activeIndex;
              return (
                <Fragment key={slide.id}>
                  <button
                    type="button"
                    role="tab"
                    aria-selected={isActive}
                    aria-label={`Slide ${slide.indexLabel}: ${slide.tagline}`}
                    onClick={() => setActiveIndex(idx)}
                    className={`tnum inline-flex h-9 min-h-[36px] min-w-[36px] shrink-0 cursor-pointer items-center justify-center rounded-full px-2 text-xs font-bold transition-all duration-200 ${
                      isActive
                        ? 'bg-brand-gradient font-extrabold text-[#050505] shadow-[0_0_20px_rgba(255,122,0,0.65)]'
                        : 'text-zinc-300 hover:bg-white/10 hover:text-white'
                    }`}
                  >
                    {slide.indexLabel}
                  </button>
                  {idx < safeSlides.length - 1 && (
                    <span aria-hidden="true" className="h-px flex-1 bg-white/22" />
                  )}
                </Fragment>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
