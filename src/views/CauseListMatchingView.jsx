import {
  AlertTriangleIcon,
  CheckCircleIcon,
  FileTextIcon,
  GlobeIcon,
  RefreshIcon,
} from '../components/Icons';
import { CAUSE_LISTS } from '../data/demoData';

export function CauseListMatchingView({
  metrics,
  meta,
  isMatching,
  matchRevealed,
  onRunSampleMatch,
  onOpenMismatch,
}) {
  const tomorrowCases = metrics.tomorrowCases;

  const foundMatters = tomorrowCases
    .filter((c) => c.publishedListing?.found !== false)
    .slice()
    .sort((a, b) => {
      const hallA = (
        a.publishedListing?.courtHall ||
        a.courtHall ||
        ''
      ).toLowerCase();
      const hallB = (
        b.publishedListing?.courtHall ||
        b.courtHall ||
        ''
      ).toLowerCase();
      if (hallA !== hallB) return hallA.localeCompare(hallB);
      const itemA = a.publishedListing?.itemNo ?? a.itemNo ?? 9999;
      const itemB = b.publishedListing?.itemNo ?? b.itemNo ?? 9999;
      return itemA - itemB;
    });

  const notFoundMatters = tomorrowCases.filter(
    (c) => c.publishedListing?.found === false
  );

  return (
    <div className="space-y-4">
      {/* Split View */}
      <div className="grid grid-cols-12 gap-6 items-start">
        {/* Left: Published Cause Lists (5 slim rows) */}
        <div className="col-span-5 bg-white rounded-xl border border-[#E2E8F0] shadow-[0_1px_3px_rgba(22,38,66,0.08)] p-5">
          <div className="flex items-center justify-between mb-4">
            <h2 className="font-heading font-bold text-[16px] text-[#162642]">
              Tomorrow&apos;s Published Cause Lists
            </h2>
            <span className="text-[12px] font-medium text-[#64748B]">
              {CAUSE_LISTS.length} forums
            </span>
          </div>

          <div className="divide-y divide-[#E2E8F0] border border-[#E2E8F0] rounded-xl overflow-hidden">
            {CAUSE_LISTS.map((list) => {
              const forumCases = tomorrowCases.filter((c) =>
                list.forumMatch.includes(c.forum)
              );
              const matchedCount = forumCases.filter(
                (c) => c.publishedListing?.found !== false
              ).length;
              const notFoundCount = forumCases.filter(
                (c) => c.publishedListing?.found === false
              ).length;
              const isPdf = list.sourceType === 'pdf';

              const rightLabel =
                notFoundCount > 0
                  ? `${matchedCount} matched · ${notFoundCount} not found`
                  : `${forumCases.length} ${
                      forumCases.length === 1 ? 'matter' : 'matters'
                    }`;

              return (
                <div
                  key={list.id}
                  className="px-4 py-3.5 bg-white flex items-center justify-between gap-3 hover:bg-[#F8FAFC] transition-colors"
                >
                  <div className="flex items-center gap-3 min-w-0">
                    <div
                      className={`w-8 h-8 rounded-lg flex items-center justify-center shrink-0 ${
                        isPdf
                          ? 'bg-[#E6F3F6] text-[#0E7490]'
                          : 'bg-[#FEF3C7] text-[#B45309]'
                      }`}
                    >
                      {isPdf ? (
                        <FileTextIcon className="w-4 h-4" />
                      ) : (
                        <GlobeIcon className="w-4 h-4" />
                      )}
                    </div>

                    <div className="min-w-0">
                      <div className="text-[14px] font-semibold text-[#162642] leading-snug">
                        {list.title}
                      </div>
                      <div className="mt-1">
                        <span
                          className={`inline-flex items-center px-2 py-0.5 rounded-full text-[12px] font-bold ${
                            isPdf
                              ? 'bg-[#DCFCE7] text-[#15803D]'
                              : 'bg-[#FEF3C7] text-[#B45309]'
                          }`}
                        >
                          {list.status}
                        </span>
                      </div>
                    </div>
                  </div>

                  <span className="shrink-0 text-[12px] font-medium text-[#64748B] tabular-nums text-right">
                    {rightLabel}
                  </span>
                </div>
              );
            })}
          </div>
        </div>

        {/* Right: Matched Chamber Matters */}
        <div className="col-span-7 bg-white rounded-xl border border-[#E2E8F0] shadow-[0_1px_3px_rgba(22,38,66,0.08)] p-5">
          <div className="flex items-center justify-between gap-4 mb-4">
            <div>
              <h2 className="font-heading font-bold text-[16px] text-[#162642]">
                Matched Chamber Matters
              </h2>
              <p className="text-[12px] text-[#64748B] mt-0.5">
                Sorted by Court Hall, then Item No. ({meta.tomorrowDate})
              </p>
            </div>

            <div className="flex items-center gap-3 shrink-0">
              <span className="text-[12px] text-[#64748B]">
                {meta.syncTimestamp}
              </span>
              <button
                type="button"
                onClick={onRunSampleMatch}
                disabled={isMatching}
                className="inline-flex items-center gap-2 px-4 py-2 rounded-lg bg-[#0E7490] hover:bg-[#0B5F75] disabled:opacity-70 text-white text-[14px] font-semibold transition-colors cursor-pointer"
              >
                <RefreshIcon
                  className={`w-4 h-4 ${isMatching ? 'animate-spin' : ''}`}
                />
                {isMatching ? 'Matching...' : 'Run Sample Match'}
              </button>
            </div>
          </div>

          {isMatching || !matchRevealed ? (
            <div className="rounded-xl border border-dashed border-[#CBD5E1] bg-[#F8FAFC] py-20 px-6 text-center">
              <div className="inline-flex items-center justify-center w-10 h-10 rounded-full bg-[#E6F3F6] text-[#0E7490] mb-3">
                <RefreshIcon className="w-5 h-5 animate-spin" />
              </div>
              <div className="text-[14px] font-semibold text-[#162642]">
                Running sample cause list match...
              </div>
              <div className="text-[12px] text-[#64748B] mt-1">
                Checking {metrics.hearingsTomorrowCount} chamber diary matters
                against published lists
              </div>
            </div>
          ) : (
            <div className="space-y-4">
              {/* Found / Portal Checked Matters */}
              <div className="divide-y divide-[#E2E8F0] rounded-xl border border-[#E2E8F0] overflow-hidden">
                {foundMatters.map((item) => {
                  const displayHall =
                    item.publishedListing?.courtHall || item.courtHall;
                  const displayItem =
                    item.publishedListing?.itemNo ?? item.itemNo;
                  const isFlagged = item.status === 'Mismatch';
                  const isVerified = item.status === 'Verified';

                  return (
                    <div
                      key={item.id}
                      className={`px-4 py-3 flex items-center justify-between gap-3 border-l-4 ${
                        isFlagged
                          ? 'border-l-[#B45309] bg-[#FEF3C7]/25'
                          : 'border-l-[#15803D] bg-white'
                      }`}
                    >
                      <div className="flex items-center gap-3 min-w-0">
                        <div className="w-40 shrink-0">
                          <div className="text-[13px] font-bold text-[#162642] leading-snug">
                            {displayHall}
                          </div>
                          <div className="text-[12px] text-[#64748B] tabular-nums">
                            {displayItem
                              ? `Item No. ${displayItem}`
                              : 'No item no.'}
                          </div>
                        </div>

                        <div className="min-w-0">
                          <div className="flex items-center gap-2 flex-wrap">
                            <span className="text-[14px] font-semibold text-[#162642]">
                              {item.title}
                            </span>
                            <span className="text-[12px] text-[#64748B] tabular-nums shrink-0">
                              {item.caseNo}
                            </span>
                          </div>
                          <div className="text-[12px] text-[#64748B] mt-0.5 leading-snug">
                            {item.forum} · {item.lawyer}
                            {item.mismatch && (
                              <span
                                className={`ml-2 font-semibold ${
                                  isFlagged
                                    ? 'text-[#B45309]'
                                    : 'text-[#15803D]'
                                }`}
                              >
                                ·{' '}
                                {item.mismatch.type === 'court_hall'
                                  ? `Diary: ${item.courtHall} → Published: ${displayHall}`
                                  : 'Portal: Adjourned to 19 Dec 2026'}
                              </span>
                            )}
                          </div>
                        </div>
                      </div>

                      {isFlagged ? (
                        <button
                          type="button"
                          onClick={onOpenMismatch}
                          className="shrink-0 inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-[#FEF3C7] text-[#B45309] hover:bg-[#FDE68A] text-[12px] font-bold transition-colors cursor-pointer"
                        >
                          <AlertTriangleIcon className="w-3.5 h-3.5" />
                          Check
                        </button>
                      ) : (
                        <span className="shrink-0 inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-[#DCFCE7] text-[#15803D] text-[12px] font-bold">
                          <CheckCircleIcon className="w-3.5 h-3.5" />
                          {isVerified ? 'Verified' : 'Matched'}
                        </span>
                      )}
                    </div>
                  );
                })}
              </div>

              {/* Not found in published list group */}
              <div>
                <div className="text-[12px] font-semibold uppercase tracking-wider text-[#64748B] mb-2">
                  Not found in published list ({notFoundMatters.length})
                </div>
                <div className="rounded-xl border border-[#E2E8F0] divide-y divide-[#E2E8F0] overflow-hidden">
                  {notFoundMatters.map((item) => {
                    const isFlagged = item.status === 'Mismatch';
                    return (
                      <div
                        key={item.id}
                        className={`px-4 py-3 flex items-center justify-between gap-3 border-l-4 ${
                          isFlagged
                            ? 'border-l-[#B45309] bg-[#FEF3C7]/30'
                            : 'border-l-[#15803D] bg-[#DCFCE7]/30'
                        }`}
                      >
                        <div className="flex items-center gap-3 min-w-0">
                          <div className="w-40 shrink-0">
                            <div className="text-[13px] font-bold text-[#64748B]">
                              Not Listed
                            </div>
                            <div className="text-[12px] text-[#64748B] tabular-nums">
                              Diary: {item.courtHall}
                            </div>
                          </div>

                          <div className="min-w-0">
                            <div className="flex items-center gap-2 flex-wrap">
                              <span className="text-[14px] font-semibold text-[#162642]">
                                {item.title}
                              </span>
                              <span className="text-[12px] text-[#64748B] tabular-nums shrink-0">
                                {item.caseNo}
                              </span>
                            </div>
                            <div className="text-[12px] text-[#64748B] mt-0.5">
                              {item.forum} · {item.lawyer}
                            </div>
                          </div>
                        </div>

                        {isFlagged ? (
                          <button
                            type="button"
                            onClick={onOpenMismatch}
                            className="shrink-0 inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-[#FEF3C7] text-[#B45309] hover:bg-[#FDE68A] text-[12px] font-bold transition-colors cursor-pointer"
                          >
                            <AlertTriangleIcon className="w-3.5 h-3.5" />
                            Check
                          </button>
                        ) : (
                          <span className="shrink-0 inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-[#DCFCE7] text-[#15803D] text-[12px] font-bold">
                            <CheckCircleIcon className="w-3.5 h-3.5" />
                            Verified
                          </span>
                        )}
                      </div>
                    );
                  })}
                </div>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
