import React from 'react';
import {
  BACKEND_FEATURES,
  FRONTEND_FEATURES,
  OWNER_FEATURES,
  TOTAL_FEATURE_COUNT,
  type TabId,
} from '../data/proposalData';
import { Icon } from './Icons';

interface OverviewPanelProps {
  onNavigate: (tab: TabId) => void;
}

const PlusConnector: React.FC = () => (
  <div className="flex justify-center -my-1.5" aria-hidden="true">
    <div className="flex h-5 w-5 items-center justify-center rounded-full bg-pitch text-sand">
      <svg
        className="h-3 w-3"
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="2.5"
      >
        <path d="M12 5v14M5 12h14" />
      </svg>
    </div>
  </div>
);

const HeroInterconnect: React.FC = () => (
  <div className="hero-connector" aria-hidden="true">
    <span className="hero-connector-badge">
      <svg
        className="h-3 w-3"
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="2.2"
        strokeLinecap="round"
        strokeLinejoin="round"
      >
        <path d="M8 7l4-4 4 4" />
        <path d="M16 17l-4 4-4-4" />
        <path d="M12 3v18" />
      </svg>
    </span>
  </div>
);

const HERO_PLATFORMS: Array<{
  num: string;
  title: string;
  tag: string;
  tab: TabId;
  icon: 'globe' | 'monitor' | 'phoneCrown';
}> = [
  {
    num: '01',
    title: 'Branded Website & Mobile App',
    tag: 'Frontend',
    tab: 'frontend',
    icon: 'globe',
  },
  {
    num: '02',
    title: 'Salon Management System',
    tag: 'Backend',
    tab: 'backend',
    icon: 'monitor',
  },
  {
    num: '03',
    title: 'Owner-only Dashboard Remote App',
    tag: 'Owner App',
    tab: 'owner',
    icon: 'phoneCrown',
  },
];

