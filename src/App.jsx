import { useEffect, useRef, useState } from 'react';
import { Sidebar } from './components/Sidebar';
import {
  CAUSE_LISTS,
  DEMO_META,
  INITIAL_CASES,
  SAMPLE_CAUSE_LIST,
  deriveMetrics,
  getInitialMatchedCases,
  runCauseListComparison,
} from './data/demoData';
import { CauseListMatchingView } from './views/CauseListMatchingView';
import { DashboardView } from './views/DashboardView';
import { MismatchAlertView } from './views/MismatchAlertView';
import { WhatsAppBriefView } from './views/WhatsAppBriefView';

const INITIAL_LANG_STATE = {
  'upd-1': 'en',
  'upd-2': 'en',
};

export default function App() {
  const [activeView, setActiveView] = useState('dashboard');
  const [cases, setCases] = useState(() => getInitialMatchedCases());
  const [searchQuery, setSearchQuery] = useState('');
  const [forumFilter, setForumFilter] = useState('ALL');
  const [outcomeFilter, setOutcomeFilter] = useState('ALL');
  const [isMatching, setIsMatching] = useState(false);
  const [matchRevealed, setMatchRevealed] = useState(true);
  const [matchRunCount, setMatchRunCount] = useState(0);
  const [langByCard, setLangByCard] = useState(INITIAL_LANG_STATE);
  const matchTimerRef = useRef(null);

  useEffect(() => {
    return () => {
      if (matchTimerRef.current) {
        clearTimeout(matchTimerRef.current);
      }
    };
  }, []);

  const metrics = deriveMetrics(cases);
  const pdfCount = CAUSE_LISTS.filter((l) => l.sourceType === 'pdf').length;
  const portalCount = CAUSE_LISTS.filter((l) => l.sourceType === 'portal').length;

  const viewHeaders = {
    dashboard: {
      title: 'Chamber Dashboard',
      subtitle: 'Active chamber docket and tomorrow’s scheduled appearances',
    },
    matching: {
      title: 'Cause List Matching',
      subtitle: `${pdfCount} PDFs parsed · ${portalCount} portal check · ${SAMPLE_CAUSE_LIST.length} sample cause-list entries`,
    },
    mismatch: {
      title: 'Mismatch Alert',
      subtitle: 'Diary discrepancies flagged against tomorrow’s sample lists',
    },
    brief: {
      title: 'WhatsApp Brief',
      subtitle: 'Evening chamber run-sheet and plain-language client drafts',
    },
  };

  const headerInfo = viewHeaders[activeView];

  function handleMarkVerified(caseId) {
    setCases((prev) =>
      prev.map((c) => (c.id === caseId ? { ...c, status: 'Verified' } : c))
    );
  }

  function handleRunSampleMatch() {
    if (matchTimerRef.current) {
      clearTimeout(matchTimerRef.current);
    }
    setIsMatching(true);
    setMatchRevealed(false);
    matchTimerRef.current = setTimeout(() => {
      setCases(
        runCauseListComparison(
          INITIAL_CASES,
          SAMPLE_CAUSE_LIST,
          DEMO_META.tomorrowDate
        )
      );
      setOutcomeFilter('ALL');
      setMatchRunCount((n) => n + 1);
      setIsMatching(false);
      setMatchRevealed(true);
      matchTimerRef.current = null;
    }, 700);
  }

  function handleToggleLang(cardId, lang) {
    setLangByCard((prev) => ({ ...prev, [cardId]: lang }));
  }

  function handleResetDemo() {
    if (matchTimerRef.current) {
      clearTimeout(matchTimerRef.current);
      matchTimerRef.current = null;
    }
    setCases(getInitialMatchedCases());
    setSearchQuery('');
    setForumFilter('ALL');
    setOutcomeFilter('ALL');
    setIsMatching(false);
    setMatchRevealed(true);
    setMatchRunCount(0);
    setLangByCard({ ...INITIAL_LANG_STATE });
  }

  return (
    <div className="h-screen w-full flex bg-[#F8FAFC] text-[#162642] overflow-hidden">
      <Sidebar
        activeView={activeView}
        onNavigate={setActiveView}
        pendingReviewCount={metrics.pendingReviewCount}
        meta={DEMO_META}
        onResetDemo={handleResetDemo}
      />

      <main className="flex-1 min-w-0 px-8 py-6 flex flex-col overflow-y-auto">
        {/* View Header */}
        <header className="flex items-start justify-between gap-4 mb-5 shrink-0">
          <div>
            <h1 className="font-heading font-bold text-[28px] leading-tight text-[#162642]">
              {headerInfo.title}
            </h1>
            <p className="text-[14px] text-[#64748B] mt-1">
              {headerInfo.subtitle}
            </p>
          </div>

          <div className="flex items-center gap-2.5 pt-1 shrink-0">
            <span className="px-3 py-1.5 rounded-full bg-white border border-[#E2E8F0] shadow-[0_1px_3px_rgba(22,38,66,0.08)] text-[12px] font-semibold text-[#162642]">
              Hearings for Fri, 4 Dec 2026
            </span>
            <span className="px-2.5 py-1.5 rounded-full bg-[#E6F3F6] text-[12px] font-semibold text-[#0E7490]">
              Sample data
            </span>
          </div>
        </header>

        {/* View Body */}
        <div className="flex-1 min-h-0">
          {activeView === 'dashboard' && (
            <DashboardView
              cases={cases}
              metrics={metrics}
              meta={DEMO_META}
              searchQuery={searchQuery}
              onSearchChange={setSearchQuery}
              forumFilter={forumFilter}
              onForumFilterChange={setForumFilter}
              onOpenMismatch={() => setActiveView('mismatch')}
            />
          )}

          {activeView === 'matching' && (
            <CauseListMatchingView
              cases={cases}
              causeList={SAMPLE_CAUSE_LIST}
              metrics={metrics}
              meta={DEMO_META}
              isMatching={isMatching}
              matchRevealed={matchRevealed}
              matchRunCount={matchRunCount}
              outcomeFilter={outcomeFilter}
              onOutcomeFilterChange={setOutcomeFilter}
              onRunSampleMatch={handleRunSampleMatch}
              onMarkVerified={handleMarkVerified}
              onOpenMismatch={() => setActiveView('mismatch')}
              onResetDemo={handleResetDemo}
            />
          )}

          {activeView === 'mismatch' && (
            <MismatchAlertView
              cases={cases}
              pendingReviewCount={metrics.pendingReviewCount}
              onMarkVerified={handleMarkVerified}
            />
          )}

          {activeView === 'brief' && (
            <WhatsAppBriefView
              cases={cases}
              metrics={metrics}
              meta={DEMO_META}
              langByCard={langByCard}
              onToggleLang={handleToggleLang}
            />
          )}
        </div>
      </main>
    </div>
  );
}
