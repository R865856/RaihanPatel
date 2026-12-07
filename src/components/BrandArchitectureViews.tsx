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
 * 02 · ABOUT & MY JOURNEY VIEW (/about, /journey) — High-Craft Light Mode
 */
export const AboutJourneyView: React.FC<NavProps> = ({ onNavigate }) => {
  const handleLink = (e: React.MouseEvent<HTMLAnchorElement>, path: string) => {
    e.preventDefault();
    onNavigate(path);
  };

  return (
    <div className="bg-[#F8FAFC] text-[#0F172A]">
      <section className="bg-[#F8FAFC] text-[#0F172A] border-b border-[#E2E8F0]">
        <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8">
          <p className="font-mono text-xs font-semibold uppercase tracking-[0.16em] text-[#475569]">
            02 · Company Origin &amp; Founder Journey
          </p>
          <h1 className="mt-2 font-serif text-3xl sm:text-5xl font-semibold text-[#0F172A]">
            {profile.conversationalGreeting} {profile.brandPhilosophy}
          </h1>
          <p className="mt-4 max-w-3xl text-base sm:text-lg text-[#475569] leading-relaxed">
            {profile.aboutIntro[0]}
          </p>
        </div>
      </section>

      <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8 space-y-14">
        <section className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          <div className="lg:col-span-7 bg-white border border-[#E2E8F0] p-6 sm:p-8 space-y-4 shadow-[0_1px_3px_rgba(15,23,42,0.03)]">
            <h2 className="font-serif text-2xl sm:text-3xl font-semibold text-[#0F172A]">
              From Moving to the UK in 2023 to Cybersecurity, Systems Building &amp; Authorship
            </h2>
            {profile.aboutIntro.map((paragraph, idx) => (
              <p key={idx} className="text-base text-[#334155] leading-relaxed">
                {paragraph}
              </p>
            ))}
          </div>

          <aside className="lg:col-span-5 bg-white text-[#0F172A] border border-[#E2E8F0] rounded-xl p-6 sm:p-8 shadow-2xs">
            <h2 className="font-mono text-xs font-semibold uppercase tracking-[0.15em] text-[#1D4ED8]">
              Three Operating Principles
            </h2>
            <ol className="mt-5 space-y-5 text-sm">
              <li className="border-t border-[#E2E8F0] pt-4 first:border-t-0 first:pt-0">
                <strong className="font-serif text-lg text-[#0F172A] block">
                  1. Learning with Purpose
                </strong>
                <span className="mt-1 block text-[#475569] leading-relaxed">
                  Every module I study in my FdSc Cyber Security degree at UCEN Manchester and every BTEC Digital Development project is anchored in real diagnostic habits.
                </span>
              </li>
              <li className="border-t border-[#E2E8F0] pt-4">
                <strong className="font-serif text-lg text-[#0F172A] block">
                  2. Building with Intelligence
                </strong>
                <span className="mt-1 block text-[#475569] leading-relaxed">
                  Whether founding PostForge AI or shipping EcoGlow and MealMind during my EY Smart Futures internship, I use modern tools to ship working software with human approval controls.
                </span>
              </li>
              <li className="border-t border-[#E2E8F0] pt-4">
                <strong className="font-serif text-lg text-[#0F172A] block">
                  3. Verifying with Evidence
                </strong>
                <span className="mt-1 block text-[#475569] leading-relaxed">
                  A claim on a portfolio or an AI summary is only as trustworthy as the line number, log output, or Python script you can check against it.
                </span>
              </li>
            </ol>
          </aside>
        </section>

        <section aria-labelledby="journey-chapters-heading">
          <p className="font-mono text-xs font-semibold uppercase tracking-[0.15em] text-[#475569]">
            Chronological Progression
          </p>
          <h2
            id="journey-chapters-heading"
            className="mt-1 font-serif text-2xl sm:text-3xl font-semibold text-[#0F172A]"
          >
            Five Chapters of My Journey (2023–2026)
          </h2>

          <div className="mt-6 space-y-5">
            {profile.journeyChapters.map((chapter, index) => (
              <article
                key={chapter.id}
                className="bg-white border border-[#E2E8F0] p-6 sm:p-7 shadow-[0_1px_3px_rgba(15,23,42,0.03)]"
              >
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <span className="font-mono text-xs font-semibold uppercase tracking-wider text-[#1D4ED8]">
                    Chapter 0{index + 1} · {chapter.period}
                  </span>
                  <span className="font-mono text-xs px-2.5 py-0.5 bg-[#F8FAFC] border border-[#E2E8F0] text-[#475569]">
                    {chapter.location}
                  </span>
                </div>
                <h3 className="mt-2 font-serif text-xl sm:text-2xl font-semibold text-[#0F172A]">
                  {chapter.title}
                </h3>
                <p className="mt-2 text-base text-[#475569] leading-relaxed">
                  {chapter.narrative}
                </p>
                <div className="mt-4 pt-3 border-t border-[#E2E8F0] flex flex-col sm:flex-row sm:items-center justify-between gap-2 text-xs">
                  <span className="font-mono font-medium text-[#1D4ED8]">
                    Verified Evidence: {chapter.evidenceLabel}
                  </span>
                  {chapter.evidenceHref && (
                    <CheckingEndpointLink
                      href={chapter.evidenceHref}
                      label="Inspect related evidence"
                      onNavigate={onNavigate}
                    />
                  )}
                </div>
              </article>
            ))}
          </div>
        </section>

        <section aria-labelledby="ten-year-horizon-heading">
          <p className="font-mono text-xs font-semibold uppercase tracking-[0.15em] text-[#475569]">
            Built to Evolve Through 2036
          </p>
          <h2
            id="ten-year-horizon-heading"
            className="mt-1 font-serif text-2xl sm:text-3xl font-semibold text-[#0F172A]"
          >
            Ten-Year Personal Brand &amp; Technical Direction
          </h2>

          <div className="mt-6 grid grid-cols-1 md:grid-cols-3 gap-6">
            {profile.tenYearHorizon.map((item) => (
              <div
                key={item.horizon}
                className="bg-white border border-[#E2E8F0] p-6 flex flex-col justify-between shadow-[0_1px_3px_rgba(15,23,42,0.03)]"
              >
                <div>
                  <div className="flex items-center justify-between font-mono text-xs">
                    <span className="text-[#1D4ED8] font-semibold">{item.horizon}</span>
                    <span className="px-2 py-0.5 bg-[#F8FAFC] border border-[#E2E8F0] text-[#475569]">
                      {item.status}
                    </span>
                  </div>
                  <h3 className="mt-3 font-serif text-xl font-semibold text-[#0F172A]">
                    {item.focus}
                  </h3>
                  <p className="mt-2 text-sm text-[#475569] leading-relaxed">
                    {item.details}
                  </p>
                </div>
              </div>
            ))}
          </div>

          <div className="mt-8 flex flex-wrap gap-4">
            <a
              href="/projects"
              onClick={(e) => handleLink(e, '/projects')}
              className="btn-primary text-sm"
            >
              Explore My Engineering Projects
            </a>
            <a
              href="/cybersecurity-lab"
              onClick={(e) => handleLink(e, '/cybersecurity-lab')}
              className="btn-secondary text-sm"
            >
              Inspect the Cybersecurity Lab
            </a>
          </div>
        </section>
      </div>
    </div>
  );
};