export const OverviewPanel: React.FC<OverviewPanelProps> = ({ onNavigate }) => {
  return (
    <section id="panel-overview" className="panel-active space-y-5">
      {/* Hero Card: Dark Pitch Black Surface with #EEE6DB Text */}
      <div className="relative overflow-hidden rounded-3xl surface-dark p-5 min-[375px]:p-6 shadow-lifted">
        <div className="pointer-events-none absolute -right-14 -top-14 h-40 w-40 rounded-full border border-sand/12" />

        <div className="relative z-10">
          <h2 className="text-[clamp(1.35rem,5.8vw,1.72rem)] font-bold leading-[1.2] text-sand">
            COMPLETE
            <br />
            DIGITAL SOLUTIONS
          </h2>

          {/* 3 Interconnected Platform Cards inside Hero */}
          <div className="mt-4 flex flex-col">
            {HERO_PLATFORMS.map((platform, idx) => (
              <React.Fragment key={platform.tab}>
                <button
                  type="button"
                  onClick={() => onNavigate(platform.tab)}
                  className="hero-node-card group flex w-full items-center gap-3.5 px-3.5 py-3.5 text-left active:scale-[0.99]"
                >
                  <span className="hero-node-icon flex h-10 w-10 shrink-0 items-center justify-center">
                    <Icon name={platform.icon} className="h-5 w-5" />
                  </span>
                  <span className="min-w-0 flex-1">
                    <span className="flex items-center gap-2">
                      <span className="num-token text-[11px] font-bold text-sand">
                        {platform.num}
                      </span>
                      <span className="hero-node-tag title-token inline-flex items-center px-2 pt-[4px] pb-[2.5px] text-[10px] font-bold leading-none">
                        {platform.tag}
                      </span>
                    </span>
                    <span className="mt-1.5 block text-[15.5px] min-[375px]:text-[16.5px] font-bold leading-snug text-sand">
                      {platform.title}
                    </span>
                  </span>
                  <span className="shrink-0 text-base font-semibold text-sand transition-transform group-hover:translate-x-0.5">
                    →
                  </span>
                </button>
                {idx < HERO_PLATFORMS.length - 1 && <HeroInterconnect />}
              </React.Fragment>
            ))}
          </div>

          {/* At-a-glance Ecosystem Metrics (High-Contrast Light Cards inside Dark Hero) */}
          <div className="mt-5 grid grid-cols-3 gap-2.5 border-t border-sand/15 pt-4 text-center">
            <div className="hero-stat-tile flex flex-col items-center justify-center px-2 py-3.5">
              <p className="num-token text-2xl min-[375px]:text-[28px] font-bold leading-none text-pitch">
                3
              </p>
              <span
                className="hero-stat-divider my-2 h-[1px] w-6"
                aria-hidden="true"
              />
              <p className="title-token text-[9.5px] min-[375px]:text-[10.5px] font-bold leading-[1.35] text-pitch">
                Connected
                <br />
                Platforms
              </p>
            </div>
            <div className="hero-stat-tile flex flex-col items-center justify-center px-2 py-3.5">
              <p className="num-token text-2xl min-[375px]:text-[28px] font-bold leading-none text-pitch">
                {TOTAL_FEATURE_COUNT}
              </p>
              <span
                className="hero-stat-divider my-2 h-[1px] w-6"
                aria-hidden="true"
              />
              <p className="title-token text-[9.5px] min-[375px]:text-[10.5px] font-bold leading-[1.35] text-pitch">
                Dedicated
                <br />
                Features
              </p>
            </div>
            <div className="hero-stat-tile flex flex-col items-center justify-center px-2 py-3.5">
              <p className="num-token text-2xl min-[375px]:text-[28px] font-bold leading-none text-pitch">
                100%
              </p>
              <span
                className="hero-stat-divider my-2 h-[1px] w-6"
                aria-hidden="true"
              />
              <p className="title-token text-[9.5px] min-[375px]:text-[10.5px] font-bold leading-[1.35] text-pitch">
                Your
                <br />
                Ownership
              </p>
            </div>
          </div>
        </div>
      </div>

      {/* Section Heading */}
      <div className="flex items-end justify-between px-1 pt-1">
        <div>
          <p className="title-token text-[10px] font-semibold tracking-[0.18em] text-pitch/60">
            Tap any platform to explore
          </p>
          <h3 className="mt-0.5 text-lg min-[375px]:text-xl font-bold text-pitch">
            Three Interconnected Platforms
          </h3>
        </div>
      </div>

      {/* Interactive Architecture Cards (The 3 Platforms) */}
      <div className="space-y-3">
        {/* Platform 1 Card: Frontend */}
        <button
          type="button"
          onClick={() => onNavigate('frontend')}
          className="group w-full rounded-3xl surface-light p-4 text-left shadow-soft transition-all duration-200 hover:border-pitch active:scale-[0.99]"
        >
          <div className="flex items-start gap-3">
            <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-2xl surface-dark text-sand">
              <Icon name="globe" className="h-5 w-5" />
            </div>
            <div className="min-w-0 flex-1">
              <div className="flex flex-wrap items-center justify-between gap-1.5">
                <span className="inline-flex items-center justify-center rounded-full bg-pitch px-2.5 py-1 leading-none text-[10px] font-semibold text-sand">
                  <span className="num-token">01</span>&nbsp;• CUSTOMER-FACING
                </span>
                <span className="text-xs font-semibold text-pitch group-hover:translate-x-0.5 transition-transform">
                  <span className="num-token">{FRONTEND_FEATURES.length}</span>{' '}
                  features →
                </span>
              </div>
              <h4 className="mt-2 text-[15px] font-bold text-pitch">
                Frontend – Website / Mobile App
              </h4>
              <p className="mt-1.5 text-[15.5px] leading-relaxed text-pitch/80">
                Your salon&apos;s digital storefront — branded bilingual website,
                online booking, digital gift cards, AI chat assistant &amp;
                WhatsApp integration.
              </p>
            </div>
          </div>
        </button>

        <PlusConnector />

        {/* Platform 2 Card: Backend */}
        <button
          type="button"
          onClick={() => onNavigate('backend')}
          className="group w-full rounded-3xl surface-light p-4 text-left shadow-soft transition-all duration-200 hover:border-pitch active:scale-[0.99]"
        >
          <div className="flex items-start gap-3">
            <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-2xl surface-dark text-sand">
              <svg
                className="h-5 w-5"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="1.8"
                strokeLinecap="round"
                strokeLinejoin="round"
                aria-hidden="true"
              >
                <rect x="3" y="4" width="18" height="12" rx="2" />
                <path d="M8 20h8M12 16v4M9 10h6" />
              </svg>
            </div>
            <div className="min-w-0 flex-1">
              <div className="flex flex-wrap items-center justify-between gap-1.5">
                <span className="inline-flex items-center justify-center rounded-full bg-pitch px-2.5 py-1 leading-none text-[10px] font-semibold text-sand">
                  <span className="num-token">02</span>&nbsp;• ADMIN &amp; STAFF
                </span>
                <span className="text-xs font-semibold text-pitch group-hover:translate-x-0.5 transition-transform">
                  <span className="num-token">{BACKEND_FEATURES.length}</span>{' '}
                  features →
                </span>
              </div>
              <h4 className="mt-2 text-[15px] font-bold text-pitch">
                Backend – Salon Management System
              </h4>
              <p className="mt-1.5 text-[15.5px] leading-relaxed text-pitch/80">
                Complete daily operations control — calendar, bookings, clients,
                staff, suites, inventory, financials, promotions &amp;
                multi-branch controls.
              </p>
            </div>
          </div>
        </button>

        <PlusConnector />

        {/* Platform 3 Card: Owner Dashboard */}
        <button
          type="button"
          onClick={() => onNavigate('owner')}
          className="group w-full rounded-3xl surface-light p-4 text-left shadow-soft transition-all duration-200 hover:border-pitch active:scale-[0.99]"
        >
          <div className="flex items-start gap-3">
            <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-2xl surface-dark text-sand">
              <Icon name="phoneCrown" className="h-5 w-5" />
            </div>
            <div className="min-w-0 flex-1">
              <div className="flex flex-wrap items-center justify-between gap-1.5">
                <span className="inline-flex items-center justify-center rounded-full bg-pitch px-2.5 py-1 leading-none text-[10px] font-semibold text-sand">
                  <span className="num-token">03</span>&nbsp;• OWNER-ONLY MOBILE
                </span>
                <span className="text-xs font-semibold text-pitch group-hover:translate-x-0.5 transition-transform">
                  <span className="num-token">{OWNER_FEATURES.length}</span>{' '}
                  features →
                </span>
              </div>
              <h4 className="mt-2 text-[15px] font-bold text-pitch">
                Owner Dashboard – Mobile Management App
              </h4>
              <p className="mt-1.5 text-[15.5px] leading-relaxed text-pitch/80">
                Your private executive dashboard to oversee all branches, live
                bookings, sales, staff transfers &amp; stock from anywhere on
                your phone.
              </p>
            </div>
          </div>
        </button>
      </div>

      {/* Core Promise Banner (Interchanged Dark Card) */}
      <div className="rounded-3xl surface-dark p-5 shadow-soft">
        <div className="flex items-start gap-3">
          <div className="mt-0.5 flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-sand text-pitch">
            <Icon name="shield" className="h-4 w-4" strokeWidth={2.2} />
          </div>
          <div>
            <h4 className="text-[15px] font-bold text-sand">
              Your business. Your platform. Your control.
            </h4>
            <p className="mt-1.5 text-[15.5px] leading-relaxed text-sand/85">
              Move from renting your salon&apos;s digital infrastructure on
              third-party platforms like Fresha or Salonist to{' '}
              <strong className="font-bold text-sand">
                owning your own dedicated ecosystem
              </strong>
              .
            </p>
            <button
              type="button"
              onClick={() => onNavigate('vision')}
              className="mt-3 inline-flex items-center gap-1.5 title-token text-xs font-bold text-sand underline underline-offset-4"
            >
              <span>Read the full vision</span>
              <span>→</span>
            </button>
          </div>
        </div>
      </div>

      {/* Guided Next Button */}
      <button
        type="button"
        onClick={() => onNavigate('frontend')}
        className="flex w-full items-center justify-between rounded-btn surface-dark px-5 py-4 text-xs min-[375px]:text-sm font-bold text-sand shadow-lifted transition active:scale-[0.98]"
      >
        <span className="title-token">
          Start Tour: <span className="num-token">1</span>. Frontend Website
          &amp; App
        </span>
        <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-md bg-sand text-pitch">
          →
        </span>
      </button>
    </section>
  );
};
