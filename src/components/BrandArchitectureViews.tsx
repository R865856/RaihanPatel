import React, { useState } from 'react';
import { profile } from '../content/profile';
import {
  cyberLabExercises,
  applicationMilestones,
  brandVisualAssets,
  insightVisualMap
} from '../content/work';
import { parseLinkedInCertificationsCsv } from '../utils/portfolio';
import { usePortfolioStudioStore } from '../utils/liveTelemetry';
import { CheckingEndpointLink } from './BrandMark';

interface NavProps {
  onNavigate: (path: string) => void;
}

/**
 * 3. ABOUT DESTINATION (/about, /journey) — Editorial Personal Profile
 * Cohesive Deep Midnight Navy, Warm Gold, Electric Azure & Archival Alabaster
 */
export const AboutJourneyView: React.FC<NavProps> = ({ onNavigate }) => {
  const handleLink = (e: React.MouseEvent<HTMLAnchorElement>, path: string) => {
    e.preventDefault();
    onNavigate(path);
  };

  const areasOfInterest = [
    {
      number: '01',
      title: 'Practical AI & Human-in-the-Loop Software',
      subtitle: 'PostForge AI · Verification Workflows',
      description:
        'Designing software where automated actions never fail silently—separating queue state, downstream API logs, and rendered output so human operators stay in control.',
      linkLabel: 'Inspect PostForge AI',
      linkHref: '/projects/postforge-ai'
    },
    {
      number: '02',
      title: 'Defensive Cybersecurity & Network Hardening',
      subtitle: 'UCEN Manchester · Cisco Networking Academy',
      description:
        'Studying FdSc Cyber Security (Defensive Threat Detection) awarded by Manchester Metropolitan University—practising SSHv2 cryptographic transport hardening and layered IP fault isolation.',
      linkLabel: 'Open Cybersecurity Lab',
      linkHref: '/cybersecurity-lab'
    },
    {
      number: '03',
      title: 'Technical Authorship & Executable Pedagogy',
      subtitle: 'The Foundations of Modern AI · 157 Pages',
      description:
        'Synthesizing 27 foundational AI research papers into plain English alongside line-by-line checking habits (L1–L7) and six dependency-free Python 3.12.8 verification labs.',
      linkLabel: 'Explore the Book',
      linkHref: '/ai-library'
    }
  ];

  return (
    <div className="bg-[#FAF8F5] text-[#0F172A]">
      {/* =====================================================================
          ACT I: EDITORIAL PERSONAL PROFILE MASTHEAD
          Strong visual introduction with bespoke architectural monolith artwork
         ===================================================================== */}
      <section className="relative overflow-hidden bg-[#050914] text-white border-b border-white/10">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 overflow-hidden"
        >
          <div className="absolute -top-24 left-1/4 w-[860px] h-[440px] rounded-full bg-[radial-gradient(ellipse_at_center,rgba(56,189,248,0.14)_0%,rgba(229,169,60,0.09)_45%,transparent_75%)]" />
        </div>

        <div className="relative z-10 mx-auto max-w-7xl px-4 py-14 sm:px-6 lg:px-8 lg:py-20">
          <div className="mb-8 pb-4 border-b border-white/10 flex flex-wrap items-center justify-between gap-3 text-xs font-mono text-slate-300">
            <div className="flex flex-wrap items-center gap-2.5">
              <span className="text-[#F5C156] font-semibold uppercase tracking-widest">
                EDITORIAL PROFILE · RAIHAN PATEL
              </span>
              <span aria-hidden="true" className="text-white/25">·</span>
              <span>Manchester, United Kingdom</span>
            </div>
            <span className="text-[#38BDF8]">
              Founder · Technical Author · Cybersecurity Undergraduate
            </span>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
            {/* Left Column (6 cols): Concise Editorial Introduction */}
            <div className="lg:col-span-6 space-y-6">
              <p className="font-mono text-xs font-semibold uppercase tracking-widest text-[#F5C156]">
                Personal Philosophy &amp; Engineering Identity
              </p>
              <h1 className="font-serif text-4xl sm:text-5xl lg:text-[3.35rem] font-bold text-white tracking-tight leading-[1.08]">
                Building Real Systems. Writing Clear Technical <span className="text-[#38BDF8]">Proof</span>.
              </h1>

              <div className="space-y-4 text-base sm:text-lg text-slate-300 leading-relaxed">
                {profile.aboutIntro.map((paragraph, idx) => (
                  <p key={idx}>{paragraph}</p>
                ))}
              </div>

              <div className="pt-2 flex flex-wrap items-center gap-3">
                <a
                  href="/work"
                  onClick={(e) => handleLink(e, '/work')}
                  className="btn-gold-launch text-xs sm:text-sm px-5 py-2.5 min-h-[46px]"
                >
                  Explore Selected Work →
                </a>
                <a
                  href="/experience"
                  onClick={(e) => handleLink(e, '/experience')}
                  className="inline-flex items-center justify-center min-h-[46px] px-5 py-2.5 rounded-full text-xs sm:text-sm font-semibold text-white border border-white/25 bg-white/5 hover:bg-white/15 transition-colors whitespace-nowrap"
                >
                  Read Experience Story
                </a>
              </div>
            </div>

            {/* Right Column (6 cols): Bespoke Brand Monolith Visual Composition */}
            <div className="lg:col-span-6">
              <figure className="overflow-hidden rounded-2xl border border-white/15 bg-[#091224] shadow-2xl">
                <div className="aspect-[16/9] w-full overflow-hidden">
                  <img
                    src={brandVisualAssets.aboutBrandMonolith}
                    alt="Three interlocking precision monoliths of dark obsidian glass, warm gold brass, and electric sapphire crystal representing software, cybersecurity, and technical authorship"
                    referrerPolicy="no-referrer"
                    className="h-full w-full object-cover object-center"
                  />
                </div>
                <figcaption className="px-5 py-3.5 border-t border-white/10 flex flex-col sm:flex-row sm:items-baseline sm:justify-between gap-1.5 sm:gap-4 text-xs text-slate-300">
                  <span className="font-serif italic leading-relaxed break-words">
                    Fig. A1 — Three Interlocking Pillars: Software Systems, Defensive Security &amp; Authorship
                  </span>
                  <span className="font-mono font-semibold text-[#F5C156] sm:text-right">
                    MANCHESTER
                  </span>
                </figcaption>
              </figure>
            </div>
          </div>
        </div>
      </section>

      <div className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8 space-y-20">
        {/* =====================================================================
            ACT II: THREE CORE AREAS OF INTEREST & PRACTICE
           ===================================================================== */}
        <section aria-labelledby="areas-of-interest-heading">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 pb-8 border-b border-[#E2E8F0]">
            <div>
              <p className="font-mono text-xs font-semibold uppercase tracking-widest text-[#1D4ED8]">
                Core Disciplines · What I Build &amp; Study
              </p>
              <h2
                id="areas-of-interest-heading"
                className="mt-1 font-serif text-3xl sm:text-4xl font-bold text-[#0F172A]"
              >
                Three Intersecting Areas of Practice
              </h2>
            </div>
            <p className="text-sm text-[#475569] max-w-md">
              Every project on this site sits at the intersection of reliable automation, defensive infrastructure, and clear technical explanation.
            </p>
          </div>

          <div className="mt-10 grid grid-cols-1 md:grid-cols-3 gap-8">
            {areasOfInterest.map((area) => (
              <article
                key={area.number}
                className="rounded-2xl bg-white border border-[#E2E8F0] p-6 sm:p-8 flex flex-col justify-between shadow-xs"
              >
                <div className="space-y-3">
                  <div className="flex items-center justify-between font-mono text-xs">
                    <span className="font-bold text-[#1D4ED8]">PILLAR {area.number}</span>
                    <span className="text-[#64748B]">{area.subtitle}</span>
                  </div>
                  <h3 className="font-serif text-2xl font-bold text-[#0F172A] leading-snug">
                    {area.title}
                  </h3>
                  <p className="text-sm sm:text-base text-[#475569] leading-relaxed">
                    {area.description}
                  </p>
                </div>

                <div className="mt-6 pt-4 border-t border-[#E2E8F0]">
                  <a
                    href={area.linkHref}
                    onClick={(e) => handleLink(e, area.linkHref)}
                    className="inline-flex items-center gap-1.5 font-mono text-xs font-semibold text-[#1D4ED8] hover:text-[#0F172A] transition-colors"
                  >
                    <span>{area.linkLabel}</span>
                    <span aria-hidden="true">→</span>
                  </a>
                </div>
              </article>
            ))}
          </div>
        </section>

        {/* =====================================================================
            ACT III: THE EVIDENCE LINE — FIVE-STAGE ENGINEERING METHODOLOGY
            Distinct to /about (keeping the chronological career/education timeline on /experience)
           ===================================================================== */}
        <section aria-labelledby="evidence-methodology-heading">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 pb-8 border-b border-[#E2E8F0]">
            <div>
              <p className="font-mono text-xs font-semibold uppercase tracking-widest text-[#1D4ED8]">
                Engineering Discipline · How I Work
              </p>
              <h2
                id="evidence-methodology-heading"
                className="mt-1 font-serif text-3xl sm:text-4xl font-bold text-[#0F172A]"
              >
                The Evidence Line: From Study to Primary Proof
              </h2>
            </div>
            <div className="flex flex-col sm:items-end gap-2">
              <p className="text-sm text-[#475569] max-w-md">
                Every claim is connected to how it was built, how it was tested under failure conditions, and what primary artefact can be inspected.
              </p>
              <a
                href="/experience"
                onClick={(e) => handleLink(e, '/experience')}
                className="font-mono text-xs font-semibold text-[#1D4ED8] hover:text-[#0F172A]"
              >
                View Full 2023–2026 Career &amp; Education Timeline →
              </a>
            </div>
          </div>

          <div className="divide-y divide-[#E2E8F0]">
            {profile.evidenceLineStages.map((stage) => (
              <article
                key={stage.id}
                className="py-7 grid grid-cols-1 lg:grid-cols-12 gap-6 items-start"
              >
                <div className="lg:col-span-3 font-mono text-xs space-y-1">
                  <span className="text-[#1D4ED8] font-semibold block uppercase">
                    STAGE {stage.stepNumber} · {stage.stageTitle}
                  </span>
                </div>

                <div className="lg:col-span-6 space-y-2">
                  <h3 className="font-serif text-xl sm:text-2xl font-bold text-[#0F172A]">
                    {stage.headline}
                  </h3>
                  <p className="text-base text-[#334155] leading-relaxed">
                    {stage.summary}
                  </p>
                </div>

                <div className="lg:col-span-3 lg:text-right space-y-2">
                  <CheckingEndpointLink
                    href={stage.primaryRouteHref}
                    label={stage.primaryRouteLabel}
                    onNavigate={onNavigate}
                  />
                </div>
              </article>
            ))}
          </div>
        </section>

        {/* =====================================================================
            ACT IV: FUTURE DIRECTION & TEN-YEAR HORIZON (2026–2036)
            Cohesive Deep Midnight Navy & Warm Gold Architectural Spread
           ===================================================================== */}
        <section
          aria-labelledby="ten-year-horizon-heading"
          className="rounded-3xl bg-[#050914] text-white border border-[#1E293B] p-8 sm:p-12 shadow-2xl"
        >
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 pb-8 border-b border-white/10">
            <div className="max-w-2xl space-y-2">
              <p className="font-mono text-xs font-semibold uppercase tracking-widest text-[#F5C156]">
                Future Direction · 2026–2036 Technical Roadmap
              </p>
              <h2
                id="ten-year-horizon-heading"
                className="font-serif text-3xl sm:text-4xl font-bold text-white"
              >
                Three-Phase Engineering Horizon
              </h2>
            </div>
            <a
              href="/contact"
              onClick={(e) => handleLink(e, '/contact')}
              className="btn-gold-launch text-xs sm:text-sm px-5 py-2.5 min-h-[44px] self-start md:self-auto"
            >
              Collaborate or Discuss Roles →
            </a>
          </div>

          <div className="mt-8 grid grid-cols-1 md:grid-cols-3 gap-8">
            {profile.tenYearHorizon.map((item, idx) => (
              <div
                key={item.horizon}
                className="rounded-2xl bg-[#091224] border border-white/10 p-6 space-y-3"
              >
                <div className="flex items-center justify-between font-mono text-xs">
                  <span className="text-[#F5C156] font-semibold">
                    PHASE 0{idx + 1} · {item.horizon}
                  </span>
                  <span className="text-[#38BDF8]">{item.status}</span>
                </div>
                <h3 className="font-serif text-xl font-bold text-white">
                  {item.focus}
                </h3>
                <p className="text-sm text-slate-300 leading-relaxed">
                  {item.details}
                </p>
              </div>
            ))}
          </div>
        </section>
      </div>
    </div>
  );
};

/**
 * CYBERSECURITY LAB VIEW (/cybersecurity-lab, /labs) — Interactive Verification Workbench
 */
export const CybersecurityLabView: React.FC<NavProps> = ({ onNavigate }) => {
  const [selectedDomain, setSelectedDomain] = useState<string>('All');
  const [activeLabId, setActiveLabId] = useState<string>(cyberLabExercises[0].id);

  const domains = [
    'All',
    'Network Security & SSH',
    'IP Connectivity & Routing',
    'Defensive Threat Detection',
    'Database & Container Troubleshooting'
  ];

  const filteredLabs =
    selectedDomain === 'All'
      ? cyberLabExercises
      : cyberLabExercises.filter((l) => l.domain === selectedDomain);

  const selectedLab =
    cyberLabExercises.find((l) => l.id === activeLabId) || filteredLabs[0] || cyberLabExercises[0];

  return (
    <div className="bg-[#FAF8F5] text-[#0F172A]">
      <section className="relative bg-[#050914] text-white border-b border-white/10 overflow-hidden">
        <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8 lg:py-16">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
            <div className="lg:col-span-7 space-y-4">
              <p className="font-mono text-xs font-semibold uppercase tracking-widest text-[#F5C156]">
                Defensive Cybersecurity &amp; Systems Verification Lab
              </p>
              <h1 className="font-serif text-3xl sm:text-5xl font-bold text-white leading-tight">
                Defensive Threat Detection, Cisco Networking &amp; Fault <span className="text-[#38BDF8]">Isolation</span>
              </h1>
              <p className="max-w-2xl text-base sm:text-lg text-slate-300 leading-relaxed">
                Documented academic lab exercises from my FdSc Cyber Security degree at UCEN Manchester (Cisco Networking Academy) alongside local container and workflow diagnostic labs.
              </p>
            </div>
            <div className="lg:col-span-5">
              <div className="relative aspect-[16/9] overflow-hidden rounded-2xl border border-[#38BDF8]/40 bg-[#081022] shadow-2xl">
                <img
                  src={brandVisualAssets.cyberDefensiveArchitecture}
                  alt="Architectural cryptographic lattice sculpture with brushed steel nodes and sapphire-blue optical glass fibers"
                  referrerPolicy="no-referrer"
                  className="w-full h-full object-cover object-center"
                />
                <div className="absolute bottom-3 left-3 right-3 rounded-lg bg-[#050914]/90 backdrop-blur-md border border-white/15 px-3 py-1.5 flex flex-wrap items-center justify-between gap-1 font-mono text-[11px] text-white">
                  <span className="font-semibold text-[#F5C156]">UCEN MANCHESTER · CISCO NETACAD</span>
                  <span className="text-[#38BDF8]">4 VERIFIED LABS</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8 space-y-10">
        <div className="flex flex-wrap items-center gap-2">
          <span className="font-mono text-xs font-semibold uppercase tracking-wider text-[#475569] mr-2">
            Filter Lab Domain:
          </span>
          {domains.map((dom) => (
            <button
              key={dom}
              type="button"
              onClick={() => setSelectedDomain(dom)}
              className={`px-3.5 py-1.5 text-xs font-mono border rounded-lg transition-colors cursor-pointer ${
                selectedDomain === dom
                  ? 'bg-[#050914] text-[#F5C156] border-[#050914] font-semibold'
                  : 'bg-white text-[#0F172A] border-[#CBD5E1] hover:border-[#050914]'
              }`}
            >
              {dom}
            </button>
          ))}
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          <div className="lg:col-span-5 space-y-3">
            {filteredLabs.map((lab) => {
              const isSelected = lab.id === selectedLab.id;
              return (
                <button
                  key={lab.id}
                  type="button"
                  onClick={() => setActiveLabId(lab.id)}
                  className={`w-full text-left p-5 rounded-xl border transition-colors cursor-pointer ${
                    isSelected
                      ? 'bg-[#050914] text-white border-[#050914] shadow-lg'
                      : 'bg-white text-[#475569] border-[#E2E8F0] hover:border-[#94A3B8] hover:text-[#0F172A]'
                  }`}
                >
                  <div className="flex items-center justify-between font-mono text-xs">
                    <span className={isSelected ? 'text-[#F5C156] font-semibold' : 'text-[#1D4ED8] font-semibold'}>
                      {lab.code} · {lab.domain}
                    </span>
                    <span className={isSelected ? 'text-[#38BDF8]' : 'text-[#64748B]'}>{lab.status}</span>
                  </div>
                  <h2 className={`mt-2 font-serif text-lg font-bold ${isSelected ? 'text-white' : 'text-[#0F172A]'}`}>
                    {lab.title}
                  </h2>
                  <p className={`mt-1 text-xs ${isSelected ? 'text-slate-300' : 'text-[#64748B]'}`}>
                    {lab.environment}
                  </p>
                </button>
              );
            })}
          </div>

          <div className="lg:col-span-7 bg-white text-[#0F172A] border border-[#E2E8F0] rounded-2xl p-6 sm:p-8 shadow-xs">
            <div className="flex flex-wrap items-center justify-between gap-2 border-b border-[#E2E8F0] pb-4 font-mono text-xs">
              <span className="font-semibold text-[#1D4ED8]">
                {selectedLab.code} · {selectedLab.environment}
              </span>
              <span className="text-[#475569]">{selectedLab.status}</span>
            </div>

            <h2 className="mt-4 font-serif text-2xl sm:text-3xl font-bold text-[#0F172A]">
              {selectedLab.title}
            </h2>

            <div className="mt-4 space-y-3 text-sm">
              <div>
                <strong className="font-mono text-xs uppercase tracking-wider text-[#475569] block">
                  Lab Objective:
                </strong>
                <p className="mt-1 text-[#334155] leading-relaxed">
                  {selectedLab.objective}
                </p>
              </div>
              <div>
                <strong className="font-mono text-xs uppercase tracking-wider text-[#475569] block">
                  Topology &amp; Setup:
                </strong>
                <p className="mt-1 text-[#475569] leading-relaxed">
                  {selectedLab.topologyOrSetup}
                </p>
              </div>
            </div>

            <div className="mt-6">
              <p className="font-mono text-xs font-semibold uppercase tracking-wider text-[#1D4ED8] mb-3">
                Verification Sequence &amp; Expected Signals
              </p>
              <div className="space-y-3">
                {selectedLab.commandsAndChecks.map((check) => (
                  <div
                    key={check.step}
                    className="rounded-xl border border-[#E2E8F0] bg-[#F8FAFC] p-4"
                  >
                    <p className="font-semibold text-sm text-[#0F172A]">
                      {check.step}
                    </p>
                    <p className="mt-1.5 font-mono text-xs text-[#F5C156] bg-[#050914] px-3 py-2 rounded-lg">
                      $ {check.commandOrAction}
                    </p>
                    <p className="mt-2 text-xs text-[#475569]">
                      <strong className="text-[#0F172A] font-mono">Expected Signal:</strong>{' '}
                      {check.expectedSignal}
                    </p>
                  </div>
                ))}
              </div>
            </div>

            <div className="mt-6 rounded-xl border border-[#1D4ED8]/30 bg-[#F8FAFC] p-4">
              <p className="font-mono text-xs font-semibold uppercase tracking-wider text-[#1D4ED8]">
                Defensive Takeaway
              </p>
              <p className="mt-1 text-sm text-[#0F172A]">
                {selectedLab.defensiveTakeaway}
              </p>
            </div>

            <div className="mt-6 pt-4 border-t border-[#E2E8F0]">
              <CheckingEndpointLink
                href={selectedLab.relatedRoute}
                label="Open associated project case study"
                onNavigate={onNavigate}
              />
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

/**
 * 4. EXPERIENCE DESTINATION (/experience) — Premium Personal Story
 * Curated narrative chapters replacing a repetitive vertical timeline list
 */
export const ExperienceView: React.FC<NavProps> = ({ onNavigate }) => {
  const handleLink = (e: React.MouseEvent<HTMLAnchorElement>, path: string) => {
    e.preventDefault();
    onNavigate(path);
  };

  return (
    <div className="bg-[#FAF8F5] text-[#0F172A]">
      {/* =====================================================================
          ACT I: PREMIUM PERSONAL STORY & EXPERIENCE MASTHEAD
         ===================================================================== */}
      <section className="relative overflow-hidden bg-[#050914] text-white border-b border-white/10">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 overflow-hidden"
        >
          <div className="absolute -top-24 right-1/3 w-[860px] h-[440px] rounded-full bg-[radial-gradient(ellipse_at_center,rgba(229,169,60,0.12)_0%,rgba(56,189,248,0.10)_45%,transparent_75%)]" />
        </div>

        <div className="relative z-10 mx-auto max-w-7xl px-4 py-14 sm:px-6 lg:px-8 lg:py-20">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
            <div className="lg:col-span-7 space-y-5">
              <p className="font-mono text-xs font-semibold uppercase tracking-widest text-[#F5C156]">
                Experience · Curated Professional, Academic &amp; International Narrative
              </p>
              <h1 className="font-serif text-4xl sm:text-5xl lg:text-[3.4rem] font-bold text-white tracking-tight leading-[1.06]">
                Five Chapters of Engineering, Security &amp; Global <span className="text-[#38BDF8]">Growth</span>
              </h1>
              <p className="text-base sm:text-lg text-slate-300 leading-relaxed max-w-2xl">
                Rather than an unedited chronological list, my experience is presented across five formative chapters—spanning independent product founding, technical authorship, undergraduate cybersecurity at UCEN Manchester, the UK Turing Scheme in Bali, and paid commercial prototyping with EY Smart Futures.
              </p>

              <div className="pt-2 flex flex-wrap items-center gap-3">
                <a
                  href="/career"
                  onClick={(e) => handleLink(e, '/career')}
                  className="btn-gold-launch text-xs sm:text-sm px-5 py-2.5 min-h-[46px]"
                >
                  Open Role-Specific CV Centre →
                </a>
                <a
                  href="/certifications"
                  onClick={(e) => handleLink(e, '/certifications')}
                  className="inline-flex items-center justify-center min-h-[46px] px-5 py-2.5 rounded-full text-xs sm:text-sm font-semibold text-white border border-white/25 bg-white/5 hover:bg-white/15 transition-colors whitespace-nowrap"
                >
                  Qualifications &amp; Credentials
                </a>
              </div>
            </div>

            <div className="lg:col-span-5">
              <figure className="overflow-hidden rounded-2xl border border-white/15 bg-[#091224] shadow-2xl">
                <div className="aspect-[16/9] w-full overflow-hidden">
                  <img
                    src={brandVisualAssets.experienceGlobalJourney}
                    alt="Precision brass and midnight-navy astronomical astrolabe intersecting with glowing electric-blue fiber-optic meridian arcs"
                    referrerPolicy="no-referrer"
                    className="h-full w-full object-cover object-center"
                  />
                </div>
                <figcaption className="px-4 py-3 border-t border-white/10 flex flex-col sm:flex-row sm:items-baseline sm:justify-between gap-1.5 sm:gap-4 text-xs text-slate-300">
                  <span className="font-serif italic leading-relaxed break-words">
                    Fig. X1 — Manchester · Bali · Commercial &amp; Academic Trajectory
                  </span>
                  <span className="font-mono text-[11px] text-[#F5C156] sm:text-right">
                    2023–2026
                  </span>
                </figcaption>
              </figure>
            </div>
          </div>
        </div>
      </section>

      {/* =====================================================================
          ACT II: FIVE CURATED NARRATIVE SECTIONS (§C.4)
         ===================================================================== */}
      <div className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8 space-y-16">
        {/* CHAPTER 1: POSTFORGE AI & TECHNICAL AUTHORSHIP */}
        <section
          aria-labelledby="exp-chapter-1-heading"
          className="rounded-3xl bg-white border border-[#E2E8F0] p-6 sm:p-10 lg:p-12 shadow-xs"
        >
          <div className="flex flex-wrap items-center justify-between gap-2 pb-6 border-b border-[#E2E8F0] font-mono text-xs">
            <span className="font-bold text-[#1D4ED8] uppercase tracking-widest">
              CHAPTER 01 · NOVEMBER–DECEMBER 2026 · MANCHESTER, UK
            </span>
            <span className="text-[#475569]">
              Direct Evidence · Public GitHub Repository &amp; 157-Page Monograph
            </span>
          </div>

          <div className="mt-8 grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
            <div className="lg:col-span-7 space-y-5">
              <h2
                id="exp-chapter-1-heading"
                className="font-serif text-3xl sm:text-4xl font-bold text-[#0F172A] leading-tight"
              >
                PostForge AI &amp; Technical Authorship
              </h2>
              <p className="font-serif italic text-lg text-[#1E293B]">
                Founder of PostForge AI &amp; Author of The Foundations of Modern AI
              </p>
              <p className="text-base text-[#334155] leading-relaxed">
                Founded and engineered <strong>PostForge AI</strong>—an AI-assisted LinkedIn publishing system built around human approval controls, duplicate protection, scheduled GitHub Actions automation, and three-stage verification separating queue state, API logs, and rendered output.
              </p>
              <p className="text-base text-[#334155] leading-relaxed">
                Alongside software engineering, authored and completed the December 2026 reader-test edition of <strong>The Foundations of Modern AI</strong> (157 numbered book pages / 170 PDF pages), synthesizing 27 foundational research works and six standard-library Python 3.12.8 verification labs.
              </p>

              <div className="pt-2 flex flex-wrap items-center gap-4">
                <a
                  href="/projects/postforge-ai"
                  onClick={(e) => handleLink(e, '/projects/postforge-ai')}
                  className="btn-primary text-xs sm:text-sm"
                >
                  Inspect PostForge AI Case Study
                </a>
                <a
                  href="/ai-library"
                  onClick={(e) => handleLink(e, '/ai-library')}
                  className="btn-secondary text-xs sm:text-sm"
                >
                  Explore the 157-Page Book →
                </a>
                <CheckingEndpointLink
                  href="https://github.com/SalamCircle/postforge-ai"
                  label="Public GitHub (SalamCircle/postforge-ai)"
                  external
                />
              </div>
            </div>

            <div className="lg:col-span-5">
              <div className="overflow-hidden rounded-2xl border border-[#E2E8F0] bg-[#050914] shadow-lg">
                <div className="aspect-[16/9] w-full overflow-hidden">
                  <img
                    src={brandVisualAssets.postforgeFlagshipStage}
                    alt="PostForge AI three-stage verification architecture stage"
                    referrerPolicy="no-referrer"
                    className="h-full w-full object-cover"
                  />
                </div>
                <div className="p-4 text-xs font-mono text-slate-300 flex items-center justify-between">
                  <span className="text-[#F5C156]">SalamCircle/postforge-ai</span>
                  <span className="text-[#38BDF8]">HTTP 200 Verified</span>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* CHAPTER 2: UCEN MANCHESTER CYBERSECURITY DEGREE */}
        <section
          aria-labelledby="exp-chapter-2-heading"
          className="rounded-3xl bg-[#050914] text-white border border-[#1E293B] p-6 sm:p-10 lg:p-12 shadow-2xl"
        >
          <div className="flex flex-wrap items-center justify-between gap-2 pb-6 border-b border-white/10 font-mono text-xs">
            <span className="font-bold text-[#F5C156] uppercase tracking-widest">
              CHAPTER 02 · SEPTEMBER 2026–EXPECTED 2028 · MANCHESTER, UK
            </span>
            <span className="text-[#38BDF8]">
              Awarded by Manchester Metropolitan University · Year 1 In Progress
            </span>
          </div>

          <div className="mt-8 grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
            <div className="lg:col-span-5 order-2 lg:order-1">
              <div className="overflow-hidden rounded-2xl border border-[#38BDF8]/40 bg-[#081022]">
                <div className="aspect-[16/9] w-full overflow-hidden">
                  <img
                    src={brandVisualAssets.cyberDefensiveArchitecture}
                    alt="UCEN Manchester defensive cybersecurity and Cisco Packet Tracer network topology"
                    referrerPolicy="no-referrer"
                    className="h-full w-full object-cover"
                  />
                </div>
                <div className="p-4 text-xs font-mono text-slate-300 flex items-center justify-between">
                  <span className="text-[#38BDF8]">Cisco Networking Academy</span>
                  <span className="text-[#F5C156]">SSHv2 &amp; Subnet Labs</span>
                </div>
              </div>
            </div>

            <div className="lg:col-span-7 space-y-5 order-1 lg:order-2">
              <h2
                id="exp-chapter-2-heading"
                className="font-serif text-3xl sm:text-4xl font-bold text-white leading-tight"
              >
                UCEN Manchester — FdSc Cyber Security
              </h2>
              <p className="font-serif italic text-lg text-[#F5C156]">
                Defensive Threat Detection · Awarded by Manchester Metropolitan University
              </p>
              <p className="text-base text-slate-300 leading-relaxed">
                Pursuing my undergraduate Foundation Degree in Cyber Security (Defensive Threat Detection) at UCEN Manchester. Coursework and Cisco Networking Academy laboratory modules focus on network infrastructure security, encrypted remote management, and systematic fault isolation.
              </p>
              <ul className="space-y-2 text-sm text-slate-300">
                <li className="flex items-start gap-2.5">
                  <span className="font-mono text-[#38BDF8] font-bold">01</span>
                  <span>
                    Configured routers, switches, VLANs, and RSA cryptographic keys in Cisco Packet Tracer to enforce SSHv2 and disable plaintext Telnet on VTY lines.
                  </span>
                </li>
                <li className="flex items-start gap-2.5">
                  <span className="font-mono text-[#38BDF8] font-bold">02</span>
                  <span>
                    Practised layered IP connectivity diagnostics (`show ip interface brief`, subnet mask alignment, and hop-by-hop gateway verification).
                  </span>
                </li>
              </ul>

              <div className="pt-2 flex flex-wrap items-center gap-3">
                <a
                  href="/cybersecurity-lab"
                  onClick={(e) => handleLink(e, '/cybersecurity-lab')}
                  className="btn-gold-launch text-xs sm:text-sm px-5 py-2.5 min-h-[44px]"
                >
                  Open Interactive Cybersecurity Lab →
                </a>
                <a
                  href="/projects/ucen-cyber-labs"
                  onClick={(e) => handleLink(e, '/projects/ucen-cyber-labs')}
                  className="inline-flex items-center justify-center min-h-[44px] px-4 py-2 rounded-full text-xs sm:text-sm font-semibold text-white border border-white/25 bg-white/5 hover:bg-white/15 transition-colors"
                >
                  Read Lab Case Study
                </a>
              </div>
            </div>
          </div>
        </section>

        {/* CHAPTER 3: THINK PACIFIC (BALI TURING SCHEME) & ACCENTURE EXPERIENCE */}
        <section
          aria-labelledby="exp-chapter-3-heading"
          className="rounded-3xl bg-white border border-[#E2E8F0] p-6 sm:p-10 lg:p-12 shadow-xs"
        >
          <div className="flex flex-wrap items-center justify-between gap-2 pb-6 border-b border-[#E2E8F0] font-mono text-xs">
            <span className="font-bold text-[#1D4ED8] uppercase tracking-widest">
              CHAPTER 03 · 2026 · BALI, INDONESIA &amp; UNITED KINGDOM
            </span>
            <span className="text-[#475569]">
              International Turing Scheme Fellowship &amp; Corporate Technology Exposure
            </span>
          </div>

          <div className="mt-8 grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch">
            <div className="lg:col-span-6 rounded-2xl bg-[#F8FAFC] border border-[#E2E8F0] p-6 sm:p-8 flex flex-col justify-between space-y-4">
              <div className="space-y-3">
                <div className="flex items-center justify-between font-mono text-xs">
                  <span className="font-semibold text-[#1D4ED8]">THINK PACIFIC · BALI, INDONESIA</span>
                  <span className="text-[#475569]">April–May 2026</span>
                </div>
                <h3
                  id="exp-chapter-3-heading"
                  className="font-serif text-2xl font-bold text-[#0F172A]"
                >
                  UK Turing Scheme Global Citizenship &amp; Sustainability Programme
                </h3>
                <p className="text-sm sm:text-base text-[#334155] leading-relaxed">
                  Selected as <strong>one of 50 students across The Manchester College campuses</strong> for the UK government Turing Scheme international placement in Bali, Indonesia.
                </p>
                <p className="text-sm text-[#475569] leading-relaxed">
                  Built cross-cultural communication, adaptability, and collaborative problem-solving while working alongside international peers and local programme coordinators in a new environment.
                </p>
              </div>
              <div className="pt-3 border-t border-[#E2E8F0] font-mono text-xs text-[#1D4ED8]">
                Verified Selection: 1 of 50 Students Across Campuses
              </div>
            </div>

            <div className="lg:col-span-6 rounded-2xl bg-[#F8FAFC] border border-[#E2E8F0] p-6 sm:p-8 flex flex-col justify-between space-y-4">
              <div className="space-y-3">
                <div className="flex items-center justify-between font-mono text-xs">
                  <span className="font-semibold text-[#1D4ED8]">ACCENTURE · UNITED KINGDOM</span>
                  <span className="text-[#475569]">2026</span>
                </div>
                <h3 className="font-serif text-2xl font-bold text-[#0F172A]">
                  Accenture Technology &amp; Business Work Experience
                </h3>
                <p className="text-sm sm:text-base text-[#334155] leading-relaxed">
                  Completed structured work experience with Accenture in 2026, gaining direct exposure to a professional technology consulting and enterprise delivery environment.
                </p>
                <p className="text-sm text-[#475569] leading-relaxed">
                  Observed professional technology delivery, structured team workflows, and workplace collaboration practices (documented concisely in accordance with verified CV records).
                </p>
              </div>
              <div className="pt-3 border-t border-[#E2E8F0] font-mono text-xs text-[#0F172A]">
                Verified CV Record · Completed 2026
              </div>
            </div>
          </div>
        </section>

        {/* CHAPTER 4: EY SMART FUTURES PAID INTERNSHIP */}
        <section
          aria-labelledby="exp-chapter-4-heading"
          className="rounded-3xl bg-white border border-[#E2E8F0] p-6 sm:p-10 lg:p-12 shadow-xs"
        >
          <div className="flex flex-wrap items-center justify-between gap-2 pb-6 border-b border-[#E2E8F0] font-mono text-xs">
            <span className="font-bold text-[#1D4ED8] uppercase tracking-widest">
              CHAPTER 04 · APRIL–MAY 2025 · ERNST &amp; YOUNG (EY), MANCHESTER
            </span>
            <span className="text-[#475569]">
              Paid Corporate Internship · 2 Live Prototypes Verified (HTTP 200)
            </span>
          </div>

          <div className="mt-8 grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
            <div className="lg:col-span-7 space-y-5">
              <h2
                id="exp-chapter-4-heading"
                className="font-serif text-3xl sm:text-4xl font-bold text-[#0F172A] leading-tight"
              >
                EY Smart Futures Paid Internship
              </h2>
              <p className="font-serif italic text-lg text-[#1E293B]">
                Rapid Commercial Prototyping Under One-Day &amp; Four-Hour Deadlines
              </p>
              <p className="text-base text-[#334155] leading-relaxed">
                Completed a paid internship with EY Smart Futures in Manchester, collaborating in teams on business concepts, budgets, and stakeholder presentations. Rather than relying solely on slide decks, I built and deployed live web prototypes so our teams could demonstrate working products during the pitches:
              </p>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-1">
                <div className="rounded-xl bg-[#F8FAFC] border border-[#E2E8F0] p-4 space-y-1.5">
                  <span className="font-mono text-xs font-semibold text-[#1D4ED8]">
                    ONE-DAY SPRINT · ECOGLOW
                  </span>
                  <p className="font-serif font-bold text-base text-[#0F172A]">
                    EcoGlow Sustainable Product Site
                  </p>
                  <p className="text-xs text-[#475569] leading-relaxed">
                    Built and deployed to production on Netlify within a single day aligned with the team’s budget and brand pitch.
                  </p>
                </div>
                <div className="rounded-xl bg-[#F8FAFC] border border-[#E2E8F0] p-4 space-y-1.5">
                  <span className="font-mono text-xs font-semibold text-[#1D4ED8]">
                    FOUR-HOUR SPRINT · MEALMIND AI
                  </span>
                  <p className="font-serif font-bold text-base text-[#0F172A]">
                    MealMind AI Planning Prototype
                  </p>
                  <p className="text-xs text-[#475569] leading-relaxed">
                    Collaborated with a newly formed team under a four-hour deadline to ship a live demo prior to presenting.
                  </p>
                </div>
              </div>

              <div className="pt-2 flex flex-wrap items-center gap-4">
                <a
                  href="/projects/ey-smart-futures"
                  onClick={(e) => handleLink(e, '/projects/ey-smart-futures')}
                  className="btn-primary text-xs sm:text-sm"
                >
                  Read EY Smart Futures Case Study
                </a>
                <CheckingEndpointLink
                  href="https://ecoglow1.netlify.app/"
                  label="EcoGlow Live Demo (1-Day)"
                  external
                />
                <CheckingEndpointLink
                  href="https://mealmind1.netlify.app/"
                  label="MealMind Live Demo (4-Hour)"
                  external
                />
              </div>
            </div>

            <div className="lg:col-span-5">
              <div className="overflow-hidden rounded-2xl border border-[#E2E8F0] bg-[#050914] shadow-lg">
                <div className="aspect-[16/9] w-full overflow-hidden">
                  <img
                    src={brandVisualAssets.cloudFullstack}
                    alt="EY Smart Futures rapid commercial web prototyping architecture"
                    referrerPolicy="no-referrer"
                    className="h-full w-full object-cover"
                  />
                </div>
                <div className="p-4 text-xs font-mono text-slate-300 flex items-center justify-between">
                  <span className="text-[#F5C156]">EY Smart Futures · Manchester</span>
                  <span className="text-[#38BDF8]">April–May 2025</span>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* CHAPTER 5: THE MANCHESTER COLLEGE TRIPLE DISTINCTION (DDD) */}
        <section
          aria-labelledby="exp-chapter-5-heading"
          className="rounded-3xl bg-[#050914] text-white border border-[#1E293B] p-6 sm:p-10 lg:p-12 shadow-2xl"
        >
          <div className="flex flex-wrap items-center justify-between gap-2 pb-6 border-b border-white/10 font-mono text-xs">
            <span className="font-bold text-[#F5C156] uppercase tracking-widest">
              CHAPTER 05 · SEPTEMBER 2024–2026 · THE MANCHESTER COLLEGE
            </span>
            <span className="text-[#38BDF8]">
              Highest Possible Diploma Grade · Triple Distinction (DDD)
            </span>
          </div>

          <div className="mt-8 grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
            <div className="lg:col-span-8 space-y-4">
              <h2
                id="exp-chapter-5-heading"
                className="font-serif text-3xl sm:text-4xl font-bold text-white leading-tight"
              >
                The Manchester College — Triple Distinction (<span className="text-[#F5C156]">DDD</span>)
              </h2>
              <p className="font-serif italic text-lg text-slate-200">
                BTEC Level 3 National Extended Diploma in Computing (Digital Development)
              </p>
              <p className="text-base text-slate-300 leading-relaxed">
                After relocating from India to Manchester in 2023 and adapting to the UK education system, I began my full-time computing diploma at The Manchester College in September 2024 and graduated with <strong>Triple Distinction (DDD)</strong> across software development, networking fundamentals, and digital systems.
              </p>
            </div>

            <div className="lg:col-span-4 rounded-2xl bg-[#091224] border border-[#E5A93C]/40 p-6 text-center space-y-2">
              <span className="font-mono text-xs uppercase tracking-widest text-[#38BDF8]">
                Verified Final Grade
              </span>
              <div className="font-serif text-4xl sm:text-5xl font-bold text-[#F5C156]">
                DDD
              </div>
              <p className="font-mono text-xs text-slate-300">
                Triple Distinction · Computing (Digital Development)
              </p>
            </div>
          </div>
        </section>
      </div>
    </div>
  );
};

/**
 * 07 · CERTIFICATIONS, ACHIEVEMENTS & LIVE CREDENTIAL STUDIO (/certifications, /achievements)
 */
export const CertificationsAchievementsView: React.FC<NavProps> = ({ onNavigate }) => {
  const {
    qualifications,
    addQualification,
    hasCustomEdits,
    resetToBaseline
  } = usePortfolioStudioStore();

  const [showAddForm, setShowAddForm] = useState(false);
  const [newTitle, setNewTitle] = useState('');
  const [newInstitution, setNewInstitution] = useState('');
  const [newPeriod, setNewPeriod] = useState('2027');
  const [newKind, setNewKind] = useState<
    | 'Higher Education (In Progress)'
    | 'Further Education Diploma'
    | 'International Programme Certificate'
    | 'Academic Lab & Training'
  >('Academic Lab & Training');
  const [newOutcome, setNewOutcome] = useState('');
  const [newDetailLine, setNewDetailLine] = useState('');
  const [newEvidenceUrl, setNewEvidenceUrl] = useState('');

  const [csvInput, setCsvInput] = useState<string>('');
  const parsedRecords = csvInput.trim() ? parseLinkedInCertificationsCsv(csvInput) : [];

  const handleAddQualification = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newTitle.trim() || !newInstitution.trim()) return;
    addQualification({
      id: `qual-${Date.now()}`,
      title: newTitle.trim(),
      institution: newInstitution.trim(),
      period: newPeriod.trim() || '2026–2027',
      kind: newKind,
      outcomeOrStatus: newOutcome.trim() || 'Verified Credential',
      verificationStatus: 'Issuer verified',
      details: newDetailLine.trim()
        ? [newDetailLine.trim()]
        : ['Added via Live Portfolio Credential Studio.'],
      evidenceLink: newEvidenceUrl.trim()
        ? {
            label: 'Verify credential evidence',
            url: newEvidenceUrl.trim(),
            external: newEvidenceUrl.trim().startsWith('http'),
            verifiedDate: 'Dec 2026',
            verificationNote: 'Verified via Live Credential Studio'
          }
        : undefined,
      relevantRoutes: ['cybersecurity', 'it-support', 'ai'],
      public: true
    });
    setNewTitle('');
    setNewInstitution('');
    setNewOutcome('');
    setNewDetailLine('');
    setNewEvidenceUrl('');
    setShowAddForm(false);
  };

  return (
    <div className="bg-[#FAF8F5] text-[#0F172A]">
      <section className="bg-[#050914] text-white border-b border-white/10">
        <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8 lg:py-16">
          <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6">
            <div>
              <p className="font-mono text-xs font-semibold uppercase tracking-widest text-[#F5C156]">
                Certifications, Qualifications &amp; Achievements
              </p>
              <h1 className="mt-2 font-serif text-3xl sm:text-5xl font-bold text-white">
                Verified Qualifications &amp; Credential <span className="text-[#38BDF8]">Studio</span>
              </h1>
              <p className="mt-3 max-w-3xl text-base sm:text-lg text-slate-300 leading-relaxed">
                Academic qualifications, international programme selections, and verified engineering milestones—with an interactive Credential Studio so new certifications can be added directly in the browser.
              </p>
            </div>
            <div className="flex flex-wrap items-center gap-3 shrink-0">
              <button
                type="button"
                onClick={() => setShowAddForm((prev) => !prev)}
                className="btn-gold-launch text-xs px-4 py-2.5 min-h-[44px]"
              >
                {showAddForm ? 'Close Credential Studio' : '+ Add Qualification / Certificate'}
              </button>
              {hasCustomEdits && (
                <button
                  type="button"
                  onClick={resetToBaseline}
                  className="px-3.5 py-2.5 rounded-full border border-white/25 text-xs font-semibold text-white hover:bg-white/10 cursor-pointer"
                >
                  Reset Studio to Baseline
                </button>
              )}
            </div>
          </div>
        </div>
      </section>

      <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8 space-y-12">
        {showAddForm && (
          <section className="rounded-2xl bg-white border border-[#1D4ED8] p-6 sm:p-8 shadow-sm">
            <h2 className="font-serif text-2xl font-semibold text-[#0F172A]">
              Add Verified Qualification or Certificate (Persisted in Browser Studio)
            </h2>
            <p className="mt-1 text-xs text-[#475569]">
              Add new modules, Cisco badges, or industry certifications as you complete them between 2026 and 2036.
            </p>
            <form onSubmit={handleAddQualification} className="mt-5 grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label className="block font-mono text-xs font-semibold text-[#1D4ED8] mb-1">
                  Qualification / Certificate Title *
                </label>
                <input
                  type="text"
                  required
                  value={newTitle}
                  onChange={(e) => setNewTitle(e.target.value)}
                  placeholder="e.g. CompTIA Security+ (SY0-701)"
                  className="w-full bg-[#F8FAFC] border border-[#CBD5E1] px-3 py-2 text-sm text-[#0F172A] rounded-lg"
                />
              </div>
              <div>
                <label className="block font-mono text-xs font-semibold text-[#1D4ED8] mb-1">
                  Issuing Institution / Authority *
                </label>
                <input
                  type="text"
                  required
                  value={newInstitution}
                  onChange={(e) => setNewInstitution(e.target.value)}
                  placeholder="e.g. CompTIA / Cisco Networking Academy"
                  className="w-full bg-[#F8FAFC] border border-[#CBD5E1] px-3 py-2 text-sm text-[#0F172A] rounded-lg"
                />
              </div>
              <div>
                <label className="block font-mono text-xs font-semibold text-[#1D4ED8] mb-1">
                  Period / Date
                </label>
                <input
                  type="text"
                  value={newPeriod}
                  onChange={(e) => setNewPeriod(e.target.value)}
                  placeholder="e.g. Mar 2027"
                  className="w-full bg-[#F8FAFC] border border-[#CBD5E1] px-3 py-2 text-sm text-[#0F172A] rounded-lg"
                />
              </div>
              <div>
                <label className="block font-mono text-xs font-semibold text-[#1D4ED8] mb-1">
                  Category
                </label>
                <select
                  value={newKind}
                  onChange={(e) =>
                    setNewKind(
                      e.target.value as
                        | 'Higher Education (In Progress)'
                        | 'Further Education Diploma'
                        | 'International Programme Certificate'
                        | 'Academic Lab & Training'
                    )
                  }
                  className="w-full bg-[#F8FAFC] border border-[#CBD5E1] px-3 py-2 text-sm text-[#0F172A] rounded-lg"
                >
                  <option value="Academic Lab & Training">Academic Lab &amp; Training</option>
                  <option value="Higher Education (In Progress)">Higher Education (In Progress)</option>
                  <option value="Further Education Diploma">Further Education Diploma</option>
                  <option value="International Programme Certificate">International Programme Certificate</option>
                </select>
              </div>
              <div>
                <label className="block font-mono text-xs font-semibold text-[#1D4ED8] mb-1">
                  Outcome / Grade / Status
                </label>
                <input
                  type="text"
                  value={newOutcome}
                  onChange={(e) => setNewOutcome(e.target.value)}
                  placeholder="e.g. Passed · Credential Verified"
                  className="w-full bg-[#F8FAFC] border border-[#CBD5E1] px-3 py-2 text-sm text-[#0F172A] rounded-lg"
                />
              </div>
              <div>
                <label className="block font-mono text-xs font-semibold text-[#1D4ED8] mb-1">
                  Verification URL (Optional)
                </label>
                <input
                  type="text"
                  value={newEvidenceUrl}
                  onChange={(e) => setNewEvidenceUrl(e.target.value)}
                  placeholder="e.g. /cybersecurity-lab or https://..."
                  className="w-full bg-[#F8FAFC] border border-[#CBD5E1] px-3 py-2 text-sm text-[#0F172A] rounded-lg"
                />
              </div>
              <div className="sm:col-span-2">
                <label className="block font-mono text-xs font-semibold text-[#1D4ED8] mb-1">
                  Key Practical Scope / Evidence Summary
                </label>
                <input
                  type="text"
                  value={newDetailLine}
                  onChange={(e) => setNewDetailLine(e.target.value)}
                  placeholder="e.g. Verified network hardening, SIEM log triage, and incident response protocols."
                  className="w-full bg-[#F8FAFC] border border-[#CBD5E1] px-3 py-2 text-sm text-[#0F172A] rounded-lg"
                />
              </div>
              <div className="sm:col-span-2 flex items-center gap-3 pt-2">
                <button type="submit" className="btn-primary text-xs px-5 py-2.5">
                  Save Credential to Portfolio
                </button>
                <button
                  type="button"
                  onClick={() => setShowAddForm(false)}
                  className="btn-secondary text-xs px-4 py-2.5"
                >
                  Cancel
                </button>
              </div>
            </form>
          </section>
        )}

        <section aria-labelledby="verified-quals-heading">
          <h2
            id="verified-quals-heading"
            className="font-serif text-2xl sm:text-3xl font-semibold text-[#0F172A]"
          >
            Formal Qualifications &amp; International Programmes ({qualifications.filter((q) => q.public).length})
          </h2>
          <div className="mt-6 grid grid-cols-1 md:grid-cols-2 gap-6">
            {qualifications
              .filter((q) => q.public)
              .map((qual) => (
                <article
                  key={qual.id}
                  className="rounded-2xl bg-white border border-[#E2E8F0] p-6 flex flex-col justify-between shadow-2xs"
                >
                  <div>
                    <div className="flex items-center justify-between gap-2 font-mono text-xs">
                      <span className="text-[#1D4ED8] font-semibold uppercase">{qual.kind}</span>
                      <span className="text-[#475569]">{qual.verificationStatus}</span>
                    </div>
                    <h3 className="mt-3 font-serif text-xl font-semibold text-[#0F172A]">
                      {qual.title}
                    </h3>
                    <p className="mt-1 text-sm font-medium text-[#1D4ED8]">
                      {qual.institution}
                      {qual.awardingBody ? ` (Awarded by ${qual.awardingBody})` : ''} · {qual.period}
                    </p>
                    <p className="mt-2 font-mono text-xs text-[#475569]">
                      Outcome / Status: {qual.outcomeOrStatus}
                    </p>
                    <ul className="mt-3 list-disc pl-5 space-y-1 text-sm text-[#475569]">
                      {qual.details.map((d, idx) => (
                        <li key={idx}>{d}</li>
                      ))}
                    </ul>
                  </div>

                  {qual.evidenceLink && (
                    <div className="mt-5 pt-3 border-t border-[#E2E8F0]">
                      <CheckingEndpointLink
                        href={qual.evidenceLink.url}
                        label={qual.evidenceLink.label}
                        external={qual.evidenceLink.external}
                        onNavigate={onNavigate}
                      />
                    </div>
                  )}
                </article>
              ))}
          </div>
        </section>

        <section aria-labelledby="milestones-heading">
          <h2
            id="milestones-heading"
            className="font-serif text-2xl sm:text-3xl font-semibold text-[#0F172A]"
          >
            Verified Publications &amp; Technical Achievements
          </h2>
          <div className="mt-6 grid grid-cols-1 md:grid-cols-2 gap-6">
            {applicationMilestones
              .filter((m) => m.public)
              .map((ms) => (
                <article
                  key={ms.id}
                  className="rounded-2xl bg-white border border-[#E2E8F0] p-6 shadow-2xs"
                >
                  <div className="flex items-center justify-between font-mono text-xs text-[#475569]">
                    <span>{ms.organisation}</span>
                    <span>{ms.date}</span>
                  </div>
                  <h3 className="mt-2 font-serif text-xl font-semibold text-[#0F172A]">
                    {ms.title}
                  </h3>
                  <p className="mt-1 font-mono text-xs font-semibold text-[#1D4ED8]">
                    Verified Stage: {ms.exactStage}
                  </p>
                  <p className="mt-2 text-sm text-[#475569] leading-relaxed">
                    {ms.summary}
                  </p>
                  {ms.evidenceLink && (
                    <div className="mt-4 pt-3 border-t border-[#E2E8F0]">
                      <CheckingEndpointLink
                        href={ms.evidenceLink.url}
                        label={ms.evidenceLink.label}
                        external={ms.evidenceLink.external}
                        onNavigate={onNavigate}
                      />
                    </div>
                  )}
                </article>
              ))}
          </div>
        </section>

        <section
          aria-labelledby="linkedin-studio-heading"
          className="rounded-2xl bg-white text-[#0F172A] border border-[#E2E8F0] p-6 sm:p-8 shadow-2xs"
        >
          <div className="max-w-3xl">
            <span className="font-mono text-xs font-semibold uppercase tracking-widest text-[#1D4ED8]">
              Optional LinkedIn Data Archive Importer
            </span>
            <h2
              id="linkedin-studio-heading"
              className="mt-1 font-serif text-2xl font-semibold text-[#0F172A]"
            >
              Import Official LinkedIn `Certifications.csv` Export
            </h2>
            <p className="mt-2 text-sm text-[#475569] leading-relaxed">
              Paste rows from an official LinkedIn Archive export (`Certifications.csv`) below to parse and add verified credentials directly to your portfolio studio.
            </p>
          </div>

          <div className="mt-6 grid grid-cols-1 lg:grid-cols-12 gap-6">
            <div className="lg:col-span-6">
              <label
                htmlFor="linkedin-csv-input"
                className="block font-mono text-xs font-semibold uppercase tracking-wider text-[#475569] mb-2"
              >
                Paste LinkedIn Certifications.csv Content:
              </label>
              <textarea
                id="linkedin-csv-input"
                rows={4}
                value={csvInput}
                onChange={(e) => setCsvInput(e.target.value)}
                placeholder="Name,Authority,Started On,Finished On,License Number,Url"
                className="w-full rounded-lg bg-[#F8FAFC] border border-[#CBD5E1] p-3 font-mono text-xs text-[#0F172A] focus:border-[#1D4ED8] focus:outline-none"
              />
            </div>

            <div className="lg:col-span-6">
              <p className="font-mono text-xs font-semibold uppercase tracking-wider text-[#1D4ED8] mb-2">
                Parsed Records ({parsedRecords.length})
              </p>
              {parsedRecords.length === 0 ? (
                <div className="rounded-lg border border-[#E2E8F0] bg-[#F8FAFC] p-4 text-xs text-[#475569]">
                  No CSV rows pasted yet. Paste your `Certifications.csv` lines on the left or use the <strong>+ Add Qualification / Certificate</strong> button at the top of this page.
                </div>
              ) : (
                <div className="space-y-2.5">
                  {parsedRecords.map((rec, idx) => (
                    <div
                      key={idx}
                      className="rounded-lg border border-[#E2E8F0] bg-[#F8FAFC] p-3 text-xs flex items-center justify-between gap-3"
                    >
                      <div>
                        <p className="font-mono text-[#475569]">
                          {rec.authority} · {rec.startedOn}
                        </p>
                        <p className="mt-0.5 font-semibold text-[#0F172A]">{rec.name}</p>
                      </div>
                      <button
                        type="button"
                        onClick={() =>
                          addQualification({
                            id: `csv-qual-${Date.now()}-${idx}`,
                            title: rec.name,
                            institution: rec.authority,
                            period: rec.startedOn || '2026',
                            kind: 'Academic Lab & Training',
                            outcomeOrStatus: rec.verificationBadge,
                            verificationStatus: 'Listed on LinkedIn',
                            details: [
                              `Imported from official LinkedIn Certifications.csv export.`
                            ],
                            evidenceLink: rec.url
                              ? {
                                  label: 'Open credential verification link',
                                  url: rec.url,
                                  external: rec.url.startsWith('http'),
                                  verifiedDate: 'Dec 2026',
                                  verificationNote: 'Imported from official LinkedIn CSV'
                                }
                              : undefined,
                            relevantRoutes: ['cybersecurity', 'it-support', 'ai'],
                            public: true
                          })
                        }
                        className="btn-primary text-xs px-3 py-1.5 shrink-0"
                      >
                        + Add to Portfolio
                      </button>
                    </div>
                  ))}
                </div>
              )}
            </div>
          </div>
        </section>
      </div>
    </div>
  );
};

/**
 * 5. WRITING / IDEAS DESTINATION (/writing, /insights, /writing/:slug, /insights/:slug)
 * Independent Editorial Publication Aesthetic (§C.5 & §D)
 */
export const InsightsView: React.FC<{
  articleSlug?: string;
  onNavigate: (path: string) => void;
}> = ({ articleSlug, onNavigate }) => {
  const { insights, addInsight } = usePortfolioStudioStore();
  const [selectedCategory, setSelectedCategory] = useState<string>('All');
  const [showPublishModal, setShowPublishModal] = useState(false);

  const [title, setTitle] = useState('');
  const [category, setCategory] = useState<
    | 'AI Verification'
    | 'Cybersecurity & Systems'
    | 'Software Engineering'
    | 'Learning & Authorship'
  >('AI Verification');
  const [summary, setSummary] = useState('');
  const [keyTakeaway, setKeyTakeaway] = useState('');
  const [sectionHeading, setSectionHeading] = useState('');
  const [sectionBody, setSectionBody] = useState('');

  const activeArticle = articleSlug
    ? insights.find((a) => a.slug === articleSlug)
    : undefined;

  const handleLink = (e: React.MouseEvent<HTMLAnchorElement>, path: string) => {
    e.preventDefault();
    onNavigate(path);
  };

  const handlePublishArticle = (e: React.FormEvent) => {
    e.preventDefault();
    if (!title.trim() || !summary.trim() || !sectionBody.trim()) return;
    const slug = title
      .toLowerCase()
      .replace(/[^a-z0-9]+/g, '-')
      .replace(/(^-|-$)/g, '');
    addInsight({
      slug,
      title: title.trim(),
      kicker: `${category} · Technical Note`,
      publishedDate: 'Dec 2026',
      readingTime: '4 min read',
      category,
      summary: summary.trim(),
      keyTakeaway: keyTakeaway.trim() || summary.trim(),
      relatedEvidenceLabel: 'Inspect PostForge AI & Engineering Evidence',
      relatedEvidenceUrl: '/work',
      sections: [
        {
          heading: sectionHeading.trim() || 'Engineering Observation & Verification',
          paragraphs: sectionBody
            .split('\n')
            .map((p) => p.trim())
            .filter(Boolean)
        }
      ]
    });
    setTitle('');
    setSummary('');
    setKeyTakeaway('');
    setSectionHeading('');
    setSectionBody('');
    setShowPublishModal(false);
    onNavigate(`/writing/${slug}`);
  };

  // LONG-FORM EDITORIAL ARTICLE READER (/writing/:slug)
  if (activeArticle) {
    const activeVisual = insightVisualMap[activeArticle.slug] || {
      image: brandVisualAssets.writingVerificationLines,
      caption: 'Fig. E — Editorial Technical Verification Plate',
      issueNumber: `Technical Essay · ${activeArticle.category}`
    };

    const otherArticles = insights.filter((a) => a.slug !== activeArticle.slug);

    return (
      <div className="bg-[#FAF8F5] text-[#0F172A]">
        {/* Magazine Issue Article Header */}
        <section className="bg-[#050914] text-white border-b border-white/10">
          <div className="mx-auto max-w-5xl px-4 py-12 sm:px-6 lg:px-8 lg:py-16">
            <div className="flex flex-wrap items-center justify-between gap-2 text-xs font-mono pb-6 border-b border-white/10">
              <a
                href="/writing"
                onClick={(e) => handleLink(e, '/writing')}
                className="font-semibold text-[#38BDF8] hover:underline"
              >
                ← Back to Independent Editorial Journal
              </a>
              <div className="flex items-center gap-2 text-slate-300">
                <span className="text-[#F5C156]">{activeVisual.issueNumber}</span>
                <span aria-hidden="true">·</span>
                <span>{activeArticle.publishedDate}</span>
                <span aria-hidden="true">·</span>
                <span>{activeArticle.readingTime}</span>
              </div>
            </div>

            <div className="mt-8 space-y-5">
              <p className="font-mono text-xs font-semibold uppercase tracking-widest text-[#F5C156]">
                {activeArticle.kicker}
              </p>
              <h1 className="font-serif text-3xl sm:text-5xl font-bold text-white leading-[1.08] tracking-tight">
                {activeArticle.title}
              </h1>
              <p className="text-base sm:text-xl text-slate-200 font-serif leading-relaxed max-w-3xl">
                {activeArticle.summary}
              </p>
            </div>

            {/* Bespoke Article Cover Artwork Plate */}
            <figure className="mt-8 overflow-hidden rounded-2xl border border-white/15 bg-[#091224] shadow-2xl">
              <div className="aspect-[16/9] w-full overflow-hidden">
                <img
                  src={activeVisual.image}
                  alt={activeArticle.title}
                  referrerPolicy="no-referrer"
                  className="h-full w-full object-cover object-center"
                />
              </div>
              <figcaption className="px-5 py-3 border-t border-white/10 flex flex-col sm:flex-row sm:items-baseline sm:justify-between gap-1.5 sm:gap-4 text-xs text-slate-300">
                <span className="font-serif italic leading-relaxed break-words">{activeVisual.caption}</span>
                <span className="font-mono text-[11px] text-[#38BDF8] sm:text-right">
                  By Raihan Patel
                </span>
              </figcaption>
            </figure>
          </div>
        </section>

        {/* Long-Form Editorial Reading Column */}
        <div className="mx-auto max-w-4xl px-4 py-14 sm:px-6 lg:px-8">
          <article className="rounded-3xl bg-white border border-[#E2E8F0] p-6 sm:p-12 shadow-xs space-y-10">
            {/* Key Takeaway Pull-Quote */}
            <div className="rounded-2xl border-l-4 border-l-[#1D4ED8] border border-[#E2E8F0] bg-[#F8FAFC] p-6">
              <p className="font-mono text-xs font-semibold uppercase tracking-widest text-[#1D4ED8]">
                Core Engineering Takeaway
              </p>
              <p className="mt-2 text-lg sm:text-xl font-serif italic text-[#0F172A] leading-relaxed">
                “{activeArticle.keyTakeaway}”
              </p>
            </div>

            <div className="space-y-8 book-measure">
              {activeArticle.sections.map((sec, idx) => (
                <section key={idx} className="space-y-4">
                  <h2 className="font-serif text-2xl sm:text-3xl font-bold text-[#0F172A]">
                    {sec.heading}
                  </h2>
                  <div className="space-y-4 text-base sm:text-lg font-serif text-[#1E293B] leading-relaxed">
                    {sec.paragraphs.map((p, pIdx) => (
                      <p key={pIdx}>{p}</p>
                    ))}
                  </div>
                </section>
              ))}
            </div>

            <div className="pt-8 border-t border-[#E2E8F0] flex flex-wrap items-center justify-between gap-4">
              <CheckingEndpointLink
                href={activeArticle.relatedEvidenceUrl}
                label={activeArticle.relatedEvidenceLabel}
                onNavigate={onNavigate}
              />
              <a
                href="/writing"
                onClick={(e) => handleLink(e, '/writing')}
                className="btn-secondary text-xs"
              >
                ← Return to All Essays
              </a>
            </div>
          </article>

          {/* Further Reading in the Journal */}
          {otherArticles.length > 0 && (
            <section className="mt-14 space-y-6">
              <h2 className="font-mono text-xs font-semibold uppercase tracking-widest text-[#1D4ED8]">
                Continue Reading in The Checking Margin
              </h2>
              <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                {otherArticles.slice(0, 3).map((nextArt) => (
                  <article
                    key={nextArt.slug}
                    className="rounded-2xl bg-white border border-[#E2E8F0] p-5 flex flex-col justify-between"
                  >
                    <div className="space-y-2">
                      <span className="font-mono text-[11px] text-[#1D4ED8] font-semibold">
                        {nextArt.category} · {nextArt.readingTime}
                      </span>
                      <h3 className="font-serif text-lg font-bold text-[#0F172A] leading-snug">
                        <a
                          href={`/writing/${nextArt.slug}`}
                          onClick={(e) => handleLink(e, `/writing/${nextArt.slug}`)}
                          className="hover:text-[#1D4ED8] transition-colors"
                        >
                          {nextArt.title}
                        </a>
                      </h3>
                    </div>
                    <div className="mt-4 pt-3 border-t border-[#E2E8F0]">
                      <a
                        href={`/writing/${nextArt.slug}`}
                        onClick={(e) => handleLink(e, `/writing/${nextArt.slug}`)}
                        className="font-mono text-xs font-semibold text-[#1D4ED8] hover:underline"
                      >
                        Read Essay →
                      </a>
                    </div>
                  </article>
                ))}
              </div>
            </section>
          )}
        </div>
      </div>
    );
  }

  const essayCategories = [
    'All',
    'AI Verification',
    'Cybersecurity & Systems',
    'Software Engineering',
    'Learning & Authorship'
  ];

  const filteredInsights =
    selectedCategory === 'All'
      ? insights
      : insights.filter((a) => a.category === selectedCategory);

  const leadArticle = filteredInsights[0] || insights[0];
  const leadVisual =
    (leadArticle && insightVisualMap[leadArticle.slug]) || {
      image: brandVisualAssets.postforgeFlagshipStage,
      caption: 'Fig. E1 — Automated Workflow Verification',
      issueNumber: 'Lead Essay · Software Engineering'
    };

  return (
    <div className="bg-[#FAF8F5] text-[#0F172A]">
      {/* =====================================================================
          ACT I: INDEPENDENT EDITORIAL PUBLICATION MASTHEAD
         ===================================================================== */}
      <section className="relative overflow-hidden bg-[#050914] text-white border-b border-white/10">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 overflow-hidden"
        >
          <div className="absolute -top-24 left-1/3 w-[840px] h-[400px] rounded-full bg-[radial-gradient(ellipse_at_center,rgba(56,189,248,0.14)_0%,rgba(229,169,60,0.08)_45%,transparent_75%)]" />
        </div>

        <div className="relative z-10 mx-auto max-w-7xl px-4 py-14 sm:px-6 lg:px-8 lg:py-18">
          <div className="mb-8 pb-4 border-b border-white/10 flex flex-wrap items-center justify-between gap-3 text-xs font-mono text-slate-300">
            <div className="flex flex-wrap items-center gap-2.5">
              <span className="text-[#F5C156] font-semibold uppercase tracking-widest">
                THE CHECKING MARGIN · INDEPENDENT TECHNICAL JOURNAL
              </span>
              <span aria-hidden="true" className="text-white/25">·</span>
              <span>Edited &amp; Written by Raihan Patel</span>
            </div>
            <span className="text-[#38BDF8]">
              December 2026 Issue · {insights.length} Essays &amp; 157-Page Monograph
            </span>
          </div>

          <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-8">
            <div className="space-y-4 max-w-3xl">
              <h1 className="font-serif text-4xl sm:text-5xl lg:text-[3.5rem] font-bold text-white tracking-tight leading-[1.06]">
                Writing on Verification, Security &amp; Practical <span className="text-[#38BDF8]">AI</span>
              </h1>
              <p className="text-base sm:text-lg text-slate-300 leading-relaxed">
                Long-form essays and engineering field notes examining why 200 OK logs are not published posts, how to verify AI summaries line by line (L1–L7), and how layered fault isolation connects Cisco routers to Docker containers.
              </p>
            </div>
            <button
              type="button"
              onClick={() => setShowPublishModal((prev) => !prev)}
              className="btn-gold-launch text-xs sm:text-sm px-5 py-2.5 min-h-[46px] self-start lg:self-auto shrink-0"
            >
              {showPublishModal ? 'Close Article Studio' : '+ Publish Technical Essay'}
            </button>
          </div>

          {/* Interactive Category Navigation Bar */}
          <div className="mt-10 pt-6 border-t border-white/10 flex flex-wrap items-center justify-between gap-4">
            <div className="flex flex-wrap items-center gap-2">
              {essayCategories.map((cat) => (
                <button
                  key={cat}
                  type="button"
                  onClick={() => setSelectedCategory(cat)}
                  className={`px-3.5 py-1.5 rounded-lg font-mono text-xs transition-colors cursor-pointer whitespace-nowrap ${
                    selectedCategory === cat
                      ? 'bg-[#E5A93C] text-[#050914] font-semibold'
                      : 'bg-white/5 text-slate-300 border border-white/15 hover:border-white/40 hover:text-white'
                  }`}
                >
                  {cat}
                </button>
              ))}
            </div>
            <span className="font-mono text-xs text-slate-400">
              Showing {filteredInsights.length} of {insights.length} published essays
            </span>
          </div>
        </div>
      </section>

      <div className="mx-auto max-w-7xl px-4 py-14 sm:px-6 lg:px-8 space-y-16">
        {showPublishModal && (
          <section className="rounded-2xl bg-white border border-[#1D4ED8] p-6 sm:p-8 shadow-sm">
            <h2 className="font-serif text-2xl font-bold text-[#0F172A]">
              Publish New Technical Essay (Live Browser Studio)
            </h2>
            <form onSubmit={handlePublishArticle} className="mt-4 space-y-4">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block font-mono text-xs font-semibold text-[#1D4ED8] mb-1">
                    Article Title *
                  </label>
                  <input
                    type="text"
                    required
                    value={title}
                    onChange={(e) => setTitle(e.target.value)}
                    placeholder="e.g. Isolating SSH VTY Access with Extended ACLs"
                    className="w-full rounded-lg bg-[#F8FAFC] border border-[#CBD5E1] px-3 py-2 text-sm text-[#0F172A]"
                  />
                </div>
                <div>
                  <label className="block font-mono text-xs font-semibold text-[#1D4ED8] mb-1">
                    Category
                  </label>
                  <select
                    value={category}
                    onChange={(e) =>
                      setCategory(
                        e.target.value as
                          | 'AI Verification'
                          | 'Cybersecurity & Systems'
                          | 'Software Engineering'
                          | 'Learning & Authorship'
                      )
                    }
                    className="w-full rounded-lg bg-[#F8FAFC] border border-[#CBD5E1] px-3 py-2 text-sm text-[#0F172A]"
                  >
                    <option value="AI Verification">AI Verification</option>
                    <option value="Cybersecurity & Systems">Cybersecurity &amp; Systems</option>
                    <option value="Software Engineering">Software Engineering</option>
                    <option value="Learning & Authorship">Learning &amp; Authorship</option>
                  </select>
                </div>
              </div>
              <div>
                <label className="block font-mono text-xs font-semibold text-[#1D4ED8] mb-1">
                  Executive Summary *
                </label>
                <input
                  type="text"
                  required
                  value={summary}
                  onChange={(e) => setSummary(e.target.value)}
                  placeholder="One-sentence summary of the problem and verification method..."
                  className="w-full rounded-lg bg-[#F8FAFC] border border-[#CBD5E1] px-3 py-2 text-sm text-[#0F172A]"
                />
              </div>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block font-mono text-xs font-semibold text-[#1D4ED8] mb-1">
                    Key Engineering Takeaway
                  </label>
                  <input
                    type="text"
                    value={keyTakeaway}
                    onChange={(e) => setKeyTakeaway(e.target.value)}
                    placeholder="Core rule or lesson..."
                    className="w-full rounded-lg bg-[#F8FAFC] border border-[#CBD5E1] px-3 py-2 text-sm text-[#0F172A]"
                  />
                </div>
                <div>
                  <label className="block font-mono text-xs font-semibold text-[#1D4ED8] mb-1">
                    Section Heading
                  </label>
                  <input
                    type="text"
                    value={sectionHeading}
                    onChange={(e) => setSectionHeading(e.target.value)}
                    placeholder="e.g. Diagnostic Procedure"
                    className="w-full rounded-lg bg-[#F8FAFC] border border-[#CBD5E1] px-3 py-2 text-sm text-[#0F172A]"
                  />
                </div>
              </div>
              <div>
                <label className="block font-mono text-xs font-semibold text-[#1D4ED8] mb-1">
                  Article Body Paragraphs (Separate paragraphs with new lines) *
                </label>
                <textarea
                  rows={5}
                  required
                  value={sectionBody}
                  onChange={(e) => setSectionBody(e.target.value)}
                  placeholder="Write your technical findings..."
                  className="w-full rounded-lg bg-[#F8FAFC] border border-[#CBD5E1] p-3 text-sm text-[#0F172A]"
                />
              </div>
              <div className="flex items-center gap-3">
                <button type="submit" className="btn-primary text-xs px-5 py-2.5">
                  Publish Article Now
                </button>
                <button
                  type="button"
                  onClick={() => setShowPublishModal(false)}
                  className="btn-secondary text-xs px-4 py-2.5"
                >
                  Cancel
                </button>
              </div>
            </form>
          </section>
        )}

        {/* =====================================================================
            ACT II: FEATURED LEAD ESSAY SPREAD
           ===================================================================== */}
        {leadArticle && (
          <section
            aria-labelledby="lead-essay-heading"
            className="rounded-3xl bg-white border border-[#E2E8F0] overflow-hidden shadow-xs"
          >
            <div className="grid grid-cols-1 lg:grid-cols-12 items-stretch">
              <div className="lg:col-span-6 bg-[#050914] flex flex-col justify-between">
                <div className="aspect-[16/9] w-full overflow-hidden">
                  <img
                    src={leadVisual.image}
                    alt={leadArticle.title}
                    referrerPolicy="no-referrer"
                    className="h-full w-full object-cover object-center"
                  />
                </div>
                <div className="px-6 py-4 bg-[#081022] border-t border-white/10 flex flex-col sm:flex-row sm:items-baseline sm:justify-between gap-1.5 sm:gap-4 text-xs text-slate-300">
                  <span className="font-serif italic leading-relaxed break-words">{leadVisual.caption}</span>
                  <span className="font-mono text-[11px] text-[#F5C156] sm:text-right">
                    {leadVisual.issueNumber}
                  </span>
                </div>
              </div>

              <div className="lg:col-span-6 p-6 sm:p-10 flex flex-col justify-between space-y-6">
                <div className="space-y-4">
                  <div className="flex flex-wrap items-center gap-2 text-xs font-mono text-[#1D4ED8]">
                    <span className="font-semibold uppercase tracking-wider">
                      FEATURED ESSAY · {leadArticle.category}
                    </span>
                    <span aria-hidden="true">·</span>
                    <span className="text-[#475569]">{leadArticle.publishedDate}</span>
                    <span aria-hidden="true">·</span>
                    <span className="text-[#475569]">{leadArticle.readingTime}</span>
                  </div>

                  <h2
                    id="lead-essay-heading"
                    className="font-serif text-2xl sm:text-4xl font-bold text-[#0F172A] leading-tight"
                  >
                    <a
                      href={`/writing/${leadArticle.slug}`}
                      onClick={(e) => handleLink(e, `/writing/${leadArticle.slug}`)}
                      className="hover:text-[#1D4ED8] transition-colors"
                    >
                      {leadArticle.title}
                    </a>
                  </h2>

                  <p className="text-base text-[#334155] leading-relaxed">
                    {leadArticle.summary}
                  </p>

                  <div className="rounded-xl bg-[#F8FAFC] border border-[#E2E8F0] p-4">
                    <span className="block font-mono text-[10px] font-semibold uppercase tracking-wider text-[#1D4ED8]">
                      Key Takeaway
                    </span>
                    <p className="mt-1 font-serif italic text-sm text-[#0F172A]">
                      “{leadArticle.keyTakeaway}”
                    </p>
                  </div>
                </div>

                <div className="pt-4 border-t border-[#E2E8F0] flex flex-wrap items-center justify-between gap-4">
                  <a
                    href={`/writing/${leadArticle.slug}`}
                    onClick={(e) => handleLink(e, `/writing/${leadArticle.slug}`)}
                    className="btn-primary text-xs sm:text-sm"
                  >
                    Read Full Essay →
                  </a>
                  <CheckingEndpointLink
                    href={leadArticle.relatedEvidenceUrl}
                    label={leadArticle.relatedEvidenceLabel}
                    onNavigate={onNavigate}
                  />
                </div>
              </div>
            </div>
          </section>
        )}

        {/* =====================================================================
            ACT III: VISUAL ARTICLE PREVIEW GRID (Each Essay Has Unique Artwork)
           ===================================================================== */}
        <section aria-labelledby="essays-visual-grid-heading" className="space-y-8">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 pb-6 border-b border-[#E2E8F0]">
            <div>
              <p className="font-mono text-xs font-semibold uppercase tracking-widest text-[#1D4ED8]">
                Editorial Archive · Visual Essay Index
              </p>
              <h2
                id="essays-visual-grid-heading"
                className="mt-1 font-serif text-3xl sm:text-4xl font-bold text-[#0F172A]"
              >
                All Technical Essays &amp; Field Notes
              </h2>
            </div>
            <span className="font-mono text-xs text-[#475569]">
              Every essay links directly to an inspectable codebase, lab, or chapter
            </span>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {filteredInsights.map((article, idx) => {
              const artVisual = insightVisualMap[article.slug] || {
                image: brandVisualAssets.writingVerificationLines,
                caption: `Fig. E${idx + 1} — Technical Illustration`,
                issueNumber: `Essay No. 0${idx + 1}`
              };

              return (
                <article
                  key={article.slug}
                  className="group rounded-2xl bg-white border border-[#E2E8F0] overflow-hidden flex flex-col justify-between shadow-2xs hover:border-[#1D4ED8] transition-colors"
                >
                  <div>
                    <div className="aspect-[16/9] w-full overflow-hidden bg-[#050914] relative">
                      <img
                        src={artVisual.image}
                        alt={article.title}
                        referrerPolicy="no-referrer"
                        className="editorial-image-zoom h-full w-full object-cover object-center"
                      />
                      <div className="absolute bottom-3 left-3 right-3 flex items-center justify-between rounded-lg bg-[#050914]/90 backdrop-blur-md border border-white/15 px-3 py-1.5 font-mono text-[11px] text-white">
                        <span className="text-[#F5C156]">{artVisual.issueNumber}</span>
                        <span className="text-[#38BDF8]">{article.readingTime}</span>
                      </div>
                    </div>

                    <div className="p-6 sm:p-8 space-y-3">
                      <div className="flex items-center gap-2 text-xs font-mono text-[#64748B]">
                        <span className="text-[#1D4ED8] font-semibold">{article.category}</span>
                        <span aria-hidden="true">·</span>
                        <span>{article.publishedDate}</span>
                        <span aria-hidden="true">·</span>
                        <span>{article.readingTime}</span>
                      </div>

                      <h3 className="font-serif text-2xl font-bold text-[#0F172A] leading-snug">
                        <a
                          href={`/writing/${article.slug}`}
                          onClick={(e) => handleLink(e, `/writing/${article.slug}`)}
                          className="hover:text-[#1D4ED8] transition-colors"
                        >
                          {article.title}
                        </a>
                      </h3>

                      <p className="text-sm sm:text-base text-[#475569] leading-relaxed">
                        {article.summary}
                      </p>

                      <p className="pt-2 text-xs font-serif italic text-[#1E293B]">
                        Takeaway: “{article.keyTakeaway}”
                      </p>
                    </div>
                  </div>

                  <div className="px-6 sm:px-8 py-4 bg-[#F8FAFC] border-t border-[#E2E8F0] flex flex-wrap items-center justify-between gap-3">
                    <a
                      href={`/writing/${article.slug}`}
                      onClick={(e) => handleLink(e, `/writing/${article.slug}`)}
                      className="font-mono text-xs font-semibold text-[#1D4ED8] hover:text-[#0F172A] transition-colors"
                    >
                      Read Full Essay →
                    </a>
                    <CheckingEndpointLink
                      href={article.relatedEvidenceUrl}
                      label={article.relatedEvidenceLabel}
                      onNavigate={onNavigate}
                    />
                  </div>
                </article>
              );
            })}
          </div>
        </section>

        {/* =====================================================================
            ACT IV: FLAGSHIP MONOGRAPH PUBLICATION BANNER
           ===================================================================== */}
        <section className="rounded-3xl bg-[#050914] text-white border border-[#1E293B] overflow-hidden shadow-2xl">
          <div className="grid grid-cols-1 lg:grid-cols-12 items-center">
            <div className="lg:col-span-7 p-6 sm:p-10 space-y-4">
              <div className="flex flex-wrap items-center gap-2 text-xs font-mono text-[#F5C156]">
                <span>FLAGSHIP PUBLICATION</span>
                <span aria-hidden="true">·</span>
                <span>157 BOOK PAGES (170 PDF PAGES)</span>
                <span aria-hidden="true">·</span>
                <span>DECEMBER 2026 EDITION</span>
              </div>
              <h2 className="font-serif text-3xl sm:text-4xl font-bold text-white">
                The Foundations of Modern <span className="text-[#38BDF8]">AI</span>
              </h2>
              <p className="text-sm sm:text-base text-slate-300 leading-relaxed">
                Read ten complete verbatim sections in the digital publishing reader, execute all six standard-library Python 3.12.8 verification labs in your browser, or download the complete 157-page PDF monograph.
              </p>
              <div className="pt-2 flex flex-wrap items-center gap-3">
                <a
                  href="/ai-library"
                  onClick={(e) => handleLink(e, '/ai-library')}
                  className="btn-gold-launch text-xs sm:text-sm px-5 py-2.5 min-h-[44px]"
                >
                  Open Digital Book Library →
                </a>
                <a
                  href="/assets/books/the-foundations-of-modern-ai-dec-2026.pdf"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center justify-center min-h-[44px] px-4 py-2 rounded-full text-xs sm:text-sm font-semibold text-white border border-white/25 bg-white/5 hover:bg-white/15 transition-colors"
                >
                  Download 157p PDF ↗
                </a>
              </div>
            </div>

            <div className="lg:col-span-5 bg-[#091224] border-t lg:border-t-0 lg:border-l border-white/10 p-6 flex items-center justify-center gap-4">
              <div className="w-32 sm:w-36 aspect-[1/1.414] rounded-lg overflow-hidden border border-[#38BDF8]/50 shadow-xl">
                <img
                  src={brandVisualAssets.genuineBookFrontCover}
                  alt="Genuine front cover of The Foundations of Modern AI"
                  className="h-full w-full object-cover"
                />
              </div>
              <div className="w-32 sm:w-36 aspect-[1/1.414] rounded-lg overflow-hidden border border-[#E5A93C]/50 shadow-xl">
                <img
                  src={brandVisualAssets.genuineBookBackCover}
                  alt="Genuine back cover of The Foundations of Modern AI"
                  className="h-full w-full object-cover"
                />
              </div>
            </div>
          </div>
        </section>
      </div>
    </div>
  );
};

/**
 * 404 NOT FOUND VIEW
 */
export const NotFoundView: React.FC<{
  attemptedPath: string;
  onNavigate: (path: string) => void;
}> = ({ attemptedPath, onNavigate }) => {
  const handleLink = (e: React.MouseEvent<HTMLAnchorElement>, path: string) => {
    e.preventDefault();
    onNavigate(path);
  };

  return (
    <div className="mx-auto max-w-4xl px-4 py-16 sm:px-6 lg:px-8">
      <div className="bg-white text-[#0F172A] border border-[#E2E8F0] rounded-2xl p-8 sm:p-10 shadow-2xs">
        <p className="font-mono text-xs font-semibold uppercase tracking-[0.15em] text-[#475569]">
          HTTP 404 · Route Not Found Along The Evidence Line
        </p>
        <h1 className="mt-2 font-serif text-3xl sm:text-4xl font-semibold text-[#0F172A]">
          No page exists at <code className="font-mono text-[#1D4ED8]">{attemptedPath}</code>
        </h1>
        <p className="mt-3 text-base text-[#475569] leading-relaxed">
          The URL you requested does not match an active route. Use any of the verified entry points below to go directly to my projects, AI Library, Cybersecurity Lab, or CV Centre.
        </p>

        <div className="mt-8 flex flex-wrap gap-3">
          <a
            href="/"
            onClick={(e) => handleLink(e, '/')}
            className="btn-primary text-sm"
          >
            Return to Homepage
          </a>
          <a
            href="/projects"
            onClick={(e) => handleLink(e, '/projects')}
            className="btn-secondary text-sm"
          >
            Explore Projects &amp; PostForge AI
          </a>
          <a
            href="/ai-library"
            onClick={(e) => handleLink(e, '/ai-library')}
            className="btn-secondary text-sm"
          >
            Open AI Library &amp; Book PDF
          </a>
          <a
            href="/career"
            onClick={(e) => handleLink(e, '/career')}
            className="btn-secondary text-sm"
          >
            Career &amp; CV Centre
          </a>
        </div>
      </div>
    </div>
  );
};
