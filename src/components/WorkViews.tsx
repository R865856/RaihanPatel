import React, { useState } from 'react';
import {
  caseStudies,
  getCaseStudyBySlug,
  WorkCategory,
  postForgeShowcaseData,
  brandVisualAssets
} from '../content/work';
import { useGitHubRepoTelemetry } from '../utils/liveTelemetry';
import { CheckingEndpointLink } from './BrandMark';

interface WorkIndexViewProps {
  onNavigate: (path: string) => void;
}

/**
 * Flagship Product Showcase & Live GitHub API Inspector for PostForge AI
 * in High-Craft Light Mode (Anthropic / Stripe Press Style).
 */
const PostForgeLiveShowcase: React.FC = () => {
  const { telemetry, loading, refreshTelemetry } = useGitHubRepoTelemetry(
    postForgeShowcaseData.githubApiRepo
  );

  return (
    <div className="rounded-[8px] bg-white text-[#0F172A] border border-[#E2E8F0] overflow-hidden my-8 shadow-xs">
      <div className="grid grid-cols-1 lg:grid-cols-12">
        <div className="lg:col-span-7 p-6 sm:p-8 flex flex-col justify-between">
          <div>
            <div className="flex flex-wrap items-center justify-between gap-2 text-xs text-[#475569]">
              <span className="font-mono font-semibold uppercase tracking-wider text-[#475569]">
                Flagship Product Architecture · Founder &amp; Lead Engineer
              </span>
              <span className="font-mono font-semibold text-[#1D4ED8]">
                {telemetry.liveStatus === 'live-github-api'
                  ? '● Live GitHub REST API Connected'
                  : '● GitHub Repository Metadata'}
              </span>
            </div>

            <h2 className="mt-2 font-serif text-2xl sm:text-4xl font-semibold text-[#0F172A]">
              PostForge AI — Automated Publishing Engine
            </h2>
            <p className="mt-2 text-sm sm:text-base text-[#334155] leading-relaxed">
              {telemetry.description}
            </p>

            {/* 3 Architecture Stage Nodes */}
            <div className="mt-6 grid grid-cols-1 sm:grid-cols-3 gap-3.5">
              {postForgeShowcaseData.architectureNodes.map((node) => (
                <div
                  key={node.stage}
                  className="rounded-[6px] border border-[#E2E8F0] bg-[#F8FAFC] p-4 flex flex-col justify-between"
                >
                  <div>
                    <p className="font-mono text-xs font-semibold text-[#1D4ED8]">
                      {node.stage}
                    </p>
                    <h3 className="mt-1.5 font-serif text-base font-semibold text-[#0F172A]">
                      {node.title}
                    </h3>
                    <p className="mt-1.5 text-xs text-[#475569] leading-relaxed">
                      {node.description}
                    </p>
                  </div>
                  <p className="mt-3 pt-2.5 border-t border-[#E2E8F0] font-mono text-[0.7rem] text-[#475569]">
                    {node.checkSignal}
                  </p>
                </div>
              ))}
            </div>
          </div>

          <div className="mt-6 pt-5 border-t border-[#E2E8F0] flex flex-wrap items-center justify-between gap-4">
            <CheckingEndpointLink
              href={telemetry.htmlUrl}
              label={`Inspect ${telemetry.fullName} on GitHub`}
              external
            />
            <button
              type="button"
              onClick={refreshTelemetry}
              disabled={loading}
              className="px-3.5 py-1.5 text-xs font-mono font-semibold text-[#0F172A] bg-[#F8FAFC] border border-[#CBD5E1] hover:border-[#1D4ED8] rounded-[6px] transition-colors cursor-pointer"
            >
              {loading ? 'Refreshing GitHub API…' : 'Refresh Live GitHub Data'}
            </button>
          </div>
        </div>

        {/* Right Column: Daylight Studio Product Photography + Live GitHub Commit Feed */}
        <div className="lg:col-span-5 bg-[#F8FAFC] border-t lg:border-t-0 lg:border-l border-[#E2E8F0] flex flex-col justify-between">
          <div className="h-52 w-full overflow-hidden relative border-b border-[#E2E8F0]">
            <img
              src={brandVisualAssets.postforgeSystem}
              alt="Daylight studio photograph of precision desktop workflow controller and mechanical switch module"
              className="h-full w-full object-cover"
            />
            <div className="absolute bottom-2.5 left-4 right-4 flex items-center justify-between rounded-[4px] bg-white/95 border border-[#E2E8F0] px-3 py-1.5 text-xs font-mono text-[#0F172A] shadow-2xs">
              <span className="font-semibold">{telemetry.fullName}</span>
              <span className="text-[#1D4ED8]">{telemetry.language} · {telemetry.defaultBranch}</span>
            </div>
          </div>

          <div className="p-6 flex-1 flex flex-col justify-between">
            <div>
              <div className="flex items-center justify-between text-xs font-mono font-semibold text-[#475569]">
                <span>Real Repository Commit Feed</span>
                <span className="text-[#475569]">Last push: {telemetry.pushedAt}</span>
              </div>

              <ul className="mt-3 space-y-2.5">
                {telemetry.latestCommits.map((commit, idx) => (
                  <li
                    key={`${commit.sha}-${idx}`}
                    className="rounded-[6px] bg-white border border-[#E2E8F0] p-3 text-xs shadow-2xs"
                  >
                    <div className="flex items-center justify-between font-mono text-[#1D4ED8]">
                      <a
                        href={commit.url}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="font-semibold hover:underline"
                      >
                        commit {commit.sha} ↗
                      </a>
                      <span className="text-[#475569]">{commit.date}</span>
                    </div>
                    <p className="mt-1 text-[#0F172A] line-clamp-2">{commit.message}</p>
                  </li>
                ))}
              </ul>
            </div>

            <div className="mt-4 pt-3 border-t border-[#E2E8F0] flex items-center justify-between text-xs font-mono text-[#475569]">
              <span>Public Repository</span>
              <a
                href={`${telemetry.htmlUrl}/actions`}
                target="_blank"
                rel="noopener noreferrer"
                className="font-semibold text-[#1D4ED8] hover:underline"
              >
                Inspect GitHub Actions Workflows ↗
              </a>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export const WorkIndexView: React.FC<WorkIndexViewProps> = ({ onNavigate }) => {
  const [selectedCategory, setSelectedCategory] = useState<string>('All');
  const [selectedRoute, setSelectedRoute] = useState<string>('All');

  const categories: ('All' | WorkCategory)[] = [
    'All',
    'Independent Project',
    'Paid Internship',
    'Academic Lab'
  ];

  const filteredStudies = caseStudies.filter((study) => {
    if (study.archived) return false;
    const matchesCat =
      selectedCategory === 'All' || study.category === selectedCategory;
    const matchesRoute =
      selectedRoute === 'All' ||
      study.relevantRoutes.includes(selectedRoute as 'it-support' | 'cybersecurity' | 'ai');
    return matchesCat && matchesRoute;
  });

  const handleLink = (e: React.MouseEvent<HTMLAnchorElement>, path: string) => {
    e.preventDefault();
    onNavigate(path);
  };

  return (
    <div className="bg-[#F8FAFC] text-[#0F172A]">
      <section className="border-b border-[#E2E8F0] bg-[#F8FAFC]">
        <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8">
          <p className="font-mono text-xs font-semibold uppercase tracking-[0.16em] text-[#475569]">
            03 · Products, Projects &amp; Systems Architecture
          </p>
          <h1 className="mt-2 font-serif text-3xl sm:text-5xl font-semibold text-[#0F172A]">
            Engineering Projects &amp; Live Systems
          </h1>
          <p className="mt-3 max-w-3xl text-base sm:text-lg text-[#475569] leading-relaxed">
            Each system documents the engineering problem, what I built, how the result was verified, and direct links to live repositories or deployed prototypes.
          </p>
        </div>
      </section>

      <div className="mx-auto max-w-7xl px-4 py-10 sm:px-6 lg:px-8">
        {/* Flagship PostForge AI Live GitHub Showcase */}
        <PostForgeLiveShowcase />

        {/* Interactive Filter Controls */}
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-[#E2E8F0] pb-5">
          <div className="flex flex-wrap items-center gap-2">
            <span className="font-mono text-xs font-semibold text-[#475569] mr-1">
              Category:
            </span>
            {categories.map((cat) => (
              <button
                key={cat}
                type="button"
                onClick={() => setSelectedCategory(cat)}
                className={`px-3 py-1.5 text-xs font-medium rounded-[6px] border transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                  selectedCategory === cat
                    ? 'bg-[#1D4ED8] text-white border-[#1D4ED8] font-semibold'
                    : 'bg-white text-[#0F172A] border-[#E2E8F0] hover:border-[#1D4ED8]'
                }`}
              >
                {cat}
              </button>
            ))}
          </div>

          <div className="flex flex-wrap items-center gap-2">
            <span className="font-mono text-xs font-semibold text-[#475569] mr-1">
              Discipline:
            </span>
            {[
              { id: 'All', label: 'All Disciplines' },
              { id: 'cybersecurity', label: 'Cybersecurity' },
              { id: 'it-support', label: 'Systems & Support' },
              { id: 'ai', label: 'AI & Software' }
            ].map((rt) => (
              <button
                key={rt.id}
                type="button"
                onClick={() => setSelectedRoute(rt.id)}
                className={`px-3 py-1.5 text-xs font-medium rounded-[6px] border transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                  selectedRoute === rt.id
                    ? 'bg-[#1D4ED8] text-white border-[#1D4ED8] font-semibold'
                    : 'bg-white text-[#0F172A] border-[#E2E8F0] hover:border-[#1D4ED8]'
                }`}
              >
                {rt.label}
              </button>
            ))}
          </div>
        </div>

        {/* Case Studies Grid */}
        <div className="mt-8 space-y-6">
          {filteredStudies.map((study) => (
            <article
              key={study.slug}
              className="rounded-[8px] bg-white border border-[#E2E8F0] p-6 sm:p-8 shadow-2xs"
            >
              <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
                <div className="lg:col-span-8">
                  <div className="flex flex-wrap items-center gap-2 text-xs font-mono text-[#475569]">
                    <span className="font-semibold">{study.category}</span>
                    <span aria-hidden="true">·</span>
                    <span className="text-[#475569]">{study.organisation}</span>
                    <span aria-hidden="true">·</span>
                    <span className="text-[#475569]">{study.period}</span>
                  </div>

                  <h2 className="mt-2 font-serif text-2xl sm:text-3xl font-semibold text-[#0F172A]">
                    <a
                      href={`/projects/${study.slug}`}
                      onClick={(e) => handleLink(e, `/projects/${study.slug}`)}
                      className="hover:text-[#1D4ED8] transition-colors"
                    >
                      {study.title}
                    </a>
                  </h2>

                  {study.openingQuestion && (
                    <p className="mt-2 font-serif italic text-base text-[#1D4ED8]">
                      “{study.openingQuestion}”
                    </p>
                  )}

                  <p className="mt-3 text-base text-[#334155] leading-relaxed">
                    {study.summary}
                  </p>

                  <div className="mt-6 flex flex-wrap items-center gap-4">
                    <a
                      href={`/projects/${study.slug}`}
                      onClick={(e) => handleLink(e, `/projects/${study.slug}`)}
                      className="btn-primary text-xs px-4 py-2"
                    >
                      Inspect Full Case Study
                    </a>
                    {study.evidenceLinks.map((ev) => (
                      <CheckingEndpointLink
                        key={ev.url}
                        href={ev.url}
                        label={ev.label}
                        external={ev.external}
                        onNavigate={onNavigate}
                      />
                    ))}
                  </div>
                </div>

                <aside className="lg:col-span-4 rounded-[6px] bg-[#F8FAFC] border border-[#E2E8F0] p-5 flex flex-col justify-between">
                  <div>
                    <p className="font-mono text-xs font-semibold uppercase tracking-wider text-[#475569]">
                      Environment &amp; Verification
                    </p>
                    <p className="mt-1.5 text-sm font-semibold text-[#0F172A]">
                      {study.statusLabel}
                    </p>
                    <p className="mt-2.5 text-xs text-[#475569] leading-relaxed">
                      {study.checkingMarginNote}
                    </p>
                  </div>

                  <div className="mt-4 pt-3 border-t border-[#E2E8F0] text-xs text-[#475569]">
                    <span>Relevant domains: </span>
                    <span className="text-[#1D4ED8] font-mono font-semibold">
                      {study.relevantRoutes.join(' · ')}
                    </span>
                  </div>
                </aside>
              </div>
            </article>
          ))}
        </div>
      </div>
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
      <div className="mx-auto max-w-4xl px-4 py-16 sm:px-6">
        <div className="rounded-[8px] bg-white border border-[#E2E8F0] p-8 shadow-xs">
          <p className="font-mono text-xs font-semibold text-[#475569]">Case Study Not Found</p>
          <h1 className="mt-2 font-serif text-3xl font-semibold text-[#0F172A]">
            We could not find a project matching “{slug}”
          </h1>
          <div className="mt-6">
            <a
              href="/projects"
              onClick={(e) => handleLink(e, '/projects')}
              className="btn-primary text-sm"
            >
              Return to Projects Index
            </a>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="bg-[#F8FAFC] text-[#0F172A]">
      <section className="border-b border-[#E2E8F0] bg-[#F8FAFC]">
        <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8">
          <div className="flex flex-wrap items-center gap-2 text-xs font-mono text-[#1D4ED8]">
            <a
              href="/projects"
              onClick={(e) => handleLink(e, '/projects')}
              className="font-semibold hover:underline"
            >
              ← All Projects
            </a>
            <span aria-hidden="true">·</span>
            <span className="text-[#475569] font-semibold">{study.category}</span>
            <span aria-hidden="true">·</span>
            <span className="text-[#475569]">{study.period}</span>
          </div>

          <h1 className="mt-3 font-serif text-3xl sm:text-5xl font-semibold text-[#0F172A]">
            {study.title}
          </h1>
          <p className="mt-2 text-base sm:text-lg text-[#1D4ED8] font-semibold">
            {study.role} · {study.organisation}
          </p>
          <p className="mt-4 max-w-3xl text-base sm:text-lg text-[#334155] leading-relaxed">
            {study.summary}
          </p>

          {study.evidenceLinks.length > 0 && (
            <div className="mt-6 flex flex-wrap gap-4">
              {study.evidenceLinks.map((ev) => (
                <CheckingEndpointLink
                  key={ev.url}
                  href={ev.url}
                  label={ev.label}
                  external={ev.external}
                  onNavigate={onNavigate}
                />
              ))}
            </div>
          )}
        </div>
      </section>

      <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8">
        {study.slug === 'postforge-ai' && <PostForgeLiveShowcase />}

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          <div className="lg:col-span-8 space-y-6">
            <section className="rounded-[8px] bg-white border border-[#E2E8F0] p-6 sm:p-8 shadow-2xs">
              <h2 className="font-mono text-xs font-semibold uppercase tracking-wider text-[#475569]">
                01. The Engineering Problem &amp; Context
              </h2>
              <div className="mt-3 space-y-3 text-base text-[#1E293B] leading-relaxed">
                {study.editorialSections.problem.map((p, idx) => (
                  <p key={idx}>{p}</p>
                ))}
              </div>
            </section>

            <section className="rounded-[8px] bg-white border border-[#E2E8F0] p-6 sm:p-8 shadow-2xs">
              <h2 className="font-mono text-xs font-semibold uppercase tracking-wider text-[#475569]">
                02. What I Personally Built &amp; Contributed
              </h2>
              <ul className="mt-3 list-disc pl-5 space-y-2.5 text-base text-[#1E293B] leading-relaxed">
                {study.editorialSections.personalContribution.map((item, idx) => (
                  <li key={idx}>{item}</li>
                ))}
              </ul>
            </section>

            <section className="rounded-[8px] bg-white border border-[#E2E8F0] p-6 sm:p-8 shadow-2xs">
              <h2 className="font-mono text-xs font-semibold uppercase tracking-wider text-[#475569]">
                03. How the Result Was Checked &amp; Verified
              </h2>
              <ul className="mt-3 list-disc pl-5 space-y-2.5 text-base text-[#1E293B] leading-relaxed">
                {study.editorialSections.howChecked.map((item, idx) => (
                  <li key={idx}>{item}</li>
                ))}
              </ul>
            </section>

            <section className="rounded-[8px] bg-white border border-[#E2E8F0] p-6 sm:p-8 shadow-2xs">
              <h2 className="font-mono text-xs font-semibold uppercase tracking-wider text-[#475569]">
                04. Inspectable Primary Evidence
              </h2>
              <ul className="mt-3 list-disc pl-5 space-y-2.5 text-base text-[#1E293B] leading-relaxed">
                {study.editorialSections.inspectableEvidence.map((item, idx) => (
                  <li key={idx}>{item}</li>
                ))}
              </ul>
            </section>

            <section className="rounded-[8px] bg-white border border-[#E2E8F0] p-6 sm:p-8 shadow-2xs">
              <h2 className="font-mono text-xs font-semibold uppercase tracking-wider text-[#475569]">
                05. Next Engineering Iterations
              </h2>
              <ul className="mt-3 list-disc pl-5 space-y-2.5 text-base text-[#1E293B] leading-relaxed">
                {study.editorialSections.whatToImprove.map((item, idx) => (
                  <li key={idx}>{item}</li>
                ))}
              </ul>
            </section>
          </div>

          <aside className="lg:col-span-4 space-y-6">
            <div className="rounded-[8px] bg-white border border-[#E2E8F0] p-6 shadow-2xs">
              <h2 className="font-mono text-xs font-semibold uppercase tracking-wider text-[#1D4ED8]">
                Verification Summary
              </h2>
              <p className="mt-2 text-sm font-semibold text-[#0F172A]">
                {study.environmentType}
              </p>
              <p className="mt-2 text-sm text-[#475569] leading-relaxed">
                {study.checkingMarginNote}
              </p>

              {study.evidenceLinks.length > 0 && (
                <div className="mt-4 pt-4 border-t border-[#E2E8F0] space-y-2">
                  {study.evidenceLinks.map((ev) => (
                    <div key={ev.url}>
                      <CheckingEndpointLink
                        href={ev.url}
                        label={ev.label}
                        external={ev.external}
                        onNavigate={onNavigate}
                      />
                    </div>
                  ))}
                </div>
              )}
            </div>

            {study.aiTransparencyNote && (
              <div className="rounded-xl bg-[#F8FAFC] border border-[#E2E8F0] p-6">
                <h2 className="font-mono text-xs font-semibold uppercase tracking-wider text-[#475569]">
                  Engineering &amp; Tooling Transparency
                </h2>
                <div className="mt-3 space-y-3 text-xs leading-relaxed">
                  <div>
                    <strong className="text-[#0F172A] block">
                      What AI Assisted With:
                    </strong>
                    <p className="mt-1 text-[#475569]">
                      {study.aiTransparencyNote.aiAssistedWith}
                    </p>
                  </div>
                  <div className="border-t border-[#E2E8F0] pt-3">
                    <strong className="text-[#1D4ED8] block">
                      Personally Engineered &amp; Verified:
                    </strong>
                    <p className="mt-1 text-[#1E293B]">
                      {study.aiTransparencyNote.personallyDesignedAndTested}
                    </p>
                  </div>
                </div>
              </div>
            )}
          </aside>
        </div>
      </div>
    </div>
  );
};
