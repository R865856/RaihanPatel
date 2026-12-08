import React, { useState, useEffect, useMemo } from 'react';
import {
  bookEditions,
  verifiedBookContents,
  bookExcerptChapters as verifiedBookChapters,
  BookExcerptBlock,
  pythonLabResources,
  aiLibraryRoutes
} from '../content/book';
import { brandVisualAssets } from '../content/work';
import { searchBookLibrary } from '../utils/portfolio';
import {
  evaluateInteractiveBookLab,
  DEFAULT_LAB_PARAMS,
  InteractiveLabParams
} from '../utils/liveTelemetry';
import { CheckingEndpointLink } from './BrandMark';

interface BookViewProps {
  editionId?: string;
  initialChapterId?: string;
  onNavigate: (path: string) => void;
}

const PROGRESS_STORAGE_KEY = 'raihan_ai_library_last_chapter_v1';
const BOOKMARKS_STORAGE_KEY = 'raihan_ai_library_bookmarks_v1';
const COMPLETED_STORAGE_KEY = 'raihan_ai_library_completed_chapters_v1';

/**
 * Geometric object-only inline SVG diagrams reproducing the figures from the December 2026 PDF.
 * Rendered on clean High-Craft Light Mode archival paper surfaces.
 */
const BookDiagramSvg: React.FC<{
  diagramId: 'origin-process' | 'verify-notice' | 'request-steps';
  caption?: string;
}> = ({ diagramId, caption }) => {
  const mobileStepsMap: Record<
    'origin-process' | 'verify-notice' | 'request-steps',
    { code: string; title: string; detail: string; highlight?: boolean }[]
  > = {
    'origin-process': [
      { code: '01 · QUESTION', title: 'Public AI Reel', detail: 'Reader replies & real questions' },
      { code: '02 · THREE ROUTES', title: 'First Use, Skill & Foundations', detail: 'Structured entry points' },
      { code: '03 · CHECKING', title: 'Numbered Lines L1–L7', detail: 'Exception & line verification' },
      { code: '04 · PYTHON LABS', title: '6 Verified Scripts', detail: 'Dependency-free Python 3.12.8', highlight: true }
    ],
    'verify-notice': [
      { code: 'SOURCE TEXT (L1–L7)', title: 'Notice Lines & Rules', detail: 'Times · Costs · Step-Free Access' },
      { code: 'AI REPLY', title: 'Cites Line Numbers', detail: 'References exact lines (e.g. L3, L6, L7)' },
      { code: 'HUMAN VERIFICATION', title: 'Confirm Every Detail', detail: 'Check source before acting', highlight: true }
    ],
    'request-steps': [
      { code: '1 · SOURCE & GOAL', title: 'Supply Exact Text', detail: 'Give the model the primary source' },
      { code: '2 · CONSTRAINTS', title: 'Keep Exceptions', detail: 'Require all conditions to remain' },
      { code: '3 · LINE CITATION', title: 'Cite Source Lines', detail: 'Tie every claim to a line number' },
      { code: '4 · CHECK', title: 'Human Decision', detail: 'Verify against original text', highlight: true }
    ]
  };

  const mobileSteps = mobileStepsMap[diagramId];

  return (
    <figure className="my-6 rounded-[6px] border border-[#E2E8F0] bg-[#F8FAFC] p-4 sm:p-5 text-[#0F172A]">
      {/* Mobile Vertical Flow Diagram (below md) */}
      <div className="md:hidden space-y-2" role="group" aria-label={caption || 'Book process diagram'}>
        {mobileSteps.map((step, idx) => (
          <React.Fragment key={step.code}>
            <div
              className={`rounded-lg p-3 border ${
                step.highlight
                  ? 'bg-[#1D4ED8] text-white border-[#1D4ED8]'
                  : 'bg-white text-[#0F172A] border-[#CBD5E1]'
              }`}
            >
              <span
                className={`block font-mono text-[11px] font-semibold ${
                  step.highlight ? 'text-blue-100' : 'text-[#475569]'
                }`}
              >
                {step.code}
              </span>
              <p className="mt-0.5 font-sans text-sm font-bold">{step.title}</p>
              <p
                className={`mt-0.5 text-xs ${
                  step.highlight ? 'text-blue-50' : 'text-[#475569]'
                }`}
              >
                {step.detail}
              </p>
            </div>
            {idx < mobileSteps.length - 1 && (
              <div aria-hidden="true" className="text-center font-mono text-xs text-[#1D4ED8]">
                ↓
              </div>
            )}
          </React.Fragment>
        ))}
      </div>

      {/* Desktop & Tablet Horizontal SVG Diagram (md and up) */}
      {diagramId === 'origin-process' && (
        <svg
          viewBox="0 0 640 120"
          className="hidden md:block w-full h-auto"
          role="img"
          aria-label="Diagram: Four-stage book development process from public question to tested challenges"
        >
          <rect x="10" y="20" width="135" height="75" fill="#FFFFFF" stroke="#0F172A" strokeWidth="1.5" />
          <text x="22" y="45" fill="#475569" fontSize="10" fontFamily="monospace">01 · QUESTION</text>
          <text x="22" y="65" fill="#0F172A" fontSize="12" fontWeight="600">Public AI Reel</text>
          <text x="22" y="82" fill="#475569" fontSize="10">&amp; Reader Replies</text>

          <path d="M145 57H172" stroke="#475569" strokeWidth="2" />
          <rect x="168" y="54" width="6" height="6" fill="#1D4ED8" />

          <rect x="175" y="20" width="135" height="75" fill="#FFFFFF" stroke="#0F172A" strokeWidth="1.5" />
          <text x="187" y="45" fill="#475569" fontSize="10" fontFamily="monospace">02 · THREE ROUTES</text>
          <text x="187" y="65" fill="#0F172A" fontSize="12" fontWeight="600">First Use, Skill</text>
          <text x="187" y="82" fill="#475569" fontSize="10">&amp; Foundations</text>

          <path d="M310 57H337" stroke="#475569" strokeWidth="2" />
          <rect x="333" y="54" width="6" height="6" fill="#1D4ED8" />

          <rect x="340" y="20" width="135" height="75" fill="#FFFFFF" stroke="#0F172A" strokeWidth="1.5" />
          <text x="352" y="45" fill="#475569" fontSize="10" fontFamily="monospace">03 · CHECKING</text>
          <text x="352" y="65" fill="#0F172A" fontSize="12" fontWeight="600">Numbered Lines</text>
          <text x="352" y="82" fill="#475569" fontSize="10">L1–L7 &amp; Exceptions</text>

          <path d="M475 57H502" stroke="#475569" strokeWidth="2" />
          <rect x="498" y="54" width="6" height="6" fill="#1D4ED8" />

          <rect x="505" y="20" width="125" height="75" fill="#1D4ED8" stroke="#1D4ED8" strokeWidth="1.5" />
          <text x="517" y="45" fill="#F8FAFC" fontSize="10" fontFamily="monospace">04 · PYTHON LABS</text>
          <text x="517" y="65" fill="#FFFFFF" fontSize="12" fontWeight="600">6 Verified Scripts</text>
          <text x="517" y="82" fill="#E2E8F0" fontSize="10">Python 3.12.8</text>
        </svg>
      )}

      {diagramId === 'verify-notice' && (
        <svg
          viewBox="0 0 640 120"
          className="hidden md:block w-full h-auto"
          role="img"
          aria-label="Diagram: Line-by-line verification comparing L1-L7 community notice against AI reply"
        >
          <rect x="12" y="18" width="190" height="84" fill="#FFFFFF" stroke="#0F172A" strokeWidth="1.5" />
          <text x="24" y="42" fill="#475569" fontSize="10" fontFamily="monospace">SOURCE TEXT (L1–L7)</text>
          <text x="24" y="62" fill="#0F172A" fontSize="12" fontWeight="600">Notice Lines &amp; Rules</text>
          <text x="24" y="80" fill="#475569" fontSize="10">Times · Costs · Step-Free</text>

          <path d="M202 60H235" stroke="#475569" strokeWidth="2" />
          <rect x="230" y="57" width="6" height="6" fill="#1D4ED8" />

          <rect x="238" y="18" width="175" height="84" fill="#FFFFFF" stroke="#0F172A" strokeWidth="1.5" />
          <text x="250" y="42" fill="#475569" fontSize="10" fontFamily="monospace">AI REPLY</text>
          <text x="250" y="62" fill="#0F172A" fontSize="12" fontWeight="600">Cites Line Numbers</text>
          <text x="250" y="80" fill="#475569" fontSize="10">e.g. L3, L6, L7</text>

          <path d="M413 60H446" stroke="#475569" strokeWidth="2" />
          <rect x="441" y="57" width="6" height="6" fill="#1D4ED8" />

          <rect x="448" y="18" width="180" height="84" fill="#1D4ED8" stroke="#1D4ED8" strokeWidth="1.5" />
          <text x="460" y="42" fill="#F8FAFC" fontSize="10" fontFamily="monospace">HUMAN VERIFICATION</text>
          <text x="460" y="62" fill="#FFFFFF" fontSize="12" fontWeight="600">Confirm Every Detail</text>
          <text x="460" y="80" fill="#E2E8F0" fontSize="10">Before Acting</text>
        </svg>
      )}

      {diagramId === 'request-steps' && (
        <svg
          viewBox="0 0 640 120"
          className="hidden md:block w-full h-auto"
          role="img"
          aria-label="Diagram: Clear request loop — Context, Task, Source Lines, Constraints, and Verification"
        >
          <rect x="12" y="20" width="140" height="80" fill="#FFFFFF" stroke="#0F172A" strokeWidth="1.5" />
          <text x="24" y="45" fill="#475569" fontSize="10" fontFamily="monospace">1 · SOURCE &amp; GOAL</text>
          <text x="24" y="66" fill="#0F172A" fontSize="12" fontWeight="600">Supply Exact Text</text>

          <path d="M152 60H178" stroke="#475569" strokeWidth="2" />

          <rect x="178" y="20" width="140" height="80" fill="#FFFFFF" stroke="#0F172A" strokeWidth="1.5" />
          <text x="190" y="45" fill="#475569" fontSize="10" fontFamily="monospace">2 · CONSTRAINTS</text>
          <text x="190" y="66" fill="#0F172A" fontSize="12" fontWeight="600">Keep Exceptions</text>

          <path d="M318 60H344" stroke="#475569" strokeWidth="2" />

          <rect x="344" y="20" width="140" height="80" fill="#FFFFFF" stroke="#0F172A" strokeWidth="1.5" />
          <text x="356" y="45" fill="#475569" fontSize="10" fontFamily="monospace">3 · LINE CITATION</text>
          <text x="356" y="66" fill="#0F172A" fontSize="12" fontWeight="600">Cite Source Lines</text>

          <path d="M484 60H510" stroke="#475569" strokeWidth="2" />

          <rect x="510" y="20" width="118" height="80" fill="#1D4ED8" stroke="#1D4ED8" strokeWidth="1.5" />
          <text x="522" y="45" fill="#F8FAFC" fontSize="10" fontFamily="monospace">4 · CHECK</text>
          <text x="522" y="66" fill="#FFFFFF" fontSize="12" fontWeight="600">Human Decision</text>
        </svg>
      )}

      {caption && (
        <figcaption className="mt-2.5 font-mono text-xs text-[#475569] leading-relaxed">
          Figure: {caption}
        </figcaption>
      )}
    </figure>
  );
};

