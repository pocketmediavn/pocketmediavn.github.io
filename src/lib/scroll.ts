import { ScrollTrigger } from './gsap';

const HASH_ALIASES: Record<string, string> = {
  'dich-vu': 'services',
  'du-an': 'portfolio',
  'lien-he': 'contact',
};

export interface ScrollToHashOptions {
  /**
   * Defer scrolling slightly when invoked from route mount so child GSAP /
   * ScrollTrigger registrations and initial refreshes finish before smooth scroll starts.
   */
  deferForMount?: boolean;
}

export function getPreferredScrollBehavior(): ScrollBehavior {
  if (typeof window === 'undefined') return 'instant' as ScrollBehavior;
  return window.matchMedia?.('(prefers-reduced-motion: reduce)').matches
    ? ('instant' as ScrollBehavior)
    : 'smooth';
}

export function scrollToTopInstant(): void {
  if (typeof window === 'undefined') return;
  const html = document.documentElement;
  const prevBehavior = html.style.scrollBehavior;
  html.style.scrollBehavior = 'auto';
  window.scrollTo({ top: 0, left: 0, behavior: 'instant' as ScrollBehavior });
  html.style.scrollBehavior = prevBehavior;
}

export function resolveHashTargetId(rawHash: string): string {
  const cleaned = rawHash.replace(/^#/, '').trim();
  if (!cleaned) return '';
  return HASH_ALIASES[cleaned] ?? cleaned;
}

export function syncScrollTriggerBeforeScroll(): void {
  ScrollTrigger.clearScrollMemory?.();
  ScrollTrigger.update?.();
}

export function scheduleScrollTriggerRefreshAfterSettle(): () => void {
  if (typeof window === 'undefined') return () => {};

  let cancelled = false;
  let settled = false;
  let rafId = 0;
  let lastY = window.scrollY;
  let stableFrames = 0;
  const startTime = performance.now();

  const finalize = () => {
    if (cancelled || settled) return;
    settled = true;
    window.removeEventListener('scrollend', handleScrollEnd);
    window.clearTimeout(maxTimer);
    cancelAnimationFrame(rafId);

    const runRefresh = () => {
      if (cancelled) return;
      syncScrollTriggerBeforeScroll();
      ScrollTrigger.refresh();
    };

    if (document.fonts?.ready) {
      void document.fonts.ready.then(() => {
        requestAnimationFrame(runRefresh);
      });
    } else {
      requestAnimationFrame(runRefresh);
    }
  };

  const handleScrollEnd = () => {
    finalize();
  };

  const pollStability = () => {
    if (cancelled || settled) return;

    const currentY = window.scrollY;
    const elapsed = performance.now() - startTime;

    if (Math.abs(currentY - lastY) < 0.5) {
      if (elapsed >= 160) {
        stableFrames += 1;
        if (stableFrames >= 3) {
          finalize();
          return;
        }
      }
    } else {
      stableFrames = 0;
      lastY = currentY;
    }

    rafId = requestAnimationFrame(pollStability);
  };

  window.addEventListener('scrollend', handleScrollEnd, { passive: true });
  rafId = requestAnimationFrame(pollStability);
  const maxTimer = window.setTimeout(finalize, 1200);

  return () => {
    cancelled = true;
    window.removeEventListener('scrollend', handleScrollEnd);
    window.clearTimeout(maxTimer);
    cancelAnimationFrame(rafId);
  };
}

export function scrollToTopSmooth(): () => void {
  if (typeof window === 'undefined') return () => {};
  syncScrollTriggerBeforeScroll();
  window.scrollTo({ top: 0, left: 0, behavior: getPreferredScrollBehavior() });
  return scheduleScrollTriggerRefreshAfterSettle();
}

export function scrollToHashTarget(
  rawHash: string,
  options: ScrollToHashOptions = {},
): () => void {
  if (typeof window === 'undefined') return () => {};

  const targetId = resolveHashTargetId(rawHash);
  if (!targetId) return () => {};

  const { deferForMount = false } = options;
  let cancelled = false;
  let rafId = 0;
  let settleTimer = 0;
  let attempts = 0;
  let cancelRefreshSettle: (() => void) | undefined;

  const performScroll = (targetEl: HTMLElement) => {
    if (cancelled) return;
    syncScrollTriggerBeforeScroll();
    targetEl.scrollIntoView({
      behavior: getPreferredScrollBehavior(),
      block: 'start',
    });
    cancelRefreshSettle = scheduleScrollTriggerRefreshAfterSettle();
  };

  const waitFramesThenScroll = (targetEl: HTMLElement, framesLeft: number) => {
    if (cancelled) return;
    if (framesLeft > 0) {
      rafId = requestAnimationFrame(() => waitFramesThenScroll(targetEl, framesLeft - 1));
      return;
    }
    settleTimer = window.setTimeout(() => {
      performScroll(targetEl);
    }, 80);
  };

  const tryScroll = () => {
    if (cancelled) return;

    const targetEl = document.getElementById(targetId);
    if (targetEl) {
      if (deferForMount) {
        const fontsReady = document.fonts?.ready ?? Promise.resolve();
        const timeout = new Promise<void>((resolve) => {
          window.setTimeout(resolve, 150);
        });
        void Promise.race([fontsReady, timeout]).then(() => {
          waitFramesThenScroll(targetEl, 3);
        });
      } else {
        performScroll(targetEl);
      }
      return;
    }

    attempts += 1;
    if (attempts < 15) {
      rafId = requestAnimationFrame(tryScroll);
    }
  };

  rafId = requestAnimationFrame(tryScroll);

  return () => {
    cancelled = true;
    cancelAnimationFrame(rafId);
    window.clearTimeout(settleTimer);
    cancelRefreshSettle?.();
  };
}
