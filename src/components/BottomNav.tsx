import React from 'react';
import type { IconKey, TabId } from '../data/proposalData';
import { Icon } from './Icons';

interface BottomNavProps {
  currentTab: TabId;
  onSelectTab: (tab: TabId) => void;
}

const NAV_ITEMS: Array<{ id: TabId; label: string; icon: IconKey }> = [
  { id: 'overview', label: 'Overview', icon: 'grid' },
  { id: 'frontend', label: 'Frontend', icon: 'globe' },
  { id: 'backend', label: 'Backend', icon: 'monitor' },
  { id: 'owner', label: 'Owner', icon: 'smartphone' },
  { id: 'vision', label: 'Vision', icon: 'shield' },
];

export const BottomNav: React.FC<BottomNavProps> = ({
  currentTab,
  onSelectTab,
}) => {
  return (
    <nav
      aria-label="Primary Proposal Navigation"
      className="app-bottom-nav fixed left-1/2 z-40 -translate-x-1/2 bg-sand shadow-nav bottom-nav-safe"
    >
      <div className="grid grid-cols-5 px-1.5 pt-2">
        {NAV_ITEMS.map((item) => {
          const isActive = currentTab === item.id;
          return (
            <button
              key={item.id}
              id={`nav-${item.id}`}
              type="button"
              onClick={() => onSelectTab(item.id)}
              aria-current={isActive ? 'page' : undefined}
              className={`nav-btn flex flex-col items-center justify-center gap-1 rounded-btn py-1 transition active:scale-95 ${
                isActive ? 'text-pitch' : 'text-pitch/55'
              }`}
            >
              <span
                className={`nav-icon-wrap flex h-8 w-10 min-[375px]:w-11 items-center justify-center rounded-btn transition-colors ${
                  isActive ? 'bg-pitch text-sand' : ''
                }`}
              >
                <Icon
                  name={item.icon}
                  className="h-[17px] w-[17px]"
                  strokeWidth={2}
                />
              </span>
              <span
                className={`title-token text-[8.5px] min-[360px]:text-[9.5px] ${
                  isActive ? 'font-bold' : 'font-semibold'
                }`}
              >
                {item.label}
              </span>
            </button>
          );
        })}
      </div>
    </nav>
  );
};
