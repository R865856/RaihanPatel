import React, { useState, useEffect } from 'react';
import {
  caseStudies,
  getCaseStudyBySlug,
  WorkCategory,
  postForgeShowcaseData,
  brandVisualAssets,
  projectVisualMap
} from '../content/work';
import { useGitHubRepoTelemetry } from '../utils/liveTelemetry';
import { CheckingEndpointLink } from './BrandMark';

interface WorkIndexViewProps {
  onNavigate: (path: string) => void;
}

/**
 * Flagship Product Showcase & Live GitHub API Inspector for PostForge AI
 */
const PostForgeLiveShowcase: React.FC = () => {
  const { telemetry, loading, refreshTelemetry } = useGitHubRepoTelemetry(
    postForgeShowcaseData.githubApiRepo
  );

  return (
    <div className="rounded-2xl bg-white text-[#0F172A] border border-[#E2E8F0] overflow-hidden my-10">
      <div className="grid grid-cols-1 lg:grid-cols-12">
        <div className="lg:col-span-7 p-6 sm:p-10 flex flex-col justify-between">
          <div>
            <div className="flex flex-wrap items-center justify-between gap-2 text-xs text-[#475569]">
              <span className="font-mono font-semibold uppercase tracking-wider text-[#475569]">
                Flagship System Architecture · Founder &amp; Lead Engineer
              </span>
              <span className="font-mono font-semibold text-[#1D4ED8]">
                {telemetry.liveStatus === 'live-github-api'
                  ? 'Live GitHub REST API Connected'
                  : 'GitHub Repository Metadata'}
              </span>
            </div>

            <h2 className="mt-2 font-display text-2xl sm:text-4xl font-bold text-[#0F172A]">
              PostForge AI — Automated Publishing Engine
            </h2>
            <p className="mt-3 text-base text-[#334155] leading-relaxed">
              {telemetry.description}
            </p>

            {/* 3 Architecture Stage Nodes */}
            <div className="mt-8 grid grid-cols-1 sm:grid-cols-3 gap-4">
              {postForgeShowcaseData.architectureNodes.map((node) => (
                <div
                  key={node.stage}
                  className="rounded-xl border border-[#E2E8F0] bg-[#F8FAFC] p-4 flex flex-col justify-between"
                >
                  <div>
                    <p className="font-mono text-xs font-semibold text-[#1D4ED8]">
                      {node.stage}
                    </p>
                    <h3 className="mt-1.5 font-display text-base font-bold text-[#0F172A]">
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

          <div className="mt-8 pt-5 border-t border-[#E2E8F0] flex flex-wrap items-center justify-between gap-4">
            <CheckingEndpointLink
              href={telemetry.htmlUrl}
              label={`Inspect ${telemetry.fullName} on GitHub`}
              external
            />
            <button
              type="button"
              onClick={refreshTelemetry}
              disabled={loading}
              className="btn-secondary text-xs px-4 py-2 min-h-[38px]"
            >
              {loading ? 'Refreshing GitHub API…' : 'Refresh Live GitHub Data'}
            </button>
          </div>
        </div>

        {/* Right Column: Bespoke Three-Stage Hardware Sculpture + Live Commit Feed */}
        <div className="lg:col-span-5 bg-[#F8FAFC] border-t lg:border-t-0 lg:border-l border-[#E2E8F0] flex flex-col justify-between">
          <div className="aspect-[16/9] w-full overflow-hidden relative border-b border-[#E2E8F0]">
            <img
              src={brandVisualAssets.postforgeComposition}
              alt="Industrial design sculpture representing PostForge AI three-stage verification pipeline with cobalt fiber-optic conduits"
              referrerPolicy="no-referrer"
              className="h-full w-full object-cover"
            />
            <div className="absolute bottom-3 left-4 right-4 flex items-center justify-between rounded-lg bg-white/95 border border-[#E2E8F0] px-3 py-1.5 text-xs font-mono text-[#0F172A]">
              <span className="font-semibold">{telemetry.fullName}</span>
              <span className="text-[#1D4ED8]">{telemetry.language} · {telemetry.defaultBranch}</span>
            </div>
          </div>

          <div className="p-6 flex-1 flex flex-col justify-between">
            <div>
              <div className="flex items-center justify-between text-xs font-mono font-semibold text-[#475569]">
                <span>Real Repository Commit Feed</span>
                <span>Last push: {telemetry.pushedAt}</span>
              </div>

              <ul className="mt-3 space-y-2.5">
                {telemetry.latestCommits.map((commit, idx) => (
                  <li
                    key={`${commit.sha}-${idx}`}
                    className="rounded-lg bg-white border border-[#E2E8F0] p-3 text-xs"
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
  const [lightboxProject, setLightboxProject] = useState<{
    title: string;
    image: string;
    caption: string;
    medium: string;
  } | null>(null);

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setLightboxProject(null);
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, []);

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
    <div className="bg-white text-[#0F172A]">
      {/* Editorial Exhibition Header */}
      <section className="border-b border-[#E2E8F0] bg-[#F8FAFC]">
        <div className="mx-auto max-w-7xl px-4 py-14 sm:px-6 lg:px-8">
          <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6">
            <div>
              <p className="font-mono text-xs font-semibold uppercase tracking-widest text-[#1D4ED8]">
                Work · Selected Systems &amp; Case Studies
              </p>
              <h1 className="mt-2 font-display text-4xl sm:text-5xl font-bold text-[#0F172A]">
                Curated Engineering &amp; Technical Work
              </h1>
              <p className="mt-3 max-w-2xl text-base sm:text-lg text-[#475569] leading-relaxed">
                Each project documents the real engineering problem, my personal contribution, how the result was verified, and direct links to live repositories or deployed prototypes.
              </p>
            </div>
            <div className="flex flex-wrap items-center gap-3 shrink-0">
              <a
                href="/cybersecurity-lab"
                onClick={(e) => handleLink(e, '/cybersecurity-lab')}
                className="btn-secondary text-xs sm:text-sm"
              >
                Open Interactive Cybersecurity Lab →
              </a>
            </div>
          </div>
        </div>
      </section>

      <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8">
        {/* Flagship PostForge AI Live GitHub Showcase */}
        <PostForgeLiveShowcase />

        {/* Interactive Filter Controls */}
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-y border-[#E2E8F0] py-5">
          <div className="flex flex-wrap items-center gap-2">
            <span className="font-mono text-xs font-semibold text-[#475569] mr-1">
              Type:
            </span>
            {categories.map((cat) => (
              <button
                key={cat}
                type="button"
                onClick={() => setSelectedCategory(cat)}
                className={`px-3.5 py-1.5 text-xs font-medium rounded-lg border transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                  selectedCategory === cat
                    ? 'bg-[#0F172A] text-white border-[#0F172A] font-semibold'
                    : 'bg-white text-[#475569] border-[#E2E8F0] hover:border-[#0F172A] hover:text-[#0F172A]'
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
              { id: 'ai', label: 'AI & Software' },
              { id: 'cybersecurity', label: 'Cybersecurity' },
              { id: 'it-support', label: 'Systems & Support' }
            ].map((rt) => (
              <button
                key={rt.id}
                type="button"
                onClick={() => setSelectedRoute(rt.id)}
                className={`px-3.5 py-1.5 text-xs font-medium rounded-lg border transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                  selectedRoute === rt.id
                    ? 'bg-[#1D4ED8] text-white border-[#1D4ED8] font-semibold'
                    : 'bg-white text-[#475569] border-[#E2E8F0] hover:border-[#1D4ED8] hover:text-[#0F172A]'
                }`}
              >
                {rt.label}
              </button>
            ))}
          </div>
        </div>

        {/* Curated Editorial Case Studies — Large-Format Visual Spreads */}
        <div className="divide-y divide-[#E2E8F0]">
          {filteredStudies.map((study, index) => {
            const visual = projectVisualMap[study.slug] || {
              image: brandVisualAssets.postforgeComposition,
              caption: `Fig. 0${index + 1} — Verified Technical Architecture`,
              medium: study.environmentType
            };

            return (
              <article
                key={study.slug}
                className="group py-14 grid grid-cols-1 lg:grid-cols-12 gap-10 items-center"
              >
                {/* Visual Artwork Frame (6 cols) */}
                <div className="lg:col-span-6 space-y-2.5">
                  <div className="overflow-hidden rounded-2xl border border-[#E2E8F0] bg-[#F8FAFC] relative">
                    <div className="aspect-[16/9] w-full overflow-hidden">
                      <img
                        src={visual.image}
                        alt={`${study.title} visual architecture composition`}
                        referrerPolicy="no-referrer"
                        className="editorial-image-zoom h-full w-full object-cover object-center"
                      />
                    </div>
                    <button
                      type="button"
                      onClick={() =>
                        setLightboxProject({
                          title: study.title,
                          image: visual.image,
                          caption: visual.caption,
                          medium: visual.medium
                        })
                      }
                      className="absolute bottom-3 right-3 rounded-lg bg-white/95 backdrop-blur-sm border border-[#E2E8F0] px-3 py-1.5 font-mono text-xs font-semibold text-[#0F172A] hover:border-[#1D4ED8] hover:text-[#1D4ED8] transition-colors cursor-pointer"
                    >
                      Expand Artwork ⤢
                    </button>
                  </div>
                  <div className="flex items-center justify-between text-xs text-[#64748B] px-1">
                    <span className="font-serif italic">{visual.caption}</span>
                    <span className="font-mono text-[11px] shrink-0 ml-2">{visual.medium}</span>
                  </div>
                </div>

                {/* Editorial Case Study Summary (6 cols) */}
                <div className="lg:col-span-6 space-y-4">
                  <div className="flex flex-wrap items-center gap-2 text-xs font-mono text-[#475569]">
                    <span className="font-semibold text-[#1D4ED8]">0{index + 1}</span>
                    <span aria-hidden="true">·</span>
                    <span>{study.category}</span>
                    <span aria-hidden="true">·</span>
                    <span>{study.period}</span>
                  </div>

                  <h2 className="font-display text-2xl sm:text-3xl font-bold text-[#0F172A]">
                    <a
                      href={`/projects/${study.slug}`}
                      onClick={(e) => handleLink(e, `/projects/${study.slug}`)}
                      className="hover:text-[#1D4ED8] transition-colors"
                    >
                      {study.title}
                    </a>
                  </h2>

                  {study.openingQuestion && (
                    <p className="font-serif italic text-lg text-[#1E293B]">
                      “{study.openingQuestion}”
                    </p>
                  )}

                  <p className="text-base text-[#475569] leading-relaxed">
                    {study.summary}
                  </p>

                  <div className="pt-2 border-t border-[#E2E8F0] text-xs text-[#475569]">
                    <strong className="font-mono text-[#0F172A]">Verification Note:</strong>{' '}
                    {study.checkingMarginNote}
                  </div>

                  <div className="pt-3 flex flex-wrap items-center gap-4">
                    <a
                      href={`/projects/${study.slug}`}
                      onClick={(e) => handleLink(e, `/projects/${study.slug}`)}
                      className="btn-primary text-xs sm:text-sm"
                    >
                      Read Case Study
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
              </article>
            );
          })}
        </div>
      </div>

      {/* Fullscreen High-Resolution Artwork Lightbox Modal */}
      {lightboxProject && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label={`${lightboxProject.title} visual inspection`}
          className="fixed inset-0 z-50 bg-[#0F172A]/85 backdrop-blur-md flex items-center justify-center p-4 sm:p-8"
          onClick={() => setLightboxProject(null)}
        >
          <div
            className="max-w-5xl w-full rounded-2xl bg-white border border-[#E2E8F0] overflow-hidden shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="px-6 py-4 border-b border-[#E2E8F0] flex items-center justify-between gap-4">
              <div>
                <p className="font-mono text-xs font-semibold text-[#1D4ED8]">
                  {lightboxProject.medium}
                </p>
                <h3 className="font-display text-lg font-bold text-[#0F172A]">
                  {lightboxProject.title}
                </h3>
              </div>
              <button
                type="button"
                onClick={() => setLightboxProject(null)}
                className="btn-secondary text-xs px-3.5 py-1.5 min-h-[36px]"
              >
                Close ✕
              </button>
            </div>
            <div className="aspect-[16/9] w-full bg-[#F8FAFC] overflow-hidden">
              <img
                src={lightboxProject.image}
                alt={lightboxProject.title}
                referrerPolicy="no-referrer"
                className="h-full w-full object-cover"
              />
            </div>
            <div className="px-6 py-4 bg-white border-t border-[#E2E8F0] text-xs font-serif italic text-[#475569]">
              {lightboxProject.caption}
            </div>
          </div>
        </div>
      )}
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
        <div className="rounded-2xl bg-white border border-[#E2E8F0] p-8">
          <p className="font-mono text-xs font-semibold text-[#475569]">Case Study Not Found</p>
          <h1 className="mt-2 font-display text-3xl font-bold text-[#0F172A]">
            We could not find a project matching “{slug}”
          </h1>
          <div className="mt-6">
            <a
              href="/work"
              onClick={(e) => handleLink(e, '/work')}
              className="btn-primary text-sm"
            >
              Return to Work Index
            </a>
          </div>
        </div>
      </div>
    );
  }

  const visual = projectVisualMap[study.slug] || {
    image: brandVisualAssets.postforgeComposition,
    caption: 'Fig. 01 — Technical System Composition',
    medium: study.environmentType
  };

  return (
    <div className="bg-white text-[#0F172A]">
      <section className="border-b border-[#E2E8F0] bg-[#F8FAFC]">
        <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8">
          <div className="flex flex-wrap items-center gap-2 text-xs font-mono text-[#1D4ED8]">
            <a
              href="/work"
              onClick={(e) => handleLink(e, '/work')}
              className="font-semibold hover:underline"
            >
              ← Back to Selected Work
            </a>
            <span aria-hidden="true">·</span>
            <span className="text-[#475569] font-semibold">{study.category}</span>
            <span aria-hidden="true">·</span>
            <span className="text-[#475569]">{study.period}</span>
          </div>

          <div className="mt-6 grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
            <div className="lg:col-span-6 space-y-4">
              <h1 className="font-display text-3xl sm:text-5xl font-bold text-[#0F172A] leading-tight">
                {study.title}
              </h1>
              <p className="text-base sm:text-lg text-[#1D4ED8] font-semibold">
                {study.role} · {study.organisation}
              </p>
              <p className="text-base sm:text-lg text-[#334155] leading-relaxed">
                {study.summary}
              </p>

              {study.evidenceLinks.length > 0 && (
                <div className="pt-2 flex flex-wrap gap-4">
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

            <div className="lg:col-span-6">
              <div className="overflow-hidden rounded-2xl border border-[#E2E8F0] bg-white">
                <div className="aspect-[16/9] w-full overflow-hidden">
                  <img
                    src={visual.image}
                    alt={study.title}
                    referrerPolicy="no-referrer"
                    className="h-full w-full object-cover"
                  />
                </div>
                <div className="px-4 py-3 border-t border-[#E2E8F0] flex items-center justify-between text-xs text-[#64748B]">
                  <span className="font-serif italic">{visual.caption}</span>
                  <span className="font-mono text-[11px] shrink-0 ml-2">{visual.medium}</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <div className="mx-auto max-w-7xl px-4 py-14 sm:px-6 lg:px-8">
        {study.slug === 'postforge-ai' && <PostForgeLiveShowcase />}

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
          <div className="lg:col-span-8 divide-y divide-[#E2E8F0]">
            <section className="pb-10">
              <h2 className="font-mono text-xs font-semibold uppercase tracking-widest text-[#1D4ED8]">
                01. The Engineering Problem &amp; Context
              </h2>
              <div className="mt-4 space-y-4 text-base sm:text-lg text-[#1E293B] leading-relaxed">
                {study.editorialSections.problem.map((p, idx) => (
                  <p key={idx}>{p}</p>
                ))}
              </div>
            </section>

            <section className="py-10">
              <h2 className="font-mono text-xs font-semibold uppercase tracking-widest text-[#1D4ED8]">
                02. My Personal Contribution
              </h2>
              <ul className="mt-4 space-y-3 text-base text-[#1E293B] leading-relaxed">
                {study.editorialSections.personalContribution.map((item, idx) => (
                  <li key={idx} className="flex items-start gap-3">
                    <span className="font-mono text-xs font-bold text-[#1D4ED8] mt-1">
                      0{idx + 1}
                    </span>
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </section>

            <section className="py-10">
              <h2 className="font-mono text-xs font-semibold uppercase tracking-widest text-[#1D4ED8]">
                03. Verification &amp; Outcomes
              </h2>
              <ul className="mt-4 space-y-3 text-base text-[#1E293B] leading-relaxed">
                {study.editorialSections.howChecked.map((item, idx) => (
                  <li key={idx} className="flex items-start gap-3">
                    <span className="font-mono text-xs font-bold text-[#1D4ED8] mt-1">
                      0{idx + 1}
                    </span>
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </section>

            <section className="py-10">
              <h2 className="font-mono text-xs font-semibold uppercase tracking-widest text-[#1D4ED8]">
                04. Inspectable Primary Evidence
              </h2>
              <ul className="mt-4 space-y-3 text-base text-[#1E293B] leading-relaxed">
                {study.editorialSections.inspectableEvidence.map((item, idx) => (
                  <li key={idx} className="flex items-start gap-3">
                    <span className="font-mono text-xs font-bold text-[#1D4ED8] mt-1">
                      0{idx + 1}
                    </span>
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </section>

            <section className="pt-10">
              <h2 className="font-mono text-xs font-semibold uppercase tracking-widest text-[#1D4ED8]">
                05. Next Engineering Iterations
              </h2>
              <ul className="mt-4 space-y-3 text-base text-[#1E293B] leading-relaxed">
                {study.editorialSections.whatToImprove.map((item, idx) => (
                  <li key={idx} className="flex items-start gap-3">
                    <span className="font-mono text-xs font-bold text-[#1D4ED8] mt-1">
                      0{idx + 1}
                    </span>
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </section>
          </div>

          <aside className="lg:col-span-4 space-y-6">
            <div className="rounded-2xl bg-[#F8FAFC] border border-[#E2E8F0] p-6">
              <h2 className="font-mono text-xs font-semibold uppercase tracking-wider text-[#1D4ED8]">
                Verification Margin Note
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
              <div className="rounded-2xl bg-[#F8FAFC] border border-[#E2E8F0] p-6">
                <h2 className="font-mono text-xs font-semibold uppercase tracking-wider text-[#475569]">
                  Tooling &amp; Verification Transparency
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
