import test from 'node:test';
import assert from 'node:assert/strict';
import {
  parsePortfolioRoute,
  isAvailabilityReviewDue,
  shouldRenderEndpointMark,
  buildInterviewEmailSubject,
  buildInterviewEmailBody,
  buildInterviewMailtoUrl,
  getCaseStudyBySlug,
  getPublicExperienceTimeline,
  resolveCvVersion,
  resolveBookEdition,
  cvLibrary,
  profileData,
  bookExcerptChapters,
  verifiedBookContents
} from './portfolio';
import { verifiedBookContents as rawToc } from '../content/book';

test('parsePortfolioRoute resolves primary pages, role routes, book chapters and legacy URLs', () => {
  assert.deepEqual(parsePortfolioRoute('/'), { page: 'home' });
  assert.deepEqual(parsePortfolioRoute('/book', '?chapter=first-ten-minutes'), {
    page: 'book',
    editionId: undefined,
    chapterId: 'first-ten-minutes'
  });
  assert.deepEqual(parsePortfolioRoute('/book/editions/dec-2026'), {
    page: 'book',
    editionId: 'dec-2026',
    chapterId: undefined
  });
  assert.deepEqual(parsePortfolioRoute('/work/postforge-ai'), {
    page: 'case-study',
    slug: 'postforge-ai'
  });
  assert.deepEqual(parsePortfolioRoute('/for/it-support'), {
    page: 'employer-route',
    routeId: 'it-support'
  });
  assert.deepEqual(parsePortfolioRoute('/for/cybersecurity'), {
    page: 'employer-route',
    routeId: 'cybersecurity'
  });
  assert.deepEqual(parsePortfolioRoute('/for/ai'), {
    page: 'employer-route',
    routeId: 'ai'
  });
  assert.deepEqual(parsePortfolioRoute('/cv/it-support-v2026-12', '?format=text'), {
    page: 'cv-centre',
    selectedCvId: 'it-support-v2026-12',
    textOnly: true
  });
  assert.deepEqual(parsePortfolioRoute('/hire', '?role=IT+Support'), {
    page: 'hire',
    prefillRole: 'IT Support'
  });
});

test('permanent link resolution preserves old CV and book edition links when archived or renamed', () => {
  // Legacy alias resolves to current recommended IT Support CV
  const resolvedAlias = resolveCvVersion('it-support');
  assert.ok(resolvedAlias.cv);
  assert.equal(resolvedAlias.cv?.id, 'it-support-v2026-12');
  assert.equal(resolvedAlias.redirectedFromLegacy, true);

  // Archived CV link continues to resolve and points to current recommended replacement
  const resolvedArchived = resolveCvVersion('it-support-v2026-11-archived');
  assert.ok(resolvedArchived.cv);
  assert.equal(resolvedArchived.cv?.archived, true);
  assert.ok(resolvedArchived.recommendedReplacement);
  assert.equal(resolvedArchived.recommendedReplacement?.id, 'it-support-v2026-12');

  // Legacy book edition link resolves cleanly
  const resolvedBook = resolveBookEdition('december-2026');
  assert.equal(resolvedBook.edition.id, 'dec-2026');
  assert.equal(resolvedBook.redirectedFromLegacy, true);

  // Legacy project slug resolves to case study
  const pf = getCaseStudyBySlug('postforge');
  assert.ok(pf);
  assert.equal(pf?.slug, 'postforge-ai');
});

test('The Checking Margin endpoint mark obeys source and text-only CV rules', () => {
  // Valid source + label renders endpoint
  assert.equal(
    shouldRenderEndpointMark({
      hasVerifiedSource: true,
      label: 'Inspect the public code',
      isTextOnlyCv: false
    }),
    true
  );

  // Missing source gets no endpoint
  assert.equal(
    shouldRenderEndpointMark({
      hasVerifiedSource: false,
      label: 'Local development environment',
      isTextOnlyCv: false
    }),
    false
  );

  // Text-only CV omits endpoint mark so link label alone carries meaning
  assert.equal(
    shouldRenderEndpointMark({
      hasVerifiedSource: true,
      label: 'Inspect the public code',
      isTextOnlyCv: true
    }),
    false
  );
});

test('public CVs and public timeline exclude private phone numbers, employer names, GCSEs and unconfirmed Post Office draft', () => {
  const allPublicCvText = JSON.stringify(cvLibrary);
  assert.equal(allPublicCvText.includes('07599'), false, 'Private mobile number must never appear in public CVs');
  assert.equal(allPublicCvText.includes('603408'), false, 'Private mobile number must never appear in public CVs');
  assert.equal(allPublicCvText.includes('Aareon'), false, 'Employer-specific addressing must not appear in public CVs');
  assert.equal(allPublicCvText.includes('AJ Bell'), false, 'Employer-specific addressing must not appear in public CVs');
  assert.equal(allPublicCvText.toLowerCase().includes('gcse'), false, 'GCSE grades must be omitted from public CV summaries');

  // Unconfirmed Post Office entry must stay off public timeline
  const publicTimeline = getPublicExperienceTimeline();
  const hasPostOffice = publicTimeline.some((item) =>
    item.organisation.toLowerCase().includes('post office')
  );
  assert.equal(hasPostOffice, false, 'Post Office entry must remain private until owner confirms title and duties');
});

test('availability review date detects fresh vs expired availability', () => {
  assert.equal(isAvailabilityReviewDue(profileData.availability, '2026-12-02'), false);
  assert.equal(isAvailabilityReviewDue(profileData.availability, '2027-06-15'), true);
});

test('interview email draft builder formats mailto link without backend dependency', () => {
  const fields = {
    roleTitle: 'IT Support Analyst',
    company: 'Manchester Tech Co',
    locationOrRemote: 'Manchester hybrid (3 days on-site)',
    workingPattern: 'Wednesday–Sunday, full-time',
    suggestedTimes: 'Thursday 10 Dec at 14:00 or Friday 11 Dec at 11:00'
  };
  const subject = buildInterviewEmailSubject(fields);
  assert.equal(
    subject,
    'Interview invitation for Raihan Patel — IT Support Analyst at Manchester Tech Co'
  );
  const body = buildInterviewEmailBody(fields);
  assert.ok(body.includes('IT Support Analyst'));
  assert.ok(body.includes('Manchester Tech Co'));
  assert.ok(body.includes('Thursday 10 Dec at 14:00'));

  const mailto = buildInterviewMailtoUrl(fields);
  assert.ok(mailto.startsWith('mailto:patelraihan06@gmail.com?subject='));
});

test('book contents and excerpt include verified homepage anchor chapters and give space back when margin note is omitted', () => {
  assert.ok(rawToc.length >= 40, 'Complete table of contents from PDF pages 2-4 is present');
  const requiredChapterIds = ['choose-your-route', 'first-ten-minutes', 'ask-clearly'];
  for (const id of requiredChapterIds) {
    const found = bookExcerptChapters.find((c) => c.id === id);
    assert.ok(found, `Required chapter ${id} exists in bookExcerptChapters`);
  }

  // Verify at least one chapter has a checkingMarginNote and at least one omits it to give space back to the reader
  const withMargin = bookExcerptChapters.some((c) => Boolean(c.checkingMarginNote));
  const withoutMargin = bookExcerptChapters.some((c) => !c.checkingMarginNote);
  assert.equal(withMargin, true);
  assert.equal(withoutMargin, true);
});
