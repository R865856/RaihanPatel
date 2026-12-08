import { profileData, AvailabilityConfig } from '../content/profile';
import {
  caseStudies,
  getPublicExperienceTimeline,
  getCaseStudyBySlug,
  getInsightBySlug,
  experienceTimeline,
  qualificationsAndCertifications,
  applicationMilestones,
  cyberLabExercises,
  insightsArticles,
  postForgeShowcaseData
} from '../content/work';
import { cvLibrary, resolveCvVersion, CvVersion } from '../content/cvs';
import {
  bookEditions,
  resolveBookEdition,
  bookExcerptChapters,
  verifiedBookContents,
  pythonLabResources,
  aiLibraryRoutes
} from '../content/book';
import { employerRoutes, EmployerRouteConfig } from '../content/routes';

import { clampBookPage } from './bookReader';

export type RouteView =
  | { page: 'home' }
  | { page: 'about' }
  | { page: 'work-index'; showArchived?: boolean }
  | { page: 'case-study'; slug: string }
  | { page: 'cybersecurity-lab' }
  | {
      page: 'book';
      editionId?: string;
      chapterId?: string;
      tab?: 'reader' | 'labs' | 'pdf';
    }
  | {
      page: 'book-reader';
      pageNumber?: number;
      searchQuery?: string;
    }
  | { page: 'experience' }
  | { page: 'certifications' }
  | { page: 'insights'; articleSlug?: string }
  | { page: 'cv-centre'; selectedCvId?: string; textOnly?: boolean }
  | { page: 'employer-route'; routeId: 'it-support' | 'cybersecurity' | 'ai' }
  | { page: 'hire'; prefillRole?: string }
  | { page: 'not-found'; attemptedPath: string };

/**
 * Parses a pathname and search string into a strongly typed view state.
 * Supports the complete 10-part personal brand architecture while preserving
 * all legacy URLs, individual book editions, CV versions, and employer routes.
 * Unknown paths resolve to a proper 404 Not Found view rather than silently duplicating Home.
 */
