import React, { useState } from 'react';
import {
  FRONTEND_FEATURES,
  type IconKey,
  type TabId,
} from '../data/proposalData';
import { Icon } from './Icons';

interface FrontendPanelProps {
  onNavigate: (tab: TabId) => void;
}

const HIGHLIGHT_PILLS: Array<{ label: string; icon: IconKey }> = [
  { label: 'Online Bookings', icon: 'calendar' },
  { label: 'Group Bookings', icon: 'users' },
  { label: 'Products Shop', icon: 'shoppingBag' },
  { label: 'Digital Gift Cards', icon: 'gift' },
  { label: 'AI Chat Assistant', icon: 'sparkles' },
  { label: 'Customer Accounts', icon: 'user' },
  { label: 'Location & Calendar', icon: 'mapPin' },
  { label: 'Bilingual (EN/AR)', icon: 'globe' },
];

export const FrontendPanel: React.FC<FrontendPanelProps> = ({ onNavigate }) => {
  const [mockLang, setMockLang] = useState<'en' | 'ar'>('en');
  const isAr = mockLang === 'ar';

  return (
    <section id="panel-frontend" className="panel-active space-y-5">
      {/* Hero Card for Frontend */}
      <div className="rounded-3xl surface-light p-5 shadow-soft">
        <div className="badge-pill rounded-full surface-dark title-token text-[10px] font-bold text-sand">
          <span>Customer-Facing Platform</span>
        </div>

        <h2 className="mt-3 text-xl min-[375px]:text-2xl font-bold leading-snug text-pitch">
          <span className="num-token">1</span>. Frontend – Customer-Facing
          Website / App
        </h2>
        <p className="mt-1 text-[14.5px] font-semibold text-pitch/65">
          Website / Mobile App-like Experience
        </p>

        <p className="mt-3 text-[16.5px] leading-relaxed text-pitch/90">
          Your salon&apos;s digital storefront – designed to attract customers,
          showcase your services and make it easier for them to connect with
          your business.
        </p>

        <p className="mt-3 rounded-2xl surface-sand p-3.5 text-[15.5px] leading-relaxed text-pitch/85">
          Where customers can discover your salon, explore services and
          products, book appointments, make group bookings, purchase digital
          gift cards and interact with an AI-powered chat assistant. Fully
          bilingual in English and Arabic, and much more.
        </p>

        {/* Highlight Strips (Full-width 2-column aligned grid) */}
        <div className="mt-4 grid grid-cols-2 gap-2">
          {HIGHLIGHT_PILLS.map((pill) => (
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

      {/* Interactive Live Preview Mockup: Bilingual Customer Experience */}
      <div className="rounded-3xl surface-dark p-4 shadow-lifted">
        <div className="flex items-center justify-between gap-2 pb-3">
          <div>
            <p className="title-token text-[10px] font-semibold text-sand/65">
              Interactive Preview
            </p>
            <p className="text-[13px] font-semibold text-sand">
              See how your clients experience it
            </p>
          </div>
          {/* Live EN / AR Language Switcher inside Mockup */}
          <div className="inline-flex rounded-btn border border-sand/25 bg-sand/10 p-1">
            <button
              id="mock-lang-en"
              type="button"
              onClick={() => setMockLang('en')}
              className={`rounded-[6px] px-2.5 py-1 text-[11px] transition ${
                !isAr
                  ? 'bg-sand font-bold text-pitch'
                  : 'font-semibold text-sand/80'
              }`}
            >
              EN
            </button>
            <button
              id="mock-lang-ar"
              type="button"
              onClick={() => setMockLang('ar')}
              className={`rounded-[6px] px-2.5 py-1 font-arabic text-[11px] transition ${
                isAr
                  ? 'bg-sand font-bold text-pitch'
                  : 'font-semibold text-sand/80'
              }`}
            >
              عربي
            </button>
          </div>
        </div>

        {/* Mini Salon Storefront Preview Card (Light #EEE6DB inside Dark Frame) */}
        <div
          id="frontend-mock-card"
          dir={isAr ? 'rtl' : 'ltr'}
          className={`rounded-2xl bg-sand p-4 text-pitch transition-all ${
            isAr ? 'font-arabic' : ''
          }`}
        >
          <div className="flex items-center justify-between border-b border-pitch/15 pb-2.5">
            <span className="title-token text-xs font-bold text-pitch">
              {isAr ? 'صالونكِ الفاخر' : 'ASH BEAUTY'}
            </span>
            <span className="rounded-full bg-pitch px-2.5 py-0.5 text-[10px] font-semibold text-sand">
              ★ <span className="num-token">4.9</span>{' '}
              {isAr ? 'تقييم جوجل' : 'Google Reviews'}
            </span>
          </div>
          <div className="mt-3 rounded-xl surface-dark p-3.5 text-sand">
            <p className="title-token text-[10px] text-sand/70">
              {isAr
                ? 'الواجهة الرقمية لصالونكِ'
                : 'Luxury Salon Digital Storefront'}
            </p>
            <p className="mt-1 title-token text-sm font-bold text-sand">
              {isAr
                ? 'خدمات الشعر والسبا والجمال الفاخرة'
                : 'Signature Hair, Spa & Beauty Rituals'}
            </p>
            <div className="mt-3 flex flex-wrap gap-2">
              <span className="rounded-btn bg-sand px-3 py-1.5 text-[11px] font-bold text-pitch">
                {isAr ? 'احجزي موعدكِ الآن' : 'Book Appointment'}
              </span>
              <span className="rounded-btn border border-sand/35 px-3 py-1.5 text-[11px] font-semibold text-sand">
                {isAr ? 'تواصلي عبر واتساب' : 'WhatsApp Us'}
              </span>
            </div>
          </div>
          <div className="mt-3 grid grid-cols-3 gap-2 text-center">
            <div className="rounded-xl bg-linen p-2.5 border border-pitch/10 flex flex-col items-center">
              <Icon name="calendar" className="h-4 w-4 text-pitch" />
              <p className="mt-1.5 text-[11px] font-semibold text-pitch">
                {isAr ? 'حجز فوري' : 'Instant Calendar'}
              </p>
            </div>
            <div className="rounded-xl bg-linen p-2.5 border border-pitch/10 flex flex-col items-center">
              <Icon name="gift" className="h-4 w-4 text-pitch" />
              <p className="mt-1.5 text-[11px] font-semibold text-pitch">
                {isAr ? 'بطاقات هدايا' : 'Gift Cards'}
              </p>
            </div>
            <div className="rounded-xl bg-linen p-2.5 border border-pitch/10 flex flex-col items-center">
              <Icon name="sparkles" className="h-4 w-4 text-pitch" />
              <p className="mt-1.5 text-[11px] font-semibold text-pitch">
                {isAr ? 'مساعد ذكي' : 'AI Assistant'}
              </p>
            </div>
          </div>
        </div>
      </div>

      {/* Complete 11 Frontend Features List */}
      <div className="space-y-3">
        <div className="flex items-center justify-between px-1">
          <h3 className="text-base min-[375px]:text-lg font-bold text-pitch">
            All Frontend Capabilities
          </h3>
          <span className="rounded-full surface-dark px-2.5 py-0.5 text-[11px] font-semibold text-sand">
            <span className="num-token">{FRONTEND_FEATURES.length}</span>{' '}
            Included
          </span>
        </div>
        <div id="frontend-features-list" className="space-y-2.5">
          {FRONTEND_FEATURES.map((item, idx) => (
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
          onClick={() => onNavigate('overview')}
          className="rounded-btn border border-pitch/25 bg-linen px-4 py-3.5 title-token text-[11px] font-bold text-pitch active:scale-95"
        >
          ← Overview
        </button>
        <button
          type="button"
          onClick={() => onNavigate('backend')}
          className="flex flex-1 items-center justify-between rounded-btn surface-dark px-5 py-3.5 title-token text-[11px] font-bold text-sand shadow-soft active:scale-[0.98]"
        >
          <span>
            Next: <span className="num-token">2</span>. Backend System
          </span>
          <span>→</span>
        </button>
      </div>
    </section>
  );
};
