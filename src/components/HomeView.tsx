import React, { useState } from 'react';
import { profile } from '../content/profile';
import { bookEditions } from '../content/book';
import { brandVisualAssets, insightsArticles } from '../content/work';
import { useGitHubRepoTelemetry } from '../utils/liveTelemetry';
import { CheckingEndpointLink } from './BrandMark';

interface HomeViewProps {
  onNavigate: (path: string) => void;
  onJumpToBookChapter?: (chapterId: string) => void;
}

interface HeroSculptureLens {
  id: string;
  index: string;
  label: string;
  title: string;
  caption: string;
  image: string;
  alt: string;
  defaultTilt: { rx: number; ry: number };
}

const HERO_LENSES: HeroSculptureLens[] = [
  {
    id: 'brand-sculpture',
    index: '01',
    label: 'Identity',
    title: 'Obsidian, Titanium & Klein Blue Refraction',
    caption: 'Fig. I — Personal Brand Artwork: Learning with purpose, building with intelligence, verifying with evidence.',
    image: brandVisualAssets.heroSculpture,
    alt: 'Museum-grade 3D architectural sculpture on a white gallery plinth with interlocking obsidian planes, brushed titanium fins, and an International Klein Blue optical glass prism',
    defaultTilt: { rx: 2.5, ry: -4.5 }
  },
  {
    id: 'verification-gate',
    index: '02',
    label: 'PostForge',
    title: 'Three-Stage Verification Architecture',
    caption: 'Fig. II — PostForge AI: Separating queue approval, workflow execution logs, and rendered publication.',
    image: brandVisualAssets.postforgeComposition,
    alt: 'Industrial design sculpture of three sequential machined dark-slate aluminum modules connected by luminous cobalt-blue fiber-optic glass rods',
    defaultTilt: { rx: 2, ry: 4.5 }
  },
  {
    id: 'crypto-lattice',
    index: '03',
    label: 'Security',
    title: 'Cryptographic Transport & Neural Verification',
    caption: 'Fig. III — Defensive threat detection, SSHv2 network hardening, and standard-library Python 3.12 verification.',
    image: brandVisualAssets.cyberAiSculpture,
    alt: 'Macro architectural study of a cryptographic lattice sculpture with brushed steel nodes and sapphire-blue optical fibers intersecting a faceted crystal polyhedron',
    defaultTilt: { rx: -2.5, ry: -3.5 }
  }
];

