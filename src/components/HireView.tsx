import React, { useState, useEffect } from 'react';
import {
  profileData,
  buildInterviewEmailSubject,
  buildInterviewEmailBody,
  buildInterviewMailtoUrl,
  isAvailabilityReviewDue,
  InterviewDraftFields
} from '../utils/portfolio';
import { CheckingEndpointLink } from './BrandMark';

interface HireViewProps {
  prefillRole?: string;
  onNavigate: (path: string) => void;
}

export const HireView: React.FC<HireViewProps> = ({ prefillRole, onNavigate }) => {
  const [fields, setFields] = useState<InterviewDraftFields>({
    roleTitle: prefillRole || '',
    company: '',
    locationOrRemote: 'Manchester (on-site or hybrid)',
    workingPattern: '',
    suggestedTimes: '',
    recruiterNotes: ''
  });

  const [emailCopied, setEmailCopied] = useState(false);
  const [draftCopied, setDraftCopied] = useState(false);
  const [draftOpenedNotice, setDraftOpenedNotice] = useState(false);

  useEffect(() => {
    if (prefillRole) {
      setFields((prev) => ({ ...prev, roleTitle: prefillRole }));
    }
  }, [prefillRole]);

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(profileData.approvedEmail);
      setEmailCopied(true);
      setTimeout(() => setEmailCopied(false), 3000);
    } catch {
      setEmailCopied(true);
      setTimeout(() => setEmailCopied(false), 3000);
    }
  };

  const subjectLine = buildInterviewEmailSubject(fields);
  const bodyText = buildInterviewEmailBody(fields);
  const mailtoUrl = buildInterviewMailtoUrl(fields);
  const reviewDue = isAvailabilityReviewDue(profileData.availability);

  const handleCopyDraft = async () => {
    const fullText = `To: ${profileData.approvedEmail}\nSubject: ${subjectLine}\n\n${bodyText}`;
    try {
      await navigator.clipboard.writeText(fullText);
      setDraftCopied(true);
      setTimeout(() => setDraftCopied(false), 3500);
    } catch {
      setDraftCopied(true);
      setTimeout(() => setDraftCopied(false), 3500);
    }
  };

  return (
    <div className="bg-[#FAF8F5] text-[#0F172A]">
      {/* =====================================================================
          ACT I: SIMPLE, SOPHISTICATED DIRECT CONTACT MASTHEAD
          Cohesive Deep Midnight Navy, Warm Gold & Electric Azure Visual System
         ===================================================================== */}
      <section
        aria-labelledby="hire-heading"
        className="relative overflow-hidden bg-[#050914] text-white border-b border-white/10"
      >
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 overflow-hidden"
        >
          <div className="absolute -top-24 left-1/3 w-[820px] h-[400px] rounded-full bg-[radial-gradient(ellipse_at_center,rgba(229,169,60,0.12)_0%,rgba(56,189,248,0.10)_45%,transparent_75%)]" />
        </div>

        <div className="relative z-10 mx-auto max-w-7xl px-4 py-14 sm:px-6 lg:px-8 lg:py-20">
          <div className="mb-8 pb-4 border-b border-white/10 flex flex-wrap items-center justify-between gap-3 text-xs font-mono text-slate-300">
            <div className="flex flex-wrap items-center gap-2.5">
              <span className="text-[#F5C156] font-semibold uppercase tracking-widest">
                DIRECT CONTACT STUDIO · MANCHESTER, UK
              </span>
              <span aria-hidden="true" className="text-white/25">·</span>
              <span>Available {profileData.availability.days}</span>
            </div>
            <span className="text-[#38BDF8]">
              Zero Account Login Required · Direct Email Response
            </span>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
            <div className="lg:col-span-7 space-y-5">
              <h1
                id="hire-heading"
                className="font-serif text-4xl sm:text-5xl lg:text-[3.5rem] font-bold text-white tracking-tight leading-[1.06]"
              >
                Start a Direct <span className="text-[#38BDF8]">Conversation</span>.
              </h1>
              <p className="text-base sm:text-lg text-slate-300 leading-relaxed max-w-2xl">
                Whether you are inviting me to an interview for a cybersecurity, software, or IT engineering role, discussing <em>PostForge AI</em>, or inquiring about <em>The Foundations of Modern AI</em>, you can reach me directly in one click.
              </p>
            </div>

            {/* Effortless Direct Email Card */}
            <div className="lg:col-span-5 rounded-3xl bg-[#091224] border border-white/15 p-6 sm:p-8 space-y-5 shadow-2xl">
              <div>
                <p className="font-mono text-xs font-semibold uppercase tracking-widest text-[#F5C156]">
                  Approved Direct Email
                </p>
                <p
                  id="visible-contact-email"
                  className="mt-2 font-mono font-bold text-xl sm:text-2xl text-white select-all break-all"
                >
                  {profileData.approvedEmail}
                </p>
                <p className="mt-2 text-xs font-mono text-slate-300">
                  Location: {profileData.location} · Confirmed Days:{' '}
                  <strong className="text-[#38BDF8]">{profileData.availability.days}</strong>
                </p>
              </div>

              <div className="pt-2 flex flex-wrap items-center gap-3">
                <a
                  href={`mailto:${profileData.approvedEmail}?subject=${encodeURIComponent(
                    'Interview invitation for Raihan Patel'
                  )}`}
                  className="btn-gold-launch text-xs sm:text-sm px-5 py-2.5 min-h-[46px]"
                >
                  Email Raihan Directly →
                </a>
                <button
                  type="button"
                  onClick={handleCopyEmail}
                  className="inline-flex items-center justify-center min-h-[46px] px-4 py-2.5 rounded-full text-xs sm:text-sm font-semibold text-white border border-white/25 bg-white/5 hover:bg-white/15 transition-colors cursor-pointer"
                >
                  {emailCopied ? '✓ Copied Email' : 'Copy Email'}
                </button>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* =====================================================================
          ACT II: CLEAN TWO-COLUMN INTERVIEW & COLLABORATION WORKSPACE
         ===================================================================== */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-14 sm:py-18">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-start">
          {/* Left Column (7 cols): Optional Structured Interview Draft Builder */}
          <section
            aria-labelledby="prefill-builder-heading"
            className="lg:col-span-7 rounded-3xl bg-white border border-[#E2E8F0] p-6 sm:p-10 shadow-xs"
          >
            <div className="flex flex-wrap items-baseline justify-between gap-2 pb-5 border-b border-[#E2E8F0]">
              <div>
                <p className="font-mono text-xs font-semibold uppercase tracking-widest text-[#1D4ED8]">
                  Optional Interview &amp; Role Prefill Studio
                </p>
                <h2
                  id="prefill-builder-heading"
                  className="mt-1 font-serif font-bold text-2xl sm:text-3xl text-[#0F172A]"
                >
                  Prepare a Structured Email Draft
                </h2>
              </div>
              <span className="font-mono text-xs text-[#475569]">
                Opens in your mail app or copies to clipboard
              </span>
            </div>

            <p className="mt-4 text-sm text-[#475569] leading-relaxed">
              Fill in any role details you already have—or select one of the preferred roles on the right to prefill. Your email draft updates live below.
            </p>

            <form
              onSubmit={(e) => {
                e.preventDefault();
                setDraftOpenedNotice(true);
                window.location.href = mailtoUrl;
              }}
              className="mt-6 space-y-5"
            >
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                <div>
                  <label
                    htmlFor="hire-role-title"
                    className="block font-mono text-xs font-semibold uppercase tracking-wider text-[#0F172A]"
                  >
                    1. Role Title
                  </label>
                  <input
                    id="hire-role-title"
                    type="text"
                    value={fields.roleTitle}
                    onChange={(e) =>
                      setFields((prev) => ({ ...prev, roleTitle: e.target.value }))
                    }
                    placeholder="e.g. Junior SOC Analyst / IT Support Analyst"
                    className="mt-1.5 w-full min-h-[44px] rounded-xl px-3.5 py-2 bg-[#F8FAFC] border border-[#CBD5E1] text-[#0F172A] text-sm focus:outline-none focus:border-[#1D4ED8]"
                  />
                </div>

                <div>
                  <label
                    htmlFor="hire-company"
                    className="block font-mono text-xs font-semibold uppercase tracking-wider text-[#0F172A]"
                  >
                    2. Organisation / Company
                  </label>
                  <input
                    id="hire-company"
                    type="text"
                    value={fields.company}
                    onChange={(e) =>
                      setFields((prev) => ({ ...prev, company: e.target.value }))
                    }
                    placeholder="e.g. Acme Technology Ltd"
                    className="mt-1.5 w-full min-h-[44px] rounded-xl px-3.5 py-2 bg-[#F8FAFC] border border-[#CBD5E1] text-[#0F172A] text-sm focus:outline-none focus:border-[#1D4ED8]"
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                <div>
                  <label
                    htmlFor="hire-location"
                    className="block font-mono text-xs font-semibold uppercase tracking-wider text-[#0F172A]"
                  >
                    3. Location or Hybrid Arrangement
                  </label>
                  <input
                    id="hire-location"
                    type="text"
                    value={fields.locationOrRemote}
                    onChange={(e) =>
                      setFields((prev) => ({
                        ...prev,
                        locationOrRemote: e.target.value
                      }))
                    }
                    placeholder="e.g. Manchester city centre / Hybrid / Remote"
                    className="mt-1.5 w-full min-h-[44px] rounded-xl px-3.5 py-2 bg-[#F8FAFC] border border-[#CBD5E1] text-[#0F172A] text-sm focus:outline-none focus:border-[#1D4ED8]"
                  />
                </div>

                <div>
                  <label
                    htmlFor="hire-pattern"
                    className="block font-mono text-xs font-semibold uppercase tracking-wider text-[#0F172A]"
                  >
                    4. Working Pattern
                  </label>
                  <input
                    id="hire-pattern"
                    type="text"
                    value={fields.workingPattern}
                    onChange={(e) =>
                      setFields((prev) => ({
                        ...prev,
                        workingPattern: e.target.value
                      }))
                    }
                    placeholder="e.g. Wed–Sun / Full-time / Part-time"
                    className="mt-1.5 w-full min-h-[44px] rounded-xl px-3.5 py-2 bg-[#F8FAFC] border border-[#CBD5E1] text-[#0F172A] text-sm focus:outline-none focus:border-[#1D4ED8]"
                  />
                </div>
              </div>

              <div>
                <label
                  htmlFor="hire-times"
                  className="block font-mono text-xs font-semibold uppercase tracking-wider text-[#0F172A]"
                >
                  5. Suggested Interview Window
                </label>
                <input
                  id="hire-times"
                  type="text"
                  value={fields.suggestedTimes}
                  onChange={(e) =>
                    setFields((prev) => ({
                      ...prev,
                      suggestedTimes: e.target.value
                    }))
                  }
                  placeholder="e.g. Thursday or Friday afternoon next week (Microsoft Teams or in person)"
                  className="mt-1.5 w-full min-h-[44px] rounded-xl px-3.5 py-2 bg-[#F8FAFC] border border-[#CBD5E1] text-[#0F172A] text-sm focus:outline-none focus:border-[#1D4ED8]"
                />
              </div>

              {/* Live Draft Preview */}
              <div className="pt-4 border-t border-[#E2E8F0]">
                <div className="flex items-center justify-between gap-2">
                  <span className="font-mono text-xs font-semibold uppercase tracking-wider text-[#1D4ED8]">
                    Live Email Draft Preview
                  </span>
                  <span className="text-xs font-mono text-[#475569]">
                    To: {profileData.approvedEmail}
                  </span>
                </div>

                <div className="mt-2 rounded-2xl p-4 sm:p-5 bg-[#F8FAFC] border border-[#E2E8F0] font-mono text-xs sm:text-sm text-[#0F172A] whitespace-pre-wrap leading-relaxed">
                  <div className="pb-2 mb-2 border-b border-[#E2E8F0] font-semibold text-[#1D4ED8]">
                    Subject: {subjectLine}
                  </div>
                  {bodyText}
                </div>
              </div>

              {/* Actions: Open email draft + Copy draft */}
              <div className="pt-2 flex flex-wrap items-center gap-3">
                <a
                  href={mailtoUrl}
                  onClick={() => setDraftOpenedNotice(true)}
                  className="btn-primary text-sm"
                >
                  Open Email Draft in Mail App
                </a>
                <button
                  type="button"
                  onClick={handleCopyDraft}
                  className="btn-secondary text-sm"
                >
                  {draftCopied ? '✓ Copied Full Email Draft' : 'Copy Prepared Email Text'}
                </button>
              </div>

              {draftOpenedNotice && (
                <p
                  role="status"
                  className="rounded-xl text-xs text-[#475569] bg-[#F8FAFC] p-3.5 border border-[#CBD5E1]"
                >
                  <strong className="text-[#0F172A]">Note:</strong> Clicking &ldquo;Open Email Draft&rdquo; prepares a draft in your default mail client—review and press send there, or copy the text above to paste into webmail.
                </p>
              )}
            </form>
          </section>

          {/* Right Column (5 cols): Availability, Roles & Quick CV Access */}
          <aside
            aria-label="Availability, location and preferred roles"
            className="lg:col-span-5 space-y-6"
          >
            {/* Availability & Timetable Card */}
            <div className="rounded-3xl bg-[#050914] text-white border border-[#1E293B] p-6 sm:p-8 shadow-xl space-y-4">
              <div>
                <p className="font-mono text-xs font-semibold uppercase tracking-widest text-[#F5C156]">
                  Location &amp; Confirmed Availability
                </p>
                <h2 className="mt-1.5 font-serif font-bold text-2xl text-white">
                  {profileData.location}
                </h2>
              </div>

              <dl className="space-y-3.5 text-sm">
                <div className="pt-3 border-t border-white/10">
                  <dt className="font-mono text-xs uppercase tracking-wider text-slate-400">
                    Confirmed Available Days
                  </dt>
                  <dd className="mt-1 font-serif font-bold text-xl text-[#38BDF8]">
                    {profileData.availability.days}
                  </dd>
                  <dd className="mt-1 text-xs text-slate-300">
                    {profileData.availability.workingPatternNote}
                  </dd>
                </div>

                <div className="pt-3 border-t border-white/10">
                  <dt className="font-mono text-xs uppercase tracking-wider text-slate-400">
                    Right to Work
                  </dt>
                  <dd className="mt-1 text-xs text-slate-300">
                    {profileData.availability.rightToWorkSummary}
                  </dd>
                </div>

                <div className="pt-3 border-t border-white/10">
                  <dt className="font-mono text-xs uppercase tracking-wider text-slate-400">
                    Timetable Verification
                  </dt>
                  <dd className="mt-1 text-xs text-slate-300">
                    Last confirmed: <strong className="text-white">{profileData.availability.lastConfirmedDate}</strong> · Next review:{' '}
                    <strong className="font-mono text-[#F5C156]">
                      {profileData.availability.reviewByDisplay}
                    </strong>
                    {reviewDue && (
                      <span className="block mt-1 text-[#F5C156]">
                        Term-time timetable review date reached—confirm current weekly days by email.
                      </span>
                    )}
                  </dd>
                </div>
              </dl>
            </div>

            {/* Preferred Roles with One-Click Prefill */}
            <div className="rounded-3xl bg-white border border-[#E2E8F0] p-6 sm:p-8 shadow-xs">
              <h2 className="font-mono text-xs font-semibold uppercase tracking-widest text-[#1D4ED8]">
                Target Engineering &amp; Security Roles
              </h2>
              <p className="mt-1 text-xs text-[#64748B]">
                Click “Prefill” on any role to populate the interview draft builder:
              </p>
              <ul className="mt-4 divide-y divide-[#E2E8F0] text-sm text-[#0F172A]">
                {profileData.preferredRoles.map((role) => (
                  <li key={role} className="py-2.5 first:pt-0 last:pb-0 flex items-center justify-between gap-3">
                    <span className="font-medium">{role}</span>
                    <button
                      type="button"
                      onClick={() =>
                        setFields((prev) => ({ ...prev, roleTitle: role }))
                      }
                      className="font-mono text-xs font-semibold text-[#1D4ED8] hover:underline shrink-0 cursor-pointer"
                    >
                      Prefill →
                    </button>
                  </li>
                ))}
              </ul>
            </div>

            {/* Direct Shortcuts to CVs & Flagship Systems */}
            <div className="rounded-3xl bg-white border border-[#E2E8F0] p-6 sm:p-8 shadow-xs space-y-3">
              <h2 className="font-mono text-xs font-semibold uppercase tracking-widest text-[#1D4ED8]">
                Role-Specific CVs &amp; Technical Dossiers
              </h2>
              <div className="space-y-3 pt-1">
                <CheckingEndpointLink
                  label="Open Role-Specific CV Centre (/cv)"
                  href="/cv"
                  metaNote="Tailored Cybersecurity, IT Support, and AI/Software CVs with A4 print layouts."
                  onNavigate={onNavigate}
                />
                <CheckingEndpointLink
                  label="Inspect PostForge AI Case Study (/projects/postforge-ai)"
                  href="/projects/postforge-ai"
                  metaNote="Interactive 3-stage verification pipeline and live GitHub telemetry."
                  onNavigate={onNavigate}
                />
                <CheckingEndpointLink
                  label="Explore The Foundations of Modern AI (/ai-library)"
                  href="/ai-library"
                  metaNote="157-page monograph, 6 interactive Python 3.12.8 labs, and PDF download."
                  onNavigate={onNavigate}
                />
              </div>
            </div>
          </aside>
        </div>
      </div>
    </div>
  );
};
