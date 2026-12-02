import React from 'react';
import {
  profileData,
  employerRoutes,
  getPublicExperienceTimeline,
  bookEditions
} from '../utils/portfolio';
import { CheckingEndpointLink } from './BrandMark';

interface HomeViewProps {
  onNavigate: (path: string) => void;
}

export const HomeView: React.FC<HomeViewProps> = ({ onNavigate }) => {
  const book = bookEditions[0];
  const publicTimeline = getPublicExperienceTimeline();

  const handleLink = (e: React.MouseEvent<HTMLAnchorElement>, path: string) => {
    e.preventDefault();
    onNavigate(path);
  };

  return (
    <div>
      {/* 1 & 2. OPENING SPREAD: Left (Intro + Interview/CV actions), Right (Oversized Typeset Book Title + 3 Functional Chapter Anchors) */}
      <section
        aria-labelledby="home-h1"
        className="max-w-[1200px] mx-auto px-4 sm:px-6 lg:px-8 pt-10 pb-12 sm:pt-14 sm:pb-16"
      >
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-stretch">
          {/* Left Column: H1 "Raihan Patel", exact first-person intro, and primary actions */}
          <div className="lg:col-span-6 flex flex-col justify-between">
            <div>
              <p className="text-sm font-semibold tracking-wide text-[#934825]">
                {profileData.location} · Cybersecurity, IT Support &amp; Practical AI
              </p>
              <h1
                id="home-h1"
                className="mt-2 font-serif-editorial font-bold text-4xl sm:text-5xl lg:text-[3.5rem] text-[#192D32] tracking-tight leading-[1.08]"
              >
                {profileData.publicBrandName}
              </h1>
              <p className="mt-5 font-serif-editorial text-xl sm:text-2xl text-[#192D32] leading-[1.5]">
                {profileData.homepageIntro}
              </p>
            </div>

            <div className="mt-8 pt-6 border-t border-[#192D32]/20">
              <div className="flex flex-wrap items-center gap-3.5">
                <a
                  href="/hire"
                  onClick={(e) => handleLink(e, '/hire')}
                  className="btn-primary"
                >
                  Invite me to interview
                </a>
                <a
                  href="/cv"
                  onClick={(e) => handleLink(e, '/cv')}
                  className="btn-secondary"
                >
                  View my CVs
                </a>
              </div>
              <p className="mt-3 text-sm text-[#3A4F54]">
                Confirmed availability: <strong className="text-[#192D32]">{profileData.availability.days}</strong> · Direct email without LinkedIn or account login.
              </p>
            </div>
          </div>

          {/* Right Column: Oversized Typeset Book Title Treatment, Edition Line, Real Reading Link & Narrow Strip of 3 Actual Contents Entries */}
          <div className="lg:col-span-6 editorial-panel p-6 sm:p-8 flex flex-col justify-between border border-[#192D32]/30 bg-[#EFE9D8]/60">
            <div>
              <div className="flex items-center justify-between gap-4 border-b border-[#934825]/40 pb-3">
                <span className="text-xs font-bold tracking-wide text-[#934825]">
                  {book.kicker}
                </span>
                <span className="font-mono-code text-xs text-[#3A4F54]">
                  157 pages · Dec 2026
                </span>
              </div>

              {/* Oversized typeset book title — every word real selectable text */}
              <h2 className="mt-5 font-serif-editorial font-bold text-3xl sm:text-4xl lg:text-[2.75rem] text-[#192D32] leading-[1.1] tracking-tight">
                {book.title}
              </h2>
              <p className="mt-2 font-serif-editorial italic text-lg sm:text-xl text-[#192D32]">
                {book.subtitle}
              </p>
              <p className="mt-2 text-sm text-[#3A4F54]">
                By <strong className="text-[#192D32]">{book.author}</strong> · {book.editionLine}
              </p>
              <p className="mt-1 text-xs text-[#3A4F54]">
                27 research works · 6 optional Python labs · Practical challenges · A flexible 12-week plan
              </p>

              {/* Narrow strip of three actual contents entries with functional verified chapter anchors */}
              <div
                aria-label="Selected book chapters"
                className="mt-6 border-t border-b border-[#192D32]/20 divide-y divide-[#192D32]/15"
              >
                <a
                  href="/book?chapter=choose-your-route"
                  onClick={(e) => handleLink(e, '/book?chapter=choose-your-route')}
                  className="py-2.5 px-2 flex items-center justify-between gap-3 text-base font-medium text-[#192D32] hover:bg-[#F7F3E8] transition-colors min-h-[44px]"
                >
                  <span className="font-serif-editorial font-semibold">
                    Choose your route
                  </span>
                  <span className="font-mono-code text-xs text-[#934825] shrink-0">
                    p. 10 →
                  </span>
                </a>
                <a
                  href="/book?chapter=first-ten-minutes"
                  onClick={(e) => handleLink(e, '/book?chapter=first-ten-minutes')}
                  className="py-2.5 px-2 flex items-center justify-between gap-3 text-base font-medium text-[#192D32] hover:bg-[#F7F3E8] transition-colors min-h-[44px]"
                >
                  <span className="font-serif-editorial font-semibold">
                    Your first ten minutes with AI
                  </span>
                  <span className="font-mono-code text-xs text-[#934825] shrink-0">
                    p. 14 →
                  </span>
                </a>
                <a
                  href="/book?chapter=ask-clearly"
                  onClick={(e) => handleLink(e, '/book?chapter=ask-clearly')}
                  className="py-2.5 px-2 flex items-center justify-between gap-3 text-base font-medium text-[#192D32] hover:bg-[#F7F3E8] transition-colors min-h-[44px]"
                >
                  <span className="font-serif-editorial font-semibold">
                    Ask clearly. Check carefully.
                  </span>
                  <span className="font-mono-code text-xs text-[#934825] shrink-0">
                    p. 23 →
                  </span>
                </a>
              </div>
            </div>

            <div className="mt-6 flex flex-wrap items-center justify-between gap-4">
              <CheckingEndpointLink
                label="Read online or download the 157-page PDF"
                href="/book"
                hasVerifiedSource={true}
                onNavigate={onNavigate}
              />
            </div>
          </div>
        </div>
      </section>

      {/* 3. BROAD INK-COLOURED PANEL FOR POSTFORGE AI */}
      <section aria-labelledby="postforge-panel-heading" className="editorial-panel-ink py-12 sm:py-16">
        <div className="max-w-[1200px] mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-start">
            {/* Main Column */}
            <div className="lg:col-span-8">
              <p className="text-xs font-bold tracking-wide text-[#D88B68]">
                Flagship Technical Case Study · PostForge AI (Nov 2026–Present)
              </p>
              <h2
                id="postforge-panel-heading"
                className="mt-2 font-serif-editorial font-bold text-3xl sm:text-4xl text-[#F7F3E8] leading-[1.15]"
              >
                “The scheduled time passed. Did the post actually publish?”
              </h2>
              <p className="mt-4 text-lg text-[#E5DFCE] book-measure leading-relaxed">
                I built PostForge AI to automate LinkedIn publishing with scheduling, human approval controls, a mobile dashboard, GitHub Actions workflows, and duplicate protection. While testing failures, I treated three events as distinct pieces of evidence: a queued item in the database, a successful HTTP response from the API, and a visible post actually published on LinkedIn.
              </p>
              <div className="mt-6 flex flex-wrap items-center gap-4">
                <a
                  href="/work/postforge-ai"
                  onClick={(e) => handleLink(e, '/work/postforge-ai')}
                  className="btn-primary"
                >
                  Read the PostForge AI case study
                </a>
                <a
                  href="/work"
                  onClick={(e) => handleLink(e, '/work')}
                  className="btn-secondary-on-ink"
                >
                  See all work &amp; labs
                </a>
              </div>
            </div>

            {/* Checking Margin (becomes a short labelled line beneath the passage on mobile) */}
            <aside
              aria-label="PostForge AI checking margin"
              className="lg:col-span-4 border-t border-[#D88B68]/40 pt-4 mt-2 lg:mt-0 lg:border-t-0 lg:border-l lg:pl-6"
            >
              <p className="text-xs font-bold tracking-wide text-[#D88B68]">
                The Checking Margin · Evidence
              </p>
              <p className="mt-2 text-sm text-[#E5DFCE] leading-relaxed">
                My contribution included defining requirements, testing behaviour, investigating scheduling and deployment failures in error logs, and verifying results end to end.
              </p>
              <div className="mt-4 pt-3 border-t border-[#F7F3E8]/15">
                <CheckingEndpointLink
                  label="Inspect the public code"
                  href="https://github.com/SalamCircle/postforge-ai"
                  external={true}
                  hasVerifiedSource={true}
                  onDark={true}
                  metaNote="github.com/SalamCircle/postforge-ai · Verified live (HTTP 200)"
                />
              </div>
            </aside>
          </div>
        </div>
      </section>

      {/* 4. THREE PLAIN-LANGUAGE EMPLOYER ROUTES */}
      <section
        aria-labelledby="employer-routes-heading"
        className="max-w-[1200px] mx-auto px-4 sm:px-6 lg:px-8 py-12 sm:py-16 border-b border-[#192D32]/20"
      >
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
          <div>
            <p className="text-xs font-bold tracking-wide text-[#934825]">
              Direct Employer Routes
            </p>
            <h2
              id="employer-routes-heading"
              className="mt-1 font-serif-editorial font-bold text-2xl sm:text-3xl text-[#192D32]"
            >
              Choose what you want to inspect
            </h2>
            <p className="mt-1 text-base text-[#3A4F54]">
              Each route opens a short, shareable view with relevant work examples, the closest matching CV, and a direct interview action.
            </p>
          </div>
          <a
            href="/work"
            onClick={(e) => handleLink(e, '/work')}
            className="editorial-link text-base font-semibold whitespace-nowrap min-h-[44px] inline-flex items-center"
          >
            See all work →
          </a>
        </div>

        <div className="mt-7 grid grid-cols-1 md:grid-cols-3 gap-6">
          {employerRoutes.map((route) => (
            <div
              key={route.id}
              className="editorial-panel p-6 flex flex-col justify-between border border-[#192D32]/25 hover:bg-[#EFE9D8]/60 transition-colors"
            >
              <div>
                <h3 className="font-serif-editorial font-bold text-xl sm:text-2xl text-[#192D32]">
                  <a
                    href={route.slug}
                    onClick={(e) => handleLink(e, route.slug)}
                    className="editorial-link"
                  >
                    “{route.buttonLabel}”
                  </a>
                </h3>
                <p className="mt-3 text-base text-[#192D32] leading-relaxed">
                  {route.lead}
                </p>
              </div>

              <div className="mt-6 pt-4 border-t border-[#192D32]/15 flex items-center justify-between">
                <a
                  href={route.slug}
                  onClick={(e) => handleLink(e, route.slug)}
                  className="btn-secondary text-sm w-full justify-between"
                >
                  <span>Open {route.id === 'ai' ? 'AI work' : route.id.replace('-', ' ')} view</span>
                  <span aria-hidden="true">→</span>
                </a>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* 5. COMPACT EXPERIENCE INDEX & ABOUT INTRODUCTION */}
      <section
        aria-labelledby="experience-index-heading"
        className="max-w-[1200px] mx-auto px-4 sm:px-6 lg:px-8 py-12 sm:py-16"
      >
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-start">
          {/* Compact Experience Index (8 columns) */}
          <div className="lg:col-span-7">
            <div className="flex flex-wrap items-baseline justify-between gap-3 border-b-2 border-[#192D32] pb-3">
              <h2
                id="experience-index-heading"
                className="font-serif-editorial font-bold text-2xl sm:text-3xl text-[#192D32]"
              >
                Experience &amp; Education Index
              </h2>
              <a
                href="/work"
                onClick={(e) => handleLink(e, '/work')}
                className="editorial-link text-sm font-semibold whitespace-nowrap"
              >
                Full work &amp; lab records →
              </a>
            </div>

            <div className="divide-y divide-[#192D32]/20">
              {publicTimeline.map((item) => (
                <article key={item.id} className="py-5">
                  <div className="flex flex-col sm:flex-row sm:items-baseline justify-between gap-1">
                    <h3 className="font-serif-editorial font-bold text-xl text-[#192D32]">
                      {item.caseStudySlug ? (
                        <a
                          href={`/work/${item.caseStudySlug}`}
                          onClick={(e) => handleLink(e, `/work/${item.caseStudySlug}`)}
                          className="editorial-link"
                        >
                          {item.organisation} — {item.title}
                        </a>
                      ) : (
                        <span>
                          {item.organisation} — {item.title}
                        </span>
                      )}
                    </h3>
                    <span className="font-mono-code text-xs text-[#934825] shrink-0">
                      {item.period}
                    </span>
                  </div>
                  <p className="mt-1 text-xs font-semibold text-[#3A4F54]">
                    {item.category} · {item.location}
                  </p>
                  <p className="mt-2 text-base text-[#192D32] leading-relaxed">
                    {item.summary}
                  </p>

                  {(item.evidenceLink || item.checkingMarginNote) && (
                    <div className="mt-3 pt-2.5 border-t border-[#934825]/30 flex flex-wrap items-center justify-between gap-3">
                      {item.evidenceLink ? (
                        <CheckingEndpointLink
                          label={item.evidenceLink.label}
                          href={item.evidenceLink.url}
                          external={item.evidenceLink.external}
                          hasVerifiedSource={true}
                          onNavigate={onNavigate}
                        />
                      ) : (
                        <span className="text-xs text-[#3A4F54]">
                          Checking note: {item.checkingMarginNote}
                        </span>
                      )}
                    </div>
                  )}
                </article>
              ))}
            </div>
          </div>

          {/* About Introduction Opening with "Hi, I’m Raihan." (5 columns) */}
          <aside
            aria-labelledby="about-raihan-heading"
            className="lg:col-span-5 editorial-panel-subtle p-6 sm:p-8"
          >
            <p className="text-xs font-bold tracking-wide text-[#934825]">
              About &amp; Working Approach
            </p>
            <h2
              id="about-raihan-heading"
              className="mt-1 font-serif-editorial font-bold text-2xl sm:text-3xl text-[#192D32]"
            >
              {profileData.aboutOpening}
            </h2>
            <div className="mt-4 space-y-4 text-base text-[#192D32] leading-relaxed">
              {profileData.aboutParagraphs.map((para, idx) => (
                <p key={idx}>{para}</p>
              ))}
            </div>

            <div className="mt-6 pt-5 border-t border-[#192D32]/20">
              <h3 className="text-sm font-bold text-[#192D32]">
                Target roles (December 2026–2031)
              </h3>
              <ul className="mt-2 space-y-1.5 text-sm text-[#192D32]">
                {profileData.preferredRoles.map((role) => (
                  <li key={role} className="flex items-start gap-2">
                    <span className="text-[#934825] font-bold">·</span>
                    <span>{role}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="mt-6 pt-5 border-t border-[#192D32]/20 flex flex-wrap items-center gap-3">
              <a
                href="/hire"
                onClick={(e) => handleLink(e, '/hire')}
                className="btn-primary text-sm"
              >
                Invite me to interview
              </a>
              <a
                href="/cv"
                onClick={(e) => handleLink(e, '/cv')}
                className="btn-secondary text-sm"
              >
                Open CV Centre
              </a>
            </div>
          </aside>
        </div>
      </section>
    </div>
  );
};
