export const DEMO_META = {
  todayLabel: 'Thursday, 3 Dec 2026',
  tomorrowDate: '4 Dec 2026',
  tomorrowLabel: 'Friday, 4 Dec 2026',
  syncTimestamp: 'Sample sync · 20:15 IST (Demo data)',
  chamberName: 'Joshi & Associates · Jaipur',
  otherActiveCasesCount: 58,
};

export const SAMPLE_CAUSE_LIST = [
  {
    id: 'CL-1',
    caseNo: 'S.B. CWP 14822/2026',
    title: 'Sharma vs. State of Rajasthan',
    courtName: 'HC Jaipur Bench',
    sourceName: 'HC_JPR_Daily_04Dec2026.pdf',
    listedDate: '4 Dec 2026',
    courtHall: 'Court Hall 4',
    itemNo: 18,
    benchNote: 'Regular Cause List · Single Bench',
  },
  {
    id: 'CL-2',
    caseNo: 'S.B. CFA 312/2026',
    title: 'Bansal vs. Amber Heritage Estates',
    courtName: 'HC Jaipur Bench',
    sourceName: 'HC_JPR_Daily_04Dec2026.pdf',
    listedDate: '4 Dec 2026',
    courtHall: 'Court Hall 11',
    itemNo: 24,
    benchNote: 'Listed in Court Hall 11 (shifted from Hall 7)',
  },
  {
    id: 'CL-3',
    caseNo: 'CS 842/2025',
    title: 'Pareek vs. Kesarwani Textiles',
    courtName: 'District Metro-I',
    sourceName: 'JPR_Metro_CauseList_04Dec2026.pdf',
    listedDate: '4 Dec 2026',
    courtHall: 'Room 14 (ADJ-III)',
    itemNo: 7,
    benchNote: 'Metro-I Daily Board',
  },
  {
    id: 'CL-4',
    caseNo: 'MACT 194/2026',
    title: 'Saini vs. Marwar Logistics',
    courtName: 'District Metro-I',
    sourceName: 'JPR_Metro_CauseList_04Dec2026.pdf',
    listedDate: '4 Dec 2026',
    courtHall: 'Room 08 (MACT)',
    itemNo: 19,
    benchNote: 'Listed on 4 Dec board (diary had 9 Dec 2026)',
  },
  {
    id: 'CL-5',
    caseNo: 'RAJ-RERA-C-2025-7814',
    title: 'Gupta vs. BuildCo Developers',
    courtName: 'Rajasthan RERA',
    sourceName: 'RAJ_RERA_Board_04Dec2026.pdf',
    listedDate: '4 Dec 2026',
    courtHall: 'Bench Hall 1',
    itemNo: 12,
    benchNote: 'Afternoon Session · 2:30 PM',
  },
  {
    id: 'CL-6',
    caseNo: 'CC/317/2026',
    title: 'Tiwari vs. Horizon Appliances',
    courtName: 'Consumer Commission',
    sourceName: 'e-Jagriti Portal (Sample List)',
    listedDate: '19 Dec 2026',
    courtHall: 'District Forum Bench',
    itemNo: null,
    benchNote: 'Sample portal status: Adjourned to 19 Dec 2026',
  },
];

