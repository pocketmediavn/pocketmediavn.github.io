import { useRef } from 'react';
import type { MarqueeItem } from '../../data/siteContent';
import { gsap, useGSAP } from '../../lib/gsap';
import { ApertureMotif } from '../ui/ApertureMotif';

export interface MarqueeRibbonProps {
  items: MarqueeItem[];
}

export function MarqueeRibbon({ items }: MarqueeRibbonProps) {
  const containerRef = useRef<HTMLDivElement>(null);
  const trackRef = useRef<HTMLDivElement>(null);
  const tweenRef = useRef<gsap.core.Tween | null>(null);

  useGSAP(
    () => {
      const track = trackRef.current;
      if (!track || items.length === 0) return;

      const mm = gsap.matchMedia();

      mm.add('(prefers-reduced-motion: no-preference)', () => {
        const tween = gsap.to(track, {
          xPercent: -50,
          duration: 24,
          ease: 'none',
          repeat: -1,
        });
        tweenRef.current = tween;

        return () => {
          tween.kill();
          tweenRef.current = null;
        };
      });

      mm.add('(prefers-reduced-motion: reduce)', () => {
        gsap.set(track, { xPercent: 0 });
        tweenRef.current = null;
      });
    },
    { scope: containerRef, dependencies: [items] },
  );

  if (items.length === 0) {
    return null;
  }

  // Repeat items twice per half so wide viewports never expose a gap before -50% wraps
  const repeatedSet = [...items, ...items];

  const handlePause = () => {
    tweenRef.current?.pause();
  };

  const handleResume = () => {
    tweenRef.current?.resume();
  };

  const renderHalf = (isDuplicate: boolean) => (
    <div
      aria-hidden={isDuplicate ? 'true' : undefined}
      className="flex shrink-0 items-center gap-6 pr-6 sm:gap-8 sm:pr-8"
    >
      {repeatedSet.map((item, idx) => (
        <div
          key={`${isDuplicate ? 'dup' : 'main'}-${item.id}-${idx}`}
          className="flex shrink-0 items-center gap-6 sm:gap-8"
        >
          <span className="font-display text-2xl leading-none font-extrabold tracking-[0.06em] whitespace-nowrap text-[#050505] uppercase sm:text-3xl lg:text-4xl">
            {item.label}
          </span>
          <span className="inline-flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-[#050505] shadow-[0_2px_10px_rgba(0,0,0,0.28)] sm:h-9 sm:w-9">
            <ApertureMotif variant="ring" size={22} />
          </span>
        </div>
      ))}
    </div>
  );

  return (
    <div
      ref={containerRef}
      aria-label="Năng lực cốt lõi Pocket Media"
      className="relative z-20 w-full overflow-x-clip py-6 sm:py-8"
    >
      <div
        onMouseEnter={handlePause}
        onMouseLeave={handleResume}
        onFocusCapture={handlePause}
        onBlurCapture={handleResume}
        className="bg-brand-gradient -mx-4 -rotate-2 border-y border-[#050505]/20 py-3.5 shadow-[0_14px_40px_rgba(255,85,0,0.25)] sm:py-4"
      >
        <div ref={trackRef} className="flex w-max items-center will-change-transform">
          {renderHalf(false)}
          {renderHalf(true)}
        </div>
      </div>
    </div>
  );
}
