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

  const handleLink = (e: React.MouseEvent<HTMLAnchorElement>, path: string) => {
    e.preventDefault();
    onNavigate(path);
  };

  return (
    <div className="max-w-[1200px] mx-auto px-4 sm:px-6 lg:px-8 py-10 sm:py-14">
      {/* Page Header */}
      <section aria-labelledby="hire-heading" className="pb-10 border-b border-[#192D32]/20">
        <p className="text-xs font-bold tracking-wide text-[#934825]">
          Direct Hiring &amp; Interview Route · Manchester, UK
        </p>
        <h1
          id="hire-heading"
          className="mt-2 font-serif-editorial font-bold text-3xl sm:text-5xl text-[#192D32] tracking-tight"
        >
          Invite Raihan to an Interview
        </h1>
        <p className="mt-3 text-lg text-[#192D32] book-measure">
          You can email me directly or use the optional fields below to prepare a structured interview email draft. No account or LinkedIn sign-in is required.
        </p>

        {/* Direct Email Bar: Visible text email + "Copy email" button + "Email Raihan" link */}
        <div className="mt-7 editorial-panel p-5 sm:p-6 bg-[#EFE9D8] flex flex-col md:flex-row md:items-center justify-between gap-5">
          <div>
            <p className="text-xs font-bold tracking-wide text-[#934825]">
              Approved Direct Contact Email
            </p>
            <p
              id="visible-contact-email"
              className="mt-1 font-mono-tech font-bold text-xl sm:text-2xl text-[#192D32] select-all"
            >
              {profileData.approvedEmail}
            </p>
            <p className="mt-1 text-sm text-[#3A4F54]">
              Based in {profileData.location} · Confirmed availability:{' '}
              <strong className="text-[#192D32]">{profileData.availability.days}</strong>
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

      {/* Main Two-Column Spread: Left (Optional Prefill Builder + Live Draft Preview), Right (Checking Margin: Location, Preferred Roles, Confirmed Availability & Expiry Date) */}
      <div className="mt-10 grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-start">
        {/* Left Column: Optional Interview Draft Prefill Builder */}
        <section
          aria-labelledby="prefill-builder-heading"
          className="lg:col-span-7 editorial-panel p-6 sm:p-8"
        >
          <div className="flex flex-wrap items-baseline justify-between gap-2 pb-4 border-b border-[#192D32]/20">
            <h2
              id="prefill-builder-heading"
              className="font-serif-editorial font-bold text-2xl text-[#192D32]"
            >
              Prepare an Interview Email Draft (Optional)
            </h2>
            <span className="text-xs font-semibold text-[#934825]">
              Opens in your email client or copies to clipboard
            </span>
          </div>

          <p className="mt-3 text-sm text-[#3A4F54]">
            Fill in any details you already know. These fields update your email draft below and open your local mail client when you click <strong>Open email draft</strong>.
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
                  className="block text-sm font-semibold text-[#192D32]"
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
                  className="mt-1.5 w-full min-h-[44px] px-3.5 py-2 bg-[#F7F3E8] border border-[#192D32]/40 text-[#192D32] text-base focus:outline-none focus:border-[#14545A]"
                />
              </div>

              <div>
                <label
                  htmlFor="hire-company"
                  className="block text-sm font-semibold text-[#192D32]"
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
                  className="mt-1.5 w-full min-h-[44px] px-3.5 py-2 bg-[#F7F3E8] border border-[#192D32]/40 text-[#192D32] text-base focus:outline-none focus:border-[#14545A]"
                />
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
              <div>
                <label
                  htmlFor="hire-location"
                  className="block text-sm font-semibold text-[#192D32]"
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
                  className="mt-1.5 w-full min-h-[44px] px-3.5 py-2 bg-[#F7F3E8] border border-[#192D32]/40 text-[#192D32] text-base focus:outline-none focus:border-[#14545A]"
                />
              </div>

              <div>
                <label
                  htmlFor="hire-pattern"
                  className="block text-sm font-semibold text-[#192D32]"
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
                  className="mt-1.5 w-full min-h-[44px] px-3.5 py-2 bg-[#F7F3E8] border border-[#192D32]/40 text-[#192D32] text-base focus:outline-none focus:border-[#14545A]"
                />
              </div>
            </div>

            <div>
              <label
                htmlFor="hire-times"
                className="block text-sm font-semibold text-[#192D32]"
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
                className="mt-1.5 w-full min-h-[44px] px-3.5 py-2 bg-[#F7F3E8] border border-[#192D32]/40 text-[#192D32] text-base focus:outline-none focus:border-[#14545A]"
              />
            </div>

            {/* Live Draft Preview */}
            <div className="pt-4 border-t border-[#192D32]/20">
              <div className="flex items-center justify-between gap-2">
                <span className="text-xs font-bold tracking-wide text-[#934825]">
                  Email Draft Preview
                </span>
                <span className="text-xs font-mono-tech text-[#3A4F54]">
                  To: {profileData.approvedEmail}
                </span>
              </div>

              <div className="mt-2 p-4 bg-[#EFE9D8] border border-[#192D32]/20 font-mono-tech text-xs sm:text-sm text-[#192D32] whitespace-pre-wrap leading-relaxed">
                <div className="pb-2 mb-2 border-b border-[#192D32]/15 font-semibold">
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
                className="btn-primary"
              >
                Open email draft in mail app
              </a>
              <button
                type="button"
                onClick={handleCopyDraft}
                className="btn-secondary"
              >
                {draftCopied ? 'Copied full email draft' : 'Copy prepared email text'}
              </button>
            </div>

            {draftOpenedNotice && (
              <p
                role="status"
                className="text-xs text-[#3A4F54] bg-[#EFE9D8] p-3 border-l-2 border-l-[#934825]"
              >
                <strong>Note:</strong> Clicking &ldquo;Open email draft&rdquo; prepares a draft in your email application—please review and press send inside your mail client, or copy the text above to send from webmail.
              </p>
            )}
          </form>
        </section>

        {/* Right Column: The Checking Margin (Location, Preferred Roles, Confirmed Availability & Expiry Date) */}
        <aside
          aria-label="Availability, location and preferred roles"
          className="lg:col-span-5 space-y-6"
        >
          {/* Availability & Timetable Review Card */}
          <div className="editorial-panel-tinted p-6">
            <div className="checking-margin-note">
              <p className="text-xs font-bold tracking-wide text-[#934825]">
                The Checking Margin · Location &amp; Confirmed Availability
              </p>
              <h2 className="mt-2 font-serif-editorial font-bold text-2xl text-[#192D32]">
                {profileData.location}
              </h2>

              <dl className="mt-4 space-y-3 text-sm text-[#192D32]">
                <div>
                  <dt className="text-xs font-bold uppercase tracking-wider text-[#934825]">
                    Confirmed Available Days
                  </dt>
                  <dd className="mt-0.5 font-semibold text-lg">
                    {profileData.availability.days}
                  </dd>
                  {profileData.availability.hoursPublished ? (
                    <dd className="text-xs text-[#3A4F54]">
                      Confirmed hours: {profileData.availability.hours}
                    </dd>
                  ) : (
                    <dd className="text-xs text-[#3A4F54]">
                      Weekly hours and exact shift patterns are discussed directly at interview to match your team’s rota.
                    </dd>
                  )}
                </div>

                <div className="pt-3 border-t border-[#192D32]/15">
                  <dt className="text-xs font-bold uppercase tracking-wider text-[#934825]">
                    Working Arrangement
                  </dt>
                  <dd className="mt-0.5 text-sm">
                    {profileData.availability.workingPatternNote}
                  </dd>
                </div>

                <div className="pt-3 border-t border-[#192D32]/15">
                  <dt className="text-xs font-bold uppercase tracking-wider text-[#934825]">
                    Right to Work
                  </dt>
                  <dd className="mt-0.5 text-sm">
                    {profileData.availability.rightToWorkSummary}
                  </dd>
                </div>

                <div className="pt-3 border-t border-[#192D32]/15">
                  <dt className="text-xs font-bold uppercase tracking-wider text-[#934825]">
                    Timetable Verification &amp; Review Date
                  </dt>
                  <dd className="mt-0.5 text-xs text-[#3A4F54]">
                    Last confirmed: <strong>{profileData.availability.lastConfirmedDate}</strong> · Next scheduled review:{' '}
                    <strong className="font-mono-tech text-[#192D32]">
                      {profileData.availability.reviewByDisplay}
                    </strong>
                    {reviewDue && (
                      <span className="block mt-1 text-[#934825] font-semibold">
                        Note: Term-time timetable review date reached—please confirm current weekly days by email.
                      </span>
                    )}
                  </dd>
                </div>
              </dl>
            </div>
          </div>

          {/* Preferred Roles */}
          <div className="editorial-panel p-6">
            <h2 className="text-xs font-bold uppercase tracking-wider text-[#934825]">
              Preferred Roles (2026–2031)
            </h2>
            <ul className="mt-3 space-y-2.5 text-base text-[#192D32]">
              {profileData.preferredRoles.map((role) => (
                <li key={role} className="flex items-start justify-between gap-3">
                  <div className="flex items-start gap-2.5">
                    <span
                      className="w-1.5 h-1.5 bg-[#934825] mt-2.5 shrink-0"
                      aria-hidden="true"
                    />
                    <span>{role}</span>
                  </div>
                  <button
                    type="button"
                    onClick={() =>
                      setFields((prev) => ({ ...prev, roleTitle: role }))
                    }
                    className="text-xs font-semibold text-[#14545A] underline underline-offset-4 hover:text-[#192D32] shrink-0"
                  >
                    Prefill
                  </button>
                </li>
              ))}
            </ul>
          </div>

          {/* Quick CV & Evidence Shortcuts */}
          <div className="editorial-panel p-6">
            <h2 className="text-xs font-bold uppercase tracking-wider text-[#934825]">
              Need a CV or Case Study First?
            </h2>
            <div className="mt-3 space-y-3">
              <CheckingEndpointLink
                label="Open the CV Centre (/cv)"
                href="/cv"
                metaNote="Role-specific HTML summaries and A4 print layouts for IT Support, Cybersecurity, Apprenticeships, and AI."
                onNavigate={onNavigate}
              />
              <CheckingEndpointLink
                label="Inspect PostForge AI case study (/work/postforge-ai)"
                href="/work/postforge-ai"
                metaNote="End-to-end publishing verification and public repository."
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
  );
};
