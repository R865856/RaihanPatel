export interface AvailabilityConfig {
  days: string;
  hours: string;
  hoursPublished: boolean;
  workingPatternNote: string;
  lastConfirmedDate: string;
  reviewByDate: string; // ISO YYYY-MM-DD used to flag when term-time timetable review is due
  reviewByDisplay: string;
  rightToWorkSummary: string;
}

export interface JourneyChapter {
  id: string;
  period: string;
  title: string;
  location: string;
  summary: string;
  evidencePoint: string;
  evidenceHref?: string;
}

export interface EvidenceLineStage {
  id: 'learning' | 'building' | 'testing' | 'verification' | 'publication';
  stepNumber: string;
  stageTitle: string;
  headline: string;
  summary: string;
  verifiedArtifacts: string[];
  primaryRouteLabel: string;
  primaryRouteHref: string;
  secondaryRouteLabel: string;
  secondaryRouteHref: string;
}

export interface BrandRoadmapPhase {
  horizon: string;
  title: string;
  focus: string;
  verifiableDeliverables: string[];
}

export const profileData = {
  masterBrand: 'RAIHAN PATEL',
  publicBrandName: 'Raihan Patel',
  conversationalName: 'Raihan',
  creativeDirectionTitle: 'The Evidence Line',
  internalDesignTitle: 'The Evidence Line · The Checking Margin',
  brandPhilosophy:
    'Learning with purpose. Building with intelligence. Verifying with evidence.',
  primarySubtitle:
    'Cybersecurity Student · Founder of PostForge AI · Author of The Foundations of Modern AI',
  location: 'Manchester, UK',
  approvedEmail: 'patelraihan06@gmail.com',
  headline:
    'I study cybersecurity in Manchester. I built PostForge AI to automate publishing, and I wrote The Foundations of Modern AI to help people use AI with judgement.',
  aboutOpening: 'Hi, I’m Raihan.',
  aboutBody: [
    'Hi, I’m Raihan. I am a cybersecurity undergraduate at UCEN Manchester (studying towards an FdSc in Cyber Security: Defensive Threat Detection, awarded by Manchester Metropolitan University), the founder of PostForge AI, and the author of The Foundations of Modern AI.',
    'After moving to the UK from India in 2023 and adapting to a new education system, I began my computing studies at The Manchester College in September 2024 and completed the BTEC Level 3 National Extended Diploma in Computing (Digital Development) with a Triple Distinction (DDD).',
    'Across my degree labs, entrepreneurial software projects, and technical writing, I follow one discipline—The Evidence Line: connect every claim to how it was built, how it was tested under real failure conditions, and what evidence another person can inspect directly.'
  ],
  journeyChapters: [
    {
      id: 'journey-2023-arrival',
      period: '2023–2024',
      title: 'Moving from India to Manchester & Adapting to UK Education',
      location: 'Manchester, UK',
      summary:
        'Relocated to the UK in 2023 and adapted rapidly to a new academic system, language environment, and technical curriculum before commencing full-time computing studies.',
      evidencePoint:
        'Progressed directly into Level 3 National Extended Diploma computing study in September 2024.'
    },
    {
      id: 'journey-2024-btec',
      period: 'September 2024–2026',
      title: 'The Manchester College — BTEC Level 3 National Extended Diploma in IT',
      location: 'Manchester, UK',
      summary:
        'Completed the full-time BTEC Level 3 National Extended Diploma in Computing (Digital Development), achieving a Triple Distinction (DDD) grade profile.',
      evidencePoint:
        'Achieved Triple Distinction (DDD) and selected as 1 of 50 students across college campuses for the Turing Scheme international programme.',
      evidenceHref: '/certifications'
    },
    {
      id: 'journey-2025-ey',
      period: 'April–May 2025',
      title: 'EY Smart Futures Paid Internship & Rapid Prototype Delivery',
      location: 'Manchester, UK',
      summary:
        'Completed a paid internship with EY Smart Futures, collaborating on business concepts, budgets, and live technical prototypes under tight time constraints.',
      evidencePoint:
        'Built and deployed EcoGlow (1-day sprint) and contributed to MealMind AI (4-hour sprint), both verified live.',
      evidenceHref: '/projects/ey-smart-futures'
    },
    {
      id: 'journey-2026-global-commercial',
      period: 'April–May 2026',
      title: 'Think Pacific (Bali Turing Scheme) & Accenture Work Experience',
      location: 'Bali, Indonesia & UK',
      summary:
        'Represented The Manchester College in Bali through the UK Turing Scheme sustainability and global citizenship programme, alongside commercial work experience with Accenture.',
      evidencePoint:
        'Selected as 1 of 50 students across all Manchester College campuses; completed commercial exposure with Accenture.',
      evidenceHref: '/experience'
    },
    {
      id: 'journey-2026-ucen-founder-author',
      period: 'September 2026–Present',
      title: 'UCEN Manchester Cybersecurity Degree, PostForge AI & Book Authorship',
      location: 'Manchester, UK',
      summary:
        'Commenced the FdSc Cyber Security (Defensive Threat Detection) degree at UCEN Manchester (awarded by Manchester Metropolitan University), founded PostForge AI, and authored the 157-page book The Foundations of Modern AI.',
      evidencePoint:
        'Public GitHub repository for PostForge AI, 157-page December 2026 book PDF, and 6 standard-library Python 3.12.8 verification labs.',
      evidenceHref: '/projects/postforge-ai'
    }
  ] as JourneyChapter[],
  evidenceLineStages: [
    {
      id: 'learning',
      stepNumber: '01',
      stageTitle: 'Learning',
      headline: 'Academic & Theoretical Foundations in Cybersecurity and Computing',
      summary:
        'Grounded in formal undergraduate cybersecurity study at UCEN Manchester (awarded by Manchester Metropolitan University), a Triple Distinction (DDD) BTEC National Extended Diploma at The Manchester College, and 27 foundational AI research works studied for my book.',
      verifiedArtifacts: [
        'FdSc Cyber Security (Defensive Threat Detection) — UCEN Manchester / MMU (Sep 2026–Expected 2028)',
        'BTEC Level 3 National Extended Diploma in Computing (Digital Development) — Triple Distinction (DDD)',
        'Cisco Networking Academy academic practice (TCP/IP, routing, SSH device hardening)'
      ],
      primaryRouteLabel: 'Explore About & My Journey',
      primaryRouteHref: '/about',
      secondaryRouteLabel: 'View Certifications & Achievements',
      secondaryRouteHref: '/certifications'
    },
    {
      id: 'building',
      stepNumber: '02',
      stageTitle: 'Building',
      headline: 'Engineering Practical AI, Automation & Web Systems',
      summary:
        'Building software that solves concrete operational problems: automated LinkedIn scheduling and human approval workflows in PostForge AI, rapid team web prototypes during EY Smart Futures, and local full-stack systems.',
      verifiedArtifacts: [
        'PostForge AI — Automated LinkedIn publishing engine with human approval gate & GitHub Actions',
        'EcoGlow & MealMind AI — Live deployed web prototypes built under 1-day and 4-hour constraints',
        'ConnectMuslim & Zoventrix — Local full-stack PostgreSQL/Docker and wholesale workflow architectures'
      ],
      primaryRouteLabel: 'Inspect Flagship PostForge AI',
      primaryRouteHref: '/projects/postforge-ai',
      secondaryRouteLabel: 'Browse All Projects',
      secondaryRouteHref: '/projects'
    },
    {
      id: 'testing',
      stepNumber: '03',
      stageTitle: 'Testing',
      headline: 'Fault Isolation Across Logs, Containers & Network Topologies',
      summary:
        'Treating failures as diagnostic data rather than guesswork: isolating cron drift and API token failures in GitHub Actions logs, resolving PostgreSQL/Prisma Docker authentication mismatches, and testing multi-hop network reachability in Cisco Packet Tracer.',
      verifiedArtifacts: [
        'Cisco Packet Tracer network topology & SSH v2 remote access verification labs',
        'GitHub Actions workflow execution logs & API HTTP status failure recovery tests',
        'Docker container runtime vs Prisma ORM database authentication isolation'
      ],
      primaryRouteLabel: 'Open Cybersecurity Lab',
      primaryRouteHref: '/cybersecurity-lab',
      secondaryRouteLabel: 'Read Technical Insights',
      secondaryRouteHref: '/insights'
    },
    {
      id: 'verification',
      stepNumber: '04',
      stageTitle: 'Verification',
      headline: 'Separating Claims from Primary Evidence',
      summary:
        'Never equating a queued item or a fluent AI response with verified truth. In PostForge AI, publication is checked across three distinct stages; in my book labs, every mathematical claim is checked with dependency-free Python 3.12.8 assertions.',
      verifiedArtifacts: [
        'Three-stage publication verification (Database Queue -> API HTTP 200 -> Visible Live Feed Check)',
        '6 dependency-free Python 3.12.8 verification scripts (gradient descent, finite differences, attention masks)',
        'Line-numbered source notice checking (L1–L7) and conflicting-document reconciliation (Notice A vs Notice B)'
      ],
      primaryRouteLabel: 'Run Python 3.12.8 Labs in AI Library',
      primaryRouteHref: '/ai-library?tab=labs',
      secondaryRouteLabel: 'Inspect Cybersecurity Route',
      secondaryRouteHref: '/for/cybersecurity'
    },
    {
      id: 'publication',
      stepNumber: '05',
      stageTitle: 'Publication',
      headline: 'Public Code, 157-Page Book & Role-Specific Evidence',
      summary:
        'Publishing work so readers, engineers, and hiring managers can inspect the primary artefact directly: a 157-page book PDF and reflowable web reader, public GitHub code, and role-specific CVs.',
      verifiedArtifacts: [
        'The Foundations of Modern AI — 157-page December 2026 PDF & 10-chapter verbatim HTML reader',
        'Public GitHub repository: github.com/SalamCircle/postforge-ai (verified HTTP 200)',
        'Role-specific HTML & printable A4 CVs for IT Support, Cybersecurity, Apprenticeships, and AI'
      ],
      primaryRouteLabel: 'Open the AI Library & Book Reader',
      primaryRouteHref: '/ai-library',
      secondaryRouteLabel: 'Open Career & CV Centre',
      secondaryRouteHref: '/career'
    }
  ] as EvidenceLineStage[],
  brandRoadmap: [
    {
      horizon: 'Phase 1 · 2026–2027',
      title: 'Foundation Degree Labs, Reader Testing & Service Desk Readiness',
      focus:
        'Deepening defensive threat detection and Cisco network security practice at UCEN Manchester while gathering volunteer reader feedback on the December 2026 edition of The Foundations of Modern AI.',
      verifiableDeliverables: [
        'Add Year 1 & Year 2 FdSc Cyber Security lab verification notes and exported Packet Tracer topologies',
        'Publish reader-test errata and edition revisions in the AI Library without breaking December 2026 citations',
        'Contribute to IT support, service desk, or junior security operations alongside Wednesday–Sunday availability'
      ]
    },
    {
      horizon: 'Phase 2 · 2028–2029',
      title: 'FdSc Cyber Security Completion & Production Security Engineering',
      focus:
        'Completing the FdSc Cyber Security (Defensive Threat Detection) qualification awarded by Manchester Metropolitan University and transitioning into full-time cybersecurity, SOC, or AI systems engineering roles.',
      verifiableDeliverables: [
        'Update degree status from "In progress (Expected 2028)" to confirmed qualification outcome upon award',
        'Promote production security and software case studies to the primary showcase while preserving early academic work in the archive',
        'Expand PostForge AI verification patterns into broader workflow and security telemetry tools'
      ]
    },
    {
      horizon: 'Phase 3 · 2030–2036',
      title: 'Long-Term Technical Authorship, Security Architecture & Open Verification Tools',
      focus:
        'Developing subsequent editions of The Foundations of Modern AI and open verification tooling at the intersection of defensive cybersecurity and trustworthy AI systems.',
      verifiableDeliverables: [
        'Multi-edition AI Library archive preserving every historical edition URL (/book/editions/*)',
        'Expanded technical essays and verification benchmarks in the Insights library',
        'Independent technical brand continuity on custom domain infrastructure with zero framework lock-in'
      ]
    }
  ] as BrandRoadmapPhase[],
  preferredRoles: [
    'IT Support & Service Desk Analyst',
    'Junior Cybersecurity & Defensive Threat Detection (SOC / NOC)',
    'IT, Cybersecurity & Software Apprenticeships',
    'Junior AI Application Support & Technical Documentation'
  ],
  availability: {
    days: 'Wednesday–Sunday',
    hours: 'Hours discussed directly at interview to match team rota',
    hoursPublished: false,
    workingPatternNote:
      'Available Wednesday to Sunday in Manchester, Greater Manchester, or remote/hybrid across the UK.',
    lastConfirmedDate: '2 December 2026',
    reviewByDate: '2027-03-01',
    reviewByDisplay: '1 March 2027',
    rightToWorkSummary:
      'Based in Manchester, UK. Visa and right-to-work details are provided directly to employers during application or interview rather than published on the public web.'
  } as AvailabilityConfig,
  optionalExternalLinks: [
    {
      label: 'GitHub (SalamCircle/postforge-ai)',
      url: 'https://github.com/SalamCircle/postforge-ai',
      note: 'Public code repository — verified HTTP 200 on 2 December 2026'
    },
    {
      label: 'LinkedIn Profile (optional)',
      url: 'https://www.linkedin.com/in/raihan-p-742725202/',
      note: 'Optional external profile — no LinkedIn account is needed to inspect any evidence or CV on this website'
    }
  ]
};