export const HomeView: React.FC<HomeViewProps> = ({ onNavigate }) => {
  const [activeLensIndex, setActiveLensIndex] = useState<number>(0);
  const [pointerTilt, setPointerTilt] = useState<{ rx: number; ry: number } | null>(null);
  const [activePrinciple, setActivePrinciple] = useState<number>(0);

  const currentLens = HERO_LENSES[activeLensIndex] || HERO_LENSES[0];
  const currentBook = bookEditions[0];
  const { telemetry } = useGitHubRepoTelemetry('SalamCircle/postforge-ai');

  const handleLink = (e: React.MouseEvent<HTMLAnchorElement>, path: string) => {
    e.preventDefault();
    onNavigate(path);
  };

  const handleStageMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    const rect = e.currentTarget.getBoundingClientRect();
    const x = (e.clientX - rect.left) / rect.width - 0.5;
    const y = (e.clientY - rect.top) / rect.height - 0.5;
    setPointerTilt({
      rx: Number((-y * 6).toFixed(2)),
      ry: Number((x * 8).toFixed(2))
    });
  };

  const handleStageMouseLeave = () => {
    setPointerTilt(null);
  };

  const activeTilt = pointerTilt || currentLens.defaultTilt;

  const principles = [
    {
      number: '01',
      title: 'Learning with Purpose',
      discipline: 'FdSc Cyber Security · BTEC Triple Distinction (DDD)',
      body: 'Studying defensive threat detection and Cisco network security at UCEN Manchester (awarded by Manchester Metropolitan University), grounded in 27 foundational AI research papers examined for my book.',
      linkLabel: 'Read my concise story',
      linkHref: '/about'
    },
    {
      number: '02',
      title: 'Building with Intelligence',
      discipline: 'PostForge AI · EY Smart Futures Prototypes',
      body: 'Designing human-in-the-loop automation systems where explicit approval gates, idempotency locks, and environment secret hygiene come before speed.',
      linkLabel: 'Explore selected work',
      linkHref: '/work'
    },
    {
      number: '03',
      title: 'Verifying with Evidence',
      discipline: '157-Page Monograph · 6 Python 3.12 Labs',
      body: 'Never mistaking a 200 OK script log or a fluent AI paragraph for verified truth. Every claim is paired with inspectable code, line-numbered source checks, or reproducible Python scripts.',
      linkLabel: 'Explore writing & labs',
      linkHref: '/writing'
    }
  ];

  return (
    <div className="bg-white text-[#0F172A]">
      {/* ACT I: SCULPTURAL MONOGRAPH HERO WITH INTERACTIVE 3D ARTWORK STAGE */}
      <section className="relative border-b border-[#E2E8F0] overflow-hidden">
        <div className="mx-auto max-w-7xl px-4 pt-12 pb-16 sm:px-6 lg:px-8 lg:pt-20 lg:pb-24">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-14 items-stretch">
            {/* Left Column (6 cols): Editorial Typography & Intentional Composition */}
            <div className="lg:col-span-6 flex flex-col justify-between space-y-8">
              <div className="space-y-6">
                <div className="flex flex-wrap items-center gap-2 text-xs font-mono tracking-wider uppercase text-[#475569]">
                  <span className="font-semibold text-[#1D4ED8]">Manchester, UK</span>
                  <span aria-hidden="true">·</span>
                  <span>Systems, Security &amp; Authorship</span>
                </div>

                <h1 className="font-display text-4xl sm:text-6xl lg:text-[4rem] font-bold tracking-tight text-[#0F172A] leading-[1.04]">
                  Raihan Patel
                </h1>

                <p className="font-serif text-2xl sm:text-3xl text-[#0F172A] leading-snug font-normal">
                  Building <span className="italic text-[#1D4ED8]">verifiable AI systems</span>, studying defensive cybersecurity, and writing technical monographs.
                </p>

                <p className="text-base sm:text-lg text-[#475569] leading-relaxed max-w-xl">
                  Founder of <strong className="font-semibold text-[#0F172A]">PostForge AI</strong>, author of the 157-page book <strong className="font-semibold text-[#0F172A]">The Foundations of Modern AI</strong>, and undergraduate studying <strong className="font-semibold text-[#0F172A]">FdSc Cyber Security</strong> at UCEN Manchester.
                </p>
              </div>

              <div className="space-y-6 pt-2">
                <div className="flex flex-wrap items-center gap-3.5">
                  <a
                    href="/work"
                    onClick={(e) => handleLink(e, '/work')}
                    className="btn-primary"
                  >
                    Explore Selected Work
                  </a>
                  <a
                    href="/writing"
                    onClick={(e) => handleLink(e, '/writing')}
                    className="btn-secondary"
                  >
                    Writing &amp; 157p Book
                  </a>
                </div>

                <div className="pt-4 border-t border-[#E2E8F0] flex flex-wrap items-center gap-x-6 gap-y-2 text-xs font-mono text-[#475569]">
                  <a
                    href="/about"
                    onClick={(e) => handleLink(e, '/about')}
                    className="hover:text-[#1D4ED8] transition-colors"
                  >
                    01 / About →
                  </a>
                  <a
                    href="/experience"
                    onClick={(e) => handleLink(e, '/experience')}
                    className="hover:text-[#1D4ED8] transition-colors"
                  >
                    02 / Experience Timeline →
                  </a>
                  <a
                    href="/contact"
                    onClick={(e) => handleLink(e, '/contact')}
                    className="text-[#1D4ED8] font-semibold hover:text-[#0F172A] transition-colors"
                  >
                    03 / Direct Contact →
                  </a>
                </div>
              </div>
            </div>

            {/* Right Column (6 cols): Interactive 3D Sculptural Artwork Stage */}
            <div className="lg:col-span-6 flex flex-col justify-between">
              <div
                onMouseMove={handleStageMouseMove}
                onMouseLeave={handleStageMouseLeave}
                className="perspective-stage flex-1 flex flex-col justify-between rounded-2xl bg-[#F8FAFC] border border-[#E2E8F0] p-4 sm:p-6"
              >
                {/* 3D Tilt Frame */}
                <div
                  style={{
                    transform: `rotateX(${activeTilt.rx}deg) rotateY(${activeTilt.ry}deg)`
                  }}
                  className="sculpture-3d-card relative aspect-[16/9] w-full overflow-hidden rounded-xl bg-white border border-[#E2E8F0] shadow-[0_18px_40px_-15px_rgba(15,23,42,0.12)]"
                >
                  <img
                    src={currentLens.image}
                    alt={currentLens.alt}
                    referrerPolicy="no-referrer"
                    className="h-full w-full object-cover object-center"
                  />
                  <div className="absolute bottom-3 left-3 right-3 rounded-lg bg-white/95 backdrop-blur-md border border-[#E2E8F0] px-3.5 py-2 flex items-center justify-between gap-2 text-xs">
                    <span className="font-mono font-semibold text-[#1D4ED8]">
                      {currentLens.index} · {currentLens.title}
                    </span>
                    <span className="font-mono text-[11px] text-[#64748B] hidden sm:inline">
                      Interactive 3D Stage
                    </span>
                  </div>
                </div>

                {/* Interactive 3D Artwork Lens Selector */}
                <div className="mt-5 space-y-3">
                  <div
                    role="tablist"
                    aria-label="3D Artwork Perspective Lenses"
                    className="grid grid-cols-3 gap-2"
                  >
                    {HERO_LENSES.map((lens, idx) => {
                      const isSelected = idx === activeLensIndex;
                      return (
                        <button
                          key={lens.id}
                          type="button"
                          role="tab"
                          aria-selected={isSelected}
                          onClick={() => setActiveLensIndex(idx)}
                          className={`px-3 py-2 text-left rounded-lg border text-xs transition-colors cursor-pointer ${
                            isSelected
                              ? 'bg-[#0F172A] text-white border-[#0F172A]'
                              : 'bg-white text-[#475569] border-[#E2E8F0] hover:border-[#0F172A] hover:text-[#0F172A]'
                          }`}
                        >
                          <span className="font-mono font-semibold block whitespace-nowrap truncate">
                            {lens.index} · {lens.label}
                          </span>
                        </button>
                      );
                    })}
                  </div>
                  <p className="font-serif italic text-xs text-[#475569]">
                    {currentLens.caption}
                  </p>
                </div>
              </div>
            </div>
          </div>

          {/* Full-Width Unboxed 3-Discipline Architectural Hairline Bar */}
          <div className="mt-16 pt-10 border-t border-[#E2E8F0] grid grid-cols-1 md:grid-cols-3 gap-8 md:gap-12">
            <div>
              <p className="font-mono text-xs font-semibold text-[#1D4ED8]">
                01 / AI &amp; Software Engineering
              </p>
              <p className="mt-2 font-display text-lg font-bold text-[#0F172A]">
                PostForge AI &amp; Rapid Prototypes
              </p>
              <p className="mt-1 text-sm text-[#475569] leading-relaxed">
                Human-in-the-loop LinkedIn publishing engine with GitHub Actions &amp; three-stage verification, plus live sprint prototypes built at EY Smart Futures.
              </p>
            </div>

            <div className="md:border-l md:border-[#E2E8F0] md:pl-8">
              <p className="font-mono text-xs font-semibold text-[#1D4ED8]">
                02 / Defensive Cybersecurity
              </p>
              <p className="mt-2 font-display text-lg font-bold text-[#0F172A]">
                UCEN Manchester (FdSc Cyber Security)
              </p>
              <p className="mt-1 text-sm text-[#475569] leading-relaxed">
                Studying Defensive Threat Detection (awarded by Manchester Metropolitan University) following a BTEC Triple Distinction (DDD) at The Manchester College.
              </p>
            </div>

            <div className="md:border-l md:border-[#E2E8F0] md:pl-8">
              <p className="font-mono text-xs font-semibold text-[#1D4ED8]">
                03 / Technical Authorship
              </p>
              <p className="mt-2 font-display text-lg font-bold text-[#0F172A]">
                The Foundations of Modern AI
              </p>
              <p className="mt-1 text-sm text-[#475569] leading-relaxed">
                157-page December 2026 edition synthesizing 27 research works and 6 dependency-free Python 3.12.8 verification labs.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* ACT II: CURATED SELECTED WORKS — EDITORIAL SPREADS (NOT REPETITIVE CARD GRIDS) */}
      <section
        aria-labelledby="selected-works-heading"
        className="mx-auto max-w-7xl px-4 py-20 sm:px-6 lg:px-8"
      >
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 pb-10 border-b border-[#E2E8F0]">
          <div>
            <p className="font-mono text-xs font-semibold uppercase tracking-widest text-[#1D4ED8]">
              Selected Works · 2025–2026
            </p>
            <h2
              id="selected-works-heading"
              className="mt-2 font-display text-3xl sm:text-5xl font-bold text-[#0F172A]"
            >
              Curated Engineering &amp; Authorship
            </h2>
          </div>
          <a
            href="/work"
            onClick={(e) => handleLink(e, '/work')}
            className="btn-secondary"
          >
            View Complete Work Index (5)
          </a>
        </div>

        {/* Spread 01: PostForge AI */}
        <article className="group py-14 border-b border-[#E2E8F0] grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
          <div className="lg:col-span-7 overflow-hidden rounded-2xl border border-[#E2E8F0] bg-[#F8FAFC]">
            <a
              href="/projects/postforge-ai"
              onClick={(e) => handleLink(e, '/projects/postforge-ai')}
              className="block aspect-[16/9] w-full overflow-hidden"
            >
              <img
                src={brandVisualAssets.postforgeComposition}
                alt="PostForge AI three-stage verification hardware sculpture with cobalt fiber-optic conduits"
                referrerPolicy="no-referrer"
                className="editorial-image-zoom h-full w-full object-cover object-center"
              />
            </a>
          </div>

          <div className="lg:col-span-5 space-y-5">
            <div className="flex flex-wrap items-center gap-2 text-xs font-mono text-[#475569]">
              <span className="font-semibold text-[#1D4ED8]">01 / Flagship System</span>
              <span aria-hidden="true">·</span>
              <span>Founder &amp; Developer</span>
              <span aria-hidden="true">·</span>
              <span>{telemetry.language}</span>
            </div>

            <h3 className="font-display text-2xl sm:text-4xl font-bold text-[#0F172A]">
              PostForge AI
            </h3>

            <p className="font-serif italic text-lg text-[#1E293B]">
              “The scheduled time passed. Did the post actually publish?”
            </p>

            <p className="text-base text-[#475569] leading-relaxed">
              An AI-assisted LinkedIn publishing engine built around human approval gates, duplicate-post protection, and scheduled GitHub Actions runners—separating queue state, HTTP response logs, and live rendered output into three distinct verification checkpoints.
            </p>

            <div className="pt-2 border-t border-[#E2E8F0] text-xs font-mono text-[#475569] flex flex-wrap items-center justify-between gap-2">
              <span>Repo: {telemetry.fullName}</span>
              <span className="text-[#1D4ED8]">Updated {telemetry.pushedAt}</span>
            </div>

            <div className="pt-2 flex flex-wrap items-center gap-3">
              <a
                href="/projects/postforge-ai"
                onClick={(e) => handleLink(e, '/projects/postforge-ai')}
                className="btn-primary"
              >
                Explore Case Study
              </a>
              <a
                href="https://github.com/SalamCircle/postforge-ai"
                target="_blank"
                rel="noopener noreferrer"
                className="btn-secondary"
              >
                GitHub Source ↗
              </a>
            </div>
          </div>
        </article>

        {/* Spread 02: The Foundations of Modern AI (Reversed Editorial Layout) */}
        <article className="group py-14 border-b border-[#E2E8F0] grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
          <div className="lg:col-span-5 order-2 lg:order-1 space-y-5">
            <div className="flex flex-wrap items-center gap-2 text-xs font-mono text-[#475569]">
              <span className="font-semibold text-[#1D4ED8]">02 / Technical Monograph</span>
              <span aria-hidden="true">·</span>
              <span>157 Pages</span>
              <span aria-hidden="true">·</span>
              <span>December 2026 Edition</span>
            </div>

            <h3 className="font-display text-2xl sm:text-4xl font-bold text-[#0F172A]">
              {currentBook.title}
            </h3>

            <p className="font-serif italic text-lg text-[#1E293B]">
              “{currentBook.subtitle}”
            </p>

            <p className="text-base text-[#475569] leading-relaxed">
              An original 157-page guide structured along three reader routes: first-time users needing safe verification habits in ten minutes, everyday workers checking documents line by line (L1–L7), and technical readers exploring 27 research works and six dependency-free Python 3.12.8 labs.
            </p>

            <div className="pt-2 flex flex-wrap items-center gap-3">
              <a
                href="/ai-library"
                onClick={(e) => handleLink(e, '/ai-library')}
                className="btn-primary"
              >
                Open Interactive Book &amp; Labs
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
          </div>

          <div className="lg:col-span-7 order-1 lg:order-2 overflow-hidden rounded-2xl border border-[#E2E8F0] bg-[#F8FAFC]">
            <a
              href="/ai-library"
              onClick={(e) => handleLink(e, '/ai-library')}
              className="block aspect-[16/9] w-full overflow-hidden"
            >
              <img
                src={brandVisualAssets.bookMonograph}
                alt="The Foundations of Modern AI linen-bound monograph open to geometric network diagrams beside a machined aluminum polyhedron"
                referrerPolicy="no-referrer"
                className="editorial-image-zoom h-full w-full object-cover object-center"
              />
            </a>
          </div>
        </article>

        {/* Spread 03: Defensive Cybersecurity & Rapid Commercial Prototyping */}
        <article className="group pt-14 grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
          <div className="lg:col-span-7 overflow-hidden rounded-2xl border border-[#E2E8F0] bg-[#F8FAFC]">
            <a
              href="/cybersecurity-lab"
              onClick={(e) => handleLink(e, '/cybersecurity-lab')}
              className="block aspect-[16/9] w-full overflow-hidden"
            >
              <img
                src={brandVisualAssets.cyberAiSculpture}
                alt="Macro cryptographic lattice sculpture of brushed steel nodes and sapphire-blue optical glass fibers"
                referrerPolicy="no-referrer"
                className="editorial-image-zoom h-full w-full object-cover object-center"
              />
            </a>
          </div>

          <div className="lg:col-span-5 space-y-5">
            <div className="flex flex-wrap items-center gap-2 text-xs font-mono text-[#475569]">
              <span className="font-semibold text-[#1D4ED8]">03 / Security &amp; Sprints</span>
              <span aria-hidden="true">·</span>
              <span>UCEN Manchester &amp; EY Smart Futures</span>
            </div>

            <h3 className="font-display text-2xl sm:text-4xl font-bold text-[#0F172A]">
              Defensive Security Labs &amp; Live Sprint Prototypes
            </h3>

            <p className="text-base text-[#475569] leading-relaxed">
              From configuring SSHv2 remote management and isolating multi-subnet routing faults in Cisco Packet Tracer at UCEN Manchester, to shipping two live web prototypes under 1-day (<strong className="text-[#0F172A]">EcoGlow</strong>) and 4-hour (<strong className="text-[#0F172A]">MealMind AI</strong>) deadlines during my paid internship with EY Smart Futures.
            </p>

            <div className="pt-2 flex flex-wrap items-center gap-3">
              <a
                href="/cybersecurity-lab"
                onClick={(e) => handleLink(e, '/cybersecurity-lab')}
                className="btn-primary"
              >
                Inspect Security Lab
              </a>
              <a
                href="/projects/ey-smart-futures"
                onClick={(e) => handleLink(e, '/projects/ey-smart-futures')}
                className="btn-secondary"
              >
                EY Internship Case Study
              </a>
            </div>
          </div>
        </article>
      </section>

      {/* ACT III: CREATIVE DIRECTION & VISUAL PHILOSOPHY ("THE EVIDENCE LINE") */}
      <section
        aria-labelledby="visual-philosophy-heading"
        className="border-y border-[#E2E8F0] bg-[#F8FAFC]"
      >
        <div className="mx-auto max-w-7xl px-4 py-20 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
            {/* Left Column: Custom Technology-Inspired Editorial Illustration */}
            <div className="lg:col-span-6 space-y-4">
              <div className="overflow-hidden rounded-2xl border border-[#E2E8F0] bg-white shadow-xs">
                <div className="aspect-[16/9] w-full overflow-hidden">
                  <img
                    src={brandVisualAssets.editorialTechIllustration}
                    alt="Swiss modernist architectural relief artwork of frosted optical glass sheets, fine steel wireframe vectors, and deep cobalt geometric solids"
                    referrerPolicy="no-referrer"
                    className="h-full w-full object-cover object-center"
                  />
                </div>
                <div className="p-5 bg-white border-t border-[#E2E8F0] flex items-center justify-between text-xs">
                  <span className="font-serif italic text-[#475569]">
                    Fig. IV — Architectural Relief Study: Equilibrium Between Automation &amp; Human Proof
                  </span>
                  <span className="font-mono font-semibold text-[#1D4ED8] shrink-0 ml-2">
                    THE EVIDENCE LINE
                  </span>
                </div>
              </div>
            </div>

            {/* Right Column: Interactive 3-Pillar Philosophy */}
            <div className="lg:col-span-6 space-y-6">
              <div>
                <p className="font-mono text-xs font-semibold uppercase tracking-widest text-[#1D4ED8]">
                  Operating Philosophy
                </p>
                <h2
                  id="visual-philosophy-heading"
                  className="mt-2 font-display text-3xl sm:text-4xl font-bold text-[#0F172A]"
                >
                  Why Verification Shapes Everything I Build
                </h2>
              </div>

              <div className="space-y-3">
                {principles.map((item, idx) => {
                  const isOpen = idx === activePrinciple;
                  return (
                    <div
                      key={item.number}
                      className={`rounded-xl border transition-colors ${
                        isOpen
                          ? 'bg-white border-[#0F172A]'
                          : 'bg-white/70 border-[#E2E8F0] hover:border-[#94A3B8]'
                      }`}
                    >
                      <button
                        type="button"
                        onClick={() => setActivePrinciple(idx)}
                        aria-expanded={isOpen}
                        className="w-full text-left px-6 py-4 flex items-center justify-between gap-4 cursor-pointer"
                      >
                        <div>
                          <span className="font-mono text-xs font-semibold text-[#1D4ED8]">
                            {item.number} · {item.discipline}
                          </span>
                          <h3 className="mt-0.5 font-display text-lg font-bold text-[#0F172A]">
                            {item.title}
                          </h3>
                        </div>
                        <span className="font-mono text-xs text-[#475569]">
                          {isOpen ? 'Active' : 'Inspect'}
                        </span>
                      </button>

                      {isOpen && (
                        <div className="px-6 pb-5 pt-1 border-t border-[#E2E8F0] space-y-3">
                          <p className="text-sm sm:text-base text-[#475569] leading-relaxed">
                            {item.body}
                          </p>
                          <CheckingEndpointLink
                            href={item.linkHref}
                            label={item.linkLabel}
                            onNavigate={onNavigate}
                          />
                        </div>
                      )}
                    </div>
                  );
                })}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ACT IV: WRITING / IDEAS PREVIEW & SERENE CONTACT INVITATION */}
      <section className="mx-auto max-w-7xl px-4 py-20 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-stretch">
          {/* Left Column (7 cols): Writing / Ideas Selection */}
          <div className="lg:col-span-7 flex flex-col justify-between space-y-8">
            <div className="flex items-end justify-between border-b border-[#E2E8F0] pb-5">
              <div>
                <p className="font-mono text-xs font-semibold uppercase tracking-widest text-[#1D4ED8]">
                  Writing &amp; Ideas
                </p>
                <h2 className="mt-1 font-display text-2xl sm:text-3xl font-bold text-[#0F172A]">
                  Selected Technical Essays
                </h2>
              </div>
              <a
                href="/writing"
                onClick={(e) => handleLink(e, '/writing')}
                className="text-xs font-mono font-semibold text-[#1D4ED8] hover:text-[#0F172A] transition-colors"
              >
                All Writing &amp; Ideas →
              </a>
            </div>

            <div className="divide-y divide-[#E2E8F0]">
              {insightsArticles.slice(0, 3).map((article, idx) => (
                <article key={article.slug} className="py-5 first:pt-0 last:pb-0">
                  <div className="flex flex-wrap items-center gap-2 text-xs font-mono text-[#64748B]">
                    <span className="text-[#1D4ED8] font-semibold">0{idx + 1}</span>
                    <span aria-hidden="true">·</span>
                    <span>{article.category}</span>
                    <span aria-hidden="true">·</span>
                    <span>{article.readingTime}</span>
                  </div>
                  <h3 className="mt-1.5 font-serif text-xl font-semibold text-[#0F172A]">
                    <a
                      href={`/writing/${article.slug}`}
                      onClick={(e) => handleLink(e, `/writing/${article.slug}`)}
                      className="hover:text-[#1D4ED8] transition-colors"
                    >
                      {article.title}
                    </a>
                  </h3>
                  <p className="mt-1.5 text-sm text-[#475569] leading-relaxed">
                    {article.summary}
                  </p>
                </article>
              ))}
            </div>
          </div>

          {/* Right Column (5 cols): Architectural Texture & Direct Contact Invitation */}
          <div className="lg:col-span-5 flex flex-col justify-between rounded-2xl border border-[#E2E8F0] bg-[#F8FAFC] overflow-hidden">
            <div className="aspect-[16/9] w-full overflow-hidden border-b border-[#E2E8F0]">
              <img
                src={brandVisualAssets.architecturalTexture}
                alt="Minimalist architectural surface study of micro-fluted white plaster and ribbed optical glass light caustics"
                referrerPolicy="no-referrer"
                className="h-full w-full object-cover object-center"
              />
            </div>

            <div className="p-6 sm:p-8 space-y-5 flex-1 flex flex-col justify-between">
              <div className="space-y-3">
                <p className="font-mono text-xs font-semibold uppercase tracking-widest text-[#1D4ED8]">
                  Direct Contact · Manchester, UK
                </p>
                <h2 className="font-display text-2xl sm:text-3xl font-bold text-[#0F172A]">
                  Start a Conversation or Collaboration
                </h2>
                <p className="text-sm sm:text-base text-[#475569] leading-relaxed">
                  Whether you are exploring an engineering project, discussing <em>The Foundations of Modern AI</em>, or inviting me to an interview (available Wednesday–Sunday), you can reach me directly without creating an account.
                </p>
              </div>

              <div className="pt-2 space-y-3">
                <div className="flex flex-wrap items-center gap-3">
                  <a
                    href="/contact"
                    onClick={(e) => handleLink(e, '/contact')}
                    className="btn-primary"
                  >
                    Open Contact Studio
                  </a>
                  <a
                    href={`mailto:${profile.email}`}
                    className="btn-secondary"
                  >
                    {profile.email}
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