export const CAUSE_LISTS = [
  {
    id: 'hc-jaipur',
    title: 'HC Jaipur (PDF)',
    forumMatch: ['HC Jaipur Bench'],
    filename: 'HC_JPR_Daily_04Dec2026.pdf',
    status: 'Parsed',
    sourceType: 'pdf',
    totalEntries: 412,
    note: 'Daily Regular & Supplementary Cause List',
  },
  {
    id: 'district-metro',
    title: 'Jaipur District Metro-I/II (PDF)',
    forumMatch: ['District Metro-I', 'Metro-II'],
    filename: 'JPR_Metro_CauseList_04Dec2026.pdf',
    status: 'Parsed',
    sourceType: 'pdf',
    totalEntries: 286,
    note: 'Combined Metro-I & Metro-II Courts',
  },
  {
    id: 'rera',
    title: 'Rajasthan RERA (PDF)',
    forumMatch: ['RERA'],
    filename: 'RAJ_RERA_Board_04Dec2026.pdf',
    status: 'Parsed',
    sourceType: 'pdf',
    totalEntries: 64,
    note: 'Single & Full Bench Cause List',
  },
  {
    id: 'nclt',
    title: 'NCLT Jaipur (PDF)',
    forumMatch: ['NCLT Jaipur'],
    filename: 'NCLT_JPR_CauseList_04Dec2026.pdf',
    status: 'Parsed',
    sourceType: 'pdf',
    totalEntries: 38,
    note: 'Court Hall A Daily Board',
  },
  {
    id: 'consumer',
    title: 'Consumer Commission (e-Jagriti)',
    forumMatch: ['Consumer Commission'],
    filename: null,
    status: 'Manual check',
    sourceType: 'portal',
    totalEntries: null,
    note: 'No PDF · manual portal check',
  },
];

