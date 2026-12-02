import React from 'react';
import {
  getEmployerRouteById,
  getCaseStudyBySlug,
  resolveCvVersion
} from '../utils/portfolio';
import { qualificationsAndCertifications } from '../content/work';
import { CheckingEndpointLink } from './BrandMark';

interface EmployerRouteViewProps {
  routeId: 'it-support' | 'cybersecurity' | 'ai';
  onNavigate: (path: string) => void;
}

export const EmployerRouteView: React.FC<EmployerRouteViewProps> = ({
  routeId,
  onNavigate
}) => {
  const route = getEmployerRouteById(routeId);
  const featuredStudies = route.featuredWorkSlugs
    .map((slug) => getCaseStudyBySlug(slug))
    .filter((cs): cs is NonNullable<typeof cs> => Boolean(cs));
  const { cv: recommendedCv } = resolveCvVersion(route.recommendedCvId);
  const matchingQualifications = qualificationsAndCertifications.filter(
    (q) => q.public && q.relevantRoutes.includes(routeId)
  );

  const handleLink = (e: React.MouseEvent<HTMLAnchorElement>, path: string) => {
    e.preventDefault();
    onNavigate(path);
  };

  return (
    <div className="max-w-[1200px] mx-auto px-4 sm:px-6 lg:px-8 py-10 sm:py-14">
      {/* Top Route Switcher + "See all work" */}
      <div className="flex flex-wrap items-center justify-between gap-4 pb-6 border-b border-[#192D32]/20">
        <div className="flex flex-wrap items-center gap-2">
          <span className="text-xs font-bold tracking-wide text-[#934825] mr-2">
            Employer View:
          </span>
          {(
            [
              { id: 'it-support', label: 'IT Support', slug: '/for/it-support' },
              { id: 'cybersecurity', label: 'Cybersecurity', slug: '/for/cybersecurity' },
              { id: 'ai', label: 'AI Work', slug: '/for/ai' }
            ] as const
          ).map((tab) => (
            <a
              key={tab.id}
              href={tab.slug}
              onClick={(e) => handleLink(e, tab.slug)}
              aria-current={routeId === tab.id ? 'page' : undefined}
              className={`px-3.5 py-1.5 min-h-[40px] inline-flex items-center text-sm font-semibold rounded-[6px] border ${
                routeId === tab.id
                  ? 'bg-[#192D32] text-[#F7F3E8] border-[#192D32]'
                  : 'bg-[#F7F3E8] text-[#192D32] border-[#192D32]/30 hover:bg-[#EFE9D8]'
              }`}
            >
              {tab.label}
            </a>
          ))}
        </div>

        <a
          href="/work"
          onClick={(e) => handleLink(e, '/work')}
          className="editorial-link text-sm font-semibold min-h-[40px] inline-flex items-center"
        >
          See all work →
        </a>
      </div>

      {/* Route Introduction & Direct Interview / CV Actions */}
      <section aria-labelledby="route-heading" className="py-10 border-b border-[#192D32]/20">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          <div className="lg:col-span-8">
            <p className="text-sm font-semibold text-[#934825]">
              “{route.buttonLabel}” · Shareable Employer Summary
            </p>
            <h1
              id="route-heading"
              className="mt-2 font-serif-editorial font-bold text-3xl sm:text-5xl text-[#192D32] tracking-tight leading-[1.12]"
            >
              {route.headline}
            </h1>
            <p className="mt-4 font-serif-editorial text-xl text-[#192D32] leading-relaxed book-measure">
              {route.lead}
            </p>

            <ul className="mt-6 space-y-2.5 text-base text-[#192D32]">
              {route.whyThisFits.map((point, idx) => (
                <li key={idx} className="flex items-start gap-2.5">
                  <span className="text-[#934825] font-bold shrink-0">·</span>
                  <span>{point}</span>
                </li>
              ))}
            </ul>

            <div className="mt-8 flex flex-wrap items-center gap-3.5">
              <a
                href={`/hire?role=${encodeURIComponent(route.interviewPrefillRole)}`}
                onClick={(e) =>
                  handleLink(
                    e,
                    `/hire?role=${encodeURIComponent(route.interviewPrefillRole)}`
                  )
                }
                className="btn-primary"
              >
                Invite Raihan to interview for this role
              </a>
              {recommendedCv && (
                <a
                  href={`/cv/${recommendedCv.id}`}
                  onClick={(e) => handleLink(e, `/cv/${recommendedCv.id}`)}
                  className="btn-secondary"
                >
                  Open matching CV ({recommendedCv.roleCategory})
                </a>
              )}
            </div>
          </div>

          {/* Checking Margin: Best Matching CV & Shareable URL */}
          <aside
            aria-label="Matching CV and shareable URL"
            className="lg:col-span-4 editorial-panel-subtle p-6"
          >
            <p className="text-xs font-bold tracking-wide text-[#934825]">
              The Checking Margin · Best Matching CV
            </p>
            {recommendedCv && (
              <div className="mt-3">
                <h2 className="font-serif-editorial font-bold text-xl text-[#192D32]">
                  {recommendedCv.title}
                </h2>
                <p className="mt-1 text-xs font-mono-code text-[#3A4F54]">
                  Last updated: {recommendedCv.lastUpdated}
                </p>
                <p className="mt-2 text-sm text-[#192D32] leading-relaxed">
                  {recommendedCv.focusSummary}
                </p>
                <div className="mt-4 pt-3 border-t border-[#192D32]/15">
                  <CheckingEndpointLink
                    label="Inspect or print this CV summary"
                    href={`/cv/${recommendedCv.id}`}
                    hasVerifiedSource={true}
                    onNavigate={onNavigate}
                  />
                </div>
              </div>
            )}

            <div className="mt-5 pt-4 border-t border-[#192D32]/15 text-xs text-[#3A4F54]">
              <p className="font-semibold text-[#192D32]">Forward this exact view to a colleague:</p>
              <p className="font-mono-code mt-1 select-all text-[#14545A]">{route.slug}</p>
            </div>
          </aside>
        </div>
      </section>

      {/* Highlight Verification Questions for This Route */}
      <section aria-label="Key evidence questions" className="py-10 border-b border-[#192D32]/20">
        <h2 className="font-serif-editorial font-bold text-2xl sm:text-3xl text-[#192D32]">
          How I approach {routeId === 'ai' ? 'AI verification & engineering' : routeId.replace('-', ' ')}
        </h2>
        <div className="mt-6 grid grid-cols-1 md:grid-cols-2 gap-6">
          {route.highlightQuestions.map((hq, index) => (
            <div key={index} className="editorial-panel p-6 flex flex-col justify-between">
              <div>
                <h3 className="font-serif-editorial font-bold text-xl text-[#192D32]">
                  “{hq.question}”
                </h3>
                <p className="mt-3 text-base text-[#192D32] leading-relaxed">
                  {hq.answer}
                </p>
              </div>
              {hq.evidenceLabel && hq.evidenceUrl && (
                <div className="mt-5 pt-4 border-t border-[#934825]/30">
                  <CheckingEndpointLink
                    label={hq.evidenceLabel}
                    href={hq.evidenceUrl}
                    external={hq.evidenceUrl.startsWith('http')}
                    hasVerifiedSource={true}
                    onNavigate={onNavigate}
                  />
                </div>
              )}
            </div>
          ))}
        </div>
      </section>

      {/* Featured Case Studies for This Route */}
      <section aria-labelledby="route-examples-heading" className="py-10 border-b border-[#192D32]/20">
        <div className="flex flex-wrap items-baseline justify-between gap-4">
          <h2
            id="route-examples-heading"
            className="font-serif-editorial font-bold text-2xl sm:text-3xl text-[#192D32]"
          >
            Selected Work Examples ({featuredStudies.length})
          </h2>
          <a
            href="/work"
            onClick={(e) => handleLink(e, '/work')}
            className="editorial-link text-sm font-semibold"
          >
            See all work ({route.featuredWorkSlugs.length} of 5 shown) →
          </a>
        </div>

        <div className="mt-6 space-y-6">
          {featuredStudies.map((study) => (
            <article key={study.slug} className="editorial-panel p-6 sm:p-8">
              <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
                <div className="lg:col-span-8">
                  <p className="text-xs font-bold tracking-wide text-[#934825]">
                    {study.category} · {study.period} · {study.environmentType}
                  </p>
                  <h3 className="mt-1 font-serif-editorial font-bold text-2xl text-[#192D32]">
                    <a
                      href={`/work/${study.slug}`}
                      onClick={(e) => handleLink(e, `/work/${study.slug}`)}
                      className="editorial-link"
                    >
                      {study.title}
                    </a>
                  </h3>
                  {study.openingQuestion && (
                    <p className="mt-2 font-serif-editorial italic text-lg text-[#192D32]">
                      “{study.openingQuestion}”
                    </p>
                  )}
                  <p className="mt-3 text-base text-[#192D32] leading-relaxed">
                    {study.summary}
                  </p>
                  <div className="mt-4">
                    <a
                      href={`/work/${study.slug}`}
                      onClick={(e) => handleLink(e, `/work/${study.slug}`)}
                      className="btn-secondary text-sm"
                    >
                      Read complete case study →
                    </a>
                  </div>
                </div>

                <aside className="lg:col-span-4 border-t border-[#934825]/35 pt-4 lg:border-t-0 lg:border-l lg:pl-6">
                  <p className="text-xs font-bold tracking-wide text-[#934825]">
                    The Checking Margin
                  </p>
                  <p className="mt-2 text-sm text-[#192D32] leading-relaxed">
                    {study.checkingMarginNote}
                  </p>
                  {study.evidenceLinks.length > 0 && (
                    <div className="mt-3 pt-3 border-t border-[#192D32]/15 space-y-2">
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
                </aside>
              </div>
            </article>
          ))}
        </div>
      </section>

      {/* Relevant Qualifications for This Route */}
      <section aria-labelledby="route-quals-heading" className="pt-10">
        <h2
          id="route-quals-heading"
          className="font-serif-editorial font-bold text-2xl text-[#192D32]"
        >
          Relevant Education &amp; Academic Practice
        </h2>
        <div className="mt-5 grid grid-cols-1 md:grid-cols-2 gap-5">
          {matchingQualifications.map((qual) => (
            <div key={qual.id} className="editorial-panel-subtle p-5">
              <div className="flex items-baseline justify-between gap-2">
                <h3 className="font-serif-editorial font-bold text-lg text-[#192D32]">
                  {qual.title}
                </h3>
                <span className="font-mono-code text-xs text-[#934825] shrink-0">
                  {qual.period}
                </span>
              </div>
              <p className="mt-1 text-sm font-semibold text-[#3A4F54]">
                {qual.institution}
                {qual.awardingBody ? ` (Awarded by ${qual.awardingBody})` : ''}
              </p>
              <p className="mt-2 text-sm text-[#192D32]">{qual.outcomeOrStatus}</p>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
};
