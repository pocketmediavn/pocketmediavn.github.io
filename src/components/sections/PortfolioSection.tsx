import { ArrowUpRight, ChevronLeft, ChevronRight, Eye, Play, Sparkles } from 'lucide-react';
import { useEffect, useMemo, useRef, useState } from 'react';
import { availableVideos } from 'virtual:available-videos';
import type {
  CaseStudyItem,
  PocketReelItem,
  PortfolioCategory,
  PreviewModalPayload,
} from '../../data/siteContent';
import { gsap, ScrollTrigger, useGSAP } from '../../lib/gsap';
import { ApertureMotif } from '../ui/ApertureMotif';
import { VideoShowcase } from '../ui/VideoShowcase';

export interface PortfolioSectionProps {
  categories: PortfolioCategory[];
  caseStudies: CaseStudyItem[];
  reels: PocketReelItem[];
  onOpenPreview: (payload: PreviewModalPayload) => void;
}

export function PortfolioSection({
  categories,
  caseStudies,
  reels,
  onOpenPreview,
}: PortfolioSectionProps) {
  const sectionRef = useRef<HTMLElement>(null);
  const reelsTrackRef = useRef<HTMLDivElement>(null);
  const hasMountedFilterRef = useRef(false);

  const [activeCategory, setActiveCategory] = useState<PortfolioCategory>('Tất cả');
  const [canScrollPrev, setCanScrollPrev] = useState(false);
  const [canScrollNext, setCanScrollNext] = useState(true);

  const filteredStudies = useMemo(() => {
    if (activeCategory === 'Tất cả') {
      return caseStudies;
    }
    return caseStudies.filter((item) => item.category === activeCategory);
  }, [activeCategory, caseStudies]);

  // Recalibrate downstream ScrollTriggers whenever filtered portfolio height changes
  useEffect(() => {
    const rafId = requestAnimationFrame(() => {
      ScrollTrigger.refresh();
    });
    return () => cancelAnimationFrame(rafId);
  }, [activeCategory, filteredStudies.length]);

  // Update Prev/Next button disabled state on reels track scroll/resize
  useEffect(() => {
    const track = reelsTrackRef.current;
    if (!track) return;

    const updateScrollState = () => {
      const maxScroll = Math.max(0, track.scrollWidth - track.clientWidth);
      setCanScrollPrev(track.scrollLeft > 8);
      setCanScrollNext(track.scrollLeft < maxScroll - 8);
    };

    updateScrollState();
    track.addEventListener('scroll', updateScrollState, { passive: true });
    window.addEventListener('resize', updateScrollState);

    return () => {
      track.removeEventListener('scroll', updateScrollState);
      window.removeEventListener('resize', updateScrollState);
    };
  }, [reels.length]);

  // Initial ScrollTrigger reveal
  useGSAP(
    () => {
      const root = sectionRef.current;
      if (!root) return;

      const mm = gsap.matchMedia();
      mm.add('(prefers-reduced-motion: no-preference)', () => {
        gsap.from('.portfolio-header-item', {
          y: 26,
          opacity: 0,
          duration: 0.7,
          stagger: 0.08,
          ease: 'power3.out',
          clearProps: 'transform,opacity',
          scrollTrigger: {
            trigger: root,
            start: 'top 80%',
            once: true,
          },
        });

        gsap.from('.portfolio-case-card', {
          y: 28,
          opacity: 0,
          duration: 0.65,
          stagger: 0.1,
          ease: 'power3.out',
          clearProps: 'transform,opacity',
          scrollTrigger: {
            trigger: '.portfolio-cases-grid',
            start: 'top 90%',
            once: true,
          },
        });

        gsap.from('.pocket-reel-card', {
          y: 24,
          opacity: 0,
          duration: 0.6,
          stagger: 0.07,
          ease: 'power3.out',
          clearProps: 'transform,opacity',
          scrollTrigger: {
            trigger: '.pocket-reels-block',
            start: 'top 90%',
            once: true,
          },
        });
      });
    },
    { scope: sectionRef },
  );

  // Subtle entrance when switching filter category after mount
  useGSAP(
    () => {
      if (!hasMountedFilterRef.current) {
        hasMountedFilterRef.current = true;
        return;
      }

      const mm = gsap.matchMedia();
      mm.add('(prefers-reduced-motion: no-preference)', () => {
        gsap.fromTo(
          '.portfolio-case-card',
          { y: 16, opacity: 0 },
          {
            y: 0,
            opacity: 1,
            duration: 0.42,
            stagger: 0.06,
            ease: 'power2.out',
            clearProps: 'transform,opacity',
          },
        );
      });
    },
    { scope: sectionRef, dependencies: [activeCategory] },
  );

  const handleScrollReels = (direction: 'prev' | 'next') => {
    const track = reelsTrackRef.current;
    if (!track) return;
    const step = Math.max(260, Math.round(track.clientWidth * 0.72));
    track.scrollBy({
      left: direction === 'next' ? step : -step,
      behavior: 'smooth',
    });
  };

  const openCaseStudyPreview = (item: CaseStudyItem) => {
    onOpenPreview({
      kind: 'case-study',
      title: item.title,
      subtitle: `${item.client} • ${item.year}`,
      category: item.category,
      image: item.thumbnail,
      description: item.summary,
      metrics: item.metrics,
      deliverables: item.deliverables,
      videoUrl: item.videoUrl,
    });
  };

  const openReelPreview = (reel: PocketReelItem) => {
    onOpenPreview({
      kind: 'reel',
      title: reel.title,
      subtitle: `${reel.viewsLabel} • Thời lượng ${reel.duration}`,
      category: reel.categoryTag,
      image: reel.thumbnail,
      description: reel.hookNote,
      metrics: [reel.viewsLabel, `Thời lượng ${reel.duration}`, reel.categoryTag],
      externalUrl: reel.tiktokUrl,
      videoUrl: reel.videoUrl,
    });
  };

  return (
    <section
      id="portfolio"
      ref={sectionRef}
      className="relative scroll-mt-28 border-t border-white/8 bg-[#050505] py-20 sm:py-28"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6">
        {/* Top Header + Filter Pills */}
        <div className="flex flex-col gap-7 lg:flex-row lg:items-end lg:justify-between">
          <div className="max-w-xl">
            <div className="portfolio-header-item mb-4 inline-flex items-center gap-2 rounded-full border border-white/10 bg-[#0E0E11] px-3.5 py-1.5 text-[11px] font-semibold tracking-[0.12em] whitespace-nowrap text-[#FFB800] uppercase sm:text-xs sm:tracking-[0.18em]">
              <Sparkles className="h-3.5 w-3.5 shrink-0 text-[#FF5500]" aria-hidden="true" />
              <span>PORTFOLIO &amp; CASE STUDIES</span>
            </div>

            <h2 className="portfolio-header-item font-display text-4xl leading-[1.03] font-extrabold tracking-[-0.02em] text-white uppercase sm:text-5xl lg:text-6xl">
              DỰ ÁN <span className="text-brand-gradient">THỰC CHIẾN</span>
            </h2>

            <p className="portfolio-header-item mt-4 max-w-xl text-sm leading-relaxed text-[#A1A1AA] sm:text-base">
              Tuyển chọn các chiến dịch Branding, Video/TVC, TikTok Viral và Website được Pocket
              Media sản xuất trọn gói với chỉ số tăng trưởng đo lường rõ ràng.
            </p>
          </div>

          {/* Category Filter Pills */}
          <div
            className="portfolio-header-item flex flex-wrap items-center gap-2 lg:shrink-0 lg:justify-end"
            role="group"
            aria-label="Lọc dự án theo danh mục"
          >
            {categories.map((cat) => {
              const isActive = activeCategory === cat;
              return (
                <button
                  key={cat}
                  type="button"
                  aria-pressed={isActive}
                  onClick={() => setActiveCategory(cat)}
                  className={`min-h-[44px] cursor-pointer rounded-full px-4 py-2 text-xs font-bold tracking-wide whitespace-nowrap uppercase transition-colors sm:px-4 sm:text-[13px] ${
                    isActive
                      ? 'bg-brand-gradient text-[#050505]'
                      : 'border border-white/12 bg-[#0E0E11] text-[#A1A1AA] hover:border-[#FF5500]/50 hover:text-white'
                  }`}
                >
                  {cat}
                </button>
              );
            })}
          </div>
        </div>

        {/* Landscape 16:10 Case Study Grid */}
        <div className="portfolio-cases-grid mt-10 grid grid-cols-1 gap-6 md:grid-cols-2">
          {filteredStudies.map((item) => {
            const normalizedVideoUrl = item.videoUrl
              ? item.videoUrl.trim().replace(/^\.\//, '/')
              : '';
            const hasLiveVideo = Boolean(
              normalizedVideoUrl &&
                availableVideos.includes(
                  normalizedVideoUrl.startsWith('/')
                    ? normalizedVideoUrl
                    : `/${normalizedVideoUrl}`,
                ),
            );

            return (
              <article
                key={item.id}
                className="portfolio-case-card card-surface group flex flex-col overflow-hidden rounded-3xl"
              >
                {/* 16:10 Thumbnail / Video Stage */}
                <div className="relative aspect-[16/10] w-full overflow-hidden bg-[#141418]">
                  <VideoShowcase
                    src={item.videoUrl}
                    poster={item.thumbnail}
                    posterAlt={item.thumbnailAlt}
                    title={item.title}
                    aspectClass="aspect-[16/10]"
                    showHud={false}
                    showCaption={false}
                    framed={false}
                    className="h-full w-full transition-transform duration-500 ease-out group-hover:scale-[1.03]"
                  />

                  <div className="pointer-events-none absolute top-4 left-4 flex items-center gap-2">
                    <span className="rounded-full border border-[#FF7A00]/40 bg-[#050505]/85 px-3 py-1 text-[11px] font-bold tracking-wider text-[#FFB800] uppercase">
                      {item.category}
                    </span>
                    <span className="tnum rounded-full border border-white/12 bg-[#050505]/80 px-2.5 py-1 text-[11px] font-semibold text-zinc-300">
                      {item.year}
                    </span>
                  </div>

                  {!hasLiveVideo && (
                    <button
                      type="button"
                      onClick={() => openCaseStudyPreview(item)}
                      aria-label={`Xem chi tiết dự án ${item.title}`}
                      className="absolute inset-0 cursor-pointer focus-visible:outline-none"
                    >
                      <span
                        aria-hidden="true"
                        className="bg-brand-gradient absolute right-4 bottom-4 inline-flex h-10 w-10 items-center justify-center rounded-full text-[#050505] opacity-90 shadow-lg transition-transform duration-300 group-hover:scale-105"
                      >
                        <Play className="h-4 w-4 fill-current" />
                      </span>
                    </button>
                  )}
                </div>

              {/* Card Body */}
              <div className="flex flex-1 flex-col justify-between p-5 sm:p-6">
                <div>
                  <p className="text-xs font-semibold tracking-[0.14em] text-[#FF7A00] uppercase">
                    {item.client}
                  </p>
                  <h3 className="font-display mt-1.5 text-2xl leading-tight font-bold tracking-tight text-white uppercase sm:text-[1.7rem]">
                    {item.title}
                  </h3>
                  <p className="mt-2.5 text-sm leading-relaxed text-[#A1A1AA]">{item.summary}</p>

                  {/* Metric Pills */}
                  <div className="mt-4 flex flex-wrap gap-2">
                    {item.metrics.map((metric) => (
                      <span
                        key={metric}
                        className="tnum rounded-full border border-white/10 bg-[#141418] px-3 py-1 text-xs font-medium text-zinc-200"
                      >
                        {metric}
                      </span>
                    ))}
                  </div>
                </div>

                <div className="mt-6 flex items-center justify-between border-t border-white/8 pt-4">
                  <span className="text-xs font-medium text-[#A1A1AA]">
                    {item.deliverables.length} hạng mục bàn giao
                  </span>
                  <button
                    type="button"
                    onClick={() => openCaseStudyPreview(item)}
                    className="inline-flex min-h-[44px] cursor-pointer items-center gap-1.5 rounded-full border border-white/15 bg-[#141418] px-4 text-xs font-bold tracking-wide text-white uppercase transition-colors hover:border-[#FF5500] hover:bg-[#FF5500] hover:text-[#050505] sm:text-sm"
                  >
                    <span>Xem chi tiết</span>
                    <ArrowUpRight className="h-4 w-4 shrink-0" aria-hidden="true" />
                  </button>
                </div>
              </div>
            </article>
            );
          })}
        </div>

        {/* #POCKETREELS 9:16 Horizontal Showcase */}
        <div className="pocket-reels-block mt-16 border-t border-white/8 pt-12 sm:mt-20 sm:pt-14">
          <div className="flex flex-col gap-5 sm:flex-row sm:items-end sm:justify-between">
            <div>
              <div className="inline-flex items-center gap-2.5">
                <ApertureMotif variant="ring" size={28} />
                <span className="font-display text-brand-gradient text-lg font-bold tracking-[0.12em] uppercase">
                  #POCKETREELS
                </span>
              </div>
              <h3 className="font-display mt-2 text-3xl leading-none font-extrabold tracking-tight text-white uppercase sm:text-4xl">
                KHUNG HÌNH DỌC 9:16 <span className="text-outline-brand">TRIỆU VIEW</span>
              </h3>
              <p className="mt-2.5 max-w-xl text-sm text-[#A1A1AA]">
                Dựng nhịp nhanh, hook 3 giây đầu sắc bén — tối ưu trải nghiệm lướt TikTok &amp;
                Instagram Reels.
              </p>
            </div>

            {/* Accessible Prev / Next Horizontal Controls */}
            <div className="flex items-center gap-2.5 self-start sm:self-end">
              <button
                type="button"
                onClick={() => handleScrollReels('prev')}
                disabled={!canScrollPrev}
                aria-label="Cuộn danh sách Reels sang trái"
                className="inline-flex h-11 w-11 cursor-pointer items-center justify-center rounded-full border border-white/14 bg-[#0E0E11] text-white transition-colors hover:border-[#FF5500] hover:text-[#FFB800] disabled:cursor-not-allowed disabled:opacity-35"
              >
                <ChevronLeft className="h-5 w-5" aria-hidden="true" />
              </button>
              <button
                type="button"
                onClick={() => handleScrollReels('next')}
                disabled={!canScrollNext}
                aria-label="Cuộn danh sách Reels sang phải"
                className="inline-flex h-11 w-11 cursor-pointer items-center justify-center rounded-full border border-white/14 bg-[#0E0E11] text-white transition-colors hover:border-[#FF5500] hover:text-[#FFB800] disabled:cursor-not-allowed disabled:opacity-35"
              >
                <ChevronRight className="h-5 w-5" aria-hidden="true" />
              </button>
            </div>
          </div>

          <div
            ref={reelsTrackRef}
            className="mt-7 flex snap-x snap-mandatory gap-4 overflow-x-auto pb-3 sm:gap-5"
          >
            {reels.map((reel) => (
              <button
                key={reel.id}
                type="button"
                onClick={() => openReelPreview(reel)}
                aria-label={`Mở preview reel ${reel.title} (${reel.viewsLabel})`}
                className="pocket-reel-card card-surface group relative aspect-[9/16] w-[228px] shrink-0 snap-start cursor-pointer overflow-hidden rounded-2xl text-left sm:w-[252px]"
              >
                <img
                  src={reel.thumbnail}
                  alt={reel.thumbnailAlt}
                  loading="lazy"
                  className="h-full w-full object-cover object-center transition-transform duration-500 ease-out group-hover:scale-[1.05]"
                />

                {/* Top & Bottom Contrast Scrims */}
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-0 bg-gradient-to-b from-[#050505]/70 via-transparent to-[#050505]/95"
                />

                {/* Top Badges: Duration & Views */}
                <div className="absolute top-3 right-3 left-3 flex items-center justify-between gap-2">
                  <span className="tnum inline-flex items-center gap-1 rounded-full border border-white/15 bg-[#050505]/80 px-2.5 py-1 text-[11px] font-semibold text-white">
                    <Eye className="h-3 w-3 text-[#FFB800]" aria-hidden="true" />
                    {reel.viewsLabel}
                  </span>
                  <span className="tnum rounded-full border border-white/15 bg-[#050505]/80 px-2.5 py-1 text-[11px] font-bold text-zinc-200">
                    {reel.duration}
                  </span>
                </div>

                {/* Centered Play Overlay */}
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-0 flex items-center justify-center"
                >
                  <span className="bg-brand-gradient inline-flex h-12 w-12 items-center justify-center rounded-full text-[#050505] shadow-xl transition-transform duration-300 group-hover:scale-110">
                    <Play className="ml-0.5 h-5 w-5 fill-current" />
                  </span>
                </div>

                {/* Bottom Title & Hook Note */}
                <div className="absolute right-3 bottom-3 left-3">
                  <span className="inline-block rounded-md border border-[#FF7A00]/40 bg-[#FF5500]/18 px-2 py-0.5 text-[10px] font-bold tracking-wider text-[#FFB800] uppercase">
                    {reel.categoryTag}
                  </span>
                  <h4 className="font-display mt-1.5 line-clamp-2 text-lg leading-tight font-bold text-white uppercase">
                    {reel.title}
                  </h4>
                  <p className="mt-1 line-clamp-2 text-xs leading-snug text-zinc-300">
                    {reel.hookNote}
                  </p>
                </div>
              </button>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
