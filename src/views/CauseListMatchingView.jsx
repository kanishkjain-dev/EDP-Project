import {
  AlertTriangleIcon,
  CheckCircleIcon,
  FileTextIcon,
  GlobeIcon,
  RefreshIcon,
  RotateCcwIcon,
} from '../components/Icons';
import { CAUSE_LISTS } from '../data/demoData';

const OUTCOME_FILTERS = [
  { id: 'ALL', label: 'All' },
  { id: 'Match', label: 'Match' },
  { id: 'Date mismatch', label: 'Date mismatch' },
  { id: 'Not found', label: 'Not found' },
];

export function CauseListMatchingView({
  causeList,
  metrics,
  meta,
  isMatching,
  matchRevealed,
  matchRunCount,
  outcomeFilter,
  onOutcomeFilterChange,
  onRunSampleMatch,
  onMarkVerified,
  onOpenMismatch,
  onResetDemo,
}) {
  const checkedCases = metrics.checkedCases;

  const filteredCases = checkedCases.filter((item) => {
    if (outcomeFilter === 'ALL') return true;
    return item.matchOutcome === outcomeFilter;
  });

  const orderedCases = filteredCases.slice().sort((a, b) => {
    const rank = (item) => {
      if (item.status === 'Mismatch' && item.matchOutcome === 'Date mismatch')
        return 0;
      if (item.status === 'Mismatch' && item.matchOutcome === 'Not found')
        return 1;
      if (item.status === 'Mismatch') return 2;
      if (item.status === 'Verified') return 3;
      return 4;
    };
    const rA = rank(a);
    const rB = rank(b);
    if (rA !== rB) return rA - rB;
    return a.caseNo.localeCompare(b.caseNo);
  });

  const filterCounts = {
    ALL: metrics.checkedCount,
    Match: metrics.matchCount,
    'Date mismatch': metrics.dateMismatchCount,
    'Not found': metrics.notFoundCount,
  };

  return (
    <div className="space-y-5">
      {/* Top Split: Forum Sources + Sample Court Cause List */}
      <div className="grid grid-cols-12 gap-5 items-start">
        {/* Left: Published Cause List Sources */}
        <div className="col-span-5 bg-white rounded-xl border border-[#E2E8F0] shadow-[0_1px_3px_rgba(22,38,66,0.08)] p-5">
          <div className="flex items-center justify-between mb-3.5">
            <h2 className="font-heading font-bold text-[16px] text-[#162642]">
              Published Sources ({meta.tomorrowDate})
            </h2>
            <span className="text-[12px] font-medium text-[#64748B]">
              {CAUSE_LISTS.length} forums
            </span>
          </div>

          <div className="divide-y divide-[#E2E8F0] border border-[#E2E8F0] rounded-xl overflow-hidden">
            {CAUSE_LISTS.map((list) => {
              const forumCases = checkedCases.filter((c) =>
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
                  className="px-3.5 py-2.5 bg-white flex items-center justify-between gap-3 hover:bg-[#F8FAFC] transition-colors"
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
                      <div className="text-[13px] font-semibold text-[#162642] leading-snug truncate">
                        {list.title}
                      </div>
                      <div className="mt-0.5 flex items-center gap-2">
                        <span
                          className={`inline-flex items-center px-2 py-0.5 rounded-full text-[11px] font-bold ${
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

        {/* Right: Sample Court Cause List Dataset */}
        <div className="col-span-7 bg-white rounded-xl border border-[#E2E8F0] shadow-[0_1px_3px_rgba(22,38,66,0.08)] p-5">
          <div className="flex items-center justify-between gap-3 mb-3.5 flex-wrap">
            <div>
              <div className="flex items-center gap-2">
                <h2 className="font-heading font-bold text-[16px] text-[#162642]">
                  Sample Court Cause List
                </h2>
                <span className="px-2 py-0.5 rounded-full bg-[#E6F3F6] text-[#0E7490] text-[11px] font-bold">
                  Sample court list · Demo data
                </span>
              </div>
              <p className="text-[12px] text-[#64748B] mt-0.5">
                Mock court entries ({causeList.length} records) compared locally
                against the chamber diary
              </p>
            </div>

            <div className="flex items-center gap-2 shrink-0">
              <button
                type="button"
                onClick={onResetDemo}
                className="inline-flex items-center gap-1.5 px-3 py-2 rounded-lg border border-[#E2E8F0] bg-white hover:bg-[#F8FAFC] text-[#475569] text-[13px] font-semibold transition-colors cursor-pointer"
                title="Reset sample demo state"
              >
                <RotateCcwIcon className="w-3.5 h-3.5" />
                Reset
              </button>
              <button
                type="button"
                onClick={onRunSampleMatch}
                disabled={isMatching}
                className="inline-flex items-center gap-2 px-4 py-2 rounded-lg bg-[#0E7490] hover:bg-[#0B5F75] disabled:opacity-70 text-white text-[13px] font-semibold transition-colors cursor-pointer"
              >
                <RefreshIcon
                  className={`w-4 h-4 ${isMatching ? 'animate-spin' : ''}`}
                />
                {isMatching ? 'Matching...' : 'Run Sample Match'}
              </button>
            </div>
          </div>

          <div className="border border-[#E2E8F0] rounded-xl overflow-hidden">
            <table className="w-full text-left border-collapse">
              <thead>
                <tr className="bg-[#F8FAFC] border-b border-[#E2E8F0] text-[11px] font-semibold uppercase tracking-wider text-[#64748B] h-[34px]">
                  <th className="px-3.5">Case Identifier</th>
                  <th className="px-3.5">Court / Source</th>
                  <th className="px-3.5 text-right">Listed Date</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-[#E2E8F0] text-[13px]">
                {causeList.map((entry) => {
                  const isDifferentDate = entry.listedDate !== meta.tomorrowDate;
                  return (
                    <tr
                      key={entry.id}
                      className="hover:bg-[#F8FAFC] transition-colors"
                    >
                      <td className="px-3.5 py-2">
                        <div className="font-semibold text-[#162642] tabular-nums">
                          {entry.caseNo}
                        </div>
                        <div className="text-[12px] text-[#64748B] truncate max-w-[220px]">
                          {entry.title}
                        </div>
                      </td>
                      <td className="px-3.5 py-2">
                        <div className="text-[#162642] font-medium">
                          {entry.courtName}
                        </div>
                        <div className="text-[11px] text-[#64748B] truncate max-w-[210px]">
                          {entry.sourceName}
                        </div>
                      </td>
                      <td className="px-3.5 py-2 text-right whitespace-nowrap tabular-nums">
                        <span
                          className={`font-bold ${
                            isDifferentDate ? 'text-[#B45309]' : 'text-[#162642]'
                          }`}
                        >
                          {entry.listedDate}
                        </span>
                        <div className="text-[11px] text-[#64748B]">
                          {entry.courtHall}
                          {entry.itemNo ? ` · Item ${entry.itemNo}` : ''}
                        </div>
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
        </div>
      </div>

      {/* Bottom Full-Width: Diary vs. Cause List Matching Results Table */}
      <div className="bg-white rounded-xl border border-[#E2E8F0] shadow-[0_1px_3px_rgba(22,38,66,0.08)] overflow-hidden">
        <div className="px-5 py-4 border-b border-[#E2E8F0] flex items-center justify-between gap-4 flex-wrap">
          <div>
            <div className="flex items-center gap-2.5 flex-wrap">
              <h2 className="font-heading font-bold text-[16px] text-[#162642]">
                Diary vs. Cause List Matching Results
              </h2>
              <span className="px-2.5 py-0.5 rounded-full bg-[#E6F3F6] text-[#0E7490] text-[11px] font-bold">
                Demo data
              </span>
              {matchRunCount > 0 && (
                <span className="text-[12px] font-medium text-[#15803D]">
                  · Match run #{matchRunCount} complete
                </span>
              )}
            </div>
            <p className="text-[12px] text-[#64748B] mt-0.5">
              Comparing {metrics.checkedCount} diary matters against{' '}
              {causeList.length} sample cause-list records ({metrics.awaitingCount}{' '}
              future diary matters on 11–18 Dec awaiting lists)
            </p>
          </div>

          {/* Outcome Filter Pills */}
          <div
            className="flex items-center gap-1.5 flex-wrap"
            role="group"
            aria-label="Filter matching results by outcome"
          >
            {OUTCOME_FILTERS.map((filter) => {
              const active = outcomeFilter === filter.id;
              const count = filterCounts[filter.id];
              return (
                <button
                  key={filter.id}
                  type="button"
                  onClick={() => onOutcomeFilterChange(filter.id)}
                  className={`px-3 py-1.5 rounded-full text-[12px] font-semibold transition-colors cursor-pointer tabular-nums ${
                    active
                      ? 'bg-[#162642] text-white'
                      : 'bg-[#F8FAFC] border border-[#E2E8F0] text-[#475569] hover:bg-[#E6F3F6] hover:text-[#0E7490]'
                  }`}
                >
                  {filter.label} ({count})
                </button>
              );
            })}
          </div>
        </div>

        {isMatching || !matchRevealed ? (
          <div className="py-16 px-6 text-center bg-[#F8FAFC]">
            <div className="inline-flex items-center justify-center w-10 h-10 rounded-full bg-[#E6F3F6] text-[#0E7490] mb-3">
              <RefreshIcon className="w-5 h-5 animate-spin" />
            </div>
            <div className="text-[14px] font-semibold text-[#162642]">
              Comparing chamber case diary against sample cause list...
            </div>
            <div className="text-[12px] text-[#64748B] mt-1">
              Checking {metrics.checkedCount} diary entries against{' '}
              {causeList.length} sample court records
            </div>
          </div>
        ) : (
          <table className="w-full text-left border-collapse">
            <thead>
              <tr className="bg-[#162642] text-white text-[12px] font-semibold uppercase tracking-wider h-[40px]">
                <th className="px-4">Case &amp; Forum</th>
                <th className="px-4">Diary Date</th>
                <th className="px-4">Cause List Date</th>
                <th className="px-4">Source / Listing</th>
                <th className="px-4">Outcome</th>
                <th className="px-4 text-right">Review Status</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-[#E2E8F0] text-[14px]">
              {orderedCases.map((item) => {
                const isVerified = item.status === 'Verified';
                const isFlagged = item.status === 'Mismatch';
                const isDateMismatch = item.matchOutcome === 'Date mismatch';
                const isNotFound = item.matchOutcome === 'Not found';
                const isHallShift = item.mismatch?.type === 'court_hall';

                const rowBorderClass = isVerified
                  ? 'border-l-4 border-l-[#15803D] bg-[#DCFCE7]/20'
                  : isNotFound
                    ? 'border-l-4 border-l-[#B91C1C] bg-[#FEE2E2]/25'
                    : isDateMismatch || isHallShift
                      ? 'border-l-4 border-l-[#B45309] bg-[#FEF3C7]/30'
                      : 'border-l-4 border-l-[#15803D] bg-white hover:bg-[#F8FAFC]';

                return (
                  <tr key={item.id} className={`transition-colors ${rowBorderClass}`}>
                    <td className="px-4 py-3">
                      <div className="flex items-center gap-2 flex-wrap">
                        <span className="font-semibold text-[#162642] tabular-nums">
                          {item.caseNo}
                        </span>
                        <span className="text-[#162642] font-medium">
                          {item.title}
                        </span>
                      </div>
                      <div className="text-[12px] text-[#64748B] mt-0.5">
                        {item.forum} · {item.lawyer}
                      </div>
                    </td>

                    <td className="px-4 py-3 whitespace-nowrap tabular-nums">
                      <span
                        className={`font-semibold ${
                          isDateMismatch && isFlagged
                            ? 'text-[#B45309]'
                            : 'text-[#162642]'
                        }`}
                      >
                        {item.nextHearing}
                      </span>
                      <div className="text-[12px] text-[#64748B]">
                        {item.courtHall}
                      </div>
                    </td>

                    <td className="px-4 py-3 whitespace-nowrap tabular-nums">
                      {isNotFound ? (
                        <span className="font-bold text-[#B91C1C]">
                          Not listed
                        </span>
                      ) : (
                        <span
                          className={`font-bold ${
                            isDateMismatch && isFlagged
                              ? 'text-[#B45309]'
                              : 'text-[#15803D]'
                          }`}
                        >
                          {item.publishedListing?.date}
                        </span>
                      )}
                      <div className="text-[12px] text-[#64748B]">
                        {isNotFound
                          ? 'Absent from sample list'
                          : isDateMismatch
                            ? item.mismatch?.subType === 'preponed'
                              ? 'Earlier than diary'
                              : 'Adjourned in list'
                            : 'Dates agree'}
                      </div>
                    </td>

                    <td className="px-4 py-3">
                      <div className="text-[13px] font-medium text-[#162642]">
                        {item.publishedListing?.sourceFile || item.forum}
                      </div>
                      <div className="text-[12px] text-[#64748B]">
                        {isNotFound
                          ? 'Check supplementary board'
                          : isHallShift
                            ? `${item.courtHall} → ${item.publishedListing?.courtHall} (Item ${item.publishedListing?.itemNo})`
                            : item.publishedListing?.itemNo
                              ? `${item.publishedListing?.courtHall} · Item ${item.publishedListing?.itemNo}`
                              : item.publishedListing?.courtHall}
                      </div>
                    </td>

                    <td className="px-4 py-3 whitespace-nowrap">
                      {item.matchOutcome === 'Match' && !isHallShift && (
                        <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-[#DCFCE7] text-[#15803D] text-[12px] font-bold">
                          <CheckCircleIcon className="w-3.5 h-3.5" />
                          Match
                        </span>
                      )}

                      {item.matchOutcome === 'Match' && isHallShift && (
                        <div className="inline-flex flex-col items-start gap-1">
                          <span className="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full bg-[#DCFCE7] text-[#15803D] text-[12px] font-bold">
                            <CheckCircleIcon className="w-3.5 h-3.5" />
                            Match
                          </span>
                          <span className="text-[11px] font-semibold text-[#B45309]">
                            Hall shifted 7 → 11
                          </span>
                        </div>
                      )}

                      {isDateMismatch && (
                        <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-[#FEF3C7] text-[#B45309] text-[12px] font-bold">
                          <AlertTriangleIcon className="w-3.5 h-3.5" />
                          Date mismatch
                        </span>
                      )}

                      {isNotFound && (
                        <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-[#FEE2E2] text-[#B91C1C] text-[12px] font-bold">
                          <AlertTriangleIcon className="w-3.5 h-3.5" />
                          Not found
                        </span>
                      )}
                    </td>

                    <td className="px-4 py-3 text-right whitespace-nowrap">
                      {isFlagged ? (
                        <div className="inline-flex items-center gap-2">
                          <button
                            type="button"
                            onClick={() => onMarkVerified(item.id)}
                            className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-[#0E7490] hover:bg-[#0B5F75] text-white text-[12px] font-semibold transition-colors cursor-pointer"
                          >
                            <CheckCircleIcon className="w-3.5 h-3.5" />
                            Mark Verified
                          </button>
                          <button
                            type="button"
                            onClick={onOpenMismatch}
                            className="text-[12px] font-semibold text-[#0E7490] hover:underline cursor-pointer"
                          >
                            Inspect
                          </button>
                        </div>
                      ) : isVerified ? (
                        <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-[#DCFCE7] text-[#15803D] text-[12px] font-bold">
                          <CheckCircleIcon className="w-3.5 h-3.5" />
                          Reviewed / Verified
                        </span>
                      ) : (
                        <span className="text-[12px] font-medium text-[#64748B]">
                          Confirmed
                        </span>
                      )}
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        )}
      </div>
    </div>
  );
}
