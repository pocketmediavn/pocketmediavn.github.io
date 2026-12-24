import { ArrowUpRight, CheckCircle2, ExternalLink, Film, Play, X } from 'lucide-react';
import { useEffect, useId, useRef } from 'react';
import type { ContactModalPayload, PreviewModalPayload } from '../../data/siteContent';

export interface PreviewModalProps {
  payload: PreviewModalPayload | null;
  onClose: () => void;
  onRequestSimilar: (payload: ContactModalPayload) => void;
}

export function PreviewModal({ payload, onClose, onRequestSimilar }: PreviewModalProps) {
  const titleId = useId();
  const descId = useId();
  const closeButtonRef = useRef<HTMLButtonElement>(null);
  const previousFocusRef = useRef<HTMLElement | null>(null);

  useEffect(() => {
    if (!payload) return;

    previousFocusRef.current =
      document.activeElement instanceof HTMLElement ? document.activeElement : null;

    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    const focusTimer = requestAnimationFrame(() => {
      closeButtonRef.current?.focus();
    });

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        event.preventDefault();
        onClose();
      }
    };

    window.addEventListener('keydown', handleKeyDown);

    return () => {
      cancelAnimationFrame(focusTimer);
      window.removeEventListener('keydown', handleKeyDown);
      document.body.style.overflow = prevOverflow;
      previousFocusRef.current?.focus();
    };
  }, [payload, onClose]);

  if (!payload) {
    return null;
  }

  const isReel = payload.kind === 'reel';
  const kindLabel =
    payload.kind === 'showreel'
      ? 'SHOWREEL STUDIO'
      : payload.kind === 'reel'
        ? '#POCKETREELS 9:16'
        : 'CASE STUDY';

  const handleRequestSimilar = () => {
    const similarPayload: ContactModalPayload = {
      mode: 'consultation',
      subjectLabel: `Tư vấn dự án tương tự: ${payload.title}`,
      prefillMessage: `Xin chào Pocket Media, mình vừa xem "${payload.title}" (${payload.category}) và muốn nhận tư vấn triển khai dự án tương tự.`,
    };
    onClose();
    onRequestSimilar(similarPayload);
  };

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-6"
      role="dialog"
      aria-modal="true"
      aria-labelledby={titleId}
      aria-describedby={descId}
    >
      {/* Backdrop */}
      <div
        aria-hidden="true"
        onClick={onClose}
        className="absolute inset-0 bg-[#050505]/85 backdrop-blur-md"
      />

      {/* Modal Surface */}
      <div className="relative z-10 max-h-[92vh] w-full max-w-4xl overflow-y-auto rounded-3xl border border-white/12 bg-[#0E0E11] p-4 shadow-2xl sm:p-7">
        {/* Top Bar */}
        <div className="mb-4 flex items-start justify-between gap-4 sm:mb-5">
          <div className="flex flex-wrap items-center gap-2">
            <span className="bg-brand-gradient inline-flex items-center gap-1.5 rounded-full px-3 py-1 text-[11px] font-bold tracking-wider text-[#050505] uppercase">
              <Film className="h-3.5 w-3.5" aria-hidden="true" />
              {kindLabel}
            </span>
            <span className="rounded-full border border-white/12 bg-[#141418] px-3 py-1 text-[11px] font-semibold tracking-wider text-[#FFB800] uppercase">
              {payload.category}
            </span>
          </div>

          <button
            ref={closeButtonRef}
            type="button"
            onClick={onClose}
            aria-label="Đóng cửa sổ xem trước"
            className="inline-flex h-11 w-11 shrink-0 cursor-pointer items-center justify-center rounded-full border border-white/14 bg-[#141418] text-white transition-colors hover:border-[#FF5500] hover:text-[#FFB800]"
          >
            <X className="h-5 w-5" aria-hidden="true" />
          </button>
        </div>

        {/* Adaptive Body: Vertical 9:16 Reel vs Landscape 16:9 Case Study/Showreel */}
        <div
          className={
            isReel
              ? 'grid grid-cols-1 items-start gap-6 md:grid-cols-12'
              : 'flex flex-col gap-6'
          }
        >
          {/* Media Stage */}
          <div className={isReel ? 'flex justify-center md:col-span-5' : 'w-full'}>
            <div
              className={`relative overflow-hidden rounded-2xl border border-white/10 bg-[#050505] ${
                isReel ? 'aspect-[9/16] w-full max-w-[300px]' : 'aspect-video w-full'
              }`}
            >
              {payload.videoUrl ? (
                <video
                  controls
                  playsInline
                  poster={payload.image}
                  src={payload.videoUrl}
                  className="h-full w-full object-cover"
                />
              ) : (
                <>
                  <img
                    src={payload.image}
                    alt={payload.title}
                    className="h-full w-full object-cover object-center"
                  />
                  <div
                    aria-hidden="true"
                    className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#050505]/75 via-transparent to-[#050505]/45"
                  />

                  {/* Studio HUD Corner Framing */}
                  <div
                    aria-hidden="true"
                    className="pointer-events-none absolute top-3 left-3 h-4 w-4 border-t-2 border-l-2 border-[#FFB800]/75"
                  />
                  <div
                    aria-hidden="true"
                    className="pointer-events-none absolute top-3 right-3 h-4 w-4 border-t-2 border-r-2 border-[#FFB800]/75"
                  />
                  <div
                    aria-hidden="true"
                    className="pointer-events-none absolute bottom-3 left-3 h-4 w-4 border-b-2 border-l-2 border-[#FFB800]/75"
                  />
                  <div
                    aria-hidden="true"
                    className="pointer-events-none absolute right-3 bottom-3 h-4 w-4 border-r-2 border-b-2 border-[#FFB800]/75"
                  />

                  {/* Studio REC / Preview Pill */}
                  <div className="absolute top-4 left-5 flex items-center gap-2 rounded-full border border-white/15 bg-[#050505]/80 px-3 py-1 text-[11px] font-semibold tracking-wider text-zinc-200 uppercase">
                    <span className="h-2 w-2 rounded-full bg-[#FF5500]" aria-hidden="true" />
                    <span>{isReel ? '9:16 MASTER CUT' : '4K STUDIO PREVIEW'}</span>
                  </div>

                  {payload.externalUrl ? (
                    <a
                      href={payload.externalUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="bg-brand-gradient absolute right-4 bottom-4 inline-flex min-h-[40px] items-center gap-2 rounded-full px-4 text-xs font-bold text-[#050505] shadow-lg transition-transform hover:brightness-110"
                    >
                      <Play className="h-3.5 w-3.5 fill-current" aria-hidden="true" />
                      <span>Xem bản gốc</span>
                    </a>
                  ) : null}
                </>
              )}
            </div>
          </div>

          {/* Info & Action Panel */}
          <div className={isReel ? 'flex flex-col justify-between md:col-span-7' : 'w-full'}>
            <div>
              <p className="text-xs font-semibold tracking-[0.14em] text-[#FF7A00] uppercase">
                {payload.subtitle}
              </p>
              <h2
                id={titleId}
                className="font-display mt-1.5 text-2xl leading-tight font-extrabold text-white uppercase sm:text-3xl"
              >
                {payload.title}
              </h2>
              <p id={descId} className="mt-3 text-sm leading-relaxed text-[#A1A1AA] sm:text-base">
                {payload.description}
              </p>

              {/* Metrics */}
              {payload.metrics.length > 0 ? (
                <div className="mt-5 flex flex-wrap gap-2">
                  {payload.metrics.map((metric) => (
                    <span
                      key={metric}
                      className="tnum rounded-full border border-[#FF7A00]/25 bg-[#141418] px-3.5 py-1.5 text-xs font-semibold text-zinc-100"
                    >
                      {metric}
                    </span>
                  ))}
                </div>
              ) : null}

              {/* Optional Deliverables */}
              {payload.deliverables && payload.deliverables.length > 0 ? (
                <div className="mt-5 rounded-2xl border border-white/8 bg-[#141418] p-4">
                  <p className="text-xs font-bold tracking-[0.14em] text-zinc-300 uppercase">
                    Hạng mục triển khai
                  </p>
                  <ul className="mt-2.5 grid grid-cols-1 gap-2 sm:grid-cols-2">
                    {payload.deliverables.map((item) => (
                      <li
                        key={item}
                        className="flex items-start gap-2 text-xs leading-snug text-[#A1A1AA] sm:text-sm"
                      >
                        <CheckCircle2
                          className="mt-0.5 h-4 w-4 shrink-0 text-[#FF7A00]"
                          aria-hidden="true"
                        />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              ) : null}
            </div>

            {/* Modal Actions */}
            <div className="mt-6 flex flex-wrap items-center gap-3 border-t border-white/8 pt-5">
              <button
                type="button"
                onClick={handleRequestSimilar}
                className="bg-brand-gradient inline-flex min-h-[48px] cursor-pointer items-center gap-2 rounded-full px-6 text-sm font-bold tracking-wide text-[#050505] transition-[filter,transform] hover:brightness-110 active:scale-[0.98]"
              >
                <span>Đặt dịch vụ tương tự</span>
                <ArrowUpRight className="h-4 w-4 shrink-0" aria-hidden="true" />
              </button>

              {payload.externalUrl ? (
                <a
                  href={payload.externalUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex min-h-[48px] items-center gap-2 rounded-full border border-white/14 bg-[#141418] px-5 text-sm font-semibold text-white transition-colors hover:border-[#FF5500] hover:text-[#FFB800]"
                >
                  <span>Mở trên TikTok</span>
                  <ExternalLink className="h-4 w-4 shrink-0" aria-hidden="true" />
                </a>
              ) : null}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