export const INITIAL_CASES = [
  {
    id: 'HC-1',
    caseNo: 'S.B. CWP 14822/2026',
    title: 'Sharma vs. State of Rajasthan',
    forum: 'HC Jaipur Bench',
    forumGroup: 'HC Jaipur',
    nextHearing: '4 Dec 2026',
    lawyer: 'Adv. Raghavendra Joshi',
    status: 'Listed',
    courtHall: 'Court Hall 4',
    itemNo: 18,
    stage: 'For Admission & Interim Stay',
    publishedListing: {
      found: true,
      date: '4 Dec 2026',
      courtHall: 'Court Hall 4',
      itemNo: 18,
      sourceFile: 'HC_JPR_Daily_04Dec2026.pdf',
      benchNote: 'Regular Cause List · Single Bench',
    },
  },
  {
    id: 'HC-2',
    caseNo: 'S.B. CFA 312/2026',
    title: 'Bansal vs. Amber Heritage Estates',
    forum: 'HC Jaipur Bench',
    forumGroup: 'HC Jaipur',
    nextHearing: '4 Dec 2026',
    lawyer: 'Adv. Meenakshi Rathore',
    status: 'Mismatch',
    courtHall: 'Court Hall 7',
    itemNo: 24,
    stage: 'Final Hearing',
    publishedListing: {
      found: true,
      date: '4 Dec 2026',
      courtHall: 'Court Hall 11',
      itemNo: 24,
      sourceFile: 'HC_JPR_Daily_04Dec2026.pdf',
      benchNote: 'Listed in Court Hall 11 (shifted from Hall 7)',
    },
    mismatch: {
      type: 'court_hall',
      tag: 'Court Hall changed 7 → 11',
      headline:
        'Bansal vs. Amber Heritage Estates — Diary says Court Hall 7; HC Jaipur PDF lists Court Hall 11',
      differingField: 'courtHall',
      diaryDiffLabel: 'Chamber Diary · Court Hall',
      diaryDiffValue: 'Court Hall 7',
      diarySecondary: 'Item 24 · 4 Dec 2026',
      publishedDiffLabel: 'HC Jaipur PDF · Court Hall',
      publishedDiffValue: 'Court Hall 11',
      publishedSecondary: 'Item 24 · 4 Dec 2026',
      resolutionNote: 'Item No. 24 remains unchanged on 4 Dec 2026.',
    },
  },
  {
    id: 'DM1-1',
    caseNo: 'CS 842/2025',
    title: 'Pareek vs. Kesarwani Textiles',
    forum: 'District Metro-I',
    forumGroup: 'Jaipur District Metro-I/II',
    nextHearing: '4 Dec 2026',
    lawyer: 'Adv. Devendra Khandelwal',
    status: 'Listed',
    courtHall: 'Room 14 (ADJ-III)',
    itemNo: 7,
    stage: 'Plaintiff Evidence',
    publishedListing: {
      found: true,
      date: '4 Dec 2026',
      courtHall: 'Room 14 (ADJ-III)',
      itemNo: 7,
      sourceFile: 'JPR_Metro_CauseList_04Dec2026.pdf',
      benchNote: 'Metro-I Daily Board',
    },
  },
  {
    id: 'RERA-1',
    caseNo: 'RAJ-RERA-C-2025-7814',
    title: 'Gupta vs. BuildCo Developers',
    forum: 'RERA',
    forumGroup: 'Rajasthan RERA',
    nextHearing: '4 Dec 2026',
    lawyer: 'Adv. Meenakshi Rathore',
    status: 'Listed',
    courtHall: 'Bench Hall 1',
    itemNo: 12,
    stage: 'Final Arguments',
    publishedListing: {
      found: true,
      date: '4 Dec 2026',
      courtHall: 'Bench Hall 1',
      itemNo: 12,
      sourceFile: 'RAJ_RERA_Board_04Dec2026.pdf',
      benchNote: 'Afternoon Session · 2:30 PM',
    },
  },
  {
    id: 'NCLT-1',
    caseNo: 'CP (IB) 48/JPR/2026',
    title: 'Mehta vs. Bank',
    forum: 'NCLT Jaipur',
    forumGroup: 'NCLT Jaipur',
    nextHearing: '4 Dec 2026',
    lawyer: 'Adv. Raghavendra Joshi',
    status: 'Mismatch',
    courtHall: 'NCLT Hall A',
    itemNo: 9,
    stage: 'Section 7 Reply',
    publishedListing: {
      found: false,
      date: 'NOT FOUND',
      courtHall: '—',
      itemNo: null,
      sourceFile: 'NCLT_JPR_CauseList_04Dec2026.pdf',
      benchNote: 'Case number absent from 4 Dec 2026 PDF',
    },
    mismatch: {
      type: 'not_found',
      tag: 'Not in NCLT PDF',
      headline:
        'Mehta vs. Bank — Diary says 4 Dec; NOT found in NCLT Jaipur PDF',
      differingField: 'listing',
      diaryDiffLabel: 'Chamber Diary · Hearing Date',
      diaryDiffValue: '4 Dec 2026',
      diarySecondary: 'NCLT Hall A · Item 9',
      publishedDiffLabel: 'NCLT Jaipur PDF',
      publishedDiffValue: 'NOT FOUND',
      publishedSecondary: 'Absent from 4 Dec board',
      resolutionNote: 'Check NCLT supplementary list or prior order sheet.',
    },
  },
  {
    id: 'CONS-1',
    caseNo: 'CC/317/2026',
    title: 'Tiwari vs. Horizon Appliances',
    forum: 'Consumer Commission',
    forumGroup: 'Consumer Commission',
    nextHearing: '4 Dec 2026',
    lawyer: 'Adv. Priya Pareek',
    status: 'Mismatch',
    courtHall: 'District Forum Bench',
    itemNo: 15,
    stage: 'Written Statement',
    publishedListing: {
      found: true,
      date: '19 Dec 2026',
      courtHall: 'District Forum Bench',
      itemNo: null,
      sourceFile: 'e-Jagriti Portal (Manual Check)',
      benchNote: 'Portal status updated: Adjourned to 19 Dec 2026',
    },
    mismatch: {
      type: 'adjourned',
      tag: 'Portal: Adjourned to 19 Dec',
      headline:
        'Tiwari vs. Horizon Appliances — Diary says 4 Dec; e-Jagriti shows Adjourned to 19 Dec',
      differingField: 'date',
      diaryDiffLabel: 'Chamber Diary · Hearing Date',
      diaryDiffValue: '4 Dec 2026',
      diarySecondary: 'District Forum Bench · Item 15',
      publishedDiffLabel: 'e-Jagriti Portal',
      publishedDiffValue: 'Adjourned · 19 Dec',
      publishedSecondary: 'No hearing tomorrow',
      resolutionNote: 'Update chamber diary to 19 Dec 2026 after verification.',
    },
  },
  {
    id: 'DM1-2',
    caseNo: 'MACT 194/2026',
    title: 'Saini vs. Marwar Logistics',
    forum: 'District Metro-I',
    forumGroup: 'Jaipur District Metro-I/II',
    nextHearing: '9 Dec 2026',
    lawyer: 'Adv. Priya Pareek',
    status: 'Awaiting List',
    courtHall: 'Room 08 (MACT)',
    itemNo: null,
    stage: 'Issues Framing',
    publishedListing: null,
  },
  {
    id: 'HC-3',
    caseNo: 'S.B. CRLMP 4910/2026',
    title: 'Chauhan vs. State of Rajasthan',
    forum: 'HC Jaipur Bench',
    forumGroup: 'HC Jaipur',
    nextHearing: '11 Dec 2026',
    lawyer: 'Adv. Raghavendra Joshi',
    status: 'Awaiting List',
    courtHall: 'Court Hall 9',
    itemNo: null,
    stage: 'Case Diary Production',
    publishedListing: null,
  },
  {
    id: 'DM2-1',
    caseNo: 'CC 1205/2025',
    title: 'Agarwal vs. Surya Grain Traders',
    forum: 'Metro-II',
    forumGroup: 'Jaipur District Metro-I/II',
    nextHearing: '15 Dec 2026',
    lawyer: 'Adv. Devendra Khandelwal',
    status: 'Awaiting List',
    courtHall: 'Room 05 (ACJM-II)',
    itemNo: null,
    stage: 'Cross-Examination',
    publishedListing: null,
  },
  {
    id: 'RERA-2',
    caseNo: 'RAJ-RERA-C-2026-1093',
    title: 'Joshi vs. Navrang Colonisers',
    forum: 'RERA',
    forumGroup: 'Rajasthan RERA',
    nextHearing: '18 Dec 2026',
    lawyer: 'Adv. Priya Pareek',
    status: 'Awaiting List',
    courtHall: 'Bench Hall 2',
    itemNo: null,
    stage: 'Rejoinder Filing',
    publishedListing: null,
  },
];

