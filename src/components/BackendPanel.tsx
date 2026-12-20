import React from 'react';
import {
  BACKEND_FEATURES,
  BACKEND_MATRIX,
  type IconKey,
  type TabId,
} from '../data/proposalData';
import { Icon } from './Icons';

export type BackendViewMode = 'features' | 'matrix';

interface BackendPanelProps {
  viewMode: BackendViewMode;
  selectedCategory: string;
  onChangeViewMode: (mode: BackendViewMode) => void;
  onSelectCategory: (category: string) => void;
  onJumpToCategory: (category: string) => void;
  onNavigate: (tab: TabId) => void;
}

const BACKEND_PILLS: Array<{ label: string; icon: IconKey }> = [
  { label: 'Staff Scheduling', icon: 'calendar' },
  { label: 'Inventory & Orders', icon: 'package' },
  { label: 'Financials & Analytics', icon: 'barChart' },
  { label: 'Centralised System', icon: 'settings' },
];

export const BackendPanel: React.FC<BackendPanelProps> = ({
  viewMode,
  selectedCategory,
  onChangeViewMode,
  onSelectCategory,
  onJumpToCategory,
  onNavigate,
}) => {
  const categories = ['All', ...BACKEND_MATRIX.map((m) => m.category)];
  const filteredFeatures =
    selectedCategory === 'All'
      ? BACKEND_FEATURES
      : BACKEND_FEATURES.filter((item) => item.category === selectedCategory);

  return (
    <section id="panel-backend" className="panel-active space-y-5">
      {/* Hero Card for Backend */}
      <div className="rounded-3xl surface-light p-5 shadow-soft">
        <div className="badge-pill rounded-full surface-dark title-token text-[10px] font-bold text-sand">
          <span>Admin &amp; Staff Management Platform</span>
        </div>

        <h2 className="mt-3 text-xl min-[375px]:text-2xl font-bold leading-snug text-pitch">
          <span className="num-token">2</span>. Backend – Complete Salon
          Management System
        </h2>
        <p className="mt-1 text-[14.5px] font-semibold text-pitch/65">
          Complete Salon Operations &amp; Management
        </p>

        <p className="mt-3 text-[16.5px] leading-relaxed text-pitch/90">
          A comprehensive management platform that gives you complete control
          over your salon&apos;s daily operations, staff, customers, bookings,
          inventory and business performance – all from one centralised
          dashboard.
        </p>

        <p className="mt-3 rounded-2xl surface-sand p-3.5 text-[15.5px] leading-relaxed text-pitch/85">
          Gives your team complete control over your salon&apos;s daily
          operations, including bookings, staff, customers, services, orders,
          inventory, finances and business performance – all from one
          centralised system.
        </p>

        {/* Highlight Strips (Full-width 2-column aligned grid) */}
        <div className="mt-4 grid grid-cols-2 gap-2">
          {BACKEND_PILLS.map((pill) => (
            <span
              key={pill.label}
              className="flex w-full items-center gap-2 rounded-[var(--radius-chip)] border border-pitch/20 bg-sand px-3 py-2 text-[12px] min-[375px]:text-[13px] font-semibold text-pitch"
            >
              <Icon name={pill.icon} className="h-3.5 w-3.5 shrink-0" />
              <span className="truncate">{pill.label}</span>
            </span>
          ))}
        </div>
      </div>

      {/* Toggle between Detailed Features & Module Summary Matrix */}
      <div className="rounded-btn border border-pitch/20 bg-linen p-1.5 flex gap-1.5">
        <button
          id="backend-mode-features"
          type="button"
          onClick={() => onChangeViewMode('features')}
          className={`flex-1 rounded-[6px] py-2.5 text-[11px] min-[375px]:text-xs transition ${
            viewMode === 'features'
              ? 'surface-dark font-bold text-sand shadow-sm'
              : 'font-semibold text-pitch/65'
          }`}
        >
          All <span className="num-token">{BACKEND_FEATURES.length}</span>{' '}
          Detailed Features
        </button>
        <button
          id="backend-mode-matrix"
          type="button"
          onClick={() => onChangeViewMode('matrix')}
          className={`flex-1 rounded-[6px] py-2.5 text-[11px] min-[375px]:text-xs transition ${
            viewMode === 'matrix'
              ? 'surface-dark font-bold text-sand shadow-sm'
              : 'font-semibold text-pitch/65'
          }`}
        >
          Module Table (<span className="num-token">{BACKEND_MATRIX.length}</span>)
        </button>
      </div>

      {/* VIEW A: Filterable 21 Backend Features */}
      {viewMode === 'features' ? (
        <div id="backend-features-container" className="space-y-4">
          {/* Category Filter Strip */}
          <div>
            <p className="mb-2 px-1 text-xs font-semibold text-pitch/65">
              Filter by module category:
            </p>
            <div
              id="backend-category-pills"
              className="no-scrollbar flex gap-2 overflow-x-auto pb-1"
            >
              {categories.map((cat) => {
                const isActive = cat === selectedCategory;
                const count =
                  cat === 'All'
                    ? BACKEND_FEATURES.length
                    : BACKEND_FEATURES.filter((f) => f.category === cat).length;

                return (
                  <button
                    key={cat}
                    type="button"
                    onClick={() => onSelectCategory(cat)}
                    className={`shrink-0 rounded-btn px-3.5 py-2 text-xs font-semibold transition active:scale-95 ${
                      isActive
                        ? 'surface-dark text-sand shadow-sm'
                        : 'border border-pitch/20 bg-linen text-pitch hover:border-pitch'
                    }`}
                  >
                    {cat}{' '}
                    <span className="num-token ml-1 opacity-75">({count})</span>
                  </button>
                );
              })}
            </div>
          </div>

          <div className="flex items-center justify-between px-1">
            <h3
              id="backend-filter-heading"
              className="text-base min-[375px]:text-lg font-bold text-pitch"
            >
              {selectedCategory === 'All'
                ? 'All Backend Capabilities'
                : selectedCategory}
            </h3>
            <span
              id="backend-filter-count"
              className="rounded-full surface-dark px-2.5 py-0.5 text-[11px] font-semibold text-sand"
            >
              <span className="num-token">{filteredFeatures.length}</span>{' '}
              {filteredFeatures.length === 1 ? 'Feature' : 'Features'}
            </span>
          </div>

          {/* Features Cards List */}
          <div id="backend-features-list" className="space-y-2.5">
            {filteredFeatures.map((item) => (
              <article
                key={item.title}
                className="rounded-2xl surface-light p-4 shadow-soft transition hover:border-pitch"
              >
                <div className="flex items-start gap-3">
                  <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl surface-dark text-sand">
                    <Icon name={item.icon} className="h-[18px] w-[18px]" />
                  </div>
                  <div className="min-w-0 flex-1">
                    <div className="flex flex-wrap items-center justify-between gap-1.5">
                      <h4 className="text-[14.5px] min-[375px]:text-[15.5px] font-bold text-pitch">
                        {item.title}
                      </h4>
                      <span className="rounded-md bg-sand border border-pitch/15 px-2 py-0.5 text-[11px] font-semibold text-pitch/80">
                        {item.category}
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
      ) : (
        /* VIEW B: Complete 7-Category Summary Table from the Document */
        <div id="backend-matrix-container" className="space-y-3">
          <div className="rounded-3xl surface-light overflow-hidden shadow-soft">
            <div className="surface-dark px-5 py-4 text-sand">
              <p className="title-token text-[10px] font-semibold text-sand/70">
                System Architecture
              </p>
              <h3 className="mt-0.5 text-base min-[375px]:text-lg font-bold text-sand">
                Salon Management Modules Overview
              </h3>
            </div>
            <div id="backend-matrix-rows" className="divide-y divide-pitch/15">
              {BACKEND_MATRIX.map((row) => (
                <button
                  key={row.category}
                  type="button"
                  onClick={() => onJumpToCategory(row.category)}
                  className="flex w-full items-center justify-between gap-3 px-4 min-[375px]:px-5 py-4 text-left transition hover:bg-sand/70 active:bg-sand"
                >
                  <div className="flex items-start gap-3">
                    <span className="mt-0.5 flex h-9 w-9 shrink-0 items-center justify-center rounded-xl surface-dark text-sand">
                      <Icon name={row.icon} className="h-4 w-4" />
                    </span>
                    <div>
                      <p className="title-token text-[13.5px] font-bold text-pitch">
                        {row.category}
                      </p>
                      <p className="mt-1 text-[15px] leading-relaxed text-pitch/80">
                        {row.features}
                      </p>
                    </div>
                  </div>
                  <span className="shrink-0 title-token text-[11px] font-bold text-pitch">
                    View →
                  </span>
                </button>
              ))}
            </div>
          </div>
          <p className="px-2 text-center text-[13.5px] text-pitch/65">
            Tap any module row above to view its full feature descriptions.
          </p>
        </div>
      )}

      {/* Navigation Footer */}
      <div className="flex items-center gap-2.5 pt-2">
        <button
          type="button"
          onClick={() => onNavigate('frontend')}
          className="rounded-btn border border-pitch/25 bg-linen px-4 py-3.5 title-token text-[11px] font-bold text-pitch active:scale-95"
        >
          ← Frontend
        </button>
        <button
          type="button"
          onClick={() => onNavigate('owner')}
          className="flex flex-1 items-center justify-between rounded-btn surface-dark px-5 py-3.5 title-token text-[11px] font-bold text-sand shadow-soft active:scale-[0.98]"
        >
          <span>
            Next: <span className="num-token">3</span>. Owner Dashboard
          </span>
          <span>→</span>
        </button>
      </div>
    </section>
  );
};
