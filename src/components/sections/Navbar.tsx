import { ArrowRight, ArrowUpRight, Menu, X } from 'lucide-react';
import { useEffect, useState, type MouseEvent } from 'react';
import { Link, useLocation } from 'react-router-dom';
import type { ContactModalPayload, NavItem } from '../../data/siteContent';
import { scrollToHashTarget, scrollToTopSmooth } from '../../lib/scroll';
import { LiquidGlassCard } from '../ui/LiquidGlassCard';

export interface NavbarProps {
  navItems: NavItem[];
  onOpenContact: (payload: ContactModalPayload) => void;
}

const DEFAULT_CONSULTATION_PAYLOAD: ContactModalPayload = {
  mode: 'consultation',
  subjectLabel: 'Tư vấn giải pháp Marketing & Sản xuất',
  prefillMessage:
    'Xin chào Pocket Media, mình muốn nhận tư vấn về dịch vụ Branding / Video Production / Marketing.',
};

function parseInternalHref(href: string): { pathname: string; hash: string } {
  const hashIdx = href.indexOf('#');
  if (hashIdx === -1) {
    return { pathname: href || '/', hash: '' };
  }
  const pathname = href.slice(0, hashIdx) || '/';
  const hash = href.slice(hashIdx);
  return { pathname, hash };
}

