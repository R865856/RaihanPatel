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

export type EvidenceClassification =
  | 'Direct Evidence (Public Repository / Live URL)'
  | 'Documented Academic Record'
  | 'Verified CV Record'
  | 'Awaiting Public-Safe Certificate';

export interface ExperienceTimelineItem {
  id: string;
  title: string;
  organisation: string;
  location: string;
  period: string;
  category: WorkCategory;
  evidenceClassification?: EvidenceClassification;
  verificationBadge?: string;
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
    evidenceClassification: 'Direct Evidence (Public Repository / Live URL)',
    verificationBadge: 'Public GitHub Repository Verified (HTTP 200)',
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
    evidenceClassification: 'Documented Academic Record',
    verificationBadge: 'Undergraduate Programme (Year 1 In Progress)',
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
    evidenceClassification: 'Awaiting Public-Safe Certificate',
    verificationBadge: '1 of 50 Students Selected Across Campuses',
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
    evidenceClassification: 'Verified CV Record',
    verificationBadge: 'Listed on Verified CV Record',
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
    evidenceClassification: 'Awaiting Public-Safe Certificate',
    verificationBadge: 'Draft (Hidden Until Owner Confirmation)',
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
    evidenceClassification: 'Direct Evidence (Public Repository / Live URL)',
    verificationBadge: '2 Live Deployed Prototypes Verified (HTTP 200)',
    summary:
      'Worked in teams on business concepts, budgets, and presentations. Built and deployed EcoGlow in a one-day challenge and contributed to MealMind in a four-hour challenge.',
    details: [
      'Deployed working web prototypes under strict one-day and four-hour time limits.',
      'Presented business concepts and digital prototypes to EY professionals.'
    ],
    checkingMarginNote: 'Live demo links verified HTTP 200 on 2 December 2026.',
    evidenceLink: {
      label: 'Read EY Smart Futures case study',
      url: '/projects/ey-smart-futures',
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
    evidenceClassification: 'Documented Academic Record',
    verificationBadge: 'Completed with Triple Distinction (DDD)',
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
      url: '/cybersecurity-lab',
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
      'Completed full-time digital development diploma with Triple Distinction (DDD).'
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
      url: '/ai-library',
      external: false,
      verifiedDate: '2 December 2026',
      verificationNote: '157 numbered text pages / 170 PDF pages supplied and verified.'
    },
    public: true
  },
  {
    id: 'milestone-postforge-v1-verification',
    title: 'PostForge AI — End-to-End Publication Verification Architecture',
    organisation: 'Independent Engineering Project',
    date: 'November–December 2026',
    exactStage: 'Public repository live on GitHub (SalamCircle/postforge-ai) with three-stage verification workflow',
    summary:
      'Designed and documented a human-in-the-loop LinkedIn publishing pipeline separating queue state, API response logs, and live rendered output.',
    evidenceLink: {
      label: 'Inspect PostForge AI repository',
      url: 'https://github.com/SalamCircle/postforge-ai',
      external: true,
      verifiedDate: '2 December 2026',
      verificationNote: 'Public GitHub repository verified HTTP 200.'
    },
    public: true
  }
];

export interface CyberLabExercise {
  id: string;
  code: string;
  title: string;
  domain: 'Network Security & SSH' | 'IP Connectivity & Routing' | 'Defensive Threat Detection' | 'Database & Container Troubleshooting' | 'API & Secrets Hygiene';
  environment: string;
  status: 'Completed Academic Lab' | 'Active Study Module' | 'Verified Local Lab';
  objective: string;
  topologyOrSetup: string;
  commandsAndChecks: {
    step: string;
    commandOrAction: string;
    expectedSignal: string;
  }[];
  defensiveTakeaway: string;
  relatedRoute: string;
}

