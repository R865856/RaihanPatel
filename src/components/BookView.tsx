import React, { useState, useEffect } from 'react';
import {
  resolveBookEdition,
  bookExcerptChapters,
  verifiedBookContents,
  BookExcerptBlock
} from '../content/book';
import { CheckingEndpointLink } from './BrandMark';

interface BookViewProps {
  editionId?: string;
  initialChapterId?: string;
  onNavigate: (path: string) => void;
}

type FontScale = 'standard' | 'large' | 'xlarge';

export const BookView: React.FC<BookViewProps> = ({
  editionId,
  initialChapterId,
  onNavigate
}) => {
  const { edition, redirectedFromLegacy } = resolveBookEdition(editionId);
  const [activeChapterId, setActiveChapterId] = useState<string>(
    initialChapterId && bookExcerptChapters.some((c) => c.id === initialChapterId)
      ? initialChapterId
      : 'first-ten-minutes'
  );
  const [fontScale, setFontScale] = useState<FontScale>('standard');
  const [showFullToc, setShowFullToc] = useState<boolean>(false);

  useEffect(() => {
    if (initialChapterId && bookExcerptChapters.some((c) => c.id === initialChapterId)) {
      setActiveChapterId(initialChapterId);
      const readerEl = document.getElementById('reflowable-reader');
      if (readerEl) {
        readerEl.scrollIntoView({ behavior: 'smooth', block: 'start' });
      }
    }
  }, [initialChapterId]);

  const activeChapterIndex = bookExcerptChapters.findIndex((c) => c.id === activeChapterId);
  const activeChapter =
    bookExcerptChapters[activeChapterIndex] || bookExcerptChapters[0];
  const prevChapter =
    activeChapterIndex > 0 ? bookExcerptChapters[activeChapterIndex - 1] : undefined;
  const nextChapter =
    activeChapterIndex < bookExcerptChapters.length - 1
      ? bookExcerptChapters[activeChapterIndex + 1]
      : undefined;

  const selectChapter = (id: string) => {
    setActiveChapterId(id);
    onNavigate(`/book?chapter=${id}`);
    const readerEl = document.getElementById('reflowable-reader');
    if (readerEl) {
      readerEl.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  const scrollToContents = () => {
    const el = document.getElementById('book-contents-menu');
    if (el) {
      el.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  const fontSizeClass =
    fontScale === 'xlarge'
      ? 'text-[1.375rem] leading-[1.75]'
      : fontScale === 'large'
      ? 'text-[1.25rem] leading-[1.7]'
      : 'text-[1.125rem] leading-[1.68]';

  return (
    <div className="max-w-[1200px] mx-auto px-4 sm:px-6 lg:px-8 py-10 sm:py-14">
      {redirectedFromLegacy && (
        <div
          role="status"
          className="editorial-panel-subtle p-4 mb-8 text-sm text-[#192D32] flex flex-wrap items-center justify-between gap-2"
        >
          <span>
            You followed a permanent link to an earlier edition identifier. Showing the verified{' '}
            <strong>{edition.editionLine}</strong>.
          </span>
          <span className="font-mono-code text-xs text-[#934825]">
            Canonical URL: /book/editions/{edition.id}
          </span>
        </div>
      )}

      {/* Book Title Spread & Opening Question */}
      <section aria-labelledby="book-main-heading" className="border-b border-[#192D32]/20 pb-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          <div className="lg:col-span-8">
            <p className="text-sm font-semibold tracking-wide text-[#934825]">
              {edition.kicker}
            </p>
            <h1
              id="book-main-heading"
              className="mt-2 font-serif-editorial font-bold text-3xl sm:text-5xl text-[#192D32] tracking-tight leading-[1.12]"
            >
              {edition.title}
            </h1>
            <p className="mt-3 font-serif-editorial text-xl sm:text-2xl text-[#192D32]">
              {edition.subtitle}
            </p>
            <p className="mt-3 text-base text-[#3A4F54]">
              By <strong className="text-[#192D32]">{edition.author}</strong> · {edition.editionLine} · {edition.pageCountLabel}
            </p>
            <p className="mt-2 text-sm text-[#3A4F54]">
              {edition.highlights.join(' · ')}
            </p>

            {/* Opening Question Box */}
            <div className="mt-7 editorial-panel-subtle p-5 sm:p-6 border border-[#934825]/40">
              <p className="text-xs font-bold tracking-wide text-[#934825]">
                First-time AI reader entry point
              </p>
              <h2 className="mt-1 font-serif-editorial font-bold text-xl sm:text-2xl text-[#192D32]">
                “{edition.openingQuestion}”
              </h2>
              <p className="mt-2 text-base text-[#192D32] book-measure">
                Your first task is to choose an afternoon class at Moss Lane Community Centre from a short seven-line notice (L1–L7) and check its price, booking number, and step-free access. You can follow the ten-minute lesson on a phone, in a browser, or on paper without creating an account.
              </p>
              <div className="mt-4">
                <button
                  type="button"
                  onClick={() => selectChapter(edition.openingQuestionTargetChapterId)}
                  className="btn-primary text-sm"
                >
                  Open “Your first ten minutes with AI” (pp. 14–22) →
                </button>
              </div>
            </div>

            {/* Separate Read Online & Download PDF Actions */}
            <div className="mt-7 flex flex-wrap items-center gap-3.5">
              <a
                href="#reflowable-reader"
                onClick={(e) => {
                  e.preventDefault();
                  const el = document.getElementById('reflowable-reader');
                  if (el) el.scrollIntoView({ behavior: 'smooth' });
                }}
                className="btn-primary"
              >
                Read online (Reflowable HTML excerpt)
              </a>
              <a
                href={edition.pdfUrl}
                download="The_Foundations_of_Modern_AI_Raihan_Patel_Dec_2026.pdf"
                className="btn-secondary"
              >
                Download PDF ({edition.pdfSizeLabel})
              </a>
              <a
                href={edition.pdfUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="editorial-link text-base font-semibold px-2 py-2 min-h-[44px] inline-flex items-center"
              >
                Open full PDF in browser ↗
              </a>
            </div>
          </div>

          {/* Checking Margin: Edition & Availability Verification */}
          <aside
            aria-label="Book edition verification margin"
            className="lg:col-span-4 border-t border-[#934825]/40 pt-4 lg:border-t-0 lg:border-l lg:pl-6"
          >
            <p className="text-xs font-bold tracking-wide text-[#934825]">
              The Checking Margin · Edition Record
            </p>
            <dl className="mt-3 space-y-2.5 text-sm">
              <div>
                <dt className="font-semibold text-[#192D32]">Edition &amp; Date</dt>
                <dd className="text-[#3A4F54]">
                  Revised reader-test edition · {edition.publicationDate} (product documentation checked {edition.checkedDate}).
                </dd>
              </div>
              <div>
                <dt className="font-semibold text-[#192D32]">Precise Availability</dt>
                <dd className="text-[#3A4F54] leading-relaxed">
                  {edition.availabilityDisclosure}
                </dd>
              </div>
              <div>
                <dt className="font-semibold text-[#192D32]">Slow-Phone Guarantee</dt>
                <dd className="text-[#3A4F54]">
                  The 14.3 MB PDF is never preloaded in the background. It loads only when you select “Download PDF” or “Open full PDF”.
                </dd>
              </div>
            </dl>
            <div className="mt-4 pt-3 border-t border-[#192D32]/15">
              <CheckingEndpointLink
                label="Download complete December 2026 PDF (157 pages)"
                href={edition.pdfUrl}
                external={true}
                hasVerifiedSource={true}
                metaNote="Verified PDF asset: The Foundations of Modern AI by Raihan Patel"
              />
            </div>
          </aside>
        </div>
      </section>

      {/* Who It Is For & What Readers Can Practise */}
      <section aria-label="Who the book is for and what readers practise" className="py-10 border-b border-[#192D32]/20">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          <div className="editorial-panel p-6">
            <h2 className="font-serif-editorial font-bold text-2xl text-[#192D32]">
              Who this book is for
            </h2>
            <ul className="mt-4 space-y-3 text-base text-[#192D32]">
              {edition.whoItIsFor.map((item, idx) => (
                <li key={idx} className="flex items-start gap-2.5">
                  <span className="text-[#934825] font-bold shrink-0">·</span>
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </div>

          <div className="editorial-panel p-6">
            <h2 className="font-serif-editorial font-bold text-2xl text-[#192D32]">
              What readers can practise
            </h2>
            <ul className="mt-4 space-y-3 text-base text-[#192D32]">
              {edition.whatReadersPractise.map((item, idx) => (
                <li key={idx} className="flex items-start gap-2.5">
                  <span className="text-[#934825] font-bold shrink-0">·</span>
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      {/* Contents Menu (Verbatim HTML Excerpt Chapters + Complete 43-entry PDF Table of Contents) */}
      <section id="book-contents-menu" aria-labelledby="contents-heading" className="py-10 border-b border-[#192D32]/20">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
          <div>
            <p className="text-xs font-bold tracking-wide text-[#934825]">
              Contents &amp; Chapter Navigation
            </p>
            <h2 id="contents-heading" className="mt-1 font-serif-editorial font-bold text-2xl sm:text-3xl text-[#192D32]">
              Read the Verbatim Online Excerpt (10 Complete Sections)
            </h2>
            <p className="mt-1 text-base text-[#3A4F54]">
              Select any section below to read it immediately in reflowable HTML.
            </p>
          </div>

          <button
            type="button"
            onClick={() => setShowFullToc((prev) => !prev)}
            aria-expanded={showFullToc}
            className="btn-secondary text-sm self-start sm:self-auto"
          >
            {showFullToc
              ? 'Hide complete 157-page PDF table of contents'
              : 'Show complete 157-page PDF table of contents (pp. 2–4)'}
          </button>
        </div>

        {/* 10 Online Excerpt Chapters Grid */}
        <div className="mt-6 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3.5">
          {bookExcerptChapters.map((chap) => {
            const isSelected = chap.id === activeChapter.id;
            return (
              <button
                key={chap.id}
                type="button"
                onClick={() => selectChapter(chap.id)}
                aria-current={isSelected ? 'true' : undefined}
                className={`text-left p-4 border transition-colors min-h-[68px] flex flex-col justify-between ${
                  isSelected
                    ? 'bg-[#192D32] text-[#F7F3E8] border-[#192D32]'
                    : 'bg-[#F7F3E8] text-[#192D32] border-[#192D32]/25 hover:bg-[#EFE9D8]'
                }`}
              >
                <span className="font-serif-editorial font-bold text-lg leading-snug">
                  {chap.title}
                </span>
                <span
                  className={`mt-2 text-xs font-mono-code ${
                    isSelected ? 'text-[#D88B68]' : 'text-[#934825]'
                  }`}
                >
                  {chap.pdfPages} · {isSelected ? 'Currently reading' : 'Read section →'}
                </span>
              </button>
            );
          })}
        </div>

        {/* Complete 43-entry Table of Contents from PDF pp. 2-4 */}
        {showFullToc && (
          <div className="mt-8 editorial-panel-subtle p-6">
            <h3 className="font-serif-editorial font-bold text-xl text-[#192D32]">
              Complete Table of Contents — December 2026 PDF Edition (Pages 2–4)
            </h3>
            <p className="mt-1 text-sm text-[#3A4F54]">
              Choose a title. Sections included in the online HTML excerpt open directly below; all 43 sections are in the full PDF.
            </p>
            <div className="mt-5 grid grid-cols-1 md:grid-cols-2 gap-x-10 gap-y-2">
              {verifiedBookContents.map((entry) => (
                <div
                  key={`${entry.title}-${entry.page}`}
                  className="py-2 border-b border-[#192D32]/12 flex items-baseline justify-between gap-4 text-sm"
                >
                  <div>
                    {entry.excerptChapterId ? (
                      <button
                        type="button"
                        onClick={() => selectChapter(entry.excerptChapterId!)}
                        className="editorial-link font-semibold text-left"
                      >
                        {entry.title}{' '}
                        <span className="text-xs font-normal text-[#934825]">
                          (Read online)
                        </span>
                      </button>
                    ) : (
                      <span className="text-[#192D32]">{entry.title}</span>
                    )}
                  </div>
                  <span className="font-mono-code text-xs text-[#3A4F54] shrink-0">
                    p. {entry.page}
                  </span>
                </div>
              ))}
            </div>
          </div>
        )}
      </section>

      {/* Reflowable HTML Reader */}
      <section
        id="reflowable-reader"
        aria-labelledby="active-chapter-title"
        className="pt-10"
      >
        {/* Reader Controls Toolbar (Text Size, Current Chapter Indicator, Return to Contents) */}
        <div className="editorial-panel-subtle p-4 mb-8 flex flex-wrap items-center justify-between gap-4">
          <div className="flex flex-wrap items-center gap-2">
            <span className="text-sm font-semibold text-[#192D32] mr-1">
              Reading text size:
            </span>
            <button
              type="button"
              onClick={() => setFontScale('standard')}
              aria-pressed={fontScale === 'standard'}
              className={`px-3 py-1.5 min-h-[40px] text-sm font-semibold rounded-[6px] border ${
                fontScale === 'standard'
                  ? 'bg-[#14545A] text-white border-[#14545A]'
                  : 'bg-[#F7F3E8] text-[#192D32] border-[#192D32]/30'
              }`}
            >
              18 px (Standard)
            </button>
            <button
              type="button"
              onClick={() => setFontScale('large')}
              aria-pressed={fontScale === 'large'}
              className={`px-3 py-1.5 min-h-[40px] text-sm font-semibold rounded-[6px] border ${
                fontScale === 'large'
                  ? 'bg-[#14545A] text-white border-[#14545A]'
                  : 'bg-[#F7F3E8] text-[#192D32] border-[#192D32]/30'
              }`}
            >
              20 px (Large)
            </button>
            <button
              type="button"
              onClick={() => setFontScale('xlarge')}
              aria-pressed={fontScale === 'xlarge'}
              className={`px-3 py-1.5 min-h-[40px] text-sm font-semibold rounded-[6px] border ${
                fontScale === 'xlarge'
                  ? 'bg-[#14545A] text-white border-[#14545A]'
                  : 'bg-[#F7F3E8] text-[#192D32] border-[#192D32]/30'
              }`}
            >
              22 px (Extra Large)
            </button>
          </div>

          <div className="flex flex-wrap items-center gap-3 w-full sm:w-auto min-w-0">
            <label htmlFor="chapter-quick-select" className="sr-only">
              Jump to excerpt chapter
            </label>
            <select
              id="chapter-quick-select"
              value={activeChapter.id}
              onChange={(e) => selectChapter(e.target.value)}
              className="min-h-[40px] px-3 py-1.5 bg-[#F7F3E8] border border-[#192D32]/40 text-[#192D32] text-sm font-semibold rounded-[6px] w-full sm:w-auto max-w-full min-w-0 truncate"
            >
              {bookExcerptChapters.map((c) => (
                <option key={c.id} value={c.id}>
                  {c.title} ({c.pdfPages})
                </option>
              ))}
            </select>

            <button
              type="button"
              onClick={scrollToContents}
              className="editorial-link text-sm font-semibold whitespace-nowrap min-h-[40px] inline-flex items-center"
            >
              ↑ Return to contents
            </button>
          </div>
        </div>

        {/* Active Chapter Body + Conditional Checking Margin */}
        <article className="editorial-panel p-6 sm:p-10">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
            {/* When a chapter has no useful margin note, give the space back to the reader */}
            <div
              className={
                activeChapter.checkingMarginNote ? 'lg:col-span-8' : 'lg:col-span-12'
              }
            >
              {activeChapter.routeKicker && (
                <p className="text-xs font-bold tracking-wide text-[#934825]">
                  {activeChapter.routeKicker}
                </p>
              )}
              <h2
                id="active-chapter-title"
                className="mt-1 font-serif-editorial font-bold text-3xl sm:text-4xl text-[#192D32] pb-4 border-b-2 border-[#14545A]"
              >
                {activeChapter.title}
              </h2>

              <div className={`mt-6 font-serif-editorial book-measure space-y-6 text-[#192D32] ${fontSizeClass}`}>
                {activeChapter.blocks.map((block, index) => (
                  <BookBlockRenderer key={index} block={block} />
                ))}
              </div>
            </div>

            {/* Checking Margin for Chapter Context (omitted when chapter has no note) */}
            {activeChapter.checkingMarginNote && (
              <aside
                aria-label="Chapter checking margin"
                className="lg:col-span-4 border-t border-[#934825]/40 pt-4 mt-4 lg:mt-0 lg:border-t-0 lg:border-l lg:pl-6 font-sans-ui"
              >
                <p className="text-xs font-bold tracking-wide text-[#934825]">
                  The Checking Margin · Chapter Context
                </p>
                <p className="mt-2 text-sm text-[#192D32] leading-relaxed">
                  {activeChapter.checkingMarginNote}
                </p>
                <div className="mt-4 pt-3 border-t border-[#192D32]/15">
                  <CheckingEndpointLink
                    label={`Verified source: ${activeChapter.pdfPages} in Dec 2026 PDF`}
                    href={edition.pdfUrl}
                    external={true}
                    hasVerifiedSource={true}
                    metaNote="Verbatim passage from The Foundations of Modern AI"
                  />
                </div>
              </aside>
            )}
          </div>

          {/* Chapter Footer Navigation & Return to Contents */}
          <div className="mt-10 pt-6 border-t border-[#192D32]/20 flex flex-wrap items-center justify-between gap-4 font-sans-ui">
            <div className="flex flex-wrap items-center gap-3">
              {prevChapter && (
                <button
                  type="button"
                  onClick={() => selectChapter(prevChapter.id)}
                  className="btn-secondary text-sm"
                >
                  ← Previous: {prevChapter.title}
                </button>
              )}
              {nextChapter && (
                <button
                  type="button"
                  onClick={() => selectChapter(nextChapter.id)}
                  className="btn-primary text-sm"
                >
                  Next: {nextChapter.title} →
                </button>
              )}
            </div>

            <button
              type="button"
              onClick={scrollToContents}
              className="editorial-link text-sm font-semibold min-h-[44px] inline-flex items-center"
            >
              ↑ Return to contents menu
            </button>
          </div>
        </article>
      </section>
    </div>
  );
};

const BookBlockRenderer: React.FC<{ block: BookExcerptBlock }> = ({ block }) => {
  switch (block.type) {
    case 'paragraph':
      return <p>{block.text}</p>;

    case 'subheading':
      return (
        <h3 className="font-sans-ui font-bold text-xl sm:text-2xl text-[#192D32] pt-3">
          {block.text}
        </h3>
      );

    case 'callout':
      return (
        <div className="editorial-panel-subtle p-5 font-sans-ui text-base border border-[#192D32]/25">
          {block.heading && (
            <p className="font-bold text-[#192D32] mb-1.5">{block.heading}</p>
          )}
          <p className="text-[#192D32]">{block.text}</p>
        </div>
      );

    case 'notice-box':
      return (
        <div className="editorial-panel-subtle p-5 font-sans-ui text-base border border-[#934825]/50">
          {block.heading && (
            <p className="font-bold text-sm tracking-wide text-[#934825] mb-3">
              {block.heading}
            </p>
          )}
          <ul className="space-y-2 text-[#192D32]">
            {block.items?.map((line, i) => (
              <li key={i} className="leading-snug">
                {line}
              </li>
            ))}
          </ul>
        </div>
      );

    case 'dialogue':
      return (
        <div className="editorial-panel-subtle p-5 font-sans-ui text-base space-y-4">
          <div>
            <p className="text-xs font-bold tracking-wide text-[#14545A]">
              {block.dialoguePromptLabel}
            </p>
            <div className="mt-1.5 p-3.5 bg-[#F7F3E8] border border-[#192D32]/20 text-[#192D32]">
              {block.dialoguePromptText}
            </div>
          </div>
          <div>
            <p className="text-xs font-bold tracking-wide text-[#934825]">
              {block.dialogueReplyLabel}
            </p>
            <div className="mt-1.5 p-3.5 bg-[#F7F3E8] border border-[#192D32]/20 text-[#192D32]">
              {block.dialogueReplyText}
            </div>
          </div>
        </div>
      );

    case 'list':
      return (
        <ul className="space-y-2.5 pl-1">
          {block.items?.map((item, i) => (
            <li key={i} className="flex items-start gap-2.5">
              <span className="text-[#934825] font-bold shrink-0">·</span>
              <span>{item}</span>
            </li>
          ))}
        </ul>
      );

    case 'code':
      return (
        <div className="font-sans-ui space-y-3">
          {block.heading && (
            <p className="text-xs font-bold tracking-wide text-[#934825]">
              {block.heading}
            </p>
          )}
          <pre className="p-4 bg-[#192D32] text-[#F7F3E8] font-mono-code text-sm overflow-x-auto leading-relaxed">
            <code>{block.code}</code>
          </pre>
          {block.output && (
            <div>
              <p className="text-xs font-bold tracking-wide text-[#14545A] mb-1">
                Verified execution output (Python 3.12.8 — 2 December 2026):
              </p>
              <pre className="p-4 bg-[#EFE9D8] border border-[#192D32]/25 text-[#192D32] font-mono-code text-sm overflow-x-auto leading-relaxed">
                <code>{block.output}</code>
              </pre>
            </div>
          )}
        </div>
      );

    case 'diagram':
      return (
        <figure className="editorial-panel-subtle p-5 font-sans-ui">
          {block.diagramId === 'origin-process' && (
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-sm">
              <div className="p-3.5 bg-[#F7F3E8] border border-[#192D32]/30">
                <span className="font-mono-code font-bold text-[#14545A]">01</span>
                <p className="font-semibold text-[#192D32] mt-1">A Reel sparks a question</p>
              </div>
              <div className="p-3.5 bg-[#F7F3E8] border border-[#192D32]/30">
                <span className="font-mono-code font-bold text-[#14545A]">02</span>
                <p className="font-semibold text-[#192D32] mt-1">Read the original works</p>
              </div>
              <div className="p-3.5 bg-[#F7F3E8] border border-[#192D32]/30">
                <span className="font-mono-code font-bold text-[#14545A]">03</span>
                <p className="font-semibold text-[#192D32] mt-1">Explain, try and check</p>
              </div>
              <div className="p-3.5 bg-[#F7F3E8] border border-[#934825]/40">
                <span className="font-mono-code font-bold text-[#934825]">04</span>
                <p className="font-semibold text-[#192D32] mt-1">Observe readers (still pending)</p>
              </div>
            </div>
          )}

          {block.diagramId === 'verify-notice' && (
            <div className="space-y-3 text-sm">
              <p className="font-bold text-[#192D32]">A reply must agree with its source</p>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <div className="p-3.5 bg-[#F7F3E8] border border-[#14545A]">
                  <p className="font-bold text-[#14545A]">Example reply</p>
                  <p className="mt-1">Drawing: £5. Book by telephone. Check access.</p>
                </div>
                <div className="p-3.5 bg-[#F7F3E8] border border-[#934825]">
                  <p className="font-bold text-[#934825]">Notice lines</p>
                  <p className="mt-1">L4 Drawing: £5 · L6 Book by phone · L7 Entrance and lift</p>
                </div>
              </div>
              <div className="p-3 bg-[#F7F3E8] border border-[#192D32]/30">
                <span className="font-bold">Follow-up message box:</span> “Which line supports that?”
              </div>
            </div>
          )}

          {block.diagramId === 'request-steps' && (
            <div className="grid grid-cols-2 sm:grid-cols-3 gap-2.5 text-sm">
              {[
                { step: '1. Goal', desc: 'What would be useful?' },
                { step: '2. Context', desc: 'What matters here?' },
                { step: '3. Source', desc: 'What should it work from?' },
                { step: '4. Output', desc: 'How should it be presented?' },
                { step: '5. Revision', desc: 'What is missing or weak?' },
                { step: '6. Verification', desc: 'What supports each claim?' }
              ].map((s) => (
                <div key={s.step} className="p-3 bg-[#F7F3E8] border border-[#192D32]/25">
                  <p className="font-bold text-[#14545A]">{s.step}</p>
                  <p className="text-xs text-[#3A4F54] mt-0.5">{s.desc}</p>
                </div>
              ))}
            </div>
          )}

          {block.diagramCaption && (
            <figcaption className="mt-3 text-xs text-[#3A4F54] leading-relaxed">
              {block.diagramCaption}
            </figcaption>
          )}
        </figure>
      );

    default:
      return null;
  }
};
