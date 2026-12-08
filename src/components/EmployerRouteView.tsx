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
    <div className="bg-[#FAF8F5] text-[#0F172A]">
      {/* Cohesive Midnight-Navy, Warm Gold & Electric Azure Employer Masthead */}
      <section className="bg-[#050914] text-white border-b border-white/10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 sm:py-14">
          {/* Top Route Switcher + "See all work" */}
          <div className="flex flex-wrap items-center justify-between gap-4 pb-6 border-b border-white/10">
            <div className="flex flex-wrap items-center gap-2">
              <span className="text-xs font-mono font-semibold uppercase tracking-widest text-[#F5C156] mr-2">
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
                  className={`px-3.5 py-1.5 min-h-[38px] inline-flex items-center text-xs font-mono uppercase tracking-wider rounded-lg border transition-colors ${
                    routeId === tab.id
                      ? 'bg-[#E5A93C] text-[#050914] border-[#E5A93C] font-semibold'
                      : 'bg-white/5 text-slate-200 border-white/15 hover:border-[#38BDF8] hover:text-white'
                  }`}
                >
                  {tab.label}
                </a>
              ))}
            </div>

            <a
              href="/projects"
              onClick={(e) => handleLink(e, '/projects')}
              className="text-xs font-mono font-semibold uppercase tracking-wider text-[#38BDF8] hover:underline min-h-[38px] inline-flex items-center"
            >
              See all work →
            </a>
          </div>

          {/* Route Introduction & Direct Interview / CV Actions */}
          <div aria-labelledby="route-heading" className="pt-8">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
              <div className="lg:col-span-8">
                <p className="text-xs font-mono font-semibold uppercase tracking-widest text-[#F5C156]">
                  “{route.buttonLabel}” · Shareable Employer Summary
                </p>
                <h1
                  id="route-heading"
                  className="mt-2 font-serif font-bold text-3xl sm:text-5xl text-white tracking-tight leading-[1.12]"
                >
                  {route.headline}
                </h1>
                <p className="mt-4 font-serif text-xl text-slate-200 leading-relaxed book-measure">
                  {route.lead}
                </p>

                <ul className="mt-6 space-y-2.5 text-base text-slate-300">
                  {route.whyThisFits.map((point, idx) => (
                    <li key={idx} className="flex items-start gap-2.5">
                      <span className="text-[#38BDF8] font-bold shrink-0">·</span>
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
                    className="btn-gold-launch text-xs sm:text-sm px-5 py-2.5 min-h-[44px]"
                  >
                    Invite Raihan to interview for this role →
                  </a>
                  {recommendedCv && (
                    <a
                      href={`/cv/${recommendedCv.id}`}
                      onClick={(e) => handleLink(e, `/cv/${recommendedCv.id}`)}
                      className="inline-flex items-center justify-center min-h-[44px] px-4 py-2 rounded-full text-xs sm:text-sm font-semibold text-white border border-white/25 bg-white/5 hover:bg-white/15 transition-colors"
                    >
                      Open matching CV ({recommendedCv.roleCategory})
                    </a>
                  )}
                </div>
              </div>

              {/* Best Matching CV & Shareable URL */}
              <aside
                aria-label="Matching CV and shareable URL"
                className="lg:col-span-4 rounded-2xl bg-[#091224] border border-white/15 p-6 shadow-2xl"
              >
                <p className="font-mono text-xs font-semibold uppercase tracking-wider text-[#F5C156]">
                  The Evidence Line · Best Matching CV
                </p>
                {recommendedCv && (
                  <div className="mt-3">
                    <h2 className="font-serif font-semibold text-xl text-white">
                      {recommendedCv.title}
                    </h2>
                    <p className="mt-1 text-xs font-mono text-[#38BDF8]">
                      Last updated: {recommendedCv.lastUpdated}
                    </p>
                    <p className="mt-2 text-sm text-slate-300 leading-relaxed">
                      {recommendedCv.focusSummary}
                    </p>
                    <div className="mt-4 pt-3 border-t border-white/10">
                      <a
                        href={`/cv/${recommendedCv.id}`}
                        onClick={(e) => handleLink(e, `/cv/${recommendedCv.id}`)}
                        className="font-mono text-xs font-semibold text-[#38BDF8] hover:text-white transition-colors"
                      >
                        Inspect or print this CV summary →
                      </a>
                    </div>
                  </div>
                )}

                <div className="mt-5 pt-4 border-t border-white/10 text-xs text-slate-300">
                  <p className="font-semibold text-white">Forward this exact view to a colleague:</p>
                  <p className="font-mono mt-1 select-all text-[#F5C156]">{route.slug}</p>
                </div>
              </aside>
            </div>
          </div>
        </div>
      </section>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 sm:py-14">
        {/* Highlight Verification Questions for This Route */}
        <section aria-label="Key evidence questions" className="pb-10 border-b border-[#E2E8F0]">
          <h2 className="font-serif font-semibold text-2xl sm:text-3xl text-[#0F172A]">
            How I approach {routeId === 'ai' ? 'AI verification & engineering' : routeId.replace('-', ' ')}
          </h2>
          <div className="mt-6 grid grid-cols-1 md:grid-cols-2 gap-6">
            {route.highlightQuestions.map((hq, index) => (
              <div key={index} className="rounded-2xl bg-white border border-[#E2E8F0] p-6 flex flex-col justify-between shadow-xs">
                <div>
                  <h3 className="font-serif font-semibold text-xl text-[#0F172A]">
                    “{hq.question}”
                  </h3>
                  <p className="mt-3 text-base text-[#475569] leading-relaxed">
                    {hq.answer}
                  </p>
                </div>
                {hq.evidenceLabel && hq.evidenceUrl && (
                  <div className="mt-5 pt-4 border-t border-[#E2E8F0]">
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
        <section aria-labelledby="route-examples-heading" className="py-10 border-b border-[#E2E8F0]">
          <div className="flex flex-wrap items-baseline justify-between gap-4">
            <h2
              id="route-examples-heading"
              className="font-serif font-semibold text-2xl sm:text-3xl text-[#0F172A]"
            >
              Selected Work Examples ({featuredStudies.length})
            </h2>
            <a
              href="/projects"
              onClick={(e) => handleLink(e, '/projects')}
              className="text-xs font-mono font-semibold uppercase tracking-wider text-[#1D4ED8] hover:underline"
            >
              See all work ({route.featuredWorkSlugs.length} of 5 shown) →
            </a>
          </div>

          <div className="mt-6 space-y-6">
            {featuredStudies.map((study) => (
              <article key={study.slug} className="rounded-2xl bg-white border border-[#E2E8F0] p-6 sm:p-8 shadow-xs">
                <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
                  <div className="lg:col-span-8">
                    <p className="font-mono text-xs font-semibold uppercase tracking-wider text-[#1D4ED8]">
                      {study.category} · {study.period} · {study.environmentType}
                    </p>
                    <h3 className="mt-1 font-serif font-semibold text-2xl text-[#0F172A]">
                      <a
                        href={`/work/${study.slug}`}
                        onClick={(e) => handleLink(e, `/work/${study.slug}`)}
                        className="hover:text-[#1D4ED8] transition-colors"
                      >
                        {study.title}
                      </a>
                    </h3>
                    {study.openingQuestion && (
                      <p className="mt-2 font-serif italic text-lg text-[#475569]">
                        “{study.openingQuestion}”
                      </p>
                    )}
                    <p className="mt-3 text-base text-[#475569] leading-relaxed">
                      {study.summary}
                    </p>

                    <div className="mt-4 rounded-xl bg-[#F8FAFC] border border-[#E2E8F0] p-4 space-y-1.5 text-sm">
                      <p className="text-[#1E293B]">
                        <strong className="text-[#0F172A]">In Plain English:</strong>{' '}
                        {study.twoLevel.simpleOverview}
                      </p>
                      <p className="text-[#475569]">
                        <strong className="text-[#1D4ED8]">Why It Matters:</strong>{' '}
                        {study.twoLevel.whyItMatters}
                      </p>
                    </div>

                    <div className="mt-4">
                      <a
                        href={`/work/${study.slug}`}
                        onClick={(e) => handleLink(e, `/work/${study.slug}`)}
                        className="btn-secondary text-xs"
                      >
                        Read complete case study →
                      </a>
                    </div>
                  </div>

                  <aside className="lg:col-span-4 border-t border-[#E2E8F0] pt-4 lg:border-t-0 lg:border-l lg:pl-6">
                    <p className="font-mono text-xs font-semibold uppercase tracking-wider text-[#475569]">
                      The Checking Margin
                    </p>
                    <p className="mt-2 text-sm text-[#475569] leading-relaxed">
                      {study.checkingMarginNote}
                    </p>
                    {study.evidenceLinks.length > 0 && (
                      <div className="mt-3 pt-3 border-t border-[#E2E8F0] space-y-2">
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
            className="font-serif font-semibold text-2xl text-[#0F172A]"
          >
            Relevant Education &amp; Academic Practice
          </h2>
          <div className="mt-5 grid grid-cols-1 md:grid-cols-2 gap-5">
            {matchingQualifications.map((qual) => (
              <div key={qual.id} className="bg-white border border-[#E2E8F0] p-5 shadow-sm">
                <div className="flex items-baseline justify-between gap-2">
                  <h3 className="font-serif font-semibold text-lg text-[#0F172A]">
                    {qual.title}
                  </h3>
                  <span className="font-mono text-xs font-semibold text-[#1D4ED8] shrink-0">
                    {qual.period}
                  </span>
                </div>
                <p className="mt-1 text-sm font-medium text-[#475569]">
                  {qual.institution}
                  {qual.awardingBody ? ` (Awarded by ${qual.awardingBody})` : ''}
                </p>
                <p className="mt-2 text-sm text-[#475569]">{qual.outcomeOrStatus}</p>
              </div>
            ))}
          </div>
        </section>
      </div>
    </div>
  );
};
