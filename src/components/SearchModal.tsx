import React, { useEffect, useMemo, useRef, useState } from 'react';
import {
  BACKEND_FEATURES,
  FRONTEND_FEATURES,
  OWNER_FEATURES,
  QUICK_SEARCH_CHIPS,
  TOTAL_FEATURE_COUNT,
  type IconKey,
  type TabId,
} from '../data/proposalData';
import { Icon } from './Icons';

interface SearchResultItem {
  title: string;
  desc: string;
  icon: IconKey;
  platform: string;
  tab: TabId;
  category?: string;
}

interface SearchModalProps {
  isOpen: boolean;
  onClose: () => void;
  onSelectResult: (tab: TabId, category?: string) => void;
}

export const SearchModal: React.FC<SearchModalProps> = ({
  isOpen,
  onClose,
  onSelectResult,
}) => {
  const [query, setQuery] = useState('');
  const inputRef = useRef<HTMLInputElement>(null);

  const allItems = useMemo<SearchResultItem[]>(
    () => [
      ...FRONTEND_FEATURES.map((f) => ({
        ...f,
        platform: '01 Frontend',
        tab: 'frontend' as TabId,
      })),
      ...BACKEND_FEATURES.map((f) => ({
        ...f,
        platform: '02 Backend',
        tab: 'backend' as TabId,
      })),
      ...OWNER_FEATURES.map((f) => ({
        ...f,
        platform: '03 Owner',
        tab: 'owner' as TabId,
      })),
    ],
    []
  );

  const matches = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return allItems.slice(0, 12);
    return allItems.filter(
      (item) =>
        item.title.toLowerCase().includes(q) ||
        item.desc.toLowerCase().includes(q) ||
        (item.category && item.category.toLowerCase().includes(q)) ||
        item.platform.toLowerCase().includes(q)
    );
  }, [allItems, query]);

  useEffect(() => {
    if (!isOpen) return;
    setQuery('');
    const focusTimer = window.setTimeout(() => {
      inputRef.current?.focus();
    }, 120);

    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => {
      window.clearTimeout(focusTimer);
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  return (
    <div
      id="search-modal"
      role="dialog"
      aria-modal="true"
      aria-label="Search all features"
      className="fixed inset-0 z-50 flex items-end sm:items-center justify-center bg-pitch/75 backdrop-blur-sm p-0 sm:p-4"
      onClick={(e) => {
        if (e.target === e.currentTarget) onClose();
      }}
    >
      <div className="w-full max-w-[440px] rounded-t-3xl sm:rounded-3xl bg-sand p-5 text-pitch shadow-lifted max-h-[85vh] flex flex-col border border-pitch/15">
        <div className="flex items-center justify-between pb-3 border-b border-pitch/15">
          <div>
            <p className="title-token text-[10px] font-semibold text-pitch/60">
              Instant Lookup
            </p>
            <h3 className="text-base font-bold text-pitch">
              Search All <span className="num-token">{TOTAL_FEATURE_COUNT}</span>{' '}
              Features
            </h3>
          </div>
          <button
            type="button"
            onClick={onClose}
            className="flex h-9 w-9 items-center justify-center rounded-full border border-pitch/20 bg-linen text-pitch"
            aria-label="Close search"
          >
            ✕
          </button>
        </div>

        {/* Search Input */}
        <div className="relative mt-3.5">
          <input
            ref={inputRef}
            id="search-input"
            type="text"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search WhatsApp, branches, stock, booking, Arabic..."
            className="w-full rounded-2xl border border-pitch/25 bg-linen py-3 pl-10 pr-4 text-sm text-pitch placeholder:text-pitch/45 focus:border-pitch focus:outline-none"
          />
          <span className="pointer-events-none absolute left-3.5 top-3.5 text-pitch/55">
            <Icon name="search" className="h-4 w-4" strokeWidth={2} />
          </span>
        </div>

        {/* Quick Suggestion Chips */}
        <div className="mt-2.5 flex flex-wrap gap-1.5">
          {QUICK_SEARCH_CHIPS.map((term) => (
            <button
              key={term}
              type="button"
              onClick={() => setQuery(term)}
              className="rounded-btn border border-pitch/20 bg-linen px-2.5 py-1 text-[11px] font-semibold text-pitch hover:bg-pitch hover:text-sand transition"
            >
              {term}
            </button>
          ))}
        </div>

        {/* Results Container */}
        <div
          id="search-results"
          className="mt-3.5 flex-1 overflow-y-auto space-y-2 pr-1"
        >
          {matches.length === 0 ? (
            <div className="rounded-2xl surface-light p-6 text-center">
              <p className="title-token text-xs font-bold text-pitch">
                No matching features found
              </p>
              <p className="mt-1 text-xs text-pitch/65">
                Try searching &ldquo;booking&rdquo;, &ldquo;WhatsApp&rdquo;,
                &ldquo;branch&rdquo;, &ldquo;stock&rdquo;, or
                &ldquo;reports&rdquo;.
              </p>
            </div>
          ) : (
            matches.map((item) => (
              <button
                key={`${item.tab}-${item.title}`}
                type="button"
                onClick={() => onSelectResult(item.tab, item.category)}
                className="w-full rounded-2xl surface-light p-3.5 text-left transition hover:border-pitch active:scale-[0.99]"
              >
                <div className="flex items-center justify-between gap-2">
                  <span className="inline-flex items-center gap-2 title-token text-xs font-bold text-pitch">
                    <Icon name={item.icon} className="h-3.5 w-3.5 text-pitch" />
                    <span>{item.title}</span>
                  </span>
                  <span className="num-token shrink-0 rounded-full surface-dark px-2 py-0.5 text-[10px] font-semibold text-sand">
                    {item.platform}
                  </span>
                </div>
                <p className="mt-1.5 text-[15px] leading-relaxed text-pitch/80">
                  {item.desc}
                </p>
              </button>
            ))
          )}
        </div>
      </div>
    </div>
  );
};