export const CLIENT_UPDATES = [
  {
    id: 'upd-1',
    caseId: 'HC-1',
    recipientLabel: 'Client: R. K. Sharma',
    en: (c) =>
      `Namaste Sharma ji, your High Court matter (${c.caseNo} – ${c.title}) is listed for tomorrow, ${DEMO_META.tomorrowLabel}, in ${c.courtHall} at Item No. ${c.itemNo}. ${c.lawyer} will appear on your behalf. Please reach the chamber only if called for instructions.`,
    hi: (c) =>
      `नमस्ते शर्मा जी, आपका माननीय उच्च न्यायालय जयपुर का प्रकरण (${c.caseNo} – शर्मा बनाम राजस्थान राज्य) कल शुक्रवार, ${c.nextHearing} को कोर्ट हॉल 4 में आइटम नं. ${c.itemNo} पर सुनवाई हेतु सूचीबद्ध है। आपकी ओर से अधिवक्ता राघवेंद्र जोशी उपस्थित होंगे। आवश्यक होने पर ही चैंबर पर संपर्क करें।`,
  },
  {
    id: 'upd-2',
    caseId: 'RERA-1',
    recipientLabel: 'Client: A. Gupta',
    en: (c) =>
      `Namaste Gupta ji, your Rajasthan RERA matter (${c.caseNo} – ${c.title}) is confirmed on tomorrow's board (${DEMO_META.tomorrowLabel}) in ${c.courtHall} at Item No. ${c.itemNo}. ${c.lawyer} will attend; your personal presence is not required tomorrow.`,
    hi: (c) =>
      `नमस्ते गुप्ता जी, आपका राजस्थान रेरा प्रकरण (${c.caseNo} – गुप्ता बनाम बिल्डकॉ डेवलपर्स) कल शुक्रवार, ${c.nextHearing} की सूची में बेंच हॉल 1, आइटम नं. ${c.itemNo} पर दर्ज है। अधिवक्ता मीनाक्षी राठौड़ पैरवी करेंगी; कल आपकी व्यक्तिगत उपस्थिति आवश्यक नहीं है।`,
  },
];

