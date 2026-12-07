import React, { useState, useEffect } from 'react';
import {
  caseStudies,
  getCaseStudyBySlug,
  WorkCategory,
  postForgeShowcaseData,
  brandVisualAssets,
  projectVisualMap,
  cyberLabExercises
} from '../content/work';
import { useGitHubRepoTelemetry } from '../utils/liveTelemetry';
import { CheckingEndpointLink } from './BrandMark';

interface WorkIndexViewProps {
  onNavigate: (path: string) => void;
}

/**
 * Interactive Flagship Product Studio Keynote & Live GitHub Inspector for PostForge AI
 */
const PostForgeLiveShowcase: React.FC<{
  onNavigate?: (path: string) => void;
  isDetailView?: boolean;
}> = ({ onNavigate, isDetailView = false }) => {
  const { telemetry, loading, refreshTelemetry } = useGitHubRepoTelemetry(
    postForgeShowcaseData.githubApiRepo
  );
  const [activeStageIdx, setActiveStageIdx] = useState<number>(0);

  const stageInspectionPayloads = [
    {
      stageCode: 'STAGE 01 · HUMAN APPROVAL GATE',
      interfacePreviewTitle: 'Mobile Approval Dashboard & Duplicate Lock State',
      statusSignal: 'DRAFT_APPROVED · DUPLICATE_LOCK_ARMED',
      diagramStep: 1,
      logLines: [
        '[dashboard] Draft #PF-2026-1202 loaded for human review',
        '[check] Author approval signature: CONFIRMED (Raihan Patel)',
        '[guard] Idempotency hash sha256:8f4a...c91e locked in queue state',
        '[queue] Ready for scheduled GitHub Actions window'
      ],
      contributionNote:
        'Designed the human-in-the-loop requirement: no AI-assisted draft can enter the publishing schedule without explicit human approval and duplicate-prevention lock.'
    },
    {
      stageCode: 'STAGE 02 · SCHEDULED WORKFLOW RUNNER',
      interfacePreviewTitle: 'GitHub Actions Cron Runner & Secrets Hygiene',
      statusSignal: 'WORKFLOW_DISPATCHED · ENV_SECRETS_VERIFIED',
      diagramStep: 2,
      logLines: [
        '[github-actions] Cron trigger activated (.github/workflows/publish.yml)',
        '[secrets] OAuth token read strictly from GitHub Environment Secrets',
        '[idempotency] Verified item #PF-2026-1202 has zero prior dispatch records',
        '[dispatch] Executing authenticated POST request to LinkedIn REST endpoint'
      ],
      contributionNote:
        'Integrated GitHub Actions scheduling, isolated credentials in repository environment secrets, and engineered recovery paths for failed or delayed workflow runs.'
    },
    {
      stageCode: 'STAGE 03 · END-TO-END PUBLICATION PROOF',
      interfacePreviewTitle: 'Downstream API Response vs. Rendered Feed Check',
      statusSignal: 'HTTP_201_CREATED · FEED_RENDER_VERIFIED',
      diagramStep: 3,
      logLines: [
        '[api-response] LinkedIn REST API returned HTTP 201 Created (urn:li:share:...)',
        '[verification] Separating Signal 1 (Queue), Signal 2 (API Log), Signal 3 (Live Feed)',
        '[end-to-end] Confirmed visible post rendered on target profile feed',
        '[state] Marked item PUBLISHED only after all 3 checkpoints succeeded'
      ],
      contributionNote:
        'Treated queue state, HTTP response logs, and visible rendered publication on LinkedIn as three distinct pieces of evidence so silent failures are never hidden.'
    }
  ];

  const activeInspection =
    stageInspectionPayloads[activeStageIdx] || stageInspectionPayloads[0];

  const handleLink = (e: React.MouseEvent<HTMLAnchorElement>, path: string) => {
    if (!onNavigate) return;
    e.preventDefault();
    onNavigate(path);
  };

  return (
    <section
      aria-labelledby="postforge-studio-showcase-heading"
      className="rounded-3xl bg-[#050914] text-white border border-[#1E293B] shadow-2xl overflow-hidden my-10"
    >
      {/* Top Studio Product Bar */}
      <div className="px-6 py-4 bg-[#081022] border-b border-white/10 flex flex-wrap items-center justify-between gap-3 text-xs font-mono">
        <div className="flex flex-wrap items-center gap-2.5">
          <span className="text-[#F5C156] font-semibold uppercase tracking-widest">
            FLAGSHIP PRODUCT STUDIO · POSTFORGE AI
          </span>
          <span aria-hidden="true" className="text-white/25">·</span>
          <span className="text-slate-300">Founder &amp; Lead Developer</span>
        </div>
        <div className="flex items-center gap-3">
          <span className="text-[#38BDF8]">
            {telemetry.liveStatus === 'live-github-api'
              ? 'Live GitHub REST API Connected'
              : 'Verified GitHub Repository Telemetry'}
          </span>
          <button
            type="button"
            onClick={refreshTelemetry}
            disabled={loading}
            className="px-2.5 py-1 rounded-md bg-white/5 border border-white/15 text-slate-200 hover:border-[#38BDF8] hover:text-white transition-colors cursor-pointer"
          >
            {loading ? 'Syncing…' : 'Sync API ↻'}
          </button>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12">
        {/* Left Column (7 cols): Interactive Architecture Diagram & Stage Simulator */}
        <div className="lg:col-span-7 p-6 sm:p-10 flex flex-col justify-between space-y-8">
          <div className="space-y-4">
            <h2
              id="postforge-studio-showcase-heading"
              className="font-serif text-3xl sm:text-4xl font-bold text-white tracking-tight"
            >
              PostForge <span className="text-[#38BDF8]">AI</span> — Automated Publishing Engine
            </h2>
            <p className="font-serif italic text-lg text-[#F5C156]">
              “The scheduled time passed. Did the post actually publish?”
            </p>
            <p className="text-sm sm:text-base text-slate-300 leading-relaxed">
              {telemetry.description}
            </p>
          </div>

          {/* Interactive 3-Stage Architecture Diagram SVG */}
          <div className="rounded-2xl bg-[#081124] border border-white/15 p-5 space-y-4">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <span className="font-mono text-xs font-semibold uppercase tracking-wider text-[#38BDF8]">
                Interactive Architecture &amp; Verification Pipeline
              </span>
              <span className="font-mono text-[11px] text-slate-400">
                Click any stage node below to inspect live telemetry
              </span>
            </div>

            <svg
              viewBox="0 0 660 115"
              className="w-full h-auto"
              role="img"
              aria-label="PostForge AI Three-Stage Verification Architecture Diagram"
            >
              {/* Stage 1 Box */}
              <rect
                x="10"
                y="15"
                width="185"
                height="85"
                rx="8"
                fill={activeStageIdx === 0 ? '#112244' : '#060C1A'}
                stroke={activeStageIdx === 0 ? '#E5A93C' : '#334155'}
                strokeWidth={activeStageIdx === 0 ? '2' : '1.2'}
              />
              <text x="24" y="38" fill="#F5C156" fontSize="10" fontFamily="monospace" fontWeight="600">
                01 · APPROVAL GATE
              </text>
              <text x="24" y="58" fill="#FFFFFF" fontSize="12" fontWeight="700">
                Mobile Dashboard
              </text>
              <text x="24" y="76" fill="#94A3B8" fontSize="10" fontFamily="monospace">
                Human Review + Lock
              </text>

              {/* Connector 1 -> 2 */}
              <path d="M195 57 H235" stroke="#38BDF8" strokeWidth="2" strokeDasharray="4 3" />
              <polygon points="232,53 240,57 232,61" fill="#38BDF8" />

              {/* Stage 2 Box */}
              <rect
                x="240"
                y="15"
                width="185"
                height="85"
                rx="8"
                fill={activeStageIdx === 1 ? '#112244' : '#060C1A'}
                stroke={activeStageIdx === 1 ? '#E5A93C' : '#334155'}
                strokeWidth={activeStageIdx === 1 ? '2' : '1.2'}
              />
              <text x="254" y="38" fill="#38BDF8" fontSize="10" fontFamily="monospace" fontWeight="600">
                02 · WORKFLOW RUNNER
              </text>
              <text x="254" y="58" fill="#FFFFFF" fontSize="12" fontWeight="700">
                GitHub Actions Cron
              </text>
              <text x="254" y="76" fill="#94A3B8" fontSize="10" fontFamily="monospace">
                Secrets &amp; Idempotency
              </text>

              {/* Connector 2 -> 3 */}
              <path d="M425 57 H465" stroke="#E5A93C" strokeWidth="2" strokeDasharray="4 3" />
              <polygon points="462,53 470,57 462,61" fill="#E5A93C" />

              {/* Stage 3 Box */}
              <rect
                x="470"
                y="15"
                width="180"
                height="85"
                rx="8"
                fill={activeStageIdx === 2 ? '#112244' : '#060C1A'}
                stroke={activeStageIdx === 2 ? '#E5A93C' : '#334155'}
                strokeWidth={activeStageIdx === 2 ? '2' : '1.2'}
              />
              <text x="484" y="38" fill="#F5C156" fontSize="10" fontFamily="monospace" fontWeight="600">
                03 · END-TO-END PROOF
              </text>
              <text x="484" y="58" fill="#FFFFFF" fontSize="12" fontWeight="700">
                LinkedIn REST API
              </text>
              <text x="484" y="76" fill="#94A3B8" fontSize="10" fontFamily="monospace">
                API Log + Feed Render
              </text>
            </svg>

            {/* Stage Selector Buttons */}
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-2.5">
              {postForgeShowcaseData.architectureNodes.map((node, idx) => {
                const isSelected = idx === activeStageIdx;
                return (
                  <button
                    key={node.stage}
                    type="button"
                    onClick={() => setActiveStageIdx(idx)}
                    className={`p-3 rounded-xl border text-left transition-colors cursor-pointer ${
                      isSelected
                        ? 'bg-[#112244] border-[#E5A93C] text-white'
                        : 'bg-[#060C1A] border-white/10 text-slate-300 hover:border-white/30'
                    }`}
                  >
                    <span className="block font-mono text-[11px] font-semibold text-[#F5C156]">
                      {node.stage}
                    </span>
                    <span className="mt-0.5 block font-sans text-xs font-semibold text-white">
                      {node.title}
                    </span>
                  </button>
                );
              })}
            </div>

            {/* Interactive Log & Interface Preview Terminal */}
            <div className="rounded-xl bg-[#040812] border border-white/10 p-4 space-y-2.5 font-mono text-xs">
              <div className="flex flex-wrap items-center justify-between gap-2 border-b border-white/10 pb-2">
                <span className="text-[#F5C156] font-semibold">
                  {activeInspection.interfacePreviewTitle}
                </span>
                <span className="text-[#38BDF8] text-[11px]">
                  {activeInspection.statusSignal}
                </span>
              </div>
              <div className="space-y-1 text-slate-300 text-[11px] leading-relaxed">
                {activeInspection.logLines.map((line, i) => (
                  <div key={i}>{line}</div>
                ))}
              </div>
              <p className="pt-2 border-t border-white/10 font-sans text-xs text-slate-300">
                <strong className="text-white">My Contribution:</strong>{' '}
                {activeInspection.contributionNote}
              </p>
            </div>
          </div>

          <div className="pt-2 flex flex-wrap items-center justify-between gap-4">
            <div className="flex flex-wrap items-center gap-3">
              {!isDetailView && onNavigate && (
                <a
                  href="/projects/postforge-ai"
                  onClick={(e) => handleLink(e, '/projects/postforge-ai')}
                  className="btn-gold-launch text-xs sm:text-sm px-5 py-2.5 min-h-[44px]"
                >
                  Open Complete PostForge Case Study →
                </a>
              )}
              <a
                href={telemetry.htmlUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center min-h-[44px] px-4 py-2 rounded-full text-xs sm:text-sm font-semibold text-white border border-white/25 bg-white/5 hover:bg-white/15 transition-colors whitespace-nowrap"
              >
                Inspect Code on GitHub ({telemetry.fullName}) ↗
              </a>
            </div>
          </div>
        </div>

        {/* Right Column (5 cols): 8K Product Stage Artwork + Real GitHub Commit Stream */}
        <div className="lg:col-span-5 bg-[#081022] border-t lg:border-t-0 lg:border-l border-white/10 flex flex-col justify-between">
          <div className="aspect-[16/9] w-full overflow-hidden relative border-b border-white/10">
            <img
              src={brandVisualAssets.postforgeFlagshipStage}
              alt="PostForge AI three-stage verification pipeline hardware and software visualization"
              referrerPolicy="no-referrer"
              className="h-full w-full object-cover"
            />
            <div className="absolute bottom-3 left-4 right-4 flex items-center justify-between rounded-lg bg-[#050914]/90 backdrop-blur-md border border-white/15 px-3 py-1.5 text-xs font-mono text-white">
              <span className="font-semibold text-[#F5C156]">{telemetry.fullName}</span>
              <span className="text-[#38BDF8]">{telemetry.language} · {telemetry.defaultBranch}</span>
            </div>
          </div>

          <div className="p-6 sm:p-8 flex-1 flex flex-col justify-between space-y-6">
            <div>
              <div className="flex items-center justify-between text-xs font-mono text-slate-300">
                <span className="font-semibold text-[#F5C156] uppercase tracking-wider">
                  Live Repository Commit Stream
                </span>
                <span>Last push: {telemetry.pushedAt}</span>
              </div>

              <ul className="mt-4 space-y-3">
                {telemetry.latestCommits.map((commit, idx) => (
                  <li
                    key={`${commit.sha}-${idx}`}
                    className="rounded-xl bg-[#050914] border border-white/10 p-3.5 text-xs"
                  >
                    <div className="flex items-center justify-between font-mono text-[#38BDF8]">
                      <a
                        href={commit.url}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="font-semibold hover:underline"
                      >
                        commit {commit.sha} ↗
                      </a>
                      <span className="text-slate-400">{commit.date}</span>
                    </div>
                    <p className="mt-1.5 text-slate-200 line-clamp-2 leading-relaxed">
                      {commit.message}
                    </p>
                  </li>
                ))}
              </ul>
            </div>

            <div className="pt-4 border-t border-white/10 flex items-center justify-between text-xs font-mono text-slate-300">
              <span>Verified HTTP 200 Repository</span>
              <a
                href={`${telemetry.htmlUrl}/actions`}
                target="_blank"
                rel="noopener noreferrer"
                className="font-semibold text-[#F5C156] hover:text-white transition-colors"
              >
                Inspect GitHub Actions ↗
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export const WorkIndexView: React.FC<WorkIndexViewProps> = ({ onNavigate }) => {
  const [selectedCategory, setSelectedCategory] = useState<string>('All');
  const [activeCyberLabIdx, setActiveCyberLabIdx] = useState<number>(0);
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
    return selectedCategory === 'All' || study.category === selectedCategory;
  });

  const handleLink = (e: React.MouseEvent<HTMLAnchorElement>, path: string) => {
    e.preventDefault();
    onNavigate(path);
  };

  const activeCyberExercise =
    cyberLabExercises[activeCyberLabIdx] || cyberLabExercises[0];

  return (
    <div className="bg-[#FAF8F5] text-[#0F172A]">
      {/* =====================================================================
          ACT I: PRODUCT STUDIO & TECHNICAL CASE-STUDY MASTHEAD
          Cohesive Deep Midnight Navy, Warm Gold & Electric Azure Visual System
         ===================================================================== */}
      <section className="relative overflow-hidden bg-[#050914] text-white border-b border-white/10">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 overflow-hidden"
        >
          <div className="absolute -top-24 right-1/4 w-[820px] h-[420px] rounded-full bg-[radial-gradient(ellipse_at_center,rgba(56,189,248,0.14)_0%,rgba(229,169,60,0.08)_45%,transparent_75%)]" />
        </div>

        <div className="relative z-10 mx-auto max-w-7xl px-4 py-14 sm:px-6 lg:px-8 lg:py-18">
          <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-8">
            <div className="space-y-4 max-w-3xl">
              <p className="font-mono text-xs font-semibold uppercase tracking-widest text-[#F5C156]">
                Product Studio · Selected Engineering &amp; Defensive Security Systems
              </p>
              <h1 className="font-serif text-4xl sm:text-5xl lg:text-[3.4rem] font-bold text-white tracking-tight leading-[1.06]">
                Real Systems, Architecture &amp; Verified <span className="text-[#38BDF8]">Proof</span>
              </h1>
              <p className="text-base sm:text-lg text-slate-300 leading-relaxed">
                Rather than presenting a wall of generic portfolio cards, every project here is documented as an inspectable engineering system—complete with architecture diagrams, personal contributions, failure-isolation checks, and genuine repositories or live deployments.
              </p>
            </div>

            <div className="flex flex-wrap items-center gap-3 shrink-0">
              <a
                href="/cybersecurity-lab"
                onClick={(e) => handleLink(e, '/cybersecurity-lab')}
                className="btn-gold-launch text-xs sm:text-sm px-5 py-2.5 min-h-[46px]"
              >
                Open Defensive Cybersecurity Lab →
              </a>
            </div>
          </div>

          {/* Studio Index Pillars */}
          <div className="mt-10 pt-8 border-t border-white/10 grid grid-cols-1 sm:grid-cols-3 gap-6 text-xs">
            <div className="space-y-1">
              <span className="font-mono text-[#F5C156] uppercase tracking-wider font-semibold">
                01 · Flagship Product Engine
              </span>
              <p className="font-serif text-base font-bold text-white">
                PostForge AI (SalamCircle/postforge-ai)
              </p>
              <p className="text-slate-400">
                Human-in-the-loop LinkedIn publishing with 3-stage verification &amp; GitHub Actions.
              </p>
            </div>
            <div className="space-y-1">
              <span className="font-mono text-[#38BDF8] uppercase tracking-wider font-semibold">
                02 · Defensive Cybersecurity
              </span>
              <p className="font-serif text-base font-bold text-white">
                UCEN Manchester &amp; Cisco Packet Tracer Labs
              </p>
              <p className="text-slate-400">
                SSHv2 cryptographic transport hardening, VTY line restriction &amp; 3-subnet diagnostics.
              </p>
            </div>
            <div className="space-y-1">
              <span className="font-mono text-[#F5C156] uppercase tracking-wider font-semibold">
                03 · Commercial Sprints &amp; Full-Stack
              </span>
              <p className="font-serif text-base font-bold text-white">
                EY Smart Futures, ConnectMuslim &amp; Zoventrix
              </p>
              <p className="text-slate-400">
                Timed live prototypes (EcoGlow &amp; MealMind AI), Docker/PostgreSQL diagnostics &amp; carton arithmetic.
              </p>
            </div>
          </div>
        </div>
      </section>

      <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8">
        {/* =====================================================================
            ACT II: FLAGSHIP PRODUCT STUDIO SHOWCASE — POSTFORGE AI
           ===================================================================== */}
        <PostForgeLiveShowcase onNavigate={onNavigate} />

        {/* =====================================================================
            ACT III: DISTINCT CYBERSECURITY ENGINEERING VISUAL TREATMENT
            Dedicated dark-mode technical showcase for UCEN Manchester & Packet Tracer
           ===================================================================== */}
        <section
          aria-labelledby="cybersecurity-studio-treatment-heading"
          className="my-16 rounded-3xl bg-[#060D1E] text-white border border-[#38BDF8]/35 shadow-2xl overflow-hidden"
        >
          <div className="px-6 py-4 bg-[#09142B] border-b border-white/10 flex flex-wrap items-center justify-between gap-3 text-xs font-mono">
            <div className="flex items-center gap-2.5">
              <span className="text-[#38BDF8] font-semibold uppercase tracking-widest">
                DEFENSIVE CYBERSECURITY ARCHITECTURE · UCEN MANCHESTER
              </span>
            </div>
            <span className="text-[#F5C156]">
              FdSc Cyber Security (Awarded by Manchester Metropolitan University)
            </span>
          </div>

          <div className="p-6 sm:p-10 grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
            {/* Left Column (6 cols): Network Topology Blueprint & Interactive Lab Switcher */}
            <div className="lg:col-span-6 space-y-5">
              <div className="overflow-hidden rounded-2xl border border-[#38BDF8]/40 bg-[#040814] relative">
                <div className="aspect-[16/9] w-full overflow-hidden">
                  <img
                    src={brandVisualAssets.cyberDefensiveArchitecture}
                    alt="Defensive cybersecurity three-subnet optical topology with SSHv2 encrypted transport and packet inspection"
                    referrerPolicy="no-referrer"
                    className="h-full w-full object-cover object-center"
                  />
                </div>
                <button
                  type="button"
                  onClick={() =>
                    setLightboxProject({
                      title: 'UCEN Manchester & Cisco Networking Academy Labs',
                      image: brandVisualAssets.cyberDefensiveArchitecture,
                      caption:
                        'Fig. 03 — Cryptographic Transport Hardening (SSHv2 VTY Restriction & Three-Subnet Fault Isolation)',
                      medium: 'Cisco Packet Tracer · Defensive Threat Detection'
                    })
                  }
                  className="absolute bottom-3 right-3 rounded-lg bg-[#050914]/90 backdrop-blur-md border border-[#38BDF8]/50 px-3 py-1.5 font-mono text-xs font-semibold text-white hover:border-[#F5C156] hover:text-[#F5C156] transition-colors cursor-pointer"
                >
                  Inspect Topology Plate ⤢
                </button>
              </div>

              <div className="grid grid-cols-2 sm:grid-cols-4 gap-2">
                {cyberLabExercises.map((lab, idx) => {
                  const isSelected = idx === activeCyberLabIdx;
                  return (
                    <button
                      key={lab.id}
                      type="button"
                      onClick={() => setActiveCyberLabIdx(idx)}
                      className={`p-2.5 rounded-xl border text-left transition-colors cursor-pointer ${
                        isSelected
                          ? 'bg-[#102142] border-[#38BDF8] text-white'
                          : 'bg-[#081022] border-white/10 text-slate-300 hover:border-white/30'
                      }`}
                    >
                      <span className="block font-mono text-[10px] font-semibold text-[#F5C156]">
                        {lab.code}
                      </span>
                      <span className="mt-0.5 block font-sans text-xs font-semibold truncate">
                        {lab.domain}
                      </span>
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Right Column (6 cols): Interactive Verification Commands & Case Study Entry */}
            <div className="lg:col-span-6 space-y-5">
              <div>
                <p className="font-mono text-xs font-semibold uppercase tracking-widest text-[#F5C156]">
                  {activeCyberExercise.code} · {activeCyberExercise.environment}
                </p>
                <h2
                  id="cybersecurity-studio-treatment-heading"
                  className="mt-1.5 font-serif text-2xl sm:text-3xl font-bold text-white leading-snug"
                >
                  {activeCyberExercise.title}
                </h2>
                <p className="mt-2 text-sm sm:text-base text-slate-300 leading-relaxed">
                  {activeCyberExercise.objective}
                </p>
              </div>

              <div className="rounded-2xl bg-[#040814] border border-white/15 p-4 space-y-2.5 font-mono text-xs">
                <div className="text-[#38BDF8] font-semibold uppercase tracking-wider text-[11px]">
                  Verified Commands &amp; Diagnostic Signals
                </div>
                {activeCyberExercise.commandsAndChecks.map((cmd, i) => (
                  <div
                    key={i}
                    className="pt-2 first:pt-0 border-t first:border-t-0 border-white/10"
                  >
                    <div className="text-slate-300 font-semibold">{cmd.step}</div>
                    <div className="text-[#F5C156] mt-0.5">$ {cmd.commandOrAction}</div>
                    <div className="text-slate-400 text-[11px] mt-0.5">
                      → Signal: {cmd.expectedSignal}
                    </div>
                  </div>
                ))}
              </div>

              <div className="pt-2 flex flex-wrap items-center gap-3">
                <a
                  href="/projects/ucen-cyber-labs"
                  onClick={(e) => handleLink(e, '/projects/ucen-cyber-labs')}
                  className="btn-gold-launch text-xs sm:text-sm px-5 py-2.5 min-h-[44px]"
                >
                  Read Cybersecurity Case Study →
                </a>
                <a
                  href="/cybersecurity-lab"
                  onClick={(e) => handleLink(e, '/cybersecurity-lab')}
                  className="inline-flex items-center justify-center min-h-[44px] px-4 py-2 rounded-full text-xs sm:text-sm font-semibold text-[#38BDF8] border border-[#38BDF8]/45 bg-[#38BDF8]/10 hover:bg-[#38BDF8] hover:text-[#050914] transition-colors whitespace-nowrap"
                >
                  Interactive Lab Workbench
                </a>
              </div>
            </div>
          </div>
        </section>

        {/* =====================================================================
            ACT IV: CURATED VISUAL CASE-STUDY SPREADS
            Filterable editorial spreads with bespoke artwork & direct proof
           ===================================================================== */}
        <div className="pt-6">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 border-b border-[#E2E8F0] pb-6">
            <div>
              <p className="font-mono text-xs font-semibold uppercase tracking-widest text-[#1D4ED8]">
                Complete Case-Study Archive · 5 Verified Engineering Records
              </p>
              <h2 className="mt-1 font-serif text-3xl sm:text-4xl font-bold text-[#0F172A]">
                Visual Case Studies &amp; Architecture Dossiers
              </h2>
            </div>

            <div className="flex flex-wrap items-center gap-2">
              {categories.map((cat) => (
                <button
                  key={cat}
                  type="button"
                  onClick={() => setSelectedCategory(cat)}
                  className={`px-3.5 py-1.5 text-xs font-medium rounded-lg border transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                    selectedCategory === cat
                      ? 'bg-[#050914] text-[#F5C156] border-[#050914] font-semibold'
                      : 'bg-white text-[#475569] border-[#E2E8F0] hover:border-[#050914] hover:text-[#0F172A]'
                  }`}
                >
                  {cat}
                </button>
              ))}
            </div>
          </div>

          <div className="divide-y divide-[#E2E8F0]">
            {filteredStudies.map((study, index) => {
              const visual = projectVisualMap[study.slug] || {
                image: brandVisualAssets.postforgeComposition,
                caption: `Fig. 0${index + 1} — Verified Technical Architecture`,
                medium: study.environmentType
              };
              const isEven = index % 2 === 1;

              return (
                <article
                  key={study.slug}
                  className="py-14 grid grid-cols-1 lg:grid-cols-12 gap-10 items-center"
                >
                  {/* Visual Artwork Frame (6 cols, alternating left/right on desktop for editorial rhythm) */}
                  <div
                    className={`lg:col-span-6 space-y-3 ${
                      isEven ? 'lg:order-2' : 'lg:order-1'
                    }`}
                  >
                    <div className="overflow-hidden rounded-2xl border border-[#CBD5E1] bg-[#050914] shadow-lg relative">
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
                        className="absolute bottom-3 right-3 rounded-lg bg-[#050914]/90 backdrop-blur-md border border-white/20 px-3 py-1.5 font-mono text-xs font-semibold text-white hover:border-[#F5C156] hover:text-[#F5C156] transition-colors cursor-pointer"
                      >
                        Expand Plate ⤢
                      </button>
                    </div>
                    <div className="flex items-center justify-between text-xs text-[#475569] px-1">
                      <span className="font-serif italic">{visual.caption}</span>
                      <span className="font-mono text-[11px] font-semibold text-[#1D4ED8] shrink-0 ml-2">
                        {visual.medium}
                      </span>
                    </div>
                  </div>

                  {/* Case Study Dossier Summary (6 cols) */}
                  <div
                    className={`lg:col-span-6 space-y-5 ${
                      isEven ? 'lg:order-1' : 'lg:order-2'
                    }`}
                  >
                    <div className="flex flex-wrap items-center gap-2 text-xs font-mono text-[#475569]">
                      <span className="font-semibold text-[#1D4ED8]">
                        CASE STUDY 0{index + 1}
                      </span>
                      <span aria-hidden="true">·</span>
                      <span>{study.category}</span>
                      <span aria-hidden="true">·</span>
                      <span>{study.period}</span>
                    </div>

                    <h3 className="font-serif text-2xl sm:text-3xl font-bold text-[#0F172A] leading-snug">
                      <a
                        href={`/projects/${study.slug}`}
                        onClick={(e) => handleLink(e, `/projects/${study.slug}`)}
                        className="hover:text-[#1D4ED8] transition-colors"
                      >
                        {study.title}
                      </a>
                    </h3>

                    {study.openingQuestion && (
                      <p className="font-serif italic text-lg text-[#1E293B]">
                        “{study.openingQuestion}”
                      </p>
                    )}

                    <p className="text-base text-[#334155] leading-relaxed">
                      {study.summary}
                    </p>

                    {/* Personal Contribution Highlights */}
                    <div className="rounded-xl bg-white border border-[#E2E8F0] p-4 space-y-2">
                      <span className="block font-mono text-[11px] font-semibold uppercase tracking-wider text-[#1D4ED8]">
                        Key Engineering Contributions &amp; Verification
                      </span>
                      <ul className="space-y-1.5 text-xs sm:text-sm text-[#334155]">
                        {study.editorialSections.personalContribution
                          .slice(0, 2)
                          .map((contrib, cIdx) => (
                            <li key={cIdx} className="flex items-start gap-2">
                              <span className="font-mono text-xs font-bold text-[#1D4ED8]">
                                •
                              </span>
                              <span>{contrib}</span>
                            </li>
                          ))}
                      </ul>
                    </div>

                    <div className="pt-2 flex flex-wrap items-center gap-4">
                      <a
                        href={`/projects/${study.slug}`}
                        onClick={(e) => handleLink(e, `/projects/${study.slug}`)}
                        className="btn-primary text-xs sm:text-sm"
                      >
                        Open Full Case Study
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
      </div>

      {/* Fullscreen High-Resolution Artwork Lightbox Modal */}
      {lightboxProject && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label={`${lightboxProject.title} visual inspection`}
          className="fixed inset-0 z-50 bg-[#050914]/90 backdrop-blur-md flex items-center justify-center p-4 sm:p-8"
          onClick={() => setLightboxProject(null)}
        >
          <div
            className="max-w-5xl w-full rounded-2xl bg-[#081022] text-white border border-white/15 overflow-hidden shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="px-6 py-4 border-b border-white/10 flex items-center justify-between gap-4">
              <div>
                <p className="font-mono text-xs font-semibold text-[#F5C156]">
                  {lightboxProject.medium}
                </p>
                <h3 className="font-serif text-lg font-bold text-white">
                  {lightboxProject.title}
                </h3>
              </div>
              <button
                type="button"
                onClick={() => setLightboxProject(null)}
                className="px-3.5 py-1.5 rounded-lg bg-white/10 border border-white/20 text-xs font-mono text-white hover:bg-white/20 cursor-pointer"
              >
                Close ✕
              </button>
            </div>
            <div className="aspect-[16/9] w-full bg-[#050914] overflow-hidden">
              <img
                src={lightboxProject.image}
                alt={lightboxProject.title}
                referrerPolicy="no-referrer"
                className="h-full w-full object-cover"
              />
            </div>
            <div className="px-6 py-4 bg-[#081022] border-t border-white/10 text-xs font-serif italic text-slate-300">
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
    <div className="bg-[#FAF8F5] text-[#0F172A]">
      {/* Cohesive Midnight-Sapphire & Gold Case Study Masthead */}
      <section className="bg-[#050914] text-white border-b border-white/10">
        <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8 lg:py-16">
          <div className="flex flex-wrap items-center gap-2 text-xs font-mono">
            <a
              href="/work"
              onClick={(e) => handleLink(e, '/work')}
              className="font-semibold text-[#38BDF8] hover:underline"
            >
              ← Back to Product Studio
            </a>
            <span aria-hidden="true" className="text-white/25">·</span>
            <span className="text-[#F5C156] font-semibold">{study.category}</span>
            <span aria-hidden="true" className="text-white/25">·</span>
            <span className="text-slate-300">{study.period}</span>
          </div>

          <div className="mt-6 grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
            <div className="lg:col-span-6 space-y-4">
              <h1 className="font-serif text-3xl sm:text-5xl font-bold text-white leading-tight">
                {study.title}
              </h1>
              <p className="text-base sm:text-lg text-[#F5C156] font-semibold">
                {study.role} · {study.organisation}
              </p>
              <p className="text-base text-slate-300 leading-relaxed">
                {study.summary}
              </p>

              {study.evidenceLinks.length > 0 && (
                <div className="pt-3 flex flex-wrap gap-3">
                  {study.evidenceLinks.map((ev) => (
                    <a
                      key={ev.url}
                      href={ev.url}
                      target={ev.external ? '_blank' : undefined}
                      rel={ev.external ? 'noopener noreferrer' : undefined}
                      onClick={
                        !ev.external
                          ? (e) => handleLink(e, ev.url)
                          : undefined
                      }
                      className="btn-gold-launch text-xs sm:text-sm px-5 py-2.5 min-h-[44px]"
                    >
                      <span>{ev.label}</span>
                      <span aria-hidden="true">{ev.external ? '↗' : '→'}</span>
                    </a>
                  ))}
                </div>
              )}
            </div>

            <div className="lg:col-span-6">
              <div className="overflow-hidden rounded-2xl border border-white/15 bg-[#091224] shadow-2xl">
                <div className="aspect-[16/9] w-full overflow-hidden">
                  <img
                    src={visual.image}
                    alt={study.title}
                    referrerPolicy="no-referrer"
                    className="h-full w-full object-cover"
                  />
                </div>
                <div className="px-4 py-3 border-t border-white/10 flex items-center justify-between text-xs text-slate-300">
                  <span className="font-serif italic">{visual.caption}</span>
                  <span className="font-mono text-[11px] text-[#38BDF8] shrink-0 ml-2">
                    {visual.medium}
                  </span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <div className="mx-auto max-w-7xl px-4 py-14 sm:px-6 lg:px-8">
        {study.slug === 'postforge-ai' && <PostForgeLiveShowcase isDetailView />}

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
          <div className="lg:col-span-8 divide-y divide-[#E2E8F0] bg-white rounded-2xl border border-[#E2E8F0] p-6 sm:p-10 shadow-xs">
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
            <div className="rounded-2xl bg-[#050914] text-white border border-[#1E293B] p-6 shadow-xl">
              <h2 className="font-mono text-xs font-semibold uppercase tracking-wider text-[#F5C156]">
                Verification Margin Note
              </h2>
              <p className="mt-2 text-sm font-semibold text-white">
                {study.environmentType}
              </p>
              <p className="mt-2 text-sm text-slate-300 leading-relaxed">
                {study.checkingMarginNote}
              </p>

              {study.evidenceLinks.length > 0 && (
                <div className="mt-4 pt-4 border-t border-white/10 space-y-2.5">
                  {study.evidenceLinks.map((ev) => (
                    <div key={ev.url}>
                      <a
                        href={ev.url}
                        target={ev.external ? '_blank' : undefined}
                        rel={ev.external ? 'noopener noreferrer' : undefined}
                        onClick={
                          !ev.external
                            ? (e) => handleLink(e, ev.url)
                            : undefined
                        }
                        className="inline-flex items-center gap-1.5 font-mono text-xs font-semibold text-[#38BDF8] hover:text-white transition-colors"
                      >
                        <span>{ev.label}</span>
                        <span aria-hidden="true">{ev.external ? '↗' : '→'}</span>
                      </a>
                    </div>
                  ))}
                </div>
              )}
            </div>

            {study.aiTransparencyNote && (
              <div className="rounded-2xl bg-white border border-[#E2E8F0] p-6 shadow-xs">
                <h2 className="font-mono text-xs font-semibold uppercase tracking-wider text-[#1D4ED8]">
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