export const profile = {
  ...profileData,
  brandDirection: profileData.creativeDirectionTitle,
  heroSubtitle: profileData.primarySubtitle,
  heroLead: profileData.headline,
  conversationalGreeting: profileData.aboutOpening,
  aboutIntro: profileData.aboutBody,
  email: profileData.approvedEmail,
  githubUrl: 'https://github.com/SalamCircle',
  linkedinUrl: 'https://www.linkedin.com/in/raihan-p-742725202/',
  lastVerifiedDate: '2 December 2026',
  primaryHeroActions: [
    { label: 'Explore My Journey', href: '/about' },
    { label: 'Discover My Projects', href: '/projects' },
    { label: 'Read My Book', href: '/ai-library' }
  ],
  secondaryHeroAction: {
    label: 'Professional Opportunities',
    href: '/career'
  },
  journeyChapters: profileData.journeyChapters.map((ch) => ({
    ...ch,
    narrative: ch.summary,
    evidenceLabel: ch.evidencePoint
  })),
  evidenceLineStages: profileData.evidenceLineStages.map((st) => ({
    ...st,
    stage: st.stageTitle,
    title: st.headline,
    principle: st.verifiedArtifacts[0],
    verifiedArtifact: st.verifiedArtifacts.join(' · '),
    proofItems: st.verifiedArtifacts,
    route: st.primaryRouteHref,
    routeLabel: st.primaryRouteLabel,
    ctaHref: st.primaryRouteHref,
    ctaLabel: st.primaryRouteLabel
  })),
  tenYearHorizon: profileData.brandRoadmap.map((phase) => ({
    horizon: phase.horizon,
    focus: phase.title,
    status: phase.horizon.includes('2026') ? 'Active Phase' : 'Planned Horizon',
    details: `${phase.focus} (${phase.verifiableDeliverables.join('; ')})`
  }))
};


