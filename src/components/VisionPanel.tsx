import React from 'react';
import type { TabId } from '../data/proposalData';
import { Icon } from './Icons';

interface VisionPanelProps {
  onNavigate: (tab: TabId) => void;
  onOpenContact: () => void;
  onCopySummary: () => void;
}

export const VisionPanel: React.FC<VisionPanelProps> = ({
  onNavigate,
  onOpenContact,
  onCopySummary,
}) => {
  return (
    <section id="panel-vision" className="panel-active space-y-5">
      {/* Statement Hero (Dark Pitch Card) */}
      <div className="relative overflow-hidden rounded-3xl surface-dark p-6 text-sand shadow-lifted">
        <div className="pointer-events-none absolute -right-12 -top-12 h-44 w-44 rounded-full border border-sand/15" />
        <div className="relative z-10">
          <span className="badge-pill rounded-full border border-sand/30 bg-sand/10 title-token text-[10px] font-bold text-sand">
            The Core Objective
          </span>
          <h2 className="mt-3 text-xl min-[375px]:text-2xl font-bold leading-snug text-sand">
            Your business. Your platform. Your control.
          </h2>
          <p className="mt-2 text-[15.5px] font-medium leading-relaxed text-sand/85">
            Move from renting your salon&apos;s digital infrastructure to owning
            your own.
          </p>
        </div>
      </div>

      {/* Complete Closing Text — Paragraph 1 (Verbatim) */}
      <div className="rounded-3xl surface-light p-5 shadow-soft space-y-3">
        <div className="flex items-center gap-2.5">
          <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl surface-dark text-sand">
            <Icon name="arrowUpCircle" className="h-5 w-5" />
          </div>
          <h3 className="text-base font-bold text-pitch">
            More Than Just Software
          </h3>
        </div>
        <p className="text-[16.5px] leading-relaxed text-pitch/85">
          The objective is to provide your salon with more than just a website
          or management software. It&apos;s about building a complete digital
          ecosystem that makes your business easier to manage, more efficient to
          operate and better connected with your customers. With everything
          working together, you can spend less time on day-to-day administrative
          tasks and more time focusing on growing your salon.
        </p>
      </div>

      {/* Complete Closing Text — Paragraph 2 (Verbatim) */}
      <div className="rounded-3xl surface-light p-5 shadow-soft space-y-3">
        <div className="flex items-center gap-2.5">
          <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl surface-dark text-sand">
            <Icon name="shieldCheck" className="h-5 w-5" />
          </div>
          <h3 className="text-base font-bold text-pitch">
            Independence From Third-Party Platforms
          </h3>
        </div>
        <p className="text-[16.5px] leading-relaxed text-pitch/85">
          Instead of depending entirely on third-party platforms like Fresha,
          Salonist and others, you&apos;ll have your own dedicated digital
          infrastructure. You&apos;ll own and control your website, management
          system, customer experience and business data, with the flexibility to
          manage and grow your salon on your own terms.
        </p>
      </div>

      {/* Visual Comparison Card: Renting vs Owning (Interchanged Contrast Columns) */}
      <div className="rounded-3xl border border-pitch/20 overflow-hidden shadow-soft">
        <div className="border-b border-pitch/15 bg-linen px-4 min-[375px]:px-5 py-3.5">
          <p className="title-token text-[10px] font-semibold text-pitch/60">
            Strategic Advantage
          </p>
          <h3 className="mt-0.5 text-sm min-[375px]:text-base font-bold text-pitch">
            Renting vs. Owning Your Ecosystem
          </h3>
        </div>
        <div className="grid grid-cols-2 text-xs">
          {/* Renting Column (Light Sand) */}
          <div className="p-3.5 min-[375px]:p-4 space-y-2.5 bg-sand text-pitch">
            <p className="title-token text-xs font-bold text-pitch/70">
              Third-Party
            </p>
            <p className="text-[13px] text-pitch/65">
              (Fresha, Salonist &amp; others)
            </p>
            <ul className="space-y-2.5 pt-1 text-[14.5px] leading-snug text-pitch/80">
              <li className="flex items-start gap-1.5">
                <span>✕</span>
                <span>Rented infrastructure</span>
              </li>
              <li className="flex items-start gap-1.5">
                <span>✕</span>
                <span>Shared marketplace brand</span>
              </li>
              <li className="flex items-start gap-1.5">
                <span>✕</span>
                <span>Limited control over customer journey</span>
              </li>
              <li className="flex items-start gap-1.5">
                <span>✕</span>
                <span>Platform-dependent growth</span>
              </li>
            </ul>
          </div>
          {/* Owning Column (Pitch Black with #EEE6DB Text) */}
          <div className="p-3.5 min-[375px]:p-4 space-y-2.5 surface-dark text-sand">
            <p className="title-token text-xs font-bold text-sand">
              Your Ecosystem
            </p>
            <p className="text-[13px] text-sand/75">Dedicated Infrastructure</p>
            <ul className="space-y-2.5 pt-1 text-[14.5px] leading-snug font-medium text-sand">
              <li className="flex items-start gap-1.5">
                <span>✓</span>
                <span>Full ownership &amp; control</span>
              </li>
              <li className="flex items-start gap-1.5">
                <span>✓</span>
                <span>
                  <span className="num-token">100%</span> your salon brand
                </span>
              </li>
              <li className="flex items-start gap-1.5">
                <span>✓</span>
                <span>You own your client &amp; business data</span>
              </li>
              <li className="flex items-start gap-1.5">
                <span>✓</span>
                <span>Grow &amp; scale branches on your terms</span>
              </li>
            </ul>
          </div>
        </div>
      </div>

      {/* Ready to Proceed CTA Card */}
      <div className="rounded-3xl surface-light p-5 text-center shadow-soft">
        <p className="font-arabic text-base font-semibold text-pitch" dir="rtl">
          بانتظار رأيكِ الكريم
        </p>
        <h3 className="mt-1.5 text-lg font-bold text-pitch">
          Ready to discuss your salon&apos;s platform?
        </h3>
        <p className="mt-1.5 text-[15.5px] leading-relaxed text-pitch/80">
          Review any section again or connect directly to walk through a live
          demonstration tailored to your salon.
        </p>
        <div className="mt-4 flex flex-col gap-2.5 min-[380px]:flex-row">
          <button
            type="button"
            onClick={onOpenContact}
            className="flex-1 rounded-btn surface-dark px-5 py-3.5 title-token text-xs font-bold text-sand shadow-lifted transition active:scale-[0.98]"
          >
            Discuss &amp; Next Steps
          </button>
          <button
            type="button"
            onClick={onCopySummary}
            className="rounded-btn border border-pitch/30 bg-sand px-4 py-3.5 title-token text-[11px] font-bold text-pitch transition hover:bg-linen active:scale-[0.98]"
          >
            Copy Summary
          </button>
        </div>
      </div>

      {/* Back to Top / Overview */}
      <button
        type="button"
        onClick={() => onNavigate('overview')}
        className="w-full rounded-btn border border-pitch/25 bg-linen py-3.5 title-token text-[11px] font-bold text-pitch active:scale-[0.99]"
      >
        ↺ Return to Overview
      </button>
    </section>
  );
};