export const cyberLabExercises: CyberLabExercise[] = [
  {
    id: 'lab-ssh-hardening',
    code: 'LAB-NET-01',
    title: 'Encrypted Remote Management: SSH Configuration & VTY Line Restriction',
    domain: 'Network Security & SSH',
    environment: 'Cisco Packet Tracer · UCEN Manchester Academic Lab',
    status: 'Completed Academic Lab',
    objective:
      'Replace plaintext Telnet management on simulated Cisco routers and switches with authenticated SSHv2 remote access and verify that unencrypted transport attempts are rejected.',
    topologyOrSetup:
      'Management workstation connected via switch VLAN interface to router gateway with domain name, RSA cryptographic keypair, and local privilege credentials configured.',
    commandsAndChecks: [
      {
        step: '1. Configure domain & generate cryptographic keys',
        commandOrAction: 'ip domain-name lab.local → crypto key generate rsa',
        expectedSignal: 'SSH enabled after RSA modulus generation.'
      },
      {
        step: '2. Restrict VTY lines to SSH only',
        commandOrAction: 'line vty 0 4 → transport input ssh → login local',
        expectedSignal: 'Plaintext Telnet connections refused on VTY lines.'
      },
      {
        step: '3. Verify encrypted remote session',
        commandOrAction: 'ssh -l admin <gateway-ip> & show ssh',
        expectedSignal: 'Active authenticated SSH session confirmed; invalid credentials rejected.'
      }
    ],
    defensiveTakeaway:
      'A device that responds to ping is not securely managed until plaintext transport is disabled and authenticated SSH login is tested from an endpoint.',
    relatedRoute: '/projects/ucen-cyber-labs'
  },
  {
    id: 'lab-ip-fault-isolation',
    code: 'LAB-NET-02',
    title: 'Layer-by-Layer IP Connectivity & Subnet Fault Isolation',
    domain: 'IP Connectivity & Routing',
    environment: 'Cisco Packet Tracer · Cisco Networking Academy Practice',
    status: 'Completed Academic Lab',
    objective:
      'Diagnose unreachable hosts across multi-subnet topologies by checking physical/link status, IP/subnet mask alignment, default gateway assignment, and hop-by-hop routing.',
    topologyOrSetup:
      'Multi-segment LAN topology with end-hosts, access switches, and router interfaces configured across distinct IPv4 subnets.',
    commandsAndChecks: [
      {
        step: '1. Inspect interface physical and protocol state',
        commandOrAction: 'show ip interface brief',
        expectedSignal: 'Confirm target interfaces show Status: up and Protocol: up (not administratively down).'
      },
      {
        step: '2. Verify subnet mask and default gateway alignment',
        commandOrAction: 'ipconfig /all (host) & show running-config interface (router)',
        expectedSignal: 'Host default gateway matches router interface IP on the same subnet.'
      },
      {
        step: '3. Trace end-to-end reachability',
        commandOrAction: 'ping <gateway-ip> → ping <remote-host-ip> → tracert <remote-host-ip>',
        expectedSignal: 'Isolate exact hop where packet forwarding stops before changing configuration.'
      }
    ],
    defensiveTakeaway:
      'Checking interface state and gateway reachability first prevents guesswork and stops engineers from editing working routes.',
    relatedRoute: '/projects/ucen-cyber-labs'
  },
  {
    id: 'lab-defensive-log-triage',
    code: 'LAB-DEF-03',
    title: 'Defensive Threat Detection & Failure Log Triage',
    domain: 'Defensive Threat Detection',
    environment: 'FdSc Cyber Security Study & PostForge AI Workflow Logs',
    status: 'Active Study Module',
    objective:
      'Distinguish benign automation delays from credential expiry, duplicate execution, or unauthorized state transitions by inspecting structured workflow and application logs.',
    topologyOrSetup:
      'Scheduled GitHub Actions execution logs, API response status codes, and local state records.',
    commandsAndChecks: [
      {
        step: '1. Separate scheduler trigger from payload execution',
        commandOrAction: 'Inspect cron run timestamp vs job step exit codes',
        expectedSignal: 'Identify whether a job skipped scheduling or failed during downstream API authentication.'
      },
      {
        step: '2. Verify credential & environment hygiene',
        commandOrAction: 'Audit .env.example vs repository secrets',
        expectedSignal: 'Zero live tokens committed to source control; expired tokens surface explicit 401/403 diagnostic messages.'
      },
      {
        step: '3. Confirm idempotency & duplicate protection',
        commandOrAction: 'Re-run workflow against already-published item ID',
        expectedSignal: 'Duplicate guard halts second publication attempt cleanly.'
      }
    ],
    defensiveTakeaway:
      'Logs are only useful for security and reliability when success states require downstream proof rather than silent script completion.',
    relatedRoute: '/projects/postforge-ai'
  },
  {
    id: 'lab-docker-postgres-auth',
    code: 'LAB-SYS-04',
    title: 'Containerised PostgreSQL & Prisma ORM Authentication Diagnostics',
    domain: 'Database & Container Troubleshooting',
    environment: 'Local Docker & PostgreSQL Development Lab (ConnectMuslim)',
    status: 'Verified Local Lab',
    objective:
      'Isolate why a local application fails to authenticate or migrate against a running PostgreSQL Docker container.',
    topologyOrSetup:
      'Local Docker container running PostgreSQL connected to a Node/TypeScript application via Prisma ORM.',
    commandsAndChecks: [
      {
        step: '1. Distinguish container process status from DB readiness',
        commandOrAction: 'docker ps & docker logs <postgres-container>',
        expectedSignal: 'Verify database engine reports "database system is ready to accept connections".'
      },
      {
        step: '2. Check port binding & host collisions',
        commandOrAction: 'Verify host:container port mapping (5432:5432)',
        expectedSignal: 'Ensure connection targets the container engine rather than a conflicting local service.'
      },
      {
        step: '3. Validate DATABASE_URL credentials and schema sync',
        commandOrAction: 'npx prisma migrate status & local query check',
        expectedSignal: 'Confirmed authenticated schema connection and clean query execution.'
      }
    ],
    defensiveTakeaway:
      'A running container is not a verified database connection; checking logs, ports, and credentials separately resolves faults systematically.',
    relatedRoute: '/projects/connectmuslim'
  }
];

