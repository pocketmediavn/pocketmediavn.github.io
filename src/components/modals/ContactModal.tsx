import {
  ArrowUpRight,
  Check,
  Copy,
  MessageCircle,
  Phone,
  Send,
  X,
} from 'lucide-react';
import { useEffect, useId, useRef, useState } from 'react';
import type {
  ContactChannel,
  ContactModalPayload,
} from '../../data/siteContent';
import { copyToClipboard } from '../../lib/clipboard';

export interface ContactModalProps {
  payload: ContactModalPayload | null;
  contact: ContactChannel;
  onClose: () => void;
}

interface ContactModalInnerProps {
  payload: ContactModalPayload;
  contact: ContactChannel;
  onClose: () => void;
}

function ContactModalInner({
  payload,
  contact,
  onClose,
}: ContactModalInnerProps) {
  const titleId = useId();
  const closeBtnRef = useRef<HTMLButtonElement>(null);
  const lastFocusedRef = useRef<HTMLElement | null>(null);

  const [customerName, setCustomerName] = useState('');
  const [phoneNumber, setPhoneNumber] = useState('');
  const [targetDate, setTargetDate] = useState('');
  const [message, setMessage] = useState(payload.prefillMessage);
  const [copyStatus, setCopyStatus] = useState<'idle' | 'copied' | 'error'>(
    'idle',
  );

  // Body scroll lock, Escape handler, and focus management
  useEffect(() => {
    lastFocusedRef.current =
      document.activeElement instanceof HTMLElement
        ? document.activeElement
        : null;

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    const focusTimer = window.setTimeout(() => {
      closeBtnRef.current?.focus();
    }, 0);

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        onClose();
      }
    };

    window.addEventListener('keydown', handleKeyDown);

    return () => {
      window.clearTimeout(focusTimer);
      window.removeEventListener('keydown', handleKeyDown);
      document.body.style.overflow = previousOverflow;
      lastFocusedRef.current?.focus();
    };
  }, [onClose]);

  const composeFinalMessage = () => {
    const headerLines = [`Chủ đề: ${payload.subjectLabel}`];
    if (customerName.trim()) {
      headerLines.push(`Khách hàng / Thương hiệu: ${customerName.trim()}`);
    }
    if (phoneNumber.trim()) {
      headerLines.push(`Số điện thoại / Zalo: ${phoneNumber.trim()}`);
    }
    if (targetDate.trim()) {
      headerLines.push(`Ngày dự kiến: ${targetDate.trim()}`);
    }

    const bodyText = message.trim() || payload.prefillMessage;
    return `${headerLines.join('\n')}\n\n${bodyText}`;
  };

  const handleCopyOnly = () => {
    const fullText = composeFinalMessage();
    void copyToClipboard(fullText).then((copied) => {
      setCopyStatus(copied ? 'copied' : 'error');
    });
  };

  const handleOpenExternalChannel = (url: string) => {
    // Synchronous window.open avoids popup blockers
    window.open(url, '_blank', 'noopener,noreferrer');

    const fullText = composeFinalMessage();
    void copyToClipboard(fullText).then((copied) => {
      setCopyStatus(copied ? 'copied' : 'error');
    });
  };

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/80 p-4 backdrop-blur-sm"
      role="dialog"
      aria-modal="true"
      aria-labelledby={titleId}
      onClick={(event) => {
        if (event.target === event.currentTarget) {
          onClose();
        }
      }}
    >
      <div className="relative max-h-[90svh] w-full max-w-2xl overflow-y-auto rounded-3xl border border-white/15 bg-[#0E0E11] p-5 shadow-[0_24px_80px_rgba(0,0,0,0.85)] sm:p-7">
        {/* Header */}
        <div className="flex items-start justify-between gap-4">
          <div>
            <span className="inline-flex items-center gap-2 rounded-full border border-[#FF7A00]/35 bg-[#FF5500]/12 px-3 py-1 text-[11px] font-bold tracking-[0.16em] text-[#FFB800] uppercase">
              {payload.mode === 'dji-rental'
                ? 'ĐẶT THUÊ DJI OSMO POCKET 4 PRO'
                : 'TƯ VẤN DỰ ÁN & BÁO GIÁ'}
            </span>
            <h2
              id={titleId}
              className="mt-3 font-display text-2xl font-extrabold tracking-wide text-white uppercase sm:text-3xl"
            >
              {payload.subjectLabel}
            </h2>
          </div>

          <button
            ref={closeBtnRef}
            type="button"
            onClick={onClose}
            aria-label="Đóng hộp thoại liên hệ"
            className="inline-flex min-h-[44px] min-w-[44px] shrink-0 cursor-pointer items-center justify-center rounded-full border border-white/12 bg-white/6 text-zinc-200 transition-colors hover:border-[#FF7A00]/70 hover:bg-white/12 hover:text-white"
          >
            <X className="h-5 w-5" aria-hidden="true" />
          </button>
        </div>

        {/* Optional Quick Metadata Inputs */}
        <div className="mt-5 grid grid-cols-1 gap-3.5 sm:grid-cols-3">
          <div>
            <label
              htmlFor="modal-customer-name"
              className="mb-1.5 block text-xs font-semibold text-zinc-300"
            >
              Tên / Thương hiệu
            </label>
            <input
              id="modal-customer-name"
              type="text"
              value={customerName}
              onChange={(event) => setCustomerName(event.target.value)}
              placeholder="Tên của bạn"
              className="min-h-[44px] w-full rounded-xl border border-white/12 bg-[#050505] px-3 text-sm text-white placeholder:text-zinc-400 focus:border-[#FF7A00] focus:outline-none"
            />
          </div>

          <div>
            <label
              htmlFor="modal-customer-phone"
              className="mb-1.5 block text-xs font-semibold text-zinc-300"
            >
              SĐT / Zalo
            </label>
            <input
              id="modal-customer-phone"
              type="tel"
              value={phoneNumber}
              onChange={(event) => setPhoneNumber(event.target.value)}
              placeholder="09xx xxx xxx"
              className="tnum min-h-[44px] w-full rounded-xl border border-white/12 bg-[#050505] px-3 text-sm text-white placeholder:text-zinc-400 focus:border-[#FF7A00] focus:outline-none"
            />
          </div>

          <div>
            <label
              htmlFor="modal-target-date"
              className="mb-1.5 block text-xs font-semibold text-zinc-300"
            >
              {payload.mode === 'dji-rental'
                ? 'Ngày nhận máy'
                : 'Timeline dự kiến'}
            </label>
            <input
              id="modal-target-date"
              type="text"
              value={targetDate}
              onChange={(event) => setTargetDate(event.target.value)}
              placeholder={
                payload.mode === 'dji-rental'
                  ? 'VD: 20/06 – 22/06'
                  : 'VD: Tháng này'
              }
              className="min-h-[44px] w-full rounded-xl border border-white/12 bg-[#050505] px-3 text-sm text-white placeholder:text-zinc-400 focus:border-[#FF7A00] focus:outline-none"
            />
          </div>
        </div>

        {/* Prefilled Editable Message */}
        <div className="mt-4">
          <div className="mb-1.5 flex items-center justify-between gap-2">
            <label
              htmlFor="modal-message-textarea"
              className="text-xs font-semibold tracking-wider text-zinc-300 uppercase"
            >
              Nội dung tin nhắn chuẩn bị sẵn
            </label>
            <span className="text-xs text-[#A1A1AA]">
              Có thể chỉnh sửa trực tiếp
            </span>
          </div>
          <textarea
            id="modal-message-textarea"
            rows={5}
            value={message}
            onChange={(event) => {
              setMessage(event.target.value);
              if (copyStatus !== 'idle') setCopyStatus('idle');
            }}
            className="w-full resize-y rounded-2xl border border-white/12 bg-[#050505] p-3.5 text-sm leading-relaxed text-white placeholder:text-zinc-400 focus:border-[#FF7A00] focus:outline-none"
          />
        </div>

        {/* Copy Status Feedback */}
        {copyStatus === 'copied' && (
          <div
            role="status"
            aria-live="polite"
            className="mt-3 flex items-center gap-2 rounded-xl border border-emerald-500/35 bg-emerald-500/10 px-3.5 py-2.5 text-xs text-emerald-200"
          >
            <Check
              className="h-4 w-4 shrink-0 text-emerald-400"
              aria-hidden="true"
            />
            <span>
              Đã sao chép toàn bộ nội dung yêu cầu vào bộ nhớ tạm. Dán trực tiếp
              vào Zalo hoặc Messenger để gửi ngay!
            </span>
          </div>
        )}

        {copyStatus === 'error' && (
          <div
            role="status"
            aria-live="polite"
            className="mt-3 rounded-xl border border-[#FF7A00]/40 bg-[#FF5500]/10 px-3.5 py-2.5 text-xs text-amber-200"
          >
            Trình duyệt chưa cấp quyền clipboard tự động — bạn có thể bôi đen
            nội dung ở ô trên để sao chép thủ công.
          </div>
        )}

        {/* Action Buttons */}
        <div className="mt-5 flex flex-col gap-3">
          <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
            <button
              type="button"
              onClick={handleCopyOnly}
              className="inline-flex min-h-[48px] cursor-pointer items-center justify-center gap-2 rounded-full border border-white/15 bg-white/6 px-5 text-sm font-bold text-white transition-colors hover:border-[#FF7A00]/65 hover:bg-white/12"
            >
              {copyStatus === 'copied' ? (
                <>
                  <Check
                    className="h-4 w-4 text-emerald-400"
                    aria-hidden="true"
                  />
                  <span>Đã sao chép nội dung</span>
                </>
              ) : (
                <>
                  <Copy className="h-4 w-4" aria-hidden="true" />
                  <span>Sao chép nội dung</span>
                </>
              )}
            </button>

            <button
              type="button"
              onClick={() => handleOpenExternalChannel(contact.zaloUrl)}
              className="bg-brand-gradient inline-flex min-h-[48px] cursor-pointer items-center justify-center gap-2 rounded-full px-5 text-sm font-bold text-[#050505] transition-[filter,transform] hover:brightness-110 active:scale-[0.98]"
            >
              <Send className="h-4 w-4 shrink-0" aria-hidden="true" />
              <span>Mở Zalo ngay</span>
              <ArrowUpRight className="h-4 w-4 shrink-0" aria-hidden="true" />
            </button>
          </div>

          <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
            <button
              type="button"
              onClick={() => handleOpenExternalChannel(contact.messengerUrl)}
              className="inline-flex min-h-[46px] cursor-pointer items-center justify-center gap-2 rounded-full border border-white/12 bg-[#050505] px-5 text-sm font-semibold text-zinc-200 transition-colors hover:border-[#FF7A00]/60 hover:text-white"
            >
              <MessageCircle
                className="h-4 w-4 text-[#FFB800]"
                aria-hidden="true"
              />
              <span>Nhắn Messenger</span>
              <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
            </button>

            <a
              href={contact.hotlineTel}
              className="inline-flex min-h-[46px] items-center justify-center gap-2 rounded-full border border-white/12 bg-[#050505] px-5 text-sm font-semibold text-zinc-200 transition-colors hover:border-[#FF7A00]/60 hover:text-white"
            >
              <Phone className="h-4 w-4 text-[#FF7A00]" aria-hidden="true" />
              <span className="tnum">Gọi Hotline ({contact.hotlineDisplay})</span>
            </a>
          </div>
        </div>
      </div>
    </div>
  );
}

export function ContactModal({ payload, contact, onClose }: ContactModalProps) {
  if (!payload) {
    return null;
  }

  return (
    <ContactModalInner
      key={`${payload.mode}-${payload.subjectLabel}-${payload.prefillMessage}`}
      payload={payload}
      contact={contact}
      onClose={onClose}
    />
  );
}
