import React, { useState } from 'react';
import {
  MOCK_BRANCHES,
  OWNER_FEATURES,
  type BranchKey,
  type IconKey,
  type TabId,
} from '../data/proposalData';
import { Icon } from './Icons';

interface OwnerPanelProps {
  onNavigate: (tab: TabId) => void;
}

const OWNER_PILLS: Array<{ label: string; icon: IconKey }> = [
  { label: 'Multi-Branch', icon: 'mapPin' },
  { label: 'Booking Overview', icon: 'calendar' },
  { label: 'Financial Overview', icon: 'wallet' },
  { label: 'Performance Analytics', icon: 'barChart' },
  { label: 'Branch Activity', icon: 'zap' },
  { label: 'Staff Allocation', icon: 'users' },
  { label: 'Live Insights', icon: 'trendingUp' },
  { label: 'On-the-Go Control', icon: 'smartphone' },
];

const BRANCH_OPTIONS: Array<{ key: BranchKey; label: string }> = [
  { key: 'all', label: 'All Branches' },
  { key: 'main', label: 'Main Salon' },
  { key: 'vip', label: 'VIP Branch' },
];

export const OwnerPanel: React.FC<OwnerPanelProps> = ({ onNavigate }) => {
  const [selectedBranch, setSelectedBranch] = useState<BranchKey>('all');
  const data = MOCK_BRANCHES[selectedBranch];

  return (
    <section id="panel-owner" className="panel-active space-y-5">
      {/* Hero Card for Owner Dashboard */}
      <div className="rounded-3xl surface-light p-5 shadow-soft">
        <div className="badge-pill rounded-full surface-dark title-token text-[10px] font-bold text-sand">
          <span>Owner-Only Management Platform</span>
        </div>

        <h2 className="mt-3 text-xl min-[375px]:text-2xl font-bold leading-snug text-pitch">
          <span className="num-token">3</span>. Owner Dashboard – Manage Your
          Entire Salon Business, Anywhere
        </h2>
        <p className="mt-1 text-[14.5px] font-semibold text-pitch/65">
          Business at Your Fingertips • Dedicated Mobile-Friendly Owner Interface
        </p>

        <p className="mt-3 text-[16.5px] leading-relaxed text-pitch/90">
          Your own private, mobile-friendly management platform that gives you
          complete visibility and control over all your salon branches, without
          having to physically visit each location.
        </p>

        <p className="mt-3 rounded-2xl surface-sand p-3.5 text-[15.5px] leading-relaxed text-pitch/85">
          Allowing you to monitor performance, oversee daily operations and
          manage your business on the go – without needing to physically visit
          each location.
        </p>

        {/* Highlight Strips (Full-width 2-column aligned grid) */}
        <div className="mt-4 grid grid-cols-2 gap-2">
          {OWNER_PILLS.map((pill) => (
            <span
              key={pill.label}
              className="flex w-full items-center gap-1.5 rounded-[var(--radius-chip)] border border-pitch/20 bg-sand px-2.5 py-2 text-[11.5px] min-[375px]:text-[12px] min-[400px]:text-[12.5px] font-semibold text-pitch"
            >
              <Icon name={pill.icon} className="h-3.5 w-3.5 shrink-0" />
              <span className="whitespace-nowrap">{pill.label}</span>
            </span>
          ))}
        </div>
      </div>

      {/* Interactive Executive Branch Switcher Demo (Dark Card with #EEE6DB Text) */}
      <div className="rounded-3xl surface-dark p-4 min-[375px]:p-5 text-sand shadow-lifted">
        <div className="flex items-center justify-between gap-2">
          <div>
            <p className="title-token text-[10px] font-semibold text-sand/65">
              Interactive Owner Preview
            </p>
            <h3 className="mt-0.5 text-sm min-[375px]:text-base font-bold text-sand">
              Live Multi-Branch Monitor
            </h3>
          </div>
          <span className="inline-flex shrink-0 items-center gap-1.5 rounded-full border border-sand/25 bg-sand/10 px-2.5 py-1 text-[10px] font-semibold text-sand">
            <Icon name="lock" className="h-3 w-3" strokeWidth={2} />
            Executive Lock
          </span>
        </div>

        {/* Tappable Branch Selector */}
        <div className="mt-3.5 flex gap-1.5 rounded-btn border border-sand/20 bg-sand/10 p-1">
          {BRANCH_OPTIONS.map((opt) => {
            const isActive = selectedBranch === opt.key;
            return (
              <button
                key={opt.key}
                id={`branch-btn-${opt.key}`}
                type="button"
                onClick={() => setSelectedBranch(opt.key)}
                className={`flex-1 rounded-[6px] px-2 py-2 text-[11px] transition ${
                  isActive
                    ? 'bg-sand font-bold text-pitch'
                    : 'font-semibold text-sand/80'
                }`}
              >
                {opt.label}
              </button>
            );
          })}
        </div>

        {/* Dynamic Branch Metrics Grid (Numeric Font Token) */}
        <div className="mt-3.5 grid grid-cols-2 gap-2.5">
          <div className="rounded-2xl border border-sand/15 bg-sand/10 p-3">
            <p className="text-[11px] text-sand/75">
              Today&apos;s Revenue (Sample)
            </p>
            <p className="num-token mt-1 text-base min-[375px]:text-lg font-bold text-sand">
              {data.rev}
            </p>
            <p className="num-token mt-0.5 text-[11px] text-sand/80">
              {data.growth}
            </p>
          </div>
          <div className="rounded-2xl border border-sand/15 bg-sand/10 p-3">
            <p className="text-[11px] text-sand/75">Live Bookings Today</p>
            <p className="num-token mt-1 text-base min-[375px]:text-lg font-bold text-sand">
              {data.bookings}
            </p>
            <p className="mt-0.5 text-[11px] text-sand/80">{data.status}</p>
          </div>
          <div className="rounded-2xl border border-sand/15 bg-sand/10 p-3">
            <p className="text-[11px] text-sand/75">Staff On Duty</p>
            <p className="num-token mt-1 text-[15px] font-bold text-sand">
              {data.staff}
            </p>
            <p className="mt-0.5 text-[11px] text-sand/80">{data.transfer}</p>
          </div>
          <div className="rounded-2xl border border-sand/15 bg-sand/10 p-3">
            <p className="text-[11px] text-sand/75">Product Stock Status</p>
            <p className="num-token mt-1 text-[15px] font-bold text-sand">
              {data.stock}
            </p>
            <p className="mt-0.5 text-[11px] text-sand/80">{data.alert}</p>
          </div>
        </div>
        <p className="mt-2.5 text-center text-[11px] text-sand/60 italic">
          Illustrative preview — tap branches above to see how switching works
          in real time.
        </p>
      </div>

      {/* Complete 11 Owner Dashboard Features */}
      <div className="space-y-3">
        <div className="flex items-center justify-between px-1">
          <h3 className="text-base min-[375px]:text-lg font-bold text-pitch">
            All Owner Dashboard Capabilities
          </h3>
          <span className="rounded-full surface-dark px-2.5 py-0.5 text-[11px] font-semibold text-sand">
            <span className="num-token">{OWNER_FEATURES.length}</span> Included
          </span>
        </div>
        <div id="owner-features-list" className="space-y-2.5">
          {OWNER_FEATURES.map((item, idx) => (
            <article
              key={item.title}
              className="rounded-2xl surface-light p-4 shadow-soft transition hover:border-pitch"
            >
              <div className="flex items-start gap-3">
                <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl surface-dark text-sand">
                  <Icon name={item.icon} className="h-[18px] w-[18px]" />
                </div>
                <div className="min-w-0 flex-1">
                  <div className="flex items-center justify-between gap-2">
                    <h4 className="text-[14.5px] min-[375px]:text-[15.5px] font-bold text-pitch">
                      {item.title}
                    </h4>
                    <span className="num-token text-xs font-bold text-pitch/55">
                      {String(idx + 1).padStart(2, '0')}
                    </span>
                  </div>
                  <p className="mt-1.5 text-[15.5px] leading-relaxed text-pitch/80">
                    {item.desc}
                  </p>
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>

      {/* Navigation Footer */}
      <div className="flex items-center gap-2.5 pt-2">
        <button
          type="button"
          onClick={() => onNavigate('backend')}
          className="rounded-btn border border-pitch/25 bg-linen px-4 py-3.5 title-token text-[11px] font-bold text-pitch active:scale-95"
        >
          ← Backend
        </button>
        <button
          type="button"
          onClick={() => onNavigate('vision')}
          className="flex flex-1 items-center justify-between rounded-btn surface-dark px-5 py-3.5 title-token text-[11px] font-bold text-sand shadow-lifted active:scale-[0.98]"
        >
          <span>Final: Ownership Vision</span>
          <span>→</span>
        </button>
      </div>
    </section>
  );
};