export interface InsightArticle {
  slug: string;
  title: string;
  kicker: string;
  publishedDate: string;
  readingTime: string;
  category: 'AI Verification' | 'Cybersecurity & Systems' | 'Software Engineering' | 'Learning & Authorship';
  summary: string;
  keyTakeaway: string;
  relatedEvidenceLabel: string;
  relatedEvidenceUrl: string;
  sections: {
    heading: string;
    paragraphs: string[];
  }[];
}

export const insightsArticles: InsightArticle[] = [
  {
    slug: 'three-signals-in-automated-publishing',
    title: 'Why a 200 OK Log Is Not a Published Post: Three Signals in Automated Workflows',
    kicker: 'Engineering Note · PostForge AI',
    publishedDate: '2 December 2026',
    readingTime: '4 min read',
    category: 'Software Engineering',
    summary:
      'When building PostForge AI, I learned to treat a queued item, an HTTP response log, and a visible rendered post as three distinct pieces of evidence.',
    keyTakeaway:
      'Never mark an automated action complete just because the scheduled timestamp passed or a script exited without throwing.',
    relatedEvidenceLabel: 'Inspect PostForge AI case study',
    relatedEvidenceUrl: '/projects/postforge-ai',
    sections: [
      {
        heading: 'The silent failure trap in scheduled automation',
        paragraphs: [
          'It is tempting to design a scheduling dashboard where any item whose timestamp is in the past automatically flips its badge from "Scheduled" to "Published". On a demo screen, that looks tidy. In real operation, it hides every failure that matters.',
          'When a workflow runs on GitHub Actions and talks to an external publishing API, at least four things can go wrong between approval and publication: the cron runner can be delayed, an environment secret or token can expire, a duplicate run can trigger while a previous job is still in flight, or the API payload can be rejected.'
        ]
      },
      {
        heading: 'Separating queue state, API logs, and rendered output',
        paragraphs: [
          'To make PostForge AI trustworthy, I separated verification into three explicit checkpoints. First: the queue state—has a human explicitly approved the draft and locked it against duplicate sending? Second: the workflow and API response log—did the GitHub Actions run record a verified success response from the target endpoint? Third: visible publication—does the post actually appear on LinkedIn as formatted?',
          'Keeping those three signals distinct turned debugging from guesswork into a straight line. When a test run failed, the logs pointed directly to whether the fault lived in scheduling, authentication, or payload formatting.'
        ]
      }
    ]
  },
  {
    slug: 'checking-notices-line-by-line',
    title: 'How to Check an AI Summary Against a Seven-Line Notice',
    kicker: 'AI Literacy · The Foundations of Modern AI',
    publishedDate: '2 December 2026',
    readingTime: '5 min read',
    category: 'AI Verification',
    summary:
      'A practical method from Chapters 1 and 5 of The Foundations of Modern AI for catching omitted exceptions—like a locked porch rule or conflicting venue dates.',
    keyTakeaway:
      'Ask AI to cite exact source lines (L1–L7), then compare every number, date, and "if/unless" exception against the original text yourself.',
    relatedEvidenceLabel: 'Read Chapter 1 in the AI Library',
    relatedEvidenceUrl: '/ai-library',
    sections: [
      {
        heading: 'Fluency is not accuracy',
        paragraphs: [
          'Modern language models predict plausible continuations token by token. Because the sentences read smoothly, it is easy to overlook a dropped condition. In Chapter 5 of my book (pages 47–48), we examine a delivery note that states: "Leave parcels in the porch. If it is locked, take the parcel back and leave a card."',
          'A careless summary shortens that to "Leave parcels in the porch." The summary sounds helpful, yet it removes the exact exception that prevents a parcel from being left outside a locked door.'
        ]
      },
      {
        heading: 'Numbered source lines make checking fast',
        paragraphs: [
          'Whether you are a first-time AI user reading a community-centre timetable or an analyst reviewing a technical notice, the fastest habit is to label your source lines L1, L2, L3 and require the reply to point to those line numbers.',
          'Once a reply lists its source lines, your eye can verify cost, time, step-free access, and exceptions in seconds—and keep the final decision with a responsible person.'
        ]
      }
    ]
  },
  {
    slug: 'packet-tracer-to-docker-fault-isolation',
    title: 'From Cisco Packet Tracer to Docker Containers: One Habit for Fault Isolation',
    kicker: 'Cybersecurity & Systems · Lab Reflections',
    publishedDate: '2 December 2026',
    readingTime: '4 min read',
    category: 'Cybersecurity & Systems',
    summary:
      'Why troubleshooting SSH on a simulated router and diagnosing a local PostgreSQL/Prisma connection error rely on the exact same layered discipline.',
    keyTakeaway:
      'Verify the lower layer before editing the upper layer: check interface or container readiness first, transport and ports second, and credentials third.',
    relatedEvidenceLabel: 'Explore the Cybersecurity Lab',
    relatedEvidenceUrl: '/cybersecurity-lab',
    sections: [
      {
        heading: 'Don’t change three settings at once',
        paragraphs: [
          'When a network ping fails in Cisco Packet Tracer or a Prisma migration refuses to connect to a local PostgreSQL container in Docker, the worst reaction is to edit three configuration files at the same time. Even if the system starts working, you will not know which change fixed the fault.',
          'In our UCEN Manchester networking labs, we check `show ip interface brief` before touching routing or SSH VTY lines. In local database development on ConnectMuslim, I learned to check container readiness logs and port mappings (`5432:5432`) before suspecting the ORM schema.'
        ]
      },
      {
        heading: 'Evidence at every boundary',
        paragraphs: [
          'Every technical system has boundaries where state hands off: host to switch, VTY line to SSH key, Docker host port to database user authentication. Checking the signal at each boundary keeps troubleshooting calm, repeatable, and easy to explain to a team.'
        ]
      }
    ]
  },
  {
    slug: 'six-python-labs-without-external-libraries',
    title: 'Why I Built Six AI Verification Labs in Standard-Library Python 3.12.8',
    kicker: 'Technical Authorship · Python Verification',
    publishedDate: '2 December 2026',
    readingTime: '5 min read',
    category: 'Learning & Authorship',
    summary:
      'By avoiding heavyweight frameworks in the book’s six Python labs, any reader can inspect gradient descent, residual connections, and causal attention masks in forty lines of clear code.',
    keyTakeaway:
      'When you write a 50-layer product or a finite-difference check in pure Python, the mathematical mechanism has nowhere to hide.',
    relatedEvidenceLabel: 'Run & inspect the 6 Python labs',
    relatedEvidenceUrl: '/ai-library',
    sections: [
      {
        heading: 'Removing the black box for learners',
        paragraphs: [
          'Large machine-learning libraries are essential for production training, but they can obscure the core ideas for a reader trying to understand what a gradient update, a residual skip connection, or a causal attention mask actually does to numbers.',
          'When writing The Foundations of Modern AI, I tested all six optional labs on Python 3.12.8 using only standard modules (`math` and `zlib`) and recorded the exact build outputs on pages 113–124.'
        ]
      },
      {
        heading: 'Inspectable numbers you can check by hand',
        paragraphs: [
          'In Lab 3 (page 118), two lines of Python contrast `0.95 ** 50 = 0.076945` against `1.05 ** 50 = 11.467400`, showing why deep networks shrink or explode without care—and how an identity shortcut `x + f(x)` preserves the signal. A reader can run the script in seconds and verify that their terminal output matches the book line for line.'
        ]
      }
    ]
  }
];