export function parsePortfolioRoute(pathname: string, search: string = ''): RouteView {
  const cleanPath = pathname.replace(/\/+$/, '') || '/';
  const params = new URLSearchParams(search);

  if (cleanPath === '/' || cleanPath === '/home') {
    return { page: 'home' };
  }

  if (cleanPath === '/about' || cleanPath === '/journey' || cleanPath === '/my-journey') {
    return { page: 'about' };
  }

  if (cleanPath === '/projects' || cleanPath === '/work') {
    return {
      page: 'work-index',
      showArchived: params.get('archived') === '1'
    };
  }

  if (cleanPath.startsWith('/projects/') || cleanPath.startsWith('/work/')) {
    const prefix = cleanPath.startsWith('/projects/') ? '/projects/' : '/work/';
    const rawSlug = cleanPath.replace(prefix, '').trim();
    const matched = getCaseStudyBySlug(rawSlug);
    if (!matched) {
      return { page: 'not-found', attemptedPath: cleanPath };
    }
    return { page: 'case-study', slug: matched.slug };
  }

  if (
    cleanPath === '/cybersecurity-lab' ||
    cleanPath === '/cyber-lab' ||
    cleanPath === '/labs'
  ) {
    return { page: 'cybersecurity-lab' };
  }

  if (
    cleanPath === '/book/read' ||
    cleanPath === '/ai-library/read' ||
    cleanPath.startsWith('/book/read/') ||
    cleanPath.startsWith('/ai-library/read/')
  ) {
    let rawPage: string | null = params.get('page');
    if (cleanPath.startsWith('/book/read/')) {
      rawPage = cleanPath.replace('/book/read/', '').trim() || rawPage;
    } else if (cleanPath.startsWith('/ai-library/read/')) {
      rawPage = cleanPath.replace('/ai-library/read/', '').trim() || rawPage;
    }
    const pageNumber = rawPage ? clampBookPage(rawPage) : undefined;
    const searchQuery = params.get('q') || undefined;
    return {
      page: 'book-reader',
      pageNumber,
      searchQuery
    };
  }

  if (
    cleanPath === '/ai-library' ||
    cleanPath === '/book' ||
    cleanPath.startsWith('/book/') ||
    cleanPath.startsWith('/ai-library/')
  ) {
    const chapterParam = params.get('chapter') || undefined;
    const rawTab = params.get('tab');
    const tab: 'reader' | 'labs' | 'pdf' | undefined =
      rawTab === 'labs' || rawTab === 'pdf' || rawTab === 'reader'
        ? rawTab
        : undefined;

    if (cleanPath.startsWith('/book/editions/')) {
      const editionId = cleanPath.replace('/book/editions/', '').trim();
      return { page: 'book', editionId, chapterId: chapterParam, tab };
    }
    if (
      cleanPath !== '/ai-library' &&
      cleanPath !== '/book' &&
      !cleanPath.startsWith('/book/editions/')
    ) {
      return { page: 'not-found', attemptedPath: cleanPath };
    }
    return {
      page: 'book',
      editionId: params.get('edition') || undefined,
      chapterId: chapterParam,
      tab
    };
  }

  if (cleanPath === '/experience') {
    return { page: 'experience' };
  }

  if (cleanPath === '/certifications' || cleanPath === '/achievements') {
    return { page: 'certifications' };
  }

  if (
    cleanPath === '/insights' ||
    cleanPath === '/writing' ||
    cleanPath === '/ideas' ||
    cleanPath.startsWith('/insights/') ||
    cleanPath.startsWith('/writing/')
  ) {
    if (cleanPath.startsWith('/insights/') || cleanPath.startsWith('/writing/')) {
      const prefix = cleanPath.startsWith('/writing/') ? '/writing/' : '/insights/';
      const slug = cleanPath.replace(prefix, '').trim();
      const article = getInsightBySlug(slug);
      if (!article) {
        return { page: 'not-found', attemptedPath: cleanPath };
      }
      return { page: 'insights', articleSlug: article.slug };
    }
    return {
      page: 'insights',
      articleSlug: params.get('article') || undefined
    };
  }

  if (
    cleanPath === '/career' ||
    cleanPath === '/cv' ||
    cleanPath.startsWith('/cv/') ||
    cleanPath.startsWith('/career/')
  ) {
    const textOnly = params.get('format') === 'text';
    if (cleanPath.startsWith('/cv/') || cleanPath.startsWith('/career/')) {
      const prefix = cleanPath.startsWith('/career/') ? '/career/' : '/cv/';
      const versionId = cleanPath.replace(prefix, '').trim();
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
    if (
      slugPart === 'it-support' ||
      slugPart === 'support' ||
      slugPart === 'service-desk'
    ) {
      return { page: 'employer-route', routeId: 'it-support' };
    }
    if (
      slugPart === 'cybersecurity' ||
      slugPart === 'cyber' ||
      slugPart === 'soc'
    ) {
      return { page: 'employer-route', routeId: 'cybersecurity' };
    }
    if (slugPart === 'ai' || slugPart === 'artificial-intelligence') {
      return { page: 'employer-route', routeId: 'ai' };
    }
    return { page: 'not-found', attemptedPath: cleanPath };
  }

  if (cleanPath === '/contact' || cleanPath === '/hire') {
    return {
      page: 'hire',
      prefillRole: params.get('role') || undefined
    };
  }

  return { page: 'not-found', attemptedPath: cleanPath };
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
 * Rule from Section 1 ("The Checking Margin" & "The Evidence Line"):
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
  const location =
    fields.locationOrRemote.trim() || '[Manchester on-site / hybrid / remote]';
  const pattern =
    fields.workingPattern.trim() || '[Full-time / part-time / shift pattern]';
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

export interface BookSearchMatch {
  chapterId: string;
  chapterTitle: string;
  pdfPages: string;
  snippet: string;
  kind?: 'chapter' | 'lab';
}

/**
 * Full-text search across the 10 verbatim HTML chapters and 6 Python 3.12.8 verification labs in the AI Library.
 */
export function searchBookLibrary(rawQuery: string): BookSearchMatch[] {
  const q = rawQuery.trim().toLowerCase();
  if (!q) return [];

  const results: BookSearchMatch[] = [];
  for (const chapter of bookExcerptChapters) {
    if (
      chapter.title.toLowerCase().includes(q) ||
      (chapter.routeKicker && chapter.routeKicker.toLowerCase().includes(q))
    ) {
      results.push({
        chapterId: chapter.id,
        chapterTitle: chapter.title,
        pdfPages: chapter.pdfPages,
        snippet: `${chapter.title} (${chapter.pdfPages})`,
        kind: 'chapter'
      });
      continue;
    }

    for (const block of chapter.blocks) {
      const candidateTexts: string[] = [];
      if (block.text) candidateTexts.push(block.text);
      if (block.heading) candidateTexts.push(block.heading);
      if (block.items) candidateTexts.push(block.items.join(' '));
      if (block.dialoguePromptText) candidateTexts.push(block.dialoguePromptText);
      if (block.dialogueReplyText) candidateTexts.push(block.dialogueReplyText);
      if (block.code) candidateTexts.push(block.code);
      if (block.output) candidateTexts.push(block.output);

      const combined = candidateTexts.join(' ');
      const idx = combined.toLowerCase().indexOf(q);
      if (idx !== -1) {
        const start = Math.max(0, idx - 35);
        const end = Math.min(combined.length, idx + q.length + 75);
        const prefix = start > 0 ? '…' : '';
        const suffix = end < combined.length ? '…' : '';
        results.push({
          chapterId: chapter.id,
          chapterTitle: chapter.title,
          pdfPages: chapter.pdfPages,
          snippet: `${prefix}${combined.slice(start, end)}${suffix}`,
          kind: 'chapter'
        });
        break;
      }
    }
  }

  for (const lab of pythonLabResources) {
    const combinedLab = `${lab.labNumber} ${lab.title} ${lab.conceptTested} ${lab.verificationTakeaway} ${lab.code} ${lab.verifiedOutput}`;
    const idx = combinedLab.toLowerCase().indexOf(q);
    if (idx !== -1) {
      results.push({
        chapterId: 'lab-0',
        chapterTitle: `${lab.labNumber}: ${lab.title}`,
        pdfPages: lab.pdfPages,
        snippet: `${lab.labNumber} (${lab.pdfPages}) — ${lab.conceptTested}`,
        kind: 'lab'
      });
    }
  }

  return results;
}

export interface ParsedLinkedInCertificate {
  name: string;
  authority: string;
  startedOn: string;
  finishedOn?: string;
  licenseNumber?: string;
  url?: string;
  verificationBadge: string;
}

/**
 * Permitted LinkedIn Data Export parser (Section 7):
 * Parses official LinkedIn Certifications.csv rows and deduplicates by authority + name + date
 * without scraping or bypassing authentication.
 */
export function parseLinkedInCertificationsCsv(
  csvContent: string
): ParsedLinkedInCertificate[] {
  const lines = csvContent
    .split(/\r?\n/)
    .map((l) => l.trim())
    .filter((l) => l.length > 0);
  if (lines.length < 2) return [];

  const splitCsvLine = (line: string): string[] => {
    const out: string[] = [];
    let cur = '';
    let inQuotes = false;
    for (let i = 0; i < line.length; i++) {
      const ch = line[i];
      if (ch === '"') {
        inQuotes = !inQuotes;
      } else if (ch === ',' && !inQuotes) {
        out.push(cur.trim());
        cur = '';
      } else {
        cur += ch;
      }
    }
    out.push(cur.trim());
    return out;
  };

  const headers = splitCsvLine(lines[0]).map((h) => h.toLowerCase());
  const nameIdx = headers.findIndex((h) => h.includes('name'));
  const authIdx = headers.findIndex(
    (h) => h.includes('authority') || h.includes('organization') || h.includes('issuer')
  );
  const startIdx = headers.findIndex(
    (h) => h.includes('started') || h.includes('date') || h.includes('issued')
  );
  const finishIdx = headers.findIndex((h) => h.includes('finished'));
  const urlIdx = headers.findIndex((h) => h.includes('url'));
  const licenseIdx = headers.findIndex((h) => h.includes('license'));

  if (nameIdx === -1) return [];

  const seenKeys = new Set<string>();
  const records: ParsedLinkedInCertificate[] = [];
  for (let i = 1; i < lines.length; i++) {
    const cols = splitCsvLine(lines[i]);
    const name = cols[nameIdx] || '';
    if (!name) continue;
    const authority =
      authIdx !== -1 ? cols[authIdx] || 'Verified Issuer' : 'Verified Issuer';
    const startedOn = startIdx !== -1 ? cols[startIdx] || '2026' : '2026';
    const finishedOn =
      finishIdx !== -1 && cols[finishIdx] ? cols[finishIdx] : undefined;
    const url = urlIdx !== -1 && cols[urlIdx] ? cols[urlIdx] : undefined;
    const licenseNumber =
      licenseIdx !== -1 && cols[licenseIdx] ? cols[licenseIdx] : undefined;
    const dedupeKey = `${authority.toLowerCase()}::${name.toLowerCase()}::${startedOn.toLowerCase()}`;
    if (seenKeys.has(dedupeKey)) continue;
    seenKeys.add(dedupeKey);

    records.push({
      name,
      authority,
      startedOn,
      finishedOn,
      url,
      licenseNumber,
      verificationBadge: url
        ? 'Direct Verification URL Supplied'
        : licenseNumber
        ? 'Credential ID Supplied (Listed on LinkedIn)'
        : 'Listed on LinkedIn Data Export'
    });
  }
  return records;
}

export {
  profileData,
  caseStudies,
  getPublicExperienceTimeline,
  getCaseStudyBySlug,
  getInsightBySlug,
  experienceTimeline,
  qualificationsAndCertifications,
  applicationMilestones,
  cyberLabExercises,
  insightsArticles,
  postForgeShowcaseData,
  cvLibrary,
  resolveCvVersion,
  bookEditions,
  resolveBookEdition,
  bookExcerptChapters,
  verifiedBookContents,
  pythonLabResources,
  aiLibraryRoutes,
  employerRoutes
};
export type { CvVersion, EmployerRouteConfig };
