export type WorkCategory =
  | 'Independent Project'
  | 'Paid Internship'
  | 'Academic Lab'
  | 'Education'
  | 'International Programme'
  | 'Work Experience'
  | 'Employment (Draft)';

export interface EvidenceLink {
  label: string;
  url: string;
  external?: boolean;
  verifiedDate: string;
  verificationNote: string;
}

export interface CaseStudy {
  slug: string;
  title: string;
  role: string;
  organisation: string;
  period: string;
  category: WorkCategory;
  statusLabel: string;
  environmentType: 'Public repository & live workflow' | 'Live public demo & internship presentation' | 'Local development environment only' | 'Concept & local prototype' | 'Academic laboratory environment';
  openingQuestion?: string;
  summary: string;
  editorialSections: {
    problem: string[];
    personalContribution: string[];
    howChecked: string[];
    inspectableEvidence: string[];
    whatToImprove: string[];
  };
  aiTransparencyNote?: {
    aiAssistedWith: string;
    personallyDesignedAndTested: string;
  };
  checkingMarginNote: string;
  evidenceLinks: EvidenceLink[];
  relevantRoutes: ('it-support' | 'cybersecurity' | 'ai')[];
  archived?: boolean;
  legacySlugs?: string[];
}

export interface ExperienceTimelineItem {
  id: string;
  title: string;
  organisation: string;
  location: string;
  period: string;
  category: WorkCategory;
  summary: string;
  details: string[];
  checkingMarginNote?: string;
  evidenceLink?: EvidenceLink;
  caseStudySlug?: string;
  public: boolean; // False keeps draft entries off public pages until confirmed by owner
  ownerConfirmationNeeded?: string;
  archived?: boolean;
}

export interface QualificationRecord {
  id: string;
  title: string;
  institution: string;
  awardingBody?: string;
  period: string;
  kind: 'Higher Education (In Progress)' | 'Further Education Diploma' | 'Academic Lab & Training' | 'International Programme Certificate';
  outcomeOrStatus: string;
  details: string[];
  verificationStatus: 'Institution record' | 'Listed on CV' | 'Listed on LinkedIn' | 'Issuer verified';
  evidenceLink?: EvidenceLink;
  relevantRoutes: ('it-support' | 'cybersecurity' | 'ai')[];
  public: boolean;
}

export interface MilestoneRecord {
  id: string;
  title: string;
  organisation: string;
  date: string;
  exactStage: string; // Never imply a win or award from an invitation or assessment stage
  summary: string;
  evidenceLink?: EvidenceLink;
  public: boolean; // Only feature publicly when confirmed and valuable to an employer
}

