import { profileData, AvailabilityConfig } from '../content/profile';
import { caseStudies, getPublicExperienceTimeline, getCaseStudyBySlug } from '../content/work';
import { cvLibrary, resolveCvVersion, CvVersion } from '../content/cvs';
import {
  bookEditions,
  resolveBookEdition,
  bookExcerptChapters,
  verifiedBookContents
} from '../content/book';
import { employerRoutes, EmployerRouteConfig } from '../content/routes';

export type RouteView =
  | { page: 'home' }
  | { page: 'work-index'; showArchived?: boolean }
  | { page: 'case-study'; slug: string }
  | { page: 'book'; editionId?: string; chapterId?: string }
  | { page: 'cv-centre'; selectedCvId?: string; textOnly?: boolean }
  | { page: 'employer-route'; routeId: 'it-support' | 'cybersecurity' | 'ai' }
  | { page: 'hire'; prefillRole?: string };

/**
 * Parses a pathname and search string into a strongly typed view state.
 * Supports permanent URLs, individual book editions, CV versions, and legacy slugs.
 */
export function parsePortfolioRoute(pathname: string, search: string = ''): RouteView {
  const cleanPath = pathname.replace(/\/+$/, '') || '/';
  const params = new URLSearchParams(search);

  if (cleanPath === '/') {
    return { page: 'home' };
  }

  if (cleanPath === '/work') {
    return {
      page: 'work-index',
      showArchived: params.get('archived') === '1'
    };
  }

  if (cleanPath.startsWith('/work/')) {
    const rawSlug = cleanPath.replace('/work/', '').trim();
    return { page: 'case-study', slug: rawSlug };
  }

  if (cleanPath === '/book' || cleanPath.startsWith('/book/')) {
    const chapterParam = params.get('chapter') || undefined;
    if (cleanPath.startsWith('/book/editions/')) {
      const editionId = cleanPath.replace('/book/editions/', '').trim();
      return { page: 'book', editionId, chapterId: chapterParam };
    }
    return {
      page: 'book',
      editionId: params.get('edition') || undefined,
      chapterId: chapterParam
    };
  }

  if (cleanPath === '/cv' || cleanPath.startsWith('/cv/')) {
    const textOnly = params.get('format') === 'text';
    if (cleanPath.startsWith('/cv/')) {
      const versionId = cleanPath.replace('/cv/', '').trim();
      return { page: 'cv-centre', selectedCvId: versionId, textOnly };
    }
    return {
      page: 'cv-centre',
      selectedCvId: params.get('version') || undefined,
      textOnly
    };
  }

  if (cleanPath.startsWith('/for/')) {
    const slugPart = cleanPath.replace('/for/', '').trim().toLowerCase();
    if (slugPart === 'it-support' || slugPart === 'support' || slugPart === 'service-desk') {
      return { page: 'employer-route', routeId: 'it-support' };
    }
    if (slugPart === 'cybersecurity' || slugPart === 'cyber' || slugPart === 'soc') {
      return { page: 'employer-route', routeId: 'cybersecurity' };
    }
    if (slugPart === 'ai' || slugPart === 'artificial-intelligence') {
      return { page: 'employer-route', routeId: 'ai' };
    }
  }

  if (cleanPath === '/hire' || cleanPath === '/contact') {
    return {
      page: 'hire',
      prefillRole: params.get('role') || undefined
    };
  }

  return { page: 'home' };
}

/**
 * Checks whether the public availability review date has passed relative to a reference date.
 */
export function isAvailabilityReviewDue(
  availability: AvailabilityConfig = profileData.availability,
  referenceIsoDate: string = '2026-12-02'
): boolean {
  return referenceIsoDate > availability.reviewByDate;
}

/**
 * Rule from Section 1 ("The Checking Margin"):
 * The endpoint mark sits beside a real page reference, test result or evidence link.
 * Always show a text label with the evidence. A missing source gets no endpoint.
 * In the text-only CV, the link label alone carries the meaning.
 */
export function shouldRenderEndpointMark(options: {
  hasVerifiedSource: boolean;
  label?: string;
  isTextOnlyCv?: boolean;
}): boolean {
  if (options.isTextOnlyCv) {
    return false;
  }
  if (!options.hasVerifiedSource) {
    return false;
  }
  if (!options.label || options.label.trim().length === 0) {
    return false;
  }
  return true;
}

export interface InterviewDraftFields {
  roleTitle: string;
  company: string;
  locationOrRemote: string;
  workingPattern: string;
  suggestedTimes: string;
  recruiterNotes?: string;
}

export function buildInterviewEmailSubject(fields: InterviewDraftFields): string {
  const role = fields.roleTitle.trim() || 'Technology / Support Role';
  const company = fields.company.trim() ? ` at ${fields.company.trim()}` : '';
  return `Interview invitation for Raihan Patel — ${role}${company}`;
}

export function buildInterviewEmailBody(fields: InterviewDraftFields): string {
  const role = fields.roleTitle.trim() || '[Role title]';
  const company = fields.company.trim() || '[Company name]';
  const location = fields.locationOrRemote.trim() || '[Manchester on-site / hybrid / remote]';
  const pattern = fields.workingPattern.trim() || '[Full-time / part-time / shift pattern]';
  const times = fields.suggestedTimes.trim() || '[Suggested dates and times]';
  const notes = fields.recruiterNotes?.trim()
    ? `\nAdditional details:\n${fields.recruiterNotes.trim()}\n`
    : '';

  return [
    'Hi Raihan,',
    '',
    `I inspected your portfolio and would like to invite you to an interview for the ${role} position at ${company}.`,
    '',
    `• Role title: ${role}`,
    `• Company: ${company}`,
    `• Location / remote arrangement: ${location}`,
    `• Working pattern: ${pattern}`,
    `• Suggested interview times: ${times}`,
    notes ? notes.trimEnd() : null,
    '',
    'Best regards,',
    '[Your name & contact details]'
  ]
    .filter((line) => line !== null)
    .join('\n');
}

export function buildInterviewMailtoUrl(
  fields: InterviewDraftFields,
  recipientEmail: string = profileData.approvedEmail
): string {
  const subject = encodeURIComponent(buildInterviewEmailSubject(fields));
  const body = encodeURIComponent(buildInterviewEmailBody(fields));
  return `mailto:${recipientEmail}?subject=${subject}&body=${body}`;
}

export function getEmployerRouteById(
  id: 'it-support' | 'cybersecurity' | 'ai'
): EmployerRouteConfig {
  const found = employerRoutes.find((r) => r.id === id);
  return found || employerRoutes[0];
}

export {
  profileData,
  caseStudies,
  getPublicExperienceTimeline,
  getCaseStudyBySlug,
  cvLibrary,
  resolveCvVersion,
  bookEditions,
  resolveBookEdition,
  bookExcerptChapters,
  verifiedBookContents,
  employerRoutes
};
export type { CvVersion, EmployerRouteConfig };
