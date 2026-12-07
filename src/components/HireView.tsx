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
    <div className="bg-[#F8FAFC] text-[#0F172A]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 sm:py-14">
        {/* Page Header */}
        <section aria-labelledby="hire-heading" className="pb-10 border-b border-[#E2E8F0]">
          <div className="bg-white text-[#0F172A] border border-[#E2E8F0] p-6 sm:p-8 shadow-sm">
            <p className="font-mono text-xs font-semibold uppercase tracking-[0.15em] text-[#475569]">
              10 · Direct Contact, Collaboration &amp; Interview Route · Manchester, UK
            </p>
            <h1
              id="hire-heading"
              className="mt-2 font-serif font-semibold text-3xl sm:text-5xl text-[#0F172A] tracking-tight"
            >
              Contact Raihan or Invite to an Interview
            </h1>
            <p className="mt-3 text-base sm:text-lg text-[#475569] max-w-3xl leading-relaxed">
              Whether you are inviting me to an interview, discussing PostForge AI or The Foundations of Modern AI, or exploring a technical collaboration, you can email me directly or prepare a structured draft below. No account or LinkedIn sign-in is required.
            </p>
          </div>

          {/* Direct Email Bar: Visible text email + "Copy email" button + "Email Raihan" link */}
          <div className="mt-7 bg-white border border-[#E2E8F0] rounded-xl p-5 sm:p-6 flex flex-col md:flex-row md:items-center justify-between gap-5 shadow-2xs">
            <div>
              <p className="font-mono text-xs font-semibold uppercase tracking-wider text-[#1D4ED8]">
                Approved Direct Contact Email
              </p>
              <p
                id="visible-contact-email"
                className="mt-1 font-mono font-bold text-xl sm:text-2xl text-[#0F172A] select-all"
              >
                {profileData.approvedEmail}
              </p>
              <p className="mt-1 text-sm text-[#475569]">
                Based in {profileData.location} · Confirmed availability:{' '}
                <strong className="text-[#0F172A]">{profileData.availability.days}</strong>
              </p>
            </div>

            <div className="flex flex-wrap items-center gap-3">
              <button
                type="button"
                onClick={handleCopyEmail}
                className="btn-secondary text-sm py-2.5 px-4"
              >
                {emailCopied ? 'Copied patelraihan06@gmail.com' : 'Copy email'}
              </button>
              <a
                href={`mailto:${profileData.approvedEmail}?subject=${encodeURIComponent(
                  'Interview invitation for Raihan Patel'
                )}`}
                className="btn-primary text-sm py-2.5 px-5"
              >
                Email Raihan
              </a>
            </div>
          </div>
        </section>

        {/* Main Two-Column Spread */}
        <div className="mt-10 grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-start">
          {/* Left Column: Optional Interview Draft Prefill Builder */}
          <section
            aria-labelledby="prefill-builder-heading"
            className="lg:col-span-7 bg-white border border-[#E2E8F0] p-6 sm:p-8 shadow-sm"
          >
            <div className="flex flex-wrap items-baseline justify-between gap-2 pb-4 border-b border-[#E2E8F0]">
              <h2
                id="prefill-builder-heading"
                className="font-serif font-semibold text-2xl text-[#0F172A]"
              >
                Prepare an Interview Email Draft (Optional)
              </h2>
              <span className="font-mono text-xs text-[#475569]">
                Opens in your mail client or copies to clipboard
              </span>
            </div>

            <p className="mt-3 text-sm text-[#475569]">
              Fill in any details you already know. These fields update your email draft below and open your local mail client when you click <strong className="text-[#0F172A]">Open email draft in mail app</strong>.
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
                    className="block text-sm font-medium text-[#0F172A]"
                  >
                    1. Role title
                  </label>
                  <input
                    id="hire-role-title"
                    type="text"
                    value={fields.roleTitle}
                    onChange={(e) =>
                      setFields((prev) => ({ ...prev, roleTitle: e.target.value }))
                    }
                    placeholder="e.g. IT Support Analyst / Junior SOC Analyst"
                    className="mt-1.5 w-full min-h-[44px] px-3.5 py-2 bg-[#F8FAFC] border border-[#CBD5E1] text-[#0F172A] text-sm focus:outline-none focus:border-[#1D4ED8]"
                  />
                </div>

                <div>
                  <label
                    htmlFor="hire-company"
                    className="block text-sm font-medium text-[#0F172A]"
                  >
                    2. Company
                  </label>
                  <input
                    id="hire-company"
                    type="text"
                    value={fields.company}
                    onChange={(e) =>
                      setFields((prev) => ({ ...prev, company: e.target.value }))
                    }
                    placeholder="e.g. Acme Technology Ltd"
                    className="mt-1.5 w-full min-h-[44px] px-3.5 py-2 bg-[#F8FAFC] border border-[#CBD5E1] text-[#0F172A] text-sm focus:outline-none focus:border-[#1D4ED8]"
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                <div>
                  <label
                    htmlFor="hire-location"
                    className="block text-sm font-medium text-[#0F172A]"
                  >
                    3. Location or remote arrangement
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
                    className="mt-1.5 w-full min-h-[44px] px-3.5 py-2 bg-[#F8FAFC] border border-[#CBD5E1] text-[#0F172A] text-sm focus:outline-none focus:border-[#1D4ED8]"
                  />
                </div>

                <div>
                  <label
                    htmlFor="hire-pattern"
                    className="block text-sm font-medium text-[#0F172A]"
                  >
                    4. Working pattern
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
                    placeholder="e.g. Wed–Sun / Full-time / Part-time / Apprenticeship"
                    className="mt-1.5 w-full min-h-[44px] px-3.5 py-2 bg-[#F8FAFC] border border-[#CBD5E1] text-[#0F172A] text-sm focus:outline-none focus:border-[#1D4ED8]"
                  />
                </div>
              </div>

              <div>
                <label
                  htmlFor="hire-times"
                  className="block text-sm font-medium text-[#0F172A]"
                >
                  5. Suggested interview times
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
                  className="mt-1.5 w-full min-h-[44px] px-3.5 py-2 bg-[#F8FAFC] border border-[#CBD5E1] text-[#0F172A] text-sm focus:outline-none focus:border-[#1D4ED8]"
                />
              </div>

              {/* Live Draft Preview */}
              <div className="pt-4 border-t border-[#E2E8F0]">
                <div className="flex items-center justify-between gap-2">
                  <span className="font-mono text-xs font-semibold uppercase tracking-wider text-[#1D4ED8]">
                    Email Draft Preview
                  </span>
                  <span className="text-xs font-mono text-[#475569]">
                    To: {profileData.approvedEmail}
                  </span>
                </div>

                <div className="mt-2 p-4 bg-[#F8FAFC] border border-[#E2E8F0] font-mono text-xs sm:text-sm text-[#0F172A] whitespace-pre-wrap leading-relaxed">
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
                  Open email draft in mail app
                </a>
                <button
                  type="button"
                  onClick={handleCopyDraft}
                  className="btn-secondary text-sm"
                >
                  {draftCopied ? 'Copied full email draft' : 'Copy prepared email text'}
                </button>
              </div>

              {draftOpenedNotice && (
                <p
                  role="status"
                  className="text-xs text-[#475569] bg-[#F8FAFC] p-3 border border-[#475569]/40"
                >
                  <strong className="text-[#0F172A]">Note:</strong> Clicking &ldquo;Open email draft&rdquo; prepares a draft in your email application—please review and press send inside your mail client, or copy the text above to send from webmail.
                </p>
              )}
            </form>
          </section>

          {/* Right Column: The Checking Margin */}
          <aside
            aria-label="Availability, location and preferred roles"
            className="lg:col-span-5 space-y-6"
          >
            {/* Availability & Timetable Review Card */}
            <div className="bg-white border border-[#E2E8F0] p-6 shadow-sm">
              <p className="font-mono text-xs font-semibold uppercase tracking-wider text-[#1D4ED8]">
                Location &amp; Confirmed Availability
              </p>
              <h2 className="mt-2 font-serif font-semibold text-2xl text-[#0F172A]">
                {profileData.location}
              </h2>

              <dl className="mt-4 space-y-3 text-sm text-[#0F172A]">
                <div>
                  <dt className="font-mono text-xs uppercase tracking-wider text-[#475569]">
                    Confirmed Available Days
                  </dt>
                  <dd className="mt-0.5 font-semibold text-lg text-[#0F172A]">
                    {profileData.availability.days}
                  </dd>
                  {profileData.availability.hoursPublished ? (
                    <dd className="text-xs text-[#475569]">
                      Confirmed hours: {profileData.availability.hours}
                    </dd>
                  ) : (
                    <dd className="text-xs text-[#475569]">
                      Weekly hours and exact shift patterns are discussed directly at interview to match your team’s rota.
                    </dd>
                  )}
                </div>

                <div className="pt-3 border-t border-[#E2E8F0]">
                  <dt className="font-mono text-xs uppercase tracking-wider text-[#475569]">
                    Working Arrangement
                  </dt>
                  <dd className="mt-0.5 text-sm text-[#475569]">
                    {profileData.availability.workingPatternNote}
                  </dd>
                </div>

                <div className="pt-3 border-t border-[#E2E8F0]">
                  <dt className="font-mono text-xs uppercase tracking-wider text-[#475569]">
                    Right to Work
                  </dt>
                  <dd className="mt-0.5 text-sm text-[#475569]">
                    {profileData.availability.rightToWorkSummary}
                  </dd>
                </div>

                <div className="pt-3 border-t border-[#E2E8F0]">
                  <dt className="font-mono text-xs uppercase tracking-wider text-[#475569]">
                    Timetable Verification &amp; Review Date
                  </dt>
                  <dd className="mt-0.5 text-xs text-[#475569]">
                    Last confirmed: <strong className="text-[#0F172A]">{profileData.availability.lastConfirmedDate}</strong> · Next scheduled review:{' '}
                    <strong className="font-mono text-[#1D4ED8]">
                      {profileData.availability.reviewByDisplay}
                    </strong>
                    {reviewDue && (
                      <span className="block mt-1 text-[#475569] font-semibold">
                        Note: Term-time timetable review date reached—please confirm current weekly days by email.
                      </span>
                    )}
                  </dd>
                </div>
              </dl>
            </div>

            {/* Preferred Roles */}
            <div className="bg-white border border-[#E2E8F0] p-6 shadow-sm">
              <h2 className="font-mono text-xs font-semibold uppercase tracking-wider text-[#475569]">
                Preferred Roles (2026–2031)
              </h2>
              <ul className="mt-3 space-y-2.5 text-sm text-[#0F172A]">
                {profileData.preferredRoles.map((role) => (
                  <li key={role} className="flex items-start justify-between gap-3">
                    <div className="flex items-start gap-2.5">
                      <span
                        className="w-1.5 h-1.5 bg-[#1D4ED8] mt-2 shrink-0"
                        aria-hidden="true"
                      />
                      <span>{role}</span>
                    </div>
                    <button
                      type="button"
                      onClick={() =>
                        setFields((prev) => ({ ...prev, roleTitle: role }))
                      }
                      className="font-mono text-xs font-semibold text-[#1D4ED8] hover:underline shrink-0"
                    >
                      Prefill
                    </button>
                  </li>
                ))}
              </ul>
            </div>

            {/* Quick CV & Evidence Shortcuts */}
            <div className="bg-white border border-[#E2E8F0] p-6 shadow-sm">
              <h2 className="font-mono text-xs font-semibold uppercase tracking-wider text-[#475569]">
                Need a CV or Case Study First?
              </h2>
              <div className="mt-3 space-y-3">
                <CheckingEndpointLink
                  label="Open the CV Centre (/cv)"
                  href="/cv"
                  metaNote="Role-specific HTML summaries, Live CV Studio editor, and A4 print layouts."
                  onNavigate={onNavigate}
                />
                <CheckingEndpointLink
                  label="Inspect PostForge AI case study (/work/postforge-ai)"
                  href="/work/postforge-ai"
                  metaNote="Live GitHub REST API telemetry and repository commits."
                  onNavigate={onNavigate}
                />
                <CheckingEndpointLink
                  label="Browse Employer Routes (/for/it-support, /for/cybersecurity, /for/ai)"
                  href="/for/it-support"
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
