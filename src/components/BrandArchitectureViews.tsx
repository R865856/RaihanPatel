import React, { useState } from 'react';
import { profile } from '../content/profile';
import {
  cyberLabExercises,
  getPublicExperienceTimeline,
  applicationMilestones,
  brandVisualAssets
} from '../content/work';
import { parseLinkedInCertificationsCsv } from '../utils/portfolio';
import { usePortfolioStudioStore } from '../utils/liveTelemetry';
import { CheckingEndpointLink } from './BrandMark';

interface NavProps {
  onNavigate: (path: string) => void;
}

/**
 * ABOUT DESTINATION (/about, /journey) — Concise Professional Story & Visual Identity System
 */
export const AboutJourneyView: React.FC<NavProps> = ({ onNavigate }) => {
  const handleLink = (e: React.MouseEvent<HTMLAnchorElement>, path: string) => {
    e.preventDefault();
    onNavigate(path);
  };

  return (
    <div className="bg-white text-[#0F172A]">
      {/* Editorial Split Hero */}
      <section className="border-b border-[#E2E8F0] bg-[#F8FAFC]">
        <div className="mx-auto max-w-7xl px-4 py-14 sm:px-6 lg:px-8 lg:py-20">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
            <div className="lg:col-span-6 space-y-5">
              <p className="font-mono text-xs font-semibold uppercase tracking-widest text-[#1D4ED8]">
                About · Professional Story &amp; Direction
              </p>
              <h1 className="font-display text-3xl sm:text-5xl font-bold text-[#0F172A] leading-tight">
                {profile.conversationalGreeting} {profile.brandPhilosophy}
              </h1>
              <div className="space-y-4 text-base sm:text-lg text-[#334155] leading-relaxed">
                {profile.aboutIntro.map((paragraph, idx) => (
                  <p key={idx}>{paragraph}</p>
                ))}
              </div>
              <div className="pt-2 flex flex-wrap items-center gap-3">
                <a
                  href="/work"
                  onClick={(e) => handleLink(e, '/work')}
                  className="btn-primary"
                >
                  Explore Selected Work
                </a>
                <a
                  href="/experience"
                  onClick={(e) => handleLink(e, '/experience')}
                  className="btn-secondary"
                >
                  View Experience Timeline
                </a>
              </div>
            </div>

            <div className="lg:col-span-6">
              <div className="overflow-hidden rounded-2xl border border-[#E2E8F0] bg-white shadow-xs">
                <div className="aspect-[16/9] w-full overflow-hidden">
                  <img
                    src={brandVisualAssets.identityGraphicSystem}
                    alt="Overhead flat-lay of precision Swiss geometric instruments, golden-ratio calipers, optical glass blocks, and cobalt glass lenses on an architectural grid"
                    referrerPolicy="no-referrer"
                    className="h-full w-full object-cover object-center"
                  />
                </div>
                <div className="px-5 py-3.5 border-t border-[#E2E8F0] flex items-center justify-between text-xs text-[#475569]">
                  <span className="font-serif italic">
                    Fig. 01 — Visual Identity System: Precision Geometry, Optical Refraction &amp; The Checking Margin
                  </span>
                  <span className="font-mono font-semibold text-[#1D4ED8] shrink-0 ml-2">
                    MANCHESTER, UK
                  </span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <div className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8 space-y-20">
        {/* Five Concise Chapters — Hairline Editorial Table (No Repetitive Box Clutter) */}
        <section aria-labelledby="journey-chapters-heading">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 pb-8 border-b border-[#E2E8F0]">
            <div>
              <p className="font-mono text-xs font-semibold uppercase tracking-widest text-[#1D4ED8]">
                Chronological Progression · 2023–2026
              </p>
              <h2
                id="journey-chapters-heading"
                className="mt-1 font-display text-2xl sm:text-4xl font-bold text-[#0F172A]"
              >
                Five Turning Points
              </h2>
            </div>
            <p className="text-sm text-[#475569] max-w-md">
              From relocating from India to Manchester in 2023 to undergraduate cybersecurity studies, software founding, and technical authorship.
            </p>
          </div>

          <div className="divide-y divide-[#E2E8F0]">
            {profile.journeyChapters.map((chapter, index) => (
              <article
                key={chapter.id}
                className="py-8 grid grid-cols-1 lg:grid-cols-12 gap-6 items-start"
              >
                <div className="lg:col-span-3 font-mono text-xs space-y-1">
                  <span className="text-[#1D4ED8] font-semibold block">
                    0{index + 1} · {chapter.period}
                  </span>
                  <span className="text-[#64748B] block">{chapter.location}</span>
                </div>

                <div className="lg:col-span-6 space-y-2">
                  <h3 className="font-display text-xl font-bold text-[#0F172A]">
                    {chapter.title}
                  </h3>
                  <p className="text-base text-[#475569] leading-relaxed">
                    {chapter.narrative}
                  </p>
                </div>

                <div className="lg:col-span-3 lg:text-right space-y-2">
                  <p className="text-xs font-mono text-[#0F172A]">
                    {chapter.evidenceLabel}
                  </p>
                  {chapter.evidenceHref && (
                    <div>
                      <CheckingEndpointLink
                        href={chapter.evidenceHref}
                        label="Inspect evidence"
                        onNavigate={onNavigate}
                      />
                    </div>
                  )}
                </div>
              </article>
            ))}
          </div>
        </section>

        {/* Ten-Year Horizon (2026–2036) */}
        <section
          aria-labelledby="ten-year-horizon-heading"
          className="rounded-2xl border border-[#E2E8F0] bg-[#F8FAFC] p-6 sm:p-10"
        >
          <div className="max-w-2xl">
            <p className="font-mono text-xs font-semibold uppercase tracking-widest text-[#1D4ED8]">
              Long-Term Direction · 2026–2036
            </p>
            <h2
              id="ten-year-horizon-heading"
              className="mt-1 font-display text-2xl sm:text-3xl font-bold text-[#0F172A]"
            >
              Three-Phase Technical Roadmap
            </h2>
          </div>

          <div className="mt-8 grid grid-cols-1 md:grid-cols-3 gap-8 pt-6 border-t border-[#E2E8F0]">
            {profile.tenYearHorizon.map((item) => (
              <div key={item.horizon} className="space-y-2">
                <div className="flex items-center gap-2 font-mono text-xs">
                  <span className="text-[#1D4ED8] font-semibold">{item.horizon}</span>
                  <span aria-hidden="true">·</span>
                  <span className="text-[#64748B]">{item.status}</span>
                </div>
                <h3 className="font-display text-lg font-bold text-[#0F172A]">
                  {item.focus}
                </h3>
                <p className="text-sm text-[#475569] leading-relaxed">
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
    <div className="bg-white text-[#0F172A]">
      <section className="relative bg-[#F8FAFC] text-[#0F172A] border-b border-[#E2E8F0] overflow-hidden">
        <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
            <div className="lg:col-span-7">
              <p className="font-mono text-xs font-semibold uppercase tracking-widest text-[#1D4ED8]">
                Cybersecurity &amp; Systems Verification Lab
              </p>
              <h1 className="mt-2 font-display text-3xl sm:text-5xl font-bold text-[#0F172A]">
                Defensive Threat Detection, Cisco Networking &amp; Fault Isolation
              </h1>
              <p className="mt-3 max-w-2xl text-base sm:text-lg text-[#475569] leading-relaxed">
                Documented academic lab exercises from my FdSc Cyber Security degree at UCEN Manchester (Cisco Networking Academy) alongside local container and workflow diagnostic labs.
              </p>
            </div>
            <div className="lg:col-span-5">
              <div className="relative aspect-[16/9] overflow-hidden rounded-2xl border border-[#E2E8F0] bg-white">
                <img
                  src={brandVisualAssets.cyberAiSculpture}
                  alt="Macro studio photograph of an architectural cryptographic lattice sculpture with brushed steel nodes and sapphire-blue optical glass fibers"
                  referrerPolicy="no-referrer"
                  className="w-full h-full object-cover object-center"
                />
                <div className="absolute bottom-3 left-3 right-3 rounded-lg bg-white/95 backdrop-blur-sm border border-[#E2E8F0] px-3 py-1.5 flex items-center justify-between font-mono text-[11px] text-[#0F172A]">
                  <span className="font-semibold text-[#1D4ED8]">UCEN MANCHESTER · CISCO NETACAD</span>
                  <span className="text-[#475569]">4 VERIFIED LABS</span>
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
                  ? 'bg-[#0F172A] text-white border-[#0F172A] font-semibold'
                  : 'bg-white text-[#0F172A] border-[#CBD5E1] hover:border-[#0F172A]'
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
                      ? 'bg-[#F8FAFC] text-[#0F172A] border-[#1D4ED8] ring-1 ring-[#1D4ED8]'
                      : 'bg-white text-[#475569] border-[#E2E8F0] hover:border-[#94A3B8] hover:text-[#0F172A]'
                  }`}
                >
                  <div className="flex items-center justify-between font-mono text-xs">
                    <span className={isSelected ? 'text-[#1D4ED8] font-semibold' : 'text-[#475569]'}>
                      {lab.code} · {lab.domain}
                    </span>
                    <span className="text-[#64748B]">{lab.status}</span>
                  </div>
                  <h2 className="mt-2 font-display text-lg font-bold text-[#0F172A]">
                    {lab.title}
                  </h2>
                  <p className="mt-1 text-xs text-[#64748B]">
                    {lab.environment}
                  </p>
                </button>
              );
            })}
          </div>

          <div className="lg:col-span-7 bg-white text-[#0F172A] border border-[#E2E8F0] rounded-2xl p-6 sm:p-8">
            <div className="flex flex-wrap items-center justify-between gap-2 border-b border-[#E2E8F0] pb-4 font-mono text-xs">
              <span className="font-semibold text-[#1D4ED8]">
                {selectedLab.code} · {selectedLab.environment}
              </span>
              <span className="text-[#475569]">{selectedLab.status}</span>
            </div>

            <h2 className="mt-4 font-display text-2xl sm:text-3xl font-bold text-[#0F172A]">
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
                    <p className="mt-1.5 font-mono text-xs text-[#1D4ED8] bg-white px-3 py-2 rounded-lg border border-[#E2E8F0]">
                      $ {check.commandOrAction}
                    </p>
                    <p className="mt-2 text-xs text-[#475569]">
                      <strong className="text-[#475569] font-mono">Expected Signal:</strong>{' '}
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
 * EXPERIENCE DESTINATION (/experience) — Visual Timeline of Selected Professional, Educational & International Experiences
 */
export const ExperienceView: React.FC<NavProps> = ({ onNavigate }) => {
  const publicTimeline = getPublicExperienceTimeline();

  const handleLink = (e: React.MouseEvent<HTMLAnchorElement>, path: string) => {
    e.preventDefault();
    onNavigate(path);
  };

  return (
    <div className="bg-white text-[#0F172A]">
      <section className="bg-[#F8FAFC] text-[#0F172A] border-b border-[#E2E8F0]">
        <div className="mx-auto max-w-7xl px-4 py-14 sm:px-6 lg:px-8">
          <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6">
            <div>
              <p className="font-mono text-xs font-semibold uppercase tracking-widest text-[#1D4ED8]">
                Experience · Professional, Academic &amp; International Timeline
              </p>
              <h1 className="mt-2 font-display text-3xl sm:text-5xl font-bold text-[#0F172A]">
                Selected Experience &amp; Milestones
              </h1>
              <p className="mt-3 max-w-2xl text-base sm:text-lg text-[#475569] leading-relaxed">
                A verified chronological record of my engineering leadership, commercial internships, international Turing Scheme fellowship in Bali, and higher education in Manchester.
              </p>
            </div>

            <div className="flex flex-wrap items-center gap-3 shrink-0">
              <a
                href="/certifications"
                onClick={(e) => handleLink(e, '/certifications')}
                className="btn-secondary text-xs sm:text-sm"
              >
                Qualifications &amp; Credentials
              </a>
              <a
                href="/career"
                onClick={(e) => handleLink(e, '/career')}
                className="btn-secondary text-xs sm:text-sm"
              >
                Role-Specific CV Studio
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* Architectural Vertical Timeline Rail */}
      <div className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8">
        <div className="relative border-l border-[#CBD5E1] ml-3 sm:ml-6 pl-6 sm:pl-10 space-y-14">
          {publicTimeline.map((item, idx) => (
            <article key={item.id} className="relative group">
              {/* Architectural Square Node on the Timeline Rail */}
              <span
                aria-hidden="true"
                className="absolute -left-[31px] sm:-left-[47px] top-1.5 h-3.5 w-3.5 rounded-xs bg-white border-2 border-[#1D4ED8]"
              />

              <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start pb-12 border-b border-[#E2E8F0]">
                {/* Left Metadata Column (4 cols) */}
                <div className="lg:col-span-4 space-y-1.5">
                  <div className="flex flex-wrap items-center gap-2 font-mono text-xs text-[#1D4ED8] font-semibold">
                    <span>0{idx + 1}</span>
                    <span aria-hidden="true">·</span>
                    <span>{item.period}</span>
                  </div>
                  <p className="font-display text-lg font-bold text-[#0F172A]">
                    {item.organisation}
                  </p>
                  <p className="text-xs font-mono text-[#64748B]">
                    {item.location} · {item.category}
                  </p>
                </div>

                {/* Center Narrative Column (5 cols) */}
                <div className="lg:col-span-5 space-y-3">
                  <h2 className="font-display text-xl sm:text-2xl font-bold text-[#0F172A]">
                    {item.title}
                  </h2>
                  <p className="text-base text-[#334155] leading-relaxed">
                    {item.summary}
                  </p>
                  <ul className="space-y-1.5 text-sm text-[#475569]">
                    {item.details.map((d, i) => (
                      <li key={i} className="flex items-start gap-2">
                        <span className="font-mono text-xs text-[#1D4ED8] mt-0.5">—</span>
                        <span>{d}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                {/* Right Verification Column (3 cols) */}
                <div className="lg:col-span-3 space-y-2 lg:text-right">
                  <p className="font-mono text-xs font-semibold text-[#0F172A]">
                    {item.verificationBadge || item.evidenceClassification}
                  </p>
                  {item.checkingMarginNote && (
                    <p className="text-xs text-[#64748B] leading-relaxed">
                      {item.checkingMarginNote}
                    </p>
                  )}
                  <div className="pt-1">
                    {item.evidenceLink && (
                      <CheckingEndpointLink
                        href={item.evidenceLink.url}
                        label={item.evidenceLink.label}
                        external={item.evidenceLink.external}
                        onNavigate={onNavigate}
                      />
                    )}
                    {item.caseStudySlug && !item.evidenceLink && (
                      <CheckingEndpointLink
                        href={`/projects/${item.caseStudySlug}`}
                        label="Inspect case study"
                        onNavigate={onNavigate}
                      />
                    )}
                  </div>
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>
    </div>
  );
};

/**
 * 07 · CERTIFICATIONS, ACHIEVEMENTS & LIVE CREDENTIAL STUDIO (/certifications, /achievements) — High-Craft Light Mode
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

  // Optional LinkedIn CSV importer starts empty (zero pre-filled fake license numbers)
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
    <div className="bg-[#F8FAFC] text-[#0F172A]">
      <section className="bg-[#F8FAFC] text-[#0F172A] border-b border-[#E2E8F0]">
        <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8">
          <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6">
            <div>
              <p className="font-mono text-xs font-semibold uppercase tracking-[0.16em] text-[#475569]">
                07 · Certifications, Qualifications &amp; Achievements
              </p>
              <h1 className="mt-2 font-serif text-3xl sm:text-5xl font-semibold text-[#0F172A]">
                Verified Qualifications, Milestones &amp; Credential Studio
              </h1>
              <p className="mt-3 max-w-3xl text-base sm:text-lg text-[#475569] leading-relaxed">
                Academic qualifications, international programme selections, and verified engineering milestones—with an interactive Credential Studio so new certifications and future awards can be added directly in the browser without redesigning the site.
              </p>
            </div>
            <div className="flex flex-wrap items-center gap-3 shrink-0">
              <button
                type="button"
                onClick={() => setShowAddForm((prev) => !prev)}
                className="btn-primary text-xs px-4 py-2.5"
              >
                {showAddForm ? 'Close Credential Studio' : '+ Add New Qualification / Certificate'}
              </button>
              {hasCustomEdits && (
                <button
                  type="button"
                  onClick={resetToBaseline}
                  className="btn-secondary text-xs px-3.5 py-2.5"
                >
                  Reset Studio to Baseline
                </button>
              )}
            </div>
          </div>
        </div>
      </section>

      <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8 space-y-12">
        {/* Live Credential Studio Form */}
        {showAddForm && (
          <section className="bg-white border border-[#1D4ED8] p-6 sm:p-8 shadow-sm">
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
                  className="w-full bg-[#F8FAFC] border border-[#CBD5E1] px-3 py-2 text-sm text-[#0F172A]"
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
                  className="w-full bg-[#F8FAFC] border border-[#CBD5E1] px-3 py-2 text-sm text-[#0F172A]"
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
                  className="w-full bg-[#F8FAFC] border border-[#CBD5E1] px-3 py-2 text-sm text-[#0F172A]"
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
                  className="w-full bg-[#F8FAFC] border border-[#CBD5E1] px-3 py-2 text-sm text-[#0F172A]"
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
                  className="w-full bg-[#F8FAFC] border border-[#CBD5E1] px-3 py-2 text-sm text-[#0F172A]"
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
                  className="w-full bg-[#F8FAFC] border border-[#CBD5E1] px-3 py-2 text-sm text-[#0F172A]"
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
                  className="w-full bg-[#F8FAFC] border border-[#CBD5E1] px-3 py-2 text-sm text-[#0F172A]"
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
                  className="bg-white border border-[#E2E8F0] p-6 flex flex-col justify-between shadow-[0_1px_3px_rgba(15,23,42,0.03)]"
                >
                  <div>
                    <div className="flex items-center justify-between gap-2 font-mono text-xs">
                      <span className="text-[#1D4ED8] font-semibold uppercase">{qual.kind}</span>
                      <span className="px-2 py-0.5 bg-[#F8FAFC] border border-[#E2E8F0] text-[#475569]">
                        {qual.verificationStatus}
                      </span>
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
                  className="bg-white border border-[#E2E8F0] p-6 shadow-[0_1px_3px_rgba(15,23,42,0.03)]"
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
          className="bg-white text-[#0F172A] border border-[#E2E8F0] p-6 sm:p-8 shadow-[0_1px_3px_rgba(15,23,42,0.03)]"
        >
          <div className="max-w-3xl">
            <span className="font-mono text-xs font-semibold uppercase tracking-[0.14em] text-[#1D4ED8]">
              Optional LinkedIn Data Archive Importer
            </span>
            <h2
              id="linkedin-studio-heading"
              className="mt-1 font-serif text-2xl font-semibold text-[#0F172A]"
            >
              Import Official LinkedIn `Certifications.csv` Export
            </h2>
            <p className="mt-2 text-sm text-[#475569] leading-relaxed">
              Paste rows from an official LinkedIn Archive export (`Certifications.csv`) below to parse and add verified credentials directly to your portfolio studio without any fabricated placeholder codes.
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
                className="w-full bg-[#F8FAFC] border border-[#CBD5E1] p-3 font-mono text-xs text-[#0F172A] focus:border-[#1D4ED8] focus:outline-none"
              />
            </div>

            <div className="lg:col-span-6">
              <p className="font-mono text-xs font-semibold uppercase tracking-wider text-[#1D4ED8] mb-2">
                Parsed Records ({parsedRecords.length})
              </p>
              {parsedRecords.length === 0 ? (
                <div className="border border-[#E2E8F0] bg-[#F8FAFC] p-4 text-xs text-[#475569]">
                  No CSV rows pasted yet. Paste your `Certifications.csv` lines on the left or use the <strong>+ Add New Qualification / Certificate</strong> button at the top of this page.
                </div>
              ) : (
                <div className="space-y-2.5">
                  {parsedRecords.map((rec, idx) => (
                    <div
                      key={idx}
                      className="border border-[#E2E8F0] bg-[#F8FAFC] p-3 text-xs flex items-center justify-between gap-3"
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
 * WRITING / IDEAS DESTINATION (/writing, /insights, /writing/:slug, /insights/:slug)
 */
export const InsightsView: React.FC<{
  articleSlug?: string;
  onNavigate: (path: string) => void;
}> = ({ articleSlug, onNavigate }) => {
  const { insights, addInsight } = usePortfolioStudioStore();
  const activeArticle = articleSlug
    ? insights.find((a) => a.slug === articleSlug)
    : undefined;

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

  if (activeArticle) {
    return (
      <div className="bg-white text-[#0F172A]">
        <section className="bg-[#F8FAFC] text-[#0F172A] border-b border-[#E2E8F0]">
          <div className="mx-auto max-w-4xl px-4 py-12 sm:px-6 lg:px-8">
            <a
              href="/writing"
              onClick={(e) => handleLink(e, '/writing')}
              className="font-mono text-xs font-semibold uppercase tracking-wider text-[#1D4ED8] hover:underline"
            >
              ← Back to Writing &amp; Ideas
            </a>
            <p className="mt-3 font-mono text-xs uppercase tracking-wider text-[#475569]">
              {activeArticle.kicker} · {activeArticle.publishedDate} · {activeArticle.readingTime}
            </p>
            <h1 className="mt-2 font-display text-3xl sm:text-5xl font-bold text-[#0F172A] leading-tight">
              {activeArticle.title}
            </h1>
            <p className="mt-4 text-base sm:text-lg text-[#475569] leading-relaxed">
              {activeArticle.summary}
            </p>
          </div>
        </section>

        <div className="mx-auto max-w-4xl px-4 py-14 sm:px-6 lg:px-8">
          <article className="space-y-10">
            <div className="rounded-2xl border border-[#1D4ED8]/30 bg-[#F8FAFC] p-6">
              <p className="font-mono text-xs font-semibold uppercase tracking-wider text-[#1D4ED8]">
                Core Engineering Takeaway
              </p>
              <p className="mt-1.5 text-base sm:text-lg font-serif italic text-[#0F172A]">
                “{activeArticle.keyTakeaway}”
              </p>
            </div>

            <div className="space-y-8 book-measure">
              {activeArticle.sections.map((sec, idx) => (
                <section key={idx}>
                  <h2 className="font-display text-2xl font-bold text-[#0F172A]">
                    {sec.heading}
                  </h2>
                  <div className="mt-3 space-y-4 text-base sm:text-lg text-[#334155] leading-relaxed">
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
                All Writing &amp; Ideas
              </a>
            </div>
          </article>
        </div>
      </div>
    );
  }

  return (
    <div className="bg-white text-[#0F172A]">
      <section className="bg-[#F8FAFC] text-[#0F172A] border-b border-[#E2E8F0]">
        <div className="mx-auto max-w-7xl px-4 py-14 sm:px-6 lg:px-8">
          <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6">
            <div>
              <p className="font-mono text-xs font-semibold uppercase tracking-widest text-[#1D4ED8]">
                Writing &amp; Ideas · Books, Technical Essays &amp; Verification Notes
              </p>
              <h1 className="mt-2 font-display text-3xl sm:text-5xl font-bold text-[#0F172A]">
                Authorship, Essays &amp; Technical Learning
              </h1>
              <p className="mt-3 max-w-3xl text-base sm:text-lg text-[#475569] leading-relaxed">
                Featuring my 157-page book <em>The Foundations of Modern AI</em> alongside technical essays on automated workflow verification, AI source checking, and network fault isolation.
              </p>
            </div>
            <button
              type="button"
              onClick={() => setShowPublishModal((prev) => !prev)}
              className="btn-primary text-xs px-4 py-2.5 self-start lg:self-auto shrink-0"
            >
              {showPublishModal ? 'Close Article Studio' : '+ Publish Technical Essay'}
            </button>
          </div>
        </div>
      </section>

      <div className="mx-auto max-w-7xl px-4 py-14 sm:px-6 lg:px-8 space-y-16">
        {/* Flagship Book Monograph Spread */}
        <section className="rounded-2xl border border-[#E2E8F0] bg-[#F8FAFC] overflow-hidden">
          <div className="grid grid-cols-1 lg:grid-cols-12 items-center">
            <div className="lg:col-span-6 p-6 sm:p-10 space-y-5">
              <div className="flex flex-wrap items-center gap-2 text-xs font-mono text-[#1D4ED8] font-semibold">
                <span>Flagship Publication</span>
                <span aria-hidden="true">·</span>
                <span>157 Pages</span>
                <span aria-hidden="true">·</span>
                <span>December 2026 Edition</span>
              </div>

              <h2 className="font-display text-2xl sm:text-4xl font-bold text-[#0F172A]">
                The Foundations of Modern AI
              </h2>

              <p className="font-serif italic text-lg text-[#1E293B]">
                “Use AI with judgement. Understand the ideas behind it.”
              </p>

              <p className="text-base text-[#475569] leading-relaxed">
                Read ten complete verbatim chapters online in the interactive web reader, run all six dependency-free Python 3.12.8 verification labs in your browser, or download the complete 157-page PDF monograph.
              </p>

              <div className="pt-2 flex flex-wrap items-center gap-3">
                <a
                  href="/ai-library"
                  onClick={(e) => handleLink(e, '/ai-library')}
                  className="btn-primary"
                >
                  Open Interactive Book Reader &amp; Labs
                </a>
                <a
                  href="/assets/books/the-foundations-of-modern-ai-dec-2026.pdf"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn-secondary"
                >
                  Download 157p PDF ↗
                </a>
              </div>
            </div>

            <div className="lg:col-span-6 border-t lg:border-t-0 lg:border-l border-[#E2E8F0] bg-white">
              <div className="aspect-[16/9] w-full overflow-hidden">
                <img
                  src={brandVisualAssets.bookMonograph}
                  alt="The Foundations of Modern AI deep-navy linen-bound technical monograph open beside a machined aluminum geometric polyhedron"
                  referrerPolicy="no-referrer"
                  className="h-full w-full object-cover object-center"
                />
              </div>
            </div>
          </div>
        </section>

        {showPublishModal && (
          <section className="rounded-2xl bg-white border border-[#1D4ED8] p-6 sm:p-8">
            <h2 className="font-display text-2xl font-bold text-[#0F172A]">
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

        {/* Editorial Essay Index */}
        <section aria-labelledby="essays-heading">
          <div className="pb-6 border-b border-[#E2E8F0]">
            <p className="font-mono text-xs font-semibold uppercase tracking-widest text-[#1D4ED8]">
              Technical Essays &amp; Field Notes ({insights.length})
            </p>
            <h2
              id="essays-heading"
              className="mt-1 font-display text-2xl sm:text-3xl font-bold text-[#0F172A]"
            >
              Articles on Verification, Security &amp; Systems
            </h2>
          </div>

          <div className="divide-y divide-[#E2E8F0]">
            {insights.map((article, idx) => (
              <article
                key={article.slug}
                className="py-10 grid grid-cols-1 lg:grid-cols-12 gap-6 items-start"
              >
                <div className="lg:col-span-3 font-mono text-xs space-y-1">
                  <span className="text-[#1D4ED8] font-semibold block">
                    Essay 0{idx + 1} · {article.category}
                  </span>
                  <span className="text-[#64748B] block">
                    {article.publishedDate} · {article.readingTime}
                  </span>
                </div>

                <div className="lg:col-span-6 space-y-2.5">
                  <h3 className="font-serif text-2xl font-semibold text-[#0F172A]">
                    <a
                      href={`/writing/${article.slug}`}
                      onClick={(e) => handleLink(e, `/writing/${article.slug}`)}
                      className="hover:text-[#1D4ED8] transition-colors"
                    >
                      {article.title}
                    </a>
                  </h3>
                  <p className="text-base text-[#475569] leading-relaxed">
                    {article.summary}
                  </p>
                  <p className="text-xs font-serif italic text-[#0F172A]">
                    Takeaway: “{article.keyTakeaway}”
                  </p>
                </div>

                <div className="lg:col-span-3 lg:text-right flex flex-col lg:items-end justify-between gap-3">
                  <a
                    href={`/writing/${article.slug}`}
                    onClick={(e) => handleLink(e, `/writing/${article.slug}`)}
                    className="btn-secondary text-xs px-4 py-2"
                  >
                    Read Essay →
                  </a>
                  <CheckingEndpointLink
                    href={article.relatedEvidenceUrl}
                    label={article.relatedEvidenceLabel}
                    onNavigate={onNavigate}
                  />
                </div>
              </article>
            ))}
          </div>
        </section>
      </div>
    </div>
  );
};

/**
 * 404 NOT FOUND VIEW — High-Craft Light Mode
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
      <div className="bg-white text-[#0F172A] border border-[#E2E8F0] rounded-xl p-8 sm:p-10 shadow-2xs">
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