export const brandVisualAssets = {
  // Genuine Extracted PDF Book Covers & Interior Spread (Zero HTML overlay defects)
  genuineBookFrontCover: '/assets/books/genuine-book-cover-page1.jpg',
  genuineBookRoutesSpread: '/assets/books/genuine-book-page10-routes.jpg',
  genuineBookBackCover: '/assets/books/genuine-book-back-cover-page170.jpg',
  // Flagship 3D Book Cover & Launch Stage Assets
  bookCoverArt: '/assets/books/genuine-book-cover-page1.jpg',
  bookCoverMonumentArt: '/assets/images/book_cover_foundations_modern_ai_1796677433337.jpg',
  bookLaunchReference: '/assets/aistudio/The_Foundations_of_Modern_AI_513520df.png',
  heroCinematicStage: '/assets/images/hero_cinematic_pedestal_stage_1796677435503.jpg',
  postforgeFlagshipStage: '/assets/images/postforge_flagship_product_stage_1796677436429.jpg',
  cyberDefensiveArchitecture: '/assets/images/cybersecurity_defensive_architecture_1796677437337.jpg',
  // Bespoke Phase 2 Destination Page & Editorial Essay Visuals
  aboutBrandMonolith: '/assets/images/about_manchester_brand_monolith_1796679437244.jpg',
  experienceGlobalJourney: '/assets/images/experience_global_engineering_journey_1796679439577.jpg',
  writingVerificationLines: '/assets/images/writing_essay_verification_lines_1796679440304.jpg',
  writingNetworkContainers: '/assets/images/writing_essay_network_containers_1796679441285.jpg',
  // 1. Distinctive hero artwork for personal brand
  heroSculpture: '/assets/images/hero_personal_brand_sculpture_1796676183299.jpg',
  // 2. Original visual identity and supporting graphic system
  identityGraphicSystem: '/assets/images/visual_identity_graphic_system_1796676186762.jpg',
  // 3. High-quality visual composition for selected projects (PostForge AI)
  postforgeComposition: '/assets/images/postforge_flagship_product_stage_1796677436429.jpg',
  // 4. Custom technology-inspired editorial illustration
  editorialTechIllustration: '/assets/images/editorial_tech_illustration_systems_1796676187614.jpg',
  // 5. Original visual element for cybersecurity and AI sections
  cyberAiSculpture: '/assets/images/cybersecurity_defensive_architecture_1796677437337.jpg',
  // 6. Background artwork and architectural relief texture
  architecturalTexture: '/assets/images/background_architectural_texture_art_1796676190555.jpg',
  // Preserved keys & project-specific high-res visual compositions
  heroArchitecture: '/assets/images/hero_personal_brand_sculpture_1796676183299.jpg',
  postforgeSystem: '/assets/images/postforge_flagship_product_stage_1796677436429.jpg',
  bookMonograph: '/assets/images/foundations_modern_ai_monograph_1796665356502.jpg',
  cyberNetwork: '/assets/images/cybersecurity_defensive_architecture_1796677437337.jpg',
  cloudFullstack: '/assets/images/rapid_fullstack_cloud_architecture_1796665356944.jpg',
  cyberRackHardware: '/assets/images/cybersecurity_defensive_soc_hardware_1796665356029.jpg'
};