export const caseStudies: CaseStudy[] = [
  {
    slug: 'postforge-ai',
    legacySlugs: ['postforge', 'linkedin-publisher'],
    title: 'PostForge AI',
    role: 'Founder & Independent AI-Assisted Software Developer',
    organisation: 'Independent Project',
    period: 'November 2026–Present',
    category: 'Independent Project',
    statusLabel: 'Public code repository & end-to-end verified publishing workflow',
    environmentType: 'Public repository & live workflow',
    openingQuestion: 'The scheduled time passed. Did the post actually publish?',
    summary:
      'An AI-assisted LinkedIn publishing system with scheduling, human approval controls, a mobile dashboard, GitHub Actions automation, API integration, duplicate protection, and end-to-end publication checks.',
    editorialSections: {
      problem: [
        'Automating social publishing is easy to describe as a single button, but in practice a scheduled post can fail silently at several points: the cron schedule in GitHub Actions can drift or skip, an API credential can expire, an approval gate can be bypassed, or an HTTP response can be mistaken for a live post.',
        'If a system marks a draft "published" simply because its scheduled time passed—or because an intermediate script exited without throwing an unhandled error—the user cannot trust the dashboard.'
      ],
      personalContribution: [
        'Defined the system requirements around human-in-the-loop publishing: drafts require explicit approval before entering the publication queue, with duplicate protection to prevent repeated posting.',
        'Integrated GitHub Actions scheduling, LinkedIn API requests, and a mobile-friendly dashboard for reviewing drafts and checking status.',
        'Investigated publishing, scheduling, and deployment failures using workflow error logs, configuration checks, and repeat testing to isolate causes and confirm fixes.',
        'Improved approval controls, recovery workflows for failed runs, and user setup documentation, with close attention to keeping API credentials in environment secrets rather than committed files.'
      ],
      howChecked: [
        'Treated three signals as separate pieces of evidence: (1) a queued item waiting in the application state, (2) a successful HTTP response returned by the publishing API during a GitHub Actions run, and (3) a visible post actually rendered on LinkedIn.',
        'Tested failure cases deliberately—checking what the logs record when configuration values or tokens are invalid, verifying that duplicate-protection logic stops a second run from re-sending the same post, and confirming end-to-end publication on a real target output.'
      ],
      inspectableEvidence: [
        'Public GitHub repository (SalamCircle/postforge-ai) containing the application code, GitHub Actions workflows, duplicate-protection logic, and setup documentation.',
        'Explanatory three-stage verification diagram on this page illustrating how queue state, API response logs, and visible publication are checked separately.'
      ],
      whatToImprove: [
        'Add automated schema validation tests for every external API response payload so unexpected upstream field changes fail fast with a clear diagnostic message.',
        'Provide a redacted, static sample log bundle inside the repository documentation so a reviewer can trace a failed run and its recovery without setting up live LinkedIn credentials.'
      ]
    },
    aiTransparencyNote: {
      aiAssistedWith: 'Code scaffolding, UI component iteration, and draft generation templates.',
      personallyDesignedAndTested:
        'System requirements, approval and duplicate-protection rules, log investigation when scheduled GitHub Actions or API calls failed, credential-handling setup guides, and end-to-end publication testing.'
    },
    checkingMarginNote:
      'A queued item, a 200 OK API log, and a visible published post are three different pieces of evidence. Public repository destination verified (HTTP 200) on 2 December 2026.',
    evidenceLinks: [
      {
        label: 'Inspect the public code',
        url: 'https://github.com/SalamCircle/postforge-ai',
        external: true,
        verifiedDate: '2 December 2026',
        verificationNote: 'GitHub repository SalamCircle/postforge-ai verified live.'
      }
    ],
    relevantRoutes: ['it-support', 'cybersecurity', 'ai']
  },
  {
    slug: 'ey-smart-futures',
    legacySlugs: ['ecoglow', 'mealmind', 'ey-internship'],
    title: 'EY Smart Futures — EcoGlow & MealMind Challenges',
    role: 'Paid Intern',
    organisation: 'EY Smart Futures (Manchester)',
    period: 'April–May 2025',
    category: 'Paid Internship',
    statusLabel: 'Completed paid internship with two live web prototypes',
    environmentType: 'Live public demo & internship presentation',
    openingQuestion: 'How do you turn a team brief and budget into a working prototype before the presentation deadline?',
    summary:
      'During a paid internship with EY Smart Futures, my teams worked on business ideas, budgets, and professional presentations. I built and deployed the EcoGlow website during a one-day team challenge and contributed to the MealMind prototype during a separate four-hour team challenge.',
    editorialSections: {
      problem: [
        'In short internship challenges—one lasting a single day (EcoGlow) and another lasting four hours with a newly formed team (MealMind)—teams often spend all their time on slide decks and run out of time to show a working digital product.',
        'Both challenges required combining a clear business concept and budget with a live prototype that EY professionals could inspect during the presentation.'
      ],
      personalContribution: [
        'EcoGlow (One-Day Challenge): Took responsibility for building and deploying the working EcoGlow web prototype within a single day while aligning the site with the team’s handmade sustainable product concept and budget.',
        'MealMind (Four-Hour Challenge): Collaborated with a new team under a strict four-hour deadline to translate meal-planning ideas into a functional web prototype (MealMind) and communicate the workflow clearly during the team pitch.'
      ],
      howChecked: [
        'Deployed both prototypes to live public URLs on Netlify prior to the presentations and tested them on mobile and desktop browsers so the team could demonstrate real navigation rather than static slides.',
        'Re-verified both deployed demo URLs on 2 December 2026 to confirm they still load cleanly.'
      ],
      inspectableEvidence: [
        'Live deployed EcoGlow prototype at ecoglow1.netlify.app ("EcoGlow - Handmade with Heart, Powered by Nature").',
        'Live deployed MealMind prototype at mealmind1.netlify.app ("MealMind AI - Eat Smart. Cook Easy. Live Well.").',
        'Written summary on this page so a recruiter can evaluate the brief, time constraint, and my contribution even without opening the external demos.'
      ],
      whatToImprove: [
        'Because both sites were built inside single-day and four-hour internship constraints, their interactive views are front-end concept prototypes. With a full week, I would replace static sample states with keyboard-accessible form validation and a documented unit-test suite.'
      ]
    },
    checkingMarginNote:
      'Both Netlify demo deployments were checked and confirmed live (HTTP 200) on 2 December 2026. The written case study stands alone if you prefer not to open external sites.',
    evidenceLinks: [
      {
        label: 'Inspect EcoGlow live demo (1-day challenge)',
        url: 'https://ecoglow1.netlify.app/',
        external: true,
        verifiedDate: '2 December 2026',
        verificationNote: 'Verified HTTP 200 at ecoglow1.netlify.app'
      },
      {
        label: 'Inspect MealMind live demo (4-hour challenge)',
        url: 'https://mealmind1.netlify.app/',
        external: true,
        verifiedDate: '2 December 2026',
        verificationNote: 'Verified HTTP 200 at mealmind1.netlify.app'
      }
    ],
    relevantRoutes: ['it-support', 'ai']
  },
  {
    slug: 'connectmuslim',
    legacySlugs: ['connect-muslim'],
    title: 'ConnectMuslim — Local PostgreSQL, Prisma & Docker Troubleshooting',
    role: 'Independent Developer',
    organisation: 'Independent Development Project',
    period: '2025–2026',
    category: 'Independent Project',
    statusLabel: 'Local development environment (not publicly deployed)',
    environmentType: 'Local development environment only',
    openingQuestion: 'Why did the application refuse to connect when the Docker container reported it was running?',
    summary:
      'An independent development project built in a local environment using PostgreSQL, Prisma ORM, and Docker—used as practical training in diagnosing database authentication, container networking, and environment variable mismatches.',
    editorialSections: {
      problem: [
        'When setting up a relational database with PostgreSQL inside Docker and connecting through Prisma ORM locally, a running container does not guarantee that the application can authenticate or migrate schemas.',
        'Connection errors can stem from mismatched credentials between `.env` and `docker-compose`, port binding conflicts with a host PostgreSQL service, or attempting migrations before the database engine is ready to accept connections.'
      ],
      personalContribution: [
        'Configured the local development environment using Docker, PostgreSQL, and Prisma.',
        'Investigated database authentication failures and connection string configuration issues step by step rather than wiping the environment blindly.',
        'Documented the distinction between container startup status, port exposure, and database user authentication.'
      ],
      howChecked: [
        'Checked container logs, verified exact connection URLs, ports, and credentials across configuration files, and tested Prisma schema connection and query execution locally after each change.'
      ],
      inspectableEvidence: [
        'This project ran in a local development environment only; there is no public deployment or public repository link. In keeping with The Checking Margin rule, no external endpoint mark is shown where no public source URL exists.'
      ],
      whatToImprove: [
        'Package a minimal, reproducible `docker-compose.yml` and healthcheck script in a public teaching repository demonstrating common PostgreSQL/Prisma connection faults and how to diagnose each one.'
      ]
    },
    checkingMarginNote:
      'Local development environment only (PostgreSQL, Prisma, Docker). Clearly distinguished from public deployments; no external link endpoint is shown.',
    evidenceLinks: [],
    relevantRoutes: ['it-support', 'cybersecurity']
  },
  {
    slug: 'ucen-cyber-labs',
    legacySlugs: ['cisco-labs', 'cybersecurity-labs'],
    title: 'UCEN Manchester & Cisco Networking Academy Labs',
    role: 'FdSc Cyber Security Undergraduate',
    organisation: 'UCEN Manchester (Awarded by Manchester Metropolitan University)',
    period: 'September 2026–Present (Expected completion 2028)',
    category: 'Academic Lab',
    statusLabel: 'Academic labs in progress (Year 1 started September 2026)',
    environmentType: 'Academic laboratory environment',
    openingQuestion: 'How do you verify that a network path is reachable and remote administration is encrypted?',
    summary:
      'Academic networking and defensive threat detection labs completed as part of my FdSc Cyber Security degree at UCEN Manchester, using Cisco Packet Tracer for IP connectivity checks, routing verification, and SSH configuration.',
    editorialSections: {
      problem: [
        'In network administration and defensive cybersecurity, assuming a topology works because cables are connected in a diagram leads to missed misconfigurations. Administrators also need encrypted remote management (SSH) rather than plaintext administration.'
      ],
      personalContribution: [
        'Configured simulated routers, switches, VLANs, and end-hosts in Cisco Packet Tracer during academic labs.',
        'Configured SSH on network devices—setting domain names, generating cryptographic keys, configuring local authentication credentials, and restricting VTY lines to SSH rather than unencrypted Telnet.',
        'Ran structured IP connectivity and troubleshooting checks across interfaces and gateways.'
      ],
      howChecked: [
        'Verified interface status (`up/up`), checked IP addressing and subnet masks against the lab specification, tested reachability using `ping` and path tracing, and verified that remote login succeeded over SSH while rejecting invalid credentials.'
      ],
      inspectableEvidence: [
        'Recorded as academic coursework and Cisco Networking Academy lab practice within the FdSc Cyber Security (Defensive Threat Detection) programme at UCEN Manchester.',
        'Listed on the Cybersecurity CV (/cv/cybersecurity-v2026-12) and IT Support CV (/cv/it-support-v2026-12).'
      ],
      whatToImprove: [
        'As the degree progresses through 2027–2028, add exported, public-safe Packet Tracer verification checklists and defensive log-analysis lab notes.'
      ]
    },
    checkingMarginNote:
      'Academic lab work within FdSc Cyber Security (Defensive Threat Detection) at UCEN Manchester. Started September 2026; expected completion 2028.',
    evidenceLinks: [
      {
        label: 'View Cybersecurity CV summary',
        url: '/cv/cybersecurity-v2026-12',
        external: false,
        verifiedDate: '2 December 2026',
        verificationNote: 'Internal link to role-specific CV summary.'
      }
    ],
    relevantRoutes: ['cybersecurity', 'it-support']
  },
  {
    slug: 'zoventrix',
    legacySlugs: ['zoventrix-wholesale'],
    title: 'Zoventrix — Wholesale Catalogue & Administration Concept',
    role: 'Independent Designer & Developer',
    organisation: 'Independent Concept Project',
    period: '2026',
    category: 'Independent Project',
    statusLabel: 'Independent wholesale website concept & prototype',
    environmentType: 'Concept & local prototype',
    openingQuestion: 'How do you keep wholesale carton pricing, draft quotations, and catalogue administration structured and predictable?',
    summary:
      'An independent wholesale website concept involving structured product catalogues, carton pricing, draft quotations, reseller-margin calculations, and administration workflows.',
    editorialSections: {
      problem: [
        'Wholesale ordering differs from single-item retail: buyers need clear carton quantities, structured product catalogues, draft quotation summaries, and administration views that keep pricing rules consistent.'
      ],
      personalContribution: [
        'Designed and developed the wholesale product catalogue structure, draft quotation flow, carton-pricing presentation, and administration interface concept.',
        'Applied strict no-regression discipline when iterating on layout and navigation so existing catalogue data and pricing calculations remained intact.'
      ],
      howChecked: [
        'Checked desktop and mobile navigation alignment, verified carton pricing and reseller-margin arithmetic against test quotation inputs, and confirmed build and type-check integrity after each change.'
      ],
      inspectableEvidence: [
        'Documented here accurately as an independent wholesale website concept and development project. No commercial trading volume or external client deployment is claimed.'
      ],
      whatToImprove: [
        'Publish a self-contained static catalogue and quotation calculator demo with unit-tested pricing rules so visitors can inspect the quotation maths directly.'
      ]
    },
    checkingMarginNote:
      'Project status: Independent wholesale website concept involving product catalogues and administration features. No commercial claims or external public URL.',
    evidenceLinks: [],
    relevantRoutes: ['ai', 'it-support']
  }
];

