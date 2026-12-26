import {
  ArrowUpRight,
  Check,
  Copy,
  MapPin,
  MessageCircle,
  Phone,
  Send,
} from 'lucide-react';
import { useRef, useState, type MouseEvent } from 'react';
import { Link, useLocation } from 'react-router-dom';
import type {
  ContactChannel,
  ContactModalPayload,
  FooterData,
} from '../../data/siteContent';
import { copyToClipboard } from '../../lib/clipboard';
import { gsap, useGSAP } from '../../lib/gsap';
import { scrollToHashTarget, scrollToTopSmooth } from '../../lib/scroll';
import { ApertureMotif } from '../ui/ApertureMotif';

export interface CtaFooterSectionProps {
  contact: ContactChannel;
  footer: FooterData;
  onOpenContact: (payload: ContactModalPayload) => void;
  showCtaBanner?: boolean;
}

const REQUEST_OPTIONS = [
  'Logo & Nhận diện Thương hiệu',
  'Chiến lược & Plan Marketing',
  'Quay TVC / Video & TikTok Viral',
  'Thiết kế Website Flagship',
  'Thuê DJI Osmo Pocket 4 Pro — Gói 6 tiếng (150.000đ)',
  'Thuê DJI Osmo Pocket 4 Pro — Gói 1 ngày / 24h (230.000đ)',
  'Thuê DJI Osmo Pocket 4 Pro — Gói từ 3 ngày (210.000đ/ngày)',
] as const;

function parseInternalHref(href: string): { pathname: string; hash: string } {
  const hashIdx = href.indexOf('#');
  if (hashIdx === -1) {
    return { pathname: href || '/', hash: '' };
  }
  const pathname = href.slice(0, hashIdx) || '/';
  const hash = href.slice(hashIdx);
  return { pathname, hash };
}