export const insightVisualMap: Record<string, { image: string; caption: string; issueNumber: string }> = {
  'three-signals-in-automated-publishing': {
    image: '/assets/images/postforge_flagship_product_stage_1796677436429.jpg',
    caption: 'Fig. E1 — Queue State, HTTP Response Logs & Rendered Output as Separate Checkpoints',
    issueNumber: 'Essay No. 01 · Software Engineering'
  },
  'checking-notices-line-by-line': {
    image: '/assets/images/writing_essay_verification_lines_1796679440304.jpg',
    caption: 'Fig. E2 — Line-Numbered Source Verification (L1–L7) for Catching Omitted Exceptions',
    issueNumber: 'Essay No. 02 · AI Verification'
  },
  'packet-tracer-to-docker-fault-isolation': {
    image: '/assets/images/writing_essay_network_containers_1796679441285.jpg',
    caption: 'Fig. E3 — Layered Boundary Isolation from Router VTY Lines to Containerised PostgreSQL',
    issueNumber: 'Essay No. 03 · Cybersecurity & Systems'
  },
  'six-python-labs-without-external-libraries': {
    image: '/assets/images/foundations_modern_ai_monograph_1796665356502.jpg',
    caption: 'Fig. E4 — Standard-Library Python 3.12.8 Verification Without Black-Box Dependencies',
    issueNumber: 'Essay No. 04 · Technical Authorship'
  }
};

