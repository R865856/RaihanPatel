export type CvRoleCategory =
  | 'IT Support and Service Desk'
  | 'Cybersecurity'
  | 'Apprenticeships'
  | 'AI and Technology';

export interface CvExperienceEntry {
  title: string;
  organisation: string;
  period: string;
  bullets: string[];
  evidenceLabel?: string;
  evidenceUrl?: string;
}

export interface CvEducationEntry {
  qualification: string;
  institution: string;
  period: string;
  details: string;
}

export interface CvVersion {
  id: string;
  legacyIds: string[];
  roleCategory: CvRoleCategory;
  routeId: 'it-support' | 'cybersecurity' | 'ai';
  title: string;
  focusSummary: string;
  lastUpdated: string;
  recommended: boolean;
  archived: boolean;
  pdfApproved: boolean; // Only true when a public-safe, non-employer-addressed PDF is approved by Raihan
  pdfPublicUrl?: string;
  sourceNote: string;
  profileStatement: string;
  coreSkills: string[];
  experience: CvExperienceEntry[];
  education: CvEducationEntry[];
  availabilityNote: string;
}

/**
 * PUBLIC CV LIBRARY (2026–2031)
 * Privacy Rule: Never include private phone numbers (07599 603408), home addresses,
 * dates of birth, referees, GCSE grades, or employer-specific addressing in public CVs.
 */
