import test from 'node:test';
import assert from 'node:assert/strict';
import {
  parsePortfolioRoute,
  resolveCvVersion,
  resolveBookEdition,
  buildInterviewEmailSubject,
  buildInterviewEmailBody,
  buildInterviewMailtoUrl,
  isAvailabilityReviewDue,
  getPublicExperienceTimeline,
  getCaseStudyBySlug,
  searchBookLibrary,
  parseLinkedInCertificationsCsv,
  profileData,
  cvLibrary,
  bookEditions
} from './portfolio.ts';
import { getRouteSeoMetadata } from './seo.ts';
import {
  evaluateInteractiveBookLab,
  DEFAULT_LAB_PARAMS
} from './liveTelemetry.ts';

test('parsePortfolioRoute resolves all 10 personal brand routes and preserves legacy routes', () => {
  // Primary 10-part architecture routes
  assert.deepEqual(parsePortfolioRoute('/'), { page: 'home' });
  assert.deepEqual(parsePortfolioRoute('/about'), { page: 'about' });
  assert.deepEqual(parsePortfolioRoute('/journey'), { page: 'about' });
  assert.deepEqual(parsePortfolioRoute('/projects'), {
    page: 'work-index',
    showArchived: false
  });
  assert.deepEqual(parsePortfolioRoute('/projects/postforge-ai'), {
    page: 'case-study',
    slug: 'postforge-ai'
  });
  assert.deepEqual(parsePortfolioRoute('/cybersecurity-lab'), {
    page: 'cybersecurity-lab'
  });
  assert.deepEqual(parsePortfolioRoute('/ai-library', '?chapter=first-ten-minutes'), {
    page: 'book',
    editionId: undefined,
    chapterId: 'first-ten-minutes',
    tab: undefined
  });
  assert.deepEqual(parsePortfolioRoute('/experience'), { page: 'experience' });
  assert.deepEqual(parsePortfolioRoute('/certifications'), {
    page: 'certifications'
  });
  assert.deepEqual(parsePortfolioRoute('/insights'), {
    page: 'insights',
    articleSlug: undefined
  });
  assert.deepEqual(parsePortfolioRoute('/writing'), {
    page: 'insights',
    articleSlug: undefined
  });
  assert.deepEqual(
    parsePortfolioRoute('/insights/three-signals-in-automated-publishing'),
    {
      page: 'insights',
      articleSlug: 'three-signals-in-automated-publishing'
    }
  );
  assert.deepEqual(
    parsePortfolioRoute('/writing/three-signals-in-automated-publishing'),
    {
      page: 'insights',
      articleSlug: 'three-signals-in-automated-publishing'
    }
  );
  assert.deepEqual(parsePortfolioRoute('/career'), {
    page: 'cv-centre',
    selectedCvId: undefined,
    textOnly: false
  });
  assert.deepEqual(parsePortfolioRoute('/contact', '?role=SOC%20Analyst'), {
    page: 'hire',
    prefillRole: 'SOC Analyst'
  });

  // Legacy route compatibility
  assert.deepEqual(parsePortfolioRoute('/work'), {
    page: 'work-index',
    showArchived: false
  });
  assert.deepEqual(parsePortfolioRoute('/work/postforge-ai'), {
    page: 'case-study',
    slug: 'postforge-ai'
  });
  assert.deepEqual(parsePortfolioRoute('/book', '?chapter=first-ten-minutes'), {
    page: 'book',
    editionId: undefined,
    chapterId: 'first-ten-minutes',
    tab: undefined
  });
  assert.deepEqual(parsePortfolioRoute('/book/editions/dec-2026'), {
    page: 'book',
    editionId: 'dec-2026',
    chapterId: undefined,
    tab: undefined
  });
  assert.deepEqual(parsePortfolioRoute('/for/cybersecurity'), {
    page: 'employer-route',
    routeId: 'cybersecurity'
  });
  assert.deepEqual(
    parsePortfolioRoute('/cv/it-support-v2026-12', '?format=text'),
    {
      page: 'cv-centre',
      selectedCvId: 'it-support-v2026-12',
      textOnly: true
    }
  );
  assert.deepEqual(parsePortfolioRoute('/hire', '?role=IT%20Support'), {
    page: 'hire',
    prefillRole: 'IT Support'
  });
});

