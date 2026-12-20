import React, { useCallback, useEffect, useRef, useState } from 'react';
import { BackendPanel, type BackendViewMode } from './components/BackendPanel';
import { BottomNav } from './components/BottomNav';
import { ContactModal } from './components/ContactModal';
import { FrontendPanel } from './components/FrontendPanel';
import { Header } from './components/Header';
import { OverviewPanel } from './components/OverviewPanel';
import { OwnerPanel } from './components/OwnerPanel';
import { SearchModal } from './components/SearchModal';
import { Toast } from './components/Toast';
import { VisionPanel } from './components/VisionPanel';
import {
  PROPOSAL_SUMMARY_TEXT,
  TAB_ORDER,
  type TabId,
} from './data/proposalData';

function getInitialTab(): TabId {
  const hash = window.location.hash.replace('#', '') as TabId;
  return TAB_ORDER.includes(hash) ? hash : 'overview';
}

export const App: React.FC = () => {
  const [currentTab, setCurrentTab] = useState<TabId>(getInitialTab);
  const [backendViewMode, setBackendViewMode] =
    useState<BackendViewMode>('features');
  const [backendCategory, setBackendCategory] = useState<string>('All');
  const [isSearchOpen, setIsSearchOpen] = useState(false);
  const [isContactOpen, setIsContactOpen] = useState(false);
  const [toast, setToast] = useState<{ message: string; visible: boolean }>({
    message: '',
    visible: false,
  });

  const toastTimerRef = useRef<number | null>(null);
  const touchStartRef = useRef<{ x: number; y: number; ignored: boolean }>({
    x: 0,
    y: 0,
    ignored: false,
  });

  const showToast = useCallback((message: string) => {
    setToast({ message, visible: true });
    if (toastTimerRef.current !== null) {
      window.clearTimeout(toastTimerRef.current);
    }
    toastTimerRef.current = window.setTimeout(() => {
      setToast((prev) => ({ ...prev, visible: false }));
    }, 2800);
  }, []);

  useEffect(() => {
    return () => {
      if (toastTimerRef.current !== null) {
        window.clearTimeout(toastTimerRef.current);
      }
    };
  }, []);

  const switchTab = useCallback((tabId: TabId) => {
    if (!TAB_ORDER.includes(tabId)) return;
    setCurrentTab(tabId);
    if (window.location.hash !== `#${tabId}`) {
      window.history.replaceState(null, '', `#${tabId}`);
    }
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }, []);

  // Keep in sync with browser back/forward hash changes
  useEffect(() => {
    const handleHashChange = () => {
      const hash = window.location.hash.replace('#', '') as TabId;
      if (TAB_ORDER.includes(hash)) {
        setCurrentTab(hash);
      }
    };
    window.addEventListener('hashchange', handleHashChange);
    return () => window.removeEventListener('hashchange', handleHashChange);
  }, []);

  // Mobile Touch Swipe Gesture Support between main tabs
  useEffect(() => {
    const handleTouchStart = (e: TouchEvent) => {
      if (!e.touches || e.touches.length !== 1) return;
      const target = e.target as HTMLElement | null;
      if (
        target?.closest('#backend-category-pills') ||
        target?.closest('#search-modal') ||
        target?.closest('#contact-modal')
      ) {
        touchStartRef.current = { x: 0, y: 0, ignored: true };
        return;
      }
      touchStartRef.current = {
        x: e.touches[0].clientX,
        y: e.touches[0].clientY,
        ignored: false,
      };
    };

    const handleTouchEnd = (e: TouchEvent) => {
      if (
        touchStartRef.current.ignored ||
        !e.changedTouches ||
        e.changedTouches.length !== 1
      ) {
        return;
      }
      const dx = e.changedTouches[0].clientX - touchStartRef.current.x;
      const dy = e.changedTouches[0].clientY - touchStartRef.current.y;

      if (Math.abs(dx) > 70 && Math.abs(dy) < 55) {
        const idx = TAB_ORDER.indexOf(currentTab);
        if (dx < 0 && idx < TAB_ORDER.length - 1) {
          switchTab(TAB_ORDER[idx + 1]);
        } else if (dx > 0 && idx > 0) {
          switchTab(TAB_ORDER[idx - 1]);
        }
      }
    };

    document.addEventListener('touchstart', handleTouchStart, {
      passive: true,
    });
    document.addEventListener('touchend', handleTouchEnd, { passive: true });
    return () => {
      document.removeEventListener('touchstart', handleTouchStart);
      document.removeEventListener('touchend', handleTouchEnd);
    };
  }, [currentTab, switchTab]);

  const handleJumpToBackendCategory = useCallback(
    (category: string) => {
      setBackendViewMode('features');
      setBackendCategory(category);
      showToast(`Filtered to ${category}`);
    },
    [showToast]
  );

  const handleSelectSearchResult = useCallback(
    (tab: TabId, category?: string) => {
      setIsSearchOpen(false);
      switchTab(tab);
      if (tab === 'backend' && category) {
        setBackendViewMode('features');
        setBackendCategory(category);
      }
    },
    [switchTab]
  );

  const handleRequestDemo = useCallback(() => {
    setIsContactOpen(false);
    showToast('Thank you! We will arrange your personalised live demo.');
  }, [showToast]);

  const handleCopySummary = useCallback(async () => {
    try {
      if (navigator.clipboard && window.isSecureContext) {
        await navigator.clipboard.writeText(PROPOSAL_SUMMARY_TEXT);
      } else {
        const textarea = document.createElement('textarea');
        textarea.value = PROPOSAL_SUMMARY_TEXT;
        textarea.setAttribute('readonly', '');
        textarea.style.position = 'fixed';
        textarea.style.opacity = '0';
        document.body.appendChild(textarea);
        textarea.select();
        document.execCommand('copy');
        document.body.removeChild(textarea);
      }
      setIsContactOpen(false);
      showToast('Proposal summary copied to clipboard ✓');
    } catch {
      showToast('Unable to copy automatically. Please try again.');
    }
  }, [showToast]);

  return (
    <>
      {/* APP SHELL: 100% Responsive (320px–440px) & Centered Mobile Mockup */}
      <div
        id="app-shell"
        className="app-shell relative mx-auto overflow-x-hidden"
      >
        {/* Subtle Mobile Mockup Top Dynamic Island Pill (shown on >= 480px) */}
        <div
          className="mockup-notch hidden justify-center pt-2.5 pb-1 bg-sand"
          aria-hidden="true"
        >
          <div className="h-1.5 w-20 rounded-full bg-pitch/85" />
        </div>

        {/* Sticky Header */}
        <Header
          currentTab={currentTab}
          onSelectTab={switchTab}
          onOpenSearch={() => setIsSearchOpen(true)}
        />

        {/* Main Content Container */}
        <main id="main-content" className="px-3.5 min-[375px]:px-4 pt-5 pb-safe">
          {currentTab === 'overview' && (
            <OverviewPanel onNavigate={switchTab} />
          )}
          {currentTab === 'frontend' && (
            <FrontendPanel onNavigate={switchTab} />
          )}
          {currentTab === 'backend' && (
            <BackendPanel
              viewMode={backendViewMode}
              selectedCategory={backendCategory}
              onChangeViewMode={setBackendViewMode}
              onSelectCategory={setBackendCategory}
              onJumpToCategory={handleJumpToBackendCategory}
              onNavigate={switchTab}
            />
          )}
          {currentTab === 'owner' && <OwnerPanel onNavigate={switchTab} />}
          {currentTab === 'vision' && (
            <VisionPanel
              onNavigate={switchTab}
              onOpenContact={() => setIsContactOpen(true)}
              onCopySummary={handleCopySummary}
            />
          )}
        </main>

        {/* Fixed Bottom Navigation Bar */}
        <BottomNav currentTab={currentTab} onSelectTab={switchTab} />
      </div>

      {/* Modal 1: Quick Feature Search Across All 43 Capabilities */}
      <SearchModal
        isOpen={isSearchOpen}
        onClose={() => setIsSearchOpen(false)}
        onSelectResult={handleSelectSearchResult}
      />

      {/* Modal 2: Connect / Next Steps Bottom Sheet */}
      <ContactModal
        isOpen={isContactOpen}
        onClose={() => setIsContactOpen(false)}
        onRequestDemo={handleRequestDemo}
        onCopySummary={handleCopySummary}
      />

      {/* Toast Feedback Notification */}
      <Toast message={toast.message} visible={toast.visible} />
    </>
  );
};

export default App;
