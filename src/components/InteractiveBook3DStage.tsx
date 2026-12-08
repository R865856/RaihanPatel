import React, { useState, useRef, useEffect, useMemo } from 'react';
import { brandVisualAssets } from '../content/work';
import { BOOK_TOC_SECTIONS } from '../content/bookFullPages';
import {
  TOTAL_BOOK_PAGES,
  clampBookPage,
  getBookPageRecord
} from '../utils/bookReader';

interface InteractiveBook3DStageProps {
  onExploreBook: () => void;
  onReadOnline?: (page?: number) => void;
  onJumpToChapter?: (chapterId: string) => void;
  pdfUrl: string;
  initialPage?: number;
}

interface PresetAngle {
  id: string;
  label: string;
  shortLabel: string;
  rx: number;
  ry: number;
}

const PRESET_ANGLES: PresetAngle[] = [
  { id: 'launch', label: '3/4 Launch Perspective', shortLabel: '3/4 View', rx: -4, ry: 22 },
  { id: 'front', label: 'Front Cover (Page 1)', shortLabel: 'Front Cover', rx: -1, ry: 2 },
  { id: 'spine', label: 'Hardcover Spine & Foil', shortLabel: 'Spine', rx: -3, ry: 68 },
  { id: 'back', label: 'Back Cover (Page 170)', shortLabel: 'Back Cover', rx: -2, ry: 178 }
];

const SAVED_PAGE_STORAGE_KEY = 'rp_book_reader_page_v1';