export function normalizeCaseNo(caseNo) {
  return String(caseNo || '')
    .trim()
    .toUpperCase()
    .replace(/\s+/g, ' ');
}

export function runCauseListComparison(
  diaryCases,
  causeListEntries = SAMPLE_CAUSE_LIST,
  targetDate = DEMO_META.tomorrowDate
) {
  const causeListByCaseNo = new Map(
    causeListEntries.map((entry) => [normalizeCaseNo(entry.caseNo), entry])
  );

  return diaryCases.map((diaryCase) => {
    const entry = causeListByCaseNo.get(normalizeCaseNo(diaryCase.caseNo));
    const forumSource = CAUSE_LISTS.find((l) =>
      l.forumMatch.includes(diaryCase.forum)
    );

    if (entry) {
      const publishedListing = {
        found: true,
        date: entry.listedDate,
        courtHall: entry.courtHall,
        itemNo: entry.itemNo,
        sourceFile: entry.sourceName,
        benchNote: entry.benchNote,
      };

      const datesAgree = diaryCase.nextHearing === entry.listedDate;

      if (!datesAgree) {
        const isEarlierOnBoard = entry.listedDate === targetDate;
        const mismatchTag = isEarlierOnBoard
          ? `Listed ${entry.listedDate} (Diary: ${diaryCase.nextHearing})`
          : `Date mismatch · ${entry.listedDate}`;

        return {
          ...diaryCase,
          status: 'Mismatch',
          matchOutcome: 'Date mismatch',
          publishedListing,
          mismatch: {
            type: 'date_mismatch',
            subType: isEarlierOnBoard ? 'preponed' : 'adjourned',
            tag: mismatchTag,
            headline: `${diaryCase.title} — Diary says ${diaryCase.nextHearing}; ${entry.courtName} sample list shows ${entry.listedDate}`,
            differingField: 'date',
            diaryDiffLabel: 'Chamber Diary · Hearing Date',
            diaryDiffValue: diaryCase.nextHearing,
            diarySecondary: `${diaryCase.courtHall}${
              diaryCase.itemNo ? ` · Item ${diaryCase.itemNo}` : ''
            }`,
            publishedDiffLabel: entry.sourceName,
            publishedDiffValue: entry.listedDate,
            publishedSecondary: entry.itemNo
              ? `${entry.courtHall} · Item ${entry.itemNo}`
              : 'Not on tomorrow’s board',
            resolutionNote: isEarlierOnBoard
              ? `Listed tomorrow (${entry.listedDate}) in ${entry.courtHall}, Item ${entry.itemNo}. Update diary and prepare appearance.`
              : `Update chamber diary to ${entry.listedDate} after verification.`,
          },
        };
      }

      const hallChanged =
        Boolean(diaryCase.courtHall) &&
        Boolean(entry.courtHall) &&
        diaryCase.courtHall !== entry.courtHall;

      if (hallChanged) {
        return {
          ...diaryCase,
          status: 'Mismatch',
          matchOutcome: 'Match',
          publishedListing,
          mismatch: {
            type: 'court_hall',
            tag: 'Court Hall changed 7 → 11',
            headline: `${diaryCase.title} — Diary says ${diaryCase.courtHall}; ${entry.courtName} list shows ${entry.courtHall}`,
            differingField: 'courtHall',
            diaryDiffLabel: 'Chamber Diary · Court Hall',
            diaryDiffValue: diaryCase.courtHall,
            diarySecondary: `Item ${diaryCase.itemNo} · ${diaryCase.nextHearing}`,
            publishedDiffLabel: `${entry.courtName} · Court Hall`,
            publishedDiffValue: entry.courtHall,
            publishedSecondary: `Item ${entry.itemNo} · ${entry.listedDate}`,
            resolutionNote: `Hearing date matches (${entry.listedDate}); Item No. ${entry.itemNo} shifted hall.`,
          },
        };
      }

      return {
        ...diaryCase,
        status: 'Listed',
        matchOutcome: 'Match',
        publishedListing,
        mismatch: null,
      };
    }

    if (diaryCase.nextHearing === targetDate) {
      const sourceLabel = forumSource?.title || diaryCase.forum;
      const sourceFile = forumSource?.filename || sourceLabel;

      return {
        ...diaryCase,
        status: 'Mismatch',
        matchOutcome: 'Not found',
        publishedListing: {
          found: false,
          date: 'NOT FOUND',
          courtHall: '—',
          itemNo: null,
          sourceFile,
          benchNote: `Case number absent from ${targetDate} sample cause list`,
        },
        mismatch: {
          type: 'not_found',
          tag: 'Not in sample cause list',
          headline: `${diaryCase.title} — Diary says ${diaryCase.nextHearing}; NOT found in ${sourceLabel}`,
          differingField: 'listing',
          diaryDiffLabel: 'Chamber Diary · Hearing Date',
          diaryDiffValue: diaryCase.nextHearing,
          diarySecondary: `${diaryCase.courtHall}${
            diaryCase.itemNo ? ` · Item ${diaryCase.itemNo}` : ''
          }`,
          publishedDiffLabel: sourceLabel,
          publishedDiffValue: 'NOT FOUND',
          publishedSecondary: `Absent from ${targetDate} sample list`,
          resolutionNote: 'Check supplementary list or prior order sheet.',
        },
      };
    }

    return {
      ...diaryCase,
      status: 'Awaiting List',
      matchOutcome: 'Awaiting List',
      publishedListing: null,
      mismatch: null,
    };
  });
}