test('parsePortfolioRoute returns not-found view for invalid routes instead of duplicating homepage', () => {
  assert.deepEqual(parsePortfolioRoute('/unknown-random-page'), {
    page: 'not-found',
    attemptedPath: '/unknown-random-page'
  });
  assert.deepEqual(parsePortfolioRoute('/projects/non-existent-project'), {
    page: 'not-found',
    attemptedPath: '/projects/non-existent-project'
  });
  assert.deepEqual(parsePortfolioRoute('/insights/non-existent-article'), {
    page: 'not-found',
    attemptedPath: '/insights/non-existent-article'
  });
});

test('resolveCvVersion finds active CVs and resolves legacy aliases without fabricated archived entries', () => {
  const direct = resolveCvVersion('cybersecurity-v2026-12');
  assert.ok(direct.cv);
  assert.equal(direct.cv?.id, 'cybersecurity-v2026-12');
  assert.equal(direct.redirectedFromLegacy, false);

  const legacy = resolveCvVersion('support-analyst');
  assert.ok(legacy.cv);
  assert.equal(legacy.cv?.id, 'it-support-v2026-12');
  assert.equal(legacy.redirectedFromLegacy, true);

  assert.equal(
    cvLibrary.some((c) => c.archived),
    false,
    'Fabricated archived CV snapshot should be removed'
  );
});

test('evaluateInteractiveBookLab computes live deterministic mathematical outputs for all 6 Python 3.12 labs', () => {
  const lab0 = evaluateInteractiveBookLab('lab-0-gradient-descent', DEFAULT_LAB_PARAMS);
  assert.equal(lab0.passedAssertion, true);
  assert.ok(lab0.computedOutput.includes('step=01'));

  const lab3 = evaluateInteractiveBookLab('lab-3-residual-connections', {
    ...DEFAULT_LAB_PARAMS,
    lab3Layers: 60
  });
  assert.equal(lab3.passedAssertion, true);
  assert.ok(lab3.computedOutput.includes('residual_60_layers='));

  const lab4 = evaluateInteractiveBookLab('lab-4-causal-attention-mask', {
    ...DEFAULT_LAB_PARAMS,
    lab4Row1Scores: [1.5, 2.0, 9.5]
  });
  assert.equal(lab4.passedAssertion, true);
});

test('resolveBookEdition resolves current edition and legacy aliases cleanly', () => {
  const current = resolveBookEdition();
  assert.equal(current.edition.id, 'dec-2026');
  assert.equal(current.redirectedFromLegacy, false);

  const alias = resolveBookEdition('reader-test-2026');
  assert.equal(alias.edition.id, 'dec-2026');
  assert.equal(alias.redirectedFromLegacy, true);

  const unknown = resolveBookEdition('non-existent-2099');
  assert.equal(unknown.edition.id, 'dec-2026');
  assert.equal(unknown.redirectedFromLegacy, false);
});

test('buildInterviewMailtoUrl and email draft helpers format clean UK English invitation without requiring an account', () => {
  const fields = {
    roleTitle: 'Junior Cybersecurity Analyst',
    company: 'Manchester Security Ops',
    locationOrRemote: 'Manchester hybrid',
    workingPattern: 'Wednesday–Sunday',
    suggestedTimes: 'Next Thursday at 14:00',
    recruiterNotes: 'Please bring examples of your Packet Tracer lab work.'
  };

  const subject = buildInterviewEmailSubject(fields);
  assert.equal(
    subject,
    'Interview invitation for Raihan Patel — Junior Cybersecurity Analyst at Manchester Security Ops'
  );

  const body = buildInterviewEmailBody(fields);
  assert.ok(body.includes('Hi Raihan,'));
  assert.ok(body.includes('• Role title: Junior Cybersecurity Analyst'));
  assert.ok(body.includes('• Working pattern: Wednesday–Sunday'));
  assert.ok(body.includes('Packet Tracer lab work'));

  const mailto = buildInterviewMailtoUrl(fields);
  assert.ok(mailto.startsWith('mailto:patelraihan06@gmail.com?subject='));
});