export function CtaFooterSection({
  contact,
  footer,
  onOpenContact,
  showCtaBanner = true,
}: CtaFooterSectionProps) {
  const sectionRef = useRef<HTMLElement>(null);
  const location = useLocation();
  const [brandName, setBrandName] = useState('');
  const [selectedService, setSelectedService] = useState<string>(
    REQUEST_OPTIONS[2],
  );
  const [note, setNote] = useState('');
  const [toastState, setToastState] = useState<'idle' | 'copied' | 'fallback'>(
    'idle',
  );

  useGSAP(
    () => {
      if (!showCtaBanner) return;
      const root = sectionRef.current;
      if (!root) return;

      const mm = gsap.matchMedia();
      mm.add('(prefers-reduced-motion: no-preference)', () => {
        gsap.from('.cta-reveal', {
          y: 26,
          opacity: 0,
          duration: 0.72,
          stagger: 0.08,
          ease: 'power3.out',
          clearProps: 'transform,opacity',
          scrollTrigger: {
            trigger: root,
            start: 'top 80%',
            once: true,
          },
        });
      });
    },
    { scope: sectionRef, dependencies: [showCtaBanner] },
  );

  const handleInternalLinkClick = (
    event: MouseEvent<HTMLAnchorElement>,
    href: string,
  ) => {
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

  const buildQuickBrief = () => {
    const cleanName = brandName.trim() || 'Khách hàng / Thương hiệu mới';
    const cleanNote =
      note.trim() ||
      'Mong muốn nhận báo giá chi tiết, timeline triển khai và tư vấn phương án phù hợp.';

    return [
      '[POCKET MEDIA — YÊU CẦU TƯ VẤN NHANH]',
      `• Tên / Thương hiệu: ${cleanName}`,
      `• Hạng mục quan tâm: ${selectedService}`,
      `• Ghi chú: ${cleanNote}`,
    ].join('\n');
  };

  const handleCopyAndOpenZalo = () => {
    // Open Zalo synchronously inside click event so browser popup blockers never fire
    window.open(contact.zaloUrl, '_blank', 'noopener,noreferrer');

    const briefText = buildQuickBrief();
    void copyToClipboard(briefText).then((copied) => {
      setToastState(copied ? 'copied' : 'fallback');
    });
  };

  const handleOpenDetailedModal = () => {
    const isDji = selectedService.includes('DJI Osmo Pocket 4 Pro');
    onOpenContact({
      mode: isDji ? 'dji-rental' : 'consultation',
      subjectLabel: selectedService,
      prefillMessage: buildQuickBrief(),
    });
  };

  return (
    <footer
      id="contact"
      ref={sectionRef}
      className="relative scroll-mt-28 overflow-hidden border-t border-white/10 bg-[#050505]"
    >
      {/* Large CTA Banner + Quick Request Builder (Home Page) */}
      {showCtaBanner && (
        <div className="relative mx-auto max-w-7xl px-4 py-20 sm:px-6 sm:py-24 lg:py-28">
          <div
            aria-hidden="true"
            className="pointer-events-none absolute top-10 right-0 h-[420px] w-[520px] rounded-full opacity-25 blur-[130px]"
            style={{
              background:
                'radial-gradient(circle, rgba(255,85,0,0.65) 0%, rgba(255,184,0,0.22) 55%, transparent 78%)',
            }}
          />

          <div className="cta-reveal relative overflow-hidden rounded-[2rem] border border-white/12 bg-[#0B0B0E] p-6 sm:p-10 lg:p-12">
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_15%_20%,rgba(255,85,0,0.14),transparent_50%)]"
            />

            <div className="relative z-10 grid grid-cols-1 items-start gap-10 lg:grid-cols-12 lg:gap-12">
              {/* Left Editorial CTA Copy */}
              <div className="lg:col-span-6">
                <div className="mb-4 inline-flex items-center gap-2 rounded-full border border-white/12 bg-white/5 px-3.5 py-1.5 text-[11px] font-semibold tracking-[0.12em] whitespace-nowrap text-[#FFB800] uppercase sm:gap-2.5 sm:px-4 sm:text-xs sm:tracking-[0.18em]">
                  <ApertureMotif variant="solid-badge" size={18} />
                  <span>SẴN SÀNG TRIỂN KHAI • 24/7</span>
                </div>

                <h2 className="font-display text-4xl leading-[1.03] font-extrabold tracking-tight uppercase sm:text-6xl">
                  <span className="text-white">BẮT ĐẦU DỰ ÁN </span>
                  <span className="text-brand-gradient block">
                    CÙNG POCKET MEDIA.
                  </span>
                </h2>

                <p className="mt-5 max-w-xl text-sm leading-relaxed text-[#A1A1AA] sm:text-base">
                  Chọn dịch vụ hoặc gói thuê DJI Osmo Pocket 4 Pro bên cạnh để tạo
                  nhanh bản brief mẫu. Bấm một chạm để sao chép yêu cầu và kết nối
                  trực tiếp qua Zalo, Messenger hoặc Hotline.
                </p>

                {/* Direct Channel Links */}
                <div className="mt-8 flex flex-wrap items-center gap-3">
                  <a
                    href={contact.messengerUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex min-h-[46px] items-center gap-2 rounded-full border border-white/15 bg-white/5 px-5 text-sm font-semibold text-white transition-[border-color,background-color] hover:border-[#FF7A00]/60 hover:bg-white/10"
                  >
                    <MessageCircle
                      className="h-4 w-4 text-[#FFB800]"
                      aria-hidden="true"
                    />
                    <span>Messenger</span>
                    <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
                  </a>

                  <a
                    href={contact.hotlineTel}
                    className="inline-flex min-h-[46px] items-center gap-2 rounded-full border border-white/15 bg-white/5 px-5 text-sm font-semibold text-white transition-[border-color,background-color] hover:border-[#FF7A00]/60 hover:bg-white/10"
                  >
                    <Phone
                      className="h-4 w-4 text-[#FF7A00]"
                      aria-hidden="true"
                    />
                    <span className="tnum">Hotline {contact.hotlineDisplay}</span>
                  </a>

                  <button
                    type="button"
                    onClick={handleOpenDetailedModal}
                    className="inline-flex min-h-[46px] cursor-pointer items-center gap-2 rounded-full border border-[#FF7A00]/35 bg-[#FF5500]/10 px-5 text-sm font-semibold text-[#FFB800] transition-colors hover:bg-[#FF5500]/20"
                  >
                    <span>Mở form chi tiết</span>
                    <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
                  </button>
                </div>
              </div>

              {/* Right Inline Quick-Request Form */}
              <div className="card-surface rounded-2xl p-5 sm:p-6 lg:col-span-6">
                <div className="mb-4 flex items-center justify-between gap-2">
                  <p className="text-sm font-bold tracking-wide text-white uppercase">
                    Tạo yêu cầu nhanh
                  </p>
                  <span className="text-xs font-medium text-[#A1A1AA]">
                    Không cần đăng nhập
                  </span>
                </div>

                <div className="space-y-4">
                  <div>
                    <label
                      htmlFor="cta-brand-name"
                      className="mb-1.5 block text-xs font-semibold tracking-wider text-zinc-300 uppercase"
                    >
                      Tên của bạn / Thương hiệu (Tùy chọn)
                    </label>
                    <input
                      id="cta-brand-name"
                      type="text"
                      value={brandName}
                      onChange={(event) => {
                        setBrandName(event.target.value);
                        if (toastState !== 'idle') setToastState('idle');
                      }}
                      placeholder="Ví dụ: Minh Anh — Atelier Coffee"
                      className="min-h-[44px] w-full rounded-xl border border-white/12 bg-[#050505] px-3.5 text-sm text-white placeholder:text-zinc-400 focus:border-[#FF7A00] focus:outline-none"
                    />
                  </div>

                  <div>
                    <label
                      htmlFor="cta-service-select"
                      className="mb-1.5 block text-xs font-semibold tracking-wider text-zinc-300 uppercase"
                    >
                      Dịch vụ hoặc Gói thuê DJI Pocket 4 Pro
                    </label>
                    <select
                      id="cta-service-select"
                      value={selectedService}
                      onChange={(event) => {
                        setSelectedService(event.target.value);
                        if (toastState !== 'idle') setToastState('idle');
                      }}
                      className="min-h-[44px] w-full cursor-pointer rounded-xl border border-white/12 bg-[#050505] px-3.5 text-sm text-white focus:border-[#FF7A00] focus:outline-none"
                    >
                      {REQUEST_OPTIONS.map((option) => (
                        <option
                          key={option}
                          value={option}
                          className="bg-[#0E0E11] text-white"
                        >
                          {option}
                        </option>
                      ))}
                    </select>
                  </div>

                  <div>
                    <label
                      htmlFor="cta-note"
                      className="mb-1.5 block text-xs font-semibold tracking-wider text-zinc-300 uppercase"
                    >
                      Ghi chú nhanh / Thời gian dự kiến (Tùy chọn)
                    </label>
                    <textarea
                      id="cta-note"
                      rows={3}
                      value={note}
                      onChange={(event) => {
                        setNote(event.target.value);
                        if (toastState !== 'idle') setToastState('idle');
                      }}
                      placeholder="Ví dụ: Cần quay chuỗi 8 video TikTok trong tháng này hoặc thuê Pocket 4 Pro cuối tuần..."
                      className="w-full resize-none rounded-xl border border-white/12 bg-[#050505] p-3.5 text-sm text-white placeholder:text-zinc-400 focus:border-[#FF7A00] focus:outline-none"
                    />
                  </div>

                  <button
                    type="button"
                    onClick={handleCopyAndOpenZalo}
                    className="bg-brand-gradient inline-flex min-h-[50px] w-full cursor-pointer items-center justify-center gap-2 rounded-full px-6 text-sm font-bold tracking-wide text-[#050505] transition-[filter,transform] hover:brightness-110 active:scale-[0.99]"
                  >
                    <Copy className="h-4 w-4 shrink-0" aria-hidden="true" />
                    <span>Sao chép yêu cầu &amp; Mở Zalo</span>
                    <Send className="h-4 w-4 shrink-0" aria-hidden="true" />
                  </button>

                  {toastState === 'copied' && (
                    <div
                      role="status"
                      aria-live="polite"
                      className="flex items-start gap-2.5 rounded-xl border border-emerald-500/35 bg-emerald-500/10 px-3.5 py-2.5 text-xs leading-relaxed text-emerald-200"
                    >
                      <Check
                        className="mt-0.5 h-4 w-4 shrink-0 text-emerald-400"
                        aria-hidden="true"
                      />
                      <span>
                        <strong>Đã sao chép nội dung yêu cầu.</strong> Bạn chỉ cần
                        dán (Ctrl+V) vào khung chat Zalo vừa mở.
                      </span>
                    </div>
                  )}

                  {toastState === 'fallback' && (
                    <div
                      role="status"
                      aria-live="polite"
                      className="rounded-xl border border-[#FF7A00]/40 bg-[#FF5500]/10 px-3.5 py-2.5 text-xs leading-relaxed text-amber-200"
                    >
                      Đã mở Zalo. Nếu trình duyệt chặn sao chép tự động, bạn hãy
                      chọn &ldquo;Mở form chi tiết&rdquo; để sao chép thủ công.
                    </div>
                  )}
                </div>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Minimalist Dark Multi-Column Footer */}
      <div className="border-t border-white/10 bg-[#050505]">
        <div className="mx-auto max-w-7xl px-4 py-14 sm:px-6 lg:py-16">
          <div className="grid grid-cols-1 gap-10 md:grid-cols-12">
            <div className="md:col-span-5">
              <Link
                to="/"
                onClick={(event) => handleInternalLinkClick(event, '/')}
                className="inline-flex items-center gap-3 rounded-full text-white transition-opacity hover:opacity-90"
              >
                <img
                  src={`${import.meta.env.BASE_URL}logo.avif`}
                  alt="Pocket Media Logo"
                  width={40}
                  height={40}
                  className="h-10 w-10 shrink-0 object-contain"
                />
                <span className="font-display text-2xl font-extrabold tracking-wider uppercase">
                  POCKET <span className="text-brand-gradient">MEDIA</span>
                </span>
              </Link>

              <p className="mt-4 max-w-sm text-sm leading-relaxed text-[#A1A1AA]">
                {footer.brandDescription}
              </p>

              <div className="mt-5 space-y-2 text-xs text-[#A1A1AA]">
                <p className="flex items-center gap-2">
                  <MapPin
                    className="h-3.5 w-3.5 shrink-0 text-[#FF7A00]"
                    aria-hidden="true"
                  />
                  <span>{contact.address}</span>
                </p>
                <p>
                  Email:{' '}
                  <a
                    href={`mailto:${contact.email}`}
                    className="text-zinc-200 underline decoration-white/25 underline-offset-4 hover:text-[#FFB800]"
                  >
                    {contact.email}
                  </a>
                </p>
              </div>
            </div>

            <div className="grid grid-cols-2 gap-8 sm:grid-cols-3 md:col-span-7">
              {footer.groups.map((group) => (
                <div key={group.title}>
                  <h3 className="text-xs font-bold tracking-[0.16em] text-white uppercase">
                    {group.title}
                  </h3>
                  <ul className="mt-4 space-y-2.5">
                    {group.links.map((link) => {
                      const isInternal = !link.external && link.href.startsWith('/');
                      return (
                        <li key={link.label}>
                          {isInternal ? (
                            <Link
                              to={link.href}
                              onClick={(event) => handleInternalLinkClick(event, link.href)}
                              className="inline-flex min-h-[32px] items-center gap-1 text-sm text-[#A1A1AA] transition-colors hover:text-[#FFB800]"
                            >
                              <span>{link.label}</span>
                            </Link>
                          ) : (
                            <a
                              href={link.href}
                              target={link.external ? '_blank' : undefined}
                              rel={link.external ? 'noopener noreferrer' : undefined}
                              className="inline-flex min-h-[32px] items-center gap-1 text-sm text-[#A1A1AA] transition-colors hover:text-[#FFB800]"
                            >
                              <span>{link.label}</span>
                              {link.external && (
                                <ArrowUpRight
                                  className="h-3.5 w-3.5 shrink-0 opacity-75"
                                  aria-hidden="true"
                                />
                              )}
                            </a>
                          )}
                        </li>
                      );
                    })}
                  </ul>
                </div>
              ))}
            </div>
          </div>

          <div className="mt-12 flex flex-col items-center justify-between gap-4 border-t border-white/10 pt-7 text-xs text-[#A1A1AA] md:grid md:grid-cols-3 md:items-center">
            <p className="text-center md:text-left">{footer.copyright}</p>

            <div className="flex justify-center">
              <span className="group inline-flex items-center gap-2 rounded-full border border-[rgba(255,255,255,0.08)] bg-transparent px-3.5 py-1.5 text-[11px] font-medium tracking-wide transition-[border-color,background-color] duration-200 hover:border-[#FF7A00]/35 hover:bg-white/[0.02]">
                <span
                  className="h-1.5 w-1.5 shrink-0 rounded-full bg-[#FF5500] transition-shadow duration-200 group-hover:shadow-[0_0_8px_#FF7A00]"
                  aria-hidden="true"
                />
                <span className="text-[#71717A]">@ Developed by</span>
                <span className="text-brand-gradient font-semibold transition-[filter] duration-200 group-hover:brightness-125">
                  Phuc
                </span>
              </span>
            </div>

            <div className="flex flex-wrap items-center justify-center gap-3 md:justify-end">
              <a
                href={contact.facebookUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="rounded-full border border-white/12 px-3.5 py-1.5 font-medium text-zinc-300 transition-colors hover:border-[#FF7A00]/60 hover:text-white"
              >
                Facebook
              </a>
              <a
                href={contact.tiktokUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="rounded-full border border-white/12 px-3.5 py-1.5 font-medium text-zinc-300 transition-colors hover:border-[#FF7A00]/60 hover:text-white"
              >
                TikTok
              </a>
              <a
                href={contact.zaloUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="rounded-full border border-white/12 px-3.5 py-1.5 font-medium text-zinc-300 transition-colors hover:border-[#FF7A00]/60 hover:text-white"
              >
                Zalo
              </a>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
}
