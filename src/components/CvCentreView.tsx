import React from 'react';
import {
  cvLibrary,
  resolveCvVersion,
  profileData,
  CvVersion
} from '../utils/portfolio';
import { CvRoleCategory } from '../content/cvs';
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
  const activeCvs = cvLibrary.filter((c) => !c.archived);
  const archivedCvs = cvLibrary.filter((c) => c.archived);

  const resolved = selectedCvId
    ? resolveCvVersion(selectedCvId)
    : {
        cv: activeCvs[0],
        redirectedFromLegacy: false,
        recommendedReplacement: undefined
      };

  const activeCv: CvVersion = resolved.cv || activeCvs[0];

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
    <div className="max-w-[1200px] mx-auto px-4 sm:px-6 lg:px-8 py-10 sm:py-14">
      {/* Top Header & Role Directory (hidden when printing so printed CV starts cleanly with Raihan Patel) */}
      <section
        aria-labelledby="cv-centre-heading"
        className="no-print pb-10 border-b border-[#192D32]/20"
      >
        <p className="text-xs font-bold tracking-wide text-[#934825]">
          CV Library &amp; Role-Specific Summaries (2026–2031)
        </p>
        <h1
          id="cv-centre-heading"
          className="mt-2 font-serif-editorial font-bold text-3xl sm:text-5xl text-[#192D32] tracking-tight"
        >
          CV Centre
        </h1>
        <p className="mt-3 text-lg text-[#192D32] book-measure">
          Choose the CV version tailored to the role you are hiring for. Each version provides an accessible HTML summary, a clean browser print layout, a text-only mode for applicant tracking or plain-text copying, and permanent versioned URLs.
        </p>

        {/* Organised by the 4 required role categories */}
        <div className="mt-8 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
          {ROLE_CATEGORIES.map((category) => {
            const cvForCategory = activeCvs.find((c) => c.roleCategory === category);
            if (!cvForCategory) return null;
            const isSelected = activeCv.id === cvForCategory.id;

            return (
              <div
                key={category}
                className={`editorial-panel p-5 flex flex-col justify-between transition-colors ${
                  isSelected
                    ? 'bg-[#192D32] text-[#F7F3E8] border-[#192D32]'
                    : 'bg-[#F7F3E8] text-[#192D32]'
                }`}
              >
                <div>
                  <div className="flex items-center justify-between gap-2">
                    <span
                      className={`text-xs font-bold tracking-wide ${
                        isSelected ? 'text-[#E89A74]' : 'text-[#934825]'
                      }`}
                    >
                      {category}
                    </span>
                    <span
                      className={`text-xs font-mono-tech ${
                        isSelected ? 'text-[#D6D0BE]' : 'text-[#3A4F54]'
                      }`}
                    >
                      {cvForCategory.lastUpdated}
                    </span>
                  </div>
                  <h2
                    className={`mt-2 font-serif-editorial font-bold text-lg leading-snug ${
                      isSelected ? 'text-[#F7F3E8]' : 'text-[#192D32]'
                    }`}
                  >
                    {cvForCategory.title.replace('Raihan Patel — ', '')}
                  </h2>
                  <p
                    className={`mt-2 text-sm leading-relaxed ${
                      isSelected ? 'text-[#E5DFCE]' : 'text-[#3A4F54]'
                    }`}
                  >
                    {cvForCategory.focusSummary}
                  </p>
                </div>

                <div className="mt-5 pt-3 border-t border-current/15 flex items-center justify-between gap-2">
                  <a
                    href={`/cv/${cvForCategory.id}${textOnly ? '?format=text' : ''}`}
                    onClick={(e) =>
                      handleLink(
                        e,
                        `/cv/${cvForCategory.id}${textOnly ? '?format=text' : ''}`
                      )
                    }
                    aria-current={isSelected ? 'true' : undefined}
                    className={`text-sm font-semibold min-h-[36px] inline-flex items-center ${
                      isSelected ? 'editorial-link-on-ink' : 'editorial-link'
                    }`}
                  >
                    {isSelected ? 'Currently viewing' : 'Inspect this CV →'}
                  </a>
                </div>
              </div>
            );
          })}
        </div>
      </section>

      {/* Legacy redirect or Archived CV Notice */}
      {(resolved.redirectedFromLegacy || activeCv.archived) && (
        <div
          role="status"
          className="no-print mt-8 editorial-panel-tinted p-5 border-l-4 border-l-[#934825]"
        >
          {activeCv.archived ? (
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
              <div>
                <p className="text-xs font-bold tracking-wide text-[#934825]">
                  Archived CV Snapshot Preserved ({activeCv.id})
                </p>
                <p className="mt-1 text-sm text-[#192D32]">
                  You are viewing an older CV snapshot ({activeCv.lastUpdated}) kept online so previously shared links remain valid.
                </p>
              </div>
              {resolved.recommendedReplacement && (
                <a
                  href={`/cv/${resolved.recommendedReplacement.id}`}
                  onClick={(e) =>
                    handleLink(e, `/cv/${resolved.recommendedReplacement!.id}`)
                  }
                  className="btn-primary text-sm py-2 px-4 shrink-0"
                >
                  Open current recommended {activeCv.roleCategory} CV
                </a>
              )}
            </div>
          ) : (
            <p className="text-sm text-[#192D32]">
              Resolved permanent role shortcut{' '}
              <span className="font-mono-tech font-semibold">/cv/{selectedCvId}</span> to
              the current recommended version:{' '}
              <span className="font-mono-tech font-semibold">{activeCv.id}</span> (updated{' '}
              {activeCv.lastUpdated}).
            </p>
          )}
        </div>
      )}

      {/* Main CV Display + The Checking Margin (Version dates, print/download actions, and privacy verification) */}
      <section aria-labelledby="active-cv-heading" className="mt-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-start">
          {/* Primary Column: Accessible HTML CV or Text-Only CV */}
          <div className="lg:col-span-8">
            {textOnly ? (
              <article
                aria-label={`${activeCv.title} (Text-only format)`}
                className="editorial-panel p-6 sm:p-10 bg-[#F7F3E8] font-mono-tech text-sm leading-relaxed text-[#192D32]"
              >
                <div className="no-print mb-6 pb-4 border-b border-[#192D32]/20 flex flex-wrap items-center justify-between gap-3 font-sans-ui">
                  <span className="text-xs font-bold tracking-wide text-[#934825]">
                    Text-Only CV View (In text-only mode, link labels alone carry evidence meaning without SVG marks)
                  </span>
                  <a
                    href={`/cv/${activeCv.id}`}
                    onClick={(e) => handleLink(e, `/cv/${activeCv.id}`)}
                    className="editorial-link text-sm font-semibold"
                  >
                    Switch to styled editorial CV
                  </a>
                </div>

                <header className="pb-6 border-b border-[#192D32]/30">
                  <h2
                    id="active-cv-heading"
                    className="text-xl sm:text-2xl font-bold text-[#192D32]"
                  >
                    {profileData.publicBrandName}
                  </h2>
                  <p className="mt-1">
                    {activeCv.roleCategory} · Version ID: {activeCv.id} · Updated:{' '}
                    {activeCv.lastUpdated}
                  </p>
                  <p className="mt-1">
                    Location: {profileData.location} · Email: {profileData.approvedEmail}
                  </p>
                  <p className="mt-1">
                    Portfolio: /for/{activeCv.routeId} · GitHub:
                    https://github.com/SalamCircle/postforge-ai
                  </p>
                </header>

                <section className="mt-6">
                  <h3 className="font-bold uppercase tracking-wider text-xs text-[#934825]">
                    Profile
                  </h3>
                  <p className="mt-2">{activeCv.profileStatement}</p>
                </section>

                <section className="mt-6">
                  <h3 className="font-bold uppercase tracking-wider text-xs text-[#934825]">
                    Core Technical &amp; Professional Skills
                  </h3>
                  <p className="mt-2">{activeCv.coreSkills.join(' · ')}</p>
                </section>

                <section className="mt-6">
                  <h3 className="font-bold uppercase tracking-wider text-xs text-[#934825]">
                    Projects &amp; Experience
                  </h3>
                  <div className="mt-3 space-y-5">
                    {activeCv.experience.map((exp, idx) => (
                      <div key={idx}>
                        <p className="font-bold">
                          {exp.title} — {exp.organisation} ({exp.period})
                        </p>
                        <ul className="mt-1.5 space-y-1 list-disc pl-5">
                          {exp.bullets.map((b, bIdx) => (
                            <li key={bIdx}>{b}</li>
                          ))}
                        </ul>
                        {exp.evidenceLabel && exp.evidenceUrl && (
                          <div className="mt-1.5">
                            {/* In text-only CV, the link label alone carries the meaning (no SVG endpoint mark) */}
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
                  <h3 className="font-bold uppercase tracking-wider text-xs text-[#934825]">
                    Education &amp; Qualifications
                  </h3>
                  <div className="mt-3 space-y-4">
                    {activeCv.education.map((edu, idx) => (
                      <div key={idx}>
                        <p className="font-bold">
                          {edu.qualification} — {edu.institution} ({edu.period})
                        </p>
                        <p className="mt-0.5">{edu.details}</p>
                      </div>
                    ))}
                  </div>
                </section>

                <section className="mt-6 pt-4 border-t border-[#192D32]/30">
                  <h3 className="font-bold uppercase tracking-wider text-xs text-[#934825]">
                    Availability &amp; Right to Work
                  </h3>
                  <p className="mt-1">{activeCv.availabilityNote}</p>
                </section>
              </article>
            ) : (
              /* Styled Editorial HTML CV */
              <article
                aria-labelledby="active-cv-heading"
                className="editorial-panel p-6 sm:p-10 bg-[#F7F3E8]"
              >
                {/* CV Document Masthead */}
                <header className="pb-6 border-b-2 border-[#192D32]">
                  <div className="flex flex-wrap items-baseline justify-between gap-2">
                    <span className="text-xs font-bold tracking-wide text-[#934825]">
                      {activeCv.roleCategory} CV
                    </span>
                    <span className="text-xs font-mono-tech text-[#3A4F54]">
                      Version {activeCv.id} · Updated {activeCv.lastUpdated}
                    </span>
                  </div>

                  <h2
                    id="active-cv-heading"
                    className="mt-2 font-serif-editorial font-bold text-3xl sm:text-4xl text-[#192D32] tracking-tight"
                  >
                    {profileData.publicBrandName}
                  </h2>

                  <p className="mt-2 text-base font-semibold text-[#192D32]">
                    {activeCv.title.replace('Raihan Patel — ', '')}
                  </p>

                  <div className="mt-4 flex flex-wrap items-center gap-x-6 gap-y-2 text-sm text-[#192D32]">
                    <span>
                      <strong>Location:</strong> {profileData.location}
                    </span>
                    <span>
                      <strong>Email:</strong>{' '}
                      <a
                        href={`mailto:${profileData.approvedEmail}`}
                        className="editorial-link font-mono-tech"
                      >
                        {profileData.approvedEmail}
                      </a>
                    </span>
                    <span>
                      <strong>GitHub:</strong>{' '}
                      <a
                        href="https://github.com/SalamCircle/postforge-ai"
                        target="_blank"
                        rel="noopener noreferrer"
                        className="editorial-link font-mono-tech"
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
                    className="text-xs font-bold tracking-wider uppercase text-[#934825]"
                  >
                    Profile
                  </h3>
                  <p className="mt-2.5 text-base sm:text-lg text-[#192D32] leading-relaxed">
                    {activeCv.profileStatement}
                  </p>
                </section>

                {/* Core Skills Grid (Clean tabular list, never skill scores or percentage bars) */}
                <section
                  aria-labelledby="cv-skills-heading"
                  className="mt-8 pt-6 border-t border-[#192D32]/20"
                >
                  <h3
                    id="cv-skills-heading"
                    className="text-xs font-bold tracking-wider uppercase text-[#934825]"
                  >
                    Technical &amp; Operational Capabilities
                  </h3>
                  <ul className="mt-3 grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-x-6 gap-y-2 text-sm font-medium text-[#192D32]">
                    {activeCv.coreSkills.map((skill) => (
                      <li key={skill} className="flex items-center gap-2">
                        <span
                          className="w-1.5 h-1.5 bg-[#934825] shrink-0"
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
                  className="mt-8 pt-6 border-t border-[#192D32]/20"
                >
                  <h3
                    id="cv-experience-heading"
                    className="text-xs font-bold tracking-wider uppercase text-[#934825]"
                  >
                    Projects &amp; Experience
                  </h3>

                  <div className="mt-4 space-y-7">
                    {activeCv.experience.map((exp, idx) => (
                      <div
                        key={idx}
                        className={
                          idx > 0 ? 'pt-6 border-t border-[#192D32]/15' : ''
                        }
                      >
                        <div className="flex flex-wrap items-baseline justify-between gap-2">
                          <h4 className="font-serif-editorial font-bold text-xl text-[#192D32]">
                            {exp.title}{' '}
                            <span className="font-normal text-[#3A4F54]">
                              · {exp.organisation}
                            </span>
                          </h4>
                          <span className="text-xs font-mono-tech font-semibold text-[#934825]">
                            {exp.period}
                          </span>
                        </div>

                        <ul className="mt-3 space-y-2 text-base text-[#192D32]">
                          {exp.bullets.map((bullet, bIdx) => (
                            <li key={bIdx} className="flex items-start gap-2.5">
                              <span
                                className="text-[#934825] font-bold mt-0.5"
                                aria-hidden="true"
                              >
                                •
                              </span>
                              <span>{bullet}</span>
                            </li>
                          ))}
                        </ul>

                        {exp.evidenceLabel && exp.evidenceUrl && (
                          <div className="no-print mt-3 checking-margin-note">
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
                  className="mt-8 pt-6 border-t border-[#192D32]/20"
                >
                  <h3
                    id="cv-education-heading"
                    className="text-xs font-bold tracking-wider uppercase text-[#934825]"
                  >
                    Education &amp; Qualifications
                  </h3>

                  <div className="mt-4 space-y-5">
                    {activeCv.education.map((edu, idx) => (
                      <div key={idx}>
                        <div className="flex flex-wrap items-baseline justify-between gap-2">
                          <h4 className="font-serif-editorial font-bold text-lg text-[#192D32]">
                            {edu.qualification}
                          </h4>
                          <span className="text-xs font-mono-tech font-semibold text-[#934825]">
                            {edu.period}
                          </span>
                        </div>
                        <p className="text-sm font-semibold text-[#3A4F54]">
                          {edu.institution}
                        </p>
                        <p className="mt-1 text-base text-[#192D32]">{edu.details}</p>
                      </div>
                    ))}
                  </div>
                </section>

                {/* Availability & Right to Work */}
                <section
                  aria-labelledby="cv-availability-heading"
                  className="mt-8 pt-6 border-t border-[#192D32]/20"
                >
                  <h3
                    id="cv-availability-heading"
                    className="text-xs font-bold tracking-wider uppercase text-[#934825]"
                  >
                    Availability &amp; Right to Work
                  </h3>
                  <p className="mt-2 text-base text-[#192D32]">
                    {activeCv.availabilityNote}
                  </p>
                </section>
              </article>
            )}
          </div>

          {/* Right Column: The Checking Margin for CV Pages (Version dates, print/download actions, text-only toggle, and archive access) */}
          <aside
            aria-label="CV version details and actions"
            className="no-print lg:col-span-4 space-y-6"
          >
            <div className="editorial-panel-tinted p-6">
              <div className="checking-margin-note">
                <p className="text-xs font-bold tracking-wide text-[#934825]">
                  The Checking Margin · CV Version &amp; Actions
                </p>
                <p className="mt-2 text-sm font-semibold text-[#192D32]">
                  {activeCv.title}
                </p>
                <dl className="mt-3 space-y-1.5 text-xs text-[#3A4F54]">
                  <div className="flex justify-between gap-2">
                    <dt className="font-semibold text-[#192D32]">Version ID:</dt>
                    <dd className="font-mono-tech">{activeCv.id}</dd>
                  </div>
                  <div className="flex justify-between gap-2">
                    <dt className="font-semibold text-[#192D32]">Last updated:</dt>
                    <dd className="font-mono-tech">{activeCv.lastUpdated}</dd>
                  </div>
                  <div className="flex justify-between gap-2">
                    <dt className="font-semibold text-[#192D32]">Permanent URL:</dt>
                    <dd className="font-mono-tech">/cv/{activeCv.id}</dd>
                  </div>
                </dl>
              </div>

              {/* Primary Print / Save as PDF & Interview Actions */}
              <div className="mt-6 flex flex-col gap-3">
                <button
                  type="button"
                  onClick={handlePrint}
                  className="btn-primary w-full"
                >
                  Print or save CV as PDF
                </button>

                {activeCv.pdfApproved && activeCv.pdfPublicUrl ? (
                  <a
                    href={activeCv.pdfPublicUrl}
                    download
                    className="btn-secondary w-full"
                  >
                    Download approved PDF
                  </a>
                ) : (
                  <div className="p-3.5 bg-[#F7F3E8] border border-[#192D32]/20 text-xs text-[#3A4F54] leading-relaxed">
                    <p className="font-semibold text-[#192D32]">
                      Public privacy &amp; PDF status:
                    </p>
                    <p className="mt-1">
                      {activeCv.sourceNote} Use <strong>Print or save CV as PDF</strong> above for a clean A4 document, or view the text-only format below.
                    </p>
                  </div>
                )}

                <a
                  href={toggleTextOnlyPath}
                  onClick={(e) => handleLink(e, toggleTextOnlyPath)}
                  className="btn-secondary w-full text-sm"
                >
                  {textOnly
                    ? 'Switch to styled editorial CV'
                    : 'Switch to text-only CV (no SVG marks)'}
                </a>

                <a
                  href={`/hire?role=${encodeURIComponent(activeCv.roleCategory)}`}
                  onClick={(e) =>
                    handleLink(
                      e,
                      `/hire?role=${encodeURIComponent(activeCv.roleCategory)}`
                    )
                  }
                  className="btn-secondary w-full text-sm"
                >
                  Invite Raihan to interview for this role
                </a>
              </div>
            </div>

            {/* Matching Employer Route Link */}
            <div className="editorial-panel p-6">
              <p className="text-xs font-bold tracking-wide text-[#934825]">
                Matching Evidence Route
              </p>
              <p className="mt-2 text-sm text-[#192D32]">
                Inspect the interactive projects, verification logs, and academic labs that support this CV.
              </p>
              <div className="mt-4">
                <CheckingEndpointLink
                  label={`Open /for/${activeCv.routeId} employer evidence view`}
                  href={`/for/${activeCv.routeId}`}
                  onNavigate={onNavigate}
                />
              </div>
            </div>

            {/* Permanent Link Policy & Archived Versions */}
            <div className="editorial-panel p-6">
              <p className="text-xs font-bold tracking-wide text-[#934825]">
                Permanent Links &amp; Archived Versions
              </p>
              <p className="mt-2 text-xs text-[#3A4F54] leading-relaxed">
                When a new CV version is published between 2026 and 2031, older version links remain online with a pointer to the current recommended CV so bookmarked recruiter links never break.
              </p>
              {archivedCvs.length > 0 && (
                <ul className="mt-3 space-y-2 text-xs">
                  {archivedCvs.map((arch) => (
                    <li key={arch.id}>
                      <a
                        href={`/cv/${arch.id}`}
                        onClick={(e) => handleLink(e, `/cv/${arch.id}`)}
                        className="editorial-link font-mono-tech"
                      >
                        /cv/{arch.id} ({arch.lastUpdated})
                      </a>
                    </li>
                  ))}
                </ul>
              )}
            </div>
          </aside>
        </div>
      </section>
    </div>
  );
};
