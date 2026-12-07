import React, { useState } from 'react';
import { profile } from '../content/profile';
import { bookEditions } from '../content/book';
import {
  brandVisualAssets,
  insightsArticles,
  postForgeShowcaseData
} from '../content/work';
import { useGitHubRepoTelemetry } from '../utils/liveTelemetry';
import { InteractiveBook3DStage } from './InteractiveBook3DStage';

interface HomeViewProps {
  onNavigate: (path: string) => void;
  onJumpToBookChapter?: (chapterId: string) => void;
}

export const HomeView: React.FC<HomeViewProps> = ({
  onNavigate,
  onJumpToBookChapter
}) => {
  const [activePostForgeStage, setActivePostForgeStage] = useState<number>(0);
  const [activeSecurityDomain, setActiveSecurityDomain] = useState<number>(0);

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

  const securityDomains = [
    {
      id: 'sshv2-hardening',
      code: 'LAB 01 · CRYPTOGRAPHIC TRANSPORT',
      title: 'SSHv2 Remote Management & VTY Line Hardening',
      environment: 'UCEN Manchester · FdSc Cyber Security (Manchester Metropolitan University)',
      summary:
        'Configured Cisco IOS routers and switches to eliminate cleartext remote administration—generating RSA cryptographic key pairs, enforcing SSH version 2, configuring local authentication, and restricting VTY lines strictly to encrypted transport.',
      verification:
        'Verified via show ip ssh, show ssh, and live terminal connection attempts confirming Telnet rejection and encrypted SSHv2 session establishment.',
      href: '/cybersecurity-lab',
      cta: 'Inspect Defensive Lab'
    },
    {
      id: 'subnet-isolation',
      code: 'LAB 02 · NETWORK TOPOLOGY DIAGNOSTICS',
      title: 'Three-Subnet Packet Routing & Fault Isolation',
      environment: 'Cisco Packet Tracer · Defensive Threat Detection Module',
      summary:
        'Built and diagnosed a three-subnet routed topology to isolate why cross-subnet ICMP traffic failed despite green physical link lights—tracing default-gateway mismatches, subnet mask boundaries, and next-hop routing tables.',
      verification:
        'Verified end-to-end using show ip interface brief, show ip route, and Packet Tracer Simulation Mode PDU frame-by-frame inspection.',
      href: '/projects/ucen-cyber-labs',
      cta: 'Read Lab Case Study'
    },
    {
      id: 'commercial-sprints',
      code: 'SPRINT 03 · RAPID COMMERCIAL DELIVERY',
      title: 'EcoGlow (1-Day Sprint) & MealMind AI (4-Hour Sprint)',
      environment: 'EY Smart Futures Paid Internship · Manchester',
      summary:
        'Delivered and presented two live production web prototypes under timed commercial constraints during my paid internship at EY Smart Futures—shipping EcoGlow in a single day and MealMind AI in four hours.',
      verification:
        'Both prototypes remain publicly deployed and inspectable on live Netlify production URLs.',
      href: '/projects/ey-smart-futures',
      cta: 'Inspect EY Case Study'
    }
  ];

  const selectiveTrajectory = [
    {
      period: '2026–Present',
      title: 'Founder of PostForge AI & Author of The Foundations of Modern AI',
      context: 'Independent Engineering & Technical Authorship · Manchester',
      detail:
        'Engineered a human-in-the-loop LinkedIn publishing platform with three-stage verification and authored a 157-page monograph synthesizing 27 AI research works and six Python 3.12.8 verification labs.'
    },
    {
      period: '2025–Present',
      title: 'FdSc Cyber Security Undergraduate',
      context: 'UCEN Manchester (Awarded by Manchester Metropolitan University)',
      detail:
        'Studying Defensive Threat Detection, Cisco network security, cryptographic transport hardening, and multi-subnet packet diagnostics.'
    },
    {
      period: '2026',
      title: 'Turing Scheme Programme in Bali & Accenture Work Experience',
      context: 'Think Pacific (International Programme) · Accenture UK',
      detail:
        'Selected for the UK government Turing Scheme placement in Bali, Indonesia with Think Pacific and completed structured technology work experience with Accenture.'
    },
    {
      period: 'April–May 2025',
      title: 'EY Smart Futures Paid Internship',
      context: 'Ernst & Young (EY) · Manchester',
      detail:
        'Completed a paid corporate internship in Manchester, shipping two live web applications (EcoGlow and MealMind AI) under timed sprint deadlines and presenting to senior stakeholders.'
    },
    {
      period: '2023–2025',
      title: 'BTEC Level 3 National Extended Diploma in Computing — Triple Distinction (DDD)',
      context: 'The Manchester College',
      detail:
        'Awarded Triple Distinction (DDD) across software engineering, networking, and computing systems prior to progressing to higher education in cybersecurity.'
    }
  ];

  const activeStage =
    postForgeShowcaseData.architectureNodes[activePostForgeStage] ||
    postForgeShowcaseData.architectureNodes[0];

  const activeSec = securityDomains[activeSecurityDomain] || securityDomains[0];

  return (
    <div className="bg-white text-[#0F172A]">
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
          {/* Upper radial studio spotlight */}
          <div className="absolute -top-32 left-1/2 -translate-x-1/2 w-[1100px] h-[620px] rounded-full bg-[radial-gradient(ellipse_at_center,rgba(14,165,233,0.18)_0%,rgba(30,58,138,0.10)_45%,transparent_75%)]" />
          {/* Warm golden side rim glow */}
          <div className="absolute top-1/3 right-1/4 w-[520px] h-[520px] rounded-full bg-[radial-gradient(circle_at_center,rgba(229,169,60,0.13)_0%,transparent_70%)]" />
          {/* Curved Nocturnal Planetary Horizon Arc at Bottom */}
          <div className="absolute -bottom-[340px] left-1/2 -translate-x-1/2 w-[1700px] h-[480px] rounded-[100%] border-t-2 border-[#38BDF8]/50 bg-[radial-gradient(ellipse_at_top,rgba(14,165,233,0.28)_0%,rgba(229,169,60,0.12)_35%,rgba(5,9,20,0.98)_70%)] shadow-[0_-20px_90px_rgba(56,189,248,0.28)]" />
        </div>

        <div className="relative z-10 mx-auto max-w-7xl px-4 pt-10 pb-14 sm:px-6 lg:px-8 lg:pt-14 lg:pb-20">
          {/* Top Personal Brand Identity Ribbon */}
          <div className="mb-8 pb-4 border-b border-white/10 flex flex-wrap items-center justify-between gap-3 text-[11px] sm:text-xs font-mono text-slate-300">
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
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-8 items-center">
            {/* Left Column (5 cols): Editorial Launch Typography & Pillars */}
            <div className="lg:col-span-5 flex flex-col justify-between space-y-7">
              <div className="space-y-5">
                {/* Featured Publication Kicker */}
                <div className="inline-flex items-center gap-2.5 text-xs font-mono tracking-widest uppercase text-[#F5C156]">
                  <svg
                    className="w-4 h-4 text-[#F5C156] shrink-0"
                    viewBox="0 0 24 24"
                    fill="currentColor"
                    aria-hidden="true"
                  >
                    <path d="M12 6.253v13m0-13C10.832 5.477 9.246 5 7.5 5S4.168 5.477 3 6.253v13C4.168 18.477 5.754 18 7.5 18s3.332.477 4.5 1.253m0-13C13.168 5.477 14.754 5 16.5 5c1.747 0 3.332.477 4.5 1.253v13C19.832 18.477 18.247 18 16.5 18c-1.746 0-3.332.477-4.5 1.253" />
                  </svg>
                  <span>Featured Publication · 157 Pages</span>
                </div>

                {/* Monumental Serif Title */}
                <h1
                  id="flagship-hero-heading"
                  className="font-serif text-4xl sm:text-6xl lg:text-[3.85rem] font-bold tracking-tight text-white leading-[1.04]"
                >
                  The Foundations of Modern{' '}
                  <span className="text-[#38BDF8]">AI</span>
                </h1>

                {/* Subtitle matching the book cover & launch reference */}
                <p className="font-serif text-xl sm:text-2xl text-slate-100 leading-snug font-normal">
                  Use AI with judgement.
                  <span className="block">Understand the ideas behind it.</span>
                </p>

                {/* Concise Author & Engineering Context */}
                <p className="text-sm sm:text-base text-slate-300 leading-relaxed max-w-lg">
                  Written by <strong className="font-semibold text-white">Raihan Patel</strong>— bridging ten-minute everyday verification habits, line-by-line document checking (L1–L7), 27 foundational research works, and six dependency-free Python 3.12.8 labs.
                </p>
              </div>

              {/* Primary Launch CTA ("Explore the Book >") & Secondary Product Link */}
              <div className="flex flex-wrap items-center gap-4 pt-1">
                <a
                  href="/ai-library"
                  onClick={(e) => handleLink(e, '/ai-library')}
                  className="btn-gold-launch"
                >
                  <span>Explore the Book</span>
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
                  href={currentBook.pdfUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center justify-center min-h-[50px] px-5 py-2.5 rounded-full text-sm font-semibold text-slate-200 border border-white/20 bg-white/5 hover:bg-white/10 hover:border-white/40 transition-colors whitespace-nowrap shrink-0"
                >
                  Download 157p PDF ↗
                </a>
              </div>

              {/* Three Architectural Pillars (Matching the 3-column triad in the reference image) */}
              <div className="pt-4 border-t border-white/10 grid grid-cols-3 divide-x divide-white/15 text-center sm:text-left">
                <div className="pr-3 sm:pr-4 space-y-1.5">
                  <div className="inline-flex items-center justify-center sm:justify-start text-[#38BDF8]">
                    <svg className="w-5 h-5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" aria-hidden="true">
                      <path strokeLinecap="round" strokeLinejoin="round" d="M9.813 15.904 9 18.75l-.813-2.846a4.5 4.5 0 0 0-3.09-3.09L2.25 12l2.846-.813a4.5 4.5 0 0 0 3.09-3.09L9 5.25l.813 2.846a4.5 4.5 0 0 0 3.09 3.09L15.75 12l-2.846.813a4.5 4.5 0 0 0-3.09 3.09ZM18.259 8.715 18 9.75l-.259-1.035a3.375 3.375 0 0 0-2.455-2.456L14.25 6l1.036-.259a3.375 3.375 0 0 0 2.455-2.456L18 2.25l.259 1.035a3.375 3.375 0 0 0 2.456 2.456L21.75 6l-1.035.259a3.375 3.375 0 0 0-2.456 2.456Z" />
                    </svg>
                  </div>
                  <p className="font-sans text-xs sm:text-sm font-semibold text-white">
                    Understand AI
                  </p>
                  <p className="font-mono text-[10px] text-slate-400">
                    27 Research Works
                  </p>
                </div>

                <div className="px-3 sm:px-4 space-y-1.5">
                  <div className="inline-flex items-center justify-center sm:justify-start text-[#F5C156]">
                    <svg className="w-5 h-5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" aria-hidden="true">
                      <path strokeLinecap="round" strokeLinejoin="round" d="M12 18v-5.25m0 0a6.01 6.01 0 0 0 1.5-.189m-1.5.189a6.01 6.01 0 0 1-1.5-.189m3.75 7.478a12.06 12.06 0 0 1-4.5 0m3.75 2.383a14.406 14.406 0 0 1-3 0M14.25 18v-.192c0-.983.658-1.823 1.508-2.316a7.5 7.5 0 1 0-7.517 0c.85.493 1.509 1.333 1.509 2.316V18" />
                    </svg>
                  </div>
                  <p className="font-sans text-xs sm:text-sm font-semibold text-white">
                    Build Skills
                  </p>
                  <p className="font-mono text-[10px] text-slate-400">
                    6 Python 3.12 Labs
                  </p>
                </div>

                <div className="pl-3 sm:pl-4 space-y-1.5">
                  <div className="inline-flex items-center justify-center sm:justify-start text-[#38BDF8]">
                    <svg className="w-5 h-5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" aria-hidden="true">
                      <path strokeLinecap="round" strokeLinejoin="round" d="M15.59 14.37a6 6 0 0 1-5.84 7.38v-4.8m5.84-2.58a14.98 14.98 0 0 0 6.16-12.12A14.98 14.98 0 0 0 9.631 8.41m5.96 5.96a14.926 14.926 0 0 1-5.841 2.58m-.119-8.54a6 6 0 0 0-7.381 5.84h4.8m2.581-5.84a14.927 14.927 0 0 0-2.58 5.84m2.699 2.7c-.103.021-.207.041-.311.06a15.09 15.09 0 0 1-2.448-2.448 14.9 14.9 0 0 1 .06-.312m-2.24 2.39a4.493 4.493 0 0 0-1.757 4.306 4.493 4.493 0 0 0 4.306-1.758M16.5 9a1.5 1.5 0 1 1-3 0 1.5 1.5 0 0 1 3 0Z" />
                    </svg>
                  </div>
                  <p className="font-sans text-xs sm:text-sm font-semibold text-white">
                    Explore Systems
                  </p>
                  <p className="font-mono text-[10px] text-slate-400">
                    PostForge &amp; Security
                  </p>
                </div>
              </div>

              {/* Scroll to Explore Prompt */}
              <div className="pt-2">
                <button
                  type="button"
                  onClick={scrollToSystems}
                  className="group inline-flex items-center gap-3 text-xs font-medium text-slate-300 hover:text-white transition-colors cursor-pointer"
                >
                  <span className="w-7 h-7 rounded-full border border-[#E5A93C]/60 flex items-center justify-center text-[#F5C156] group-hover:bg-[#E5A93C] group-hover:text-[#050914] transition-colors">
                    ↓
                  </span>
                  <span>Scroll to explore PostForge AI &amp; Cybersecurity</span>
                </button>
              </div>
            </div>

            {/* Right Column (7 cols): Interactive Dimensional 3D Hardcover Book Stage */}
            <div className="lg:col-span-7">
              <InteractiveBook3DStage
                onExploreBook={() => onNavigate('/ai-library')}
                onJumpToChapter={onJumpToBookChapter}
                pdfUrl={currentBook.pdfUrl}
              />
            </div>
          </div>
        </div>
      </section>

      {/* =====================================================================
          ACT II: FLAGSHIP TECHNOLOGY PRODUCT KEYNOTE — POSTFORGE AI
          Presented as a flagship engineering product with an interactive 3-stage pipeline
         ===================================================================== */}
      <section
        id="flagship-systems"
        aria-labelledby="postforge-flagship-heading"
        className="mx-auto max-w-7xl px-4 py-20 sm:px-6 lg:px-8 lg:py-28"
      >
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 pb-10 border-b border-[#E2E8F0]">
          <div className="space-y-2">
            <p className="font-mono text-xs font-semibold uppercase tracking-widest text-[#1D4ED8]">
              Flagship Technology Product · Founder &amp; Lead Developer
            </p>
            <h2
              id="postforge-flagship-heading"
              className="font-display text-3xl sm:text-5xl font-bold tracking-tight text-[#0F172A]"
            >
              PostForge AI
            </h2>
            <p className="font-serif italic text-xl text-[#334155]">
              “The scheduled time passed. Did the post actually publish?”
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-3">
            <a
              href="/projects/postforge-ai"
              onClick={(e) => handleLink(e, '/projects/postforge-ai')}
              className="btn-primary"
            >
              Explore Full Case Study
            </a>
            <a
              href="https://github.com/SalamCircle/postforge-ai"
              target="_blank"
              rel="noopener noreferrer"
              className="btn-secondary"
            >
              GitHub Source ({telemetry.language}) ↗
            </a>
          </div>
        </div>

        {/* Product Keynote Split: 8K Hardware/Software Stage + Interactive 3-Stage Verification Inspector */}
        <div className="mt-12 grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-stretch">
          {/* Left Column (7 cols): High-Resolution Product Visualization Stage */}
          <div className="lg:col-span-7 flex flex-col justify-between rounded-2xl overflow-hidden bg-[#060B16] border border-[#0F172A] text-white shadow-xl">
            <div className="relative aspect-[16/9] w-full overflow-hidden bg-[#050914]">
              <img
                src={brandVisualAssets.postforgeFlagshipStage}
                alt="PostForge AI three-stage verification architecture showing human approval gate, automated workflow runner, and verified publication output"
                referrerPolicy="no-referrer"
                className="h-full w-full object-cover object-center"
              />
              <div className="absolute top-4 left-4 right-4 flex items-center justify-between gap-2 text-xs font-mono">
                <span className="px-3 py-1 rounded-md bg-[#050914]/85 backdrop-blur-md border border-white/15 text-[#F5C156]">
                  {telemetry.fullName}
                </span>
                <span className="px-3 py-1 rounded-md bg-[#050914]/85 backdrop-blur-md border border-white/15 text-[#38BDF8]">
                  Updated {telemetry.pushedAt}
                </span>
              </div>
            </div>

            {/* Interactive 3-Stage Verification Pipeline Bar inside the Product Frame */}
            <div className="p-6 sm:p-8 space-y-5 bg-gradient-to-b from-[#070D1B] to-[#050914] border-t border-white/10">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <span className="font-mono text-xs uppercase tracking-wider text-[#38BDF8]">
                  Interactive Three-Stage Verification Architecture
                </span>
                <span className="font-mono text-xs text-slate-400">
                  Select a checkpoint to inspect
                </span>
              </div>

              <div
                role="tablist"
                aria-label="PostForge AI Verification Checkpoints"
                className="grid grid-cols-1 sm:grid-cols-3 gap-2.5"
              >
                {postForgeShowcaseData.architectureNodes.map((node, idx) => {
                  const isSelected = idx === activePostForgeStage;
                  return (
                    <button
                      key={node.stage}
                      type="button"
                      role="tab"
                      aria-selected={isSelected}
                      onClick={() => setActivePostForgeStage(idx)}
                      className={`p-3.5 rounded-xl border text-left transition-colors cursor-pointer ${
                        isSelected
                          ? 'bg-[#111E38] border-[#E5A93C] text-white'
                          : 'bg-[#091122] border-white/10 text-slate-300 hover:border-white/30'
                      }`}
                    >
                      <span className="block font-mono text-[11px] font-semibold text-[#F5C156] whitespace-nowrap truncate">
                        {node.stage}
                      </span>
                      <span className="mt-1 block font-sans text-xs font-semibold text-white truncate">
                        {node.title}
                      </span>
                    </button>
                  );
                })}
              </div>

              <div className="pt-2 border-t border-white/10 flex flex-col sm:flex-row sm:items-center justify-between gap-3 text-xs">
                <p className="text-slate-300 leading-relaxed">
                  <strong className="text-white">{activeStage.module}:</strong>{' '}
                  {activeStage.description}
                </p>
                <span className="font-mono text-[11px] text-[#38BDF8] shrink-0">
                  Signal: {activeStage.checkSignal}
                </span>
              </div>
            </div>
          </div>

          {/* Right Column (5 cols): Editorial Engineering Architecture & Proof */}
          <div className="lg:col-span-5 flex flex-col justify-between space-y-8 py-2">
            <div className="space-y-6">
              <div>
                <p className="font-mono text-xs font-semibold uppercase tracking-wider text-[#1D4ED8]">
                  Why I Built PostForge AI
                </p>
                <h3 className="mt-2 font-display text-2xl sm:text-3xl font-bold text-[#0F172A] leading-tight">
                  Separating Queue State, API Logs, and Visible Publication
                </h3>
              </div>

              <p className="text-base text-[#475569] leading-relaxed">
                Most social automation tools mark a draft “published” the moment a cron timer expires. In reality, GitHub Actions schedules can drift, OAuth tokens can expire, and an HTTP response log can succeed without the post rendering downstream.
              </p>

              <div className="space-y-4 pt-2 border-t border-[#E2E8F0]">
                <div>
                  <h4 className="font-display text-sm font-bold text-[#0F172A]">
                    Human-in-the-Loop Approval Gate
                  </h4>
                  <p className="mt-1 text-sm text-[#475569] leading-relaxed">
                    Every AI-assisted draft is reviewed on a mobile-friendly dashboard and requires explicit human approval and duplicate-lock validation before entering the queue.
                  </p>
                </div>

                <div>
                  <h4 className="font-display text-sm font-bold text-[#0F172A]">
                    Credential Hygiene &amp; Failure Diagnostics
                  </h4>
                  <p className="mt-1 text-sm text-[#475569] leading-relaxed">
                    API credentials live strictly in GitHub environment secrets rather than committed files, with idempotent workflow locks preventing duplicate posts if a runner retries.
                  </p>
                </div>
              </div>
            </div>

            <div className="pt-6 border-t border-[#E2E8F0] flex items-center justify-between gap-4">
              <div className="text-xs font-mono text-[#475569]">
                <span>Verified Public Repository</span>
                <span aria-hidden="true"> · </span>
                <span className="text-[#0F172A] font-semibold">HTTP 200 Live</span>
              </div>
              <a
                href="/projects/postforge-ai"
                onClick={(e) => handleLink(e, '/projects/postforge-ai')}
                className="font-sans text-sm font-semibold text-[#1D4ED8] hover:text-[#0F172A] transition-colors whitespace-nowrap"
              >
                Read Technical Case Study →
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* =====================================================================
          ACT III: DISTINCT TECHNICAL VISUAL IDENTITY — CYBERSECURITY & SPRINTS
          Deep Midnight Technical Architecture Stage for UCEN Manchester & EY
         ===================================================================== */}
      <section
        aria-labelledby="cybersecurity-identity-heading"
        className="bg-[#050914] text-white border-y border-white/10"
      >
        <div className="mx-auto max-w-7xl px-4 py-20 sm:px-6 lg:px-8 lg:py-28">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 pb-10 border-b border-white/10">
            <div className="space-y-2">
              <p className="font-mono text-xs font-semibold uppercase tracking-widest text-[#38BDF8]">
                Defensive Cybersecurity &amp; Commercial Prototyping
              </p>
              <h2
                id="cybersecurity-identity-heading"
                className="font-display text-3xl sm:text-5xl font-bold tracking-tight text-white"
              >
                Network Hardening &amp; Rapid Engineering
              </h2>
            </div>

            <div className="flex flex-wrap items-center gap-3">
              <a
                href="/cybersecurity-lab"
                onClick={(e) => handleLink(e, '/cybersecurity-lab')}
                className="inline-flex items-center justify-center min-h-[44px] px-5 py-2.5 rounded-lg text-sm font-semibold bg-[#38BDF8] text-[#050914] hover:bg-white transition-colors whitespace-nowrap shrink-0"
              >
                Open Cybersecurity Lab
              </a>
              <a
                href="/work"
                onClick={(e) => handleLink(e, '/work')}
                className="inline-flex items-center justify-center min-h-[44px] px-5 py-2.5 rounded-lg text-sm font-semibold text-white border border-white/20 bg-white/5 hover:bg-white/10 transition-colors whitespace-nowrap shrink-0"
              >
                All 5 Case Studies
              </a>
            </div>
          </div>

          <div className="mt-12 grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
            {/* Left Column (5 cols): Interactive Domain Switcher */}
            <div className="lg:col-span-5 space-y-4">
              {securityDomains.map((dom, idx) => {
                const isSelected = idx === activeSecurityDomain;
                return (
                  <div
                    key={dom.id}
                    className={`rounded-2xl border transition-colors ${
                      isSelected
                        ? 'bg-[#0C162C] border-[#38BDF8]'
                        : 'bg-[#081020]/70 border-white/10 hover:border-white/25'
                    }`}
                  >
                    <button
                      type="button"
                      onClick={() => setActiveSecurityDomain(idx)}
                      aria-expanded={isSelected}
                      className="w-full text-left p-5 flex items-start justify-between gap-4 cursor-pointer"
                    >
                      <div className="space-y-1">
                        <span className="block font-mono text-[11px] font-semibold text-[#F5C156]">
                          {dom.code}
                        </span>
                        <h3 className="font-display text-lg font-bold text-white">
                          {dom.title}
                        </h3>
                        <p className="font-mono text-xs text-slate-400">
                          {dom.environment}
                        </p>
                      </div>
                      <span className="font-mono text-xs text-[#38BDF8] shrink-0 pt-1">
                        {isSelected ? 'Active' : 'Inspect'}
                      </span>
                    </button>

                    {isSelected && (
                      <div className="px-5 pb-5 pt-2 border-t border-white/10 space-y-3">
                        <p className="text-sm text-slate-300 leading-relaxed">
                          {dom.summary}
                        </p>
                        <p className="text-xs font-mono text-[#38BDF8] leading-relaxed">
                          Verification: {dom.verification}
                        </p>
                        <div className="pt-1">
                          <a
                            href={dom.href}
                            onClick={(e) => handleLink(e, dom.href)}
                            className="inline-flex items-center gap-1.5 text-xs font-mono font-semibold text-[#F5C156] hover:text-white transition-colors"
                          >
                            <span>{dom.cta}</span>
                            <span aria-hidden="true">→</span>
                          </a>
                        </div>
                      </div>
                    )}
                  </div>
                );
              })}
            </div>

            {/* Right Column (7 cols): High-Resolution Defensive Network Topology Blueprint */}
            <div className="lg:col-span-7 space-y-4">
              <div className="overflow-hidden rounded-2xl border border-[#38BDF8]/30 bg-[#070E1E] shadow-2xl">
                <div className="aspect-[16/9] w-full overflow-hidden">
                  <img
                    src={brandVisualAssets.cyberDefensiveArchitecture}
                    alt="Defensive cybersecurity three-subnet optical topology with cryptographic router nodes, SSHv2 encrypted transport paths, and packet inspection shields"
                    referrerPolicy="no-referrer"
                    className="h-full w-full object-cover object-center"
                  />
                </div>
                <div className="p-5 bg-[#070D1B] border-t border-white/10 flex flex-col sm:flex-row sm:items-center justify-between gap-3 text-xs">
                  <div>
                    <span className="font-mono font-semibold text-[#38BDF8]">
                      {activeSec.code}
                    </span>
                    <p className="mt-0.5 text-slate-300">
                      {activeSec.title} — {activeSec.environment}
                    </p>
                  </div>
                  <a
                    href={activeSec.href}
                    onClick={(e) => handleLink(e, activeSec.href)}
                    className="font-mono font-semibold text-[#F5C156] hover:text-white transition-colors whitespace-nowrap shrink-0"
                  >
                    {activeSec.cta} →
                  </a>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* =====================================================================
          ACT IV: SELECTIVE EDITORIAL TRAJECTORY, WRITING & DIRECT CONTACT
          Zero card clutter — clean hairline monograph index
         ===================================================================== */}
      <section
        aria-labelledby="selective-trajectory-heading"
        className="mx-auto max-w-7xl px-4 py-20 sm:px-6 lg:px-8 lg:py-28"
      >
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-14">
          {/* Left Column (7 cols): Selective Professional & Academic Trajectory */}
          <div className="lg:col-span-7 space-y-8">
            <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 pb-6 border-b border-[#E2E8F0]">
              <div>
                <p className="font-mono text-xs font-semibold uppercase tracking-widest text-[#1D4ED8]">
                  Selected Trajectory · 2023–2026
                </p>
                <h2
                  id="selective-trajectory-heading"
                  className="mt-1.5 font-display text-3xl sm:text-4xl font-bold text-[#0F172A]"
                >
                  Education, Experience &amp; Authorship
                </h2>
              </div>
              <a
                href="/experience"
                onClick={(e) => handleLink(e, '/experience')}
                className="text-xs font-mono font-semibold text-[#1D4ED8] hover:text-[#0F172A] transition-colors whitespace-nowrap"
              >
                Full Experience Timeline →
              </a>
            </div>

            <div className="divide-y divide-[#E2E8F0]">
              {selectiveTrajectory.map((item) => (
                <article
                  key={item.title}
                  className="py-6 first:pt-0 last:pb-0 grid grid-cols-1 sm:grid-cols-12 gap-3 sm:gap-6"
                >
                  <div className="sm:col-span-3 font-mono text-xs font-semibold text-[#1D4ED8] pt-0.5">
                    {item.period}
                  </div>
                  <div className="sm:col-span-9 space-y-1.5">
                    <h3 className="font-display text-lg font-bold text-[#0F172A]">
                      {item.title}
                    </h3>
                    <p className="font-mono text-xs text-[#64748B]">
                      {item.context}
                    </p>
                    <p className="text-sm text-[#475569] leading-relaxed">
                      {item.detail}
                    </p>
                  </div>
                </article>
              ))}
            </div>
          </div>

          {/* Right Column (5 cols): Writing / Ideas & Direct Contact Studio */}
          <div className="lg:col-span-5 flex flex-col justify-between space-y-10">
            {/* Writing & Ideas Curated List */}
            <div className="space-y-6">
              <div className="flex items-end justify-between pb-6 border-b border-[#E2E8F0]">
                <div>
                  <p className="font-mono text-xs font-semibold uppercase tracking-widest text-[#1D4ED8]">
                    Writing &amp; Ideas
                  </p>
                  <h2 className="mt-1.5 font-display text-2xl sm:text-3xl font-bold text-[#0F172A]">
                    Technical Essays
                  </h2>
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
                    <h3 className="mt-1 font-serif text-lg font-bold text-[#0F172A]">
                      <a
                        href={`/writing/${article.slug}`}
                        onClick={(e) => handleLink(e, `/writing/${article.slug}`)}
                        className="hover:text-[#1D4ED8] transition-colors"
                      >
                        {article.title}
                      </a>
                    </h3>
                    <p className="mt-1 text-xs sm:text-sm text-[#475569] leading-relaxed">
                      {article.summary}
                    </p>
                  </article>
                ))}
              </div>
            </div>

            {/* Cohesive Midnight-Sapphire & Gold Direct Contact Invitation */}
            <div className="rounded-2xl bg-[#050914] text-white border border-[#0F172A] p-6 sm:p-8 space-y-5 shadow-xl">
              <div className="space-y-2">
                <p className="font-mono text-xs font-semibold uppercase tracking-widest text-[#F5C156]">
                  Direct Contact · Manchester, UK
                </p>
                <h2 className="font-serif text-2xl sm:text-3xl font-bold text-white">
                  Collaborate or Start a Conversation
                </h2>
                <p className="text-sm text-slate-300 leading-relaxed">
                  Reach out directly regarding engineering roles, cybersecurity opportunities (available Wednesday–Sunday), <em>PostForge AI</em>, or <em>The Foundations of Modern AI</em>.
                </p>
              </div>

              <div className="pt-2 flex flex-wrap items-center gap-3">
                <a
                  href="/contact"
                  onClick={(e) => handleLink(e, '/contact')}
                  className="btn-gold-launch text-xs sm:text-sm px-5 py-2.5 min-h-[44px]"
                >
                  Open Contact Studio
                </a>
                <a
                  href={`mailto:${profile.email}`}
                  className="inline-flex items-center justify-center min-h-[44px] px-4 py-2 rounded-full text-xs font-mono text-slate-200 border border-white/20 hover:border-white/50 transition-colors"
                >
                  {profile.email}
                </a>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};
