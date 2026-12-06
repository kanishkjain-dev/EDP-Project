import {
  AlertTriangleIcon,
  ArrowRightIcon,
  CheckCircleIcon,
} from '../components/Icons';

export function MismatchAlertView({
  cases,
  pendingReviewCount,
  onMarkVerified,
}) {
  const mismatchCases = cases.filter((c) => Boolean(c.mismatch));

  return (
    <div className="space-y-4">
      {/* Single Slim Banner */}
      <div className="rounded-xl bg-[#E6F3F6] border border-[#0E7490]/20 px-5 py-3 flex items-center justify-between gap-4">
        <span className="text-[14px] font-medium text-[#162642]">
          Official court records prevail. CourtSync flags sample diary vs.
          cause-list discrepancies; the advocate confirms.
        </span>

        <span
          className={`shrink-0 inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-[12px] font-bold tabular-nums ${
            pendingReviewCount > 0
              ? 'bg-[#FEF3C7] text-[#B45309]'
              : 'bg-[#DCFCE7] text-[#15803D]'
          }`}
        >
          {pendingReviewCount > 0 ? (
            <>
              <AlertTriangleIcon className="w-3.5 h-3.5" />
              {pendingReviewCount} Pending Review
            </>
          ) : (
            <>
              <CheckCircleIcon className="w-3.5 h-3.5" />
              All {mismatchCases.length} Verified
            </>
          )}
        </span>
      </div>

      {/* 3 Hero Comparison Cards */}
      <div className="space-y-4">
        {mismatchCases.map((item) => {
          const isVerified = item.status === 'Verified';
          const isNotFound = item.mismatch.type === 'not_found';

          const leftAccentClass = isVerified
            ? 'border-l-[#15803D]'
            : isNotFound
              ? 'border-l-[#B91C1C]'
              : 'border-l-[#B45309]';

          const chipClass = isVerified
            ? 'bg-[#DCFCE7] text-[#15803D]'
            : isNotFound
              ? 'bg-[#FEE2E2] text-[#B91C1C]'
              : 'bg-[#FEF3C7] text-[#B45309]';

          return (
            <section
              key={item.id}
              className={`rounded-xl bg-white border border-[#E2E8F0] border-l-4 ${leftAccentClass} shadow-[0_1px_3px_rgba(22,38,66,0.08)] overflow-hidden transition-colors`}
            >
              {/* Card Header */}
              <div className="px-5 py-3 border-b border-[#E2E8F0] flex items-center justify-between gap-4">
                <div className="min-w-0">
                  <div className="flex items-center gap-2.5 flex-wrap">
                    <h2 className="font-heading font-bold text-[17px] text-[#162642]">
                      {item.title}
                    </h2>
                    <span
                      className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-[12px] font-bold ${chipClass}`}
                    >
                      {isVerified ? 'Verified' : item.mismatch.tag}
                    </span>
                  </div>
                  <div className="text-[13px] text-[#64748B] mt-0.5 tabular-nums">
                    {item.caseNo} · {item.forum} · {item.lawyer}
                  </div>
                </div>

                {isVerified ? (
                  <span className="shrink-0 inline-flex items-center gap-1.5 px-4 py-1.5 rounded-full bg-[#DCFCE7] text-[#15803D] text-[14px] font-bold">
                    <CheckCircleIcon className="w-4 h-4" />
                    Verified
                  </span>
                ) : (
                  <button
                    type="button"
                    onClick={() => onMarkVerified(item.id)}
                    className="shrink-0 inline-flex items-center gap-1.5 px-4 py-2 rounded-lg bg-[#0E7490] hover:bg-[#0B5F75] text-white text-[14px] font-semibold transition-colors cursor-pointer"
                  >
                    <CheckCircleIcon className="w-4 h-4" />
                    Mark Verified
                  </button>
                )}
              </div>

              {/* Side-by-Side Comparison Panels with Arrow */}
              <div className="px-5 py-3.5 grid grid-cols-[1fr_auto_1fr] items-center gap-4">
                {/* Left Panel: Chamber Diary */}
                <div
                  className={`rounded-xl px-4 py-3 transition-colors ${
                    isVerified ? 'bg-[#DCFCE7]/55' : 'bg-[#FEF3C7]'
                  }`}
                >
                  <div className="text-[12px] font-semibold uppercase tracking-wider text-[#64748B]">
                    {item.mismatch.diaryDiffLabel}
                  </div>
                  <div
                    className={`mt-1 font-heading font-bold text-[24px] leading-tight tabular-nums ${
                      isVerified ? 'text-[#15803D]' : 'text-[#B45309]'
                    }`}
                  >
                    {item.mismatch.diaryDiffValue}
                  </div>
                  {item.mismatch.diarySecondary && (
                    <div className="mt-1 text-[13px] text-[#64748B] tabular-nums">
                      {item.mismatch.diarySecondary}
                    </div>
                  )}
                </div>

                {/* Center Arrow */}
                <div
                  className={`w-9 h-9 rounded-full flex items-center justify-center shrink-0 transition-colors ${
                    isVerified
                      ? 'bg-[#DCFCE7] text-[#15803D]'
                      : 'bg-[#F8FAFC] border border-[#E2E8F0] text-[#64748B]'
                  }`}
                >
                  <ArrowRightIcon className="w-4 h-4" />
                </div>

                {/* Right Panel: Published Cause List */}
                <div
                  className={`rounded-xl px-4 py-3 transition-colors ${
                    isVerified ? 'bg-[#DCFCE7]/55' : 'bg-[#FEF3C7]'
                  }`}
                >
                  <div className="text-[12px] font-semibold uppercase tracking-wider text-[#64748B]">
                    {item.mismatch.publishedDiffLabel}
                  </div>
                  <div
                    className={`mt-1 font-heading font-bold text-[24px] leading-tight tabular-nums ${
                      isVerified ? 'text-[#15803D]' : 'text-[#B45309]'
                    }`}
                  >
                    {item.mismatch.publishedDiffValue}
                  </div>
                  {item.mismatch.publishedSecondary && (
                    <div className="mt-1 text-[13px] text-[#64748B] tabular-nums">
                      {item.mismatch.publishedSecondary}
                    </div>
                  )}
                </div>
              </div>

              {item.mismatch.resolutionNote && (
                <div className="px-5 py-2.5 bg-[#F8FAFC] border-t border-[#E2E8F0] text-[12px] text-[#475569]">
                  <span className="font-semibold text-[#162642]">
                    Recommended action:{' '}
                  </span>
                  {item.mismatch.resolutionNote}
                </div>
              )}
            </section>
          );
        })}
      </div>
    </div>
  );
}
