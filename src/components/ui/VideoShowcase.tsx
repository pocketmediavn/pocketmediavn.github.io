import { Film } from 'lucide-react';
import { useEffect, useMemo, useRef, useState } from 'react';
import { availableVideos } from 'virtual:available-videos';

export interface VideoShowcaseProps {
  src?: string;
  poster: string;
  posterAlt: string;
  title: string;
  badgeLabel?: string;
  aspectClass?: string;
  className?: string;
  autoPlayMuted?: boolean;
  showHud?: boolean;
  showCaption?: boolean;
  framed?: boolean;
}

function normalizeVideoPath(rawSrc?: string): string | null {
  if (!rawSrc) return null;
  const trimmed = rawSrc.trim();
  if (!trimmed) return null;
  const withoutDot = trimmed.replace(/^\.\//, '/');
  return withoutDot.startsWith('/') ? withoutDot : `/${withoutDot}`;
}

export function VideoShowcase({
  src,
  poster,
  posterAlt,
  title,
  badgeLabel = '4K STUDIO PREVIEW',
  aspectClass = 'aspect-video',
  className = '',
  autoPlayMuted = false,
  showHud = true,
  showCaption = true,
  framed = true,
}: VideoShowcaseProps) {
  const containerRef = useRef<HTMLDivElement>(null);
  const [isNearViewport, setIsNearViewport] = useState(false);
  const [failedSrc, setFailedSrc] = useState<string | null>(null);

  const normalizedSrc = useMemo(() => normalizeVideoPath(src), [src]);
  const isAvailable = useMemo(
    () => Boolean(normalizedSrc && availableVideos.includes(normalizedSrc)),
    [normalizedSrc],
  );
  const hasError = Boolean(normalizedSrc && failedSrc === normalizedSrc);

  useEffect(() => {
    if (!isAvailable || hasError) return;

    const el = containerRef.current;
    if (!el || typeof IntersectionObserver === 'undefined') {
      setIsNearViewport(true);
      return;
    }

    const observer = new IntersectionObserver(
      (entries) => {
        if (entries.some((entry) => entry.isIntersecting)) {
          setIsNearViewport(true);
          observer.disconnect();
        }
      },
      { rootMargin: '200px' },
    );

    observer.observe(el);
    return () => observer.disconnect();
  }, [isAvailable, hasError]);

  const shouldRenderVideo = isAvailable && !hasError && isNearViewport && normalizedSrc !== null;
  const playbackUrl =
    normalizedSrc !== null
      ? `${import.meta.env.BASE_URL}${normalizedSrc.replace(/^\//, '')}`
      : undefined;

  return (
    <div
      ref={containerRef}
      className={`relative overflow-hidden ${framed ? 'rounded-2xl border border-white/10' : ''} bg-[#050505] ${aspectClass} ${className}`.trim()}
    >
      {shouldRenderVideo && playbackUrl ? (
        <video
          src={playbackUrl}
          poster={poster}
          preload="metadata"
          playsInline
          controls
          autoPlay={autoPlayMuted}
          muted={autoPlayMuted}
          loop={autoPlayMuted}
          aria-label={title}
          onError={() => setFailedSrc(normalizedSrc)}
          className="h-full w-full object-cover"
        />
      ) : (
        <>
          <img
            src={poster}
            alt={posterAlt}
            loading="lazy"
            className="h-full w-full object-cover object-center"
          />

          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#050505]/85 via-[#050505]/10 to-[#050505]/45"
          />

          {/* Studio HUD Corner Framing */}
          {showHud && (
            <>
              <div
                aria-hidden="true"
                className="pointer-events-none absolute top-3 left-3 h-4 w-4 border-t-2 border-l-2 border-[#FFB800]/70"
              />
              <div
                aria-hidden="true"
                className="pointer-events-none absolute top-3 right-3 h-4 w-4 border-t-2 border-r-2 border-[#FFB800]/70"
              />
              <div
                aria-hidden="true"
                className="pointer-events-none absolute bottom-3 left-3 h-4 w-4 border-b-2 border-l-2 border-[#FFB800]/70"
              />
              <div
                aria-hidden="true"
                className="pointer-events-none absolute right-3 bottom-3 h-4 w-4 border-r-2 border-b-2 border-[#FFB800]/70"
              />

              {/* Top Status Pill */}
              <div className="absolute top-4 left-4 flex items-center gap-2 rounded-full border border-white/15 bg-[#050505]/80 px-3 py-1 text-[11px] font-semibold tracking-wider text-zinc-200 uppercase">
                <span className="h-2 w-2 rounded-full bg-[#FF5500]" aria-hidden="true" />
                <span>{badgeLabel}</span>
              </div>
            </>
          )}

          {/* Bottom Studio Caption */}
          {showCaption && (
            <div className="pointer-events-none absolute right-4 bottom-4 left-4 flex items-end justify-between gap-3">
              <div className="min-w-0">
                <p className="line-clamp-1 text-xs font-semibold text-zinc-200 sm:text-sm">
                  {title}
                </p>
              </div>
              <span className="inline-flex shrink-0 items-center gap-1 rounded-full border border-white/15 bg-[#0E0E11]/85 px-2.5 py-1 text-[10px] font-bold tracking-wider text-[#FFB800] uppercase">
                <Film className="h-3 w-3" aria-hidden="true" />
                <span>AVIF POSTER</span>
              </span>
            </div>
          )}
        </>
      )}
    </div>
  );
}
