import { useState } from 'react';
import {
  AlertTriangleIcon,
  CheckCircleIcon,
  CheckIcon,
  CopyIcon,
} from '../components/Icons';
import { CLIENT_UPDATES } from '../data/demoData';

export function WhatsAppBriefView({
  cases,
  metrics,
  meta,
  langByCard,
  onToggleLang,
}) {
  const [copiedId, setCopiedId] = useState(null);

  const boardCases = cases.filter(
    (c) =>
      c.publishedListing?.found === true &&
      c.publishedListing?.date === meta.tomorrowDate &&
      (c.matchOutcome === 'Match' || c.status === 'Verified')
  );

  const hallGroupsMap = new Map();
  boardCases
    .slice()
    .sort((a, b) => {
      const hA = a.publishedListing?.courtHall || a.courtHall;
      const hB = b.publishedListing?.courtHall || b.courtHall;
      if (hA !== hB) return hA.localeCompare(hB);
      const iA = a.publishedListing?.itemNo ?? a.itemNo ?? 9999;
      const iB = b.publishedListing?.itemNo ?? b.itemNo ?? 9999;
      return iA - iB;
    })
    .forEach((c) => {
      const hall = c.publishedListing?.courtHall || c.courtHall;
      if (!hallGroupsMap.has(hall)) {
        hallGroupsMap.set(hall, {
          hall,
          forum: c.forum,
          items: [],
        });
      }
      hallGroupsMap.get(hall).items.push(c);
    });

  const hallGroups = Array.from(hallGroupsMap.values());

  const reviewCases = cases.filter((c) => Boolean(c.mismatch));
  const pendingReviewCases = reviewCases.filter((c) => c.status === 'Mismatch');

  async function handleCopy(cardId, text) {
    try {
      if (navigator.clipboard && navigator.clipboard.writeText) {
        await navigator.clipboard.writeText(text);
      } else {
        const textarea = document.createElement('textarea');
        textarea.value = text;
        textarea.setAttribute('readonly', '');
        textarea.style.position = 'fixed';
        textarea.style.opacity = '0';
        document.body.appendChild(textarea);
        textarea.select();
        document.execCommand('copy');
        document.body.removeChild(textarea);
      }
      setCopiedId(cardId);
      setTimeout(() => {
        setCopiedId((prev) => (prev === cardId ? null : prev));
      }, 2000);
    } catch {
      setCopiedId(cardId);
      setTimeout(() => {
        setCopiedId((prev) => (prev === cardId ? null : prev));
      }, 2000);
    }
  }

  return (
    <div className="grid grid-cols-12 gap-6 items-start">
      {/* Left: 8:30 PM Chamber Run-Sheet */}
      <div className="col-span-6 bg-white rounded-xl border border-[#E2E8F0] shadow-[0_1px_3px_rgba(22,38,66,0.08)] overflow-hidden">
        <div className="px-5 py-3.5 bg-[#162642] text-white flex items-center justify-between gap-3">
          <div>
            <div className="flex items-center gap-2">
              <h2 className="font-heading font-bold text-[16px]">
                8:30 PM Chamber Run-Sheet
              </h2>
              <span className="px-2 py-0.5 rounded-full bg-white/15 text-white/90 text-[11px] font-semibold">
                Sample brief · Preview only
              </span>
            </div>
            <p className="text-[12px] text-white/75 mt-0.5">
              {meta.tomorrowLabel} · Grouped by Court Hall · Reflects matching
            </p>
          </div>
          <span className="px-3 py-1 rounded-full bg-[#0E7490] text-white text-[12px] font-bold tabular-nums shrink-0">
            {boardCases.length} Boarded
          </span>
        </div>

        <div className="p-4 space-y-3">
          {/* Live Matching Summary Strip */}
          <div className="rounded-xl border border-[#E2E8F0] bg-[#F8FAFC] px-3.5 py-2.5 flex items-center justify-between gap-2 flex-wrap">
            <div className="flex items-center gap-2 text-[12px] font-semibold tabular-nums flex-wrap">
              <span className="text-[#15803D]">
                {metrics.matchCount} Match
              </span>
              <span className="text-[#CBD5E1]">·</span>
              <span className="text-[#B45309]">
                {metrics.dateMismatchCount} Date mismatch
              </span>
              <span className="text-[#CBD5E1]">·</span>
              <span className="text-[#B91C1C]">
                {metrics.notFoundCount} Not found
              </span>
            </div>
            <span
              className={`inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full text-[11px] font-bold tabular-nums ${
                pendingReviewCases.length > 0
                  ? 'bg-[#FEF3C7] text-[#B45309]'
                  : 'bg-[#DCFCE7] text-[#15803D]'
              }`}
            >
              {pendingReviewCases.length > 0 ? (
                <>
                  <AlertTriangleIcon className="w-3 h-3" />
                  {pendingReviewCases.length} Need Review
                </>
              ) : (
                <>
                  <CheckCircleIcon className="w-3 h-3" />
                  All {reviewCases.length} Reviewed
                </>
              )}
            </span>
          </div>

          {hallGroups.map((group) => (
            <div
              key={group.hall}
              className="rounded-xl border border-[#E2E8F0] bg-[#F8FAFC] overflow-hidden"
            >
              <div className="px-3.5 py-2 bg-white border-b border-[#E2E8F0] flex items-center justify-between">
                <span className="font-semibold text-[14px] text-[#162642]">
                  {group.hall}
                </span>
                <span className="text-[12px] font-medium text-[#64748B]">
                  {group.forum}
                </span>
              </div>
              <div className="divide-y divide-[#E2E8F0]">
                {group.items.map((item) => {
                  const itemNo = item.publishedListing?.itemNo ?? item.itemNo;
                  const hallChanged = item.mismatch?.type === 'court_hall';
                  const dateVerified =
                    item.mismatch?.type === 'date_mismatch' &&
                    item.status === 'Verified';
                  return (
                    <div
                      key={item.id}
                      className="px-3.5 py-2.5 flex items-center justify-between gap-3 text-[14px]"
                    >
                      <div className="flex items-center gap-3 min-w-0">
                        <span className="shrink-0 inline-flex items-center justify-center px-2.5 py-0.5 rounded-full bg-[#E6F3F6] text-[#0E7490] text-[12px] font-bold tabular-nums">
                          Item {itemNo}
                        </span>
                        <div className="min-w-0">
                          <div className="font-semibold text-[#162642] truncate">
                            {item.title}
                          </div>
                          <div className="text-[12px] text-[#64748B] tabular-nums">
                            {item.caseNo}
                            {hallChanged && (
                              <span
                                className={`ml-2 font-bold ${
                                  item.status === 'Verified'
                                    ? 'text-[#15803D]'
                                    : 'text-[#B45309]'
                                }`}
                              >
                                ·{' '}
                                {item.status === 'Verified'
                                  ? 'Hall shift verified'
                                  : `Shifted from ${item.courtHall}`}
                              </span>
                            )}
                            {dateVerified && (
                              <span className="ml-2 font-bold text-[#15803D]">
                                · Date mismatch verified ({meta.tomorrowDate})
                              </span>
                            )}
                          </div>
                        </div>
                      </div>
                      <span className="shrink-0 text-[12px] font-medium text-[#475569]">
                        {item.lawyer}
                      </span>
                    </div>
                  );
                })}
              </div>
            </div>
          ))}

          {/* Cases Needing Review / Matching Discrepancies */}
          {reviewCases.length > 0 && (
            <div
              className={`rounded-xl border px-4 py-3 ${
                pendingReviewCases.length > 0
                  ? 'border-[#FDE68A] bg-[#FEF3C7]/45'
                  : 'border-[#BBF7D0] bg-[#DCFCE7]/35'
              }`}
            >
              <div
                className={`text-[12px] font-bold uppercase tracking-wider mb-2 ${
                  pendingReviewCases.length > 0
                    ? 'text-[#B45309]'
                    : 'text-[#15803D]'
                }`}
              >
                {pendingReviewCases.length > 0
                  ? `Cases Needing Review (${pendingReviewCases.length} pending · ${reviewCases.length} total)`
                  : `Reviewed Matching Exceptions (${reviewCases.length} verified)`}
              </div>
              <div className="space-y-1.5">
                {reviewCases.map((item) => {
                  const detailText =
                    item.mismatch?.type === 'not_found'
                      ? 'Not in sample cause list'
                      : item.mismatch?.type === 'date_mismatch'
                        ? `Diary: ${item.nextHearing} → List: ${item.publishedListing?.date}`
                        : `${item.courtHall} → ${item.publishedListing?.courtHall}`;

                  return (
                    <div
                      key={item.id}
                      className="flex items-center justify-between text-[13px] gap-2"
                    >
                      <span className="text-[#162642] leading-snug">
                        <span className="font-semibold">{item.title}</span>{' '}
                        <span className="text-[#64748B] text-[12px] tabular-nums">
                          ({item.caseNo} · {detailText})
                        </span>
                      </span>
                      <span
                        className={`shrink-0 px-2 py-0.5 rounded-full text-[12px] font-bold ${
                          item.status === 'Verified'
                            ? 'bg-[#DCFCE7] text-[#15803D]'
                            : 'bg-[#FEF3C7] text-[#B45309]'
                        }`}
                      >
                        {item.status === 'Verified' ? 'Verified' : 'Needs Review'}
                      </span>
                    </div>
                  );
                })}
              </div>
            </div>
          )}
        </div>
      </div>

      {/* Right: 2 Plain-Language Client Update Cards */}
      <div className="col-span-6 space-y-4">
        {CLIENT_UPDATES.map((tpl) => {
          const caseItem = cases.find((c) => c.id === tpl.caseId);
          if (!caseItem) return null;

          const lang = langByCard[tpl.id] || 'en';
          const messageText =
            lang === 'hi' ? tpl.hi(caseItem) : tpl.en(caseItem);
          const isCopied = copiedId === tpl.id;

          return (
            <section
              key={tpl.id}
              className="bg-white rounded-xl border border-[#E2E8F0] border-t-[3px] border-t-[#0E7490] shadow-[0_1px_3px_rgba(22,38,66,0.08)] p-5 space-y-3"
            >
              <div className="flex items-start justify-between gap-3">
                <div>
                  <div className="flex items-center gap-2">
                    <h3 className="font-heading font-bold text-[16px] text-[#162642]">
                      {caseItem.title}
                    </h3>
                    <span className="text-[12px] text-[#64748B] tabular-nums">
                      {caseItem.caseNo}
                    </span>
                  </div>
                  <div className="mt-1.5 inline-flex items-center px-2.5 py-0.5 rounded-full bg-[#E6F3F6] text-[12px] text-[#0E7490] font-semibold">
                    Sample draft — preview only (not sent via WhatsApp)
                  </div>
                </div>

                {/* EN / हिंदी Toggle */}
                <div
                  className="inline-flex rounded-lg border border-[#E2E8F0] bg-[#F8FAFC] p-0.5 shrink-0"
                  role="group"
                  aria-label="Language toggle"
                >
                  <button
                    type="button"
                    onClick={() => onToggleLang(tpl.id, 'en')}
                    className={`px-2.5 py-1 rounded-md text-[12px] font-semibold transition-colors cursor-pointer ${
                      lang === 'en'
                        ? 'bg-[#0E7490] text-white'
                        : 'text-[#64748B] hover:text-[#162642]'
                    }`}
                  >
                    EN
                  </button>
                  <button
                    type="button"
                    onClick={() => onToggleLang(tpl.id, 'hi')}
                    className={`font-hindi px-2.5 py-1 rounded-md text-[12px] font-semibold transition-colors cursor-pointer ${
                      lang === 'hi'
                        ? 'bg-[#0E7490] text-white'
                        : 'text-[#64748B] hover:text-[#162642]'
                    }`}
                  >
                    हिंदी
                  </button>
                </div>
              </div>

              {/* Plain-language message preview */}
              <div
                className={`rounded-xl bg-[#F8FAFC] border border-[#E2E8F0] p-4 text-[14px] leading-relaxed text-[#162642] ${
                  lang === 'hi' ? 'font-hindi' : ''
                }`}
              >
                {messageText}
              </div>

              <div className="flex items-center justify-between pt-1">
                <span className="text-[12px] font-medium text-[#64748B]">
                  {tpl.recipientLabel} · {caseItem.forum}
                </span>

                <button
                  type="button"
                  onClick={() => handleCopy(tpl.id, messageText)}
                  className={`inline-flex items-center gap-1.5 px-4 py-2 rounded-lg text-[14px] font-semibold transition-colors cursor-pointer ${
                    isCopied
                      ? 'bg-[#DCFCE7] text-[#15803D]'
                      : 'bg-[#0E7490] hover:bg-[#0B5F75] text-white'
                  }`}
                >
                  {isCopied ? (
                    <>
                      <CheckIcon className="w-4 h-4" />
                      Copied
                    </>
                  ) : (
                    <>
                      <CopyIcon className="w-4 h-4" />
                      Copy to Clipboard
                    </>
                  )}
                </button>
              </div>
            </section>
          );
        })}
      </div>
    </div>
  );
}