export const experienceTimeline: ExperienceTimelineItem[] = [
  {
    id: 'exp-postforge-ai',
    title: 'Founder & Independent AI-Assisted Developer',
    organisation: 'PostForge AI',
    location: 'Manchester, UK',
    period: 'November 2026–Present',
    category: 'Independent Project',
    summary:
      'Built and tested an AI-assisted LinkedIn publishing system with scheduling, approvals, mobile dashboard, GitHub Actions automation, API integration, and end-to-end publication checks.',
    details: [
      'Defined requirements for approval controls, duplicate protection, and recovery workflows.',
      'Investigated scheduling, API, and deployment failures using error logs and repeat testing.',
      'Documented user setup with attention to secure API credential handling.'
    ],
    checkingMarginNote: 'Public repository verified on GitHub.',
    evidenceLink: {
      label: 'Inspect the public code',
      url: 'https://github.com/SalamCircle/postforge-ai',
      external: true,
      verifiedDate: '2 December 2026',
      verificationNote: 'GitHub repository checked HTTP 200'
    },
    caseStudySlug: 'postforge-ai',
    public: true
  },
  {
    id: 'exp-ucen-manchester',
    title: 'FdSc Cyber Security (Defensive Threat Detection)',
    organisation: 'UCEN Manchester (Awarded by Manchester Metropolitan University)',
    location: 'Manchester, UK',
    period: 'September 2026–Expected 2028',
    category: 'Education',
    summary:
      'Undergraduate foundation degree focused on defensive threat detection, network security, and practical system verification.',
    details: [
      'Cisco Networking Academy academic labs: Packet Tracer network topologies, IP connectivity testing, and SSH configuration.',
      'Practising structured fault isolation and verification across network layers.'
    ],
    checkingMarginNote: 'Started September 2026 · Expected completion 2028.',
    caseStudySlug: 'ucen-cyber-labs',
    public: true
  },
  {
    id: 'exp-think-pacific-bali',
    title: 'Turing Scheme Global Citizenship & Sustainability Programme',
    organisation: 'Think Pacific',
    location: 'Bali, Indonesia',
    period: 'April–May 2026',
    category: 'International Programme',
    summary:
      'Selected as one of 50 students across The Manchester College campuses for the UK Turing Scheme international programme in Bali.',
    details: [
      'Developed adaptability, teamwork, and cross-cultural communication while working in a new international environment.',
      'Collaborated with peers and local programme coordinators on community and sustainability activities.'
    ],
    checkingMarginNote: '1 of 50 students selected across The Manchester College campuses. Certificate slot ready once a public-safe copy is supplied.',
    public: true
  },
  {
    id: 'exp-accenture-2026',
    title: 'Work Experience',
    organisation: 'Accenture',
    location: 'UK',
    period: '2026',
    category: 'Work Experience',
    summary: 'Gained exposure to a professional technology and business environment.',
    details: [
      'Observed professional technology delivery and workplace collaboration practices (entry kept brief until further approved detail is supplied).'
    ],
    checkingMarginNote: 'Completed in 2026.',
    public: true
  },
  {
    id: 'exp-post-office-stockport-draft',
    title: 'Post Office Role (Awaiting Owner Confirmation)',
    organisation: 'Post Office (Stockport)',
    location: 'Stockport, Greater Manchester, UK',
    period: 'Reported from September 2025',
    category: 'Employment (Draft)',
    summary:
      'Reserved experience entry awaiting owner confirmation of official job title, employer wording, and approved public duties.',
    details: [
      'Held off public pages until confirmed in the owner launch checklist (/LAUNCH.md).'
    ],
    public: false,
    ownerConfirmationNeeded:
      'Confirm official job title, employer wording, and 1–2 public bullet points of duties before setting public: true.'
  },
  {
    id: 'exp-ey-smart-futures',
    title: 'Paid Intern',
    organisation: 'EY Smart Futures',
    location: 'Manchester, UK',
    period: 'April–May 2025',
    category: 'Paid Internship',
    summary:
      'Worked in teams on business concepts, budgets, and presentations. Built and deployed EcoGlow in a one-day challenge and contributed to MealMind in a four-hour challenge.',
    details: [
      'Deployed working web prototypes under strict one-day and four-hour time limits.',
      'Presented business concepts and digital prototypes to EY professionals.'
    ],
    checkingMarginNote: 'Live demo links verified HTTP 200 on 2 December 2026.',
    evidenceLink: {
      label: 'Read EY Smart Futures case study',
      url: '/work/ey-smart-futures',
      external: false,
      verifiedDate: '2 December 2026',
      verificationNote: 'Includes verified links to EcoGlow and MealMind demos'
    },
    caseStudySlug: 'ey-smart-futures',
    public: true
  },
  {
    id: 'exp-manchester-college',
    title: 'BTEC Level 3 National Extended Diploma in Computing (Digital Development)',
    organisation: 'The Manchester College',
    location: 'Manchester, UK',
    period: 'September 2024–2026',
    category: 'Education',
    summary:
      'Achieved Triple Distinction (DDD). Began computing studies in September 2024 after moving to the UK from India in 2023 and adapting to UK schooling.',
    details: [
      'Final grade: Triple Distinction (DDD) in Computing (Digital Development).',
      'Selected as one of 50 students across college campuses for the 2026 Turing Scheme programme in Bali.'
    ],
    checkingMarginNote: 'Completed with Triple Distinction (DDD).',
    public: true
  }
];

