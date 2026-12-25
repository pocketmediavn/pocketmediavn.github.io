import { useEffect, useLayoutEffect, useRef } from 'react';
import { useLocation } from 'react-router-dom';
import { ScrollTrigger } from '../../lib/gsap';
import {
  scrollToHashTarget,
  scrollToTopInstant,
  syncScrollTriggerBeforeScroll,
} from '../../lib/scroll';

export function ScrollToTop() {
  const { pathname, hash } = useLocation();
  const prevPathnameRef = useRef(pathname);

  // Reset scroll synchronously before child useGSAP/ScrollTrigger hooks register on route/hash changes
  useLayoutEffect(() => {
    const pathnameChanged = prevPathnameRef.current !== pathname;
    prevPathnameRef.current = pathname;

    if (!hash || pathnameChanged) {
      scrollToTopInstant();
      syncScrollTriggerBeforeScroll();
    }
  }, [pathname, hash]);

  useEffect(() => {
    if (hash) {
      return scrollToHashTarget(hash, { deferForMount: true });
    }

    let cancelled = false;
    let raf1 = 0;
    let raf2 = 0;

    raf1 = requestAnimationFrame(() => {
      if (cancelled) return;
      raf2 = requestAnimationFrame(() => {
        if (cancelled) return;

        const finishRefresh = () => {
          if (cancelled) return;
          if (window.scrollY !== 0) {
            scrollToTopInstant();
          }
          syncScrollTriggerBeforeScroll();
          ScrollTrigger.refresh();
        };

        if (document.fonts?.ready) {
          void document.fonts.ready.then(finishRefresh);
        } else {
          finishRefresh();
        }
      });
    });

    return () => {
      cancelled = true;
      cancelAnimationFrame(raf1);
      cancelAnimationFrame(raf2);
    };
  }, [pathname, hash]);

  return null;
}