/**
 * 04 · CYBERSECURITY LAB VIEW (/cybersecurity-lab, /labs) — High-Craft Light Mode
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
    <div className="bg-[#F8FAFC] text-[#0F172A]">
      <section className="relative bg-[#F8FAFC] text-[#0F172A] border-b border-[#E2E8F0] overflow-hidden">
        <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
            <div className="lg:col-span-7">
              <p className="font-mono text-xs font-semibold uppercase tracking-[0.16em] text-[#475569]">
                04 · Cybersecurity &amp; Systems Verification Lab
              </p>
              <h1 className="mt-2 font-serif text-3xl sm:text-5xl font-semibold text-[#0F172A]">
                Defensive Threat Detection, Cisco Networking &amp; Fault Isolation
              </h1>
              <p className="mt-3 max-w-2xl text-base sm:text-lg text-[#475569] leading-relaxed">
                Documented academic lab exercises from my FdSc Cyber Security degree at UCEN Manchester (Cisco Networking Academy) alongside local container and workflow diagnostic labs.
              </p>
            </div>
            <div className="lg:col-span-5">
              <div className="relative h-48 sm:h-56 overflow-hidden border border-[#E2E8F0] bg-white shadow-sm">
                <img
                  src={brandVisualAssets.cyberNetwork}
                  alt="Daylight studio photograph of enterprise network switch ports and teal fiber-optic patch cables"
                  className="w-full h-full object-cover object-center"
                />
                <div className="absolute bottom-3 left-3 right-3 bg-white/95 backdrop-blur-sm border border-[#E2E8F0] px-3 py-1.5 flex items-center justify-between font-mono text-[11px] text-[#0F172A]">
                  <span className="font-semibold text-[#1D4ED8]">UCEN MANCHESTER · CISCO NETACAD</span>
                  <span className="text-[#475569]">4 VERIFIED LABS</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <div className="mx-auto max-w-7xl px-4 py-10 sm:px-6 lg:px-8 space-y-10">
        <div className="flex flex-wrap items-center gap-2">
          <span className="font-mono text-xs font-semibold uppercase tracking-wider text-[#475569] mr-2">
            Filter Lab Domain:
          </span>
          {domains.map((dom) => (
            <button
              key={dom}
              type="button"
              onClick={() => setSelectedDomain(dom)}
              className={`px-3 py-1.5 text-xs font-mono border rounded-[3px] transition-colors ${
                selectedDomain === dom
                  ? 'bg-[#1D4ED8] text-white border-[#1D4ED8] font-semibold'
                  : 'bg-white text-[#0F172A] border-[#CBD5E1] hover:border-[#1D4ED8]'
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
                  className={`w-full text-left p-5 border transition-colors ${
                    isSelected
                      ? 'bg-white text-[#0F172A] border-[#1D4ED8] ring-1 ring-[#1D4ED8] shadow-sm'
                      : 'bg-white text-[#475569] border-[#E2E8F0] hover:border-[#94A3B8] hover:text-[#0F172A]'
                  }`}
                >
                  <div className="flex items-center justify-between font-mono text-xs">
                    <span className={isSelected ? 'text-[#1D4ED8] font-semibold' : 'text-[#475569]'}>
                      {lab.code} · {lab.domain}
                    </span>
                    <span className="text-[#64748B]">{lab.status}</span>
                  </div>
                  <h2 className="mt-2 font-serif text-lg font-semibold text-[#0F172A]">
                    {lab.title}
                  </h2>
                  <p className="mt-1 text-xs text-[#64748B]">
                    {lab.environment}
                  </p>
                </button>
              );
            })}
          </div>

          <div className="lg:col-span-7 bg-white text-[#0F172A] border border-[#E2E8F0] rounded-xl p-6 sm:p-8 shadow-2xs">
            <div className="flex flex-wrap items-center justify-between gap-2 border-b border-[#E2E8F0] pb-4">
              <span className="font-mono text-xs font-semibold uppercase tracking-wider text-[#1D4ED8]">
                {selectedLab.code} · {selectedLab.environment}
              </span>
              <span className="font-mono text-xs px-2.5 py-0.5 bg-[#F8FAFC] text-[#475569] border border-[#E2E8F0]">
                {selectedLab.status}
              </span>
            </div>

            <h2 className="mt-4 font-serif text-2xl sm:text-3xl font-semibold text-[#0F172A]">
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
                    className="border border-[#E2E8F0] bg-[#F8FAFC] p-4"
                  >
                    <p className="font-semibold text-sm text-[#0F172A]">
                      {check.step}
                    </p>
                    <p className="mt-1.5 font-mono text-xs text-[#1D4ED8] bg-white px-3 py-2 border border-[#E2E8F0]">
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

            <div className="mt-6 border border-[#1D4ED8]/30 bg-[#F8FAFC] p-4">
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
 * 06 · PROFESSIONAL EXPERIENCE VIEW (/experience) — High-Craft Light Mode
 */
