import React from 'react';
import {
  caseStudies,
  getCaseStudyBySlug,
  getPublicExperienceTimeline
} from '../utils/portfolio';
import {
  qualificationsAndCertifications,
  applicationMilestones
} from '../content/work';
import { CheckingEndpointLink } from './BrandMark';

interface WorkIndexViewProps {
  onNavigate: (path: string) => void;
}

export const WorkIndexView: React.FC<WorkIndexViewProps> = ({ onNavigate }) => {
  const publicTimeline = getPublicExperienceTimeline();
  const publicQualifications = qualificationsAndCertifications.filter((q) => q.public);
  const publicMilestones = applicationMilestones.filter((m) => m.public);

  const handleLink = (e: React.MouseEvent<HTMLAnchorElement>, path: string) => {
    e.preventDefault();
    onNavigate(path);
  };

  return (
    <div className="max-w-[1200px] mx-auto px-4 sm:px-6 lg:px-8 py-10 sm:py-14">
      {/* Page Heading & Route Filter Bar */}
      <section aria-labelledby="work-page-heading" className="pb-10 border-b border-[#192D32]/20">
        <p className="text-xs font-bold tracking-wide text-[#934825]">
          Case Studies, Labs &amp; Experience Record
        </p>
        <h1
          id="work-page-heading"
          className="mt-2 font-serif-editorial font-bold text-3xl sm:text-5xl text-[#192D32] tracking-tight"
        >
          Work, Academic Labs &amp; Qualifications
        </h1>
        <p className="mt-3 text-lg text-[#192D32] book-measure">
          Every project below separates what the problem was, what I personally built or configured, how I checked the outcome, and what evidence you can inspect directly. Local environments and concept prototypes are clearly distinguished from live deployments.
        </p>

        <div className="mt-6 flex flex-wrap items-center gap-3">
          <span className="text-sm font-semibold text-[#3A4F54]">
            Filter by employer route:
          </span>
          <a
            href="/for/it-support"
            onClick={(e) => handleLink(e, '/for/it-support')}
            className="btn-secondary text-sm py-1.5 px-3.5"
          >
            I’m hiring for IT support
          </a>
          <a
            href="/for/cybersecurity"
            onClick={(e) => handleLink(e, '/for/cybersecurity')}
            className="btn-secondary text-sm py-1.5 px-3.5"
          >
            I’m hiring for cybersecurity
          </a>
          <a
            href="/for/ai"
            onClick={(e) => handleLink(e, '/for/ai')}
            className="btn-secondary text-sm py-1.5 px-3.5"
          >
            I’m interested in Raihan’s AI work
          </a>
        </div>
      </section>

      {/* Substantial Case Studies List */}
      <section aria-labelledby="case-studies-heading" className="py-10 border-b border-[#192D32]/20">
        <h2
          id="case-studies-heading"
          className="font-serif-editorial font-bold text-2xl sm:text-3xl text-[#192D32]"
        >
          Technical Case Studies &amp; Academic Labs
        </h2>

        <div className="mt-7 space-y-8">
          {caseStudies.map((study) => (
            <article key={study.slug} className="editorial-panel p-6 sm:p-8">
              <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
                <div className="lg:col-span-8">
                  <p className="text-xs font-bold tracking-wide text-[#934825]">
                    {study.category} · {study.period} · {study.statusLabel}
                  </p>
                  <h3 className="mt-1.5 font-serif-editorial font-bold text-2xl sm:text-3xl text-[#192D32]">
                    <a
                      href={`/work/${study.slug}`}
                      onClick={(e) => handleLink(e, `/work/${study.slug}`)}
                      className="editorial-link"
                    >
                      {study.title}
                    </a>
                  </h3>
                  {study.openingQuestion && (
                    <p className="mt-2 font-serif-editorial italic text-xl text-[#192D32]">
                      “{study.openingQuestion}”
                    </p>
                  )}
                  <p className="mt-3 text-base text-[#192D32] leading-relaxed">
                    {study.summary}
                  </p>

                  <div className="mt-5 grid grid-cols-1 sm:grid-cols-2 gap-4 pt-4 border-t border-[#192D32]/15 text-sm">
                    <div>
                      <p className="font-bold text-[#192D32]">What I personally did</p>
                      <p className="mt-1 text-[#3A4F54]">
                        {study.editorialSections.personalContribution[0]}
                      </p>
                    </div>
                    <div>
                      <p className="font-bold text-[#192D32]">How I checked the outcome</p>
                      <p className="mt-1 text-[#3A4F54]">
                        {study.editorialSections.howChecked[0]}
                      </p>
                    </div>
                  </div>

                  <div className="mt-6">
                    <a
                      href={`/work/${study.slug}`}
                      onClick={(e) => handleLink(e, `/work/${study.slug}`)}
                      className="btn-primary text-sm"
                    >
                      Open full case study ({study.title}) →
                    </a>
                  </div>
                </div>

                {/* Checking Margin */}
                <aside className="lg:col-span-4 border-t border-[#934825]/40 pt-4 lg:border-t-0 lg:border-l lg:pl-6">
                  <p className="text-xs font-bold tracking-wide text-[#934825]">
                    The Checking Margin · Evidence &amp; Status
                  </p>
                  <p className="mt-2 text-sm text-[#192D32] leading-relaxed">
                    {study.checkingMarginNote}
                  </p>

                  {study.evidenceLinks.length > 0 ? (
                    <div className="mt-4 pt-3 border-t border-[#192D32]/15 space-y-3">
                      {study.evidenceLinks.map((ev) => (
                        <CheckingEndpointLink
                          key={ev.url}
                          label={ev.label}
                          href={ev.url}
                          external={ev.external}
                          hasVerifiedSource={true}
                          metaNote={ev.verificationNote}
                          onNavigate={onNavigate}
                        />
                      ))}
                    </div>
                  ) : (
                    <p className="mt-3 pt-3 border-t border-[#192D32]/15 text-xs text-[#3A4F54]">
                      No external public URL (local or concept project — no endpoint mark shown).
                    </p>
                  )}
                </aside>
              </div>
            </article>
          ))}
        </div>
      </section>

      {/* Education and Certifications Section */}
      <section aria-labelledby="education-certs-heading" className="py-10 border-b border-[#192D32]/20">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          <div className="lg:col-span-8">
            <p className="text-xs font-bold tracking-wide text-[#934825]">
              Verified Academic &amp; Training Records
            </p>
            <h2
              id="education-certs-heading"
              className="mt-1 font-serif-editorial font-bold text-2xl sm:text-3xl text-[#192D32]"
            >
              Education and certifications
            </h2>
            <p className="mt-2 text-base text-[#3A4F54]">
              All details below are readable directly on this site without opening LinkedIn. Each entry distinguishes higher education degrees, college diplomas, academic lab practice, and international programmes.
            </p>

            <div className="mt-6 space-y-5">
              {publicQualifications.map((qual) => (
                <article key={qual.id} className="editorial-panel p-6">
                  <div className="flex flex-col sm:flex-row sm:items-baseline justify-between gap-1">
                    <h3 className="font-serif-editorial font-bold text-xl text-[#192D32]">
                      {qual.title}
                    </h3>
                    <span className="font-mono-code text-xs text-[#934825] shrink-0">
                      {qual.period}
                    </span>
                  </div>
                  <p className="mt-1 text-sm font-semibold text-[#3A4F54]">
                    {qual.institution}
                    {qual.awardingBody ? ` · Awarded by ${qual.awardingBody}` : ''} · {qual.kind}
                  </p>
                  <p className="mt-2 text-base font-semibold text-[#14545A]">
                    Status / Outcome: {qual.outcomeOrStatus}
                  </p>
                  <ul className="mt-3 space-y-1.5 text-sm text-[#192D32]">
                    {qual.details.map((d, idx) => (
                      <li key={idx} className="flex items-start gap-2">
                        <span className="text-[#934825] font-bold">·</span>
                        <span>{d}</span>
                      </li>
                    ))}
                  </ul>
                  {qual.evidenceLink && (
                    <div className="mt-4 pt-3 border-t border-[#192D32]/15">
                      <CheckingEndpointLink
                        label={qual.evidenceLink.label}
                        href={qual.evidenceLink.url}
                        external={qual.evidenceLink.external}
                        hasVerifiedSource={true}
                        onNavigate={onNavigate}
                      />
                    </div>
                  )}
                </article>
              ))}
            </div>
          </div>

          <aside className="lg:col-span-4 editorial-panel-subtle p-6">
            <p className="text-xs font-bold tracking-wide text-[#934825]">
              The Checking Margin · Credential Verification
            </p>
            <p className="mt-2 text-sm text-[#192D32] leading-relaxed">
              Academic qualifications and programme selections are verified against Raihan’s December 2026 CV record.
            </p>
            <p className="mt-3 text-sm text-[#3A4F54] leading-relaxed">
              Personal timeline note: Began UK computing studies at The Manchester College in September 2024 after moving from India in 2023 and adapting to UK schooling.
            </p>
          </aside>
        </div>
      </section>

      {/* Chronological Experience & Publication Milestones */}
      <section aria-labelledby="chronological-heading" className="pt-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
          <div className="lg:col-span-7">
            <h2
              id="chronological-heading"
              className="font-serif-editorial font-bold text-2xl text-[#192D32]"
            >
              Complete Chronological Timeline
            </h2>
            <div className="mt-4 divide-y divide-[#192D32]/20">
              {publicTimeline.map((item) => (
                <div key={item.id} className="py-4">
                  <div className="flex items-baseline justify-between gap-2">
                    <h3 className="font-serif-editorial font-bold text-lg text-[#192D32]">
                      {item.organisation} — {item.title}
                    </h3>
                    <span className="font-mono-code text-xs text-[#934825] shrink-0">
                      {item.period}
                    </span>
                  </div>
                  <p className="text-xs text-[#3A4F54] mt-0.5">
                    {item.category} · {item.location}
                  </p>
                  <p className="text-sm text-[#192D32] mt-2 leading-relaxed">
                    {item.summary}
                  </p>
                </div>
              ))}
            </div>
          </div>

          <div className="lg:col-span-5">
            <h2 className="font-serif-editorial font-bold text-2xl text-[#192D32]">
              Verified Milestones
            </h2>
            <div className="mt-4 space-y-4">
              {publicMilestones.map((ms) => (
                <div key={ms.id} className="editorial-panel-subtle p-5">
                  <p className="font-mono-code text-xs text-[#934825]">{ms.date}</p>
                  <h3 className="mt-1 font-serif-editorial font-bold text-lg text-[#192D32]">
                    {ms.title}
                  </h3>
                  <p className="mt-1 text-xs font-semibold text-[#14545A]">
                    Confirmed stage: {ms.exactStage}
                  </p>
                  <p className="mt-2 text-sm text-[#192D32] leading-relaxed">
                    {ms.summary}
                  </p>
                  {ms.evidenceLink && (
                    <div className="mt-3 pt-3 border-t border-[#192D32]/15">
                      <CheckingEndpointLink
                        label={ms.evidenceLink.label}
                        href={ms.evidenceLink.url}
                        external={ms.evidenceLink.external}
                        hasVerifiedSource={true}
                        onNavigate={onNavigate}
                      />
                    </div>
                  )}
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

interface CaseStudyDetailViewProps {
  slug: string;
  onNavigate: (path: string) => void;
}

export const CaseStudyDetailView: React.FC<CaseStudyDetailViewProps> = ({
  slug,
  onNavigate
}) => {
  const study = getCaseStudyBySlug(slug);

  const handleLink = (e: React.MouseEvent<HTMLAnchorElement>, path: string) => {
    e.preventDefault();
    onNavigate(path);
  };

  if (!study) {
    return (
      <div className="max-w-[1200px] mx-auto px-4 sm:px-6 lg:px-8 py-14">
        <div className="editorial-panel p-8">
          <h1 className="font-serif-editorial font-bold text-3xl text-[#192D32]">
            Case study not found
          </h1>
          <p className="mt-2 text-base text-[#3A4F54]">
            The requested project address could not be matched. Select a verified project from the work index below.
          </p>
          <div className="mt-6">
            <a
              href="/work"
              onClick={(e) => handleLink(e, '/work')}
              className="btn-primary"
            >
              Return to all work →
            </a>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="max-w-[1200px] mx-auto px-4 sm:px-6 lg:px-8 py-10 sm:py-14">
      <div className="pb-6 border-b border-[#192D32]/20 flex flex-wrap items-center justify-between gap-4">
        <a
          href="/work"
          onClick={(e) => handleLink(e, '/work')}
          className="editorial-link text-sm font-semibold min-h-[40px] inline-flex items-center"
        >
          ← Back to all work &amp; labs
        </a>
        <span className="font-mono-code text-xs text-[#934825]">
          Permanent URL: /work/{study.slug}
        </span>
      </div>

      {/* Case Study Header + Checking Margin */}
      <article className="pt-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-start">
          <div className="lg:col-span-8">
            <p className="text-xs font-bold tracking-wide text-[#934825]">
              {study.category} · {study.period} · {study.role}
            </p>
            <h1 className="mt-2 font-serif-editorial font-bold text-3xl sm:text-5xl text-[#192D32] tracking-tight leading-[1.12]">
              {study.title}
            </h1>
            {study.openingQuestion && (
              <p className="mt-4 font-serif-editorial italic text-2xl text-[#192D32]">
                “{study.openingQuestion}”
              </p>
            )}
            <p className="mt-4 text-lg text-[#192D32] leading-relaxed book-measure">
              {study.summary}
            </p>
          </div>

          <aside
            aria-label="Case study checking margin"
            className="lg:col-span-4 editorial-panel-subtle p-6"
          >
            <p className="text-xs font-bold tracking-wide text-[#934825]">
              The Checking Margin · Verification &amp; Scope
            </p>
            <dl className="mt-3 space-y-2.5 text-sm">
              <div>
                <dt className="font-semibold text-[#192D32]">Environment &amp; Status</dt>
                <dd className="text-[#3A4F54]">{study.statusLabel}</dd>
              </div>
              <div>
                <dt className="font-semibold text-[#192D32]">Verification Note</dt>
                <dd className="text-[#192D32] leading-relaxed">{study.checkingMarginNote}</dd>
              </div>
            </dl>

            {study.evidenceLinks.length > 0 ? (
              <div className="mt-5 pt-4 border-t border-[#192D32]/20 space-y-3">
                {study.evidenceLinks.map((ev) => (
                  <CheckingEndpointLink
                    key={ev.url}
                    label={ev.label}
                    href={ev.url}
                    external={ev.external}
                    hasVerifiedSource={true}
                    metaNote={`Checked ${ev.verifiedDate} · ${ev.verificationNote}`}
                    onNavigate={onNavigate}
                  />
                ))}
              </div>
            ) : (
              <div className="mt-5 pt-4 border-t border-[#192D32]/20 text-xs text-[#3A4F54]">
                No external public link exists for this local/concept entry. In keeping with the site’s evidence rules, no endpoint mark is displayed.
              </div>
            )}
          </aside>
        </div>

        {/* Explanatory Diagram for PostForge AI */}
        {study.slug === 'postforge-ai' && (
          <figure className="mt-10 editorial-panel-subtle p-6 sm:p-8 border border-[#192D32]/30">
            <p className="text-xs font-bold tracking-wide text-[#934825]">
              Explanatory Verification Diagram · PostForge AI Publication Checks
            </p>
            <h2 className="mt-1 font-serif-editorial font-bold text-xl sm:text-2xl text-[#192D32]">
              Why a queued item, a successful API response, and a visible published post are different pieces of evidence
            </h2>

            <div className="mt-6 grid grid-cols-1 md:grid-cols-3 gap-5">
              <div className="editorial-panel p-5">
                <span className="font-mono-code text-xs font-bold text-[#934825]">
                  STAGE 01 · QUEUE &amp; APPROVAL
                </span>
                <h3 className="mt-1 font-serif-editorial font-bold text-lg text-[#192D32]">
                  Draft scheduled &amp; approved
                </h3>
                <p className="mt-2 text-sm text-[#192D32] leading-relaxed">
                  <strong>What it proves:</strong> The user approved the draft in the dashboard and a schedule timestamp exists.
                </p>
                <p className="mt-2 text-xs text-[#3A4F54]">
                  <strong>What can still fail:</strong> GitHub Actions runner delay, missing workflow secret, or duplicate lock.
                </p>
              </div>

              <div className="editorial-panel p-5">
                <span className="font-mono-code text-xs font-bold text-[#14545A]">
                  STAGE 02 · WORKFLOW &amp; API LOG
                </span>
                <h3 className="mt-1 font-serif-editorial font-bold text-lg text-[#192D32]">
                  API request &amp; response log
                </h3>
                <p className="mt-2 text-sm text-[#192D32] leading-relaxed">
                  <strong>What it proves:</strong> The scheduled job ran, authenticated with the LinkedIn API, and received an HTTP response payload.
                </p>
                <p className="mt-2 text-xs text-[#3A4F54]">
                  <strong>What can still fail:</strong> Partial payload rejection, media attachment processing failure, or silent script exit.
                </p>
              </div>

              <div className="editorial-panel p-5 border-2 border-[#14545A]">
                <span className="font-mono-code text-xs font-bold text-[#14545A]">
                  STAGE 03 · END-TO-END CHECK
                </span>
                <h3 className="mt-1 font-serif-editorial font-bold text-lg text-[#192D32]">
                  Visible published post
                </h3>
                <p className="mt-2 text-sm text-[#192D32] leading-relaxed">
                  <strong>What it proves:</strong> The post is actually live and inspectable on the target LinkedIn feed with matching text and media.
                </p>
                <p className="mt-2 text-xs text-[#3A4F54]">
                  <strong>Recovery rule:</strong> Only record completion after end-to-end verification passes.
                </p>
              </div>
            </div>
            <figcaption className="mt-4 text-xs text-[#3A4F54]">
              Explanatory diagram illustrating the three separate verification checkpoints used while investigating scheduling and publishing faults in PostForge AI.
            </figcaption>
          </figure>
        )}

        {/* Five Editorial Questions */}
        <div className="mt-10 grid grid-cols-1 lg:grid-cols-12 gap-8">
          <div className="lg:col-span-8 space-y-8">
            <section className="editorial-panel p-6 sm:p-8">
              <h2 className="font-serif-editorial font-bold text-2xl text-[#192D32]">
                1. What was the problem?
              </h2>
              <div className="mt-3 space-y-3 text-base text-[#192D32] leading-relaxed">
                {study.editorialSections.problem.map((p, i) => (
                  <p key={i}>{p}</p>
                ))}
              </div>
            </section>

            <section className="editorial-panel p-6 sm:p-8">
              <h2 className="font-serif-editorial font-bold text-2xl text-[#192D32]">
                2. What did I personally do?
              </h2>
              <ul className="mt-3 space-y-2.5 text-base text-[#192D32] leading-relaxed">
                {study.editorialSections.personalContribution.map((item, i) => (
                  <li key={i} className="flex items-start gap-2.5">
                    <span className="text-[#934825] font-bold shrink-0">·</span>
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </section>

            <section className="editorial-panel p-6 sm:p-8">
              <h2 className="font-serif-editorial font-bold text-2xl text-[#192D32]">
                3. How did I check the outcome?
              </h2>
              <ul className="mt-3 space-y-2.5 text-base text-[#192D32] leading-relaxed">
                {study.editorialSections.howChecked.map((item, i) => (
                  <li key={i} className="flex items-start gap-2.5">
                    <span className="text-[#934825] font-bold shrink-0">·</span>
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </section>

            <section className="editorial-panel p-6 sm:p-8">
              <h2 className="font-serif-editorial font-bold text-2xl text-[#192D32]">
                4. What evidence can the visitor inspect?
              </h2>
              <ul className="mt-3 space-y-2.5 text-base text-[#192D32] leading-relaxed">
                {study.editorialSections.inspectableEvidence.map((item, i) => (
                  <li key={i} className="flex items-start gap-2.5">
                    <span className="text-[#934825] font-bold shrink-0">·</span>
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
              {study.evidenceLinks.length > 0 && (
                <div className="mt-5 pt-4 border-t border-[#192D32]/15 space-y-2.5">
                  {study.evidenceLinks.map((ev) => (
                    <CheckingEndpointLink
                      key={ev.url}
                      label={ev.label}
                      href={ev.url}
                      external={ev.external}
                      hasVerifiedSource={true}
                      onNavigate={onNavigate}
                    />
                  ))}
                </div>
              )}
            </section>

            <section className="editorial-panel p-6 sm:p-8">
              <h2 className="font-serif-editorial font-bold text-2xl text-[#192D32]">
                5. What would I improve?
              </h2>
              <ul className="mt-3 space-y-2.5 text-base text-[#192D32] leading-relaxed">
                {study.editorialSections.whatToImprove.map((item, i) => (
                  <li key={i} className="flex items-start gap-2.5">
                    <span className="text-[#934825] font-bold shrink-0">·</span>
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </section>
          </div>

          {/* Right Sidebar: AI Assistance vs Personal Responsibility + Next Steps */}
          <div className="lg:col-span-4 space-y-6">
            {study.aiTransparencyNote && (
              <aside className="editorial-panel-subtle p-6">
                <p className="text-xs font-bold tracking-wide text-[#934825]">
                  AI Transparency &amp; Engineering Boundary
                </p>
                <h3 className="mt-1 font-serif-editorial font-bold text-xl text-[#192D32]">
                  What AI assisted with vs what I personally designed and tested
                </h3>
                <div className="mt-3 space-y-3 text-sm text-[#192D32]">
                  <div>
                    <p className="font-bold text-[#3A4F54]">AI assisted with:</p>
                    <p className="mt-0.5">{study.aiTransparencyNote.aiAssistedWith}</p>
                  </div>
                  <div>
                    <p className="font-bold text-[#14545A]">I personally designed, tested &amp; decided:</p>
                    <p className="mt-0.5">{study.aiTransparencyNote.personallyDesignedAndTested}</p>
                  </div>
                </div>
              </aside>
            )}

            <aside className="editorial-panel p-6">
              <h3 className="font-serif-editorial font-bold text-xl text-[#192D32]">
                Next steps for an employer
              </h3>
              <p className="mt-2 text-sm text-[#3A4F54]">
                Inspect the matching CV or invite Raihan to an interview directly.
              </p>
              <div className="mt-4 flex flex-col gap-3">
                <a
                  href="/hire"
                  onClick={(e) => handleLink(e, '/hire')}
                  className="btn-primary text-sm w-full"
                >
                  Invite me to interview
                </a>
                <a
                  href="/cv"
                  onClick={(e) => handleLink(e, '/cv')}
                  className="btn-secondary text-sm w-full"
                >
                  Open CV Centre
                </a>
              </div>
            </aside>
          </div>
        </div>
      </article>
    </div>
  );
};