export function Navbar({ navItems, onOpenContact }: NavbarProps) {
  const [mobileOpen, setMobileOpen] = useState(false);
  const location = useLocation();

  useEffect(() => {
    if (!mobileOpen) return;
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        setMobileOpen(false);
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [mobileOpen]);

  const handleInternalLinkClick = (
    event: MouseEvent<HTMLAnchorElement>,
    href: string,
  ) => {
    setMobileOpen(false);
    const { pathname: targetPath, hash: targetHash } = parseInternalHref(href);

    if (location.pathname === targetPath && location.hash === targetHash) {
      event.preventDefault();
      if (targetHash) {
        scrollToHashTarget(targetHash);
      } else {
        scrollToTopSmooth();
      }
    }
  };

  const handleOpenConsult = () => {
    setMobileOpen(false);
    onOpenContact(DEFAULT_CONSULTATION_PAYLOAD);
  };

  const isNavItemActive = (href: string) => {
    const { pathname: targetPath, hash: targetHash } = parseInternalHref(href);
    if (targetHash) {
      return location.pathname === targetPath && location.hash === targetHash;
    }
    if (targetPath === '/') {
      return location.pathname === '/' && !location.hash;
    }
    return location.pathname === targetPath;
  };

  return (
    <header className="pointer-events-none fixed inset-x-0 top-0 z-50 px-3 pt-3 sm:px-6 sm:pt-4">
      <div className="pointer-events-auto mx-auto max-w-7xl">
        <LiquidGlassCard
          as="nav"
          variant="flat"
          ariaLabel="Điều hướng chính"
          className="lg-flat-nav rounded-full"
          contentClassName="flex items-center justify-between gap-2 px-3 py-2 sm:gap-3 sm:px-6 sm:py-2.5"
        >
          <Link
            to="/"
            onClick={(event) => handleInternalLinkClick(event, '/')}
            className="inline-flex min-h-[44px] shrink-0 items-center gap-2 rounded-full pr-1 text-white transition-opacity hover:opacity-90 sm:gap-2.5 sm:pr-2"
          >
            <img
              src={`${import.meta.env.BASE_URL}logo.avif`}
              alt="Pocket Media Logo"
              width={36}
              height={36}
              className="h-7 w-7 shrink-0 object-contain sm:h-9 sm:w-9"
            />
            <span className="font-display text-base font-extrabold tracking-wider whitespace-nowrap uppercase sm:text-xl">
              POCKET <span className="text-brand-gradient">MEDIA</span>
            </span>
          </Link>

          <ul className="hidden items-center gap-1 lg:flex">
            {navItems.map((item) => {
              const active = isNavItemActive(item.href);
              return (
                <li key={item.id}>
                  <Link
                    to={item.href}
                    onClick={(event) => handleInternalLinkClick(event, item.href)}
                    aria-current={active ? 'page' : undefined}
                    className={`relative inline-flex min-h-[44px] items-center rounded-full px-4 text-sm font-medium whitespace-nowrap transition-colors ${
                      active
                        ? 'bg-white/10 font-semibold text-white'
                        : 'text-zinc-300 hover:bg-white/8 hover:text-white'
                    }`}
                  >
                    <span>{item.label}</span>
                    {active && (
                      <span
                        aria-hidden="true"
                        className="bg-brand-gradient absolute bottom-1.5 left-1/2 h-0.5 w-5 -translate-x-1/2 rounded-full"
                      />
                    )}
                  </Link>
                </li>
              );
            })}
          </ul>

          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={handleOpenConsult}
              className="bg-warm-amber-gradient inline-flex min-h-[44px] cursor-pointer items-center gap-1.5 rounded-full px-4 text-xs font-bold tracking-wide whitespace-nowrap text-[#050505] shadow-none transition-[filter,transform] hover:brightness-110 active:scale-[0.97] sm:px-5 sm:text-sm"
            >
              <span>Nhận tư vấn</span>
              <ArrowRight className="h-4 w-4 shrink-0" aria-hidden="true" />
            </button>

            <button
              type="button"
              onClick={() => setMobileOpen((prev) => !prev)}
              aria-expanded={mobileOpen}
              aria-controls="mobile-nav-drawer"
              aria-label={mobileOpen ? 'Đóng menu điều hướng' : 'Mở menu điều hướng'}
              className="inline-flex min-h-[44px] min-w-[44px] cursor-pointer items-center justify-center rounded-full border border-white/12 bg-white/6 text-white transition-colors hover:border-[#FF7A00]/60 hover:bg-white/12 lg:hidden"
            >
              {mobileOpen ? (
                <X className="h-5 w-5" aria-hidden="true" />
              ) : (
                <Menu className="h-5 w-5" aria-hidden="true" />
              )}
            </button>
          </div>
        </LiquidGlassCard>

        {mobileOpen && (
          <div id="mobile-nav-drawer" className="mt-2.5 lg:hidden">
            <LiquidGlassCard
              as="div"
              variant="flat"
              className="lg-flat-nav rounded-3xl"
              contentClassName="flex flex-col gap-1.5 p-3"
            >
              {navItems.map((item) => {
                const active = isNavItemActive(item.href);
                return (
                  <Link
                    key={item.id}
                    to={item.href}
                    onClick={(event) => handleInternalLinkClick(event, item.href)}
                    aria-current={active ? 'page' : undefined}
                    className={`flex min-h-[44px] items-center justify-between rounded-2xl px-4 text-sm font-semibold transition-colors ${
                      active
                        ? 'bg-white/12 text-white'
                        : 'text-zinc-200 hover:bg-white/8 hover:text-white'
                    }`}
                  >
                    <span className="flex items-center gap-2">
                      {active && (
                        <span
                          aria-hidden="true"
                          className="h-1.5 w-1.5 rounded-full bg-[#FF7A00]"
                        />
                      )}
                      <span>{item.label}</span>
                    </span>
                    <ArrowUpRight className="h-4 w-4 text-[#FF7A00]" aria-hidden="true" />
                  </Link>
                );
              })}
              <button
                type="button"
                onClick={handleOpenConsult}
                className="bg-warm-amber-gradient mt-1 flex min-h-[44px] w-full cursor-pointer items-center justify-center gap-2 rounded-2xl px-4 text-sm font-bold text-[#050505] shadow-none transition-[filter] hover:brightness-110"
              >
                <span>Nhận tư vấn ngay</span>
                <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
              </button>
            </LiquidGlassCard>
          </div>
        )}
      </div>
    </header>
  );
}