const BookBlockRenderer: React.FC<{ block: BookExcerptBlock; darkReader?: boolean }> = ({
  block,
  darkReader = false
}) => {
  switch (block.type) {
    case 'subheading':
      return (
        <h3
          className={`mt-8 mb-3 font-serif text-xl sm:text-2xl font-semibold ${
            darkReader ? 'text-[#F8FAFC]' : 'text-[#0F172A]'
          }`}
        >
          {block.text}
        </h3>
      );
    case 'paragraph':
      return (
        <p
          className={`mb-4 leading-relaxed ${
            darkReader ? 'text-[#E2E8F0]' : 'text-[#1E293B]'
          }`}
        >
          {block.text}
        </p>
      );
    case 'list':
      return (
        <div className="my-4">
          {block.heading && (
            <p
              className={`font-semibold mb-2 ${
                darkReader ? 'text-[#5CE0C3]' : 'text-[#0F172A]'
              }`}
            >
              {block.heading}
            </p>
          )}
          <ul
            className={`list-disc pl-6 space-y-2 ${
              darkReader ? 'text-[#E2E8F0]' : 'text-[#1E293B]'
            }`}
          >
            {block.items?.map((item, idx) => (
              <li key={idx} className="leading-relaxed">
                {item}
              </li>
            ))}
          </ul>
        </div>
      );
    case 'notice-box':
      return (
        <div
          className={`my-6 rounded-[6px] border p-5 ${
            darkReader
              ? 'border-white/20 bg-[#1E293B] text-[#F8FAFC]'
              : 'border-[#E2E8F0] bg-[#F8FAFC] text-[#0F172A]'
          }`}
        >
          {block.heading && (
            <p className="font-mono text-xs font-semibold uppercase tracking-wider text-[#475569] mb-2">
              {block.heading}
            </p>
          )}
          {block.text && <p className="mb-2 text-sm leading-relaxed">{block.text}</p>}
          {block.items && (
            <ul className="space-y-1.5 font-mono text-xs sm:text-sm">
              {block.items.map((line, idx) => (
                <li key={idx}>{line}</li>
              ))}
            </ul>
          )}
        </div>
      );
    case 'dialogue':
      return (
        <div
          className={`my-6 rounded-[6px] border p-5 space-y-4 ${
            darkReader
              ? 'border-white/20 bg-[#1E293B]'
              : 'border-[#E2E8F0] bg-[#F8FAFC]'
          }`}
        >
          {block.dialoguePromptText && (
            <div>
              <p className="font-mono text-xs font-semibold uppercase tracking-wider text-[#475569]">
                {block.dialoguePromptLabel || 'Prompt'}
              </p>
              <p
                className={`mt-1 text-sm whitespace-pre-line ${
                  darkReader ? 'text-[#F8FAFC]' : 'text-[#0F172A]'
                }`}
              >
                {block.dialoguePromptText}
              </p>
            </div>
          )}
          {block.dialogueReplyText && (
            <div className="border-t border-[#E2E8F0] pt-3">
              <p className="font-mono text-xs font-semibold uppercase tracking-wider text-[#1D4ED8]">
                {block.dialogueReplyLabel || 'AI Reply'}
              </p>
              <p
                className={`mt-1 text-sm whitespace-pre-line ${
                  darkReader ? 'text-[#E2E8F0]' : 'text-[#1E293B]'
                }`}
              >
                {block.dialogueReplyText}
              </p>
            </div>
          )}
        </div>
      );
    case 'callout':
      return (
        <aside
          className={`my-6 rounded-[6px] border border-[#E2E8F0] p-5 ${
            darkReader
              ? 'bg-[#1E293B] text-[#F8FAFC]'
              : 'bg-[#F8FAFC] text-[#0F172A]'
          }`}
        >
          {block.heading && (
            <p className="font-mono text-xs font-semibold uppercase tracking-wider text-[#475569] mb-1.5">
              {block.heading}
            </p>
          )}
          {block.text && <p className="text-sm leading-relaxed">{block.text}</p>}
          {block.items && (
            <ul className="mt-2 list-disc pl-5 space-y-1 text-sm">
              {block.items.map((item, i) => (
                <li key={i}>{item}</li>
              ))}
            </ul>
          )}
        </aside>
      );
    case 'code':
      return (
        <div className="my-6 rounded-[6px] bg-[#F8FAFC] text-[#0F172A] border border-[#CBD5E1] p-4 sm:p-5 overflow-x-auto">
          {block.heading && (
            <div className="flex items-center justify-between border-b border-[#E2E8F0] pb-2 mb-3">
              <span className="font-mono text-xs font-semibold uppercase tracking-wider text-[#1D4ED8]">
                {block.heading}
              </span>
              <span className="font-mono text-[0.7rem] text-[#475569]">
                Python 3.12.8 · Standard Library Only
              </span>
            </div>
          )}
          {block.code && (
            <pre className="font-mono text-xs sm:text-sm text-[#0F172A] leading-relaxed overflow-x-auto">
              <code>{block.code}</code>
            </pre>
          )}
          {block.output && (
            <div className="mt-4 border-t border-[#E2E8F0] pt-3">
              <p className="font-mono text-[0.7rem] font-semibold uppercase tracking-wider text-[#475569] mb-1">
                Verified Build Output (Python 3.12.8):
              </p>
              <pre className="font-mono text-xs text-[#1D4ED8] leading-relaxed overflow-x-auto">
                <code>{block.output}</code>
              </pre>
            </div>
          )}
        </div>
      );
    case 'diagram':
      if (!block.diagramId) return null;
      return (
        <BookDiagramSvg
          diagramId={block.diagramId}
          caption={block.diagramCaption}
        />
      );
    default:
      return null;
  }
};