export const qualificationsAndCertifications: QualificationRecord[] = [
  {
    id: 'qual-fdsc-cyber-security',
    title: 'FdSc Cyber Security (Defensive Threat Detection)',
    institution: 'UCEN Manchester',
    awardingBody: 'Manchester Metropolitan University',
    period: 'September 2026–Expected 2028',
    kind: 'Higher Education (In Progress)',
    outcomeOrStatus: 'In progress (Started September 2026; expected completion 2028)',
    details: [
      'Focus on defensive threat detection, network infrastructure security, and systematic verification.',
      'Includes Cisco Networking Academy laboratory modules.'
    ],
    verificationStatus: 'Listed on CV',
    relevantRoutes: ['cybersecurity', 'it-support', 'ai'],
    public: true
  },
  {
    id: 'qual-cisco-netacad-labs',
    title: 'Cisco Networking Academy — Networking & Device Security Practice',
    institution: 'UCEN Manchester / Cisco Networking Academy',
    period: 'September 2026–Present',
    kind: 'Academic Lab & Training',
    outcomeOrStatus: 'Active academic lab practice',
    details: [
      'Configured routers, switches, and SSH remote access in Cisco Packet Tracer.',
      'Performed IP connectivity testing and interface troubleshooting.'
    ],
    verificationStatus: 'Listed on CV',
    evidenceLink: {
      label: 'Inspect UCEN networking lab notes',
      url: '/work/ucen-cyber-labs',
      external: false,
      verifiedDate: '2 December 2026',
      verificationNote: 'Academic lab summary'
    },
    relevantRoutes: ['cybersecurity', 'it-support'],
    public: true
  },
  {
    id: 'qual-btec-computing-ddd',
    title: 'BTEC Level 3 National Extended Diploma in Computing (Digital Development)',
    institution: 'The Manchester College',
    period: 'September 2024–2026',
    kind: 'Further Education Diploma',
    outcomeOrStatus: 'Triple Distinction (DDD)',
    details: [
      'Completed full-time digital development diploma with the highest grade profile (DDD).'
    ],
    verificationStatus: 'Listed on CV',
    relevantRoutes: ['it-support', 'cybersecurity', 'ai'],
    public: true
  },
  {
    id: 'qual-think-pacific-turing',
    title: 'Turing Scheme Global Citizenship & Sustainability Programme',
    institution: 'Think Pacific & The Manchester College (Bali, Indonesia)',
    period: 'April–May 2026',
    kind: 'International Programme Certificate',
    outcomeOrStatus: 'Completed programme (1 of 50 students selected across campuses)',
    details: [
      'Cross-cultural teamwork, communication, and sustainability project participation in Bali.'
    ],
    verificationStatus: 'Listed on CV',
    relevantRoutes: ['it-support', 'cybersecurity', 'ai'],
    public: true
  }
];