export const ExperienceView: React.FC<NavProps> = ({ onNavigate }) => {
  const publicTimeline = getPublicExperienceTimeline();

  return (
    <div className="bg-[#F8FAFC] text-[#0F172A]">
      <section className="bg-[#F8FAFC] text-[#0F172A] border-b border-[#E2E8F0]">
        <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8">
          <p className="font-mono text-xs font-semibold uppercase tracking-[0.16em] text-[#475569]">
            06 · Experience &amp; Evidence Matrix
          </p>
          <h1 className="mt-2 font-serif text-3xl sm:text-5xl font-semibold text-[#0F172A]">
            Professional Experience, Internships &amp; Education
          </h1>
          <p className="mt-3 max-w-3xl text-base sm:text-lg text-[#475569] leading-relaxed">
            Every entry below is classified by verification level: Direct Public Evidence (live repository or deployed prototype), Documented Academic Record, Verified CV Record, or Awaiting Public-Safe Certificate. Unconfirmed draft roles remain hidden until owner sign-off.
          </p>
        </div>
      </section>

      <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8 space-y-6">
        {publicTimeline.map((item) => (
          <article
            key={item.id}
            className="bg-white border border-[#E2E8F0] p-6 sm:p-8 shadow-[0_1px_3px_rgba(15,23,42,0.03)]"
          >
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
              <div className="lg:col-span-8">
                <div className="flex flex-wrap items-center gap-2 text-xs font-mono font-semibold uppercase tracking-wider text-[#1D4ED8]">
                  <span>{item.category}</span>
                  <span>·</span>
                  <span>{item.period}</span>
                  <span>·</span>
                  <span className="text-[#475569]">{item.location}</span>
                </div>

                <h2 className="mt-2 font-serif text-2xl font-semibold text-[#0F172A]">
                  {item.title} — {item.organisation}
                </h2>

                <p className="mt-2 text-base text-[#334155] leading-relaxed">
                  {item.summary}
                </p>

                <ul className="mt-4 list-disc pl-5 space-y-1.5 text-sm text-[#475569]">
                  {item.details.map((d, i) => (
                    <li key={i}>{d}</li>
                  ))}
                </ul>
              </div>

              <aside className="lg:col-span-4 border-t lg:border-t-0 lg:border-l border-[#E2E8F0] pt-4 lg:pt-0 lg:pl-6 flex flex-col justify-between">
                <div>
                  <p className="font-mono text-xs font-semibold uppercase tracking-wider text-[#475569]">
                    Evidence Classification
                  </p>
                  <p className="mt-1.5 font-mono text-xs font-semibold px-2.5 py-1 bg-[#F8FAFC] border border-[#1D4ED8]/30 text-[#1D4ED8] inline-block">
                    {item.evidenceClassification || 'Verified Record'}
                  </p>
                  {item.verificationBadge && (
                    <p className="mt-2 text-xs font-semibold text-[#0F172A]">
                      {item.verificationBadge}
                    </p>
                  )}
                  {item.checkingMarginNote && (
                    <p className="mt-2 text-xs text-[#475569] leading-relaxed">
                      {item.checkingMarginNote}
                    </p>
                  )}
                </div>

                <div className="mt-4 pt-3 border-t border-[#E2E8F0] space-y-2">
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
                      label="Inspect full case study"
                      onNavigate={onNavigate}
                    />
                  )}
                </div>
              </aside>
            </div>
          </article>
        ))}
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
 * 08 · TECHNICAL INSIGHTS VIEW (/insights, /insights/:slug) — High-Craft Light Mode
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
      relatedEvidenceUrl: '/projects',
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
    onNavigate(`/insights/${slug}`);
  };

  if (activeArticle) {
    return (
      <div className="bg-[#F8FAFC] text-[#0F172A]">
        <section className="bg-[#F8FAFC] text-[#0F172A] border-b border-[#E2E8F0]">
          <div className="mx-auto max-w-4xl px-4 py-12 sm:px-6 lg:px-8">
            <a
              href="/insights"
              onClick={(e) => handleLink(e, '/insights')}
              className="font-mono text-xs font-semibold uppercase tracking-wider text-[#1D4ED8] hover:underline"
            >
              ← All Technical Insights
            </a>
            <p className="mt-3 font-mono text-xs uppercase tracking-wider text-[#475569]">
              {activeArticle.kicker} · {activeArticle.publishedDate} · {activeArticle.readingTime}
            </p>
            <h1 className="mt-2 font-serif text-3xl sm:text-4xl font-semibold text-[#0F172A] leading-tight">
              {activeArticle.title}
            </h1>
            <p className="mt-4 text-base sm:text-lg text-[#475569] leading-relaxed">
              {activeArticle.summary}
            </p>
          </div>
        </section>

        <div className="mx-auto max-w-4xl px-4 py-12 sm:px-6 lg:px-8">
          <article className="bg-white border border-[#E2E8F0] p-6 sm:p-10 shadow-sm">
            <div className="border border-[#1D4ED8]/30 bg-[#F8FAFC] p-5 mb-8">
              <p className="font-mono text-xs font-semibold uppercase tracking-wider text-[#1D4ED8]">
                Core Engineering Takeaway
              </p>
              <p className="mt-1.5 text-sm sm:text-base font-medium text-[#0F172A]">
                {activeArticle.keyTakeaway}
              </p>
            </div>

            <div className="space-y-8 book-measure">
              {activeArticle.sections.map((sec, idx) => (
                <section key={idx}>
                  <h2 className="font-serif text-2xl font-semibold text-[#0F172A]">
                    {sec.heading}
                  </h2>
                  <div className="mt-3 space-y-4 text-base text-[#334155] leading-relaxed">
                    {sec.paragraphs.map((p, pIdx) => (
                      <p key={pIdx}>{p}</p>
                    ))}
                  </div>
                </section>
              ))}
            </div>

            <div className="mt-10 pt-6 border-t border-[#E2E8F0] flex flex-wrap items-center justify-between gap-4">
              <CheckingEndpointLink
                href={activeArticle.relatedEvidenceUrl}
                label={activeArticle.relatedEvidenceLabel}
                onNavigate={onNavigate}
              />
              <a
                href="/insights"
                onClick={(e) => handleLink(e, '/insights')}
                className="btn-secondary text-xs"
              >
                Back to All Insights
              </a>
            </div>
          </article>
        </div>
      </div>
    );
  }

  return (
    <div className="bg-[#F8FAFC] text-[#0F172A]">
      <section className="bg-[#F8FAFC] text-[#0F172A] border-b border-[#E2E8F0]">
        <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8">
          <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6">
            <div>
              <p className="font-mono text-xs font-semibold uppercase tracking-[0.16em] text-[#475569]">
                08 · Technical Insights &amp; Engineering Notes
              </p>
              <h1 className="mt-2 font-serif text-3xl sm:text-5xl font-semibold text-[#0F172A]">
                Writing on AI Verification, Cybersecurity Labs &amp; Systems Reliability
              </h1>
              <p className="mt-3 max-w-3xl text-base sm:text-lg text-[#475569] leading-relaxed">
                Short, evidence-backed articles drawn directly from building PostForge AI, completing Cisco Packet Tracer and Docker diagnostic labs, and authoring The Foundations of Modern AI.
              </p>
            </div>
            <button
              type="button"
              onClick={() => setShowPublishModal((prev) => !prev)}
              className="btn-primary text-xs px-4 py-2.5 self-start lg:self-auto shrink-0"
            >
              {showPublishModal ? 'Close Article Studio' : '+ Publish Technical Insight'}
            </button>
          </div>
        </div>
      </section>

      <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8 space-y-10">
        {showPublishModal && (
          <section className="bg-white border border-[#1D4ED8] p-6 sm:p-8 shadow-sm">
            <h2 className="font-serif text-2xl font-semibold text-[#0F172A]">
              Publish New Technical Insight (Live Browser Studio)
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
                    className="w-full bg-[#F8FAFC] border border-[#CBD5E1] px-3 py-2 text-sm text-[#0F172A]"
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
                    className="w-full bg-[#F8FAFC] border border-[#CBD5E1] px-3 py-2 text-sm text-[#0F172A]"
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
                  className="w-full bg-[#F8FAFC] border border-[#CBD5E1] px-3 py-2 text-sm text-[#0F172A]"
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
                    className="w-full bg-[#F8FAFC] border border-[#CBD5E1] px-3 py-2 text-sm text-[#0F172A]"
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
                    className="w-full bg-[#F8FAFC] border border-[#CBD5E1] px-3 py-2 text-sm text-[#0F172A]"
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
                  className="w-full bg-[#F8FAFC] border border-[#CBD5E1] p-3 text-sm text-[#0F172A]"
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

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {insights.map((article) => (
            <article
              key={article.slug}
              className="bg-white border border-[#E2E8F0] p-6 sm:p-8 flex flex-col justify-between hover:border-[#1D4ED8] transition-colors shadow-[0_1px_3px_rgba(15,23,42,0.03)]"
            >
              <div>
                <div className="flex items-center justify-between font-mono text-xs font-semibold text-[#1D4ED8]">
                  <span>{article.category}</span>
                  <span className="text-[#475569]">{article.publishedDate} · {article.readingTime}</span>
                </div>
                <h2 className="mt-2 font-serif text-2xl font-semibold text-[#0F172A]">
                  <a
                    href={`/insights/${article.slug}`}
                    onClick={(e) => handleLink(e, `/insights/${article.slug}`)}
                    className="hover:text-[#1D4ED8] transition-colors"
                  >
                    {article.title}
                  </a>
                </h2>
                <p className="mt-3 text-sm text-[#475569] leading-relaxed">
                  {article.summary}
                </p>
                <div className="mt-4 border-t border-[#E2E8F0] pt-3 text-xs text-[#334155]">
                  <strong className="text-[#475569] font-mono uppercase">Takeaway:</strong>{' '}
                  {article.keyTakeaway}
                </div>
              </div>

              <div className="mt-6 pt-4 border-t border-[#E2E8F0] flex flex-wrap items-center justify-between gap-3">
                <a
                  href={`/insights/${article.slug}`}
                  onClick={(e) => handleLink(e, `/insights/${article.slug}`)}
                  className="btn-primary text-xs px-3.5 py-2"
                >
                  Read Article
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
