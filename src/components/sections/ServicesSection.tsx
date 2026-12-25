import { ArrowUpRight, Check, Compass, Film, Globe, Palette } from 'lucide-react';
import { useRef } from 'react';
import type { ContactModalPayload, ServiceItem } from '../../data/siteContent';
import { gsap, useGSAP } from '../../lib/gsap';
import { LiquidGlassCard } from '../ui/LiquidGlassCard';

export interface ServicesSectionProps {
  services: ServiceItem[];
  onOpenContact: (payload: ContactModalPayload) => void;
}

function renderServiceIcon(iconName: ServiceItem['iconName'], isFeatured: boolean) {
  const iconClass = isFeatured ? 'h-5 w-5 text-[#FFB800]' : 'h-5 w-5 text-[#FF7A00]';
  switch (iconName) {
    case 'palette':
      return <Palette className={iconClass} aria-hidden="true" />;
    case 'compass':
      return <Compass className={iconClass} aria-hidden="true" />;
    case 'film':
      return <Film className={iconClass} aria-hidden="true" />;
    case 'globe':
      return <Globe className={iconClass} aria-hidden="true" />;
  }
}

export function ServicesSection({ services, onOpenContact }: ServicesSectionProps) {
  const sectionRef = useRef<HTMLElement>(null);

  useGSAP(
    () => {
      const root = sectionRef.current;
      if (!root) return;

      const mm = gsap.matchMedia();

      mm.add('(prefers-reduced-motion: no-preference)', () => {
        gsap.from('.services-header', {
          y: 24,
          opacity: 0,
          duration: 0.65,
          ease: 'power3.out',
          clearProps: 'transform,opacity',
          scrollTrigger: {
            trigger: root,
            start: 'top 82%',
            once: true,
          },
        });

        gsap.from('.service-card', {
          y: 30,
          opacity: 0,
          duration: 0.68,
          stagger: 0.1,
          ease: 'power3.out',
          clearProps: 'transform,opacity',
          scrollTrigger: {
            trigger: '.services-grid',
            start: 'top 90%',
            once: true,
          },
        });
      });
    },
    { scope: sectionRef, dependencies: [services] },
  );

  const handleConsultService = (service: ServiceItem) => {
    onOpenContact({
      mode: 'consultation',
      subjectLabel: `Tư vấn dịch vụ: ${service.title}`,
      prefillMessage: `Xin chào Pocket Media, mình muốn nhận tư vấn chi tiết và báo giá cho dịch vụ "${service.title}" (${service.shortTag}).`,
    });
  };

  return (
    <section
      id="services"
      ref={sectionRef}
      className="relative scroll-mt-28 bg-[#050505] py-20 sm:py-24 lg:py-28"
    >
      {/* Subtle ambient glow behind featured grid */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute top-1/3 left-1/2 h-[440px] w-[620px] -translate-x-1/2 rounded-full opacity-16 blur-[130px]"
        style={{
          background:
            'radial-gradient(circle, rgba(255,85,0,0.55) 0%, rgba(255,184,0,0.12) 55%, transparent 75%)',
        }}
      />

      <div className="relative z-10 mx-auto max-w-7xl px-4 sm:px-6">
        {/* Section Header */}
        <div className="services-header mb-12 flex flex-col justify-between gap-6 lg:mb-14 lg:flex-row lg:items-end">
          <div className="max-w-2xl">
            <div className="mb-4 inline-flex items-center gap-2 rounded-full border border-white/10 bg-[#0E0E11] px-3.5 py-1.5 text-[11px] font-semibold tracking-[0.12em] whitespace-nowrap text-[#FFB800] uppercase sm:text-xs sm:tracking-[0.18em]">
              <span className="h-1.5 w-1.5 shrink-0 rounded-full bg-[#FF5500]" aria-hidden="true" />
              <span>HỆ SINH THÁI DỊCH VỤ</span>
            </div>

            <h2 className="font-display text-4xl leading-[1.03] font-extrabold tracking-tight text-white uppercase sm:text-5xl lg:text-6xl">
              MARKETING <span className="text-brand-gradient">ALL-IN-ONE</span>
              <span className="text-outline block">TỪ Ý TƯỞNG ĐẾN TĂNG TRƯỞNG</span>
            </h2>
          </div>

          <p className="max-w-md text-sm leading-relaxed text-[#A1A1AA] sm:text-base">
            Bốn mảnh ghép chuyên sâu vận hành đồng bộ — giúp thương hiệu nhất quán từ bộ nhận diện,
            kế hoạch truyền thông, video triệu view đến nền tảng chuyển đổi số.
          </p>
        </div>

        {/* 2x2 Bento / Dark Service Grid */}
        <div className="services-grid grid grid-cols-1 gap-5 md:grid-cols-2 lg:gap-6">
          {services.map((service) => {
            const isFeatured = Boolean(service.featured);

            const cardBody = (
              <>
                <div>
                  {/* Top Meta Row */}
                  <div className="flex items-start justify-between gap-4">
                    <div className="flex items-center gap-3.5">
                      <span
                        className={`inline-flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl border transition-transform duration-300 group-hover:scale-105 ${
                          isFeatured
                            ? 'border-[#FFB800]/45 bg-[#FF5500]/20 shadow-[0_0_24px_rgba(255,122,0,0.28)]'
                            : 'border-white/12 bg-[#141418] group-hover:border-[#FF7A00]/45'
                        }`}
                      >
                        {renderServiceIcon(service.iconName, isFeatured)}
                      </span>

                      <div>
                        <span className="block text-[11px] font-bold tracking-[0.18em] text-[#FF7A00] uppercase">
                          {service.shortTag}
                        </span>
                        <span className="tnum mt-0.5 inline-block text-xs font-medium text-[#A1A1AA]">
                          {service.accentStat}
                        </span>
                      </div>
                    </div>

                    <span
                      className={`font-display tnum text-3xl leading-none font-extrabold sm:text-4xl ${
                        isFeatured ? 'text-brand-gradient' : 'text-white/22 group-hover:text-white/45'
                      } transition-colors duration-300`}
                    >
                      {service.number}
                    </span>
                  </div>

                  {/* Title & Description */}
                  <h3 className="mt-6 text-xl font-bold tracking-tight text-white sm:text-2xl">
                    {service.title}
                  </h3>
                  <p className="mt-3 text-sm leading-relaxed text-[#A1A1AA] sm:text-[15px]">
                    {service.description}
                  </p>

                  {/* Deliverables */}
                  <ul className="mt-5 space-y-2.5 border-t border-white/[0.08] pt-5">
                    {service.deliverables.map((item) => (
                      <li key={item} className="flex items-start gap-2.5 text-sm text-zinc-200">
                        <span className="mt-0.5 inline-flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-[#FF5500]/16 text-[#FFB800]">
                          <Check className="h-3 w-3" aria-hidden="true" />
                        </span>
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                {/* CTA Footer */}
                <div className="mt-7 flex flex-wrap items-center justify-between gap-3 pt-2">
                  {isFeatured ? (
                    <span className="inline-flex items-center gap-1.5 rounded-full border border-[#FFB800]/35 bg-[#FF5500]/15 px-3 py-1 text-[11px] font-bold tracking-wider whitespace-nowrap text-[#FFB800] uppercase">
                      <span className="h-1.5 w-1.5 rounded-full bg-[#FFB800]" aria-hidden="true" />
                      Gói nổi bật nhất
                    </span>
                  ) : (
                    <span className="text-xs font-medium text-zinc-400">
                      Báo giá minh bạch theo scope
                    </span>
                  )}

                  <button
                    type="button"
                    onClick={() => handleConsultService(service)}
                    className={`inline-flex min-h-[44px] shrink-0 cursor-pointer items-center gap-1.5 rounded-full px-5 text-xs font-bold tracking-wide whitespace-nowrap transition-[filter,background-color,border-color,transform] duration-200 active:scale-[0.97] sm:text-sm ${
                      isFeatured
                        ? 'bg-brand-gradient text-[#050505] hover:brightness-110'
                        : 'border border-white/14 bg-white/[0.04] text-white hover:border-[#FF7A00]/60 hover:bg-[#FF5500]/14'
                    }`}
                  >
                    <span>Tư vấn gói này</span>
                    <ArrowUpRight className="h-4 w-4 shrink-0" aria-hidden="true" />
                  </button>
                </div>
              </>
            );

            if (isFeatured) {
              return (
                <LiquidGlassCard
                  key={service.id}
                  as="article"
                  variant="accent"
                  className="service-card group rounded-3xl transition-shadow duration-300 hover:shadow-[0_20px_50px_rgba(255,85,0,0.22)]"
                  contentClassName="flex h-full flex-col justify-between p-6 sm:p-8"
                >
                  {cardBody}
                </LiquidGlassCard>
              );
            }

            return (
              <article
                key={service.id}
                className="service-card card-surface group flex h-full flex-col justify-between rounded-3xl p-6 hover:shadow-[0_18px_42px_rgba(255,85,0,0.12)] sm:p-8"
              >
                {cardBody}
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
