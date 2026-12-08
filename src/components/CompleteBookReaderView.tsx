import React, { useState, useEffect, useMemo, useCallback, useRef } from 'react';
import {
  BOOK_TOC_SECTIONS,
  BookPageBlock
} from '../content/bookFullPages';
import { bookEditions, pythonLabResources } from '../content/book';
import {
  TOTAL_BOOK_PAGES,
  clampBookPage,
  getBookPageRecord,
  searchFullBookPages,
  verifyComplete170PagePublication,
  ReaderHighlightRecord,
  ReaderNoteRecord
} from '../utils/bookReader';

interface CompleteBookReaderViewProps {
  initialPageNumber?: number;
  initialSearchQuery?: string;
  onNavigate: (path: string) => void;
}

type ReaderTheme = 'warm' | 'light' | 'dark';
type ReaderTextScale = 'sm' | 'default' | 'lg' | 'xl';
type PageDisplayMode = 'reflow' | 'split' | 'facsimile';

const STORAGE_KEYS = {
  LAST_PAGE: 'raihan_book170_last_page_v1',
  MAX_PAGE_REACHED: 'raihan_book170_max_page_v1',
  THEME: 'raihan_book170_theme_v1',
  TEXT_SCALE: 'raihan_book170_text_scale_v1',
  BOOKMARKS: 'raihan_book170_bookmarks_v1',
  HIGHLIGHTS: 'raihan_book170_highlights_v1',
  NOTES: 'raihan_book170_notes_v1'
};

