import { Shield, Sparkles, Target, Zap } from 'lucide-react';
import { useRef } from 'react';
import type { CoreValueItem, ProcessStepItem } from '../../data/siteContent';
import { gsap, useGSAP } from '../../lib/gsap';
import { ApertureMotif } from '../ui/ApertureMotif';

export interface ProcessSectionProps {
  coreValues: CoreValueItem[];
  steps: ProcessStepItem[];
}

function renderCoreValueIcon(iconName: CoreValueItem['iconName']) {
  const iconClass = 'h-5 w-5 text-[#FF7A00]';
  switch (iconName) {
    case 'zap':
      return <Zap className={iconClass} strokeWidth={1.75} aria-hidden="true" />;
    case 'target':
      return <Target className={iconClass} strokeWidth={1.75} aria-hidden="true" />;
    case 'sparkles':
      return <Sparkles className={iconClass} strokeWidth={1.75} aria-hidden="true" />;
    case 'shield':
      return <Shield className={iconClass} strokeWidth={1.75} aria-hidden="true" />;
  }
}

export function ProcessSection({ coreValues, steps }: ProcessSectionProps) {
  const sectionRef = useRef<HTMLElement>(null);

  useGSAP(
    () => {
      const root = sectionRef.current;
      if (!root) return;

      const mm = gsap.matchMedia();

      mm.add('(prefers-reduced-motion: no-preference)', () => {
        gsap.from('.core-value-item', {
          y: 22,
          opacity: 0,
          duration: 0.6,
          stagger: 0.08,
          ease: 'power3.out',
          clearProps: 'transform,opacity',
          scrollTrigger: {
            trigger: '.core-values-bar',
            start: 'top 85%',
            once: true,
          },
        });

        gsap.from('.process-header', {
          y: 22,
          opacity: 0,
          duration: 0.62,
          ease: 'power3.out',
          clearProps: 'transform,opacity',
          scrollTrigger: {
            trigger: '.process-header',
            start: 'top 85%',
            once: true,
          },
        });

        gsap.from('.process-step-card', {
          y: 28,
          opacity: 0,
          duration: 0.65,
          stagger: 0.1,
          ease: 'power3.out',
          clearProps: 'transform,opacity',
          scrollTrigger: {
            trigger: '.process-steps-grid',
            start: 'top 92%',
            once: true,
          },
        });
      });
    },
    { scope: sectionRef, dependencies: [coreValues, steps] },
  );

  return (
    <section
      id="quy-trinh"
      ref={sectionRef}
      className="relative scroll-mt-28 bg-[#050505] py-20 sm:py-24 lg:py-28"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6">
        {/* Top 4-Column Core Values Hairline Bar */}
        <div className="core-values-bar overflow-hidden rounded-3xl border border-white/[0.08] bg-[#0E0E11]">
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4">
            {coreValues.map((value, idx) => {
              const borderClasses = [
                'border-white/[0.08]',
                idx < coreValues.length - 1 ? 'border-b' : '',
                idx < 2 ? 'sm:border-b' : 'sm:border-b-0',
                idx % 2 === 1 ? 'sm:border-l' : '',
                'lg:border-b-0',
                idx > 0 ? 'lg:border-l' : 'lg:border-l-0',
              ]
                .filter(Boolean)
                .join(' ');

              return (
                <div
                  key={value.id}
                  className={`core-value-item flex flex-col gap-3.5 p-6 sm:p-7 ${borderClasses}`}
                >
                  <div className="flex items-center justify-between gap-3">
                    <span className="inline-flex h-10 w-10 items-center justify-center rounded-xl border border-[#FF7A00]/28 bg-[#FF5500]/10">
                      {renderCoreValueIcon(value.iconName)}
                    </span>
                    <span className="tnum text-[11px] font-semibold tracking-[0.18em] text-[#A1A1AA] uppercase">
                      0{idx + 1}
                    </span>
                  </div>

                  <div>
                    <h3 className="text-base font-bold text-white sm:text-lg">{value.title}</h3>
                    <p className="mt-1.5 text-sm leading-relaxed text-[#A1A1AA]">
                      {value.description}
                    </p>
                  </div>
                </div>
              );
            })}
          </div>
        </div>

        {/* 4-Step Production Workflow */}
        <div className="mt-16 lg:mt-20">
          <div className="process-header mb-10 flex flex-col justify-between gap-5 lg:mb-12 lg:flex-row lg:items-end">
            <div>
              <div className="mb-3.5 inline-flex items-center gap-2 rounded-full border border-white/10 bg-[#0E0E11] px-3.5 py-1.5 text-[11px] font-semibold tracking-[0.12em] whitespace-nowrap text-[#FFB800] uppercase sm:text-xs sm:tracking-[0.18em]">
                <span className="h-1.5 w-1.5 shrink-0 rounded-full bg-[#FF5500]" aria-hidden="true" />
                <span>QUY TRÌNH TRIỂN KHAI</span>
              </div>

              <h2 className="font-display text-4xl leading-[1.03] font-extrabold tracking-tight text-white uppercase sm:text-5xl lg:text-6xl">
                4 BƯỚC <span className="text-brand-gradient">TINH GỌN</span>
                <span className="text-outline block">TỪ BRIEF TỚI BÀN GIAO</span>
              </h2>
            </div>

            <p className="max-w-md text-sm leading-relaxed text-[#A1A1AA] sm:text-base">
              Mỗi dự án đều có timeline rõ ràng theo ngày, đầu mối phụ trách xuyên suốt và kiểm
              duyệt chất lượng trước khi bàn giao.
            </p>
          </div>

          <div className="process-steps-grid relative">
            {/* Desktop Horizontal Progressive Connector */}
            <div
              aria-hidden="true"
              className="pointer-events-none absolute top-10 right-12 left-12 hidden h-[1px] bg-gradient-to-r from-[#FF4D00]/45 via-[#FF7A00]/65 to-[#FFB800]/75 lg:block"
            />

            <div className="grid grid-cols-1 gap-5 md:grid-cols-2 lg:grid-cols-4">
              {steps.map((step, idx) => {
                const isFinalStep = idx === steps.length - 1;
                const progressWidth = `${((idx + 1) / steps.length) * 100}%`;

                return (
                  <article
                    key={step.id}
                    className="process-step-card card-surface group relative flex flex-col justify-between rounded-2xl p-6"
                  >
                    <div>
                      {/* Step Node & Aperture Detail */}
                      <div className="relative z-10 flex items-center justify-between gap-3">
                        <div className="inline-flex items-center gap-2.5">
                          <span
                            className={`font-display tnum inline-flex h-10 w-10 items-center justify-center rounded-full text-lg font-extrabold ${
                              isFinalStep
                                ? 'bg-brand-gradient text-[#050505] shadow-[0_0_24px_rgba(255,122,0,0.4)]'
                                : 'border border-[#FF7A00]/45 bg-[#141418] text-[#FFB800]'
                            }`}
                          >
                            {step.step}
                          </span>
                          <span className="text-[11px] font-bold tracking-[0.16em] text-[#FF7A00] uppercase">
                            {step.subtitle}
                          </span>
                        </div>

                        <ApertureMotif
                          variant={isFinalStep ? 'solid-badge' : 'ring'}
                          size={28}
                          className="opacity-70 transition-transform duration-300 group-hover:rotate-45 group-hover:opacity-100"
                        />
                      </div>

                      <h3 className="mt-5 text-xl font-bold text-white">{step.title}</h3>
                      <p className="mt-2.5 text-sm leading-relaxed text-[#A1A1AA]">
                        {step.description}
                      </p>
                    </div>

                    {/* Progressive Cam-Vang Rail */}
                    <div className="mt-6 pt-4">
                      <div className="h-1 w-full overflow-hidden rounded-full bg-white/[0.07]">
                        <div
                          aria-hidden="true"
                          className="bg-brand-gradient h-full rounded-full"
                          style={{ width: progressWidth }}
                        />
                      </div>
                    </div>
                  </article>
                );
              })}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