export const projectVisualMap: Record<string, { image: string; caption: string; medium: string }> = {
  'postforge-ai': {
    image: '/assets/images/postforge_flagship_product_stage_1796677436429.jpg',
    caption: 'Fig. 01 — Three-Stage Verification Pipeline (Human Approval Gate → Workflow Runner → Verified Publication Output)',
    medium: 'Python · GitHub Actions · LinkedIn REST API'
  },
  'ey-smart-futures': {
    image: '/assets/images/rapid_fullstack_cloud_architecture_1796665356944.jpg',
    caption: 'Fig. 02 — Rapid Commercial Prototyping under 1-Day (EcoGlow) & 4-Hour (MealMind) Sprints',
    medium: 'Web Architecture · Netlify Production Deployment'
  },
  'ucen-cyber-labs': {
    image: '/assets/images/cybersecurity_defensive_architecture_1796677437337.jpg',
    caption: 'Fig. 03 — Cryptographic Transport Hardening (SSHv2 VTY Restriction & Three-Subnet Fault Isolation)',
    medium: 'Cisco Packet Tracer · Defensive Threat Detection'
  },
  'connectmuslim': {
    image: '/assets/images/editorial_tech_illustration_systems_1796676187614.jpg',
    caption: 'Fig. 04 — Containerised Relational Database Diagnostics & Schema Verification',
    medium: 'PostgreSQL · Prisma ORM · Docker'
  },
  'zoventrix': {
    image: '/assets/images/visual_identity_graphic_system_1796676186762.jpg',
    caption: 'Fig. 05 — Structured Wholesale Catalogue, Carton Pricing & Draft Quotation Architecture',
    medium: 'TypeScript · React · No-Regression Arithmetic'
  }
};

export const postForgeShowcaseData = {
  tagline: 'Human-in-the-loop LinkedIn publishing with three-stage verification',
  repositoryUrl: 'https://github.com/SalamCircle/postforge-ai',
  githubApiRepo: 'SalamCircle/postforge-ai',
  githubUser: 'SalamCircle',
  architectureNodes: [
    {
      stage: '01. Approval Gate',
      title: 'Draft & Human Review Control',
      module: 'Mobile Dashboard & Queue State',
      description:
        'Drafts are composed and reviewed on a mobile-friendly dashboard. No draft can enter the automation queue without explicit human approval and duplicate-lock verification.',
      checkSignal: 'Human approval state verified prior to scheduling'
    },
    {
      stage: '02. Workflow Runner',
      title: 'Scheduled GitHub Actions & Idempotency Guard',
      module: 'GitHub Actions & Environment Secrets',
      description:
        'Scheduled workflow triggers at the target window, reads credentials strictly from repository environment secrets, and checks the publication state to prevent duplicate sending.',
      checkSignal: 'Workflow execution log & idempotency guard'
    },
    {
      stage: '03. End-to-End Proof',
      title: 'Downstream API & Visible Feed Verification',
      module: 'LinkedIn API Integration',
      description:
        'Dispatches the payload to the LinkedIn API and treats queue state, HTTP response logs, and visible rendered publication on LinkedIn as three distinct checkpoints.',
      checkSignal: 'Downstream API response + rendered post verification'
    }
  ]
};

export function getPublicExperienceTimeline(): ExperienceTimelineItem[] {
  return experienceTimeline.filter((item) => item.public && !item.archived);
}

export function getCaseStudyBySlug(slug: string): CaseStudy | undefined {
  return caseStudies.find(
    (cs) => cs.slug === slug || (cs.legacySlugs && cs.legacySlugs.includes(slug))
  );
}

export function getInsightBySlug(slug: string): InsightArticle | undefined {
  return insightsArticles.find((article) => article.slug === slug);
}