/**
 * Editable repository for hackathons, fellowship assessments, and additional certificates.
 * Rule: Only set `public: true` when confirmed evidence exists and adds value to an employer.
 * Never imply a win, fellowship award, or completed programme from an invitation or assessment stage.
 */
export const applicationMilestones: MilestoneRecord[] = [
  {
    id: 'milestone-book-reader-test-2026',
    title: 'The Foundations of Modern AI — Revised Reader-Test Edition Completed',
    organisation: 'Independent Publication (Manchester)',
    date: '2 December 2026',
    exactStage: '157-page reader-test edition and 6 Python verification labs completed; volunteer beginner observation pending',
    summary:
      'Completed the December 2026 revised reader-test edition covering 27 research works, six dependency-free Python 3.12.8 labs with verified build outputs, and a 12-week study plan.',
    evidenceLink: {
      label: 'Read the book & inspect the PDF',
      url: '/book',
      external: false,
      verifiedDate: '2 December 2026',
      verificationNote: '157 numbered text pages / 170 PDF pages supplied and verified.'
    },
    public: true
  }
];

export function getPublicExperienceTimeline(): ExperienceTimelineItem[] {
  return experienceTimeline.filter((item) => item.public && !item.archived);
}

export function getCaseStudyBySlug(slug: string): CaseStudy | undefined {
  return caseStudies.find(
    (cs) => cs.slug === slug || (cs.legacySlugs && cs.legacySlugs.includes(slug))
  );
}
