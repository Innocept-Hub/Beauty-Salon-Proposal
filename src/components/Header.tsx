import React from 'react';
import {
  BRAND_CONFIG,
  TAB_ORDER,
  TAB_TITLES,
  type TabId,
} from '../data/proposalData';
import { Icon, WhatsAppIcon } from './Icons';

interface HeaderProps {
  currentTab: TabId;
  onSelectTab: (tab: TabId) => void;
  onOpenSearch: () => void;
}

export const Header: React.FC<HeaderProps> = ({
  currentTab,
  onSelectTab,
  onOpenSearch,
}) => {
  const activeIndex = TAB_ORDER.indexOf(currentTab);

  return (
    <header className="app-header sticky top-0 z-30 border-b border-pitch/15 bg-sand px-3.5 min-[375px]:px-4 py-3">
      <div className="flex items-center justify-between gap-2">
        {/* Brand Identity / Current Screen with Custom ASH Logo */}
        <button
          type="button"
          onClick={() => onSelectTab('overview')}
          className="flex min-w-0 flex-1 items-center gap-2.5 text-left focus:outline-none group"
          aria-label="Go to Overview"
        >
          <div className="flex h-9 w-9 min-[375px]:h-10 min-[375px]:w-10 shrink-0 items-center justify-center rounded-btn surface-dark shadow-soft transition-transform duration-200 group-active:scale-95">
            <img
              src="./ash-logo.png"
              alt="ASH Logo"
              className="h-7 w-7 min-[375px]:h-8 min-[375px]:w-8 -translate-x-[6%] object-contain select-none"
            />
          </div>
          <div className="min-w-0 leading-tight">
            <p className="title-token text-[10px] min-[375px]:text-[11px] font-bold tracking-[0.22em] text-pitch/65">
              {BRAND_CONFIG.eyebrow}
            </p>
            <h1
              id="header-title"
              className="truncate text-[12.5px] min-[360px]:text-[13.5px] min-[400px]:text-[15px] tracking-[0.04em] font-bold text-pitch"
            >
              {TAB_TITLES[currentTab]}
            </h1>
          </div>
        </button>

        {/* Quick Actions: Search & Direct WhatsApp Icon */}
        <div className="flex shrink-0 items-center gap-1.5 min-[375px]:gap-2">
          <button
            type="button"
            onClick={onOpenSearch}
            className="flex h-9 w-9 min-[375px]:h-10 min-[375px]:w-10 items-center justify-center rounded-btn border border-pitch/20 bg-linen text-pitch transition hover:border-pitch active:scale-95"
            aria-label="Search all features"
            title="Search all features"
          >
            <Icon name="search" className="h-4 w-4" strokeWidth={2} />
          </button>
          <a
            href={BRAND_CONFIG.whatsappUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="flex h-9 w-9 min-[375px]:h-10 min-[375px]:w-10 items-center justify-center rounded-btn bg-whatsapp text-whatsapp-fg shadow-soft transition hover:bg-whatsapp-hover active:scale-95"
            aria-label={`Chat on WhatsApp (${BRAND_CONFIG.whatsappDisplay})`}
            title={`WhatsApp ${BRAND_CONFIG.whatsappDisplay}`}
          >
            <WhatsAppIcon />
          </a>
        </div>
      </div>

      {/* Progress Indicator Bar across the 5 views */}
      <div className="mt-2.5 grid grid-cols-5 gap-1.5" aria-hidden="true">
        {TAB_ORDER.map((id, idx) => (
          <div
            key={id}
            id={`prog-${id}`}
            className={`h-1 rounded-full transition-all duration-300 ${
              idx <= activeIndex ? 'bg-pitch' : 'bg-pitch/20'
            }`}
          />
        ))}
      </div>
    </header>
  );
};
