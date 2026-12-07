import React, { useState } from 'react';
import { profile } from '../content/profile';
import { bookEditions } from '../content/book';
import { brandVisualAssets } from '../content/work';
import { useGitHubRepoTelemetry } from '../utils/liveTelemetry';
import { CheckingEndpointLink } from './BrandMark';

interface HomeViewProps {
  onNavigate: (path: string) => void;
  onJumpToBookChapter?: (chapterId: string) => void;
}

/**
 * World-Class Enterprise Flagship Homepage for Raihan Patel.
 * Engineered with strict 60-30-10 Cool Slate & Pure White architecture,
 * cognitive clarity (1 primary CTA + 1 secondary CTA per decision block),
 * zero clipped/hidden CTAs, and 5 bespoke 8K architectural/hardware visuals.
 */
export const HomeView: React.FC<HomeViewProps> = ({ onNavigate }) => {
  const [selectedStageIndex, setSelectedStageIndex] = useState<number>(1);
  const activeStage =
    profile.evidenceLineStages[selectedStageIndex] || profile.evidenceLineStages[0];
  const currentBook = bookEditions[0];
  const { telemetry } = useGitHubRepoTelemetry('SalamCircle/postforge-ai');

  const handleLink = (e: React.MouseEvent<HTMLAnchorElement>, path: string) => {
    e.preventDefault();
    onNavigate(path);
  };

  return (
    <div className="bg-white text-[#0F172A]">
      {/* 1. EXECUTIVE ENTERPRISE HERO — COGNITIVE CLARITY & ARCHITECTURAL PRESENCE */}
      <section className="border-b border-[#E2E8F0] bg-gradient-to-b from-[#F8FAFC] to-white">
        <div className="mx-auto max-w-7xl px-4 pt-10 pb-14 sm:px-6 lg:px-8 lg:pt-16 lg:pb-20">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-stretch">
            {/* Left Column (6 cols): Clear Proposition & Disciplined CTA Hierarchy */}
            <div className="lg:col-span-6 flex flex-col justify-between space-y-6">
              <div className="space-y-4">
                <div className="flex flex-wrap items-center gap-2 text-xs font-medium text-[#475569]">
                  <span className="font-semibold text-[#1D4ED8]">{profile.brandDirection}</span>
                  <span aria-hidden="true">·</span>
                  <span>{profile.location}</span>
                  <span aria-hidden="true">·</span>
                  <span>Systems, Security &amp; Publishing</span>
                </div>

                <h1 className="font-display text-4xl sm:text-5xl lg:text-[3.5rem] font-bold tracking-tight text-[#0F172A] leading-[1.08]">
                  {profile.publicBrandName}
                </h1>

                <p className="text-lg sm:text-xl font-semibold text-[#1E293B] leading-snug">
                  {profile.heroSubtitle}
                </p>

                <p className="text-base text-[#475569] leading-relaxed">
                  {profile.heroLead} Every system I build and every technical claim I publish is backed by inspectable source code, reproducible Python 3.12 verification scripts, and primary evidence.
                </p>
              </div>

              {/* Strict CTA Discipline: 1 Primary CTA + 1 Secondary CTA + Clean Quick-Links */}
              <div className="pt-2 space-y-5">
                <div className="flex flex-wrap items-center gap-3">
                  <a
                    href="/projects"
                    onClick={(e) => handleLink(e, '/projects')}
                    className="btn-primary"
                  >
                    Explore Products &amp; Systems
                  </a>
                  <a
                    href="/ai-library"
                    onClick={(e) => handleLink(e, '/ai-library')}
                    className="btn-secondary"
                  >
                    Read 157-Page AI Book
                  </a>
                </div>

                <div className="pt-4 border-t border-[#E2E8F0] flex flex-wrap items-center gap-x-5 gap-y-2 text-xs sm:text-sm text-[#475569]">
                  <a
                    href="/about"
                    onClick={(e) => handleLink(e, '/about')}
                    className="font-semibold text-[#0F172A] hover:text-[#1D4ED8] transition-colors"
                  >
                    Explore My Journey →
                  </a>
                  <span aria-hidden="true" className="text-[#CBD5E1]">|</span>
                  <a
                    href="/cybersecurity-lab"
                    onClick={(e) => handleLink(e, '/cybersecurity-lab')}
                    className="font-semibold text-[#0F172A] hover:text-[#1D4ED8] transition-colors"
                  >
                    Cybersecurity Lab →
                  </a>
                  <span aria-hidden="true" className="text-[#CBD5E1]">|</span>
                  <a
                    href="/career"
                    onClick={(e) => handleLink(e, '/career')}
                    className="font-semibold text-[#1D4ED8] hover:text-[#0F172A] transition-colors"
                  >
                    Professional Opportunities &amp; CV Studio →
                  </a>
                </div>
              </div>
            </div>

            {/* Right Column (6 cols): 8K Architectural Studio Visual Showcase */}
            <div className="lg:col-span-6 flex flex-col">
              <div className="rounded-xl border border-[#E2E8F0] bg-white overflow-hidden flex flex-col justify-between h-full shadow-[0_1px_3px_rgba(15,23,42,0.04)]">
                <div className="relative aspect-[16/9] w-full overflow-hidden bg-[#F8FAFC] border-b border-[#E2E8F0]">
                  <img
                    src={brandVisualAssets.heroArchitecture}
                    alt="Modern glass architectural technology studio with precision optical glass prism and engineering scale on a slate table"
                    referrerPolicy="no-referrer"
                    className="h-full w-full object-cover object-center"
                  />
                </div>

                <div className="p-6 bg-white flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                  <div>
                    <p className="text-xs font-medium text-[#64748B]">
                      Core Operating Charter · {profile.brandPhilosophy}
                    </p>
                    <p className="mt-1 font-display text-base font-bold text-[#0F172A]">
                      Verifiable Engineering Across AI, Cybersecurity &amp; Authorship
                    </p>
                  </div>
                  <a
                    href="/projects/postforge-ai"
                    onClick={(e) => handleLink(e, '/projects/postforge-ai')}
                    className="btn-secondary text-xs px-4 py-2 min-h-[40px]"
                  >
                    Inspect PostForge AI
                  </a>
                </div>
              </div>
            </div>
          </div>

          {/* Full-Width 4-Pillar Institutional Benchmark Strip */}
          <div className="mt-12 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 pt-8 border-t border-[#E2E8F0]">
            <div className="rounded-xl border border-[#E2E8F0] bg-white p-5">
              <p className="text-xs font-medium text-[#64748B]">
                Undergraduate Degree · 2026–2028
              </p>
              <p className="mt-1.5 font-display text-lg font-bold text-[#0F172A]">
                FdSc Cyber Security
              </p>
              <p className="mt-1 text-xs text-[#475569] leading-relaxed">
                Defensive Threat Detection at UCEN Manchester (Awarded by Manchester Metropolitan University).
              </p>
            </div>

            <div className="rounded-xl border border-[#E2E8F0] bg-white p-5">
              <p className="text-xs font-medium text-[#64748B]">
                Founder &amp; Lead Engineer · Live Repo
              </p>
              <p className="mt-1.5 font-display text-lg font-bold text-[#0F172A]">
                PostForge AI
              </p>
              <p className="mt-1 text-xs text-[#475569] leading-relaxed">
                Open-source LinkedIn publishing engine with human approval gates &amp; GitHub Actions.
              </p>
            </div>

            <div className="rounded-xl border border-[#E2E8F0] bg-white p-5">
              <p className="text-xs font-medium text-[#64748B]">
                Published Technical Book · 157 Pages
              </p>
              <p className="mt-1.5 font-display text-lg font-bold text-[#0F172A]">
                The Foundations of Modern AI
              </p>
              <p className="mt-1 text-xs text-[#475569] leading-relaxed">
                Complete December 2026 PDF monograph, 27 research works &amp; 6 Python 3.12.8 verification labs.
              </p>
            </div>

            <div className="rounded-xl border border-[#E2E8F0] bg-white p-5">
              <p className="text-xs font-medium text-[#64748B]">
                Academic &amp; International Distinction
              </p>
              <p className="mt-1.5 font-display text-lg font-bold text-[#0F172A]">
                Triple Distinction (DDD)
              </p>
              <p className="mt-1 text-xs text-[#475569] leading-relaxed">
                BTEC National Extended Diploma in Computing · UK Turing Scheme Scholar (Bali, 1 of 50).
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* 2. FLAGSHIP PRODUCTS, PUBLICATIONS & LABS — UNCLIPPED HIGH-CRAFT SHOWCASE */}
      <section
        aria-labelledby="flagship-showcase-heading"
        className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8"
      >
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 pb-8 border-b border-[#E2E8F0]">
          <div>
            <p className="text-xs font-semibold text-[#1D4ED8]">
              01. Flagship Products, Publications &amp; Research Labs
            </p>
            <h2
              id="flagship-showcase-heading"
              className="mt-1 font-display text-3xl sm:text-4xl font-bold text-[#0F172A]"
            >
              Engineered, Tested, and Published with Primary Evidence
            </h2>
          </div>
          <a
            href="/projects"
            onClick={(e) => handleLink(e, '/projects')}
            className="btn-secondary text-xs sm:text-sm"
          >
            View All 5 Case Studies
          </a>
        </div>

        {/* 12-Column Enterprise Showcase Grid — Every Card Has Full 16:9 Top Visual & Unclipped Bottom CTAs */}
        <div className="mt-8 grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch">
          {/* Card 1 (7 cols): PostForge AI — Flagship Product + Live GitHub Telemetry */}
          <article className="lg:col-span-7 rounded-xl border border-[#E2E8F0] bg-white overflow-hidden flex flex-col justify-between">
            <div>
              <div className="aspect-[16/9] w-full overflow-hidden bg-[#F8FAFC] border-b border-[#E2E8F0]">
                <img
                  src={brandVisualAssets.postforgeSystem}
                  alt="Isometric hardware and optical fiber orchestration render representing PostForge AI workflow nodes"
                  referrerPolicy="no-referrer"
                  className="h-full w-full object-cover object-center"
                />
              </div>

              <div className="p-6 sm:p-8">
                <div className="flex flex-wrap items-center gap-2 text-xs font-medium text-[#475569]">
                  <span className="font-semibold text-[#1D4ED8]">Flagship Product</span>
                  <span aria-hidden="true">·</span>
                  <span>Founder &amp; Lead Developer</span>
                  <span aria-hidden="true">·</span>
                  <span className="font-mono">{telemetry.language}</span>
                </div>

                <h3 className="mt-2 font-display text-2xl sm:text-3xl font-bold text-[#0F172A]">
                  PostForge AI — Automated Publishing Engine
                </h3>

                <p className="mt-3 text-base text-[#475569] leading-relaxed">
                  An open-source AI publishing engine built around human-in-the-loop approval gates, duplicate-post protection, scheduled GitHub Actions runners, and three-stage publication verification.
                </p>

                {/* Live GitHub REST API Telemetry Box */}
                <div className="mt-5 rounded-lg border border-[#E2E8F0] bg-[#F8FAFC] p-4 text-xs font-mono">
                  <div className="flex flex-wrap items-center justify-between gap-2 text-[#0F172A]">
                    <span className="font-semibold">Repository: {telemetry.fullName}</span>
                    <span className="text-[#1D4ED8] font-semibold">
                      Branch: {telemetry.defaultBranch} · Updated {telemetry.pushedAt}
                    </span>
                  </div>
                  {telemetry.latestCommits[0] && (
                    <p className="mt-1.5 text-[#475569] truncate">
                      Latest commit ({telemetry.latestCommits[0].sha}): {telemetry.latestCommits[0].message}
                    </p>
                  )}
                </div>
              </div>
            </div>

            <div className="px-6 pb-6 sm:px-8 sm:pb-8 pt-2 flex flex-wrap items-center gap-3">
              <a
                href="/projects/postforge-ai"
                onClick={(e) => handleLink(e, '/projects/postforge-ai')}
                className="btn-primary"
              >
                Inspect Product Architecture
              </a>
              <a
                href="https://github.com/SalamCircle/postforge-ai"
                target="_blank"
                rel="noopener noreferrer"
                className="btn-secondary"
              >
                Open GitHub Repository ↗
              </a>
            </div>
          </article>

          {/* Card 2 (5 cols): The Foundations of Modern AI (157-Page Book & Interactive Python Runner) */}
          <article className="lg:col-span-5 rounded-xl border border-[#E2E8F0] bg-white overflow-hidden flex flex-col justify-between">
            <div>
              <div className="aspect-[16/9] w-full overflow-hidden bg-[#F8FAFC] border-b border-[#E2E8F0]">
                <img
                  src={brandVisualAssets.bookMonograph}
                  alt="Deep-navy linen-bound technical monograph open beside a machined aluminum geometric polyhedron"
                  referrerPolicy="no-referrer"
                  className="h-full w-full object-cover object-center"
                />
              </div>

              <div className="p-6 sm:p-8">
                <div className="flex flex-wrap items-center gap-2 text-xs font-medium text-[#475569]">
                  <span className="font-semibold text-[#1D4ED8]">Flagship Publication</span>
                  <span aria-hidden="true">·</span>
                  <span>157 Pages</span>
                  <span aria-hidden="true">·</span>
                  <span>6 Python 3.12 Labs</span>
                </div>

                <h3 className="mt-2 font-display text-2xl font-bold text-[#0F172A]">
                  {currentBook.title}
                </h3>

                <p className="mt-3 text-base text-[#475569] leading-relaxed">
                  {currentBook.subtitle} Read ten verbatim chapters online, execute all six dependency-free Python 3.12.8 verification scripts live in your browser, or download the complete 157-page December 2026 PDF.
                </p>
              </div>
            </div>

            <div className="px-6 pb-6 sm:px-8 sm:pb-8 pt-2 flex flex-wrap items-center gap-3">
              <a
                href="/ai-library"
                onClick={(e) => handleLink(e, '/ai-library')}
                className="btn-primary"
              >
                Open AI Library
              </a>
              <a
                href={currentBook.pdfUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="btn-secondary"
              >
                Download 157p PDF ↗
              </a>
            </div>
          </article>

          {/* Card 3 (5 cols): Cybersecurity & Defensive Threat Detection Lab */}
          <article className="lg:col-span-5 rounded-xl border border-[#E2E8F0] bg-white overflow-hidden flex flex-col justify-between">
            <div>
              <div className="aspect-[16/9] w-full overflow-hidden bg-[#F8FAFC] border-b border-[#E2E8F0]">
                <img
                  src={brandVisualAssets.cyberNetwork}
                  alt="Enterprise network switch with organized cobalt-blue fiber-optic patch cables in a bright glass cleanroom"
                  referrerPolicy="no-referrer"
                  className="h-full w-full object-cover object-center"
                />
              </div>

              <div className="p-6 sm:p-8">
                <div className="flex flex-wrap items-center gap-2 text-xs font-medium text-[#475569]">
                  <span className="font-semibold text-[#1D4ED8]">Security &amp; Network Lab</span>
                  <span aria-hidden="true">·</span>
                  <span>UCEN Manchester</span>
                  <span aria-hidden="true">·</span>
                  <span>Cisco NetAcad</span>
                </div>

                <h3 className="mt-2 font-display text-2xl font-bold text-[#0F172A]">
                  Defensive Threat Detection &amp; Network Hardening
                </h3>

                <p className="mt-3 text-base text-[#475569] leading-relaxed">
                  Documented academic labs covering SSHv2 VTY line hardening, multi-subnet IP routing fault isolation, three-stage workflow verification, and containerised database diagnostics.
                </p>
              </div>
            </div>

            <div className="px-6 pb-6 sm:px-8 sm:pb-8 pt-2 flex flex-wrap items-center gap-3">
              <a
                href="/cybersecurity-lab"
                onClick={(e) => handleLink(e, '/cybersecurity-lab')}
                className="btn-primary"
              >
                Enter Security Lab
              </a>
              <a
                href="/for/cybersecurity"
                onClick={(e) => handleLink(e, '/for/cybersecurity')}
                className="btn-secondary"
              >
                SOC &amp; Cyber Evidence
              </a>
            </div>
          </article>

          {/* Card 4 (7 cols): Commercial Rapid Engineering & Full-Stack Architecture */}
          <article className="lg:col-span-7 rounded-xl border border-[#E2E8F0] bg-white overflow-hidden flex flex-col justify-between">
            <div>
              <div className="aspect-[16/9] w-full overflow-hidden bg-[#F8FAFC] border-b border-[#E2E8F0]">
                <img
                  src={brandVisualAssets.cloudFullstack}
                  alt="Isometric architectural model of layered optical glass and anodized aluminum modular server and database infrastructure"
                  referrerPolicy="no-referrer"
                  className="h-full w-full object-cover object-center"
                />
              </div>

              <div className="p-6 sm:p-8">
                <div className="flex flex-wrap items-center gap-2 text-xs font-medium text-[#475569]">
                  <span className="font-semibold text-[#1D4ED8]">Commercial &amp; Full-Stack Systems</span>
                  <span aria-hidden="true">·</span>
                  <span>EY Smart Futures Paid Internship</span>
                  <span aria-hidden="true">·</span>
                  <span>PostgreSQL &amp; Docker</span>
                </div>

                <h3 className="mt-2 font-display text-2xl sm:text-3xl font-bold text-[#0F172A]">
                  Rapid Production Prototypes &amp; Local Stack Diagnostics
                </h3>

                <p className="mt-3 text-base text-[#475569] leading-relaxed">
                  Shipped two live web platforms under strict team deadlines during my paid internship with EY Smart Futures in Manchester—EcoGlow (1-day sprint) and MealMind AI (4-hour sprint)—alongside full-stack PostgreSQL, Prisma ORM, and Docker systems.
                </p>
              </div>
            </div>

            <div className="px-6 pb-6 sm:px-8 sm:pb-8 pt-2 flex flex-wrap items-center gap-3">
              <a
                href="/projects/ey-smart-futures"
                onClick={(e) => handleLink(e, '/projects/ey-smart-futures')}
                className="btn-primary"
              >
                Read EY Case Study
              </a>
              <a
                href="https://ecoglow1.netlify.app/"
                target="_blank"
                rel="noopener noreferrer"
                className="btn-secondary"
              >
                EcoGlow Live ↗
              </a>
              <a
                href="https://mealmind1.netlify.app/"
                target="_blank"
                rel="noopener noreferrer"
                className="btn-secondary"
              >
                MealMind Live ↗
              </a>
            </div>
          </article>
        </div>
      </section>

      {/* 3. ENGINEERING GOVERNANCE & VERIFICATION POLICY CHARTER ("THE EVIDENCE LINE") */}
      <section
        aria-labelledby="evidence-line-heading"
        className="border-y border-[#E2E8F0] bg-[#F8FAFC]"
      >
        <div className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8">
          <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-4 pb-8 border-b border-[#E2E8F0]">
            <div>
              <p className="text-xs font-semibold text-[#1D4ED8]">
                02. Engineering Governance &amp; Verification Policy
              </p>
              <h2
                id="evidence-line-heading"
                className="mt-1 font-display text-3xl sm:text-4xl font-bold text-[#0F172A]"
              >
                The Evidence Line — 5-Stage Verification Standard
              </h2>
            </div>
            <p className="text-sm text-[#475569] max-w-md">
              Our institutional policy: no technical claim, AI output, or CV statement is published without an inspectable verification trail.
            </p>
          </div>

          {/* 5-Stage Segmented Control Bar */}
          <div
            role="tablist"
            aria-label="Stages of The Evidence Line"
            className="mt-8 grid grid-cols-1 sm:grid-cols-5 gap-3"
          >
            {profile.evidenceLineStages.map((stage, index) => {
              const isSelected = index === selectedStageIndex;
              return (
                <button
                  key={stage.stage}
                  type="button"
                  role="tab"
                  aria-selected={isSelected}
                  onClick={() => setSelectedStageIndex(index)}
                  className={`text-left p-4 rounded-xl border transition-all cursor-pointer ${
                    isSelected
                      ? 'bg-[#0F172A] text-white border-[#0F172A] shadow-sm'
                      : 'bg-white text-[#0F172A] border-[#E2E8F0] hover:border-[#0F172A]'
                  }`}
                >
                  <div className="flex items-center justify-between text-xs font-mono">
                    <span className={isSelected ? 'text-[#60A5FA] font-semibold' : 'text-[#1D4ED8] font-semibold'}>
                      {stage.stepNumber}. {stage.stage}
                    </span>
                    <span
                      className={`h-2 w-2 rounded-xs ${
                        isSelected ? 'bg-[#60A5FA]' : 'bg-[#CBD5E1]'
                      }`}
                    />
                  </div>
                  <p
                    className={`mt-2 text-xs font-medium leading-snug ${
                      isSelected ? 'text-white/90' : 'text-[#475569]'
                    }`}
                  >
                    {stage.headline}
                  </p>
                </button>
              );
            })}
          </div>

          {/* Selected Stage Policy & Evidence Workbench */}
          <div
            role="tabpanel"
            className="mt-6 rounded-xl border border-[#E2E8F0] bg-white p-6 sm:p-8"
          >
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
              <div className="lg:col-span-7 space-y-4">
                <div className="flex items-center gap-2 text-xs font-mono font-semibold text-[#1D4ED8]">
                  <span>Policy Stage {activeStage.stepNumber}</span>
                  <span>·</span>
                  <span>{activeStage.stage} Standard</span>
                </div>
                <h3 className="font-display text-2xl sm:text-3xl font-bold text-[#0F172A]">
                  {activeStage.headline}
                </h3>
                <p className="text-base text-[#475569] leading-relaxed">
                  {activeStage.summary}
                </p>
                <div className="pt-2 flex flex-wrap items-center gap-3">
                  <a
                    href={activeStage.ctaHref}
                    onClick={(e) => handleLink(e, activeStage.ctaHref)}
                    className="btn-primary"
                  >
                    {activeStage.ctaLabel}
                  </a>
                  <a
                    href={activeStage.secondaryRouteHref}
                    onClick={(e) => handleLink(e, activeStage.secondaryRouteHref)}
                    className="btn-secondary"
                  >
                    {activeStage.secondaryRouteLabel}
                  </a>
                </div>
              </div>

              <div className="lg:col-span-5 rounded-xl border border-[#E2E8F0] bg-[#F8FAFC] p-6">
                <p className="font-display text-xs font-bold tracking-wide text-[#0F172A]">
                  Verified Primary Artefacts at This Stage
                </p>
                <ul className="mt-4 space-y-3 text-sm text-[#334155]">
                  {activeStage.proofItems.map((item, i) => (
                    <li
                      key={i}
                      className="border-b border-[#E2E8F0] pb-3 last:border-b-0 last:pb-0 leading-relaxed flex items-start gap-2.5"
                    >
                      <span className="font-mono text-xs font-bold text-[#1D4ED8] mt-0.5">
                        0{i + 1}
                      </span>
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 4. COMPLETE PLATFORM DIRECTORY — CONSISTENT ENTERPRISE CARDS & BUTTONS */}
      <section
        aria-labelledby="ecosystem-directory-heading"
        className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8"
      >
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 pb-8 border-b border-[#E2E8F0]">
          <div>
            <p className="text-xs font-semibold text-[#1D4ED8]">
              03. Institutional Directory
            </p>
            <h2
              id="ecosystem-directory-heading"
              className="mt-1 font-display text-2xl sm:text-3xl font-bold text-[#0F172A]"
            >
              Complete Brand, Research &amp; Career Ecosystem
            </h2>
          </div>
          <p className="text-sm text-[#475569]">
            Direct access to my 2023–2036 journey, verified credentials, engineering notes, and interactive CV Studio.
          </p>
        </div>

        <div className="mt-8 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 items-stretch">
          <div className="rounded-xl border border-[#E2E8F0] bg-white p-6 flex flex-col justify-between">
            <div>
              <p className="text-xs font-semibold text-[#1D4ED8]">
                02 · Company &amp; Journey
              </p>
              <h3 className="mt-2 font-display text-xl font-bold text-[#0F172A]">
                From India to Manchester &amp; 2036 Roadmap
              </h3>
              <p className="mt-2 text-sm text-[#475569] leading-relaxed">
                Five chronological chapters from relocating to the UK in 2023 and earning a BTEC Triple Distinction (DDD) to studying cybersecurity at UCEN Manchester.
              </p>
            </div>
            <div className="mt-6 pt-4 border-t border-[#E2E8F0]">
              <a
                href="/about"
                onClick={(e) => handleLink(e, '/about')}
                className="btn-secondary w-full text-xs"
              >
                Explore Company &amp; Journey
              </a>
            </div>
          </div>

          <div className="rounded-xl border border-[#E2E8F0] bg-white p-6 flex flex-col justify-between">
            <div>
              <p className="text-xs font-semibold text-[#1D4ED8]">
                06 &amp; 07 · Experience &amp; Credentials
              </p>
              <h3 className="mt-2 font-display text-xl font-bold text-[#0F172A]">
                Internships, Turing Scheme &amp; Awards
              </h3>
              <p className="mt-2 text-sm text-[#475569] leading-relaxed">
                EY Smart Futures paid internship, Accenture work experience, Think Pacific Turing Scheme in Bali (1 of 50 selected), and academic records.
              </p>
            </div>
            <div className="mt-6 pt-4 border-t border-[#E2E8F0] flex flex-col gap-2">
              <a
                href="/experience"
                onClick={(e) => handleLink(e, '/experience')}
                className="btn-secondary w-full text-xs"
              >
                Open Experience Matrix
              </a>
              <a
                href="/certifications"
                onClick={(e) => handleLink(e, '/certifications')}
                className="btn-secondary w-full text-xs"
              >
                Inspect Credentials Studio
              </a>
            </div>
          </div>

          <div className="rounded-xl border border-[#E2E8F0] bg-white p-6 flex flex-col justify-between">
            <div>
              <p className="text-xs font-semibold text-[#1D4ED8]">
                08 · Research &amp; Engineering Notes
              </p>
              <h3 className="mt-2 font-display text-xl font-bold text-[#0F172A]">
                Verification Policies &amp; Technical Essays
              </h3>
              <p className="mt-2 text-sm text-[#475569] leading-relaxed">
                Engineering notes on three-signal workflow verification, line-numbered AI source checking, and layered network fault isolation.
              </p>
            </div>
            <div className="mt-6 pt-4 border-t border-[#E2E8F0]">
              <a
                href="/insights"
                onClick={(e) => handleLink(e, '/insights')}
                className="btn-secondary w-full text-xs"
              >
                Read Technical Insights
              </a>
            </div>
          </div>

          <div className="rounded-xl border border-[#E2E8F0] bg-white p-6 flex flex-col justify-between">
            <div>
              <p className="text-xs font-semibold text-[#1D4ED8]">
                09 &amp; 10 · Career &amp; Direct Contact
              </p>
              <h3 className="mt-2 font-display text-xl font-bold text-[#0F172A]">
                Interactive CV Studio &amp; Interview Route
              </h3>
              <p className="mt-2 text-sm text-[#475569] leading-relaxed">
                Tailor, edit, print, or export A4 role-specific CVs in real time, or send a direct interview or collaboration invitation without creating an account.
              </p>
            </div>
            <div className="mt-6 pt-4 border-t border-[#E2E8F0] flex flex-col gap-2">
              <a
                href="/career"
                onClick={(e) => handleLink(e, '/career')}
                className="btn-primary w-full text-xs"
              >
                Open Interactive CV Studio
              </a>
              <a
                href="/contact"
                onClick={(e) => handleLink(e, '/contact')}
                className="btn-secondary w-full text-xs"
              >
                Direct Contact &amp; Hire
              </a>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};