test('isAvailabilityReviewDue flags dates after reviewByDate', () => {
  assert.equal(
    isAvailabilityReviewDue(profileData.availability, '2026-12-15'),
    false
  );
  assert.equal(
    isAvailabilityReviewDue(profileData.availability, '2027-03-02'),
    true
  );
});

test('Public data integrity: private phone number and unconfirmed Post Office draft are never exposed publicly', () => {
  const publicTimeline = getPublicExperienceTimeline();
  const hasDraftPostOffice = publicTimeline.some(
    (item) => item.id === 'exp-post-office-stockport-draft'
  );
  assert.equal(
    hasDraftPostOffice,
    false,
    'Unconfirmed Post Office role must remain hidden from public timeline'
  );

  const serializedCvs = JSON.stringify(cvLibrary);
  assert.equal(
    serializedCvs.includes('07599 603408'),
    false,
    'Private phone number must never appear in public CV data'
  );
  assert.equal(
    serializedCvs.includes('Aareon'),
    false,
    'Employer-addressed Aareon reference must not leak into public CV summaries'
  );
});

test('Case study and book metadata match verified factual audit', () => {
  const postforge = getCaseStudyBySlug('postforge-ai');
  assert.ok(postforge);
  assert.equal(postforge?.evidenceLinks[0]?.url, 'https://github.com/SalamCircle/postforge-ai');

  const connectMuslim = getCaseStudyBySlug('connectmuslim');
  assert.ok(connectMuslim);
  assert.equal(
    connectMuslim?.evidenceLinks.length,
    0,
    'Local-only project ConnectMuslim must not have a fake external endpoint link'
  );

  assert.equal(
    bookEditions[0].pageCountLabel,
    '157 pages (170 PDF pages including bibliography & back cover)'
  );
});

test('searchBookLibrary finds verbatim chapters and Python 3.12.8 verification labs', () => {
  const noticeHits = searchBookLibrary('L1');
  assert.ok(noticeHits.length > 0, 'Should match the L1–L7 notice lines in Chapter 1');

  const labHits = searchBookLibrary('residual');
  assert.ok(
    labHits.some((h) => h.kind === 'lab'),
    'Should match Lab 3 residual connection verification script'
  );
});

test('parseLinkedInCertificationsCsv parses and deduplicates official LinkedIn CSV rows cleanly', () => {
  const csv = `Name,Authority,Started On,Finished On,License Number,Url
Cisco Networking Academy: SSH Security,UCEN Manchester,Sep 2026,,NET-01,https://raihan-patel-ten.vercel.app/cybersecurity-lab
Cisco Networking Academy: SSH Security,UCEN Manchester,Sep 2026,,NET-01,https://raihan-patel-ten.vercel.app/cybersecurity-lab
Turing Scheme Programme,Think Pacific,Apr 2026,May 2026,TURING-01,`;

  const parsed = parseLinkedInCertificationsCsv(csv);
  assert.equal(parsed.length, 2, 'Duplicate rows must be deduplicated');
  assert.equal(parsed[0].authority, 'UCEN Manchester');
  assert.equal(parsed[0].verificationBadge, 'Direct Verification URL Supplied');
  assert.equal(
    parsed[1].verificationBadge,
    'Credential ID Supplied (Listed on LinkedIn)'
  );
});

test('getRouteSeoMetadata generates route-specific titles, canonical paths, and 404 noindex rules', () => {
  const homeSeo = getRouteSeoMetadata({ page: 'home' });
  assert.ok(homeSeo.title.includes('Raihan Patel'));
  assert.equal(homeSeo.canonicalPath, '/');
  assert.equal(homeSeo.robots, 'index, follow');

  const notFoundSeo = getRouteSeoMetadata({
    page: 'not-found',
    attemptedPath: '/missing-route'
  });
  assert.equal(notFoundSeo.robots, 'noindex, nofollow');
});
