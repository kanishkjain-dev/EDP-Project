import {
  AlertTriangleIcon,
  BriefcaseIcon,
  CalendarIcon,
  LandmarkIcon,
  SearchIcon,
} from '../components/Icons';
import { StatusBadge } from '../components/StatusBadge';

export function DashboardView({
  cases,
  metrics,
  meta,
  searchQuery,
  onSearchChange,
  forumFilter,
  onForumFilterChange,
  onOpenMismatch,
}) {
  const normalizedQuery = searchQuery.trim().toLowerCase();

  const filteredCases = cases.filter((item) => {
    const matchesForum = forumFilter === 'ALL' || item.forum === forumFilter;
    if (!matchesForum) return false;
    if (!normalizedQuery) return true;
    return (
      item.caseNo.toLowerCase().includes(normalizedQuery) ||
      item.title.toLowerCase().includes(normalizedQuery) ||
      item.lawyer.toLowerCase().includes(normalizedQuery) ||
      item.forum.toLowerCase().includes(normalizedQuery)
    );
  });

  const isFiltered = forumFilter !== 'ALL' || normalizedQuery.length > 0;
  const hasPending = metrics.pendingReviewCount > 0;

  return (
    <div className="space-y-4">
      {/* 4 KPI Cards */}
      <div className="grid grid-cols-4 gap-4">
        {/* Active Cases */}
        <div className="bg-white rounded-xl border border-[#E2E8F0] shadow-[0_1px_3px_rgba(22,38,66,0.08)] px-5 py-4 flex items-center justify-between">
          <div>
            <div className="font-heading font-bold text-[36px] leading-none text-[#0E7490] tabular-nums">
              {metrics.activeCasesTotal}
            </div>
            <div className="mt-2 text-[13px] font-medium text-[#64748B]">
              Active Cases
            </div>
          </div>
          <div className="w-11 h-11 rounded-xl bg-[#E6F3F6] text-[#0E7490] flex items-center justify-center shrink-0">
            <BriefcaseIcon className="w-5 h-5" />
          </div>
        </div>

        {/* Hearings Tomorrow (Solid Teal Card) */}
        <div className="bg-[#0E7490] rounded-xl border border-[#0E7490] shadow-[0_1px_3px_rgba(22,38,66,0.08)] px-5 py-4 flex items-center justify-between text-white">
          <div>
            <div className="font-heading font-bold text-[36px] leading-none tabular-nums">
              {metrics.hearingsTomorrowCount}
            </div>
            <div className="mt-2 text-[13px] font-medium text-white/90">
              Hearings Tomorrow
            </div>
          </div>
          <div className="w-11 h-11 rounded-xl bg-white/20 text-white flex items-center justify-center shrink-0">
            <CalendarIcon className="w-5 h-5" />
          </div>
        </div>

        {/* Courts Covered */}
        <div className="bg-white rounded-xl border border-[#E2E8F0] shadow-[0_1px_3px_rgba(22,38,66,0.08)] px-5 py-4 flex items-center justify-between">
          <div>
            <div className="font-heading font-bold text-[36px] leading-none text-[#162642] whitespace-nowrap">
              {metrics.forumsCoveredCount}{' '}
              <span className="text-[22px] font-semibold">Forums</span>
            </div>
            <div className="mt-2 text-[13px] font-medium text-[#64748B]">
              Courts Covered
            </div>
          </div>
          <div className="w-11 h-11 rounded-xl bg-[#E6F3F6] text-[#0E7490] flex items-center justify-center shrink-0">
            <LandmarkIcon className="w-5 h-5" />
          </div>
        </div>

        {/* Pending Review (Amber Tint Card) */}
        <button
          type="button"
          onClick={onOpenMismatch}
          className={`text-left rounded-xl border shadow-[0_1px_3px_rgba(22,38,66,0.08)] px-5 py-4 flex items-center justify-between transition-colors cursor-pointer ${
            hasPending
              ? 'bg-[#FEF3C7] border-[#FDE68A] hover:bg-[#FDE68A]/70'
              : 'bg-[#DCFCE7] border-[#BBF7D0] hover:bg-[#BBF7D0]/70'
          }`}
        >
          <div>
            <div
              className={`font-heading font-bold text-[36px] leading-none tabular-nums ${
                hasPending ? 'text-[#B45309]' : 'text-[#15803D]'
              }`}
            >
              {metrics.pendingReviewCount}
            </div>
            <div
              className={`mt-2 text-[13px] font-medium ${
                hasPending ? 'text-[#B45309]/85' : 'text-[#15803D]/85'
              }`}
            >
              Pending Review
            </div>
          </div>
          <div
            className={`w-11 h-11 rounded-xl flex items-center justify-center shrink-0 ${
              hasPending
                ? 'bg-[#E6F3F6] text-[#0E7490]'
                : 'bg-[#E6F3F6] text-[#0E7490]'
            }`}
          >
            <AlertTriangleIcon className="w-5 h-5" />
          </div>
        </button>
      </div>

      {/* Search & Filter Bar */}
      <div className="bg-white rounded-xl border border-[#E2E8F0] shadow-[0_1px_3px_rgba(22,38,66,0.08)] px-4 py-2.5 flex items-center justify-between gap-4">
        <div className="flex items-center gap-3 flex-1">
          <div className="relative flex-1 max-w-sm">
            <SearchIcon className="w-4 h-4 text-[#64748B] absolute left-3 top-1/2 -translate-y-1/2 pointer-events-none" />
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => onSearchChange(e.target.value)}
              placeholder="Search case no., party title, or lawyer..."
              aria-label="Search cases"
              className="w-full pl-9 pr-3 py-1.5 text-[14px] text-[#162642] placeholder-[#64748B] bg-[#F8FAFC] border border-[#E2E8F0] rounded-lg focus:outline-none focus:border-[#0E7490] focus:bg-white transition-colors"
            />
          </div>

          <select
            value={forumFilter}
            onChange={(e) => onForumFilterChange(e.target.value)}
            aria-label="Filter by forum"
            className="px-3 py-1.5 text-[14px] text-[#162642] bg-[#F8FAFC] border border-[#E2E8F0] rounded-lg focus:outline-none focus:border-[#0E7490] focus:bg-white transition-colors cursor-pointer"
          >
            <option value="ALL">All Forums</option>
            {metrics.forumFilterOptions.map((forum) => (
              <option key={forum} value={forum}>
                {forum}
              </option>
            ))}
          </select>

          {isFiltered && (
            <button
              type="button"
              onClick={() => {
                onSearchChange('');
                onForumFilterChange('ALL');
              }}
              className="text-[12px] font-semibold text-[#0E7490] hover:underline cursor-pointer"
            >
              Clear filters
            </button>
          )}
        </div>

        <div className="text-[13px] text-[#64748B] whitespace-nowrap">
          Showing {filteredCases.length} of {metrics.activeCasesTotal} active cases
        </div>
      </div>

      {/* Cases Table */}
      <div className="bg-white rounded-xl border border-[#E2E8F0] shadow-[0_1px_3px_rgba(22,38,66,0.08)] overflow-hidden">
        <table className="w-full text-left border-collapse">
          <thead>
            <tr className="bg-[#162642] text-white text-[12px] font-semibold uppercase tracking-wider h-[40px]">
              <th className="px-4">Case No.</th>
              <th className="px-4">Case Title</th>
              <th className="px-4">Forum</th>
              <th className="px-4">Next Hearing Date</th>
              <th className="px-4">Assigned Lawyer</th>
              <th className="px-4 text-right">Status</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-[#E2E8F0] text-[14px]">
            {filteredCases.length === 0 ? (
              <tr>
                <td
                  colSpan={6}
                  className="py-8 px-4 text-center text-[#64748B] text-[14px]"
                >
                  No tracked matters match your search or forum filter.
                </td>
              </tr>
            ) : (
              filteredCases.map((item) => {
                const isTomorrow = item.nextHearing === meta.tomorrowDate;
                return (
                  <tr
                    key={item.id}
                    className={`h-[44px] transition-colors ${
                      isTomorrow
                        ? 'bg-[#E6F3F6]/70 hover:bg-[#E6F3F6]'
                        : 'bg-white hover:bg-[#F8FAFC]'
                    }`}
                  >
                    <td className="px-4 font-semibold text-[#162642] whitespace-nowrap tabular-nums">
                      {item.caseNo}
                    </td>
                    <td className="px-4 font-medium text-[#162642]">
                      {item.title}
                    </td>
                    <td className="px-4 text-[#475569] whitespace-nowrap">
                      {item.forum}
                    </td>
                    <td
                      className={`px-4 whitespace-nowrap tabular-nums ${
                        isTomorrow
                          ? 'font-bold text-[#0E7490]'
                          : 'text-[#475569]'
                      }`}
                    >
                      <div>{item.nextHearing}</div>
                      {item.matchOutcome === 'Date mismatch' &&
                        item.status === 'Mismatch' &&
                        item.publishedListing?.date && (
                          <div className="text-[11px] font-semibold text-[#B45309]">
                            List: {item.publishedListing.date}
                          </div>
                        )}
                    </td>
                    <td className="px-4 text-[#475569] whitespace-nowrap">
                      {item.lawyer}
                    </td>
                    <td className="px-4 text-right">
                      <StatusBadge status={item.status} />
                    </td>
                  </tr>
                );
              })
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
}
