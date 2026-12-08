import React, { useState } from 'react';
import {
  resolveCvVersion,
  profileData,
  CvVersion
} from '../utils/portfolio';
import { CvRoleCategory } from '../content/cvs';
import { usePortfolioStudioStore } from '../utils/liveTelemetry';
import { CheckingEndpointLink } from './BrandMark';

interface CvCentreViewProps {
  selectedCvId?: string;
  textOnly?: boolean;
  onNavigate: (path: string) => void;
}

const ROLE_CATEGORIES: CvRoleCategory[] = [
  'IT Support and Service Desk',
  'Cybersecurity',
  'Apprenticeships',
  'AI and Technology'
];

export const CvCentreView: React.FC<CvCentreViewProps> = ({
  selectedCvId,
  textOnly = false,
  onNavigate
}) => {
  const { cvs, updateCv, hasCustomEdits, resetToBaseline } = usePortfolioStudioStore();
  const activeCvs = cvs.filter((c) => !c.archived);

  // Resolve requested ID against baseline or live studio CVs
  const baselineResolved = selectedCvId
    ? resolveCvVersion(selectedCvId)
    : {
        cv: activeCvs[0],
        redirectedFromLegacy: false,
        recommendedReplacement: undefined
      };

  const resolvedId = baselineResolved.cv?.id || activeCvs[0]?.id;
  const activeCv: CvVersion =
    cvs.find((c) => c.id === resolvedId) || activeCvs[0];

  // Live Studio Editor State
  const [studioEditOpen, setStudioEditOpen] = useState(false);
  const [draftStatement, setDraftStatement] = useState(activeCv.profileStatement);
  const [draftSkillsText, setDraftSkillsText] = useState(activeCv.coreSkills.join(', '));
  const [draftAvailability, setDraftAvailability] = useState(activeCv.availabilityNote);
  const [newExpTitle, setNewExpTitle] = useState('');
  const [newExpOrg, setNewExpOrg] = useState('');
  const [newExpPeriod, setNewExpPeriod] = useState('2027');
  const [newExpBullet, setNewExpBullet] = useState('');
  const [exportedJsonCopied, setExportedJsonCopied] = useState(false);

  const openEditorForCurrentCv = () => {
    setDraftStatement(activeCv.profileStatement);
    setDraftSkillsText(activeCv.coreSkills.join(', '));
    setDraftAvailability(activeCv.availabilityNote);
    setStudioEditOpen((prev) => !prev);
  };

  const handleSaveCvChanges = (e: React.FormEvent) => {
    e.preventDefault();
    const updatedSkills = draftSkillsText
      .split(',')
      .map((s) => s.trim())
      .filter(Boolean);

    const updatedExperience = [...activeCv.experience];
    if (newExpTitle.trim() && newExpOrg.trim()) {
      updatedExperience.unshift({
        title: newExpTitle.trim(),
        organisation: newExpOrg.trim(),
        period: newExpPeriod.trim() || '2027',
        bullets: [
          newExpBullet.trim() ||
            'Delivered verified engineering and operational outcomes.'
        ]
      });
    }

    updateCv(activeCv.id, (prev) => ({
      ...prev,
      lastUpdated: 'Dec 2026 (Live Studio)',
      profileStatement: draftStatement.trim() || prev.profileStatement,
      coreSkills: updatedSkills.length > 0 ? updatedSkills : prev.coreSkills,
      availabilityNote: draftAvailability.trim() || prev.availabilityNote,
      experience: updatedExperience
    }));

    setNewExpTitle('');
    setNewExpOrg('');
    setNewExpBullet('');
    setStudioEditOpen(false);
  };

  const handleCopyCvJson = () => {
    if (navigator.clipboard) {
      navigator.clipboard
        .writeText(JSON.stringify(activeCv, null, 2))
        .catch(() => {});
    }
    setExportedJsonCopied(true);
    setTimeout(() => setExportedJsonCopied(false), 2500);
  };

  const handleLink = (e: React.MouseEvent<HTMLAnchorElement>, path: string) => {
    e.preventDefault();
    onNavigate(path);
  };

  const handlePrint = () => {
    window.print();
  };

  const toggleTextOnlyPath = textOnly
    ? `/cv/${activeCv.id}`
    : `/cv/${activeCv.id}?format=text`;

  return (
    <div className="bg-[#FAF8F5] text-[#0F172A]">
      {/* Cohesive Deep Midnight Navy, Warm Gold & Electric Azure Masthead (hidden when printing) */}
      <section
        aria-labelledby="cv-centre-heading"
        className="no-print relative overflow-hidden bg-[#050914] text-white border-b border-white/10"
      >
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 overflow-hidden"
        >
          <div className="absolute -top-24 right-1/4 w-[820px] h-[400px] rounded-full bg-[radial-gradient(ellipse_at_center,rgba(56,189,248,0.14)_0%,rgba(229,169,60,0.08)_45%,transparent_75%)]" />
        </div>

        <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 sm:py-16">
          <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6">
            <div>
              <p className="font-mono text-xs font-semibold uppercase tracking-[0.15em] text-[#F5C156]">
                Career &amp; Dynamic CV Studio · 2026–2036 Architecture
              </p>
              <h1
                id="cv-centre-heading"
                className="mt-2 font-serif font-bold text-3xl sm:text-5xl text-white tracking-tight"
              >
                Role-Specific CVs &amp; Verified <span className="text-[#38BDF8]">Evidence</span>
              </h1>
              <p className="mt-3 text-base sm:text-lg text-slate-300 max-w-3xl leading-relaxed">
                Select any role-specific CV below to inspect verified evidence, switch to plain-text ATS format, print a clean A4 PDF, or open the Live CV Studio to edit profile statements, skills, and experience directly in the browser.
              </p>
            </div>
            <div className="flex flex-wrap items-center gap-3 shrink-0">
              <button
                type="button"
                onClick={openEditorForCurrentCv}
                className="btn-gold-launch text-xs px-5 py-2.5 min-h-[44px]"
              >
                {studioEditOpen ? 'Close Live CV Studio' : 'Edit Active CV in Live Studio'}
              </button>
              {hasCustomEdits && (
                <button
                  type="button"
                  onClick={resetToBaseline}
                  className="px-4 py-2.5 rounded-full border border-white/25 text-xs font-semibold text-white hover:bg-white/10 transition-colors cursor-pointer"
                >
                  Reset to Verified Baseline
                </button>
              )}
            </div>
          </div>
        </div>
      </section>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 sm:py-14">
        <section className="no-print pb-10 border-b border-[#E2E8F0]">

          {/* Live CV Studio Editor Drawer */}
          {studioEditOpen && (
            <div className="mb-8 bg-white border border-[#1D4ED8] p-6 sm:p-8 shadow-sm">
              <div className="flex flex-wrap items-center justify-between gap-2 pb-4 border-b border-[#E2E8F0]">
                <div>
                  <span className="font-mono text-xs font-semibold uppercase tracking-wider text-[#1D4ED8]">
                    Live Browser CV Studio · Persisted in LocalStorage
                  </span>
                  <h2 className="mt-1 font-serif text-2xl font-semibold text-[#0F172A]">
                    Editing: {activeCv.title}
                  </h2>
                </div>
                <button
                  type="button"
                  onClick={handleCopyCvJson}
                  className="btn-secondary text-xs px-3 py-1.5"
                >
                  {exportedJsonCopied ? '✓ Copied CV JSON' : 'Export CV as JSON'}
                </button>
              </div>

              <form onSubmit={handleSaveCvChanges} className="mt-5 space-y-4">
                <div>
                  <label className="block font-mono text-xs font-semibold text-[#1D4ED8] mb-1">
                    Executive Profile Statement
                  </label>
                  <textarea
                    rows={3}
                    value={draftStatement}
                    onChange={(e) => setDraftStatement(e.target.value)}
                    className="w-full bg-[#F8FAFC] border border-[#CBD5E1] p-3 text-sm text-[#0F172A]"
                  />
                </div>

                <div>
                  <label className="block font-mono text-xs font-semibold text-[#1D4ED8] mb-1">
                    Core Technical Capabilities (Comma-separated)
                  </label>
                  <textarea
                    rows={2}
                    value={draftSkillsText}
                    onChange={(e) => setDraftSkillsText(e.target.value)}
                    className="w-full bg-[#F8FAFC] border border-[#CBD5E1] p-3 text-sm text-[#0F172A]"
                  />
                </div>

                <div>
                  <label className="block font-mono text-xs font-semibold text-[#1D4ED8] mb-1">
                    Availability &amp; Right-to-Work Note
                  </label>
                  <input
                    type="text"
                    value={draftAvailability}
                    onChange={(e) => setDraftAvailability(e.target.value)}
                    className="w-full bg-[#F8FAFC] border border-[#CBD5E1] px-3 py-2 text-sm text-[#0F172A]"
                  />
                </div>

                <div className="pt-4 border-t border-[#E2E8F0]">
                  <p className="font-mono text-xs font-semibold uppercase tracking-wider text-[#475569] mb-3">
                    Optional: Prepend New Role / Project Entry to This CV
                  </p>
                  <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                    <input
                      type="text"
                      value={newExpTitle}
                      onChange={(e) => setNewExpTitle(e.target.value)}
                      placeholder="Role Title (e.g. Junior SOC Analyst)"
                      className="bg-[#F8FAFC] border border-[#CBD5E1] px-3 py-2 text-xs text-[#0F172A]"
                    />
                    <input
                      type="text"
                      value={newExpOrg}
                      onChange={(e) => setNewExpOrg(e.target.value)}
                      placeholder="Organisation"
                      className="bg-[#F8FAFC] border border-[#CBD5E1] px-3 py-2 text-xs text-[#0F172A]"
                    />
                    <input
                      type="text"
                      value={newExpPeriod}
                      onChange={(e) => setNewExpPeriod(e.target.value)}
                      placeholder="Period (e.g. 2027 – Present)"
                      className="bg-[#F8FAFC] border border-[#CBD5E1] px-3 py-2 text-xs text-[#0F172A]"
                    />
                  </div>
                  <input
                    type="text"
                    value={newExpBullet}
                    onChange={(e) => setNewExpBullet(e.target.value)}
                    placeholder="Key evidence-backed achievement bullet..."
                    className="mt-3 w-full bg-[#F8FAFC] border border-[#CBD5E1] px-3 py-2 text-xs text-[#0F172A]"
                  />
                </div>

                <div className="flex items-center gap-3 pt-2">
                  <button type="submit" className="btn-primary text-xs px-5 py-2.5">
                    Save Changes to Active CV
                  </button>
                  <button
                    type="button"
                    onClick={() => setStudioEditOpen(false)}
                    className="btn-secondary text-xs px-4 py-2.5"
                  >
                    Cancel
                  </button>
                </div>
              </form>
            </div>
          )}

          {/* Organised by the 4 required role categories */}
          <div className="mt-8 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
            {ROLE_CATEGORIES.map((category) => {
              const cvForCategory = activeCvs.find((c) => c.roleCategory === category);
              if (!cvForCategory) return null;
              const isSelected = activeCv.id === cvForCategory.id;

              return (
                <div
                  key={category}
                  className={`p-5 flex flex-col justify-between border transition-colors ${
                    isSelected
                      ? 'bg-white text-[#0F172A] border-[#1D4ED8] ring-1 ring-[#1D4ED8] shadow-sm'
                      : 'bg-white text-[#475569] border-[#E2E8F0] hover:border-[#94A3B8]'
                  }`}
                >
                  <div>
                    <div className="flex items-center justify-between gap-2">
                      <span
                        className={`font-mono text-xs font-semibold tracking-wide ${
                          isSelected ? 'text-[#1D4ED8]' : 'text-[#475569]'
                        }`}
                      >
                        {category}
                      </span>
                      <span className="text-xs font-mono text-[#64748B]">
                        {cvForCategory.lastUpdated}
                      </span>
                    </div>
                    <h2 className="mt-2 font-serif font-semibold text-lg leading-snug text-[#0F172A]">
                      {cvForCategory.title.replace('Raihan Patel — ', '')}
                    </h2>
                    <p className="mt-2 text-xs leading-relaxed text-[#475569]">
                      {cvForCategory.focusSummary}
                    </p>
                  </div>

                  <div className="mt-5 pt-3 border-t border-[#E2E8F0] flex items-center justify-between gap-2">
                    <a
                      href={`/cv/${cvForCategory.id}${textOnly ? '?format=text' : ''}`}
                      onClick={(e) =>
                        handleLink(
                          e,
                          `/cv/${cvForCategory.id}${textOnly ? '?format=text' : ''}`
                        )
                      }
                      aria-current={isSelected ? 'true' : undefined}
                      className={`text-xs font-mono uppercase tracking-wider min-h-[36px] inline-flex items-center ${
                        isSelected ? 'text-[#1D4ED8] font-semibold' : 'text-[#0F172A] hover:text-[#1D4ED8]'
                      }`}
                    >
                      {isSelected ? '● Active CV' : 'Switch to this CV →'}
                    </a>
                  </div>
                </div>
              );
            })}
          </div>
        </section>

        {/* Legacy shortcut resolution notice */}
        {baselineResolved.redirectedFromLegacy && (
          <div
            role="status"
            className="no-print mt-8 bg-white border border-[#475569]/40 p-4 text-xs text-[#0F172A]"
          >
            Resolved permanent role shortcut{' '}
            <span className="font-mono font-semibold text-[#1D4ED8]">/cv/{selectedCvId}</span> to
            current version:{' '}
            <span className="font-mono font-semibold text-[#1D4ED8]">{activeCv.id}</span> (updated{' '}
            {activeCv.lastUpdated}).
          </div>
        )}

        {/* Main CV Display + The Checking Margin */}
        <section aria-labelledby="active-cv-heading" className="mt-10">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-start">
            {/* Primary Column: Accessible HTML CV or Text-Only CV */}
            <div className="lg:col-span-8">
              {textOnly ? (
                <article
                  aria-label={`${activeCv.title} (Text-only format)`}
                  className="bg-white border border-[#E2E8F0] p-6 sm:p-10 font-mono text-sm leading-relaxed text-[#0F172A] shadow-sm"
                >
                  <div className="no-print mb-6 pb-4 border-b border-[#E2E8F0] flex flex-wrap items-center justify-between gap-3 font-sans">
                    <span className="text-xs font-mono uppercase tracking-wider text-[#475569]">
                      Text-Only ATS Mode (Link labels alone carry evidence meaning without SVG marks)
                    </span>
                    <a
                      href={`/cv/${activeCv.id}`}
                      onClick={(e) => handleLink(e, `/cv/${activeCv.id}`)}
                      className="text-xs font-mono font-semibold text-[#1D4ED8] hover:underline"
                    >
                      Switch to styled editorial CV →
                    </a>
                  </div>

                  <header className="pb-6 border-b border-[#E2E8F0]">
                    <h2
                      id="active-cv-heading"
                      className="text-xl sm:text-2xl font-bold text-[#0F172A]"
                    >
                      {profileData.publicBrandName}
                    </h2>
                    <p className="mt-1 text-[#475569]">
                      {activeCv.roleCategory} · Version ID: {activeCv.id} · Updated:{' '}
                      {activeCv.lastUpdated}
                    </p>
                    <p className="mt-1 text-[#475569]">
                      Location: {profileData.location} · Email: {profileData.approvedEmail}
                    </p>
                    <p className="mt-1 text-[#475569]">
                      Portfolio: /for/{activeCv.routeId} · GitHub:
                      https://github.com/SalamCircle/postforge-ai
                    </p>
                  </header>

                  <section className="mt-6">
                    <h3 className="font-bold uppercase tracking-wider text-xs text-[#1D4ED8]">
                      Profile
                    </h3>
                    <p className="mt-2 text-[#0F172A]">{activeCv.profileStatement}</p>
                  </section>

                  <section className="mt-6">
                    <h3 className="font-bold uppercase tracking-wider text-xs text-[#1D4ED8]">
                      Core Technical &amp; Professional Skills
                    </h3>
                    <p className="mt-2 text-[#0F172A]">{activeCv.coreSkills.join(' · ')}</p>
                  </section>

                  <section className="mt-6">
                    <h3 className="font-bold uppercase tracking-wider text-xs text-[#1D4ED8]">
                      Projects &amp; Experience
                    </h3>
                    <div className="mt-3 space-y-5">
                      {activeCv.experience.map((exp, idx) => (
                        <div key={idx}>
                          <p className="font-bold text-[#0F172A]">
                            {exp.title} — {exp.organisation} ({exp.period})
                          </p>
                          <ul className="mt-1.5 space-y-1 list-disc pl-5 text-[#475569]">
                            {exp.bullets.map((b, bIdx) => (
                              <li key={bIdx}>{b}</li>
                            ))}
                          </ul>
                          {exp.evidenceLabel && exp.evidenceUrl && (
                            <div className="mt-1.5">
                              <CheckingEndpointLink
                                label={`Evidence: ${exp.evidenceLabel}`}
                                href={exp.evidenceUrl}
                                external={exp.evidenceUrl.startsWith('http')}
                                isTextOnlyCv={true}
                                onNavigate={onNavigate}
                              />
                            </div>
                          )}
                        </div>
                      ))}
                    </div>
                  </section>

                  <section className="mt-6">
                    <h3 className="font-bold uppercase tracking-wider text-xs text-[#1D4ED8]">
                      Education &amp; Qualifications
                    </h3>
                    <div className="mt-3 space-y-4">
                      {activeCv.education.map((edu, idx) => (
                        <div key={idx}>
                          <p className="font-bold text-[#0F172A]">
                            {edu.qualification} — {edu.institution} ({edu.period})
                          </p>
                          <p className="mt-0.5 text-[#475569]">{edu.details}</p>
                        </div>
                      ))}
                    </div>
                  </section>

                  <section className="mt-6 pt-4 border-t border-[#E2E8F0]">
                    <h3 className="font-bold uppercase tracking-wider text-xs text-[#1D4ED8]">
                      Availability &amp; Right to Work
                    </h3>
                    <p className="mt-1 text-[#0F172A]">{activeCv.availabilityNote}</p>
                  </section>
                </article>
              ) : (
                /* Styled Editorial HTML CV (High-Craft Crisp Paper in browser, prints black-on-white A4 via @media print) */
                <article
                  aria-labelledby="active-cv-heading"
                  className="editorial-panel bg-white border border-[#E2E8F0] p-6 sm:p-10 text-[#0F172A] shadow-sm"
                >
                  {/* CV Document Masthead */}
                  <header className="pb-6 border-b-2 border-[#1D4ED8]">
                    <div className="flex flex-wrap items-baseline justify-between gap-2">
                      <span className="font-mono text-xs font-semibold uppercase tracking-wider text-[#1D4ED8]">
                        {activeCv.roleCategory} CV
                      </span>
                      <span className="text-xs font-mono text-[#64748B]">
                        Version {activeCv.id} · Updated {activeCv.lastUpdated}
                      </span>
                    </div>

                    <h2
                      id="active-cv-heading"
                      className="mt-2 font-serif font-semibold text-3xl sm:text-4xl text-[#0F172A] tracking-tight"
                    >
                      {profileData.publicBrandName}
                    </h2>

                    <p className="mt-2 text-base font-medium text-[#475569]">
                      {activeCv.title.replace('Raihan Patel — ', '')}
                    </p>

                    <div className="mt-4 flex flex-wrap items-center gap-x-6 gap-y-2 text-sm text-[#475569]">
                      <span>
                        <strong className="text-[#0F172A]">Location:</strong> {profileData.location}
                      </span>
                      <span>
                        <strong className="text-[#0F172A]">Email:</strong>{' '}
                        <a
                          href={`mailto:${profileData.approvedEmail}`}
                          className="font-mono font-medium text-[#1D4ED8] hover:underline"
                        >
                          {profileData.approvedEmail}
                        </a>
                      </span>
                      <span>
                        <strong className="text-[#0F172A]">GitHub:</strong>{' '}
                        <a
                          href="https://github.com/SalamCircle/postforge-ai"
                          target="_blank"
                          rel="noopener noreferrer"
                          className="font-mono font-medium text-[#1D4ED8] hover:underline"
                        >
                          github.com/SalamCircle/postforge-ai
                        </a>
                      </span>
                    </div>
                  </header>

                  {/* Profile Summary */}
                  <section aria-labelledby="cv-profile-heading" className="mt-7">
                    <h3
                      id="cv-profile-heading"
                      className="font-mono text-xs font-semibold tracking-wider uppercase text-[#475569]"
                    >
                      Executive Profile
                    </h3>
                    <p className="mt-2.5 text-base sm:text-lg text-[#0F172A] leading-relaxed">
                      {activeCv.profileStatement}
                    </p>
                  </section>

                  {/* Core Skills Grid */}
                  <section
                    aria-labelledby="cv-skills-heading"
                    className="mt-8 pt-6 border-t border-[#E2E8F0]"
                  >
                    <h3
                      id="cv-skills-heading"
                      className="font-mono text-xs font-semibold tracking-wider uppercase text-[#475569]"
                    >
                      Technical &amp; Operational Capabilities
                    </h3>
                    <ul className="mt-3 grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-x-6 gap-y-2.5 text-sm font-medium text-[#0F172A]">
                      {activeCv.coreSkills.map((skill) => (
                        <li key={skill} className="flex items-center gap-2.5">
                          <span
                            className="w-1.5 h-1.5 bg-[#1D4ED8] shrink-0"
                            aria-hidden="true"
                          />
                          <span>{skill}</span>
                        </li>
                      ))}
                    </ul>
                  </section>

                  {/* Projects & Work Experience */}
                  <section
                    aria-labelledby="cv-experience-heading"
                    className="mt-8 pt-6 border-t border-[#E2E8F0]"
                  >
                    <h3
                      id="cv-experience-heading"
                      className="font-mono text-xs font-semibold tracking-wider uppercase text-[#475569]"
                    >
                      Projects &amp; Experience
                    </h3>

                    <div className="mt-4 space-y-7">
                      {activeCv.experience.map((exp, idx) => (
                        <div
                          key={idx}
                          className={
                            idx > 0 ? 'pt-6 border-t border-[#E2E8F0]' : ''
                          }
                        >
                          <div className="flex flex-wrap items-baseline justify-between gap-2">
                            <h4 className="font-serif font-semibold text-xl text-[#0F172A]">
                              {exp.title}{' '}
                              <span className="font-normal text-[#475569]">
                                · {exp.organisation}
                              </span>
                            </h4>
                            <span className="text-xs font-mono font-semibold text-[#1D4ED8]">
                              {exp.period}
                            </span>
                          </div>

                          <ul className="mt-3 space-y-2 text-sm sm:text-base text-[#334155]">
                            {exp.bullets.map((bullet, bIdx) => (
                              <li key={bIdx} className="flex items-start gap-2.5">
                                <span
                                  className="text-[#475569] font-bold mt-0.5"
                                  aria-hidden="true"
                                >
                                  •
                                </span>
                                <span>{bullet}</span>
                              </li>
                            ))}
                          </ul>

                          {exp.evidenceLabel && exp.evidenceUrl && (
                            <div className="no-print mt-3 pt-2">
                              <CheckingEndpointLink
                                label={exp.evidenceLabel}
                                href={exp.evidenceUrl}
                                external={exp.evidenceUrl.startsWith('http')}
                                onNavigate={onNavigate}
                              />
                            </div>
                          )}
                        </div>
                      ))}
                    </div>
                  </section>

                  {/* Education & Qualifications */}
                  <section
                    aria-labelledby="cv-education-heading"
                    className="mt-8 pt-6 border-t border-[#E2E8F0]"
                  >
                    <h3
                      id="cv-education-heading"
                      className="font-mono text-xs font-semibold tracking-wider uppercase text-[#475569]"
                    >
                      Education &amp; Qualifications
                    </h3>

                    <div className="mt-4 space-y-5">
                      {activeCv.education.map((edu, idx) => (
                        <div key={idx}>
                          <div className="flex flex-wrap items-baseline justify-between gap-2">
                            <h4 className="font-serif font-semibold text-lg text-[#0F172A]">
                              {edu.qualification}
                            </h4>
                            <span className="text-xs font-mono font-semibold text-[#1D4ED8]">
                              {edu.period}
                            </span>
                          </div>
                          <p className="text-sm font-medium text-[#475569]">
                            {edu.institution}
                          </p>
                          <p className="mt-1 text-sm sm:text-base text-[#475569]">{edu.details}</p>
                        </div>
                      ))}
                    </div>
                  </section>

                  {/* Availability & Right to Work */}
                  <section
                    aria-labelledby="cv-availability-heading"
                    className="mt-8 pt-6 border-t border-[#E2E8F0]"
                  >
                    <h3
                      id="cv-availability-heading"
                      className="font-mono text-xs font-semibold tracking-wider uppercase text-[#475569]"
                    >
                      Availability &amp; Right to Work
                    </h3>
                    <p className="mt-2 text-sm sm:text-base text-[#0F172A]">
                      {activeCv.availabilityNote}
                    </p>
                  </section>
                </article>
              )}
            </div>

            {/* Right Column: The Checking Margin for CV Pages */}
            <aside
              aria-label="CV version details and actions"
              className="no-print lg:col-span-4 space-y-6"
            >
              <div className="bg-white border border-[#E2E8F0] p-6 shadow-sm">
                <div>
                  <p className="font-mono text-xs font-semibold uppercase tracking-wider text-[#1D4ED8]">
                    CV Version &amp; Export Controls
                  </p>
                  <p className="mt-2 font-serif text-lg font-semibold text-[#0F172A]">
                    {activeCv.title}
                  </p>
                  <dl className="mt-3 space-y-1.5 text-xs text-[#475569]">
                    <div className="flex justify-between gap-2">
                      <dt className="font-semibold text-[#0F172A]">Version ID:</dt>
                      <dd className="font-mono text-[#1D4ED8]">{activeCv.id}</dd>
                    </div>
                    <div className="flex justify-between gap-2">
                      <dt className="font-semibold text-[#0F172A]">Last updated:</dt>
                      <dd className="font-mono">{activeCv.lastUpdated}</dd>
                    </div>
                    <div className="flex justify-between gap-2">
                      <dt className="font-semibold text-[#0F172A]">Permanent URL:</dt>
                      <dd className="font-mono">/cv/{activeCv.id}</dd>
                    </div>
                  </dl>
                </div>

                {/* Primary Print / Save as PDF & Interview Actions */}
                <div className="mt-6 flex flex-col gap-3">
                  <button
                    type="button"
                    onClick={handlePrint}
                    className="btn-primary w-full text-sm"
                  >
                    Print or Save A4 PDF
                  </button>

                  <button
                    type="button"
                    onClick={openEditorForCurrentCv}
                    className="btn-secondary w-full text-xs"
                  >
                    {studioEditOpen ? 'Close Live Studio Editor' : 'Customize / Edit This CV Live'}
                  </button>

                  <a
                    href={toggleTextOnlyPath}
                    onClick={(e) => handleLink(e, toggleTextOnlyPath)}
                    className="btn-secondary w-full text-xs"
                  >
                    {textOnly
                      ? 'Switch to Styled Editorial CV'
                      : 'Switch to Plain-Text ATS Format'}
                  </a>

                  <a
                    href={`/hire?role=${encodeURIComponent(activeCv.roleCategory)}`}
                    onClick={(e) =>
                      handleLink(
                        e,
                        `/hire?role=${encodeURIComponent(activeCv.roleCategory)}`
                      )
                    }
                    className="btn-secondary w-full text-xs"
                  >
                    Invite Raihan to Interview for This Role
                  </a>
                </div>
              </div>

              {/* Matching Employer Route Link */}
              <div className="bg-white border border-[#E2E8F0] p-6 shadow-sm">
                <p className="font-mono text-xs font-semibold uppercase tracking-wider text-[#475569]">
                  Matching Evidence Route
                </p>
                <p className="mt-2 text-sm text-[#475569]">
                  Inspect the interactive projects, live GitHub commits, and academic labs that verify every line of this CV.
                </p>
                <div className="mt-4">
                  <CheckingEndpointLink
                    label={`Open /for/${activeCv.routeId} employer evidence view`}
                    href={`/for/${activeCv.routeId}`}
                    onNavigate={onNavigate}
                  />
                </div>
              </div>
            </aside>
          </div>
        </section>
      </div>
    </div>
  );
};
