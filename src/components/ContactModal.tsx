import React, { useEffect } from 'react';
import { BRAND_CONFIG } from '../data/proposalData';
import { Icon, WhatsAppIcon } from './Icons';

interface ContactModalProps {
  isOpen: boolean;
  onClose: () => void;
  onRequestDemo: () => void;
  onCopySummary: () => void;
}

export const ContactModal: React.FC<ContactModalProps> = ({
  isOpen,
  onClose,
  onRequestDemo,
  onCopySummary,
}) => {
  useEffect(() => {
    if (!isOpen) return;
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  return (
    <div
      id="contact-modal"
      role="dialog"
      aria-modal="true"
      aria-label="Next Steps and Contact Options"
      className="fixed inset-0 z-50 flex items-end sm:items-center justify-center bg-pitch/75 backdrop-blur-sm p-0 sm:p-4"
      onClick={(e) => {
        if (e.target === e.currentTarget) onClose();
      }}
    >
      <div className="w-full max-w-[440px] rounded-t-3xl sm:rounded-3xl bg-sand p-6 text-pitch shadow-lifted border border-pitch/15">
        <div className="mx-auto mb-4 h-1.5 w-12 rounded-full bg-pitch/25 sm:hidden" />
        <div className="flex items-start justify-between gap-2">
          <div>
            <span className="badge-pill rounded-full surface-dark title-token text-[10px] font-bold text-sand">
              Next Steps
            </span>
            <h3 className="mt-2 text-lg font-bold text-pitch">
              Let&apos;s Bring Your Platform to Life
            </h3>
          </div>
          <button
            type="button"
            onClick={onClose}
            className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full border border-pitch/20 bg-linen text-pitch"
            aria-label="Close connect sheet"
          >
            ✕
          </button>
        </div>

        <p className="mt-2 text-[15.5px] leading-relaxed text-pitch/80">
          Choose how you would like to continue — we can walk you through a live
          demonstration of all three platforms or tailor the features to your
          salon branches.
        </p>

        <div className="mt-5 space-y-2.5">
          {/* WhatsApp Direct Action */}
          <a
            href={BRAND_CONFIG.whatsappUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="flex w-full items-center justify-between rounded-btn surface-dark px-4 py-3.5 text-sm font-bold text-sand shadow-soft transition active:scale-[0.98]"
          >
            <span className="flex items-center gap-2.5">
              <WhatsAppIcon className="h-[18px] w-[18px] shrink-0 text-sand" />
              <span className="title-token text-xs">
                WhatsApp{' '}
                <span className="num-token font-semibold tracking-normal">
                  {BRAND_CONFIG.whatsappDisplay}
                </span>
              </span>
            </span>
            <span>→</span>
          </a>

          {/* Request Live Walkthrough */}
          <button
            type="button"
            onClick={onRequestDemo}
            className="flex w-full items-center justify-between rounded-btn border border-pitch bg-linen px-4 py-3.5 text-sm font-bold text-pitch shadow-soft transition hover:bg-pitch hover:text-sand active:scale-[0.98]"
          >
            <span className="flex items-center gap-2.5">
              <Icon name="sparkles" className="h-4 w-4" strokeWidth={1.9} />
              <span className="title-token text-xs">Request Live Demo</span>
            </span>
            <span>→</span>
          </button>

          {/* Copy Full Summary */}
          <button
            type="button"
            onClick={onCopySummary}
            className="flex w-full items-center justify-between rounded-btn border border-pitch/25 bg-sand px-4 py-3.5 text-sm font-semibold text-pitch transition hover:bg-linen active:scale-[0.98]"
          >
            <span className="flex items-center gap-2.5">
              <Icon name="copy" className="h-4 w-4" strokeWidth={1.9} />
              <span className="title-token text-xs">
                Copy Proposal Overview
              </span>
            </span>
            <span className="text-xs text-pitch/65">Copy</span>
          </button>
        </div>
      </div>
    </div>
  );
};
