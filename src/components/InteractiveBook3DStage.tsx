import React, { useState, useRef } from 'react';
import { brandVisualAssets } from '../content/work';

interface InteractiveBook3DStageProps {
  onExploreBook: () => void;
  onJumpToChapter?: (chapterId: string) => void;
  pdfUrl: string;
}

interface PresetAngle {
  id: string;
  label: string;
  rx: number;
  ry: number;
}

const PRESET_ANGLES: PresetAngle[] = [
  { id: 'launch', label: '3/4 Launch Angle', rx: -5, ry: 26 },
  { id: 'front', label: 'Front Cover', rx: -2, ry: 8 },
  { id: 'spine', label: 'Spine & Foil', rx: -4, ry: 56 },
  { id: 'back', label: 'Back Cover', rx: -3, ry: 168 }
];

export const InteractiveBook3DStage: React.FC<InteractiveBook3DStageProps> = ({
  onExploreBook,
  onJumpToChapter,
  pdfUrl
}) => {
  const [angleIndex, setAngleIndex] = useState<number>(0);
  const [customRotation, setCustomRotation] = useState<{ rx: number; ry: number } | null>(null);
  const [isZoomed, setIsZoomed] = useState<boolean>(false);
  const [isOpen, setIsOpen] = useState<boolean>(false);
  const [autoRotate, setAutoRotate] = useState<boolean>(true);
  const [isDragging, setIsDragging] = useState<boolean>(false);

  const dragStartRef = useRef<{ x: number; y: number; startRx: number; startRy: number } | null>(null);

  const currentPreset = PRESET_ANGLES[angleIndex] || PRESET_ANGLES[0];
  const activeRotation = customRotation || { rx: currentPreset.rx, ry: currentPreset.ry };

  const handleRotateCycle = () => {
    const nextIdx = (angleIndex + 1) % PRESET_ANGLES.length;
    setAngleIndex(nextIdx);
    setCustomRotation(null);
    if (PRESET_ANGLES[nextIdx].id === 'back' && isOpen) {
      setIsOpen(false);
    }
  };

  const handleToggleZoom = () => {
    setIsZoomed((prev) => !prev);
  };

  const handleToggleOpen = () => {
    setIsOpen((prev) => {
      const next = !prev;
      if (next) {
        // Orient toward readable front-3/4 angle when opening the hardcover board
        setAngleIndex(0);
        setCustomRotation({ rx: -2, ry: 10 });
      } else {
        setCustomRotation(null);
      }
      return next;
    });
  };

  const handleToggleAutoRotate = () => {
    setAutoRotate((prev) => !prev);
  };

  const handlePointerDown = (e: React.PointerEvent<HTMLDivElement>) => {
    // Do not start drag if user clicked an interactive link/button inside the open spread
    if ((e.target as HTMLElement).closest('button, a')) {
      return;
    }
    e.currentTarget.setPointerCapture(e.pointerId);
    setIsDragging(true);
    dragStartRef.current = {
      x: e.clientX,
      y: e.clientY,
      startRx: activeRotation.rx,
      startRy: activeRotation.ry
    };
  };

  const handlePointerMove = (e: React.PointerEvent<HTMLDivElement>) => {
    if (!isDragging || !dragStartRef.current) return;
    const dx = e.clientX - dragStartRef.current.x;
    const dy = e.clientY - dragStartRef.current.y;
    const nextRy = Math.max(-185, Math.min(185, dragStartRef.current.startRy + dx * 0.55));
    const nextRx = Math.max(-18, Math.min(22, dragStartRef.current.startRx - dy * 0.25));
    setCustomRotation({
      rx: Number(nextRx.toFixed(1)),
      ry: Number(nextRy.toFixed(1))
    });
  };

  const handlePointerUp = (e: React.PointerEvent<HTMLDivElement>) => {
    if (isDragging) {
      try {
        e.currentTarget.releasePointerCapture(e.pointerId);
      } catch {
        // Ignore if pointer capture already released
      }
      setIsDragging(false);
      dragStartRef.current = null;
    }
  };

  const scaleValue = isZoomed ? 1.14 : 1;

  return (
    <div className="relative w-full flex flex-col xl:flex-row items-center justify-center gap-6 lg:gap-8 select-none">
      {/* Center 3D Hardcover Book & Illuminated Pedestal Composition */}
      <div
        onPointerDown={handlePointerDown}
        onPointerMove={handlePointerMove}
        onPointerUp={handlePointerUp}
        onPointerCancel={handlePointerUp}
        role="region"
        aria-label="Interactive 3D Hardcover Edition of The Foundations of Modern AI"
        className={`relative flex-1 w-full min-h-[470px] sm:min-h-[540px] flex flex-col items-center justify-center ${
          isDragging ? 'cursor-grabbing' : 'cursor-grab'
        }`}
      >
        {/* Background Translucent Sapphire Architectural Glass Planes */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 flex items-center justify-center overflow-hidden"
        >
          {/* Left & Right Translucent Geometric Blueprint Planes */}
          <div className="w-[310px] sm:w-[390px] h-[250px] sm:h-[310px] -rotate-6 -translate-x-10 translate-y-6 rounded-sm border border-[#38BDF8]/25 bg-gradient-to-tr from-[#0EA5E9]/10 via-[#1E3A8A]/10 to-transparent backdrop-blur-[1px]" />
          <div className="absolute w-[280px] sm:w-[360px] h-[270px] sm:h-[330px] rotate-6 translate-x-12 -translate-y-4 rounded-sm border border-[#38BDF8]/20 bg-gradient-to-bl from-[#38BDF8]/10 via-transparent to-[#E5A93C]/5" />

          {/* Sweeping Golden Orbital Light Rings */}
          <div className="absolute w-[340px] sm:w-[480px] h-[140px] sm:h-[190px] -rotate-[16deg] rounded-full border border-[#E5A93C]/45 shadow-[0_0_30px_rgba(229,169,60,0.22)]" />
          <div className="absolute w-[310px] sm:w-[440px] h-[120px] sm:h-[165px] -rotate-[12deg] translate-y-3 rounded-full border border-[#38BDF8]/35 shadow-[0_0_25px_rgba(56,189,248,0.2)]" />
        </div>

        {/* 3D Perspective Viewport */}
        <div className="book-3d-viewport relative z-10 flex items-center justify-center pt-2 pb-12">
          <div
            className={
              autoRotate && !isDragging && !isOpen && !customRotation
                ? 'book-3d-autorotate-wrapper'
                : ' transition-transform duration-500 ease-out'
            }
          >
            <div
              style={{
                transform: `translateX(${isOpen ? '64px' : '0px'}) scale(${scaleValue}) rotateX(${activeRotation.rx}deg) rotateY(${activeRotation.ry}deg)`
              }}
              className="book-3d-object relative w-[250px] h-[360px] sm:w-[276px] sm:h-[396px]"
            >
              {/* 1. BACK COVER BOARD (rotateY(180deg) translateZ(26px)) */}
              <div
                style={{
                  transform: 'rotateY(180deg) translateZ(26px)',
                  backfaceVisibility: 'hidden'
                }}
                className="book-3d-face absolute inset-0 rounded-l-md rounded-r-xs bg-gradient-to-br from-[#070E1E] via-[#0B162C] to-[#050A14] border border-[#38BDF8]/40 p-5 flex flex-col justify-between text-left shadow-2xl"
              >
                <div className="space-y-3">
                  <div className="flex items-center justify-between border-b border-[#E5A93C]/30 pb-2">
                    <span className="font-mono text-[10px] tracking-widest uppercase text-[#F5C156]">
                      December 2026 Edition
                    </span>
                    <span className="font-mono text-[10px] text-[#38BDF8]">157 Pages</span>
                  </div>
                  <h3 className="font-serif text-lg font-bold text-white leading-snug">
                    The Foundations of Modern <span className="text-[#38BDF8]">AI</span>
                  </h3>
                  <p className="text-[11px] text-slate-300 leading-relaxed">
                    Structured along three progressive reader routes—from a calm ten-minute first conversation to line-by-line document verification (L1–L7), 27 foundational research papers, and six dependency-free Python 3.12.8 labs.
                  </p>
                </div>

                <div className="space-y-2 border-y border-white/10 py-2.5 text-[10px] font-mono text-slate-300">
                  <div className="flex justify-between">
                    <span className="text-[#F5C156]">Route 1 · First 10 Minutes</span>
                    <span>p. 14</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-[#38BDF8]">Route 2 · Everyday Prompting</span>
                    <span>p. 47</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-[#F5C156]">Route 3 · Modern AI Mechanisms</span>
                    <span>p. 88</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-[#38BDF8]">Six Python 3.12.8 Verification Labs</span>
                    <span>p. 122</span>
                  </div>
                </div>

                <div className="flex items-center justify-between text-[11px]">
                  <span className="font-serif font-semibold text-white">Raihan Patel</span>
                  <span className="font-mono text-[10px] text-[#F5C156]">14.3 MB PDF</span>
                </div>
              </div>

              {/* 2. HARDCOVER SPINE (52px wide at left edge) */}
              <div
                style={{
                  width: '52px',
                  left: '-26px',
                  transform: 'rotateY(-90deg)'
                }}
                className="book-3d-face absolute top-0 bottom-0 bg-gradient-to-r from-[#040811] via-[#0D182E] to-[#060B16] border-y border-l border-[#E5A93C]/50 border-r-2 border-r-[#E5A93C]/70 flex flex-col items-center justify-between py-4 shadow-inner"
              >
                {/* Gold foil top fillet */}
                <div className="w-full border-b border-[#E5A93C]/60 pb-1.5 flex justify-center">
                  <span className="block w-5 h-0.5 bg-[#E5A93C]/80 rounded-full" />
                </div>

                {/* Vertical Spine Typography matching the user's reference image */}
                <div className="flex-1 flex items-center justify-center overflow-hidden py-2">
                  <div
                    style={{ writingMode: 'vertical-rl' }}
                    className="rotate-180 flex items-center gap-3 whitespace-nowrap tracking-wide"
                  >
                    <span className="font-serif text-sm sm:text-[15px] font-bold text-white">
                      The Foundations of Modern <span className="text-[#38BDF8]">AI</span>
                    </span>
                    <span className="text-[#E5A93C]/70 text-xs">·</span>
                    <span className="font-sans text-xs font-medium text-slate-200">
                      Raihan Patel
                    </span>
                  </div>
                </div>

                {/* Golden Open-Book Publisher Emblem at Spine Base */}
                <div className="w-full border-t border-[#E5A93C]/60 pt-2 flex justify-center">
                  <svg
                    className="w-4 h-4 text-[#F5C156]"
                    viewBox="0 0 24 24"
                    fill="currentColor"
                    aria-hidden="true"
                  >
                    <path d="M12 6.253v13m0-13C10.832 5.477 9.246 5 7.5 5S4.168 5.477 3 6.253v13C4.168 18.477 5.754 18 7.5 18s3.332.477 4.5 1.253m0-13C13.168 5.477 14.754 5 16.5 5c1.747 0 3.332.477 4.5 1.253v13C19.832 18.477 18.247 18 16.5 18c-1.746 0-3.332.477-4.5 1.253" />
                  </svg>
                </div>
              </div>

              {/* 3. RIGHT FORE-EDGE ARCHIVAL PAGE BLOCK */}
              <div
                style={{
                  width: '48px',
                  right: '-24px',
                  top: '4px',
                  bottom: '4px',
                  transform: 'rotateY(90deg)'
                }}
                className="book-3d-face absolute book-page-striations border-y border-amber-200/40"
              />

              {/* 4. TOP ARCHIVAL PAGE BLOCK EDGE */}
              <div
                style={{
                  height: '48px',
                  top: '-20px',
                  left: '2px',
                  right: '4px',
                  transform: 'rotateX(90deg)'
                }}
                className="book-3d-face absolute book-page-striations"
              />

              {/* 5. BOTTOM ARCHIVAL PAGE BLOCK EDGE (Catches Pedestal Glow) */}
              <div
                style={{
                  height: '48px',
                  bottom: '-20px',
                  left: '2px',
                  right: '4px',
                  transform: 'rotateX(-90deg)'
                }}
                className="book-3d-face absolute book-page-striations shadow-[inset_0_0_16px_rgba(229,169,60,0.45)]"
              />

              {/* 6. INTERIOR EXPOSED PAGE SPREAD (Revealed when the 3D Front Cover opens!) */}
              <div
                style={{
                  transform: 'translateZ(24px)'
                }}
                className="book-3d-face absolute inset-1 rounded-r-xs bg-[#FAF6EE] text-[#0F172A] p-4 sm:p-5 flex flex-col justify-between border border-amber-900/20 shadow-inner"
              >
                <div className="space-y-2">
                  <div className="flex items-center justify-between border-b border-stone-300 pb-1.5 text-[10px] font-mono text-stone-600">
                    <span>READER ROUTES · P. 10</span>
                    <span className="font-semibold text-[#1D4ED8]">157 PAGES</span>
                  </div>
                  <h4 className="font-serif text-base font-bold text-stone-900">
                    Choose Your Route Through the Book
                  </h4>
                  <p className="text-[11px] text-stone-700 leading-snug">
                    Select any chapter route below to open the interactive reader or run the six Python 3.12.8 verification labs:
                  </p>
                </div>

                <div className="space-y-1.5 my-2">
                  <button
                    type="button"
                    onClick={() =>
                      onJumpToChapter
                        ? onJumpToChapter('first-ten-minutes')
                        : onExploreBook()
                    }
                    className="w-full text-left px-2.5 py-1.5 rounded bg-white border border-stone-300 hover:border-[#1D4ED8] transition-colors cursor-pointer"
                  >
                    <span className="block font-mono text-[10px] font-semibold text-[#1D4ED8]">
                      Route 1 · p. 14
                    </span>
                    <span className="block font-serif text-xs font-semibold text-stone-900">
                      Your first ten minutes with AI →
                    </span>
                  </button>

                  <button
                    type="button"
                    onClick={() =>
                      onJumpToChapter
                        ? onJumpToChapter('ask-clearly-check-carefully')
                        : onExploreBook()
                    }
                    className="w-full text-left px-2.5 py-1.5 rounded bg-white border border-stone-300 hover:border-[#1D4ED8] transition-colors cursor-pointer"
                  >
                    <span className="block font-mono text-[10px] font-semibold text-[#1D4ED8]">
                      Route 2 · p. 47
                    </span>
                    <span className="block font-serif text-xs font-semibold text-stone-900">
                      Ask clearly. Check carefully (L1–L7) →
                    </span>
                  </button>

                  <button
                    type="button"
                    onClick={onExploreBook}
                    className="w-full text-left px-2.5 py-1.5 rounded bg-white border border-stone-300 hover:border-[#1D4ED8] transition-colors cursor-pointer"
                  >
                    <span className="block font-mono text-[10px] font-semibold text-[#1D4ED8]">
                      Route 3 &amp; Labs · p. 88–157
                    </span>
                    <span className="block font-serif text-xs font-semibold text-stone-900">
                      27 Research Works &amp; 6 Python 3.12 Labs →
                    </span>
                  </button>
                </div>

                <div className="pt-1.5 border-t border-stone-300 flex items-center justify-between gap-2">
                  <button
                    type="button"
                    onClick={onExploreBook}
                    className="px-2.5 py-1 rounded bg-[#0F172A] text-white font-sans text-[11px] font-semibold hover:bg-[#1D4ED8] transition-colors cursor-pointer"
                  >
                    Open Full Reader
                  </button>
                  <a
                    href={pdfUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="font-mono text-[10px] font-semibold text-[#1D4ED8] hover:underline"
                  >
                    157p PDF ↗
                  </a>
                </div>
              </div>

              {/* 7. HINGED 3D FRONT HARDCOVER BOARD (Swings open cleanly at -116deg with a dedicated Inside Front Endpaper!) */}
              <div
                style={{
                  transformOrigin: 'left center',
                  transform: `translateZ(26px) rotateY(${isOpen ? -116 : 0}deg)`
                }}
                className="book-3d-face absolute inset-0 transition-transform duration-700 ease-out"
              >
                {/* 7A. Outer Front Hardcover Face (backface-hidden so it never shows mirrored when open) */}
                <div
                  style={{ backfaceVisibility: 'hidden' }}
                  className="absolute inset-0 rounded-r-md rounded-l-xs bg-gradient-to-b from-[#070E20] via-[#060C1A] to-[#040812] border-t border-r border-b border-[#38BDF8]/70 border-l-2 border-l-[#E5A93C]/80 shadow-[0_0_28px_rgba(56,189,248,0.28)] overflow-hidden flex flex-col justify-between p-4 sm:p-5"
                >
                  {/* Luminous Cyan & Gold Rim Specular Highlight */}
                  <div
                    aria-hidden="true"
                    className="pointer-events-none absolute inset-0 bg-gradient-to-tr from-transparent via-white/[0.04] to-[#38BDF8]/15"
                  />
                  {/* Spine Hinge Gold Foil Crease */}
                  <div
                    aria-hidden="true"
                    className="pointer-events-none absolute top-0 bottom-0 left-2 w-[1px] bg-gradient-to-b from-[#E5A93C]/60 via-[#F5C156]/90 to-[#E5A93C]/60"
                  />

                  {/* Top Cover Typography matching the user's reference image */}
                  <div className="relative z-10 pl-2 space-y-1.5 text-left">
                    <p className="font-sans text-[9.5px] sm:text-[10.5px] font-medium tracking-wide text-[#F5C156]">
                      A practical guide to using and understanding AI
                    </p>
                    <h3 className="font-serif text-[22px] sm:text-[25px] font-bold tracking-tight text-white leading-[1.08]">
                      The Foundations
                      <span className="block">
                        of Modern <span className="text-[#38BDF8]">AI</span>
                      </span>
                    </h3>
                    <p className="font-sans text-[10px] sm:text-[11px] text-slate-200 leading-snug pt-0.5">
                      Use AI with judgement.
                      <span className="block">Understand the ideas behind it.</span>
                    </p>
                  </div>

                  {/* Center Architectural Monument Artwork on Cover */}
                  <div className="relative z-10 my-1.5 mx-1 flex-1 min-h-[145px] sm:min-h-[168px] rounded-sm overflow-hidden border border-[#38BDF8]/25 bg-[#050A14]">
                    <img
                      src={brandVisualAssets.bookCoverArt}
                      alt="Architectural monument with an ascending golden and cyan pathway through translucent glass arches"
                      referrerPolicy="no-referrer"
                      className="h-full w-full object-cover object-center"
                    />
                    <div
                      aria-hidden="true"
                      className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#040812] via-transparent to-[#070E20]/40"
                    />
                  </div>

                  {/* Bottom Cover Sub-Routes & Author Signature */}
                  <div className="relative z-10 pl-2 space-y-2 text-left">
                    <p className="font-sans text-[8.5px] sm:text-[9.5px] text-[#F5C156] leading-tight">
                      Your first conversation <span className="text-[#38BDF8]">|</span> Everyday prompting
                      <span className="block">The mechanisms of modern AI</span>
                    </p>
                    <div className="flex items-center justify-between pt-0.5 border-t border-white/10">
                      <span className="font-serif text-xs sm:text-sm font-semibold tracking-wide text-white">
                        Raihan Patel
                      </span>
                      <span className="font-mono text-[9px] text-[#38BDF8]/90">
                        157p · Dec 2026
                      </span>
                    </div>
                  </div>
                </div>

                {/* 7B. Inside Front Endpaper & Ex-Libris Plate (Visible when the front cover swings open!) */}
                <div
                  style={{
                    transform: 'rotateY(180deg)',
                    backfaceVisibility: 'hidden'
                  }}
                  className="absolute inset-0 rounded-l-md rounded-r-xs bg-[#081124] border border-[#E5A93C]/50 p-5 flex flex-col justify-between text-left text-white shadow-inner"
                >
                  <div className="space-y-2">
                    <p className="font-mono text-[10px] tracking-widest uppercase text-[#F5C156]">
                      EX LIBRIS · DECEMBER 2026
                    </p>
                    <h4 className="font-serif text-base font-bold text-white leading-snug">
                      The Foundations of Modern <span className="text-[#38BDF8]">AI</span>
                    </h4>
                    <p className="text-[11px] text-slate-300 leading-relaxed">
                      An original 157-page technical and practical guide written by Raihan Patel in Manchester, United Kingdom.
                    </p>
                  </div>

                  <div className="rounded-lg border border-white/15 bg-[#050A16] p-3 space-y-1.5 text-[10px] font-mono text-slate-300">
                    <div className="text-[#F5C156] font-semibold">VERIFIED EDITION DATA</div>
                    <div>• 157 Book Pages (170 PDF Pages)</div>
                    <div>• 27 Foundational Research Papers</div>
                    <div>• 6 Python 3.12.8 Standard-Lib Labs</div>
                    <div>• Line-by-Line Checking (L1–L7)</div>
                  </div>

                  <div className="pt-2 border-t border-white/10 flex items-center justify-between text-[10px] font-mono text-slate-400">
                    <span>Author: Raihan Patel</span>
                    <span className="text-[#38BDF8]">p. i–ix</span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Multi-Tier Concentric Illuminated Launch Pedestal (Beneath the 3D Book) */}
        <div
          aria-hidden="true"
          className="pointer-events-none relative z-0 -mt-10 flex flex-col items-center justify-center"
        >
          {/* Upper Glowing Sapphire Core Platform */}
          <div className="w-[240px] sm:w-[310px] h-[34px] rounded-[100%] bg-gradient-to-r from-[#0EA5E9]/30 via-[#38BDF8]/65 to-[#0EA5E9]/30 border border-[#38BDF8] shadow-[0_0_45px_rgba(56,189,248,0.65)]" />
          {/* Middle Brushed-Metal & Warm-Gold Concentric Ring */}
          <div className="-mt-5 w-[290px] sm:w-[380px] h-[44px] rounded-[100%] bg-gradient-to-b from-[#1E293B]/90 via-[#0F172A] to-[#050914] border-2 border-[#E5A93C]/85 shadow-[0_8px_35px_rgba(229,169,60,0.35)]" />
          {/* Lower Outer Gold & Sapphire Horizon Ring */}
          <div className="-mt-6 w-[330px] sm:w-[440px] h-[50px] rounded-[100%] bg-gradient-to-b from-[#0F172A]/80 to-[#040711] border border-[#E5A93C]/50 shadow-[0_14px_50px_rgba(14,165,233,0.3)]" />
        </div>

        {/* Subtle Interactive Status Caption Under Pedestal */}
        <div className="mt-3 flex flex-wrap items-center justify-center gap-2 text-xs font-mono text-slate-300 text-center">
          <span className="whitespace-nowrap">
            View: <strong className="text-[#F5C156]">{isOpen ? 'Interior Spread (p. 10–14)' : currentPreset.label}</strong>
          </span>
          <span aria-hidden="true" className="text-slate-600">·</span>
          <span className="text-slate-400 whitespace-nowrap">Drag book in 3D or use controls</span>
        </div>
      </div>

      {/* Right-Hand Frosted-Glass Interactive Control Dock ("Interact with the Book") */}
      <aside
        aria-label="3D Book Studio Controls"
        className="w-full sm:w-auto xl:w-[228px] shrink-0 rounded-2xl border border-[#38BDF8]/30 bg-[#081022]/85 backdrop-blur-md p-4 shadow-[0_18px_45px_rgba(0,0,0,0.55)] text-white"
      >
        <div className="flex items-center gap-2.5 pb-3 border-b border-white/10">
          <svg
            className="w-4 h-4 text-[#F5C156] shrink-0"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="1.8"
            aria-hidden="true"
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              d="M10.05 4.575a1.575 1.575 0 1 0-3.15 0v3m3.15-3v-1.5a1.575 1.575 0 0 1 3.15 0v1.5m-3.15 0 .075 5.925m3.075.75V4.575m0 0a1.575 1.575 0 0 1 3.15 0V15M6.9 7.575a1.575 1.575 0 1 0-3.15 0v8.175a6.75 6.75 0 0 0 6.75 6.75h2.018a5.25 5.25 0 0 0 3.712-1.538l1.732-1.732a5.25 5.25 0 0 0 1.538-3.712l.003-2.024a.668.668 0 0 1 .198-.471 1.575 1.575 0 1 0-2.228-2.228 3.818 3.818 0 0 0-1.12 2.687M6.9 7.575V12m6.27 4.318A4.49 4.49 0 0 1 16.35 15"
            />
          </svg>
          <span className="font-sans text-xs font-semibold tracking-wide text-white whitespace-nowrap">
            Interact with the Book
          </span>
        </div>

        <div className="py-2.5 grid grid-cols-3 sm:grid-cols-3 xl:grid-cols-1 gap-1.5">
          {/* Rotate Control */}
          <button
            type="button"
            onClick={handleRotateCycle}
            className="flex items-center gap-3 w-full px-3 py-2.5 rounded-xl text-left text-xs font-medium text-slate-200 hover:bg-white/10 hover:text-white transition-colors cursor-pointer"
          >
            <span className="w-7 h-7 rounded-lg bg-[#0F1B33] border border-[#38BDF8]/35 flex items-center justify-center text-[#38BDF8] shrink-0">
              <svg className="w-4 h-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" aria-hidden="true">
                <path strokeLinecap="round" strokeLinejoin="round" d="M16.023 9.348h4.992v-.001M2.985 19.644v-4.992m0 0h4.992m-4.993 0 3.181 3.183a8.25 8.25 0 0 0 13.803-3.7M4.031 9.865a8.25 8.25 0 0 1 13.803-3.7l3.181 3.182m0-4.991v4.99" />
              </svg>
            </span>
            <div className="min-w-0">
              <span className="block font-semibold text-white whitespace-nowrap">Rotate</span>
              <span className="block text-[10px] text-slate-400 truncate">
                {currentPreset.label}
              </span>
            </div>
          </button>

          {/* Zoom Control */}
          <button
            type="button"
            onClick={handleToggleZoom}
            aria-pressed={isZoomed}
            className={`flex items-center gap-3 w-full px-3 py-2.5 rounded-xl text-left text-xs font-medium transition-colors cursor-pointer ${
              isZoomed
                ? 'bg-[#38BDF8]/20 text-white border border-[#38BDF8]/50'
                : 'text-slate-200 hover:bg-white/10 hover:text-white'
            }`}
          >
            <span className="w-7 h-7 rounded-lg bg-[#0F1B33] border border-[#38BDF8]/35 flex items-center justify-center text-[#38BDF8] shrink-0">
              <svg className="w-4 h-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" aria-hidden="true">
                <path strokeLinecap="round" strokeLinejoin="round" d="m21 21-5.197-5.197m0 0A7.5 7.5 0 1 0 5.196 5.196a7.5 7.5 0 0 0 10.607 10.607ZM10.5 7.5v6m3-3h-6" />
              </svg>
            </span>
            <div className="min-w-0">
              <span className="block font-semibold text-white whitespace-nowrap">
                {isZoomed ? 'Reset Zoom' : 'Zoom'}
              </span>
              <span className="block text-[10px] text-slate-400 truncate">
                {isZoomed ? '1.14x Macro Active' : 'Inspect Cover'}
              </span>
            </div>
          </button>

          {/* Open 3D Cover Control */}
          <button
            type="button"
            onClick={handleToggleOpen}
            aria-pressed={isOpen}
            className={`flex items-center gap-3 w-full px-3 py-2.5 rounded-xl text-left text-xs font-medium transition-colors cursor-pointer ${
              isOpen
                ? 'bg-[#E5A93C]/20 text-white border border-[#E5A93C]/60'
                : 'text-slate-200 hover:bg-white/10 hover:text-white'
            }`}
          >
            <span className="w-7 h-7 rounded-lg bg-[#0F1B33] border border-[#E5A93C]/45 flex items-center justify-center text-[#F5C156] shrink-0">
              <svg className="w-4 h-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" aria-hidden="true">
                <path strokeLinecap="round" strokeLinejoin="round" d="M12 6.042A8.967 8.967 0 0 0 6 3.75c-1.052 0-2.062.18-3 .512v14.25A8.987 8.987 0 0 1 6 18c2.305 0 4.408.867 6 2.292m0-14.25a8.966 8.966 0 0 1 6-2.292c1.052 0 2.062.18 3 .512v14.25A8.987 8.987 0 0 0 18 18a8.967 8.967 0 0 0-6 2.292m0-14.25v14.25" />
              </svg>
            </span>
            <div className="min-w-0">
              <span className="block font-semibold text-white whitespace-nowrap">
                {isOpen ? 'Close Cover' : 'Open'}
              </span>
              <span className="block text-[10px] text-slate-400 truncate">
                {isOpen ? 'Showing Routes' : 'Peek Inside 157p'}
              </span>
            </div>
          </button>
        </div>

        {/* Auto Rotate Switch Row */}
        <div className="pt-3 border-t border-white/10 flex items-center justify-between gap-3">
          <span className="text-xs font-medium text-slate-200 whitespace-nowrap">
            Auto Rotate
          </span>
          <button
            type="button"
            role="switch"
            aria-checked={autoRotate}
            aria-label="Toggle 3D book auto rotation"
            onClick={handleToggleAutoRotate}
            className={`relative inline-flex h-6 w-11 shrink-0 cursor-pointer rounded-full border-2 border-transparent transition-colors duration-200 ease-in-out ${
              autoRotate ? 'bg-[#38BDF8]' : 'bg-slate-700'
            }`}
          >
            <span
              aria-hidden="true"
              className={`pointer-events-none inline-block h-5 w-5 transform rounded-full bg-white shadow-md ring-0 transition duration-200 ease-in-out ${
                autoRotate ? 'translate-x-5' : 'translate-x-0'
              }`}
            />
          </button>
        </div>
      </aside>
    </div>
  );
};