export const CompleteBookReaderView: React.FC<CompleteBookReaderViewProps> = ({
  initialPageNumber,
  initialSearchQuery,
  onNavigate
}) => {
  const edition = bookEditions[0];
  const readerContainerRef = useRef<HTMLDivElement>(null);

  const [currentPage, setCurrentPage] = useState<number>(() => {
    if (initialPageNumber !== undefined) {
      return clampBookPage(initialPageNumber);
    }
    try {
      const raw = localStorage.getItem(STORAGE_KEYS.LAST_PAGE);
      return raw ? clampBookPage(raw) : 1;
    } catch {
      return 1;
    }
  });

  const [pageInputText, setPageInputText] = useState<string>(() => String(currentPage));
  const currentPageRef = useRef<number>(currentPage);
  currentPageRef.current = currentPage;
  const readingSheetRef = useRef<HTMLElement | null>(null);
  const pdfFigureRef = useRef<HTMLElement | null>(null);
  const lastTurnTimestampRef = useRef<number>(0);

  useEffect(() => {
    if (initialPageNumber !== undefined) {
      const next = clampBookPage(initialPageNumber);
      currentPageRef.current = next;
      setCurrentPage(next);
      setPageInputText(String(next));
    }
  }, [initialPageNumber]);

  // Synchronize with browser Back / Forward buttons across page turns
  useEffect(() => {
    const handlePopState = () => {
      const params = new URLSearchParams(window.location.search);
      const rawPage = params.get('page');
      if (rawPage) {
        const parsed = clampBookPage(rawPage);
        currentPageRef.current = parsed;
        setCurrentPage(parsed);
        setPageInputText(String(parsed));
      }
    };
    window.addEventListener('popstate', handlePopState);
    return () => window.removeEventListener('popstate', handlePopState);
  }, []);

  // Persist current reading position
  useEffect(() => {
    currentPageRef.current = currentPage;
    setPageInputText(String(currentPage));
    try {
      localStorage.setItem(STORAGE_KEYS.LAST_PAGE, String(currentPage));
    } catch {
      // Ignore storage errors
    }
  }, [currentPage]);

  // Reader Preferences: Theme & Text Size
  const [theme, setTheme] = useState<ReaderTheme>(() => {
    try {
      const saved = localStorage.getItem(STORAGE_KEYS.THEME);
      if (saved === 'warm' || saved === 'light' || saved === 'dark') {
        return saved;
      }
    } catch {
      // Ignore
    }
    return 'warm';
  });

  const [textScale, setTextScale] = useState<ReaderTextScale>(() => {
    try {
      const saved = localStorage.getItem(STORAGE_KEYS.TEXT_SCALE);
      if (saved === 'sm' || saved === 'default' || saved === 'lg' || saved === 'xl') {
        return saved;
      }
    } catch {
      // Ignore
    }
    return 'default';
  });

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEYS.THEME, theme);
    } catch {
      // Ignore
    }
  }, [theme]);

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEYS.TEXT_SCALE, textScale);
    } catch {
      // Ignore
    }
  }, [textScale]);

  // Display mode: Facsimile (Original PDF Page default), Split (Side-by-Side), or Reflow (PDF + Interactive Text)
  const [displayMode, setDisplayMode] = useState<PageDisplayMode>('facsimile');
  const [isFullscreenMode, setIsFullscreenMode] = useState<boolean>(false);

  // Active Sidebar / Drawer tabs on desktop & mobile
  const [activeSidebarPanel, setActiveSidebarPanel] = useState<
    'toc' | 'search' | 'bookmarks' | 'annotations' | 'verification'
  >(() => (initialSearchQuery ? 'search' : 'toc'));
  const [isMobileDrawerOpen, setIsMobileDrawerOpen] = useState<boolean>(false);
  const [isMobileAppearanceOpen, setIsMobileAppearanceOpen] = useState<boolean>(false);
  const [auditPageFilter, setAuditPageFilter] = useState<string>('');

  // Bookmarks (page numbers)
  const [bookmarkedPages, setBookmarkedPages] = useState<number[]>(() => {
    try {
      const raw = localStorage.getItem(STORAGE_KEYS.BOOKMARKS);
      if (raw) {
        const parsed = JSON.parse(raw);
        if (Array.isArray(parsed)) {
          return parsed.map((n) => clampBookPage(n));
        }
      }
    } catch {
      // Ignore
    }
    return [1, 10, 14, 113];
  });

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEYS.BOOKMARKS, JSON.stringify(bookmarkedPages));
    } catch {
      // Ignore
    }
  }, [bookmarkedPages]);

  // Highlights
  const [highlights, setHighlights] = useState<ReaderHighlightRecord[]>(() => {
    try {
      const raw = localStorage.getItem(STORAGE_KEYS.HIGHLIGHTS);
      if (raw) {
        const parsed = JSON.parse(raw);
        if (Array.isArray(parsed)) return parsed;
      }
    } catch {
      // Ignore
    }
    return [
      {
        id: 'seed-hl-1',
        pageNumber: 14,
        sectionTitle: 'Your first ten minutes with AI',
        text: 'The useful result is a decision you can explain.',
        color: 'gold',
        createdAt: '2026-12-02'
      }
    ];
  });

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEYS.HIGHLIGHTS, JSON.stringify(highlights));
    } catch {
      // Ignore
    }
  }, [highlights]);

  // Personal Notes
  const [notes, setNotes] = useState<ReaderNoteRecord[]>(() => {
    try {
      const raw = localStorage.getItem(STORAGE_KEYS.NOTES);
      if (raw) {
        const parsed = JSON.parse(raw);
        if (Array.isArray(parsed)) return parsed;
      }
    } catch {
      // Ignore
    }
    return [];
  });

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEYS.NOTES, JSON.stringify(notes));
    } catch {
      // Ignore
    }
  }, [notes]);

  // Selection & Note Composer State
  const [selectedPassageText, setSelectedPassageText] = useState<string>('');
  const [highlightColorChoice, setHighlightColorChoice] = useState<'gold' | 'azure' | 'emerald'>('gold');
  const [noteDraftText, setNoteDraftText] = useState<string>('');
  const [noteComposerPassage, setNoteComposerPassage] = useState<string>('');
  const [isNoteComposerOpen, setIsNoteComposerOpen] = useState<boolean>(false);
  const [editingNoteId, setEditingNoteId] = useState<string | null>(null);

  // Full-Book Search
  const [searchQuery, setSearchQuery] = useState<string>(initialSearchQuery || '');
  const [tocFilterQuery, setTocFilterQuery] = useState<string>('');
  const [copiedCodeBlockIdx, setCopiedCodeBlockIdx] = useState<number | null>(null);

  const searchMatches = useMemo(() => searchFullBookPages(searchQuery, 80), [searchQuery]);
  const verificationReport = useMemo(() => verifyComplete170PagePublication(), []);

  const pageRecord = useMemo(() => getBookPageRecord(currentPage), [currentPage]);

  const goToPage = useCallback(
    (targetPage: number, anchor: 'in-place' | 'sheet-top' = 'in-place') => {
      const clamped = clampBookPage(targetPage);
      const prevPage = currentPageRef.current;
      const beforeFigureTop =
        typeof window !== 'undefined' && pdfFigureRef.current
          ? pdfFigureRef.current.getBoundingClientRect().top
          : null;

      currentPageRef.current = clamped;
      setCurrentPage(clamped);
      setPageInputText(String(clamped));
      setSelectedPassageText('');

      if (typeof window !== 'undefined') {
        const url = new URL(window.location.href);
        url.pathname = '/book/read';
        url.searchParams.set('page', String(clamped));
        if (clamped !== prevPage) {
          window.history.pushState({ bookPage: clamped }, '', `${url.pathname}${url.search}`);
        } else {
          window.history.replaceState({ bookPage: clamped }, '', `${url.pathname}${url.search}`);
        }
        requestAnimationFrame(() => {
          if (anchor === 'in-place') {
            // Keep the active PDF page and side arrows locked at the exact same reading position
            if (beforeFigureTop !== null && pdfFigureRef.current) {
              const afterFigureTop = pdfFigureRef.current.getBoundingClientRect().top;
              const deltaY = afterFigureTop - beforeFigureTop;
              if (Math.abs(deltaY) > 1) {
                window.scrollBy({ top: deltaY, behavior: 'auto' });
              }
            }
            return;
          }
          // When jumping from Contents / Search while scrolled far away, bring reading sheet below sticky header
          const stickyBarOffset = isFullscreenMode ? 62 : 126;
          const targetEl = pdfFigureRef.current || readingSheetRef.current;
          if (targetEl) {
            const rect = targetEl.getBoundingClientRect();
            if (rect.top < 48 || rect.top > window.innerHeight * 0.65) {
              const targetTop = Math.max(0, window.scrollY + rect.top - stickyBarOffset);
              window.scrollTo({ top: targetTop, behavior: 'auto' });
            }
          }
        });
      }
    },
    [isFullscreenMode]
  );

  // Rapid-tap-safe sequential page stepping used by the single pair of side arrows and keyboard
  const stepPage = useCallback(
    (delta: -1 | 1, anchor: 'in-place' | 'sheet-top' = 'in-place') => {
      const now = performance.now();
      if (now - lastTurnTimestampRef.current < 45) {
        return;
      }
      lastTurnTimestampRef.current = now;
      const next = clampBookPage(currentPageRef.current + delta);
      if (next === currentPageRef.current) {
        return;
      }
      goToPage(next, anchor);
    },
    [goToPage]
  );

  const handlePdfFigurePreviousPage = useCallback(() => {
    stepPage(-1, 'in-place');
  }, [stepPage]);

  const handlePdfFigureNextPage = useCallback(() => {
    stepPage(1, 'in-place');
  }, [stepPage]);

  const handleProgressBarClick = useCallback(
    (e: React.MouseEvent<HTMLDivElement>) => {
      const rect = e.currentTarget.getBoundingClientRect();
      if (rect.width <= 0) return;
      const ratio = Math.max(0, Math.min(1, (e.clientX - rect.left) / rect.width));
      const selectedPage = clampBookPage(Math.round(ratio * (TOTAL_BOOK_PAGES - 1)) + 1);
      goToPage(selectedPage, 'in-place');
    },
    [goToPage]
  );

  // Keyboard navigation (Left / Right arrows when not inside an input/textarea/contenteditable)
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      const target = e.target as HTMLElement | null;
      const tag = target?.tagName?.toLowerCase();
      if (
        tag === 'input' ||
        tag === 'textarea' ||
        tag === 'select' ||
        target?.isContentEditable
      ) {
        return;
      }
      if (e.key === 'ArrowRight') {
        e.preventDefault();
        stepPage(1, 'in-place');
      } else if (e.key === 'ArrowLeft') {
        e.preventDefault();
        stepPage(-1, 'in-place');
      } else if (e.key === 'Escape' && isFullscreenMode) {
        setIsFullscreenMode(false);
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [stepPage, isFullscreenMode]);

  // Text selection listener on reading canvas
  const handleReadingCanvasMouseUp = () => {
    if (typeof window === 'undefined' || !window.getSelection) return;
    const sel = window.getSelection();
    const text = sel ? sel.toString().trim() : '';
    if (text.length >= 3 && text.length <= 600) {
      setSelectedPassageText(text);
    }
  };

  // Text Size Helpers
  const TEXT_SCALES: ReaderTextScale[] = ['sm', 'default', 'lg', 'xl'];
  const decreaseTextSize = () => {
    const idx = TEXT_SCALES.indexOf(textScale);
    if (idx > 0) setTextScale(TEXT_SCALES[idx - 1]);
  };
  const increaseTextSize = () => {
    const idx = TEXT_SCALES.indexOf(textScale);
    if (idx < TEXT_SCALES.length - 1) setTextScale(TEXT_SCALES[idx + 1]);
  };
  const restoreDefaultTextSize = () => setTextScale('default');

  // Bookmark Toggle
  const isCurrentPageBookmarked = bookmarkedPages.includes(currentPage);
  const toggleBookmarkPage = (pageNum: number = currentPage) => {
    setBookmarkedPages((prev) =>
      prev.includes(pageNum)
        ? prev.filter((p) => p !== pageNum)
        : [...prev, pageNum].sort((a, b) => a - b)
    );
  };

  // Highlight Actions
  const addHighlightForPassage = (passage: string) => {
    const clean = passage.trim();
    if (!clean) return;
    const newItem: ReaderHighlightRecord = {
      id: `hl-${Date.now()}-${Math.random().toString(36).slice(2, 6)}`,
      pageNumber: currentPage,
      sectionTitle: pageRecord.sectionTitle,
      text: clean,
      color: highlightColorChoice,
      createdAt: new Date().toISOString().slice(0, 10)
    };
    setHighlights((prev) => [newItem, ...prev]);
    setSelectedPassageText('');
    if (window.getSelection) {
      window.getSelection()?.removeAllRanges();
    }
  };

  const removeHighlight = (id: string) => {
    setHighlights((prev) => prev.filter((h) => h.id !== id));
  };

  // Note Actions
  const openNoteComposer = (passage: string, existingNote?: ReaderNoteRecord) => {
    if (existingNote) {
      setEditingNoteId(existingNote.id);
      setNoteComposerPassage(existingNote.passageText);
      setNoteDraftText(existingNote.noteText);
    } else {
      setEditingNoteId(null);
      setNoteComposerPassage(
        passage.trim() ||
          pageRecord.blocks[0]?.text?.slice(0, 120) ||
          `Note on Page ${currentPage} (${pageRecord.sectionTitle})`
      );
      setNoteDraftText('');
    }
    setIsNoteComposerOpen(true);
  };

  const savePersonalNote = (e: React.FormEvent) => {
    e.preventDefault();
    const trimmedNote = noteDraftText.trim();
    if (!trimmedNote) return;

    if (editingNoteId) {
      setNotes((prev) =>
        prev.map((n) =>
          n.id === editingNoteId
            ? {
                ...n,
                noteText: trimmedNote,
                updatedAt: new Date().toISOString().slice(0, 10)
              }
            : n
        )
      );
    } else {
      const created: ReaderNoteRecord = {
        id: `note-${Date.now()}-${Math.random().toString(36).slice(2, 6)}`,
        pageNumber: currentPage,
        sectionTitle: pageRecord.sectionTitle,
        passageText: noteComposerPassage,
        noteText: trimmedNote,
        updatedAt: new Date().toISOString().slice(0, 10)
      };
      setNotes((prev) => [created, ...prev]);
    }

    setIsNoteComposerOpen(false);
    setEditingNoteId(null);
    setNoteDraftText('');
    setSelectedPassageText('');
  };

  const deletePersonalNote = (id: string) => {
    setNotes((prev) => prev.filter((n) => n.id !== id));
  };

  const handlePageJumpSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    goToPage(clampBookPage(pageInputText));
  };

  const toggleFullscreenReader = () => {
    const next = !isFullscreenMode;
    setIsFullscreenMode(next);
    if (next && readerContainerRef.current?.requestFullscreen) {
      readerContainerRef.current.requestFullscreen().catch(() => {});
    } else if (!next && document.fullscreenElement && document.exitFullscreen) {
      document.exitFullscreen().catch(() => {});
    }
  };

  const handleCopyCodeBlock = (idx: number, codeText: string) => {
    if (navigator.clipboard) {
      navigator.clipboard.writeText(codeText).catch(() => {});
    }
    setCopiedCodeBlockIdx(idx);
    setTimeout(() => setCopiedCodeBlockIdx(null), 2000);
  };

  // Current page highlights & notes
  const currentPageHighlights = useMemo(
    () => highlights.filter((h) => h.pageNumber === currentPage),
    [highlights, currentPage]
  );
  const currentPageNotes = useMemo(
    () => notes.filter((n) => n.pageNumber === currentPage),
    [notes, currentPage]
  );

  // Matching Python Lab resource if current page is one of the 6 labs (pages 113–128)
  const matchingPythonLab = useMemo(() => {
    if (currentPage >= 113 && currentPage <= 114) return pythonLabResources[0];
    if (currentPage >= 115 && currentPage <= 117) return pythonLabResources[1];
    if (currentPage >= 118 && currentPage <= 119) return pythonLabResources[2];
    if (currentPage >= 120 && currentPage <= 122) return pythonLabResources[3];
    if (currentPage >= 123 && currentPage <= 125) return pythonLabResources[4];
    if (currentPage >= 126 && currentPage <= 128) return pythonLabResources[5];
    return null;
  }, [currentPage]);

  const progressPercent = Math.round((currentPage / TOTAL_BOOK_PAGES) * 100);

  // Theme styling tokens
  const themeClasses = {
    warm: {
      outerBg: 'bg-[#F3EFE6] text-[#1C1917]',
      pageSurface: 'bg-[#FAF6EE] text-[#1C1917] border-[#E2D9C8]',
      sidebarSurface: 'bg-[#FAF6EE] text-[#1C1917] border-[#E2D9C8]',
      mutedText: 'text-[#57534E]',
      headingText: 'text-[#1C1917]',
      subtleSurface: 'bg-[#F2ECE1] border-[#DED4C1]',
      codeSurface: 'bg-[#18181B] text-[#F4F4F5] border-[#27272A]'
    },
    light: {
      outerBg: 'bg-[#F1F5F9] text-[#0F172A]',
      pageSurface: 'bg-white text-[#0F172A] border-[#CBD5E1]',
      sidebarSurface: 'bg-white text-[#0F172A] border-[#CBD5E1]',
      mutedText: 'text-[#475569]',
      headingText: 'text-[#0F172A]',
      subtleSurface: 'bg-[#F8FAFC] border-[#E2E8F0]',
      codeSurface: 'bg-[#0F172A] text-[#F8FAFC] border-[#1E293B]'
    },
    dark: {
      outerBg: 'bg-[#050914] text-[#F1F5F9]',
      pageSurface: 'bg-[#0B1222] text-[#F1F5F9] border-[#1E293B]',
      sidebarSurface: 'bg-[#091020] text-[#F1F5F9] border-[#1E293B]',
      mutedText: 'text-[#94A3B8]',
      headingText: 'text-white',
      subtleSurface: 'bg-[#111C33] border-[#1E293B]',
      codeSurface: 'bg-[#03060C] text-[#E2E8F0] border-[#38BDF8]/30'
    }
  }[theme];

  const textScaleClasses = {
    sm: 'text-[15px] leading-[1.7]',
    default: 'text-[17px] leading-[1.78]',
    lg: 'text-[19px] leading-[1.82]',
    xl: 'text-[22px] leading-[1.85]'
  }[textScale];

  // Inline highlight renderer for any text passage on the active page
  const renderTextWithHighlights = (rawText: string) => {
    const activeQuery = searchQuery.trim().length >= 2 ? searchQuery.trim() : '';
    const pageHighlightSnippets = currentPageHighlights.map((h) => ({
      text: h.text,
      color: h.color
    }));

    if (!activeQuery && pageHighlightSnippets.length === 0) {
      return rawText;
    }

    for (const hl of pageHighlightSnippets) {
      const idx = rawText.toLowerCase().indexOf(hl.text.toLowerCase());
      if (idx !== -1) {
        const before = rawText.slice(0, idx);
        const match = rawText.slice(idx, idx + hl.text.length);
        const after = rawText.slice(idx + hl.text.length);
        const markClass =
          hl.color === 'azure'
            ? 'bg-[#38BDF8]/30 text-current px-1 rounded-xs border-b-2 border-[#38BDF8]'
            : hl.color === 'emerald'
            ? 'bg-emerald-400/30 text-current px-1 rounded-xs border-b-2 border-emerald-500'
            : 'bg-[#F5C156]/40 text-current px-1 rounded-xs border-b-2 border-[#E5A93C]';
        return (
          <>
            {before}
            <mark className={markClass}>{match}</mark>
            {after}
          </>
        );
      }
    }

    if (activeQuery) {
      const idx = rawText.toLowerCase().indexOf(activeQuery.toLowerCase());
      if (idx !== -1) {
        const before = rawText.slice(0, idx);
        const match = rawText.slice(idx, idx + activeQuery.length);
        const after = rawText.slice(idx + activeQuery.length);
        return (
          <>
            {before}
            <mark className="bg-[#F5C156]/55 text-[#050914] font-semibold px-1 rounded-xs">
              {match}
            </mark>
            {after}
          </>
        );
      }
    }

    return rawText;
  };

  const filteredTocSections = useMemo(() => {
    const q = tocFilterQuery.trim().toLowerCase();
    if (!q) return BOOK_TOC_SECTIONS;
    return BOOK_TOC_SECTIONS.filter(
      (s) =>
        s.title.toLowerCase().includes(q) ||
        s.routeGroup.toLowerCase().includes(q) ||
        String(s.startPage).includes(q)
    );
  }, [tocFilterQuery]);

  const filteredAuditRows = useMemo(() => {
    const q = auditPageFilter.trim().toLowerCase();
    if (!q) return verificationReport.pageByPageRows;
    return verificationReport.pageByPageRows.filter(
      (r) =>
        String(r.pageNumber).includes(q) ||
        r.exactHeading.toLowerCase().includes(q) ||
        r.sectionTitle.toLowerCase().includes(q)
    );
  }, [auditPageFilter, verificationReport.pageByPageRows]);

  return (
    <div
      ref={readerContainerRef}
      className={`${themeClasses.outerBg} min-h-screen transition-colors duration-200 ${
        isFullscreenMode ? 'fixed inset-0 z-50 overflow-y-auto' : ''
      }`}
    >
      {/* 1. COMPACT STICKY READING PROGRESS HEADER (Pinned below site navbar via top-16) */}
      <header
        data-testid="sticky-reader-header"
        className={`sticky ${
          isFullscreenMode ? 'top-0' : 'top-16'
        } z-30 bg-[#050914]/95 backdrop-blur-md text-white border-b border-white/15 px-2.5 sm:px-6 py-2 shadow-sm`}
      >
        <div className="mx-auto max-w-7xl flex flex-wrap items-center justify-between gap-x-2 gap-y-1.5">
          {/* Book Title & Current Physical PDF Page Number / Total Pages (170) */}
          <div className="flex items-center gap-2 min-w-0">
            <button
              type="button"
              onClick={() => {
                if (isFullscreenMode) setIsFullscreenMode(false);
                onNavigate('/');
              }}
              title="Return to 3D Hardcover Book Stage"
              className="inline-flex items-center gap-1 px-2 py-1 rounded-md bg-white/10 hover:bg-[#E5A93C] text-slate-200 hover:text-[#050914] text-[11px] font-mono font-semibold transition-colors cursor-pointer whitespace-nowrap shrink-0"
            >
              <span aria-hidden="true">←</span>
              <span>3D Book</span>
            </button>

            <h1
              data-testid="sticky-book-title"
              className="font-serif text-xs sm:text-sm font-bold text-white truncate"
            >
              {edition.title}
            </h1>

            <span className="text-white/30 shrink-0" aria-hidden="true">
              |
            </span>

            <span
              data-testid="sticky-page-indicator"
              className="font-mono text-xs font-semibold text-[#F5C156] whitespace-nowrap shrink-0"
            >
              Page {currentPage} / {TOTAL_BOOK_PAGES}
            </span>
          </div>

          {/* Interactive Reading Progress Bar (Desktop inline, Mobile full-width second line) */}
          <div className="order-3 md:order-2 w-full md:w-auto md:flex-1 md:max-w-xs lg:max-w-md flex items-center gap-2">
            <div
              role="slider"
              tabIndex={0}
              data-testid="sticky-progress-bar"
              aria-valuenow={currentPage}
              aria-valuemin={1}
              aria-valuemax={TOTAL_BOOK_PAGES}
              aria-label={`Reading progress: Page ${currentPage} of ${TOTAL_BOOK_PAGES} (${progressPercent}%). Click any position to jump to a page.`}
              title="Click any position along the progress bar to jump to that page (1–170)"
              onClick={handleProgressBarClick}
              onKeyDown={(e) => {
                if (e.key === 'ArrowRight') {
                  e.preventDefault();
                  stepPage(1, 'in-place');
                } else if (e.key === 'ArrowLeft') {
                  e.preventDefault();
                  stepPage(-1, 'in-place');
                }
              }}
              className="group relative flex-1 h-2 rounded-full bg-white/15 hover:bg-white/25 overflow-hidden cursor-pointer transition-colors"
            >
              <div
                className="h-full bg-gradient-to-r from-[#E5A93C] to-[#38BDF8] transition-all duration-150"
                style={{ width: `${progressPercent}%` }}
              />
            </div>
            <span className="font-mono text-[11px] text-slate-300 whitespace-nowrap shrink-0">
              {progressPercent}%
            </span>
          </div>

          {/* Direct Page-Number Entry (1..170) + Small Go Action + Compact Contents/Settings */}
          <div className="order-2 md:order-3 flex items-center gap-1.5 shrink-0">
            <form
              onSubmit={handlePageJumpSubmit}
              className="inline-flex items-center gap-1 bg-[#0B162C] border border-white/20 rounded-lg px-1.5 py-0.5"
            >
              <label
                htmlFor="reader-page-input"
                className="hidden sm:inline font-mono text-[11px] text-slate-300 whitespace-nowrap"
              >
                Go to
              </label>
              <input
                id="reader-page-input"
                data-testid="sticky-page-input"
                type="number"
                min={1}
                max={TOTAL_BOOK_PAGES}
                value={pageInputText}
                onChange={(e) => setPageInputText(e.target.value)}
                aria-label="Enter page number from 1 to 170"
                className="w-11 sm:w-12 rounded bg-[#040814] border border-white/20 px-1 py-0.5 text-center font-mono text-xs text-white focus:border-[#38BDF8] focus:outline-none"
              />
              <button
                type="submit"
                data-testid="sticky-page-go-btn"
                className="px-2 py-0.5 rounded bg-[#1D4ED8] hover:bg-[#2563EB] text-[11px] font-mono font-semibold text-white cursor-pointer"
              >
                Go
              </button>
            </form>

            {/* Compact Appearance & Bookmark Popover Toggle (Aa) */}
            <button
              type="button"
              onClick={() => setIsMobileAppearanceOpen((prev) => !prev)}
              aria-expanded={isMobileAppearanceOpen}
              aria-label="Reading theme, bookmark, and display settings"
              title="Reading theme, bookmark, and display settings"
              className={`px-2 py-1 rounded-lg border text-xs font-mono font-semibold cursor-pointer whitespace-nowrap ${
                isMobileAppearanceOpen
                  ? 'bg-[#E5A93C] text-[#050914] border-[#E5A93C]'
                  : 'bg-[#0B162C] text-slate-200 border-white/15 hover:border-white/35'
              }`}
            >
              Aa
            </button>

            {/* Mobile Contents & Search Drawer Button */}
            <button
              type="button"
              onClick={() => setIsMobileDrawerOpen((prev) => !prev)}
              aria-expanded={isMobileDrawerOpen}
              className="lg:hidden px-2.5 py-1 rounded-lg bg-[#1D4ED8] text-white text-xs font-mono font-semibold cursor-pointer whitespace-nowrap"
            >
              {isMobileDrawerOpen ? 'Close' : 'Contents'}
            </button>
          </div>
        </div>

        {/* Collapsible Appearance, Theme & Bookmark Tray (Opened via "Aa") */}
        {isMobileAppearanceOpen && (
          <div className="mx-auto max-w-7xl mt-2 pt-2 border-t border-white/15 flex flex-wrap items-center justify-between gap-2 text-xs font-mono">
            <div className="flex flex-wrap items-center gap-2">
              <div
                role="group"
                aria-label="Reading theme controls"
                className="inline-flex items-center rounded-lg bg-[#040814] border border-white/15 p-0.5 text-[11px]"
              >
                {(['warm', 'light', 'dark'] as const).map((t) => (
                  <button
                    key={t}
                    type="button"
                    onClick={() => setTheme(t)}
                    className={`px-2.5 py-1 rounded capitalize cursor-pointer ${
                      theme === t
                        ? 'bg-[#E5A93C] text-[#050914] font-semibold'
                        : 'text-slate-300 hover:text-white'
                    }`}
                  >
                    {t}
                  </button>
                ))}
              </div>

              <div
                role="group"
                aria-label="Text size controls"
                className="inline-flex items-center rounded-lg bg-[#040814] border border-white/15 p-0.5"
              >
                <button
                  type="button"
                  onClick={decreaseTextSize}
                  disabled={textScale === 'sm'}
                  aria-label="Decrease text size"
                  className="px-2 py-1 text-xs text-slate-200 disabled:opacity-40 cursor-pointer"
                >
                  A−
                </button>
                <button
                  type="button"
                  onClick={restoreDefaultTextSize}
                  aria-label="Restore default text size"
                  className={`px-2 py-1 text-[11px] rounded cursor-pointer ${
                    textScale === 'default'
                      ? 'bg-[#1D4ED8] text-white font-semibold'
                      : 'text-slate-300'
                  }`}
                >
                  100%
                </button>
                <button
                  type="button"
                  onClick={increaseTextSize}
                  disabled={textScale === 'xl'}
                  aria-label="Increase text size"
                  className="px-2 py-1 text-xs text-slate-200 disabled:opacity-40 cursor-pointer"
                >
                  A+
                </button>
              </div>
            </div>

            <div className="flex flex-wrap items-center gap-1.5">
              <button
                type="button"
                onClick={() => toggleBookmarkPage(currentPage)}
                aria-pressed={isCurrentPageBookmarked}
                className={`px-2.5 py-1 rounded-lg text-[11px] border cursor-pointer ${
                  isCurrentPageBookmarked
                    ? 'bg-[#E5A93C] text-[#050914] border-[#E5A93C] font-semibold'
                    : 'bg-[#0B162C] text-slate-200 border-white/15'
                }`}
              >
                {isCurrentPageBookmarked ? '★ Bookmarked' : '☆ Bookmark Page'}
              </button>
              <button
                type="button"
                onClick={toggleFullscreenReader}
                aria-pressed={isFullscreenMode}
                className="px-2.5 py-1 rounded-lg bg-[#0B162C] border border-white/15 text-[11px] text-slate-200 cursor-pointer"
              >
                {isFullscreenMode ? 'Exit Fullscreen' : 'Fullscreen'}
              </button>
              <button
                type="button"
                onClick={() => onNavigate('/ai-library')}
                className="px-2.5 py-1 rounded-lg bg-white/10 text-[11px] text-white cursor-pointer"
              >
                Book Overview
              </button>
            </div>
          </div>
        )}
      </header>

      {/* 2. MAIN READER WORKSPACE (Left Contents/Search/Notes Sidebar + Right PDF Page Canvas) */}
      <div className="mx-auto max-w-7xl px-2 sm:px-6 lg:px-8 py-3 sm:py-6">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
          {/* LEFT SIDEBAR: Table of Contents, Full-Book 170-Page Search, Bookmarks, Notes & Verification */}
          <aside
            aria-label="Book navigation, search, bookmarks, and personal notes"
            className={`lg:col-span-4 rounded-xl border p-4 shadow-xs ${
              themeClasses.sidebarSurface
            } ${isMobileDrawerOpen ? 'block' : 'hidden lg:block'}`}
          >
            {/* Sidebar Mode Tabs */}
            <div
              role="tablist"
              aria-label="Reader tools"
              className="flex flex-wrap items-center gap-1 rounded-lg p-1 bg-black/5 mb-4 text-[11px] font-mono"
            >
              <button
                type="button"
                role="tab"
                aria-selected={activeSidebarPanel === 'toc'}
                onClick={() => setActiveSidebarPanel('toc')}
                className={`flex-1 min-w-fit py-1.5 px-2 rounded text-center cursor-pointer whitespace-nowrap ${
                  activeSidebarPanel === 'toc'
                    ? 'bg-[#1D4ED8] text-white font-semibold'
                    : 'hover:bg-black/5'
                }`}
              >
                Contents
              </button>
              <button
                type="button"
                role="tab"
                aria-selected={activeSidebarPanel === 'search'}
                onClick={() => setActiveSidebarPanel('search')}
                className={`flex-1 min-w-fit py-1.5 px-2 rounded text-center cursor-pointer whitespace-nowrap ${
                  activeSidebarPanel === 'search'
                    ? 'bg-[#1D4ED8] text-white font-semibold'
                    : 'hover:bg-black/5'
                }`}
              >
                Search
              </button>
              <button
                type="button"
                role="tab"
                aria-selected={activeSidebarPanel === 'bookmarks'}
                onClick={() => setActiveSidebarPanel('bookmarks')}
                className={`flex-1 min-w-fit py-1.5 px-2 rounded text-center cursor-pointer whitespace-nowrap ${
                  activeSidebarPanel === 'bookmarks'
                    ? 'bg-[#1D4ED8] text-white font-semibold'
                    : 'hover:bg-black/5'
                }`}
              >
                Saved ({bookmarkedPages.length})
              </button>
              <button
                type="button"
                role="tab"
                aria-selected={activeSidebarPanel === 'annotations'}
                onClick={() => setActiveSidebarPanel('annotations')}
                className={`flex-1 min-w-fit py-1.5 px-2 rounded text-center cursor-pointer whitespace-nowrap ${
                  activeSidebarPanel === 'annotations'
                    ? 'bg-[#1D4ED8] text-white font-semibold'
                    : 'hover:bg-black/5'
                }`}
              >
                Notes ({highlights.length + notes.length})
              </button>
              <button
                type="button"
                role="tab"
                aria-selected={activeSidebarPanel === 'verification'}
                onClick={() => setActiveSidebarPanel('verification')}
                className={`flex-1 min-w-fit py-1.5 px-2 rounded text-center cursor-pointer whitespace-nowrap ${
                  activeSidebarPanel === 'verification'
                    ? 'bg-[#1D4ED8] text-white font-semibold'
                    : 'hover:bg-black/5'
                }`}
              >
                170p Audit
              </button>
            </div>

            {/* PANEL 1: COMPLETE TABLE OF CONTENTS (Pages 1–170) */}
            {activeSidebarPanel === 'toc' && (
              <div className="space-y-3">
                <div className="flex items-center justify-between">
                  <h2 className="font-mono text-xs font-semibold uppercase tracking-wider opacity-80">
                    Complete Contents (170 Pages)
                  </h2>
                  <span className="font-mono text-[11px] text-[#1D4ED8] font-semibold">
                    {BOOK_TOC_SECTIONS.length} Sections
                  </span>
                </div>

                <input
                  type="search"
                  value={tocFilterQuery}
                  onChange={(e) => setTocFilterQuery(e.target.value)}
                  placeholder="Filter chapters or page number..."
                  aria-label="Filter table of contents"
                  className={`w-full rounded-lg border px-3 py-1.5 text-xs ${themeClasses.subtleSurface} focus:outline-none focus:border-[#1D4ED8]`}
                />

                <nav
                  aria-label="Table of contents"
                  className="max-h-[560px] overflow-y-auto space-y-1 pr-1"
                >
                  {filteredTocSections.map((sec) => {
                    const isActiveSection =
                      currentPage >= sec.startPage && currentPage <= sec.endPage;
                    return (
                      <button
                        key={`${sec.startPage}-${sec.title}`}
                        type="button"
                        onClick={() => {
                          goToPage(sec.startPage);
                          setIsMobileDrawerOpen(false);
                        }}
                        className={`w-full text-left px-3 py-2 rounded-lg text-xs border transition-colors flex items-start justify-between gap-2 cursor-pointer ${
                          isActiveSection
                            ? 'bg-[#1D4ED8] text-white border-[#1D4ED8] font-semibold'
                            : `${themeClasses.subtleSurface} hover:border-[#1D4ED8]`
                        }`}
                      >
                        <div className="min-w-0">
                          <span
                            className={`block font-mono text-[10px] truncate ${
                              isActiveSection ? 'text-blue-100' : themeClasses.mutedText
                            }`}
                          >
                            {sec.routeGroup}
                          </span>
                          <span className="block leading-snug">{sec.title}</span>
                        </div>
                        <span
                          className={`font-mono text-[11px] shrink-0 ${
                            isActiveSection ? 'text-white' : 'text-[#1D4ED8]'
                          }`}
                        >
                          p. {sec.startPage}
                        </span>
                      </button>
                    );
                  })}
                </nav>
              </div>
            )}

            {/* PANEL 2: FULL-BOOK SEARCH ACROSS ALL 170 PAGES */}
            {activeSidebarPanel === 'search' && (
              <div className="space-y-3">
                <div>
                  <label
                    htmlFor="book170-full-search"
                    className="block font-mono text-xs font-semibold uppercase tracking-wider opacity-80 mb-1.5"
                  >
                    Search All 170 Pages
                  </label>
                  <div className="relative">
                    <input
                      id="book170-full-search"
                      type="search"
                      value={searchQuery}
                      onChange={(e) => setSearchQuery(e.target.value)}
                      placeholder="Search any word, L1–L7, Lab 0, Transformer..."
                      className={`w-full rounded-lg border px-3 py-2 text-xs ${themeClasses.subtleSurface} focus:outline-none focus:border-[#1D4ED8]`}
                    />
                    {searchQuery && (
                      <button
                        type="button"
                        onClick={() => setSearchQuery('')}
                        className="absolute right-2.5 top-2 text-[11px] font-mono opacity-75 hover:opacity-100 cursor-pointer"
                      >
                        Clear
                      </button>
                    )}
                  </div>
                </div>

                {searchQuery.trim().length < 2 ? (
                  <div className={`rounded-lg border p-3 text-xs ${themeClasses.subtleSurface}`}>
                    <p className="font-medium mb-1.5">Try searching across the 170-page book:</p>
                    <div className="flex flex-wrap gap-1.5">
                      {[
                        'Moss Lane',
                        'Notice B',
                        'prompt injection',
                        'gradient',
                        'Transformer',
                        'Kolmogorov',
                        'Sutskever',
                        'Python 3.12.8'
                      ].map((term) => (
                        <button
                          key={term}
                          type="button"
                          onClick={() => setSearchQuery(term)}
                          className="px-2 py-1 rounded bg-[#1D4ED8]/10 text-[#1D4ED8] font-mono text-[11px] hover:bg-[#1D4ED8] hover:text-white transition-colors cursor-pointer"
                        >
                          {term}
                        </button>
                      ))}
                    </div>
                  </div>
                ) : (
                  <div className="space-y-2">
                    <p className="font-mono text-xs font-semibold text-[#1D4ED8]">
                      {searchMatches.length} matching pages for “{searchQuery}”
                    </p>
                    <ul className="max-h-[500px] overflow-y-auto space-y-2 pr-1">
                      {searchMatches.map((m) => (
                        <li
                          key={m.pageNumber}
                          className={`rounded-lg border p-3 text-xs ${themeClasses.subtleSurface}`}
                        >
                          <div className="flex items-center justify-between font-mono text-[11px] font-semibold">
                            <span className="text-[#1D4ED8]">{m.printedPageLabel}</span>
                            <span className={themeClasses.mutedText}>
                              {m.matchCountOnPage} {m.matchCountOnPage === 1 ? 'match' : 'matches'}
                            </span>
                          </div>
                          <p className="font-serif font-semibold mt-0.5">{m.sectionTitle}</p>
                          <p className={`mt-1 text-[11px] leading-relaxed ${themeClasses.mutedText}`}>
                            {m.snippet}
                          </p>
                          <button
                            type="button"
                            onClick={() => {
                              goToPage(m.pageNumber);
                              setIsMobileDrawerOpen(false);
                            }}
                            className="mt-2 font-mono text-[11px] font-semibold text-[#1D4ED8] hover:underline cursor-pointer"
                          >
                            Jump to Page {m.pageNumber} →
                          </button>
                        </li>
                      ))}
                    </ul>
                  </div>
                )}
              </div>
            )}

            {/* PANEL 3: BOOKMARKS */}
            {activeSidebarPanel === 'bookmarks' && (
              <div className="space-y-3">
                <div className="flex items-center justify-between">
                  <h2 className="font-mono text-xs font-semibold uppercase tracking-wider opacity-80">
                    Saved Bookmarks ({bookmarkedPages.length})
                  </h2>
                  <button
                    type="button"
                    onClick={() => toggleBookmarkPage(currentPage)}
                    className="font-mono text-[11px] font-semibold text-[#1D4ED8] hover:underline cursor-pointer"
                  >
                    {isCurrentPageBookmarked
                      ? `Remove Page ${currentPage}`
                      : `+ Bookmark Page ${currentPage}`}
                  </button>
                </div>

                {bookmarkedPages.length === 0 ? (
                  <p className={`text-xs ${themeClasses.mutedText}`}>
                    No pages bookmarked yet. Click “☆ Bookmark” on any page from 1 to 170 to save it here.
                  </p>
                ) : (
                  <ul className="space-y-2 max-h-[500px] overflow-y-auto pr-1">
                    {bookmarkedPages.map((pNum) => {
                      const rec = getBookPageRecord(pNum);
                      return (
                        <li
                          key={pNum}
                          className={`rounded-lg border p-3 text-xs flex items-start justify-between gap-2 ${themeClasses.subtleSurface}`}
                        >
                          <div>
                            <button
                              type="button"
                              onClick={() => {
                                goToPage(pNum);
                                setIsMobileDrawerOpen(false);
                              }}
                              className="text-left font-semibold text-[#1D4ED8] hover:underline cursor-pointer"
                            >
                              ★ Page {pNum} · {rec.sectionTitle}
                            </button>
                            <p className={`mt-1 text-[11px] line-clamp-2 ${themeClasses.mutedText}`}>
                              {rec.rawText.slice(0, 110)}…
                            </p>
                          </div>
                          <button
                            type="button"
                            onClick={() => toggleBookmarkPage(pNum)}
                            aria-label={`Remove bookmark for Page ${pNum}`}
                            className="font-mono text-xs opacity-65 hover:opacity-100 cursor-pointer px-1"
                          >
                            ✕
                          </button>
                        </li>
                      );
                    })}
                  </ul>
                )}
              </div>
            )}

            {/* PANEL 4: HIGHLIGHTS & PERSONAL NOTES */}
            {activeSidebarPanel === 'annotations' && (
              <div className="space-y-4 max-h-[560px] overflow-y-auto pr-1">
                <div className="flex items-center justify-between">
                  <h2 className="font-mono text-xs font-semibold uppercase tracking-wider opacity-80">
                    Personal Notes ({notes.length})
                  </h2>
                  <button
                    type="button"
                    onClick={() => openNoteComposer(selectedPassageText)}
                    className="px-2.5 py-1 rounded bg-[#1D4ED8] text-white font-mono text-[11px] font-semibold cursor-pointer"
                  >
                    + Add Note on p. {currentPage}
                  </button>
                </div>

                {notes.length === 0 ? (
                  <p className={`text-xs ${themeClasses.mutedText}`}>
                    Select any text passage on the page or click “+ Add Note” to attach a personal study note.
                  </p>
                ) : (
                  <ul className="space-y-2.5">
                    {notes.map((n) => (
                      <li
                        key={n.id}
                        className={`rounded-lg border p-3 text-xs space-y-1.5 ${themeClasses.subtleSurface}`}
                      >
                        <div className="flex items-center justify-between font-mono text-[11px]">
                          <button
                            type="button"
                            onClick={() => {
                              goToPage(n.pageNumber);
                              setIsMobileDrawerOpen(false);
                            }}
                            className="font-semibold text-[#1D4ED8] hover:underline cursor-pointer"
                          >
                            Page {n.pageNumber} · {n.sectionTitle} →
                          </button>
                          <span className={themeClasses.mutedText}>{n.updatedAt}</span>
                        </div>
                        <blockquote className="text-[11px] italic opacity-80 border-l-2 border-[#E5A93C] pl-2">
                          “{n.passageText}”
                        </blockquote>
                        <p className="font-medium leading-relaxed">{n.noteText}</p>
                        <div className="flex items-center gap-3 pt-1 font-mono text-[11px]">
                          <button
                            type="button"
                            onClick={() => openNoteComposer(n.passageText, n)}
                            className="text-[#1D4ED8] hover:underline cursor-pointer"
                          >
                            Edit
                          </button>
                          <button
                            type="button"
                            onClick={() => deletePersonalNote(n.id)}
                            className="text-rose-600 hover:underline cursor-pointer"
                          >
                            Delete
                          </button>
                        </div>
                      </li>
                    ))}
                  </ul>
                )}

                <div className="pt-3 border-t border-current/10 space-y-2">
                  <h3 className="font-mono text-xs font-semibold uppercase tracking-wider opacity-80">
                    Saved Highlights ({highlights.length})
                  </h3>
                  {highlights.length === 0 ? (
                    <p className={`text-xs ${themeClasses.mutedText}`}>
                      Select text on any page or click “Highlight” beside a paragraph to save key passages.
                    </p>
                  ) : (
                    <ul className="space-y-2">
                      {highlights.map((h) => (
                        <li
                          key={h.id}
                          className={`rounded-lg border p-2.5 text-xs flex items-start justify-between gap-2 ${themeClasses.subtleSurface}`}
                        >
                          <div>
                            <button
                              type="button"
                              onClick={() => {
                                goToPage(h.pageNumber);
                                setIsMobileDrawerOpen(false);
                              }}
                              className="font-mono text-[11px] font-semibold text-[#1D4ED8] hover:underline cursor-pointer"
                            >
                              Page {h.pageNumber} · {h.sectionTitle} →
                            </button>
                            <p className="mt-1 text-xs leading-snug">“{h.text}”</p>
                          </div>
                          <button
                            type="button"
                            onClick={() => removeHighlight(h.id)}
                            aria-label="Remove highlight"
                            className="font-mono text-xs opacity-65 hover:opacity-100 cursor-pointer px-1"
                          >
                            ✕
                          </button>
                        </li>
                      ))}
                    </ul>
                  )}
                </div>

                {/* Device-Local Storage Privacy Notice */}
                <div className="rounded-lg border border-[#1D4ED8]/30 bg-[#1D4ED8]/5 p-3 text-[11px] leading-relaxed">
                  <p className="font-mono font-semibold text-[#1D4ED8] mb-0.5">
                    Device-Local Privacy Notice
                  </p>
                  <p className={themeClasses.mutedText}>
                    Your bookmarks, highlights, personal notes, and reading progress are saved locally in this browser’s <code>localStorage</code> without an account and are never transmitted to a shared public server.
                  </p>
                </div>
              </div>
            )}

            {/* PANEL 5: 170-PAGE AUTHORITATIVE PDF VERIFICATION REPORT & 43-TOC LINK AUDIT (Requirement §8) */}
            {activeSidebarPanel === 'verification' && (
              <div className="space-y-3 text-xs max-h-[580px] overflow-y-auto pr-1">
                <div className="rounded-lg border border-emerald-500/40 bg-emerald-500/10 p-3">
                  <p className="font-mono text-xs font-bold text-emerald-700 dark:text-emerald-300">
                    ✓ All {verificationReport.totalPagesPresent} / {verificationReport.totalPagesExpected} PDF Pages &amp; {verificationReport.tocLinkVerifications.length} Contents Links Verified (PASS)
                  </p>
                  <p className="mt-1 text-[11px] opacity-85">
                    Unified authoritative manifest shared by both the 3D hardcover book and <code>/book/read</code>.
                  </p>
                </div>

                <div className="grid grid-cols-2 gap-2 font-mono text-[11px]">
                  <div className={`rounded-lg border p-2.5 ${themeClasses.subtleSurface}`}>
                    <span className="block opacity-70">Total Pages</span>
                    <strong className="text-sm">{verificationReport.totalPagesPresent} / 170 PASS</strong>
                  </div>
                  <div className={`rounded-lg border p-2.5 ${themeClasses.subtleSurface}`}>
                    <span className="block opacity-70">TOC Links Verified</span>
                    <strong className="text-sm">
                      {verificationReport.tocLinkVerifications.filter((t) => t.status === 'PASS').length} / {verificationReport.tocLinkVerifications.length} PASS
                    </strong>
                  </div>
                  <div className={`rounded-lg border p-2.5 ${themeClasses.subtleSurface}`}>
                    <span className="block opacity-70">Visual Plates</span>
                    <strong className="text-sm">{verificationReport.visualFigurePagesCount} pages</strong>
                  </div>
                  <div className={`rounded-lg border p-2.5 ${themeClasses.subtleSurface}`}>
                    <span className="block opacity-70">Python Code Pages</span>
                    <strong className="text-sm">{verificationReport.codePagesCount} pages</strong>
                  </div>
                </div>

                {/* 43 Table of Contents Link Audit */}
                <div className="pt-1 space-y-1.5">
                  <h3 className="font-mono text-[11px] font-semibold uppercase tracking-wider opacity-80">
                    Table of Contents Links (Pages 2–4 · {verificationReport.tocLinkVerifications.length} Entries)
                  </h3>
                  <div className="max-h-48 overflow-y-auto space-y-1 pr-1 border rounded-lg p-1.5 border-current/10">
                    {verificationReport.tocLinkVerifications.map((tocRow, idx) => (
                      <button
                        key={`${tocRow.sourceTocPage}-${tocRow.targetPage}-${idx}`}
                        type="button"
                        onClick={() => {
                          goToPage(tocRow.targetPage);
                          setIsMobileDrawerOpen(false);
                        }}
                        className={`w-full text-left rounded p-1.5 text-[11px] flex items-center justify-between gap-2 hover:bg-black/5 cursor-pointer ${themeClasses.subtleSurface}`}
                      >
                        <span className="truncate">
                          <strong className="font-mono text-[10px] opacity-70">
                            [TOC p.{tocRow.sourceTocPage}]
                          </strong>{' '}
                          {tocRow.entryTitle}
                        </span>
                        <span className="font-mono text-[10px] font-semibold text-emerald-600 shrink-0">
                          p.{tocRow.targetPage} · {tocRow.status}
                        </span>
                      </button>
                    ))}
                  </div>
                </div>

                {/* All 170 Page-by-Page Audit Table */}
                <div className="pt-1 space-y-1.5">
                  <div className="flex items-center justify-between">
                    <h3 className="font-mono text-[11px] font-semibold uppercase tracking-wider opacity-80">
                      170-Page Verification Index (1–170)
                    </h3>
                    <span className="font-mono text-[10px] text-emerald-600 font-semibold">
                      170/170 PASS
                    </span>
                  </div>
                  <input
                    type="search"
                    value={auditPageFilter}
                    onChange={(e) => setAuditPageFilter(e.target.value)}
                    placeholder="Filter 170-page audit by page # or heading..."
                    className={`w-full rounded-lg border px-2.5 py-1 text-[11px] ${themeClasses.subtleSurface}`}
                  />
                  <div className="max-h-60 overflow-y-auto space-y-1 pr-1 border rounded-lg p-1.5 border-current/10">
                    {filteredAuditRows.map((row) => (
                      <button
                        key={row.pageNumber}
                        type="button"
                        onClick={() => {
                          goToPage(row.pageNumber);
                          setIsMobileDrawerOpen(false);
                        }}
                        className={`w-full text-left rounded p-1.5 text-[11px] flex items-center justify-between gap-2 hover:bg-black/5 cursor-pointer ${
                          row.pageNumber === currentPage
                            ? 'bg-[#1D4ED8]/15 border border-[#1D4ED8]'
                            : themeClasses.subtleSurface
                        }`}
                      >
                        <div className="min-w-0">
                          <span className="font-mono text-[10px] font-semibold text-[#1D4ED8]">
                            PDF p.{row.pageNumber} (idx {row.zeroBasedIndex})
                          </span>
                          <span className="block truncate font-serif">{row.exactHeading}</span>
                        </div>
                        <span className="font-mono text-[10px] font-bold text-emerald-600 shrink-0">
                          {row.status}
                        </span>
                      </button>
                    ))}
                  </div>
                </div>
              </div>
            )}
          </aside>

          {/* RIGHT MAIN READING CANVAS (8 cols) */}
          <div className="lg:col-span-8 space-y-5">
            {/* Floating Selection Toolbar when reader selects text on the page */}
            {selectedPassageText && (
              <div
                role="region"
                aria-label="Selected passage actions"
                className="sticky top-16 z-20 rounded-xl bg-[#050914] text-white border border-[#E5A93C] p-3.5 shadow-xl flex flex-wrap items-center justify-between gap-3"
              >
                <div className="min-w-0 flex-1">
                  <span className="block font-mono text-[10px] uppercase tracking-wider text-[#F5C156]">
                    Selected Passage on Page {currentPage}
                  </span>
                  <p className="text-xs text-slate-200 truncate">“{selectedPassageText}”</p>
                </div>
                <div className="flex flex-wrap items-center gap-2 shrink-0">
                  <div className="inline-flex items-center gap-1 bg-white/10 rounded-lg p-1 text-[11px] font-mono">
                    {(['gold', 'azure', 'emerald'] as const).map((col) => (
                      <button
                        key={col}
                        type="button"
                        onClick={() => setHighlightColorChoice(col)}
                        className={`px-2 py-0.5 rounded capitalize cursor-pointer ${
                          highlightColorChoice === col
                            ? 'bg-white text-[#050914] font-semibold'
                            : 'text-slate-300'
                        }`}
                      >
                        {col}
                      </button>
                    ))}
                  </div>
                  <button
                    type="button"
                    onClick={() => addHighlightForPassage(selectedPassageText)}
                    className="px-3 py-1.5 rounded-lg bg-[#E5A93C] text-[#050914] font-mono text-xs font-semibold cursor-pointer"
                  >
                    Highlight Passage
                  </button>
                  <button
                    type="button"
                    onClick={() => openNoteComposer(selectedPassageText)}
                    className="px-3 py-1.5 rounded-lg bg-[#1D4ED8] text-white font-mono text-xs font-semibold cursor-pointer"
                  >
                    + Add Personal Note
                  </button>
                  <button
                    type="button"
                    onClick={() => setSelectedPassageText('')}
                    className="px-2 py-1 text-xs font-mono text-slate-400 hover:text-white cursor-pointer"
                  >
                    Dismiss
                  </button>
                </div>
              </div>
            )}

            {/* Personal Note Composer Modal / Card */}
            {isNoteComposerOpen && (
              <form
                onSubmit={savePersonalNote}
                className={`rounded-xl border-2 border-[#1D4ED8] p-4 sm:p-5 shadow-lg space-y-3 ${themeClasses.pageSurface}`}
              >
                <div className="flex items-center justify-between">
                  <h3 className="font-mono text-xs font-semibold uppercase tracking-wider text-[#1D4ED8]">
                    {editingNoteId ? 'Edit Personal Note' : `New Personal Note · Page ${currentPage}`}
                  </h3>
                  <button
                    type="button"
                    onClick={() => setIsNoteComposerOpen(false)}
                    className="font-mono text-xs opacity-70 hover:opacity-100 cursor-pointer"
                  >
                    Cancel ✕
                  </button>
                </div>
                <blockquote className="text-xs italic opacity-80 border-l-2 border-[#E5A93C] pl-2.5">
                  “{noteComposerPassage}”
                </blockquote>
                <div>
                  <label htmlFor="reader-personal-note-input" className="sr-only">
                    Personal note text
                  </label>
                  <textarea
                    id="reader-personal-note-input"
                    rows={3}
                    value={noteDraftText}
                    onChange={(e) => setNoteDraftText(e.target.value)}
                    placeholder="Write your note, verification check, or question for this passage..."
                    required
                    className={`w-full rounded-lg border p-3 text-sm ${themeClasses.subtleSurface} focus:outline-none focus:border-[#1D4ED8]`}
                  />
                </div>
                <div className="flex items-center justify-between gap-2">
                  <span className={`font-mono text-[11px] ${themeClasses.mutedText}`}>
                    Saved locally in your browser (device-specific).
                  </span>
                  <button
                    type="submit"
                    className="px-4 py-2 rounded-lg bg-[#1D4ED8] hover:bg-[#1E40AF] text-white font-mono text-xs font-semibold cursor-pointer"
                  >
                    Save Note
                  </button>
                </div>
              </form>
            )}

            {/* PAGE SHEET CONTAINER */}
            <article
              ref={readingSheetRef}
              onMouseUp={handleReadingCanvasMouseUp}
              aria-label={`Book Page ${currentPage} of ${TOTAL_BOOK_PAGES}`}
              className={`relative rounded-2xl border p-2.5 sm:p-8 shadow-sm transition-colors ${themeClasses.pageSurface}`}
            >
              {/* Compact Page Running Header: Route Group, Printed Page Reference, View Mode Switcher */}
              <div className="flex flex-wrap items-center justify-between gap-2 pb-3 mb-4 border-b border-current/10">
                <div className="min-w-0">
                  <span className="block font-mono text-[11px] font-semibold uppercase tracking-wider text-[#1D4ED8] truncate">
                    {pageRecord.routeGroup} · {pageRecord.sectionTitle}
                  </span>
                </div>

                {/* Page View Mode Switcher: Original PDF Page (Default) | PDF + Interactive Text | Side-by-Side */}
                <div className="flex flex-wrap items-center gap-1.5">
                  <div
                    role="group"
                    aria-label="Page display mode"
                    className={`flex flex-wrap gap-0.5 rounded-lg border p-0.5 text-[11px] font-mono ${themeClasses.subtleSurface}`}
                  >
                    <button
                      type="button"
                      onClick={() => setDisplayMode('facsimile')}
                      className={`px-2 py-1 rounded cursor-pointer whitespace-nowrap ${
                        displayMode === 'facsimile'
                          ? 'bg-[#1D4ED8] text-white font-semibold'
                          : 'opacity-80 hover:opacity-100'
                      }`}
                    >
                      Original PDF Page
                    </button>
                    <button
                      type="button"
                      onClick={() => setDisplayMode('reflow')}
                      className={`px-2 py-1 rounded cursor-pointer whitespace-nowrap ${
                        displayMode === 'reflow'
                          ? 'bg-[#1D4ED8] text-white font-semibold'
                          : 'opacity-80 hover:opacity-100'
                      }`}
                    >
                      PDF + Text &amp; Code
                    </button>
                    <button
                      type="button"
                      onClick={() => setDisplayMode('split')}
                      className={`hidden xl:inline-block px-2 py-1 rounded cursor-pointer whitespace-nowrap ${
                        displayMode === 'split'
                          ? 'bg-[#1D4ED8] text-white font-semibold'
                          : 'opacity-80 hover:opacity-100'
                      }`}
                    >
                      Side-by-Side
                    </button>
                  </div>

                  <button
                    type="button"
                    onClick={() => openNoteComposer(selectedPassageText)}
                    className={`px-2.5 py-1 rounded-lg border text-[11px] font-mono cursor-pointer whitespace-nowrap ${themeClasses.subtleSurface} hover:border-[#1D4ED8]`}
                  >
                    + Note
                  </button>
                </div>
              </div>

              {/* PAGE CONTENT BODY: Original PDF Page Viewer with Strictly One Pair of Outer-Edge Arrows */}
              <div
                className={
                  displayMode === 'split'
                    ? 'grid grid-cols-1 xl:grid-cols-12 gap-6 items-start'
                    : 'space-y-6'
                }
              >
                {/* ORIGINAL AUTHORITATIVE PDF PAGE RENDERING
                    Strictly One Pair of Page-Turning Arrows (Left: Previous Page, Right: Next Page),
                    positioned neatly along the outer edges of the actual PDF page, vertically centred,
                    never overlapping the original PDF artwork or embedded illustrations. */}
                <figure
                  ref={pdfFigureRef}
                  className={`${
                    displayMode === 'split'
                      ? 'xl:col-span-6'
                      : 'max-w-2xl mx-auto'
                  } space-y-2`}
                >
                  {/* Flex row: [Left Arrow] — [Centred Original PDF Page] — [Right Arrow] */}
                  <div className="flex items-center justify-center gap-1.5 sm:gap-3.5">
                    {/* Single Left Arrow: Previous Page (Outer left edge of the actual PDF page, vertically centred) */}
                    <button
                      type="button"
                      data-testid="pdf-page-left-prev-btn"
                      onClick={handlePdfFigurePreviousPage}
                      disabled={currentPage <= 1}
                      aria-label={
                        currentPage > 1
                          ? `Previous page (Page ${currentPage - 1} of ${TOTAL_BOOK_PAGES})`
                          : 'Previous page (at first page)'
                      }
                      title={
                        currentPage > 1
                          ? `Previous Page (p. ${currentPage - 1})`
                          : 'First page'
                      }
                      className={`shrink-0 group inline-flex items-center justify-center w-10 h-10 sm:w-11 sm:h-11 min-w-[40px] min-h-[40px] sm:min-w-[44px] sm:min-h-[44px] rounded-full border shadow-sm transition-all cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#1D4ED8] focus-visible:ring-offset-2 disabled:opacity-25 disabled:pointer-events-none ${
                        theme === 'dark'
                          ? 'bg-[#081022] border-white/25 text-slate-100 hover:border-[#38BDF8] hover:text-[#38BDF8] hover:bg-[#0B162C]'
                          : theme === 'light'
                          ? 'bg-white border-[#CBD5E1] text-[#0F172A] hover:border-[#1D4ED8] hover:text-[#1D4ED8]'
                          : 'bg-[#FAF6EE] border-[#D6C9B3] text-[#1C1917] hover:border-[#1D4ED8] hover:text-[#1D4ED8] hover:bg-white'
                      }`}
                    >
                      <svg
                        className="w-5 h-5 transition-transform group-hover:-translate-x-0.5"
                        viewBox="0 0 24 24"
                        fill="none"
                        stroke="currentColor"
                        strokeWidth="2.1"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        aria-hidden="true"
                      >
                        <path d="m15 18-6-6 6-6" />
                      </svg>
                    </button>

                    {/* Actual Centred Original PDF Page */}
                    <div className="relative flex-1 min-w-0 rounded-xl overflow-hidden border border-current/20 bg-white shadow-md">
                      <img
                        src={pageRecord.pageImageUrl}
                        alt={`Original PDF rendering of Page ${currentPage} (${pageRecord.sectionTitle}) from The Foundations of Modern AI`}
                        loading="eager"
                        className="w-full h-auto object-contain block select-none"
                      />
                      {/* Interactive Clickable Hotspots on Original Rendered PDF Contents & Route Pages (Pages 2, 3, 4, 10) */}
                      {pageRecord.pageHotspots && pageRecord.pageHotspots.length > 0 && (
                        <div className="absolute inset-0">
                          {pageRecord.pageHotspots.map((hs, hsIdx) => (
                            <button
                              key={`${hs.targetPage}-${hsIdx}`}
                              type="button"
                              onClick={() => goToPage(hs.targetPage, 'in-place')}
                              title={`Jump to ${hs.label} (Page ${hs.targetPage})`}
                              aria-label={`Jump to ${hs.label} on Page ${hs.targetPage}`}
                              style={{
                                top: `${hs.topPct}%`,
                                height: `${Math.max(2.1, hs.bottomPct - hs.topPct)}%`,
                                left: `${hs.leftPct}%`,
                                width: `${hs.widthPct}%`
                              }}
                              className="group/hs absolute rounded-xs bg-[#1D4ED8]/0 hover:bg-[#1D4ED8]/15 focus:bg-[#1D4ED8]/20 border border-transparent hover:border-[#1D4ED8]/60 transition-colors cursor-pointer flex items-center justify-end pr-1"
                            >
                              <span className="opacity-0 group-hover/hs:opacity-100 px-1.5 py-0.5 rounded bg-[#050914]/90 text-white font-mono text-[9px] font-semibold shadow-sm whitespace-nowrap">
                                Go to p. {hs.targetPage} →
                              </span>
                            </button>
                          ))}
                        </div>
                      )}
                    </div>

                    {/* Single Right Arrow: Next Page (Outer right edge of the actual PDF page, vertically centred) */}
                    <button
                      type="button"
                      data-testid="pdf-page-right-next-btn"
                      onClick={handlePdfFigureNextPage}
                      disabled={currentPage >= TOTAL_BOOK_PAGES}
                      aria-label={
                        currentPage < TOTAL_BOOK_PAGES
                          ? `Next page (Page ${currentPage + 1} of ${TOTAL_BOOK_PAGES})`
                          : 'Next page (at final page)'
                      }
                      title={
                        currentPage < TOTAL_BOOK_PAGES
                          ? `Next Page (p. ${currentPage + 1})`
                          : 'Final page'
                      }
                      className={`shrink-0 group inline-flex items-center justify-center w-10 h-10 sm:w-11 sm:h-11 min-w-[40px] min-h-[40px] sm:min-w-[44px] sm:min-h-[44px] rounded-full border shadow-sm transition-all cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#1D4ED8] focus-visible:ring-offset-2 disabled:opacity-25 disabled:pointer-events-none ${
                        theme === 'dark'
                          ? 'bg-[#081022] border-white/25 text-slate-100 hover:border-[#38BDF8] hover:text-[#38BDF8] hover:bg-[#0B162C]'
                          : theme === 'light'
                          ? 'bg-white border-[#CBD5E1] text-[#0F172A] hover:border-[#1D4ED8] hover:text-[#1D4ED8]'
                          : 'bg-[#FAF6EE] border-[#D6C9B3] text-[#1C1917] hover:border-[#1D4ED8] hover:text-[#1D4ED8] hover:bg-white'
                      }`}
                    >
                      <svg
                        className="w-5 h-5 transition-transform group-hover:translate-x-0.5"
                        viewBox="0 0 24 24"
                        fill="none"
                        stroke="currentColor"
                        strokeWidth="2.1"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        aria-hidden="true"
                      >
                        <path d="m9 18 6-6-6-6" />
                      </svg>
                    </button>
                  </div>

                  <figcaption className={`font-mono text-[11px] text-center ${themeClasses.mutedText}`}>
                    {pageRecord.printedPageLabel} of {TOTAL_BOOK_PAGES} · Faithfully rendered from the December 2026 PDF edition
                    {pageRecord.pageHotspots && pageRecord.pageHotspots.length > 0
                      ? ' · Click any entry on the page image to jump directly'
                      : ''}
                  </figcaption>
                </figure>

                {/* OPTIONAL REFLOWABLE ACCESSIBLE HTML & COPYABLE PYTHON 3.12.8 CODE COLUMN (Zero duplicate arrows) */}
                {displayMode !== 'facsimile' && (
                  <div
                    className={`px-2 sm:px-6 ${
                      displayMode === 'split'
                        ? 'xl:col-span-6'
                        : 'max-w-[68ch] mx-auto pt-5 border-t border-current/10'
                    } ${textScaleClasses} space-y-4`}
                  >
                    {/* Render every structured block on this page */}
                    {pageRecord.blocks.map((block: BookPageBlock, idx: number) => {
                      if (block.type === 'heading') {
                        return (
                          <h2
                            key={idx}
                            className={`font-serif text-2xl sm:text-3xl font-bold tracking-tight pt-1 pb-2 ${themeClasses.headingText}`}
                          >
                            {renderTextWithHighlights(block.text)}
                          </h2>
                        );
                      }

                      if (block.type === 'subheading') {
                        return (
                          <h3
                            key={idx}
                            className={`font-serif text-xl sm:text-2xl font-bold pt-4 pb-1 ${themeClasses.headingText}`}
                          >
                            {renderTextWithHighlights(block.text)}
                          </h3>
                        );
                      }

                      if (block.type === 'toc-entry') {
                        return (
                          <button
                            key={idx}
                            type="button"
                            onClick={() => block.targetPage && goToPage(block.targetPage, 'in-place')}
                            className="group w-full text-left flex items-baseline justify-between gap-3 py-2 px-3 -mx-3 rounded-lg border border-transparent hover:border-[#1D4ED8]/35 hover:bg-[#1D4ED8]/[0.06] border-b-current/15 transition-colors cursor-pointer"
                          >
                            <span className="font-serif font-medium group-hover:text-[#1D4ED8] group-hover:underline">
                              {renderTextWithHighlights(block.text)}
                            </span>
                            {block.targetPage && (
                              <span className="font-mono text-xs font-semibold text-[#1D4ED8] group-hover:translate-x-0.5 transition-transform shrink-0">
                                Page {block.targetPage} →
                              </span>
                            )}
                          </button>
                        );
                      }

                      if (block.type === 'notice-line') {
                        return (
                          <div
                            key={idx}
                            className={`rounded-lg border px-4 py-2.5 font-mono text-xs sm:text-sm flex items-start justify-between gap-3 ${themeClasses.subtleSurface}`}
                          >
                            <span>{renderTextWithHighlights(block.text)}</span>
                            <button
                              type="button"
                              onClick={() => addHighlightForPassage(block.text)}
                              title="Highlight this notice line"
                              className="text-[10px] font-mono opacity-60 hover:opacity-100 hover:text-[#1D4ED8] shrink-0 cursor-pointer"
                            >
                              Highlight
                            </button>
                          </div>
                        );
                      }

                      if (block.type === 'bibliography-item') {
                        return (
                          <div
                            key={idx}
                            className={`rounded-lg border p-3.5 text-sm leading-relaxed ${themeClasses.subtleSurface}`}
                          >
                            {renderTextWithHighlights(block.text)}
                          </div>
                        );
                      }

                      if (block.type === 'code') {
                        return (
                          <div
                            key={idx}
                            className={`my-4 rounded-xl border p-4 overflow-x-auto ${themeClasses.codeSurface}`}
                          >
                            <div className="flex items-center justify-between border-b border-white/15 pb-2 mb-3 text-xs font-mono">
                              <span className="text-[#38BDF8] font-semibold">
                                Python 3.12.8 · Standard Library Verification ({pageRecord.printedPageLabel})
                              </span>
                              <button
                                type="button"
                                onClick={() => handleCopyCodeBlock(idx, block.text)}
                                className="px-2.5 py-1 rounded bg-white/10 hover:bg-white/20 text-white text-[11px] cursor-pointer"
                              >
                                {copiedCodeBlockIdx === idx ? '✓ Copied' : 'Copy Code'}
                              </button>
                            </div>
                            <pre className="font-mono text-xs sm:text-sm leading-relaxed overflow-x-auto">
                              <code>{block.text}</code>
                            </pre>
                          </div>
                        );
                      }

                      return (
                        <div key={idx} className="group relative">
                          <p className="font-serif leading-relaxed">
                            {renderTextWithHighlights(block.text)}
                          </p>
                          {block.targetPage && (
                            <div className="mt-1.5">
                              <button
                                type="button"
                                onClick={() => goToPage(block.targetPage!, 'in-place')}
                                className="inline-flex items-center gap-1.5 px-3 py-1 rounded-lg bg-[#1D4ED8]/10 hover:bg-[#1D4ED8] text-[#1D4ED8] hover:text-white font-mono text-xs font-semibold transition-colors cursor-pointer"
                              >
                                <span>Open Page {block.targetPage}</span>
                                <span aria-hidden="true">→</span>
                              </button>
                            </div>
                          )}
                          <div className="mt-1 hidden group-hover:flex items-center gap-3 text-[11px] font-mono opacity-75">
                            <button
                              type="button"
                              onClick={() => addHighlightForPassage(block.text)}
                              className="text-[#1D4ED8] hover:underline cursor-pointer"
                            >
                              Highlight paragraph
                            </button>
                            <button
                              type="button"
                              onClick={() => openNoteComposer(block.text)}
                              className="text-[#1D4ED8] hover:underline cursor-pointer"
                            >
                              + Add note
                            </button>
                          </div>
                        </div>
                      );
                    })}

                    {/* When this page is part of one of the 6 Python Labs (pp. 113–128), also offer the complete unified lab card */}
                    {matchingPythonLab && (
                      <div
                        className={`mt-6 rounded-xl border p-4 sm:p-5 space-y-3 ${themeClasses.subtleSurface}`}
                      >
                        <div className="flex flex-wrap items-center justify-between gap-2">
                          <div>
                            <span className="font-mono text-[11px] font-semibold uppercase tracking-wider text-[#1D4ED8]">
                              Complete Verified Script · {matchingPythonLab.labNumber} ({matchingPythonLab.pdfPages})
                            </span>
                            <h4 className="font-serif text-base font-bold">
                              {matchingPythonLab.title}
                            </h4>
                          </div>
                          <button
                            type="button"
                            onClick={() => handleCopyCodeBlock(900 + currentPage, matchingPythonLab.code)}
                            className="px-3 py-1.5 rounded-lg bg-[#0F172A] text-white font-mono text-xs font-semibold hover:bg-[#1D4ED8] cursor-pointer"
                          >
                            {copiedCodeBlockIdx === 900 + currentPage
                              ? '✓ Copied Complete Lab'
                              : 'Copy Full Python Lab'}
                          </button>
                        </div>
                        <p className="text-xs leading-relaxed opacity-85">
                          {matchingPythonLab.verificationTakeaway}
                        </p>
                      </div>
                    )}
                  </div>
                )}
              </div>

              {/* Active Page Highlights & Personal Notes Footer Strip */}
              {(currentPageHighlights.length > 0 || currentPageNotes.length > 0) && (
                <div className="mt-6 pt-4 border-t border-current/15 space-y-3">
                  <h4 className="font-mono text-xs font-semibold uppercase tracking-wider text-[#1D4ED8]">
                    Your Annotations on Page {currentPage}
                  </h4>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                    {currentPageNotes.map((n) => (
                      <div
                        key={n.id}
                        className={`rounded-lg border p-3 text-xs space-y-1 ${themeClasses.subtleSurface}`}
                      >
                        <div className="flex items-center justify-between font-mono text-[11px]">
                          <span className="font-semibold text-[#1D4ED8]">Personal Note</span>
                          <div className="flex items-center gap-2">
                            <button
                              type="button"
                              onClick={() => openNoteComposer(n.passageText, n)}
                              className="hover:underline cursor-pointer"
                            >
                              Edit
                            </button>
                            <button
                              type="button"
                              onClick={() => deletePersonalNote(n.id)}
                              className="text-rose-600 hover:underline cursor-pointer"
                            >
                              Delete
                            </button>
                          </div>
                        </div>
                        <p className="italic opacity-75 text-[11px]">“{n.passageText}”</p>
                        <p className="font-medium">{n.noteText}</p>
                      </div>
                    ))}
                    {currentPageHighlights.map((h) => (
                      <div
                        key={h.id}
                        className={`rounded-lg border p-3 text-xs flex items-start justify-between gap-2 ${themeClasses.subtleSurface}`}
                      >
                        <div>
                          <span className="block font-mono text-[10px] uppercase tracking-wider text-[#E5A93C] font-semibold">
                            Highlighted Passage
                          </span>
                          <p className="mt-0.5">“{h.text}”</p>
                        </div>
                        <button
                          type="button"
                          onClick={() => removeHighlight(h.id)}
                          className="font-mono text-xs opacity-65 hover:opacity-100 cursor-pointer"
                        >
                          ✕
                        </button>
                      </div>
                    ))}
                  </div>
                </div>
              )}
            </article>

            {/* Bottom Auxiliary Bar: Direct PDF Download & Overview Link */}
            <div
              className={`rounded-xl border p-4 flex flex-wrap items-center justify-between gap-3 text-xs ${themeClasses.pageSurface}`}
            >
              <div>
                <p className="font-serif font-bold">
                  The Foundations of Modern AI · Complete 170-Page Online Edition
                </p>
                <p className={`text-[11px] ${themeClasses.mutedText}`}>
                  Prefer to read offline or print A4 pages? The complete 170-page December 2026 PDF remains available anytime.
                </p>
              </div>
              <div className="flex flex-wrap items-center gap-2">
                <a
                  href={edition.pdfUrl}
                  download="The-Foundations-of-Modern-AI-Raihan-Patel-Dec-2026.pdf"
                  className="px-3.5 py-2 rounded-lg bg-[#0F172A] text-white font-mono text-xs font-semibold hover:bg-[#1D4ED8] transition-colors text-center"
                >
                  Download 170p PDF ({edition.fileSizeLabel})
                </a>
                <button
                  type="button"
                  onClick={() => onNavigate('/ai-library')}
                  className={`px-3.5 py-2 rounded-lg border font-mono text-xs font-semibold cursor-pointer text-center ${themeClasses.subtleSurface} hover:border-[#1D4ED8]`}
                >
                  Book Overview &amp; Interactive Python Sandbox
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
