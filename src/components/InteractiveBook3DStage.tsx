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
  shortLabel: string;
  rx: number;
  ry: number;
}

const PRESET_ANGLES: PresetAngle[] = [
  { id: 'launch', label: '3/4 Launch Perspective', shortLabel: '3/4 View', rx: -5, ry: 24 },
  { id: 'front', label: 'Front Cover Edition', shortLabel: 'Front', rx: -1, ry: 4 },
  { id: 'spine', label: 'Hardcover Spine & Foil', shortLabel: 'Spine', rx: -4, ry: 58 },
  { id: 'back', label: 'Back Cover (Page 170)', shortLabel: 'Back Cover', rx: -2, ry: 174 }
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

  const handleSelectAngle = (idx: number) => {
    setAngleIndex(idx);
    setCustomRotation(null);
    if (PRESET_ANGLES[idx].id === 'back' && isOpen) {
      setIsOpen(false);
    }
  };

  const handleRotateCycle = () => {
    const nextIdx = (angleIndex + 1) % PRESET_ANGLES.length;
    handleSelectAngle(nextIdx);
  };

  const handleToggleZoom = () => {
    setIsZoomed((prev) => !prev);
  };

  const handleToggleOpen = () => {
    setIsOpen((prev) => {
      const next = !prev;
      if (next) {
        setAngleIndex(0);
        setCustomRotation({ rx: -2, ry: 8 });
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

  const scaleValue = isZoomed ? 1.12 : 1;

  return (
    <div className="relative w-full flex flex-col items-center justify-center select-none">
      {/* 3D Hardcover Publication Stage & Illuminated Pedestal */}
      <div
        onPointerDown={handlePointerDown}
        onPointerMove={handlePointerMove}
        onPointerUp={handlePointerUp}
        onPointerCancel={handlePointerUp}
        role="region"
        aria-label="Interactive 3D Hardcover Edition of The Foundations of Modern AI"
        className={`relative w-full min-h-[470px] sm:min-h-[530px] flex flex-col items-center justify-center ${
          isDragging ? 'cursor-grabbing' : 'cursor-grab'
        }`}
      >
        {/* Background Translucent Sapphire Architectural Glass Planes & Orbital Light Rings */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 flex items-center justify-center overflow-hidden"
        >
          <div className="w-[300px] sm:w-[410px] h-[240px] sm:h-[320px] -rotate-6 -translate-x-10 translate-y-4 rounded-sm border border-[#38BDF8]/25 bg-gradient-to-tr from-[#0EA5E9]/10 via-[#1E3A8A]/10 to-transparent" />
          <div className="absolute w-[280px] sm:w-[380px] h-[260px] sm:h-[340px] rotate-6 translate-x-12 -translate-y-4 rounded-sm border border-[#38BDF8]/20 bg-gradient-to-bl from-[#38BDF8]/10 via-transparent to-[#E5A93C]/5" />

          {/* Sweeping Golden & Azure Orbital Light Arcs */}
          <div className="absolute w-[340px] sm:w-[500px] h-[135px] sm:h-[195px] -rotate-[15deg] rounded-full border border-[#E5A93C]/45 shadow-[0_0_32px_rgba(229,169,60,0.22)]" />
          <div className="absolute w-[310px] sm:w-[460px] h-[115px] sm:h-[168px] -rotate-[11deg] translate-y-3 rounded-full border border-[#38BDF8]/35 shadow-[0_0_26px_rgba(56,189,248,0.2)]" />
        </div>

        {/* 3D Perspective Viewport (Exact 1 : 1.414 Book Cover Aspect Ratio: 266x376 / 292x413) */}
        <div className="book-3d-viewport relative z-10 flex items-center justify-center pt-2 pb-12">
          <div
            className={
              autoRotate && !isDragging && !isOpen && !customRotation
                ? 'book-3d-autorotate-wrapper'
                : 'transition-transform duration-500 ease-out'
            }
          >
            <div
              style={{
                transform: `translateX(${isOpen ? '72px' : '0px'}) scale(${scaleValue}) rotateX(${activeRotation.rx}deg) rotateY(${activeRotation.ry}deg)`
              }}
              className="book-3d-object relative w-[266px] h-[376px] sm:w-[292px] sm:h-[413px]"
            >
              {/* 1. GENUINE BACK COVER BOARD (Page 170 of the Book PDF — Pure UV Texture, Zero HTML Text Overlay) */}
              <div
                style={{
                  transform: 'rotateY(180deg) translateZ(26px)',
                  backfaceVisibility: 'hidden'
                }}
                className="book-3d-face absolute inset-0 rounded-l-md rounded-r-xs bg-[#060C1A] border border-[#38BDF8]/55 overflow-hidden shadow-2xl"
              >
                <img
                  src={brandVisualAssets.genuineBookBackCover}
                  alt="Back cover of The Foundations of Modern AI: Understand, Try, Check, Repeat — Use AI well. Understand how it works."
                  draggable={false}
                  className="h-full w-full object-cover object-center select-none pointer-events-none"
                />
                {/* Subtle studio specular sheen & right-edge spine hinge crease */}
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-0 bg-gradient-to-tl from-transparent via-white/[0.03] to-[#38BDF8]/12"
                />
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute top-0 bottom-0 right-2 w-[1px] bg-gradient-to-b from-[#E5A93C]/50 via-[#F5C156]/80 to-[#E5A93C]/50"
                />
              </div>

              {/* 2. HARDCOVER SPINE (52px wide at left edge, proportional to 157 book pages / 170 PDF pages) */}
              <div
                style={{
                  width: '52px',
                  left: '-26px',
                  transform: 'rotateY(-90deg)'
                }}
                className="book-3d-face absolute top-0 bottom-0 bg-gradient-to-r from-[#040811] via-[#0D182E] to-[#060B16] border-y border-l border-[#E5A93C]/55 border-r-2 border-r-[#E5A93C]/75 flex flex-col items-center justify-between py-4 shadow-inner"
              >
                <div className="w-full border-b border-[#E5A93C]/60 pb-1.5 flex justify-center">
                  <span className="block w-5 h-0.5 bg-[#E5A93C]/85 rounded-full" />
                </div>

                <div className="flex-1 flex items-center justify-center overflow-hidden py-2">
                  <div
                    style={{ writingMode: 'vertical-rl' }}
                    className="rotate-180 flex items-center gap-3 whitespace-nowrap tracking-wide"
                  >
                    <span className="font-serif text-sm sm:text-[15px] font-bold text-white">
                      The Foundations of Modern <span className="text-[#38BDF8]">AI</span>
                    </span>
                    <span className="text-[#E5A93C]/80 text-xs">·</span>
                    <span className="font-sans text-xs font-medium text-slate-200">
                      Raihan Patel
                    </span>
                  </div>
                </div>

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

              {/* 5. BOTTOM ARCHIVAL PAGE BLOCK EDGE */}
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

              {/* 6. RIGHT INTERIOR PAGE SPREAD (Revealed when the 3D Front Cover swings open) */}
              <div
                style={{
                  transform: 'translateZ(24px)'
                }}
                className="book-3d-face absolute inset-1 rounded-r-xs bg-[#FAF6EE] text-[#0F172A] p-4 flex flex-col justify-between border border-amber-900/20 shadow-inner"
              >
                <div className="space-y-1.5">
                  <div className="flex items-center justify-between border-b border-stone-300 pb-1 text-[10px] font-mono text-stone-600">
                    <span>INTERIOR READER · P. 10</span>
                    <span className="font-semibold text-[#1D4ED8]">157 BOOK PAGES</span>
                  </div>
                  <h4 className="font-serif text-sm sm:text-base font-bold text-stone-900">
                    Choose Your Route Through the Book
                  </h4>
                  <p className="text-[11px] text-stone-700 leading-snug">
                    Jump straight to any reader route or inspect the six standard-library Python 3.12.8 labs:
                  </p>
                </div>

                <div className="space-y-1.5 my-1.5">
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
                      Route 3 &amp; 6 Python Labs · p. 88–157
                    </span>
                    <span className="block font-serif text-xs font-semibold text-stone-900">
                      27 Research Works &amp; Verification Labs →
                    </span>
                  </button>
                </div>

                <div className="pt-1.5 border-t border-stone-300 flex items-center justify-between gap-2">
                  <button
                    type="button"
                    onClick={onExploreBook}
                    className="px-2.5 py-1 rounded bg-[#0F172A] text-white font-sans text-[11px] font-semibold hover:bg-[#1D4ED8] transition-colors cursor-pointer"
                  >
                    Open Digital Library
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

              {/* 7. HINGED 3D FRONT HARDCOVER BOARD */}
              <div
                style={{
                  transformOrigin: 'left center',
                  transform: `translateZ(26px) rotateY(${isOpen ? -122 : 0}deg)`
                }}
                className="book-3d-face absolute inset-0 transition-transform duration-700 ease-out"
              >
                {/* 7A. GENUINE FRONT COVER ARTWORK (Page 1 of the Book PDF — Pure Full-Bleed Texture, Zero HTML Text Elements) */}
                <div
                  style={{ backfaceVisibility: 'hidden' }}
                  className="absolute inset-0 rounded-r-md rounded-l-xs bg-[#060C1A] border-t border-r border-b border-[#38BDF8]/75 border-l-2 border-l-[#E5A93C]/85 shadow-[0_0_32px_rgba(56,189,248,0.28)] overflow-hidden"
                >
                  <img
                    src={brandVisualAssets.genuineBookFrontCover}
                    alt="Front cover of The Foundations of Modern AI by Raihan Patel — A practical guide to using and understanding AI"
                    draggable={false}
                    className="h-full w-full object-cover object-center select-none pointer-events-none"
                  />
                  {/* Subtle physical hardcover lighting sheen & gold spine-hinge fillet */}
                  <div
                    aria-hidden="true"
                    className="pointer-events-none absolute inset-0 bg-gradient-to-tr from-transparent via-white/[0.03] to-[#38BDF8]/14"
                  />
                  <div
                    aria-hidden="true"
                    className="pointer-events-none absolute top-0 bottom-0 left-1.5 w-[1px] bg-gradient-to-b from-[#E5A93C]/65 via-[#F5C156]/90 to-[#E5A93C]/65"
                  />
                </div>

                {/* 7B. INSIDE FRONT COVER SPREAD (Displays Genuine Page 10 "Choose your route" Sheet when Opened) */}
                <div
                  style={{
                    transform: 'rotateY(180deg)',
                    backfaceVisibility: 'hidden'
                  }}
                  className="absolute inset-0 rounded-l-md rounded-r-xs bg-[#FAF8F5] border border-[#E5A93C]/60 overflow-hidden shadow-inner flex flex-col"
                >
                  <img
                    src={brandVisualAssets.genuineBookRoutesSpread}
                    alt="Page 10 interior spread of The Foundations of Modern AI showing Choose Your Route"
                    draggable={false}
                    className="h-full w-full object-cover object-top select-none pointer-events-none"
                  />
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Multi-Tier Concentric Illuminated Launch Pedestal */}
        <div
          aria-hidden="true"
          className="pointer-events-none relative z-0 -mt-10 flex flex-col items-center justify-center"
        >
          <div className="w-[250px] sm:w-[320px] h-[34px] rounded-[100%] bg-gradient-to-r from-[#0EA5E9]/30 via-[#38BDF8]/65 to-[#0EA5E9]/30 border border-[#38BDF8] shadow-[0_0_45px_rgba(56,189,248,0.65)]" />
          <div className="-mt-5 w-[300px] sm:w-[395px] h-[44px] rounded-[100%] bg-gradient-to-b from-[#1E293B]/90 via-[#0F172A] to-[#050914] border-2 border-[#E5A93C]/85 shadow-[0_8px_35px_rgba(229,169,60,0.35)]" />
          <div className="-mt-6 w-[340px] sm:w-[460px] h-[50px] rounded-[100%] bg-gradient-to-b from-[#0F172A]/80 to-[#040711] border border-[#E5A93C]/50 shadow-[0_14px_50px_rgba(14,165,233,0.3)]" />
        </div>
      </div>

      {/* Integrated Pedestal Exhibition Control Dock (Seamlessly anchored to the pedestal base rather than a separate floating dashboard sidebar) */}
      <div
        role="toolbar"
        aria-label="3D Book Exhibition Controls"
        className="relative z-20 -mt-1 w-full max-w-2xl rounded-2xl border border-[#38BDF8]/30 bg-[#070E20]/90 backdrop-blur-md px-3.5 py-2.5 shadow-[0_16px_40px_rgba(0,0,0,0.6)] flex flex-wrap items-center justify-between gap-2.5 text-xs text-white"
      >
        {/* Angle Presets Segmented Control */}
        <div className="flex flex-wrap items-center gap-1 bg-[#040814] p-1 rounded-xl border border-white/10">
          {PRESET_ANGLES.map((preset, idx) => {
            const isCurrentAngle = !isOpen && !customRotation && angleIndex === idx;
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

        {/* Action Controls: Rotate Step, Open Spread, Zoom, Auto-Orbit */}
        <div className="flex flex-wrap items-center gap-1.5">
          <button
            type="button"
            onClick={handleRotateCycle}
            className="inline-flex items-center gap-1.5 px-2.5 py-1.5 rounded-xl bg-[#0B162C] border border-white/15 text-slate-200 hover:border-[#38BDF8]/60 hover:text-white transition-colors cursor-pointer whitespace-nowrap"
          >
            <svg className="w-3.5 h-3.5 text-[#38BDF8]" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.9" aria-hidden="true">
              <path strokeLinecap="round" strokeLinejoin="round" d="M16.023 9.348h4.992v-.001M2.985 19.644v-4.992m0 0h4.992m-4.993 0 3.181 3.183a8.25 8.25 0 0 0 13.803-3.7M4.031 9.865a8.25 8.25 0 0 1 13.803-3.7l3.181 3.182m0-4.991v4.99" />
            </svg>
            <span>Rotate</span>
          </button>

          <button
            type="button"
            onClick={handleToggleOpen}
            aria-pressed={isOpen}
            className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl font-medium transition-colors cursor-pointer whitespace-nowrap ${
              isOpen
                ? 'bg-[#E5A93C] text-[#050914] font-semibold'
                : 'bg-[#0B162C] border border-[#E5A93C]/45 text-[#F5C156] hover:bg-[#E5A93C]/15'
            }`}
          >
            <svg className="w-3.5 h-3.5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.9" aria-hidden="true">
              <path strokeLinecap="round" strokeLinejoin="round" d="M12 6.042A8.967 8.967 0 0 0 6 3.75c-1.052 0-2.062.18-3 .512v14.25A8.987 8.987 0 0 1 6 18c2.305 0 4.408.867 6 2.292m0-14.25a8.966 8.966 0 0 1 6-2.292c1.052 0 2.062.18 3 .512v14.25A8.987 8.987 0 0 0 18 18a8.967 8.967 0 0 0-6 2.292m0-14.25v14.25" />
            </svg>
            <span>{isOpen ? 'Close Book' : 'Open Spread'}</span>
          </button>

          <button
            type="button"
            onClick={handleToggleZoom}
            aria-pressed={isZoomed}
            className={`inline-flex items-center gap-1.5 px-2.5 py-1.5 rounded-xl transition-colors cursor-pointer whitespace-nowrap ${
              isZoomed
                ? 'bg-[#38BDF8]/25 border border-[#38BDF8] text-white'
                : 'bg-[#0B162C] border border-white/15 text-slate-200 hover:border-[#38BDF8]/50 hover:text-white'
            }`}
          >
            <svg className="w-3.5 h-3.5 text-[#38BDF8]" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.9" aria-hidden="true">
              <path strokeLinecap="round" strokeLinejoin="round" d="m21 21-5.197-5.197m0 0A7.5 7.5 0 1 0 5.196 5.196a7.5 7.5 0 0 0 10.607 10.607ZM10.5 7.5v6m3-3h-6" />
            </svg>
            <span>{isZoomed ? '1.12x' : 'Zoom'}</span>
          </button>

          <button
            type="button"
            role="switch"
            aria-checked={autoRotate}
            aria-label="Toggle 3D book auto orbit"
            onClick={handleToggleAutoRotate}
            className={`inline-flex items-center gap-1.5 px-2.5 py-1.5 rounded-xl border transition-colors cursor-pointer whitespace-nowrap ${
              autoRotate
                ? 'bg-[#0E2240] border-[#38BDF8]/50 text-[#38BDF8]'
                : 'bg-[#040814] border-white/10 text-slate-400 hover:text-slate-200'
            }`}
          >
            <span
              className={`w-2 h-2 rounded-full ${
                autoRotate ? 'bg-[#38BDF8]' : 'bg-slate-600'
              }`}
            />
            <span className="font-mono text-[11px]">Orbit</span>
          </button>
        </div>
      </div>

      {/* Subtle Pedestal Caption */}
      <p className="mt-2.5 font-mono text-[11px] text-slate-400 text-center">
        Genuine December 2026 Edition Cover · Drag anywhere on the 3D book to inspect front, spine, back cover, or open spread
      </p>
    </div>
  );
};