export function getInitialMatchedCases() {
  return runCauseListComparison(
    INITIAL_CASES,
    SAMPLE_CAUSE_LIST,
    DEMO_META.tomorrowDate
  );
}

export function deriveMetrics(cases) {
  const tomorrowCases = cases.filter(
    (c) => c.nextHearing === DEMO_META.tomorrowDate
  );
  const checkedCases = cases.filter(
    (c) =>
      c.matchOutcome === 'Match' ||
      c.matchOutcome === 'Date mismatch' ||
      c.matchOutcome === 'Not found'
  );
  const unverifiedMismatches = cases.filter((c) => c.status === 'Mismatch');
  const cleanMatches = checkedCases.filter(
    (c) => c.matchOutcome === 'Match' && c.status === 'Listed' && !c.mismatch
  );
  const matchCount = checkedCases.filter(
    (c) => c.matchOutcome === 'Match'
  ).length;
  const dateMismatchCount = checkedCases.filter(
    (c) => c.matchOutcome === 'Date mismatch'
  ).length;
  const notFoundCount = checkedCases.filter(
    (c) => c.matchOutcome === 'Not found'
  ).length;
  const verifiedCount = cases.filter((c) => c.status === 'Verified').length;
  const awaitingCount = cases.filter(
    (c) => c.matchOutcome === 'Awaiting List'
  ).length;
  const forumFilterOptions = Array.from(new Set(cases.map((c) => c.forum)));

  return {
    activeCasesTotal: DEMO_META.otherActiveCasesCount + cases.length,
    trackedCasesCount: cases.length,
    hearingsTomorrowCount: tomorrowCases.length,
    forumsCoveredCount: CAUSE_LISTS.length,
    pendingReviewCount: unverifiedMismatches.length,
    cleanMatchesCount: cleanMatches.length,
    checkedCount: checkedCases.length,
    matchCount,
    dateMismatchCount,
    notFoundCount,
    verifiedCount,
    awaitingCount,
    checkedCases,
    tomorrowCases,
    forumFilterOptions,
  };
}