export const InteractiveBook3DStage: React.FC<InteractiveBook3DStageProps> = ({
  onExploreBook,
  onReadOnline,
  pdfUrl,
  initialPage
}) => {
  const [angleIndex, setAngleIndex] = useState<number>(0);
  const [rotation, setRotation] = useState<{ rx: number; ry: number }>({
    rx: PRESET_ANGLES[0].rx,
    ry: PRESET_ANGLES[0].ry
  });
  const [zoomLevel, setZoomLevel] = useState<1 | 1.18 | 1.35>(1);
  const [isOpen, setIsOpen] = useState<boolean>(false);
  const [autoRotate, setAutoRotate] = useState<boolean>(true);
  const [isDragging, setIsDragging] = useState<boolean>(false);

  // Synchronized 1..170 page state shared with localStorage and /book/read
  const [activeBookPage, setActiveBookPage] = useState<number>(() => {
    if (initialPage) return clampBookPage(initialPage);
    if (typeof window !== 'undefined') {
      const saved = window.localStorage.getItem(SAVED_PAGE_STORAGE_KEY);
      if (saved) return clampBookPage(saved);
    }
    return 2; // Open initially to Contents (Page 2) so readers can click any chapter immediately
  });

  const [pageInputStr, setPageInputStr] = useState<string>(String(activeBookPage));
  const [isTocDrawerOpen, setIsTocDrawerOpen] = useState<boolean>(false);
  const [tocSearchFilter, setTocSearchFilter] = useState<string>('');
  const [turnAnimation, setTurnAnimation] = useState<'next' | 'prev' | null>(null);
  const [leftSpreadMode, setLeftSpreadMode] = useState<'companion-page' | 'reflow-text'>('companion-page');
  const [isExpandedReader, setIsExpandedReader] = useState<boolean>(false);
  const [mobilePageViewMode, setMobilePageViewMode] = useState<'page-image' | 'reflow-text'>('page-image');

  const dragStartRef = useRef<{
    x: number;
    y: number;
    startRx: number;
    startRy: number;
    moved: boolean;
  } | null>(null);

  const bookObjectRef = useRef<HTMLDivElement | null>(null);
  const rotationRef = useRef<{ rx: number; ry: number }>({
    rx: PRESET_ANGLES[0].rx,
    ry: PRESET_ANGLES[0].ry
  });
  const zoomRef = useRef(zoomLevel);
  zoomRef.current = zoomLevel;

  // Real, slow continuous 360° 3D orbit animation (10 deg/s = 36s per full 360° revolution)
  useEffect(() => {
    if (!autoRotate || isOpen || isDragging) {
      return;
    }

    let animationFrameId: number | null = null;
    let lastTimeMs = performance.now();
    const DEGREES_PER_SECOND = 10.0;

    const advanceOrbit = (nowMs: number) => {
      const elapsedSeconds = Math.max(0, Math.min(0.15, (nowMs - lastTimeMs) / 1000));
      lastTimeMs = nowMs;

      if (elapsedSeconds > 0) {
        let nextRy = rotationRef.current.ry + DEGREES_PER_SECOND * elapsedSeconds;
        if (nextRy > 180) {
          nextRy -= 360;
        }
        const rad = (nextRy * Math.PI) / 180;
        const gentleRx = -3.2 + Math.sin(rad) * 2.2;

        // Store full-precision floats in ref so high-refresh monitors (120Hz/144Hz/240Hz) never lose precision
        rotationRef.current = { rx: gentleRx, ry: nextRy };

        // Apply directly to the 3D book DOM node for guaranteed 60-240fps hardware-accelerated rotation
        if (bookObjectRef.current) {
          bookObjectRef.current.style.transition = 'none';
          bookObjectRef.current.style.transform = `scale(${zoomRef.current}) rotateX(${gentleRx.toFixed(2)}deg) rotateY(${nextRy.toFixed(2)}deg)`;
        }

        setRotation({
          rx: Number(gentleRx.toFixed(2)),
          ry: Number(nextRy.toFixed(2))
        });
      }
    };

    const rafLoop = (timestamp: number) => {
      advanceOrbit(timestamp);
      animationFrameId = window.requestAnimationFrame(rafLoop);
    };

    animationFrameId = window.requestAnimationFrame(rafLoop);

    // Heartbeat fallback in case browser/iframe throttles requestAnimationFrame
    const fallbackIntervalId = window.setInterval(() => {
      const now = performance.now();
      if (now - lastTimeMs > 80) {
        advanceOrbit(now);
      }
    }, 50);

    return () => {
      if (animationFrameId !== null) {
        window.cancelAnimationFrame(animationFrameId);
      }
      window.clearInterval(fallbackIntervalId);
    };
  }, [autoRotate, isOpen, isDragging]);

  // Synchronize page input & localStorage whenever activeBookPage changes
  useEffect(() => {
    setPageInputStr(String(activeBookPage));
    if (typeof window !== 'undefined') {
      window.localStorage.setItem(SAVED_PAGE_STORAGE_KEY, String(activeBookPage));
    }
  }, [activeBookPage]);

  const navigateToBookPage = (targetPage: number, direction?: 'next' | 'prev') => {
    const clamped = clampBookPage(targetPage);
    if (clamped === activeBookPage && isOpen) return;
    const animDir = direction || (clamped > activeBookPage ? 'next' : 'prev');
    setTurnAnimation(animDir);
    setActiveBookPage(clamped);
    if (!isOpen) {
      setIsOpen(true);
    }
    window.setTimeout(() => {
      setTurnAnimation(null);
    }, 320);
  };

  const handleSelectAngle = (idx: number) => {
    const preset = PRESET_ANGLES[idx] || PRESET_ANGLES[0];
    setAngleIndex(idx);
    setAutoRotate(false);
    setIsOpen(false);
    setIsTocDrawerOpen(false);
    rotationRef.current = { rx: preset.rx, ry: preset.ry };
    setRotation({ rx: preset.rx, ry: preset.ry });
  };

  const handleRotateCycle = () => {
    const nextIdx = (angleIndex + 1) % PRESET_ANGLES.length;
    handleSelectAngle(nextIdx);
  };

  const handleCycleZoom = () => {
    setZoomLevel((prev) => (prev === 1 ? 1.18 : prev === 1.18 ? 1.35 : 1));
  };

  const handleToggleOpen = () => {
    setIsOpen((prev) => {
      const next = !prev;
      if (next) {
        rotationRef.current = { rx: -1, ry: 0 };
        setRotation({ rx: -1, ry: 0 });
      } else {
        setIsTocDrawerOpen(false);
        const preset = PRESET_ANGLES[angleIndex] || PRESET_ANGLES[0];
        rotationRef.current = { rx: preset.rx, ry: preset.ry };
        setRotation({ rx: preset.rx, ry: preset.ry });
      }
      return next;
    });
  };

  const handleToggleAutoRotate = () => {
    setAutoRotate((prev) => {
      const next = !prev;
      if (next && isOpen) {
        setIsOpen(false);
        setIsTocDrawerOpen(false);
      }
      return next;
    });
  };

  const handlePointerDown = (e: React.PointerEvent<HTMLDivElement>) => {
    if ((e.target as HTMLElement).closest('button, a, input, select')) {
      return;
    }
    e.currentTarget.setPointerCapture(e.pointerId);
    setIsDragging(true);
    dragStartRef.current = {
      x: e.clientX,
      y: e.clientY,
      startRx: rotationRef.current.rx,
      startRy: rotationRef.current.ry,
      moved: false
    };
  };

  const handlePointerMove = (e: React.PointerEvent<HTMLDivElement>) => {
    if (!isDragging || !dragStartRef.current) return;
    const dx = e.clientX - dragStartRef.current.x;
    const dy = e.clientY - dragStartRef.current.y;
    if (Math.abs(dx) > 4 || Math.abs(dy) > 4) {
      dragStartRef.current.moved = true;
    }
    if (!isOpen) {
      let nextRy = dragStartRef.current.startRy + dx * 0.6;
      if (nextRy > 180) nextRy -= 360;
      if (nextRy < -180) nextRy += 360;
      const nextRx = Math.max(-18, Math.min(20, dragStartRef.current.startRx - dy * 0.25));
      rotationRef.current = { rx: nextRx, ry: nextRy };
      setRotation({
        rx: Number(nextRx.toFixed(1)),
        ry: Number(nextRy.toFixed(1))
      });
    }
  };

  const handlePointerUp = (e: React.PointerEvent<HTMLDivElement>) => {
    if (!isDragging || !dragStartRef.current) return;
    const dx = e.clientX - dragStartRef.current.x;
    try {
      e.currentTarget.releasePointerCapture(e.pointerId);
    } catch {
      // Ignore if pointer capture already released
    }

    // When the 3D book is open, a horizontal swipe/drag turns the page sequentially!
    if (isOpen && Math.abs(dx) >= 42) {
      if (dx < 0 && activeBookPage < TOTAL_BOOK_PAGES) {
        navigateToBookPage(activeBookPage + 1, 'next');
      } else if (dx > 0 && activeBookPage > 1) {
        navigateToBookPage(activeBookPage - 1, 'prev');
      }
    }

    setIsDragging(false);
    dragStartRef.current = null;
  };

  const handlePageJumpSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    navigateToBookPage(clampBookPage(pageInputStr));
  };

  // Current active page record (1..170) and facing companion page record
  const activePageRecord = useMemo(() => getBookPageRecord(activeBookPage), [activeBookPage]);
  const companionLeftPageNumber = activeBookPage > 1 ? activeBookPage - 1 : 2;
  const companionLeftPageRecord = useMemo(
    () => getBookPageRecord(companionLeftPageNumber),
    [companionLeftPageNumber]
  );
  const preloadNextPageRecord = useMemo(
    () => (activeBookPage < TOTAL_BOOK_PAGES ? getBookPageRecord(activeBookPage + 1) : null),
    [activeBookPage]
  );

  const filteredTocSections = useMemo(() => {
    const q = tocSearchFilter.trim().toLowerCase();
    if (!q) return BOOK_TOC_SECTIONS;
    return BOOK_TOC_SECTIONS.filter(
      (s) =>
        s.title.toLowerCase().includes(q) ||
        s.routeGroup.toLowerCase().includes(q) ||
        String(s.startPage) === q
    );
  }, [tocSearchFilter]);

  return (
    <div className="relative w-full flex flex-col items-center justify-center select-none">
      {/* Hidden Preloader for Immediate Neighboring Page Texture */}
      {isOpen && preloadNextPageRecord && (
        <link rel="preload" as="image" href={preloadNextPageRecord.pageImageUrl} />
      )}

      {/* =====================================================================
          1. CLOSED 3D HARDCOVER STAGE OR 2. OPEN INTERACTIVE 170-PAGE 3D BOOK
         ===================================================================== */}
      {!isOpen ? (
        <div
          onPointerDown={handlePointerDown}
          onPointerMove={handlePointerMove}
          onPointerUp={handlePointerUp}
          onPointerCancel={handlePointerUp}
          role="region"
          aria-label="Interactive 3D Hardcover Edition of The Foundations of Modern AI"
          className={`relative w-full min-h-[450px] sm:min-h-[560px] lg:min-h-[610px] flex flex-col items-center justify-center overflow-hidden ${
            isDragging ? 'cursor-grabbing' : 'cursor-grab'
          }`}
        >
          {/* Ambient Translucent Sapphire Architectural Glass Planes & Orbital Light Rings */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 flex items-center justify-center overflow-hidden"
          >
            <div className="w-[270px] sm:w-[430px] h-[220px] sm:h-[340px] -rotate-6 -translate-x-8 translate-y-4 rounded-sm border border-[#38BDF8]/25 bg-gradient-to-tr from-[#0EA5E9]/10 via-[#1E3A8A]/10 to-transparent" />
            <div className="absolute w-[250px] sm:w-[400px] h-[240px] sm:h-[360px] rotate-6 translate-x-10 -translate-y-4 rounded-sm border border-[#38BDF8]/20 bg-gradient-to-bl from-[#38BDF8]/10 via-transparent to-[#E5A93C]/5" />
            <div className="absolute w-[310px] sm:w-[540px] h-[125px] sm:h-[210px] -rotate-[15deg] rounded-full border border-[#E5A93C]/45 shadow-[0_0_36px_rgba(229,169,60,0.24)]" />
            <div className="absolute w-[285px] sm:w-[490px] h-[108px] sm:h-[180px] -rotate-[11deg] translate-y-3 rounded-full border border-[#38BDF8]/35 shadow-[0_0_28px_rgba(56,189,248,0.22)]" />
          </div>

          {/* 3D Perspective Viewport — Enlarged for Razor-Sharp Cover Typography Readability */}
          <div className="book-3d-viewport relative z-10 flex items-center justify-center pt-2 pb-12">
            <div
              ref={bookObjectRef}
              style={{
                transform: `scale(${zoomLevel}) rotateX(${rotation.rx}deg) rotateY(${rotation.ry}deg)`,
                transition:
                  autoRotate || isDragging
                    ? 'none'
                    : 'transform 520ms cubic-bezier(0.16, 1, 0.3, 1)'
              }}
              className="book-3d-object relative w-[256px] h-[362px] sm:w-[324px] sm:h-[458px] lg:w-[356px] lg:h-[504px] xl:w-[376px] xl:h-[532px]"
            >
              {/* 1. GENUINE BACK COVER BOARD (300 DPI Page 170 of the Book PDF) */}
              <div
                style={{
                  transform: 'rotateY(180deg) translateZ(28px)',
                  backfaceVisibility: 'hidden',
                  WebkitBackfaceVisibility: 'hidden'
                }}
                className="book-3d-face absolute inset-0 rounded-l-md rounded-r-xs bg-[#050A17] border border-[#38BDF8]/65 overflow-hidden shadow-[0_24px_60px_rgba(0,0,0,0.85)]"
              >
                <img
                  src={brandVisualAssets.genuineBookBackCover}
                  alt="Back cover of The Foundations of Modern AI (Page 170): Understand, Try, Check, Repeat — Use AI well. Understand how it works."
                  draggable={false}
                  className="h-full w-full object-contain bg-[#050A17] select-none pointer-events-none"
                />
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-0 bg-gradient-to-tl from-transparent via-white/[0.04] to-[#38BDF8]/12"
                />
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute top-0 bottom-0 right-2 w-[1.5px] bg-gradient-to-b from-[#E5A93C]/55 via-[#F5C156]/90 to-[#E5A93C]/55"
                />
              </div>

              {/* 2. HARDCOVER SPINE (56px wide at left edge, proportional to 170 pages) */}
              <div
                style={{
                  width: '56px',
                  left: '-28px',
                  transform: 'rotateY(-90deg)',
                  backfaceVisibility: 'hidden',
                  WebkitBackfaceVisibility: 'hidden'
                }}
                className="book-3d-face absolute top-0 bottom-0 bg-gradient-to-r from-[#040811] via-[#0E1B34] to-[#060B16] border-y border-l border-[#E5A93C]/65 border-r-2 border-r-[#E5A93C]/85 flex flex-col items-center justify-between py-5 shadow-inner"
              >
                <div className="w-full border-b border-[#E5A93C]/60 pb-2 flex justify-center">
                  <span className="block w-6 h-0.5 bg-[#E5A93C]/90 rounded-full" />
                </div>

                <div className="flex-1 flex items-center justify-center overflow-hidden py-2">
                  <div
                    style={{ writingMode: 'vertical-rl' }}
                    className="rotate-180 flex items-center gap-3.5 whitespace-nowrap tracking-wide"
                  >
                    <span className="font-serif text-[15px] sm:text-base lg:text-[17px] font-bold text-white drop-shadow-xs">
                      The Foundations of Modern <span className="text-[#38BDF8]">AI</span>
                    </span>
                    <span className="text-[#F5C156] text-sm font-bold">·</span>
                    <span className="font-sans text-xs sm:text-sm font-semibold text-slate-100">
                      Raihan Patel
                    </span>
                  </div>
                </div>

                <div className="w-full border-t border-[#E5A93C]/60 pt-2.5 flex flex-col items-center gap-1">
                  <svg
                    className="w-4 h-4 text-[#F5C156]"
                    viewBox="0 0 24 24"
                    fill="currentColor"
                    aria-hidden="true"
                  >
                    <path d="M12 6.253v13m0-13C10.832 5.477 9.246 5 7.5 5S4.168 5.477 3 6.253v13C4.168 18.477 5.754 18 7.5 18s3.332.477 4.5 1.253m0-13C13.168 5.477 14.754 5 16.5 5c1.747 0 3.332.477 4.5 1.253v13C19.832 18.477 18.247 18 16.5 18c-1.746 0-3.332.477-4.5 1.253" />
                  </svg>
                  <span className="font-mono text-[9px] text-[#F5C156]/85 tracking-widest">
                    170P
                  </span>
                </div>
              </div>

              {/* 3. RIGHT FORE-EDGE ARCHIVAL PAGE BLOCK */}
              <div
                style={{
                  width: '52px',
                  right: '-26px',
                  top: '4px',
                  bottom: '4px',
                  transform: 'rotateY(90deg)'
                }}
                className="book-3d-face absolute book-page-striations border-y border-amber-200/45 shadow-inner"
              />

              {/* 4. TOP ARCHIVAL PAGE BLOCK EDGE */}
              <div
                style={{
                  height: '52px',
                  top: '-22px',
                  left: '2px',
                  right: '4px',
                  transform: 'rotateX(90deg)'
                }}
                className="book-3d-face absolute book-page-striations"
              />

              {/* 5. BOTTOM ARCHIVAL PAGE BLOCK EDGE */}
              <div
                style={{
                  height: '52px',
                  bottom: '-22px',
                  left: '2px',
                  right: '4px',
                  transform: 'rotateX(-90deg)'
                }}
                className="book-3d-face absolute book-page-striations shadow-[inset_0_0_16px_rgba(229,169,60,0.45)]"
              />

              {/* 6. GENUINE 300-DPI FRONT COVER ARTWORK (Page 1 of the Book PDF) */}
              <div
                style={{
                  transform: 'translateZ(28px)',
                  backfaceVisibility: 'hidden',
                  WebkitBackfaceVisibility: 'hidden'
                }}
                className="book-3d-face absolute inset-0 rounded-r-md rounded-l-xs bg-[#050A17] border-t border-r border-b border-[#38BDF8]/80 border-l-2 border-l-[#E5A93C]/90 shadow-[0_0_38px_rgba(56,189,248,0.28),0_25px_65px_rgba(0,0,0,0.85)] overflow-hidden"
              >
                <img
                  src={brandVisualAssets.genuineBookFrontCover}
                  alt="Front cover of The Foundations of Modern AI by Raihan Patel — A practical guide to using and understanding AI"
                  draggable={false}
                  className="h-full w-full object-contain bg-[#050A17] select-none pointer-events-none"
                />
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-0 bg-gradient-to-tr from-transparent via-white/[0.04] to-[#38BDF8]/14"
                />
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute top-0 bottom-0 left-2 w-[1.5px] bg-gradient-to-b from-[#E5A93C]/70 via-[#F5C156]/95 to-[#E5A93C]/70"
                />
              </div>
            </div>
          </div>

          {/* Multi-Tier Concentric Illuminated Launch Pedestal */}
          <div
            aria-hidden="true"
            className="pointer-events-none relative z-0 -mt-10 flex flex-col items-center justify-center"
          >
            <div className="w-[240px] sm:w-[350px] h-[34px] rounded-[100%] bg-gradient-to-r from-[#0EA5E9]/30 via-[#38BDF8]/65 to-[#0EA5E9]/30 border border-[#38BDF8] shadow-[0_0_45px_rgba(56,189,248,0.65)]" />
            <div className="-mt-5 w-[285px] sm:w-[425px] h-[44px] rounded-[100%] bg-gradient-to-b from-[#1E293B]/90 via-[#0F172A] to-[#050914] border-2 border-[#E5A93C]/85 shadow-[0_8px_35px_rgba(229,169,60,0.35)]" />
            <div className="-mt-6 w-[320px] sm:w-[490px] h-[50px] rounded-[100%] bg-gradient-to-b from-[#0F172A]/80 to-[#040711] border border-[#E5A93C]/50 shadow-[0_14px_50px_rgba(14,165,233,0.3)]" />
          </div>
        </div>
      ) : (
        /* ===================================================================
           OPEN 3D HARDCOVER INTERACTIVE READER (READ ALL 170 PDF PAGES IN 3D)
           Responsive single-column fit on mobile (360-430px) & 2-leaf 3D spread on tablet/desktop
           =================================================================== */
        <div
          onPointerDown={handlePointerDown}
          onPointerUp={handlePointerUp}
          role="region"
          aria-label={`Interactive 3D Open Book Reader — Page ${activeBookPage} of ${TOTAL_BOOK_PAGES}`}
          className="relative w-full py-2 flex flex-col items-center justify-center"
        >
          {/* Open 3D Book Top Header Bar */}
          <div className="w-full max-w-3xl mb-3 rounded-xl border border-[#E5A93C]/45 bg-[#070E20]/95 px-3 py-2 flex flex-wrap items-center justify-between gap-2 text-xs text-white shadow-lg">
            <div className="flex items-center gap-2 min-w-0">
              <span className="inline-flex items-center px-2 py-0.5 rounded bg-[#E5A93C]/20 border border-[#E5A93C]/60 font-mono text-[10px] font-semibold text-[#F5C156] shrink-0">
                3D BOOK · P. {activeBookPage} / {TOTAL_BOOK_PAGES}
              </span>
              <span className="font-serif text-xs sm:text-sm font-semibold text-white truncate">
                {activePageRecord.exactHeading}
              </span>
            </div>

            <div className="flex flex-wrap items-center gap-1.5">
              {/* Toggle Table of Contents Drawer inside 3D Book */}
              <button
                type="button"
                onClick={() => setIsTocDrawerOpen((prev) => !prev)}
                aria-expanded={isTocDrawerOpen}
                className={`px-2.5 py-1 rounded-lg font-mono text-[11px] font-semibold border transition-colors cursor-pointer ${
                  isTocDrawerOpen
                    ? 'bg-[#E5A93C] text-[#050914] border-[#E5A93C]'
                    : 'bg-[#0B162C] text-[#F5C156] border-[#E5A93C]/50 hover:bg-[#E5A93C]/15'
                }`}
              >
                {isTocDrawerOpen ? 'Hide Contents' : 'Contents (46)'}
              </button>

              {/* Jump to Contents Page 2 directly in 3D book */}
              <button
                type="button"
                onClick={() => {
                  setIsTocDrawerOpen(false);
                  navigateToBookPage(2);
                }}
                className={`px-2.5 py-1 rounded-lg font-mono text-[11px] border transition-colors cursor-pointer ${
                  activeBookPage >= 2 && activeBookPage <= 4
                    ? 'bg-[#38BDF8] text-[#050914] border-[#38BDF8] font-semibold'
                    : 'bg-[#0B162C] text-slate-200 border-white/15 hover:border-[#38BDF8]'
                }`}
              >
                p. 2 Contents Page
              </button>

              {/* Enlarge 3D Reader Toggle for Comfortable Reading */}
              <button
                type="button"
                onClick={() => setIsExpandedReader((prev) => !prev)}
                aria-pressed={isExpandedReader}
                className={`px-2.5 py-1 rounded-lg font-mono text-[11px] font-semibold border transition-colors cursor-pointer ${
                  isExpandedReader
                    ? 'bg-[#38BDF8] text-[#050914] border-[#38BDF8]'
                    : 'bg-[#0B162C] text-[#38BDF8] border-[#38BDF8]/45 hover:bg-[#38BDF8]/15'
                }`}
              >
                {isExpandedReader ? 'Standard 3D Size' : 'Enlarge 3D Reader ⤢'}
              </button>

              {/* Launch Full-Screen Online Reader at exact synchronized page */}
              {onReadOnline && (
                <button
                  type="button"
                  onClick={() => onReadOnline(activeBookPage)}
                  className="px-2.5 py-1 rounded-lg bg-[#1D4ED8] hover:bg-[#2563EB] text-white font-mono text-[11px] font-semibold cursor-pointer"
                >
                  Full Reader (p. {activeBookPage}) ↗
                </button>
              )}
            </div>
          </div>

          {/* Interactive Table of Contents Overlay Drawer inside the 3D Book Stage */}
          {isTocDrawerOpen && (
            <div
              role="dialog"
              aria-label="3D Book Table of Contents"
              className="w-full max-w-3xl mb-3 rounded-xl border border-[#38BDF8]/50 bg-[#070E20]/98 p-3.5 text-white shadow-2xl space-y-2.5"
            >
              <div className="flex flex-wrap items-center justify-between gap-2">
                <div>
                  <h4 className="font-serif text-sm font-bold text-white">
                    Complete Table of Contents · Jump to Any Page (1–170)
                  </h4>
                  <p className="font-mono text-[10px] text-slate-300">
                    Click any chapter to turn the 3D book directly to that physical PDF page
                  </p>
                </div>
                <input
                  type="search"
                  value={tocSearchFilter}
                  onChange={(e) => setTocSearchFilter(e.target.value)}
                  placeholder="Filter chapters or page..."
                  aria-label="Filter 3D book contents"
                  className="px-2.5 py-1 rounded-lg bg-[#040814] border border-white/20 text-xs text-white placeholder:text-slate-400 focus:outline-none focus:border-[#38BDF8]"
                />
              </div>

              <div className="max-h-[230px] overflow-y-auto grid grid-cols-1 sm:grid-cols-2 gap-1.5 pr-1">
                {filteredTocSections.map((sec) => {
                  const isCurrentSection =
                    activeBookPage >= sec.startPage && activeBookPage <= sec.endPage;
                  return (
                    <button
                      key={`${sec.startPage}-${sec.title}`}
                      type="button"
                      onClick={() => {
                        setIsTocDrawerOpen(false);
                        navigateToBookPage(sec.startPage);
                      }}
                      className={`text-left px-2.5 py-1.5 rounded-lg border transition-colors flex items-center justify-between gap-2 cursor-pointer ${
                        isCurrentSection
                          ? 'bg-[#1D4ED8] border-[#38BDF8] text-white font-semibold'
                          : 'bg-[#0B162C]/80 border-white/10 text-slate-200 hover:border-[#E5A93C]'
                      }`}
                    >
                      <span className="truncate text-xs font-serif">{sec.title}</span>
                      <span className="font-mono text-[10px] text-[#F5C156] shrink-0">
                        p. {sec.startPage}
                      </span>
                    </button>
                  );
                })}
              </div>
            </div>
          )}

          {/* 3D Open Hardcover Book Binding & Two-Leaf Spread Container */}
          <div
            style={{
              transform: `scale(${zoomLevel})`,
              transformOrigin: 'center top',
              transition: 'transform 300ms cubic-bezier(0.16, 1, 0.3, 1)'
            }}
            className={`relative w-full ${
              isExpandedReader ? 'max-w-full sm:max-w-5xl' : 'max-w-full sm:max-w-3xl'
            } rounded-xl bg-gradient-to-b from-[#162238] to-[#080E1C] p-2 sm:p-3.5 border-2 border-[#E5A93C]/75 shadow-[0_24px_70px_rgba(0,0,0,0.85)]`}
          >
            {/* Outer Stacked Archival Page Thickness Rim (Left & Right Page Stack Edges) */}
            <div className="relative grid grid-cols-1 sm:grid-cols-2 rounded-lg overflow-hidden bg-[#FAF6EE] border border-amber-900/30 shadow-inner">
              {/* LEFT PAGE LEAF (Desktop/Tablet: Companion Page or Reflowable Text/TOC; Mobile: toggleable tab) */}
              <div className="hidden sm:flex flex-col justify-between relative bg-[#F7F2E7] text-[#0F172A] border-r border-stone-300/90 p-3.5 lg:p-4 min-h-[410px] lg:min-h-[465px]">
                {/* Left Leaf Header & Mode Switch */}
                <div className="flex items-center justify-between gap-2 pb-2 mb-2 border-b border-stone-300 text-[10px] font-mono text-stone-600">
                  <span>
                    {leftSpreadMode === 'companion-page'
                      ? `FACING PAGE · P. ${companionLeftPageNumber}`
                      : `REFLOWABLE TEXT · P. ${activeBookPage}`}
                  </span>
                  <div className="inline-flex rounded bg-stone-200/80 p-0.5">
                    <button
                      type="button"
                      onClick={() => setLeftSpreadMode('companion-page')}
                      className={`px-1.5 py-0.5 rounded text-[10px] cursor-pointer ${
                        leftSpreadMode === 'companion-page'
                          ? 'bg-[#0F172A] text-white font-semibold'
                          : 'text-stone-700'
                      }`}
                    >
                      2-Page Spread
                    </button>
                    <button
                      type="button"
                      onClick={() => setLeftSpreadMode('reflow-text')}
                      className={`px-1.5 py-0.5 rounded text-[10px] cursor-pointer ${
                        leftSpreadMode === 'reflow-text'
                          ? 'bg-[#0F172A] text-white font-semibold'
                          : 'text-stone-700'
                      }`}
                    >
                      Live Text
                    </button>
                  </div>
                </div>

                {leftSpreadMode === 'companion-page' ? (
                  <div className="relative flex-1 flex items-center justify-center overflow-hidden rounded border border-stone-200 bg-white">
                    <img
                      src={companionLeftPageRecord.pageImageUrl}
                      alt={`Original PDF rendering of Page ${companionLeftPageRecord.pageNumber} (${companionLeftPageRecord.exactHeading})`}
                      draggable={false}
                      className="max-h-[380px] lg:max-h-[420px] w-full object-contain select-none"
                    />
                    {/* Interactive Clickable Hotspots on Companion Page if it is Contents (2, 3, 4) or Route Map (10) */}
                    {companionLeftPageRecord.pageHotspots.length > 0 && (
                      <div className="absolute inset-0">
                        {companionLeftPageRecord.pageHotspots.map((hs) => (
                          <button
                            key={`${companionLeftPageRecord.pageNumber}-${hs.targetPage}-${hs.label}`}
                            type="button"
                            onClick={() => navigateToBookPage(hs.targetPage)}
                            title={`Jump to ${hs.label} (Page ${hs.targetPage})`}
                            aria-label={`${hs.label} — Jump to Page ${hs.targetPage}`}
                            style={{
                              top: `${hs.topPct}%`,
                              height: `${Math.max(2.2, hs.bottomPct - hs.topPct)}%`,
                              left: `${hs.leftPct}%`,
                              width: `${hs.widthPct}%`
                            }}
                            className="absolute rounded-xs bg-[#1D4ED8]/0 hover:bg-[#1D4ED8]/15 focus:bg-[#1D4ED8]/20 border border-transparent hover:border-[#1D4ED8]/60 transition-colors cursor-pointer"
                          />
                        ))}
                      </div>
                    )}
                  </div>
                ) : (
                  <div className="flex-1 overflow-y-auto pr-1 space-y-2 text-xs leading-relaxed text-stone-800 max-h-[380px] lg:max-h-[420px]">
                    <div className="font-mono text-[10px] font-semibold uppercase text-[#1D4ED8]">
                      {activePageRecord.routeGroup} · Page {activeBookPage}
                    </div>
                    {activePageRecord.blocks.map((block, bIdx) => {
                      if (block.type === 'toc-entry' && block.targetPage) {
                        return (
                          <button
                            key={bIdx}
                            type="button"
                            onClick={() => navigateToBookPage(block.targetPage!)}
                            className="w-full text-left px-2 py-1 rounded bg-white hover:bg-[#1D4ED8]/10 border border-stone-200 hover:border-[#1D4ED8] flex items-center justify-between gap-2 transition-colors cursor-pointer"
                          >
                            <span className="font-serif text-xs font-medium text-stone-900">
                              {block.text}
                            </span>
                            <span className="font-mono text-[10px] font-semibold text-[#1D4ED8] shrink-0">
                              p. {block.targetPage} →
                            </span>
                          </button>
                        );
                      }
                      if (block.type === 'heading' || block.type === 'subheading') {
                        return (
                          <h5
                            key={bIdx}
                            className="font-serif text-sm font-bold text-stone-950 pt-1"
                          >
                            {block.text}
                          </h5>
                        );
                      }
                      if (block.type === 'code') {
                        return (
                          <pre
                            key={bIdx}
                            className="p-2 rounded bg-stone-900 text-stone-100 font-mono text-[10px] overflow-x-auto"
                          >
                            <code>{block.text}</code>
                          </pre>
                        );
                      }
                      return (
                        <p key={bIdx} className="font-serif text-xs text-stone-800">
                          {block.text}
                        </p>
                      );
                    })}
                  </div>
                )}

                <div className="pt-2 mt-2 border-t border-stone-300 flex items-center justify-between text-[10px] font-mono text-stone-600">
                  <button
                    type="button"
                    onClick={() => navigateToBookPage(activeBookPage - 1, 'prev')}
                    disabled={activeBookPage <= 1}
                    className="px-2 py-1 rounded bg-stone-200/80 hover:bg-stone-300 text-stone-900 font-semibold disabled:opacity-40 cursor-pointer"
                  >
                    ← Prev (p. {Math.max(1, activeBookPage - 1)})
                  </button>
                  <span>
                    {companionLeftPageRecord.pageHotspots.length > 0
                      ? 'Click any TOC entry on page'
                      : `Physical PDF p. ${companionLeftPageNumber}`}
                  </span>
                </div>

                {/* Center Spine Gutter Shadow */}
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute top-0 bottom-0 right-0 w-4 bg-gradient-to-l from-stone-900/18 to-transparent"
                />
              </div>

              {/* RIGHT MAIN ACTIVE PAGE LEAF (Displays Exact Original PDF Page 1..170 + Interactive TOC Hotspots) */}
              <div
                className={`relative flex flex-col justify-between bg-[#FAF8F5] text-[#0F172A] p-3 sm:p-3.5 lg:p-4 min-h-[390px] sm:min-h-[410px] lg:min-h-[465px] transition-transform duration-300 ${
                  turnAnimation === 'next'
                    ? 'scale-[0.985] -translate-x-0.5'
                    : turnAnimation === 'prev'
                    ? 'scale-[0.985] translate-x-0.5'
                    : ''
                }`}
              >
                {/* Right Leaf Running Header + Mobile Page/Text Switch */}
                <div className="flex flex-wrap items-center justify-between gap-2 pb-2 mb-2 border-b border-stone-300 text-[10px] font-mono text-stone-600">
                  <span className="font-semibold text-[#0F172A] truncate">
                    ORIGINAL PDF PAGE {activeBookPage} OF {TOTAL_BOOK_PAGES}
                  </span>
                  <div className="flex items-center gap-1.5">
                    <div className="sm:hidden inline-flex rounded bg-stone-200/90 p-0.5">
                      <button
                        type="button"
                        onClick={() => setMobilePageViewMode('page-image')}
                        className={`px-1.5 py-0.5 rounded text-[10px] cursor-pointer ${
                          mobilePageViewMode === 'page-image'
                            ? 'bg-[#0F172A] text-white font-semibold'
                            : 'text-stone-700'
                        }`}
                      >
                        PDF Page
                      </button>
                      <button
                        type="button"
                        onClick={() => setMobilePageViewMode('reflow-text')}
                        className={`px-1.5 py-0.5 rounded text-[10px] cursor-pointer ${
                          mobilePageViewMode === 'reflow-text'
                            ? 'bg-[#0F172A] text-white font-semibold'
                            : 'text-stone-700'
                        }`}
                      >
                        Reflow Text
                      </button>
                    </div>
                    <span className="text-[#1D4ED8] font-semibold shrink-0">
                      {activePageRecord.printedPageNumber
                        ? `Printed p. ${activePageRecord.printedPageNumber}`
                        : activePageRecord.printedPageLabel}
                    </span>
                  </div>
                </div>

                {/* Original High-Resolution Page Rendering OR Mobile Reflowable Text View */}
                {mobilePageViewMode === 'reflow-text' ? (
                  <div className="sm:hidden flex-1 overflow-y-auto pr-1 space-y-2.5 text-xs leading-relaxed text-stone-800 max-h-[380px] rounded border border-stone-200 bg-white p-3">
                    <div className="font-mono text-[10px] font-semibold uppercase text-[#1D4ED8]">
                      {activePageRecord.routeGroup} · Page {activeBookPage}
                    </div>
                    {activePageRecord.blocks.map((block, bIdx) => {
                      if (block.type === 'toc-entry' && block.targetPage) {
                        return (
                          <button
                            key={bIdx}
                            type="button"
                            onClick={() => navigateToBookPage(block.targetPage!)}
                            className="w-full text-left px-2.5 py-1.5 rounded bg-stone-50 hover:bg-[#1D4ED8]/10 border border-stone-200 hover:border-[#1D4ED8] flex items-center justify-between gap-2 transition-colors cursor-pointer"
                          >
                            <span className="font-serif text-xs font-medium text-stone-900">
                              {block.text}
                            </span>
                            <span className="font-mono text-[10px] font-semibold text-[#1D4ED8] shrink-0">
                              p. {block.targetPage} →
                            </span>
                          </button>
                        );
                      }
                      if (block.type === 'heading' || block.type === 'subheading') {
                        return (
                          <h5
                            key={bIdx}
                            className="font-serif text-sm font-bold text-stone-950 pt-1"
                          >
                            {block.text}
                          </h5>
                        );
                      }
                      if (block.type === 'code') {
                        return (
                          <pre
                            key={bIdx}
                            className="p-2 rounded bg-stone-900 text-stone-100 font-mono text-[10px] overflow-x-auto"
                          >
                            <code>{block.text}</code>
                          </pre>
                        );
                      }
                      return (
                        <p key={bIdx} className="font-serif text-xs text-stone-800 leading-relaxed">
                          {block.text}
                        </p>
                      );
                    })}
                  </div>
                ) : null}

                <div
                  className={`${
                    mobilePageViewMode === 'reflow-text' ? 'hidden sm:flex' : 'flex'
                  } relative flex-1 items-center justify-center overflow-hidden rounded border border-stone-200 bg-white shadow-xs`}
                >
                  {/* Permanent Left Arrow: Previous Page in Open 3D Book */}
                  <button
                    type="button"
                    data-testid="book3d-side-prev-btn"
                    onClick={() => navigateToBookPage(activeBookPage - 1, 'prev')}
                    disabled={activeBookPage <= 1}
                    aria-label={
                      activeBookPage > 1
                        ? `Previous page (Page ${activeBookPage - 1} of ${TOTAL_BOOK_PAGES})`
                        : 'Previous page (at first page)'
                    }
                    title={
                      activeBookPage > 1
                        ? `Previous Page (p. ${activeBookPage - 1})`
                        : 'First page'
                    }
                    className="absolute left-1 sm:left-1.5 top-1/2 -translate-y-1/2 z-20 inline-flex items-center justify-center w-11 h-11 min-w-[44px] min-h-[44px] rounded-full bg-[#FAF6EE]/95 border border-stone-300 text-[#0F172A] shadow-md hover:border-[#1D4ED8] hover:text-[#1D4ED8] hover:bg-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#1D4ED8] disabled:opacity-25 disabled:pointer-events-none transition-all cursor-pointer"
                  >
                    <svg
                      className="w-5 h-5"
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

                  <img
                    src={activePageRecord.pageImageUrl}
                    alt={`Original PDF rendering of Page ${activePageRecord.pageNumber} (${activePageRecord.exactHeading}) from The Foundations of Modern AI`}
                    draggable={false}
                    className={`${
                      isExpandedReader
                        ? 'max-h-[460px] sm:max-h-[540px] lg:max-h-[600px]'
                        : 'max-h-[340px] sm:max-h-[380px] lg:max-h-[420px]'
                    } w-full object-contain select-none`}
                  />

                  {/* Permanent Right Arrow: Next Page in Open 3D Book */}
                  <button
                    type="button"
                    data-testid="book3d-side-next-btn"
                    onClick={() => navigateToBookPage(activeBookPage + 1, 'next')}
                    disabled={activeBookPage >= TOTAL_BOOK_PAGES}
                    aria-label={
                      activeBookPage < TOTAL_BOOK_PAGES
                        ? `Next page (Page ${activeBookPage + 1} of ${TOTAL_BOOK_PAGES})`
                        : 'Next page (at final page)'
                    }
                    title={
                      activeBookPage < TOTAL_BOOK_PAGES
                        ? `Next Page (p. ${activeBookPage + 1})`
                        : 'Final page'
                    }
                    className="absolute right-1 sm:right-1.5 top-1/2 -translate-y-1/2 z-20 inline-flex items-center justify-center w-11 h-11 min-w-[44px] min-h-[44px] rounded-full bg-[#FAF6EE]/95 border border-stone-300 text-[#0F172A] shadow-md hover:border-[#1D4ED8] hover:text-[#1D4ED8] hover:bg-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#1D4ED8] disabled:opacity-25 disabled:pointer-events-none transition-all cursor-pointer"
                  >
                    <svg
                      className="w-5 h-5"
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

                  {/* Interactive Clickable Hotspots on Contents Pages (Pages 2, 3, 4) & Route Page (Page 10) */}
                  {activePageRecord.pageHotspots.length > 0 && (
                    <div
                      aria-label={`Interactive contents links on Page ${activePageRecord.pageNumber}`}
                      className="absolute inset-0 pointer-events-none"
                    >
                      {activePageRecord.pageHotspots.map((hs) => (
                        <button
                          key={`${activePageRecord.pageNumber}-${hs.targetPage}-${hs.label}`}
                          type="button"
                          onClick={() => navigateToBookPage(hs.targetPage)}
                          title={`Jump to ${hs.label} — Page ${hs.targetPage}`}
                          aria-label={`${hs.label} — Page ${hs.targetPage}`}
                          style={{
                            top: `${hs.topPct}%`,
                            height: `${Math.max(2.2, hs.bottomPct - hs.topPct)}%`,
                            left: `${hs.leftPct}%`,
                            width: `${hs.widthPct}%`
                          }}
                          className="pointer-events-auto absolute rounded-xs bg-[#1D4ED8]/5 hover:bg-[#1D4ED8]/18 focus:bg-[#1D4ED8]/22 border border-transparent hover:border-[#1D4ED8]/70 transition-colors cursor-pointer"
                        />
                      ))}
                    </div>
                  )}
                </div>

                {/* Right Leaf Bottom Page-Turn Bar */}
                <div className="pt-2 mt-2 border-t border-stone-300 flex items-center justify-between gap-2 text-[10px] font-mono text-stone-700">
                  <button
                    type="button"
                    onClick={() => navigateToBookPage(activeBookPage - 1, 'prev')}
                    disabled={activeBookPage <= 1}
                    className="sm:hidden px-2.5 py-1 rounded bg-stone-200 hover:bg-stone-300 text-stone-900 font-semibold disabled:opacity-40 cursor-pointer"
                  >
                    ← p. {Math.max(1, activeBookPage - 1)}
                  </button>

                  <span className="truncate">
                    {activePageRecord.pageHotspots.length > 0
                      ? 'Tap any title above to jump to its page'
                      : activePageRecord.sectionTitle}
                  </span>

                  <button
                    type="button"
                    onClick={() => navigateToBookPage(activeBookPage + 1, 'next')}
                    disabled={activeBookPage >= TOTAL_BOOK_PAGES}
                    className="px-2.5 py-1 rounded bg-[#0F172A] hover:bg-[#1D4ED8] text-white font-semibold disabled:opacity-40 cursor-pointer shrink-0"
                  >
                    Next (p. {Math.min(TOTAL_BOOK_PAGES, activeBookPage + 1)}) →
                  </button>
                </div>

                {/* Center Spine Left Gutter Shadow on Desktop */}
                <div
                  aria-hidden="true"
                  className="hidden sm:block pointer-events-none absolute top-0 bottom-0 left-0 w-3.5 bg-gradient-to-r from-stone-900/15 to-transparent"
                />
              </div>
            </div>
          </div>
        </div>
      )}

      {/* =====================================================================
          INTEGRATED PEDESTAL EXHIBITION & 170-PAGE 3D READER CONTROL DOCK
         ===================================================================== */}
      <div
        role="toolbar"
        aria-label="3D Book Exhibition and Page Navigation Controls"
        className="relative z-20 mt-1 w-full max-w-3xl rounded-2xl border border-[#38BDF8]/30 bg-[#070E20]/95 backdrop-blur-md px-3 py-2.5 shadow-[0_16px_40px_rgba(0,0,0,0.65)] space-y-2.5 text-xs text-white"
      >
        {/* Top Control Row: Angle Presets (3/4, Front Cover, Spine, Back Cover) + Open/Close + Orbit + Zoom */}
        <div className="flex flex-wrap items-center justify-between gap-2">
          {/* Angle Presets Segmented Control */}
          <div className="flex flex-wrap items-center gap-1 bg-[#040814] p-1 rounded-xl border border-white/10">
            {PRESET_ANGLES.map((preset, idx) => {
              const isCurrentAngle = !isOpen && !autoRotate && angleIndex === idx;
              return (
                <button
                  key={preset.id}
                  type="button"
                  onClick={() => handleSelectAngle(idx)}
                  className={`px-2.5 py-1.5 rounded-lg font-mono text-[11px] font-medium transition-colors cursor-pointer whitespace-nowrap ${
                    isCurrentAngle
                      ? 'bg-[#112244] text-[#F5C156] border border-[#E5A93C]/50'
                      : 'text-slate-300 hover:text-white hover:bg-white/5'
                  }`}
                >
                  {preset.shortLabel}
                </button>
              );
            })}
          </div>

          {/* Primary 3D Actions: Open/Read in 3D, Continuous Orbit Pause/Resume, Rotate Step, Zoom */}
          <div className="flex flex-wrap items-center gap-1.5">
            <button
              type="button"
              onClick={handleToggleOpen}
              aria-pressed={isOpen}
              className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl font-medium transition-colors cursor-pointer whitespace-nowrap ${
                isOpen
                  ? 'bg-[#E5A93C] text-[#050914] font-semibold'
                  : 'bg-[#0B162C] border border-[#E5A93C]/55 text-[#F5C156] hover:bg-[#E5A93C]/20'
              }`}
            >
              <svg className="w-3.5 h-3.5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.9" aria-hidden="true">
                <path strokeLinecap="round" strokeLinejoin="round" d="M12 6.042A8.967 8.967 0 0 0 6 3.75c-1.052 0-2.062.18-3 .512v14.25A8.987 8.987 0 0 1 6 18c2.305 0 4.408.867 6 2.292m0-14.25a8.966 8.966 0 0 1 6-2.292c1.052 0 2.062.18 3 .512v14.25A8.987 8.987 0 0 0 18 18a8.967 8.967 0 0 0-6 2.292m0-14.25v14.25" />
              </svg>
              <span>{isOpen ? 'Close 3D Book' : 'Open & Read in 3D'}</span>
            </button>

            <button
              type="button"
              role="switch"
              aria-checked={autoRotate && !isOpen}
              aria-label="Toggle continuous 3D book orbit"
              onClick={handleToggleAutoRotate}
              className={`inline-flex items-center gap-1.5 px-2.5 py-1.5 rounded-xl border transition-colors cursor-pointer whitespace-nowrap ${
                autoRotate && !isOpen
                  ? 'bg-[#0E2240] border-[#38BDF8]/65 text-[#38BDF8]'
                  : 'bg-[#040814] border-white/15 text-slate-300 hover:text-white'
              }`}
            >
              <span
                className={`w-2 h-2 rounded-full ${
                  autoRotate && !isOpen ? 'bg-[#38BDF8] animate-pulse' : 'bg-slate-500'
                }`}
              />
              <span className="font-mono text-[11px]">
                {autoRotate && !isOpen ? 'Pause Orbit' : 'Resume Orbit'}
              </span>
            </button>

            <button
              type="button"
              onClick={handleRotateCycle}
              className="inline-flex items-center gap-1.5 px-2.5 py-1.5 rounded-xl bg-[#0B162C] border border-white/15 text-slate-200 hover:border-[#38BDF8]/60 hover:text-white transition-colors cursor-pointer whitespace-nowrap"
            >
              <span>Rotate</span>
            </button>

            <button
              type="button"
              onClick={handleCycleZoom}
              aria-pressed={zoomLevel > 1}
              className={`inline-flex items-center gap-1.5 px-2.5 py-1.5 rounded-xl transition-colors cursor-pointer whitespace-nowrap ${
                zoomLevel > 1
                  ? 'bg-[#38BDF8]/25 border border-[#38BDF8] text-white'
                  : 'bg-[#0B162C] border border-white/15 text-slate-200 hover:border-[#38BDF8]/50 hover:text-white'
              }`}
            >
              <span>{zoomLevel === 1 ? 'Zoom' : `${Math.round(zoomLevel * 100)}%`}</span>
            </button>
          </div>
        </div>

        {/* Bottom Control Row: Direct 1..170 Page Turning & Landmark Page Buttons */}
        <div className="pt-2 border-t border-white/10 flex flex-wrap items-center justify-between gap-2">
          <div className="flex items-center gap-1.5">
            <button
              type="button"
              onClick={() => navigateToBookPage(activeBookPage - 1, 'prev')}
              disabled={activeBookPage <= 1}
              aria-label="Turn 3D book to previous page"
              className="px-2.5 py-1 rounded-lg bg-[#0B162C] border border-white/15 hover:border-[#38BDF8] font-mono text-[11px] disabled:opacity-40 cursor-pointer"
            >
              ← Prev Page
            </button>

            <form onSubmit={handlePageJumpSubmit} className="inline-flex items-center gap-1">
              <label htmlFor="book-3d-page-input" className="sr-only">
                Jump 3D book to page number (1 to 170)
              </label>
              <input
                id="book-3d-page-input"
                type="number"
                min={1}
                max={TOTAL_BOOK_PAGES}
                value={pageInputStr}
                onChange={(e) => setPageInputStr(e.target.value)}
                className="w-14 px-2 py-1 rounded-lg bg-[#040814] border border-white/20 text-center font-mono text-xs text-white focus:outline-none focus:border-[#38BDF8]"
              />
              <span className="font-mono text-[11px] text-slate-400">/ {TOTAL_BOOK_PAGES}</span>
              <button
                type="submit"
                className="px-2 py-1 rounded-lg bg-[#1D4ED8] hover:bg-[#2563EB] text-white font-mono text-[11px] font-semibold cursor-pointer"
              >
                Go
              </button>
            </form>

            <button
              type="button"
              onClick={() => navigateToBookPage(activeBookPage + 1, 'next')}
              disabled={activeBookPage >= TOTAL_BOOK_PAGES}
              aria-label="Turn 3D book to next page"
              className="px-2.5 py-1 rounded-lg bg-[#0B162C] border border-white/15 hover:border-[#38BDF8] font-mono text-[11px] disabled:opacity-40 cursor-pointer"
            >
              Next Page →
            </button>
          </div>

          {/* Direct Quick-Jump Landmarks (Synchronized with 170-Page Manifest) */}
          <div className="flex flex-wrap items-center gap-1 font-mono text-[10px]">
            {[
              { label: 'p. 2 Contents', page: 2 },
              { label: 'p. 10 Routes', page: 10 },
              { label: 'p. 14 First 10m', page: 14 },
              { label: 'p. 23 Route 2', page: 23 },
              { label: 'p. 59 Route 3', page: 59 },
              { label: 'p. 113 Python Labs', page: 113 }
            ].map((item) => (
              <button
                key={item.page}
                type="button"
                onClick={() => navigateToBookPage(item.page)}
                className={`px-2 py-1 rounded-md border transition-colors cursor-pointer ${
                  isOpen && activeBookPage === item.page
                    ? 'bg-[#E5A93C] text-[#050914] border-[#E5A93C] font-semibold'
                    : 'bg-[#040814] text-slate-300 border-white/10 hover:border-[#E5A93C]/60 hover:text-white'
                }`}
              >
                {item.label}
              </button>
            ))}
          </div>
        </div>
      </div>

      {/* Subtle Pedestal Caption */}
      <p className="mt-2 font-mono text-[11px] text-slate-400 text-center px-2">
        {isOpen
          ? `Reading Physical PDF Page ${activeBookPage} of ${TOTAL_BOOK_PAGES} inside 3D Book · Swipe or click Next/Prev to turn pages sequentially`
          : '300-DPI December 2026 Edition Cover · Continuous 50s 3D Orbit · Click "Open & Read in 3D" or any page above to read all 170 pages'}
      </p>
    </div>
  );
};