export const BookView: React.FC<BookViewProps> = ({
  initialChapterId,
  onNavigate
}) => {
  const edition = bookEditions[0];

  const [libraryMode, setLibraryMode] = useState<'reader' | 'python-labs' | 'toc' | 'pdf-viewer'>('reader');

  const [activeChapterId, setActiveChapterId] = useState<string>(() => {
    if (initialChapterId && verifiedBookChapters.some((c) => c.id === initialChapterId)) {
      return initialChapterId;
    }
    try {
      const saved = localStorage.getItem(PROGRESS_STORAGE_KEY);
      if (saved && verifiedBookChapters.some((c) => c.id === saved)) {
        return saved;
      }
    } catch {
      // Ignore storage access errors
    }
    return verifiedBookChapters[0].id;
  });

  useEffect(() => {
    if (initialChapterId && verifiedBookChapters.some((c) => c.id === initialChapterId)) {
      setActiveChapterId(initialChapterId);
      setLibraryMode('reader');
    }
  }, [initialChapterId]);

  useEffect(() => {
    try {
      localStorage.setItem(PROGRESS_STORAGE_KEY, activeChapterId);
    } catch {
      // Ignore storage access errors
    }
  }, [activeChapterId]);

  const [bookmarkedChapters, setBookmarkedChapters] = useState<string[]>(() => {
    try {
      const raw = localStorage.getItem(BOOKMARKS_STORAGE_KEY);
      return raw ? JSON.parse(raw) : ['first-ten-minutes', 'six-python-labs'];
    } catch {
      return ['first-ten-minutes', 'six-python-labs'];
    }
  });

  const [completedChapters, setCompletedChapters] = useState<string[]>(() => {
    try {
      const raw = localStorage.getItem(COMPLETED_STORAGE_KEY);
      return raw ? JSON.parse(raw) : [];
    } catch {
      return [];
    }
  });

  // Default to Crisp Paper for Stripe Press / High-Craft Light Mode readability
  const [fontSizeClass, setFontSizeClass] = useState<'text-base' | 'text-lg' | 'text-xl'>('text-lg');
  const [readerTheme, setReaderTheme] = useState<'paper' | 'parchment' | 'midnight'>('paper');

  const [searchQuery, setSearchQuery] = useState('');
  const searchResults = useMemo(() => searchBookLibrary(searchQuery), [searchQuery]);

  const [selectedLabId, setSelectedLabId] = useState<string>(pythonLabResources[0].id);
  const [copiedLabId, setCopiedLabId] = useState<string | null>(null);
  const [labParams, setLabParams] = useState<InteractiveLabParams>(DEFAULT_LAB_PARAMS);

  const liveEvaluation = useMemo(
    () => evaluateInteractiveBookLab(selectedLabId, labParams),
    [selectedLabId, labParams]
  );

  const toggleBookmark = (chapterId: string) => {
    setBookmarkedChapters((prev) => {
      const next = prev.includes(chapterId)
        ? prev.filter((id) => id !== chapterId)
        : [...prev, chapterId];
      try {
        localStorage.setItem(BOOKMARKS_STORAGE_KEY, JSON.stringify(next));
      } catch {
        // Ignore
      }
      return next;
    });
  };

  const toggleCompleted = (chapterId: string) => {
    setCompletedChapters((prev) => {
      const next = prev.includes(chapterId)
        ? prev.filter((id) => id !== chapterId)
        : [...prev, chapterId];
      try {
        localStorage.setItem(COMPLETED_STORAGE_KEY, JSON.stringify(next));
      } catch {
        // Ignore
      }
      return next;
    });
  };

  const handleCopyPythonCode = (labId: string, code: string) => {
    if (navigator.clipboard) {
      navigator.clipboard.writeText(code).catch(() => {});
    }
    setCopiedLabId(labId);
    setTimeout(() => setCopiedLabId(null), 2000);
  };

  const activeChapterIndex = verifiedBookChapters.findIndex((c) => c.id === activeChapterId);
  const activeChapter =
    verifiedBookChapters[activeChapterIndex] || verifiedBookChapters[0];
  const prevChapter =
    activeChapterIndex > 0 ? verifiedBookChapters[activeChapterIndex - 1] : null;
  const nextChapter =
    activeChapterIndex < verifiedBookChapters.length - 1
      ? verifiedBookChapters[activeChapterIndex + 1]
      : null;

  const progressPercentage = Math.round(
    ((activeChapterIndex + 1) / verifiedBookChapters.length) * 100
  );

  return (
    <div className="bg-[#FAF8F5] text-[#0F172A]">
      {/* 1. DIGITAL PUBLISHER MONOGRAPH EXHIBITION MASTHEAD */}
      <section className="relative overflow-hidden bg-[#050914] text-white border-b border-white/10">
        {/* Subtle studio radial illumination */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 overflow-hidden"
        >
          <div className="absolute -top-24 left-1/3 w-[880px] h-[420px] rounded-full bg-[radial-gradient(ellipse_at_center,rgba(56,189,248,0.14)_0%,rgba(229,169,60,0.08)_45%,transparent_75%)]" />
        </div>

        <div className="relative z-10 mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8 lg:py-16">
          {/* Publisher Imprint & Edition Ribbon */}
          <div className="mb-8 pb-4 border-b border-white/10 flex flex-wrap items-center justify-between gap-3 text-xs font-mono text-slate-300">
            <div className="flex flex-wrap items-center gap-x-2.5 gap-y-1">
              <span className="font-semibold text-[#F5C156] uppercase tracking-widest">
                DIGITAL PUBLISHING EDITION
              </span>
              <span aria-hidden="true" className="text-white/25">·</span>
              <span>{edition.editionLine}</span>
              <span aria-hidden="true" className="text-white/25">·</span>
              <span className="text-[#38BDF8]">157 Book Pages (170 PDF Pages)</span>
            </div>
            <div className="flex items-center gap-3">
              <span>Author: <strong className="text-white">{edition.author}</strong></span>
              <span aria-hidden="true" className="text-white/25">·</span>
              <span>Manchester, UK</span>
            </div>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
            {/* Left Column (7 cols): Publication Typography, Synopsis & Primary Actions */}
            <div className="lg:col-span-7 space-y-6">
              <div className="space-y-3">
                <p className="font-mono text-xs font-semibold uppercase tracking-widest text-[#F5C156]">
                  A Practical Guide to Using and Understanding AI
                </p>
                <h1 className="font-serif text-4xl sm:text-5xl lg:text-[3.5rem] font-bold text-white tracking-tight leading-[1.06]">
                  The Foundations of Modern <span className="text-[#38BDF8]">AI</span>
                </h1>
                <p className="font-serif text-xl sm:text-2xl text-slate-100 leading-snug">
                  Use AI with judgement. Understand the ideas behind it.
                </p>
              </div>

              <p className="text-sm sm:text-base text-slate-300 leading-relaxed max-w-2xl">
                {edition.availabilityDisclosure}
              </p>

              {/* Publication Colophon Specification Grid */}
              <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 pt-4 pb-2 border-y border-white/10 text-left">
                <div>
                  <span className="block font-mono text-[10px] uppercase tracking-wider text-slate-400">
                    Pagination
                  </span>
                  <span className="mt-0.5 block font-serif text-base font-bold text-white">
                    157 Book Pages
                  </span>
                  <span className="block font-mono text-[11px] text-[#38BDF8]">
                    170 Complete PDF Pages
                  </span>
                </div>
                <div>
                  <span className="block font-mono text-[10px] uppercase tracking-wider text-slate-400">
                    Literature Base
                  </span>
                  <span className="mt-0.5 block font-serif text-base font-bold text-white">
                    27 Research Works
                  </span>
                  <span className="block font-mono text-[11px] text-[#F5C156]">
                    Plain-English Synthesis
                  </span>
                </div>
                <div>
                  <span className="block font-mono text-[10px] uppercase tracking-wider text-slate-400">
                    Executable Labs
                  </span>
                  <span className="mt-0.5 block font-serif text-base font-bold text-white">
                    6 Python 3.12 Labs
                  </span>
                  <span className="block font-mono text-[11px] text-[#38BDF8]">
                    Standard Library Only
                  </span>
                </div>
                <div>
                  <span className="block font-mono text-[10px] uppercase tracking-wider text-slate-400">
                    Checking Method
                  </span>
                  <span className="mt-0.5 block font-serif text-base font-bold text-white">
                    Lines L1–L7
                  </span>
                  <span className="block font-mono text-[11px] text-[#F5C156]">
                    12-Week Study Plan
                  </span>
                </div>
              </div>

              {/* Primary Book & PDF Controls */}
              <div className="pt-2 flex flex-wrap items-center gap-3">
                <button
                  type="button"
                  onClick={() => onNavigate('/book/read')}
                  className="btn-gold-launch text-sm cursor-pointer"
                >
                  <span>Read All 170 Pages Online</span>
                  <span aria-hidden="true">→</span>
                </button>
                <button
                  type="button"
                  onClick={() => setLibraryMode('python-labs')}
                  className="inline-flex items-center justify-center min-h-[48px] px-5 py-2.5 rounded-full text-xs sm:text-sm font-semibold text-[#38BDF8] border border-[#38BDF8]/45 bg-[#38BDF8]/10 hover:bg-[#38BDF8] hover:text-[#050914] transition-colors cursor-pointer whitespace-nowrap shrink-0"
                >
                  Interactive Python 3.12 Labs
                </button>
                <a
                  href={edition.pdfUrl}
                  download="The-Foundations-of-Modern-AI-Raihan-Patel-Dec-2026.pdf"
                  className="inline-flex items-center justify-center min-h-[48px] px-5 py-2.5 rounded-full text-xs sm:text-sm font-semibold text-white border border-white/25 bg-white/5 hover:bg-white/15 transition-colors whitespace-nowrap shrink-0"
                >
                  Download 170p PDF ({edition.fileSizeLabel})
                </a>
              </div>
            </div>

            {/* Right Column (5 cols): Genuine Front Cover (p. 1) & Back Cover (p. 170) Archival Plates */}
            <aside className="lg:col-span-5 rounded-2xl bg-[#091224]/90 border border-white/15 p-5 sm:p-6 space-y-4 shadow-2xl">
              <div className="flex items-center justify-between border-b border-white/10 pb-3">
                <span className="font-mono text-xs font-semibold uppercase tracking-wider text-[#F5C156]">
                  Genuine Edition Covers (PDF p. 1 &amp; p. 170)
                </span>
                <button
                  type="button"
                  onClick={() => onNavigate('/book/read')}
                  className="font-mono text-[11px] text-[#38BDF8] hover:underline cursor-pointer"
                >
                  Open 170p Reader →
                </button>
              </div>

              <div className="grid grid-cols-2 gap-4 items-start">
                <figure className="space-y-2">
                  <button
                    type="button"
                    onClick={() => onNavigate('/book/read?page=1')}
                    className="block aspect-[1/1.414] w-full rounded-lg overflow-hidden border border-[#38BDF8]/50 bg-[#050914] shadow-lg hover:border-[#F5C156] transition-colors cursor-pointer"
                  >
                    <img
                      src={brandVisualAssets.genuineBookFrontCover}
                      alt="Genuine front cover (Page 1) of The Foundations of Modern AI by Raihan Patel"
                      className="h-full w-full object-cover object-center"
                    />
                  </button>
                  <figcaption className="font-mono text-[11px] text-slate-300 text-center">
                    Front Cover · Page 1
                  </figcaption>
                </figure>

                <figure className="space-y-2">
                  <button
                    type="button"
                    onClick={() => onNavigate('/book/read?page=170')}
                    className="block aspect-[1/1.414] w-full rounded-lg overflow-hidden border border-[#E5A93C]/50 bg-[#050914] shadow-lg hover:border-[#38BDF8] transition-colors cursor-pointer"
                  >
                    <img
                      src={brandVisualAssets.genuineBookBackCover}
                      alt="Genuine back cover (Page 170) of The Foundations of Modern AI: Understand, Try, Check, Repeat"
                      className="h-full w-full object-cover object-center"
                    />
                  </button>
                  <figcaption className="font-mono text-[11px] text-slate-300 text-center">
                    Back Cover · Page 170
                  </figcaption>
                </figure>
              </div>
            </aside>
          </div>

          {/* Three Progressive Reader Routes Bar (From Page 10 of the Book) */}
          <div className="mt-10 pt-8 border-t border-white/10">
            <div className="flex flex-wrap items-center justify-between gap-2 mb-4">
              <span className="font-mono text-xs font-semibold uppercase tracking-widest text-[#38BDF8]">
                Choose Your Reading Route (Page 10)
              </span>
              <span className="font-mono text-xs text-slate-400">
                Select any route to open its starting chapter in the digital reader below
              </span>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              {aiLibraryRoutes.map((route, idx) => (
                <button
                  key={route.id}
                  type="button"
                  onClick={() => {
                    setActiveChapterId(route.recommendedChapters[0]);
                    setLibraryMode('reader');
                  }}
                  className="group text-left p-4 sm:p-5 rounded-xl border border-white/15 bg-[#091224]/80 hover:border-[#E5A93C] hover:bg-[#0D1A33] transition-colors cursor-pointer flex flex-col justify-between gap-3"
                >
                  <div className="space-y-1.5">
                    <div className="flex items-center justify-between font-mono text-xs">
                      <span className="text-[#F5C156] font-semibold">
                        ROUTE 0{idx + 1}
                      </span>
                      <span className="text-[#38BDF8] group-hover:translate-x-0.5 transition-transform">
                        Start Reading →
                      </span>
                    </div>
                    <h2 className="font-serif text-lg font-bold text-white">
                      {route.label}
                    </h2>
                    <p className="text-xs text-slate-300 leading-relaxed">
                      {route.subtitle}
                    </p>
                  </div>
                </button>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* 2. INTERACTIVE AI LIBRARY TOOLBAR (Mode Tabs + Full-Text Search) */}
      <section className="mx-auto max-w-7xl px-4 pt-8 sm:px-6 lg:px-8">
        <div className="rounded-[8px] bg-white border border-[#E2E8F0] p-4 sm:p-6 shadow-2xs">
          <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4">
            {/* Mode Switcher Tabs */}
            <div
              role="tablist"
              aria-label="AI Library Views"
              className="flex flex-wrap gap-2"
            >
              <button
                type="button"
                role="tab"
                aria-selected={libraryMode === 'reader'}
                onClick={() => setLibraryMode('reader')}
                className={`px-4 py-2 text-xs sm:text-sm font-mono uppercase tracking-wider rounded-[6px] border transition-colors cursor-pointer ${
                  libraryMode === 'reader'
                    ? 'bg-[#1D4ED8] text-white border-[#1D4ED8] font-semibold'
                    : 'bg-[#F8FAFC] text-[#0F172A] border-[#E2E8F0] hover:border-[#1D4ED8]'
                }`}
              >
                01 · Chapter Reader (10 Sections)
              </button>
              <button
                type="button"
                role="tab"
                aria-selected={libraryMode === 'python-labs'}
                onClick={() => setLibraryMode('python-labs')}
                className={`px-4 py-2 text-xs sm:text-sm font-mono uppercase tracking-wider rounded-[6px] border transition-colors cursor-pointer ${
                  libraryMode === 'python-labs'
                    ? 'bg-[#1D4ED8] text-white border-[#1D4ED8] font-semibold'
                    : 'bg-[#F8FAFC] text-[#0F172A] border-[#E2E8F0] hover:border-[#1D4ED8]'
                }`}
              >
                02 · Interactive Python 3.12 Labs
              </button>
              <button
                type="button"
                role="tab"
                aria-selected={libraryMode === 'toc'}
                onClick={() => setLibraryMode('toc')}
                className={`px-4 py-2 text-xs sm:text-sm font-mono uppercase tracking-wider rounded-[6px] border transition-colors cursor-pointer ${
                  libraryMode === 'toc'
                    ? 'bg-[#1D4ED8] text-white border-[#1D4ED8] font-semibold'
                    : 'bg-[#F8FAFC] text-[#0F172A] border-[#E2E8F0] hover:border-[#1D4ED8]'
                }`}
              >
                03 · Verified Contents (157p)
              </button>
              <button
                type="button"
                role="tab"
                aria-selected={libraryMode === 'pdf-viewer'}
                onClick={() => setLibraryMode('pdf-viewer')}
                className={`px-4 py-2 text-xs sm:text-sm font-mono uppercase tracking-wider rounded-[6px] border transition-colors cursor-pointer ${
                  libraryMode === 'pdf-viewer'
                    ? 'bg-[#1D4ED8] text-white border-[#1D4ED8] font-semibold'
                    : 'bg-[#F8FAFC] text-[#0F172A] border-[#E2E8F0] hover:border-[#1D4ED8]'
                }`}
              >
                04 · Inline PDF Document
              </button>
            </div>

            {/* Full-Text Search Box */}
            <div className="relative w-full lg:w-80 shrink-0">
              <label htmlFor="ai-library-search" className="sr-only">
                Search chapters, notices, and Python labs
              </label>
              <input
                id="ai-library-search"
                type="search"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Search chapters, L1–L7 notices, or labs..."
                className="w-full rounded-[6px] border border-[#CBD5E1] bg-[#F8FAFC] px-3.5 py-2 text-sm text-[#0F172A] placeholder-[#64748B] focus:border-[#1D4ED8] focus:bg-white focus:outline-none"
              />
              {searchQuery && (
                <button
                  type="button"
                  onClick={() => setSearchQuery('')}
                  className="absolute right-2.5 top-2 text-xs font-mono font-semibold text-[#475569] hover:text-[#0F172A]"
                >
                  Clear
                </button>
              )}
            </div>
          </div>

          {/* Live Search Results Panel */}
          {searchQuery.trim().length >= 2 && (
            <div className="mt-4 border-t border-[#E2E8F0] pt-4">
              <p className="font-mono text-xs font-semibold uppercase tracking-wider text-[#1D4ED8]">
                Search Results for “{searchQuery}” ({searchResults.length} matches)
              </p>
              {searchResults.length === 0 ? (
                <p className="mt-2 text-sm text-[#475569]">
                  No matches found in the online chapters or Python labs. Try terms like “porch”, “Notice B”, “gradient”, “residual”, or “L1”.
                </p>
              ) : (
                <ul className="mt-2 grid grid-cols-1 md:grid-cols-2 gap-2.5">
                  {searchResults.map((hit, index) => (
                    <li
                      key={`${hit.chapterId}-${index}`}
                      className="rounded-[6px] border border-[#E2E8F0] bg-[#F8FAFC] p-3 text-xs"
                    >
                      <div className="flex items-center justify-between font-mono text-[#475569] font-semibold">
                        <span>{hit.chapterTitle}</span>
                        <span>{hit.pdfPages}</span>
                      </div>
                      <p className="mt-1 text-[#0F172A] line-clamp-2">
                        {hit.snippet}
                      </p>
                      <button
                        type="button"
                        onClick={() => {
                          if (hit.kind === 'lab') {
                            setLibraryMode('python-labs');
                          } else {
                            setActiveChapterId(hit.chapterId);
                            setLibraryMode('reader');
                          }
                          setSearchQuery('');
                        }}
                        className="mt-2 font-mono text-xs font-semibold text-[#1D4ED8] hover:underline"
                      >
                        Jump to {hit.kind === 'lab' ? 'Python Lab' : 'Chapter'} →
                      </button>
                    </li>
                  ))}
                </ul>
              )}
            </div>
          )}
        </div>
      </section>

      {/* 3A. MODE 01: REFLOWABLE CHAPTER READER */}
      {libraryMode === 'reader' && (
        <section
          aria-label="Reflowable book reader"
          className="mx-auto max-w-7xl px-4 py-8 sm:px-6 lg:px-8"
        >
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
            {/* Left Sidebar: Chapter Navigator, Progress & Bookmarks */}
            <aside className="lg:col-span-4 space-y-6">
              <div className="rounded-[8px] bg-white border border-[#E2E8F0] p-5 shadow-2xs">
                <div className="flex items-center justify-between">
                  <h2 className="font-mono text-xs font-semibold uppercase tracking-wider text-[#475569]">
                    10 Verbatim Online Sections
                  </h2>
                  <span className="font-mono text-xs font-semibold text-[#1D4ED8]">
                    {completedChapters.length}/10 Marked Read
                  </span>
                </div>

                {/* Progress Bar */}
                <div className="mt-3">
                  <div className="flex justify-between text-xs font-mono text-[#475569] mb-1">
                    <span>Section {activeChapterIndex + 1} of {verifiedBookChapters.length}</span>
                    <span>{progressPercentage}% position</span>
                  </div>
                  <div className="h-2 w-full rounded-full bg-[#F8FAFC] overflow-hidden border border-[#E2E8F0]">
                    <div
                      className="h-full bg-[#1D4ED8] transition-all"
                      style={{ width: `${progressPercentage}%` }}
                    />
                  </div>
                </div>

                <nav aria-label="Book chapters" className="mt-4 space-y-1.5">
                  {verifiedBookChapters.map((chap, idx) => {
                    const isCurrent = chap.id === activeChapter.id;
                    const isBookmarked = bookmarkedChapters.includes(chap.id);
                    const isDone = completedChapters.includes(chap.id);
                    return (
                      <button
                        key={chap.id}
                        type="button"
                        onClick={() => setActiveChapterId(chap.id)}
                        className={`w-full text-left px-3 py-2.5 rounded-[6px] text-xs sm:text-sm border transition-colors flex items-start justify-between gap-2 cursor-pointer ${
                          isCurrent
                            ? 'bg-[#1D4ED8] text-white border-[#1D4ED8] font-semibold'
                            : 'bg-[#F8FAFC] text-[#0F172A] border-[#E2E8F0] hover:border-[#1D4ED8]'
                        }`}
                      >
                        <div>
                          <span
                            className={`font-mono text-[0.7rem] block ${
                              isCurrent ? 'text-[#E2E8F0]' : 'text-[#475569]'
                            }`}
                          >
                            {String(idx + 1).padStart(2, '0')} · {chap.pdfPages}
                          </span>
                          <span>{chap.title}</span>
                        </div>
                        <div className="flex items-center gap-1 shrink-0 font-mono text-xs">
                          {isBookmarked && (
                            <span title="Bookmarked" className={isCurrent ? 'text-white' : 'text-[#475569]'}>
                              ★
                            </span>
                          )}
                          {isDone && (
                            <span title="Completed" className={isCurrent ? 'text-white' : 'text-[#1D4ED8]'}>
                              ✓
                            </span>
                          )}
                        </div>
                      </button>
                    );
                  })}
                </nav>
              </div>

              {/* Saved Bookmarks Panel */}
              <div className="rounded-[8px] bg-white border border-[#E2E8F0] p-5 shadow-2xs">
                <h3 className="font-mono text-xs font-semibold uppercase tracking-wider text-[#475569]">
                  Saved Bookmarks ({bookmarkedChapters.length})
                </h3>
                {bookmarkedChapters.length === 0 ? (
                  <p className="mt-2 text-xs text-[#475569]">
                    Click “Bookmark” inside the reader to save key passages for quick reference.
                  </p>
                ) : (
                  <ul className="mt-2.5 space-y-1.5 text-xs">
                    {bookmarkedChapters.map((bmId) => {
                      const chap = verifiedBookChapters.find((c) => c.id === bmId);
                      if (!chap) return null;
                      return (
                        <li key={bmId} className="flex items-center justify-between gap-2">
                          <button
                            type="button"
                            onClick={() => setActiveChapterId(chap.id)}
                            className="text-left font-medium text-[#1D4ED8] hover:underline"
                          >
                            ★ {chap.title} ({chap.pdfPages})
                          </button>
                          <button
                            type="button"
                            onClick={() => toggleBookmark(chap.id)}
                            className="text-[#475569] hover:text-[#0F172A]"
                            aria-label={`Remove bookmark for ${chap.title}`}
                          >
                            ✕
                          </button>
                        </li>
                      );
                    })}
                  </ul>
                )}
              </div>
            </aside>

            {/* Right Main Reading Canvas (60–70ch measure) */}
            <div className="lg:col-span-8">
              <article
                id={`chapter-${activeChapter.id}`}
                className={`rounded-[8px] border p-6 sm:p-10 transition-colors shadow-xs ${
                  readerTheme === 'midnight'
                    ? 'bg-[#0F172A] text-[#F8FAFC] border-[#334155]'
                    : readerTheme === 'parchment'
                    ? 'bg-[#F8FAFC] text-[#0F172A] border-[#E2E8F0]'
                    : 'bg-white text-[#0F172A] border-[#E2E8F0]'
                }`}
              >
                {/* Reader Controls Bar */}
                <div className="flex flex-wrap items-center justify-between gap-3 border-b border-[#E2E8F0] pb-4 mb-6">
                  <div className="flex flex-wrap items-center gap-2">
                    <span className="font-mono text-xs font-semibold uppercase tracking-wider text-[#475569]">
                      {activeChapter.routeKicker} · {activeChapter.pdfPages}
                    </span>
                  </div>

                  <div className="flex flex-wrap items-center gap-2">
                    {/* Font Size Controls */}
                    <div className="inline-flex rounded-[4px] overflow-hidden border border-[#CBD5E1]">
                      <button
                        type="button"
                        onClick={() => setFontSizeClass('text-base')}
                        className={`px-2.5 py-1 text-xs font-mono ${
                          fontSizeClass === 'text-base'
                            ? 'bg-[#1D4ED8] text-white font-bold'
                            : ''
                        }`}
                        aria-label="Standard text size"
                      >
                        A
                      </button>
                      <button
                        type="button"
                        onClick={() => setFontSizeClass('text-lg')}
                        className={`px-2.5 py-1 text-xs font-mono ${
                          fontSizeClass === 'text-lg'
                            ? 'bg-[#1D4ED8] text-white font-bold'
                            : ''
                        }`}
                        aria-label="Comfortable text size"
                      >
                        A+
                      </button>
                      <button
                        type="button"
                        onClick={() => setFontSizeClass('text-xl')}
                        className={`px-2.5 py-1 text-xs font-mono ${
                          fontSizeClass === 'text-xl'
                            ? 'bg-[#1D4ED8] text-white font-bold'
                            : ''
                        }`}
                        aria-label="Large text size"
                      >
                        A++
                      </button>
                    </div>

                    {/* Surface Theme Controls */}
                    <div className="inline-flex rounded-[4px] overflow-hidden border border-[#CBD5E1]">
                      <button
                        type="button"
                        onClick={() => setReaderTheme('paper')}
                        className={`px-2.5 py-1 text-xs font-mono ${
                          readerTheme === 'paper'
                            ? 'bg-[#1D4ED8] text-white font-bold'
                            : ''
                        }`}
                      >
                        Paper
                      </button>
                      <button
                        type="button"
                        onClick={() => setReaderTheme('parchment')}
                        className={`px-2.5 py-1 text-xs font-mono ${
                          readerTheme === 'parchment'
                            ? 'bg-[#1D4ED8] text-white font-bold'
                            : ''
                        }`}
                      >
                        Vellum
                      </button>
                      <button
                        type="button"
                        onClick={() => setReaderTheme('midnight')}
                        className={`px-2.5 py-1 text-xs font-mono ${
                          readerTheme === 'midnight'
                            ? 'bg-[#1D4ED8] text-white font-bold'
                            : ''
                        }`}
                      >
                        Slate
                      </button>
                    </div>

                    {/* Bookmark & Mark Read Buttons */}
                    <button
                      type="button"
                      onClick={() => toggleBookmark(activeChapter.id)}
                      className="px-2.5 py-1 text-xs font-mono rounded-[4px] border border-[#CBD5E1] hover:border-[#1D4ED8]"
                    >
                      {bookmarkedChapters.includes(activeChapter.id)
                        ? '★ Bookmarked'
                        : '☆ Bookmark'}
                    </button>
                    <button
                      type="button"
                      onClick={() => toggleCompleted(activeChapter.id)}
                      className="px-2.5 py-1 text-xs font-mono rounded-[4px] border border-[#1D4ED8] text-[#1D4ED8] hover:bg-[#1D4ED8] hover:text-white"
                    >
                      {completedChapters.includes(activeChapter.id)
                        ? '✓ Completed'
                        : 'Mark Read'}
                    </button>
                  </div>
                </div>

                {/* Chapter Heading */}
                <h2
                  className={`font-serif text-3xl sm:text-4xl font-semibold leading-tight ${
                    readerTheme === 'midnight' ? 'text-[#F8FAFC]' : 'text-[#0F172A]'
                  }`}
                >
                  {activeChapter.title}
                </h2>

                {/* Checking Margin Verification Note */}
                {activeChapter.checkingMarginNote && (
                  <div
                    className={`mt-5 rounded-[6px] border p-4 text-xs sm:text-sm ${
                      readerTheme === 'midnight'
                        ? 'border-white/20 bg-[#1E293B] text-[#E2E8F0]'
                        : 'border-[#E2E8F0] bg-[#F8FAFC] text-[#475569]'
                    }`}
                  >
                    <strong className="font-mono uppercase tracking-wider text-[#475569] block mb-1">
                      The Checking Margin · Verification Note
                    </strong>
                    {activeChapter.checkingMarginNote}
                  </div>
                )}

                {/* Chapter Body Measure (60-70ch) */}
                <div className={`mt-8 book-measure font-serif ${fontSizeClass}`}>
                  {activeChapter.blocks.map((block, index) => (
                    <BookBlockRenderer
                      key={index}
                      block={block}
                      darkReader={readerTheme === 'midnight'}
                    />
                  ))}
                </div>

                {/* Chapter Footer Pagination */}
                <div className="mt-10 pt-6 border-t border-[#E2E8F0] flex flex-col sm:flex-row items-stretch sm:items-center justify-between gap-4">
                  {prevChapter ? (
                    <button
                      type="button"
                      onClick={() => setActiveChapterId(prevChapter.id)}
                      className="text-left p-3 rounded-[6px] border border-[#E2E8F0] hover:border-[#1D4ED8] transition-colors cursor-pointer"
                    >
                      <span className="font-mono text-xs text-[#475569] block">
                        ← Previous Section ({prevChapter.pdfPages})
                      </span>
                      <span className="font-serif font-semibold text-sm">
                        {prevChapter.title}
                      </span>
                    </button>
                  ) : (
                    <div />
                  )}

                  {nextChapter ? (
                    <button
                      type="button"
                      onClick={() => setActiveChapterId(nextChapter.id)}
                      className="text-right p-3 rounded-[6px] border border-[#E2E8F0] hover:border-[#1D4ED8] transition-colors cursor-pointer"
                    >
                      <span className="font-mono text-xs text-[#475569] block">
                        Next Section ({nextChapter.pdfPages}) →
                      </span>
                      <span className="font-serif font-semibold text-sm">
                        {nextChapter.title}
                      </span>
                    </button>
                  ) : (
                    <button
                      type="button"
                      onClick={() => setLibraryMode('python-labs')}
                      className="text-right p-3 rounded-[6px] border border-[#1D4ED8] bg-[#1D4ED8] text-white cursor-pointer"
                    >
                      <span className="font-mono text-xs block">
                        Finished Online Chapters →
                      </span>
                      <span className="font-serif font-semibold text-sm">
                        Explore the 6 Interactive Python 3.12.8 Labs
                      </span>
                    </button>
                  )}
                </div>
              </article>
            </div>
          </div>
        </section>
      )}

      {/* 3B. MODE 02: SIX INTERACTIVE PYTHON 3.12.8 VERIFICATION LABS (High-Craft Light Mode) */}
      {libraryMode === 'python-labs' && (
        <section
          aria-label="Six dependency-free Python 3.12.8 verification labs"
          className="mx-auto max-w-7xl px-4 py-8 sm:px-6 lg:px-8"
        >
          <div className="rounded-[8px] bg-white border border-[#E2E8F0] p-6 sm:p-8 shadow-xs">
            <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-4">
              <div className="max-w-3xl">
                <p className="font-mono text-xs font-semibold uppercase tracking-wider text-[#475569]">
                  Standard-Library Python 3.12.8 · Pages 113–124 · Live Mathematical Evaluator
                </p>
                <h2 className="mt-1 font-serif text-2xl sm:text-3xl font-semibold text-[#0F172A]">
                  Six Interactive Python Verification Labs
                </h2>
                <p className="mt-2 text-sm sm:text-base text-[#475569] leading-relaxed">
                  Every lab in the book uses only standard-library Python 3.12.8 (`math` and `zlib`) with zero external packages. Select any lab below to inspect the source script and adjust parameters live in your browser to see how the deterministic equations behave.
                </p>
              </div>
              <button
                type="button"
                onClick={() => setLabParams(DEFAULT_LAB_PARAMS)}
                className="btn-secondary text-xs px-3.5 py-2 self-start"
              >
                Reset Parameters to Book Defaults
              </button>
            </div>

            <div className="mt-6 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3">
              {pythonLabResources.map((lab) => {
                const isSelected = lab.id === selectedLabId;
                return (
                  <button
                    key={lab.id}
                    type="button"
                    onClick={() => setSelectedLabId(lab.id)}
                    className={`text-left p-4 rounded-[6px] border transition-colors cursor-pointer ${
                      isSelected
                        ? 'bg-[#1D4ED8] text-white border-[#1D4ED8]'
                        : 'bg-[#F8FAFC] text-[#0F172A] border-[#E2E8F0] hover:border-[#1D4ED8]'
                    }`}
                  >
                    <div className="flex items-center justify-between font-mono text-xs">
                      <span className={isSelected ? 'text-white font-semibold' : 'text-[#475569] font-semibold'}>
                        {lab.labNumber}
                      </span>
                      <span className={isSelected ? 'text-[#E2E8F0]' : 'text-[#475569]'}>{lab.pdfPages}</span>
                    </div>
                    <p className="mt-1.5 font-serif text-base font-semibold">
                      {lab.title}
                    </p>
                    <p className={`mt-1 text-xs line-clamp-2 ${isSelected ? 'text-[#E2E8F0]' : 'text-[#475569]'}`}>
                      {lab.conceptTested}
                    </p>
                  </button>
                );
              })}
            </div>

            {/* Active Python Lab Detail + Interactive Parameter Workbench */}
            {(() => {
              const activeLab =
                pythonLabResources.find((l) => l.id === selectedLabId) ||
                pythonLabResources[0];
              return (
                <div className="mt-6 rounded-[8px] bg-[#F8FAFC] text-[#0F172A] border border-[#E2E8F0] p-6 sm:p-8">
                  <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-[#E2E8F0] pb-4">
                    <div>
                      <span className="font-mono text-xs font-semibold uppercase tracking-wider text-[#1D4ED8]">
                        {activeLab.labNumber} · {activeLab.pdfPages} · {activeLab.pythonVersion}
                      </span>
                      <h3 className="mt-1 font-serif text-2xl font-semibold text-[#0F172A]">
                        {activeLab.title}
                      </h3>
                    </div>
                    <button
                      type="button"
                      onClick={() => handleCopyPythonCode(activeLab.id, activeLab.code)}
                      className="btn-primary text-xs px-3.5 py-2 self-start"
                    >
                      {copiedLabId === activeLab.id ? '✓ Copied Python Script' : 'Copy Python Script'}
                    </button>
                  </div>

                  {/* Interactive Parameter Sliders for the Selected Lab */}
                  <div className="mt-5 rounded-[6px] bg-white border border-[#E2E8F0] p-4 sm:p-5 shadow-2xs">
                    <div className="flex flex-wrap items-center justify-between gap-2 mb-3">
                      <span className="font-mono text-xs font-semibold uppercase tracking-wider text-[#1D4ED8]">
                        Interactive Parameter Sandbox (Live Browser Computation)
                      </span>
                      <span
                        className={`font-mono text-xs font-semibold px-2.5 py-0.5 rounded-[4px] border ${
                          liveEvaluation.passedAssertion
                            ? 'border-[#1D4ED8]/40 text-[#1D4ED8] bg-[#F8FAFC]'
                            : 'border-[#475569] text-[#475569] bg-[#F8FAFC]'
                        }`}
                      >
                        {liveEvaluation.assertionNote}
                      </span>
                    </div>

                    {activeLab.id.startsWith('lab-0') && (
                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 text-xs font-mono">
                        <label className="block">
                          <span className="text-[#475569]">
                            Learning Rate (alpha): <strong className="text-[#1D4ED8]">{labParams.lab0Alpha}</strong>
                          </span>
                          <input
                            type="range"
                            min="0.02"
                            max="0.95"
                            step="0.01"
                            value={labParams.lab0Alpha}
                            onChange={(e) =>
                              setLabParams((p) => ({ ...p, lab0Alpha: parseFloat(e.target.value) }))
                            }
                            className="mt-1.5 w-full accent-[#1D4ED8]"
                          />
                        </label>
                        <label className="block">
                          <span className="text-[#475569]">
                            Initial Weight (w0): <strong className="text-[#1D4ED8]">{labParams.lab0InitialW}</strong>
                          </span>
                          <input
                            type="range"
                            min="-5"
                            max="10"
                            step="0.5"
                            value={labParams.lab0InitialW}
                            onChange={(e) =>
                              setLabParams((p) => ({ ...p, lab0InitialW: parseFloat(e.target.value) }))
                            }
                            className="mt-1.5 w-full accent-[#1D4ED8]"
                          />
                        </label>
                      </div>
                    )}

                    {activeLab.id.startsWith('lab-1') && (
                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 text-xs font-mono">
                        <label className="block">
                          <span className="text-[#475569]">
                            Evaluation Point (x): <strong className="text-[#1D4ED8]">{labParams.lab1X}</strong>
                          </span>
                          <input
                            type="range"
                            min="-4"
                            max="6"
                            step="0.25"
                            value={labParams.lab1X}
                            onChange={(e) =>
                              setLabParams((p) => ({ ...p, lab1X: parseFloat(e.target.value) }))
                            }
                            className="mt-1.5 w-full accent-[#1D4ED8]"
                          />
                        </label>
                        <label className="block">
                          <span className="text-[#475569]">
                            Step Size (eps): <strong className="text-[#1D4ED8]">{labParams.lab1Eps}</strong>
                          </span>
                          <select
                            value={labParams.lab1Eps}
                            onChange={(e) =>
                              setLabParams((p) => ({ ...p, lab1Eps: parseFloat(e.target.value) }))
                            }
                            className="mt-1.5 w-full rounded-[4px] bg-[#F8FAFC] border border-[#CBD5E1] px-2.5 py-1.5 text-[#0F172A]"
                          >
                            <option value={0.000001}>1e-6 (Book Default)</option>
                            <option value={0.0001}>1e-4</option>
                            <option value={0.01}>1e-2 (Coarse Step)</option>
                            <option value={0.1}>0.1 (Visible Approximation Drift)</option>
                          </select>
                        </label>
                      </div>
                    )}

                    {activeLab.id.startsWith('lab-2') && (
                      <p className="text-xs font-mono text-[#475569]">
                        Evaluating 1D convolution weight-sharing kernel [-1, 1] across step signal [0, 0, 0, 10, 10, 10, 0, 0].
                      </p>
                    )}

                    {activeLab.id.startsWith('lab-3') && (
                      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 text-xs font-mono">
                        <label className="block">
                          <span className="text-[#475569]">
                            Network Depth (layers): <strong className="text-[#1D4ED8]">{labParams.lab3Layers}</strong>
                          </span>
                          <input
                            type="range"
                            min="5"
                            max="100"
                            step="5"
                            value={labParams.lab3Layers}
                            onChange={(e) =>
                              setLabParams((p) => ({ ...p, lab3Layers: parseInt(e.target.value, 10) }))
                            }
                            className="mt-1.5 w-full accent-[#1D4ED8]"
                          />
                        </label>
                        <label className="block">
                          <span className="text-[#475569]">
                            Plain Layer Factor: <strong className="text-[#1D4ED8]">{labParams.lab3PlainFactor}</strong>
                          </span>
                          <input
                            type="range"
                            min="0.5"
                            max="0.98"
                            step="0.02"
                            value={labParams.lab3PlainFactor}
                            onChange={(e) =>
                              setLabParams((p) => ({ ...p, lab3PlainFactor: parseFloat(e.target.value) }))
                            }
                            className="mt-1.5 w-full accent-[#1D4ED8]"
                          />
                        </label>
                        <label className="block">
                          <span className="text-[#475569]">
                            Residual Delta (+d): <strong className="text-[#1D4ED8]">{labParams.lab3ResidualDelta}</strong>
                          </span>
                          <input
                            type="range"
                            min="-0.02"
                            max="0.1"
                            step="0.01"
                            value={labParams.lab3ResidualDelta}
                            onChange={(e) =>
                              setLabParams((p) => ({ ...p, lab3ResidualDelta: parseFloat(e.target.value) }))
                            }
                            className="mt-1.5 w-full accent-[#1D4ED8]"
                          />
                        </label>
                      </div>
                    )}

                    {activeLab.id.startsWith('lab-4') && (
                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 text-xs font-mono">
                        <div>
                          <span className="text-[#475569] block">
                            Adjust Raw Logit Score [Row 1, Token 0]:{' '}
                            <strong className="text-[#1D4ED8]">{labParams.lab4Row1Scores[0]}</strong>
                          </span>
                          <input
                            type="range"
                            min="-2"
                            max="5"
                            step="0.2"
                            value={labParams.lab4Row1Scores[0]}
                            onChange={(e) => {
                              const val = parseFloat(e.target.value);
                              setLabParams((p) => ({
                                ...p,
                                lab4Row1Scores: [val, p.lab4Row1Scores[1], p.lab4Row1Scores[2]]
                              }));
                            }}
                            className="mt-1.5 w-full accent-[#1D4ED8]"
                          />
                        </div>
                        <div>
                          <span className="text-[#475569] block">
                            Future Token [Row 1, Token 2 (Masked)]:{' '}
                            <strong className="text-[#475569]">{labParams.lab4Row1Scores[2]}</strong>
                          </span>
                          <input
                            type="range"
                            min="0"
                            max="10"
                            step="0.5"
                            value={labParams.lab4Row1Scores[2]}
                            onChange={(e) => {
                              const val = parseFloat(e.target.value);
                              setLabParams((p) => ({
                                ...p,
                                lab4Row1Scores: [p.lab4Row1Scores[0], p.lab4Row1Scores[1], val]
                              }));
                            }}
                            className="mt-1.5 w-full accent-[#475569]"
                          />
                          <span className="text-[11px] text-[#475569] block mt-0.5">
                            Even if you raise Token 2’s raw score to 10.0, the causal mask forces its weight to 0.0!
                          </span>
                        </div>
                      </div>
                    )}

                    {activeLab.id.startsWith('lab-5') && (
                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 text-xs font-mono">
                        <label className="block">
                          <span className="text-[#475569]">Repeated Pattern Phrase:</span>
                          <input
                            type="text"
                            value={labParams.lab5PatternUnit}
                            onChange={(e) =>
                              setLabParams((p) => ({ ...p, lab5PatternUnit: e.target.value }))
                            }
                            className="mt-1.5 w-full rounded-[4px] bg-[#F8FAFC] border border-[#CBD5E1] px-2.5 py-1.5 text-[#0F172A]"
                          />
                        </label>
                        <label className="block">
                          <span className="text-[#475569]">
                            Repeat Count: <strong className="text-[#1D4ED8]">{labParams.lab5RepeatCount}x</strong>
                          </span>
                          <input
                            type="range"
                            min="50"
                            max="1000"
                            step="50"
                            value={labParams.lab5RepeatCount}
                            onChange={(e) =>
                              setLabParams((p) => ({
                                ...p,
                                lab5RepeatCount: parseInt(e.target.value, 10)
                              }))
                            }
                            className="mt-1.5 w-full accent-[#1D4ED8]"
                          />
                        </label>
                      </div>
                    )}
                  </div>

                  <div className="mt-5 grid grid-cols-1 lg:grid-cols-12 gap-6">
                    <div className="lg:col-span-7">
                      <p className="font-mono text-xs font-semibold uppercase tracking-wider text-[#475569] mb-2">
                        Python 3.12.8 Source Script
                      </p>
                      <pre className="rounded-[6px] bg-white border border-[#E2E8F0] p-4 font-mono text-xs sm:text-sm text-[#0F172A] overflow-x-auto leading-relaxed">
                        <code>{activeLab.code}</code>
                      </pre>
                    </div>

                    <div className="lg:col-span-5 space-y-4">
                      <div>
                        <p className="font-mono text-xs font-semibold uppercase tracking-wider text-[#1D4ED8] mb-2">
                          Live Computed Output
                        </p>
                        <pre className="rounded-[6px] bg-white border border-[#1D4ED8]/40 p-4 font-mono text-xs font-semibold text-[#1D4ED8] overflow-x-auto leading-relaxed">
                          <code>{liveEvaluation.computedOutput}</code>
                        </pre>
                      </div>

                      <div>
                        <p className="font-mono text-xs font-semibold uppercase tracking-wider text-[#475569] mb-1">
                          Baseline Book Output (PDF {activeLab.pdfPages})
                        </p>
                        <pre className="rounded-[6px] bg-[#F8FAFC] border border-[#E2E8F0] p-3 font-mono text-[11px] text-[#475569] overflow-x-auto">
                          <code>{activeLab.verifiedOutput}</code>
                        </pre>
                      </div>

                      <div className="border-t border-[#E2E8F0] pt-3">
                        <p className="font-mono text-xs font-semibold uppercase tracking-wider text-[#475569]">
                          What You Verify
                        </p>
                        <p className="mt-1 text-sm text-[#1E293B] leading-relaxed">
                          {activeLab.verificationTakeaway}
                        </p>
                      </div>
                    </div>
                  </div>
                </div>
              );
            })()}
          </div>
        </section>
      )}

      {/* 3C. MODE 03: FULL VERIFIED TABLE OF CONTENTS (157 PAGES) */}
      {libraryMode === 'toc' && (
        <section
          aria-label="Complete verified table of contents"
          className="mx-auto max-w-7xl px-4 py-8 sm:px-6 lg:px-8"
        >
          <div className="rounded-[8px] bg-white border border-[#E2E8F0] p-6 sm:p-8 shadow-xs">
            <h2 className="font-serif text-2xl sm:text-3xl font-semibold text-[#0F172A]">
              Complete Verified Table of Contents (Pages 2–4 of Supplied PDF)
            </h2>
            <p className="mt-2 text-sm text-[#475569]">
              Sections with an “Open in Online Reader” endpoint are available word-for-word in the reflowable HTML reader above. Every page in the 157-page text (170-page PDF) is included in the downloadable PDF.
            </p>

            <div className="mt-6 divide-y divide-[#E2E8F0]">
              {verifiedBookContents.map((entry, idx) => (
                <div
                  key={`${entry.title}-${idx}`}
                  className="py-3 flex flex-col sm:flex-row sm:items-center justify-between gap-2"
                >
                  <div>
                    <span className="font-mono text-xs font-semibold text-[#475569] block">
                      {entry.routeGroup}
                    </span>
                    <span className="font-medium text-[#0F172A]">
                      {entry.title}
                    </span>
                  </div>
                  <div className="flex flex-wrap items-center gap-3">
                    <button
                      type="button"
                      onClick={() => onNavigate(`/book/read?page=${entry.page}`)}
                      className="font-mono text-xs font-semibold text-[#1D4ED8] hover:underline cursor-pointer"
                    >
                      Read Page {entry.page} Online →
                    </button>
                    {entry.excerptChapterId && (
                      <button
                        type="button"
                        onClick={() => {
                          setActiveChapterId(entry.excerptChapterId!);
                          setLibraryMode('reader');
                        }}
                        className="font-mono text-xs text-[#475569] hover:text-[#0F172A] hover:underline cursor-pointer"
                      >
                        Quick Excerpt
                      </button>
                    )}
                    <span className="font-mono text-xs px-2.5 py-1 rounded-[4px] bg-[#F8FAFC] border border-[#E2E8F0] text-[#0F172A]">
                      p. {entry.page}
                    </span>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>
      )}

      {/* 3D. MODE 04: INLINE PDF DOCUMENT VIEWER */}
      {libraryMode === 'pdf-viewer' && (
        <section
          aria-label="Inline PDF Viewer"
          className="mx-auto max-w-7xl px-4 py-8 sm:px-6 lg:px-8"
        >
          <div className="rounded-[8px] bg-white border border-[#E2E8F0] p-6 shadow-xs">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-4 border-b border-[#E2E8F0]">
              <div>
                <h2 className="font-serif text-2xl font-semibold text-[#0F172A]">
                  Inline PDF Reader — {edition.title}
                </h2>
                <p className="text-xs text-[#475569]">
                  Served directly from {edition.pdfUrl} ({edition.fileSizeLabel}). If your mobile browser prefers an external PDF tab, use the direct button on the right.
                </p>
              </div>
              <div className="flex items-center gap-3">
                <a
                  href={edition.pdfUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn-primary text-xs"
                >
                  Open PDF in Full Browser Tab ↗
                </a>
              </div>
            </div>

            <div className="mt-4 rounded-[6px] bg-[#F8FAFC] border border-[#E2E8F0] h-[720px] w-full overflow-hidden">
              <object
                data={edition.pdfUrl}
                type="application/pdf"
                className="w-full h-full"
                aria-label="The Foundations of Modern AI Complete PDF"
              >
                <div className="p-8 text-[#0F172A]">
                  <p className="font-serif text-xl">
                    Your browser does not embed inline PDFs inside this frame.
                  </p>
                  <p className="mt-2 text-sm text-[#475569]">
                    You can open or download the verified 157-page PDF directly below:
                  </p>
                  <div className="mt-4">
                    <CheckingEndpointLink
                      href={edition.pdfUrl}
                      label={`Open ${edition.title} PDF (${edition.fileSizeLabel})`}
                      external
                    />
                  </div>
                </div>
              </object>
            </div>
          </div>
        </section>
      )}
    </div>
  );
};