export const cvLibrary: CvVersion[] = [
  {
    id: 'it-support-v2026-12',
    legacyIds: ['it-support', 'support-analyst', 'service-desk', 'it-support-2026'],
    roleCategory: 'IT Support and Service Desk',
    routeId: 'it-support',
    title: 'Raihan Patel — IT Support & Service Desk CV',
    focusSummary:
      'Application troubleshooting, log investigation, API & deployment checks, local PostgreSQL/Docker diagnostics, and clear user documentation.',
    lastUpdated: '2 December 2026',
    recommended: true,
    archived: false,
    pdfApproved: false, // Derived from private Aareon source CV; awaiting owner confirmation before enabling PDF download
    sourceNote:
      'Reusable public summary prepared from Raihan’s December 2026 Support Analyst source CV. Employer-specific addressing and private mobile number have been removed for public web viewing and printing.',
    profileStatement:
      'Cybersecurity student and founder of PostForge AI with practical experience investigating software faults, API integrations and deployment failures. Successfully tested an automated LinkedIn publishing workflow and deployed a working website in one day during an EY internship. Methodical, adaptable and keen to develop in customer-focused software and IT application support.',
    coreSkills: [
      'Application troubleshooting',
      'API integrations',
      'GitHub Actions',
      'Log investigation',
      'PostgreSQL / Prisma / Docker (project exposure)',
      'Windows / PowerShell',
      'Linux',
      'Python',
      'TCP/IP',
      'SSH',
      'Technical documentation',
      'Teamwork & clear communication'
    ],
    experience: [
      {
        title: 'Founder & AI-Assisted Software Developer',
        organisation: 'PostForge AI',
        period: 'Nov 2026–Present',
        bullets: [
          'Developed an AI-assisted LinkedIn publishing application, integrating publishing workflows and GitHub Actions; verified successful publication end to end.',
          'Investigated publishing, scheduling and deployment failures using error logs, configuration checks and repeat testing to identify causes and validate fixes.',
          'Improved approval controls, recovery workflows and user setup documentation, with attention to secure API credential handling.'
        ],
        evidenceLabel: 'Inspect public repository (github.com/SalamCircle/postforge-ai)',
        evidenceUrl: 'https://github.com/SalamCircle/postforge-ai'
      },
      {
        title: 'Independent Development Project',
        organisation: 'ConnectMuslim',
        period: '2025–2026',
        bullets: [
          'Worked with PostgreSQL, Prisma and Docker in a local development environment; investigated database authentication and connection configuration issues.'
        ],
        evidenceLabel: 'Read local troubleshooting case study',
        evidenceUrl: '/work/connectmuslim'
      },
      {
        title: 'Paid Intern',
        organisation: 'EY Smart Futures (Manchester)',
        period: 'Apr–May 2025',
        bullets: [
          'Built and deployed the EcoGlow website within a one-day team challenge and presented the business concept to EY professionals.',
          'Contributed to the four-hour MealMind challenge with a new team, translating ideas into a digital prototype and communicating under time pressure.'
        ],
        evidenceLabel: 'Read EY Smart Futures case study & live demos',
        evidenceUrl: '/work/ey-smart-futures'
      },
      {
        title: 'Work Experience',
        organisation: 'Accenture',
        period: '2026',
        bullets: [
          'Gained exposure to a professional technology and business environment.'
        ]
      },
      {
        title: 'International Programme (Turing Scheme)',
        organisation: 'Think Pacific, Bali',
        period: 'Apr–May 2026',
        bullets: [
          'Selected as one of 50 students across The Manchester College campuses; developed adaptability and cross-cultural collaboration through the international programme.'
        ]
      }
    ],
    education: [
      {
        qualification: 'FdSc Cyber Security (Defensive Threat Detection)',
        institution: 'UCEN Manchester (Awarded by Manchester Metropolitan University)',
        period: 'Sep 2026–Expected 2028',
        details:
          'Cisco Networking Academy academic labs: IP connectivity testing, SSH configuration and Packet Tracer troubleshooting.'
      },
      {
        qualification: 'BTEC Level 3 National Extended Diploma in Computing (Digital Development)',
        institution: 'The Manchester College',
        period: 'Sep 2024–2026',
        details: 'Triple Distinction (DDD).'
      }
    ],
    availabilityNote:
      'UK right to work without employer sponsorship at present. Confirmed availability: Wednesday–Sunday in Manchester, UK (working pattern subject to agreement).'
  },
  {
    id: 'cybersecurity-v2026-12',
    legacyIds: ['cybersecurity', 'cyber-security', 'soc-analyst', 'defensive-threat-detection'],
    roleCategory: 'Cybersecurity',
    routeId: 'cybersecurity',
    title: 'Raihan Patel — Cybersecurity & Defensive Threat Detection CV',
    focusSummary:
      'Defensive threat detection studies, Cisco Packet Tracer labs (SSH, TCP/IP connectivity), secure API credential handling, approval controls, and log verification.',
    lastUpdated: '2 December 2026',
    recommended: true,
    archived: false,
    pdfApproved: false,
    sourceNote:
      'Role-specific public summary tailored for junior cybersecurity, defensive threat detection, and SOC/NOC support roles.',
    profileStatement:
      'FdSc Cyber Security (Defensive Threat Detection) undergraduate at UCEN Manchester with practical experience in Cisco Networking Academy labs (Packet Tracer, SSH configuration, IP connectivity checks) and secure workflow design in PostForge AI. Focused on evidence-based verification, log inspection, and protecting credentials and approval boundaries.',
    coreSkills: [
      'Cisco Packet Tracer',
      'SSH configuration',
      'TCP/IP connectivity testing',
      'Log & failure investigation',
      'API credential & secret handling',
      'Approval & duplicate-protection controls',
      'Linux & Windows / PowerShell',
      'Python (standard library verification scripts)',
      'PostgreSQL / Docker container troubleshooting',
      'Prompt-injection & untrusted-input awareness'
    ],
    experience: [
      {
        title: 'Academic Networking & Defensive Security Labs',
        organisation: 'UCEN Manchester (Cisco Networking Academy)',
        period: 'Sep 2026–Present',
        bullets: [
          'Configured network topologies in Cisco Packet Tracer, performing structured IP connectivity checks across interfaces and gateways.',
          'Configured SSH for encrypted remote device management and verified access controls.'
        ],
        evidenceLabel: 'Read UCEN Manchester networking lab record',
        evidenceUrl: '/work/ucen-cyber-labs'
      },
      {
        title: 'Founder & AI-Assisted Software Developer',
        organisation: 'PostForge AI',
        period: 'Nov 2026–Present',
        bullets: [
          'Designed approval gates and duplicate-protection checks before external API actions execute.',
          'Investigated scheduling and deployment failures across GitHub Actions logs and documented secure API credential setup.',
          'Separated queue status, API response codes, and visible end-to-end publication checks.'
        ],
        evidenceLabel: 'Inspect public repository (github.com/SalamCircle/postforge-ai)',
        evidenceUrl: 'https://github.com/SalamCircle/postforge-ai'
      },
      {
        title: 'Author',
        organisation: 'The Foundations of Modern AI (Reader-Test Edition)',
        period: 'Dec 2026',
        bullets: [
          'Wrote practical verification guidance on data privacy, redaction, tool-action review boundaries, and prompt injection (treating document text as evidence rather than authority to change a task).'
        ],
        evidenceLabel: 'Read book excerpt ("Work from a document", pp. 31–33)',
        evidenceUrl: '/book?chapter=ask-clearly'
      },
      {
        title: 'Independent Development Project',
        organisation: 'ConnectMuslim',
        period: '2025–2026',
        bullets: [
          'Diagnosed PostgreSQL authentication and container connection configuration issues in a local Docker and Prisma environment.'
        ],
        evidenceLabel: 'Read ConnectMuslim troubleshooting summary',
        evidenceUrl: '/work/connectmuslim'
      }
    ],
    education: [
      {
        qualification: 'FdSc Cyber Security (Defensive Threat Detection)',
        institution: 'UCEN Manchester (Awarded by Manchester Metropolitan University)',
        period: 'Sep 2026–Expected 2028',
        details: 'Modules in defensive threat detection, networking, and system security.'
      },
      {
        qualification: 'BTEC Level 3 National Extended Diploma in Computing (Digital Development)',
        institution: 'The Manchester College',
        period: 'Sep 2024–2026',
        details: 'Triple Distinction (DDD).'
      }
    ],
    availabilityNote:
      'UK right to work without employer sponsorship at present. Confirmed availability: Wednesday–Sunday in Manchester, UK.'
  },
  {
    id: 'apprenticeships-v2026-12',
    legacyIds: ['apprenticeships', 'apprentice', 'early-career'],
    roleCategory: 'Apprenticeships',
    routeId: 'it-support',
    title: 'Raihan Patel — IT, Cybersecurity & Software Apprenticeships CV',
    focusSummary:
      'BTEC Triple Distinction (DDD), FdSc Cyber Security studies, EY Smart Futures paid internship, Think Pacific Turing Scheme selection, and hands-on project delivery.',
    lastUpdated: '2 December 2026',
    recommended: true,
    archived: false,
    pdfApproved: false,
    sourceNote:
      'Role-specific public summary highlighting early-career adaptability, academic distinction, and practical teamwork.',
    profileStatement:
      'Early-career computing and cybersecurity student based in Manchester with a Triple Distinction (DDD) BTEC National Extended Diploma in Computing, paid internship experience at EY Smart Futures, and international teamwork experience through the Turing Scheme in Bali. Combines independent software building (PostForge AI) with clear technical communication.',
    coreSkills: [
      'Software & application troubleshooting',
      'Web prototyping & deployment',
      'GitHub Actions & API workflows',
      'Python & Linux fundamentals',
      'Cisco Packet Tracer & TCP/IP',
      'Technical writing & documentation',
      'Team presentations under time pressure',
      'Cross-cultural collaboration'
    ],
    experience: [
      {
        title: 'Paid Intern',
        organisation: 'EY Smart Futures (Manchester)',
        period: 'Apr–May 2025',
        bullets: [
          'Built and deployed the EcoGlow website during a one-day team challenge and presented the business case and live site to EY professionals.',
          'Collaborated with a new team during the four-hour MealMind challenge to deliver a working digital prototype under time pressure.'
        ],
        evidenceLabel: 'Inspect EY Smart Futures case study & live demos',
        evidenceUrl: '/work/ey-smart-futures'
      },
      {
        title: 'Founder & AI-Assisted Software Developer',
        organisation: 'PostForge AI',
        period: 'Nov 2026–Present',
        bullets: [
          'Built an automated LinkedIn publishing engine with GitHub Actions scheduling, approval controls, and end-to-end verification.'
        ],
        evidenceLabel: 'Inspect public repository',
        evidenceUrl: 'https://github.com/SalamCircle/postforge-ai'
      },
      {
        title: 'Turing Scheme Global Citizenship & Sustainability Programme',
        organisation: 'Think Pacific, Bali',
        period: 'Apr–May 2026',
        bullets: [
          'Selected as one of 50 students across The Manchester College campuses for an international teamwork and sustainability programme.'
        ]
      },
      {
        title: 'Work Experience',
        organisation: 'Accenture',
        period: '2026',
        bullets: [
          'Gained exposure to a professional technology and business environment.'
        ]
      }
    ],
    education: [
      {
        qualification: 'FdSc Cyber Security (Defensive Threat Detection)',
        institution: 'UCEN Manchester (Awarded by Manchester Metropolitan University)',
        period: 'Sep 2026–Expected 2028',
        details: 'Current undergraduate study in Manchester.'
      },
      {
        qualification: 'BTEC Level 3 National Extended Diploma in Computing (Digital Development)',
        institution: 'The Manchester College',
        period: 'Sep 2024–2026',
        details: 'Triple Distinction (DDD).'
      }
    ],
    availabilityNote:
      'UK right to work without employer sponsorship at present. Confirmed availability: Wednesday–Sunday in Manchester, UK.'
  },
  {
    id: 'ai-technology-v2026-12',
    legacyIds: ['ai', 'ai-technology', 'software-automation'],
    roleCategory: 'AI and Technology',
    routeId: 'ai',
    title: 'Raihan Patel — AI Applications, Verification & Technical Writing CV',
    focusSummary:
      'Author of The Foundations of Modern AI (157-page December 2026 edition), creator of PostForge AI, and builder of verifiable, human-checked AI workflows.',
    lastUpdated: '2 December 2026',
    recommended: true,
    archived: false,
    pdfApproved: false,
    sourceNote:
      'Role-specific public summary focusing on AI-assisted software development, verification workflows, and accessible technical writing.',
    profileStatement:
      'Author of The Foundations of Modern AI (157-page December 2026 reader-test edition) and founder of PostForge AI. Experienced in building AI-assisted publishing and workflow tools while maintaining a strict boundary between what AI assists with and what is human-designed, tested, and verified.',
    coreSkills: [
      'AI-assisted software engineering & verification',
      'Prompt evaluation & source checking',
      'Python (dependency-free numerical & gradient tests)',
      'GitHub Actions workflow automation',
      'REST API integration & failure recovery',
      'Plain-English technical writing & documentation',
      'PostgreSQL / Prisma / Docker (local development)',
      'TypeScript / React web prototyping'
    ],
    experience: [
      {
        title: 'Author',
        organisation: 'The Foundations of Modern AI (December 2026 Reader-Test Edition)',
        period: '2026',
        bullets: [
          'Wrote and structured a 157-page guide connecting beginner AI use, everyday source verification, 27 foundational research works, and six executable Python 3.12.8 labs.',
          'Designed paper-compatible and phone-friendly exercises for first-time AI users alongside finite-difference gradient and causal-attention verification labs.'
        ],
        evidenceLabel: 'Read online excerpt or download full 170-page PDF',
        evidenceUrl: '/book'
      },
      {
        title: 'Founder & AI-Assisted Software Developer',
        organisation: 'PostForge AI',
        period: 'Nov 2026–Present',
        bullets: [
          'Developed an open-source AI publishing engine with LinkedIn integration, human approval gates, duplicate protection, and GitHub Actions scheduling.',
          'Investigated scheduling and API failures using logs and verified publication end to end.'
        ],
        evidenceLabel: 'Inspect public repository (github.com/SalamCircle/postforge-ai)',
        evidenceUrl: 'https://github.com/SalamCircle/postforge-ai'
      },
      {
        title: 'Paid Intern (EcoGlow & MealMind Prototypes)',
        organisation: 'EY Smart Futures',
        period: 'Apr–May 2025',
        bullets: [
          'Built and deployed EcoGlow in a one-day team challenge and contributed to MealMind in a four-hour challenge.'
        ],
        evidenceLabel: 'View case study & live Netlify prototypes',
        evidenceUrl: '/work/ey-smart-futures'
      }
    ],
    education: [
      {
        qualification: 'FdSc Cyber Security (Defensive Threat Detection)',
        institution: 'UCEN Manchester (Awarded by Manchester Metropolitan University)',
        period: 'Sep 2026–Expected 2028',
        details: 'Current undergraduate study in Manchester.'
      },
      {
        qualification: 'BTEC Level 3 National Extended Diploma in Computing (Digital Development)',
        institution: 'The Manchester College',
        period: 'Sep 2024–2026',
        details: 'Triple Distinction (DDD).'
      }
    ],
    availabilityNote:
      'UK right to work without employer sponsorship at present. Confirmed availability: Wednesday–Sunday in Manchester, UK.'
  },
  {
    id: 'it-support-v2026-11-archived',
    legacyIds: ['it-support-v1', 'it-support-nov-2026'],
    roleCategory: 'IT Support and Service Desk',
    routeId: 'it-support',
    title: 'Raihan Patel — IT Support CV (November 2026 Archived Snapshot)',
    focusSummary:
      'Earlier November 2026 summary preserved so previously shared links continue to resolve cleanly.',
    lastUpdated: '15 November 2026',
    recommended: false,
    archived: true,
    pdfApproved: false,
    sourceNote:
      'Archived version demonstrating permanent link preservation. Visitors following an older link see this record with a direct pointer to the current recommended December 2026 IT Support CV.',
    profileStatement:
      'Cybersecurity undergraduate at UCEN Manchester and creator of PostForge AI, seeking IT Support and Service Desk roles in Greater Manchester.',
    coreSkills: [
      'Application troubleshooting',
      'GitHub Actions & API logs',
      'Windows / Linux basics',
      'Cisco Packet Tracer & SSH',
      'Clear written communication'
    ],
    experience: [
      {
        title: 'Founder & Developer',
        organisation: 'PostForge AI',
        period: 'Nov 2026–Present',
        bullets: [
          'Initial release and end-to-end testing of automated LinkedIn publishing workflows.'
        ],
        evidenceLabel: 'Inspect public repository',
        evidenceUrl: 'https://github.com/SalamCircle/postforge-ai'
      },
      {
        title: 'Paid Intern',
        organisation: 'EY Smart Futures',
        period: 'Apr–May 2025',
        bullets: [
          'Built and deployed EcoGlow in one day and contributed to MealMind in a four-hour team challenge.'
        ]
      }
    ],
    education: [
      {
        qualification: 'FdSc Cyber Security (Defensive Threat Detection)',
        institution: 'UCEN Manchester',
        period: 'Sep 2026–Expected 2028',
        details: 'Year 1 in progress.'
      },
      {
        qualification: 'BTEC Level 3 National Extended Diploma in Computing',
        institution: 'The Manchester College',
        period: 'Sep 2024–2026',
        details: 'Triple Distinction (DDD).'
      }
    ],
    availabilityNote: 'Confirmed availability: Wednesday–Sunday in Manchester, UK.'
  }
];

export function resolveCvVersion(idOrAlias: string): {
  cv: CvVersion | undefined;
  redirectedFromLegacy: boolean;
  recommendedReplacement?: CvVersion;
} {
  const direct = cvLibrary.find((c) => c.id === idOrAlias);
  if (direct) {
    const recommendedReplacement = direct.archived
      ? cvLibrary.find(
          (c) => c.roleCategory === direct.roleCategory && c.recommended && !c.archived
        )
      : undefined;
    return { cv: direct, redirectedFromLegacy: false, recommendedReplacement };
  }

  const viaAlias = cvLibrary.find((c) => c.legacyIds.includes(idOrAlias));
  if (viaAlias) {
    const recommendedReplacement = viaAlias.archived
      ? cvLibrary.find(
          (c) => c.roleCategory === viaAlias.roleCategory && c.recommended && !c.archived
        )
      : undefined;
    return { cv: viaAlias, redirectedFromLegacy: true, recommendedReplacement };
  }

  return { cv: undefined, redirectedFromLegacy: false };
}
