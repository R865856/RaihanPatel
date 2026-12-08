import React from 'react';
import { profile } from '../content/profile';
import { bookEditions } from '../content/book';
import {
  brandVisualAssets,
  insightsArticles
} from '../content/work';
import { useGitHubRepoTelemetry } from '../utils/liveTelemetry';
import { InteractiveBook3DStage } from './InteractiveBook3DStage';

interface HomeViewProps {
  onNavigate: (path: string) => void;
  onJumpToBookChapter?: (chapterId: string) => void;
}

const HOMEPAGE_BOOK_ROUTES = [
  { page: 2, badge: 'p. 2–4', title: 'Complete Contents (43 Sections)' },
  { page: 10, badge: 'p. 10', title: 'Choose Your Reading Route' },
  { page: 14, badge: 'p. 14', title: 'Route 1 · Your First Ten Minutes with AI' },
  { page: 23, badge: 'p. 23', title: 'Route 2 · Ask Clearly. Check Carefully (L1–L7)' },
  { page: 59, badge: 'p. 59', title: 'Route 3 · How Modern AI Works' },
  { page: 113, badge: 'p. 113', title: '6 Python 3.12.8 Verification Labs' },
  { page: 162, badge: 'p. 162', title: '27 Foundational Research Works' }
];

export const HomeView: React.FC<HomeViewProps> = ({
  onNavigate,
  onJumpToBookChapter
}) => {
  const currentBook = bookEditions[0];
  const { telemetry } = useGitHubRepoTelemetry('SalamCircle/postforge-ai');

  const handleLink = (e: React.MouseEvent<HTMLAnchorElement>, path: string) => {
    e.preventDefault();
    onNavigate(path);
  };

  const scrollToSystems = () => {
    const el = document.getElementById('flagship-systems');
    if (el) {
      el.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <div className="bg-white text-[#0F172A] overflow-x-hidden">
      {/* =====================================================================
          ACT I: FLAGSHIP PUBLICATION LAUNCH & PERSONAL BRAND HERO STAGE
          Deep Midnight Obsidian-Sapphire Studio + Dimensional 3D Hardcover Book
         ===================================================================== */}
      <section
        aria-labelledby="flagship-hero-heading"
        className="relative overflow-hidden bg-[#050914] text-white border-b border-white/10"
      >
        {/* Cinematic Ambient Illumination & Nocturnal Planetary Horizon */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 overflow-hidden"
        >
          <div className="absolute -top-32 left-1/2 -translate-x-1/2 w-[1100px] h-[620px] rounded-full bg-[radial-gradient(ellipse_at_center,rgba(14,165,233,0.18)_0%,rgba(30,58,138,0.10)_45%,transparent_75%)]" />
          <div className="absolute top-1/3 right-1/4 w-[520px] h-[520px] rounded-full bg-[radial-gradient(circle_at_center,rgba(229,169,60,0.13)_0%,transparent_70%)]" />
          <div className="absolute -bottom-[340px] left-1/2 -translate-x-1/2 w-[1700px] h-[480px] rounded-[100%] border-t-2 border-[#38BDF8]/50 bg-[radial-gradient(ellipse_at_top,rgba(14,165,233,0.28)_0%,rgba(229,169,60,0.12)_35%,rgba(5,9,20,0.98)_70%)] shadow-[0_-20px_90px_rgba(56,189,248,0.28)]" />
        </div>

        <div className="relative z-10 mx-auto max-w-7xl px-4 pt-8 pb-14 sm:px-6 lg:px-8 lg:pt-12 lg:pb-20">
          {/* Top Personal Brand Identity Ribbon */}
          <div className="mb-7 pb-3.5 border-b border-white/10 flex flex-wrap items-center justify-between gap-3 text-[11px] sm:text-xs font-mono text-slate-300">
            <div className="flex flex-wrap items-center gap-x-2 gap-y-1">
              <span className="font-semibold text-white">RAIHAN PATEL</span>
              <span aria-hidden="true" className="text-[#E5A93C]">·</span>
              <span>Founder of PostForge AI</span>
              <span aria-hidden="true" className="text-[#38BDF8]">·</span>
              <span>Technical Author</span>
              <span aria-hidden="true" className="text-[#E5A93C]">·</span>
              <span>Cybersecurity (UCEN Manchester)</span>
            </div>
            <div className="flex flex-wrap items-center gap-x-3 gap-y-1">
              <a
                href="#flagship-systems"
                onClick={(e) => {
                  e.preventDefault();
                  scrollToSystems();
                }}
                className="text-[#38BDF8] hover:text-white transition-colors whitespace-nowrap"
              >
                PostForge AI ↓
              </a>
              <span aria-hidden="true" className="text-white/20">/</span>
              <a
                href="/work"
                onClick={(e) => handleLink(e, '/work')}
                className="text-slate-300 hover:text-white transition-colors whitespace-nowrap"
              >
                All Selected Work →
              </a>
            </div>
          </div>

          {/* Main 12-Column Publication Launch Split */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-8 items-start">
            {/* Left Column (5 cols): Editorial Launch Typography, CTAs & Direct Book Route Links */}
            <div className="lg:col-span-5 flex flex-col justify-between space-y-6">
              <div className="space-y-4">
                <div className="inline-flex items-center gap-2 text-xs font-mono tracking-widest uppercase text-[#F5C156]">
                  <svg
                    className="w-4 h-4 text-[#F5C156] shrink-0"
                    viewBox="0 0 24 24"
                    fill="currentColor"
                    aria-hidden="true"
                  >
                    <path d="M12 6.253v13m0-13C10.832 5.477 9.246 5 7.5 5S4.168 5.477 3 6.253v13C4.168 18.477 5.754 18 7.5 18s3.332.477 4.5 1.253m0-13C13.168 5.477 14.754 5 16.5 5c1.747 0 3.332.477 4.5 1.253v13C19.832 18.477 18.247 18 16.5 18c-1.746 0-3.332.477-4.5 1.253" />
                  </svg>
                  <span>Featured Publication · 170 Complete Pages</span>
                </div>

                <h1
                  id="flagship-hero-heading"
                  className="font-serif text-4xl sm:text-5xl lg:text-[3.7rem] font-bold tracking-tight text-white leading-[1.05]"
                >
                  The Foundations of Modern{' '}
                  <span className="text-[#38BDF8]">AI</span>
                </h1>

                <p className="font-serif text-xl sm:text-2xl text-slate-100 leading-snug font-normal">
                  Use AI with judgement.
                  <span className="block">Understand the ideas behind it.</span>
                </p>

                <p className="text-sm sm:text-base text-slate-300 leading-relaxed">
                  Written by <strong className="font-semibold text-white">Raihan Patel</strong>—bridging ten-minute everyday verification habits, line-by-line document checking (L1–L7), 27 foundational research works, and six dependency-free Python 3.12.8 labs. Read all 170 pages directly in the 3D book or full-screen online reader.
                </p>
              </div>

              {/* Primary Launch CTAs */}
              <div className="flex flex-wrap items-center gap-2.5">
                <a
                  href="/book/read"
                  onClick={(e) => handleLink(e, '/book/read')}
                  className="btn-gold-launch text-xs sm:text-sm"
                >
                  <span>Read Online (170 Pages)</span>
                  <svg
                    className="w-4 h-4"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="2.2"
                    aria-hidden="true"
                  >
                    <path strokeLinecap="round" strokeLinejoin="round" d="m8.25 4.5 7.5 7.5-7.5 7.5" />
                  </svg>
                </a>

                <a
                  href="/ai-library"
                  onClick={(e) => handleLink(e, '/ai-library')}
                  className="inline-flex items-center justify-center min-h-[46px] px-4 py-2 rounded-full text-xs sm:text-sm font-semibold text-[#38BDF8] border border-[#38BDF8]/50 bg-[#38BDF8]/10 hover:bg-[#38BDF8] hover:text-[#050914] transition-colors whitespace-nowrap shrink-0"
                >
                  Book Overview &amp; Labs
                </a>

                <a
                  href={currentBook.pdfUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center justify-center min-h-[46px] px-3.5 py-2 rounded-full text-xs font-semibold text-slate-200 border border-white/20 bg-white/5 hover:bg-white/10 hover:border-white/40 transition-colors whitespace-nowrap shrink-0"
                >
                  170p PDF ↗
                </a>
              </div>

              {/* Interactive Book Routes & Contents Launcher (Requirement §6.1: Every route/contents entry clickable) */}
              <div className="rounded-2xl bg-[#081226]/90 border border-white/15 p-3.5 sm:p-4 space-y-2">
                <div className="flex items-center justify-between gap-2 pb-1.5 border-b border-white/10">
                  <span className="font-mono text-[11px] font-semibold uppercase tracking-wider text-[#F5C156]">
                    Jump Straight to Any Book Route or Page
                  </span>
                  <button
                    type="button"
                    onClick={() => onNavigate('/book/read?page=2')}
                    className="font-mono text-[11px] text-[#38BDF8] hover:underline cursor-pointer"
                  >
                    All 43 Contents →
                  </button>
                </div>
                <div className="grid grid-cols-1 gap-1">
                  {HOMEPAGE_BOOK_ROUTES.map((r) => (
                    <button
                      key={r.page}
                      type="button"
                      onClick={() => onNavigate(`/book/read?page=${r.page}`)}
                      className="group w-full text-left px-2.5 py-1.5 rounded-lg bg-[#050B18]/80 hover:bg-[#1D4ED8]/30 border border-white/10 hover:border-[#38BDF8]/60 flex items-center justify-between gap-2 transition-colors cursor-pointer"
                    >
                      <span className="font-serif text-xs sm:text-[13px] font-medium text-slate-100 group-hover:text-white truncate">
                        {r.title}
                      </span>
                      <span className="font-mono text-[11px] font-semibold text-[#38BDF8] group-hover:text-[#F5C156] shrink-0">
                        {r.badge} →
                      </span>
                    </button>
                  ))}
                </div>
              </div>

              {/* Three Architectural Pillars */}
              <div className="pt-3 border-t border-white/10 grid grid-cols-3 divide-x divide-white/15 text-center sm:text-left">
                <div className="pr-2 sm:pr-4 space-y-1">
                  <p className="font-sans text-xs sm:text-sm font-semibold text-white">
                    Understand AI
                  </p>
                  <p className="font-mono text-[10px] text-slate-400">
                    27 Research Works
                  </p>
                </div>

                <div className="px-2 sm:px-4 space-y-1">
                  <p className="font-sans text-xs sm:text-sm font-semibold text-white">
                    Build Skills
                  </p>
                  <p className="font-mono text-[10px] text-slate-400">
                    6 Python 3.12 Labs
                  </p>
                </div>

                <div className="pl-2 sm:pl-4 space-y-1">
                  <p className="font-sans text-xs sm:text-sm font-semibold text-white">
                    Explore Systems
                  </p>
                  <p className="font-mono text-[10px] text-slate-400">
                    PostForge &amp; Security
                  </p>
                </div>
              </div>
            </div>

            {/* Right Column (7 cols): Interactive Dimensional 3D Hardcover Book Stage */}
            <div className="lg:col-span-7 w-full min-w-0">
              <InteractiveBook3DStage
                onExploreBook={() => onNavigate('/ai-library')}
                onReadOnline={(page) =>
                  onNavigate(page ? `/book/read?page=${page}` : '/book/read')
                }
                onJumpToChapter={onJumpToBookChapter}
                pdfUrl={currentBook.pdfUrl}
              />
            </div>
          </div>
        </div>
      </section>

      {/* =====================================================================
          ACT II: FOCUSED VISUAL PREVIEW OF FLAGSHIP SYSTEMS
          Concise editorial showcase linking to Work (/work) & Cybersecurity Lab (/cybersecurity-lab)
          without duplicating full case study text or timeline tables
         ===================================================================== */}
      <section
        id="flagship-systems"
        aria-labelledby="featured-engineering-heading"
        className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8 lg:py-24"
      >
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 pb-8 border-b border-[#E2E8F0]">
          <div className="space-y-1.5">
            <p className="font-mono text-xs font-semibold uppercase tracking-widest text-[#1D4ED8]">
              Selected Engineering &amp; Defensive Security
            </p>
            <h2
              id="featured-engineering-heading"
              className="font-display text-3xl sm:text-4xl font-bold tracking-tight text-[#0F172A]"
            >
              Featured Systems &amp; Laboratories
            </h2>
          </div>

          <div className="flex flex-wrap items-center gap-3">
            <a
              href="/work"
              onClick={(e) => handleLink(e, '/work')}
              className="btn-primary text-xs sm:text-sm"
            >
              Explore All 5 Case Studies →
            </a>
            <a
              href="/cybersecurity-lab"
              onClick={(e) => handleLink(e, '/cybersecurity-lab')}
              className="btn-secondary text-xs sm:text-sm"
            >
              Open Cybersecurity Lab
            </a>
          </div>
        </div>

        <div className="mt-10 grid grid-cols-1 lg:grid-cols-2 gap-8 items-stretch">
          {/* Card 1: Flagship Product — PostForge AI */}
          <article className="rounded-2xl overflow-hidden bg-[#060B16] border border-[#0F172A] text-white shadow-xl flex flex-col justify-between">
            <div>
              <div className="relative aspect-[16/9] w-full overflow-hidden bg-[#050914]">
                <img
                  src={brandVisualAssets.postforgeFlagshipStage}
                  alt="PostForge AI three-stage verification architecture showing human approval gate, automated workflow runner, and verified publication output"
                  referrerPolicy="no-referrer"
                  className="h-full w-full object-cover object-center"
                />
                <div className="absolute top-3 left-3 right-3 flex items-center justify-between gap-2 text-[11px] font-mono">
                  <span className="px-2.5 py-1 rounded-md bg-[#050914]/90 border border-white/15 text-[#F5C156]">
                    FLAGSHIP PRODUCT · POSTFORGE AI
                  </span>
                  <span className="px-2.5 py-1 rounded-md bg-[#050914]/90 border border-white/15 text-[#38BDF8]">
                    {telemetry.fullName}
                  </span>
                </div>
              </div>

              <div className="p-6 sm:p-8 space-y-3">
                <p className="font-mono text-xs text-[#38BDF8]">
                  Founder &amp; Independent Developer · Verified Public GitHub Repository
                </p>
                <h3 className="font-serif text-2xl sm:text-3xl font-bold text-white">
                  PostForge AI — Automated Publishing with Three-Stage Verification
                </h3>
                <p className="text-sm text-slate-300 leading-relaxed">
                  An AI-assisted LinkedIn publishing engine with human approval gates, duplicate locks, and GitHub Actions automation—treating queue state, HTTP response logs, and live rendered output as three distinct verification checkpoints.
                </p>
              </div>
            </div>

            <div className="px-6 pb-6 sm:px-8 sm:pb-8 pt-4 border-t border-white/10 flex flex-wrap items-center justify-between gap-3">
              <a
                href="/projects/postforge-ai"
                onClick={(e) => handleLink(e, '/projects/postforge-ai')}
                className="btn-gold-launch text-xs px-4 py-2 min-h-[40px]"
              >
                Inspect Case Study &amp; Architecture →
              </a>
              <a
                href="https://github.com/SalamCircle/postforge-ai"
                target="_blank"
                rel="noopener noreferrer"
                className="font-mono text-xs text-slate-300 hover:text-white transition-colors"
              >
                GitHub Source ({telemetry.language}) ↗
              </a>
            </div>
          </article>

          {/* Card 2: Defensive Cybersecurity & Commercial Prototyping */}
          <article className="rounded-2xl overflow-hidden bg-[#060B16] border border-[#0F172A] text-white shadow-xl flex flex-col justify-between">
            <div>
              <div className="relative aspect-[16/9] w-full overflow-hidden bg-[#050914]">
                <img
                  src={brandVisualAssets.cyberDefensiveArchitecture}
                  alt="Defensive cybersecurity three-subnet optical topology with cryptographic router nodes, SSHv2 encrypted transport paths, and packet inspection shields"
                  referrerPolicy="no-referrer"
                  className="h-full w-full object-cover object-center"
                />
                <div className="absolute top-3 left-3 right-3 flex items-center justify-between gap-2 text-[11px] font-mono">
                  <span className="px-2.5 py-1 rounded-md bg-[#050914]/90 border border-white/15 text-[#38BDF8]">
                    DEFENSIVE SECURITY &amp; SPRINTS
                  </span>
                  <span className="px-2.5 py-1 rounded-md bg-[#050914]/90 border border-white/15 text-[#F5C156]">
                    UCEN Manchester · EY
                  </span>
                </div>
              </div>

              <div className="p-6 sm:p-8 space-y-3">
                <p className="font-mono text-xs text-[#F5C156]">
                  FdSc Cyber Security (MMU) · Cisco Packet Tracer · EY Smart Futures
                </p>
                <h3 className="font-serif text-2xl sm:text-3xl font-bold text-white">
                  SSHv2 Transport Hardening, Subnet Diagnostics &amp; Live Sprints
                </h3>
                <p className="text-sm text-slate-300 leading-relaxed">
                  Cisco IOS VTY cryptographic hardening, three-subnet packet routing fault isolation at UCEN Manchester, and two live production web prototypes (EcoGlow &amp; MealMind AI) shipped under 1-day and 4-hour deadlines at EY Smart Futures.
                </p>
              </div>
            </div>

            <div className="px-6 pb-6 sm:px-8 sm:pb-8 pt-4 border-t border-white/10 flex flex-wrap items-center justify-between gap-3">
              <a
                href="/cybersecurity-lab"
                onClick={(e) => handleLink(e, '/cybersecurity-lab')}
                className="inline-flex items-center justify-center min-h-[40px] px-4 py-2 rounded-full text-xs font-semibold bg-[#38BDF8] text-[#050914] hover:bg-white transition-colors"
              >
                Open Interactive Security Lab →
              </a>
              <a
                href="/projects/ey-smart-futures"
                onClick={(e) => handleLink(e, '/projects/ey-smart-futures')}
                className="font-mono text-xs text-slate-300 hover:text-white transition-colors"
              >
                EY Sprint Case Study →
              </a>
            </div>
          </article>
        </div>
      </section>

      {/* =====================================================================
          ACT III: EDITORIAL DESTINATIONS, WRITING & DIRECT CONTACT
          Zero repeated biography or duplicated timeline blocks
         ===================================================================== */}
      <section
        aria-labelledby="editorial-destinations-heading"
        className="bg-[#FAF8F5] border-t border-[#E2E8F0]"
      >
        <div className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8 lg:py-24">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12">
            {/* Left Column (7 cols): Focused Destination Directory & Latest Technical Essays */}
            <div className="lg:col-span-7 space-y-10">
              {/* Focused Page Directory (Giving each destination a clear, non-overlapping purpose) */}
              <div className="space-y-4">
                <div className="pb-4 border-b border-[#E2E8F0]">
                  <p className="font-mono text-xs font-semibold uppercase tracking-widest text-[#1D4ED8]">
                    Explore the Digital Monograph
                  </p>
                  <h2
                    id="editorial-destinations-heading"
                    className="mt-1 font-display text-2xl sm:text-3xl font-bold text-[#0F172A]"
                  >
                    Focused Destinations
                  </h2>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                  <a
                    href="/about"
                    onClick={(e) => handleLink(e, '/about')}
                    className="group rounded-2xl bg-white border border-[#E2E8F0] hover:border-[#1D4ED8] p-5 flex flex-col justify-between transition-colors shadow-2xs"
                  >
                    <div className="space-y-1.5">
                      <span className="font-mono text-[11px] font-semibold text-[#1D4ED8]">
                        01 · ABOUT
                      </span>
                      <h3 className="font-serif text-lg font-bold text-[#0F172A] group-hover:text-[#1D4ED8]">
                        Philosophy &amp; Focus
                      </h3>
                      <p className="text-xs text-[#475569] leading-relaxed">
                        Personal background, core disciplines, and the 2026–2036 technical roadmap.
                      </p>
                    </div>
                    <span className="mt-4 font-mono text-xs font-semibold text-[#1D4ED8]">
                      Read Profile →
                    </span>
                  </a>

                  <a
                    href="/experience"
                    onClick={(e) => handleLink(e, '/experience')}
                    className="group rounded-2xl bg-white border border-[#E2E8F0] hover:border-[#1D4ED8] p-5 flex flex-col justify-between transition-colors shadow-2xs"
                  >
                    <div className="space-y-1.5">
                      <span className="font-mono text-[11px] font-semibold text-[#1D4ED8]">
                        02 · EXPERIENCE
                      </span>
                      <h3 className="font-serif text-lg font-bold text-[#0F172A] group-hover:text-[#1D4ED8]">
                        2023–2026 Trajectory
                      </h3>
                      <p className="text-xs text-[#475569] leading-relaxed">
                        UCEN Manchester, EY Smart Futures, Bali Turing Scheme, Accenture, and DDD diploma.
                      </p>
                    </div>
                    <span className="mt-4 font-mono text-xs font-semibold text-[#1D4ED8]">
                      View Timeline →
                    </span>
                  </a>

                  <a
                    href="/cv"
                    onClick={(e) => handleLink(e, '/cv')}
                    className="group rounded-2xl bg-white border border-[#E2E8F0] hover:border-[#1D4ED8] p-5 flex flex-col justify-between transition-colors shadow-2xs"
                  >
                    <div className="space-y-1.5">
                      <span className="font-mono text-[11px] font-semibold text-[#1D4ED8]">
                        03 · CV &amp; CREDENTIALS
                      </span>
                      <h3 className="font-serif text-lg font-bold text-[#0F172A] group-hover:text-[#1D4ED8]">
                        Role-Specific CVs
                      </h3>
                      <p className="text-xs text-[#475569] leading-relaxed">
                        Printable A4 CVs for Cybersecurity, IT Support, and AI alongside verified certificates.
                      </p>
                    </div>
                    <span className="mt-4 font-mono text-xs font-semibold text-[#1D4ED8]">
                      Open CV Centre →
                    </span>
                  </a>
                </div>
              </div>

              {/* Latest Essays in The Checking Margin */}
              <div className="space-y-5">
                <div className="flex items-end justify-between pb-4 border-b border-[#E2E8F0]">
                  <div>
                    <p className="font-mono text-xs font-semibold uppercase tracking-widest text-[#1D4ED8]">
                      Writing &amp; Ideas · The Checking Margin
                    </p>
                    <h3 className="mt-1 font-display text-2xl font-bold text-[#0F172A]">
                      Recent Technical Essays
                    </h3>
                  </div>
                  <a
                    href="/writing"
                    onClick={(e) => handleLink(e, '/writing')}
                    className="text-xs font-mono font-semibold text-[#1D4ED8] hover:text-[#0F172A] transition-colors whitespace-nowrap"
                  >
                    All Writing →
                  </a>
                </div>

                <div className="divide-y divide-[#E2E8F0]">
                  {insightsArticles.slice(0, 3).map((article) => (
                    <article key={article.slug} className="py-4 first:pt-0 last:pb-0">
                      <div className="flex items-center gap-2 text-xs font-mono text-[#64748B]">
                        <span>{article.category}</span>
                        <span aria-hidden="true">·</span>
                        <span>{article.readingTime}</span>
                      </div>
                      <h4 className="mt-1 font-serif text-lg font-bold text-[#0F172A]">
                        <a
                          href={`/writing/${article.slug}`}
                          onClick={(e) => handleLink(e, `/writing/${article.slug}`)}
                          className="hover:text-[#1D4ED8] transition-colors"
                        >
                          {article.title}
                        </a>
                      </h4>
                      <p className="mt-1 text-xs sm:text-sm text-[#475569] leading-relaxed">
                        {article.summary}
                      </p>
                    </article>
                  ))}
                </div>
              </div>
            </div>

            {/* Right Column (5 cols): Cohesive Midnight-Sapphire & Gold Direct Contact Studio */}
            <div className="lg:col-span-5 flex flex-col justify-between">
              <div className="rounded-2xl bg-[#050914] text-white border border-[#0F172A] p-6 sm:p-8 space-y-6 shadow-xl">
                <div className="space-y-2.5">
                  <p className="font-mono text-xs font-semibold uppercase tracking-widest text-[#F5C156]">
                    Direct Contact · Manchester, UK
                  </p>
                  <h2 className="font-serif text-2xl sm:text-3xl font-bold text-white">
                    Collaborate or Start a Conversation
                  </h2>
                  <p className="text-sm text-slate-300 leading-relaxed">
                    Reach out directly regarding cybersecurity, IT support, or software roles (available Wednesday–Sunday in Manchester or hybrid/remote), <em>PostForge AI</em>, or <em>The Foundations of Modern AI</em>.
                  </p>
                </div>

                <div className="rounded-xl bg-[#091224] border border-white/10 p-4 space-y-1.5 font-mono text-xs">
                  <span className="text-slate-400 block">Approved Direct Email</span>
                  <span className="text-white font-bold text-sm sm:text-base break-all">
                    {profile.email}
                  </span>
                  <span className="text-[#38BDF8] block text-[11px]">
                    Confirmed Availability: {profile.availability.days}
                  </span>
                </div>

                <div className="pt-1 flex flex-wrap items-center gap-3">
                  <a
                    href="/contact"
                    onClick={(e) => handleLink(e, '/contact')}
                    className="btn-gold-launch text-xs sm:text-sm px-5 py-2.5 min-h-[44px]"
                  >
                    Open Contact Studio →
                  </a>
                  <a
                    href={`mailto:${profile.email}`}
                    className="inline-flex items-center justify-center min-h-[44px] px-4 py-2 rounded-full text-xs font-mono text-slate-200 border border-white/20 hover:border-white/50 transition-colors"
                  >
                    Email Directly
                  </a>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};
