export interface EmployerRouteConfig {
  id: 'it-support' | 'cybersecurity' | 'ai';
  slug: string;
  buttonLabel: string;
  headline: string;
  lead: string;
  whyThisFits: string[];
  featuredWorkSlugs: string[];
  recommendedCvId: string;
  highlightQuestions: {
    question: string;
    answer: string;
    evidenceLabel?: string;
    evidenceUrl?: string;
  }[];
  interviewPrefillRole: string;
}

export const employerRoutes: EmployerRouteConfig[] = [
  {
    id: 'it-support',
    slug: '/for/it-support',
    buttonLabel: 'I’m hiring for IT support',
    headline: 'IT Support, Service Desk & Application Troubleshooting',
    lead: 'When a user reports that a scheduled action or local database failed, I do not guess from a green status indicator. I check the logs, test each step in the chain, and write down clear instructions so the next person can follow the fix.',
    whyThisFits: [
      'Troubleshooting end-to-end faults across APIs, GitHub Actions schedules, and local PostgreSQL / Docker environments.',
      'Writing plain-English setup and recovery guides (demonstrated in The Foundations of Modern AI and PostForge AI setup documentation).',
      'Communicating clearly under time pressure during the EY Smart Futures internship and international teamwork in Bali.'
    ],
    featuredWorkSlugs: ['postforge-ai', 'connectmuslim', 'ey-smart-futures'],
    recommendedCvId: 'it-support-v2026-12',
    highlightQuestions: [
      {
        question: 'How do you investigate a fault when an application says it succeeded?',
        answer:
          'In PostForge AI, a scheduled job could pass its cron trigger or receive an HTTP response while the post still failed to appear on LinkedIn. I separated the check into three distinct stages: queue state, API response log, and end-to-end publication verification.',
        evidenceLabel: 'Read the PostForge AI troubleshooting case study',
        evidenceUrl: '/work/postforge-ai'
      },
      {
        question: 'Can you explain technical steps to a non-technical user?',
        answer:
          'Yes. My book, The Foundations of Modern AI, begins with a ten-minute lesson built for a first-time reader on a phone or on paper—explaining how to type a request, read a reply, and verify every line without assuming technical jargon.',
        evidenceLabel: 'Inspect "Your first ten minutes with AI" (pp. 14–22)',
        evidenceUrl: '/book?chapter=first-ten-minutes'
      }
    ],
    interviewPrefillRole: 'IT Support / Service Desk Analyst'
  },
  {
    id: 'cybersecurity',
    slug: '/for/cybersecurity',
    buttonLabel: 'I’m hiring for cybersecurity',
    headline: 'Cybersecurity, Defensive Threat Detection & Verification',
    lead: 'I study FdSc Cyber Security (Defensive Threat Detection) at UCEN Manchester, awarded by Manchester Metropolitan University. My focus is on how systems behave under real conditions: verifying network connectivity, configuring secure remote access, protecting credentials, and checking untrusted inputs.',
    whyThisFits: [
      'Academic lab practice in Cisco Networking Academy: Packet Tracer topologies, IP connectivity testing, and SSH configuration.',
      'Practical credential handling, approval controls, and duplicate-publication protection in PostForge AI.',
      'Clear separation between untrusted document text and system authority (such as prompt-injection boundaries covered in my book, pp. 33 & 168).'
    ],
    featuredWorkSlugs: ['ucen-cyber-labs', 'postforge-ai', 'connectmuslim'],
    recommendedCvId: 'cybersecurity-v2026-12',
    highlightQuestions: [
      {
        question: 'What hands-on networking and defensive work have you practised?',
        answer:
          'Through my FdSc Cyber Security degree and Cisco Networking Academy modules at UCEN Manchester, I configure network devices in Packet Tracer, configure SSH for encrypted remote management, and use structured IP connectivity checks to isolate routing or interface faults.',
        evidenceLabel: 'Inspect UCEN Manchester networking lab record',
        evidenceUrl: '/work/ucen-cyber-labs'
      },
      {
        question: 'How do you handle credentials and approval gates in software?',
        answer:
          'While building PostForge AI, I worked on approval controls before external API publication, recovery workflows when a job failed mid-run, and documentation for keeping API tokens in secure environment secrets rather than code.',
        evidenceLabel: 'Inspect the public PostForge AI repository',
        evidenceUrl: 'https://github.com/SalamCircle/postforge-ai'
      }
    ],
    interviewPrefillRole: 'Junior Cybersecurity / SOC Analyst'
  },
  {
    id: 'ai',
    slug: '/for/ai',
    buttonLabel: 'I’m interested in Raihan’s AI work',
    headline: 'Practical AI Systems, Verification & Technical Writing',
    lead: 'I use AI tools to build faster, and I test their outputs carefully because fluent generation is not proof of truth. This view covers my 157-page book, The Foundations of Modern AI, my AI-assisted publishing engine PostForge AI, and the exact boundary between what AI assisted with and what I personally designed, tested, and decided.',
    whyThisFits: [
      'Author of The Foundations of Modern AI (December 2026 reader-test edition): 157 numbered text pages, 27 research works, 6 dependency-free Python labs, and practical verification challenges.',
      'Founder and independent AI-assisted developer of PostForge AI, combining automated drafting with human approval controls and GitHub Actions scheduling.',
      'Explicit audit discipline: every AI-assisted calculation or code block is checked against primary sources or deterministic Python assertions.'
    ],
    featuredWorkSlugs: ['postforge-ai', 'ey-smart-futures', 'zoventrix'],
    recommendedCvId: 'ai-technology-v2026-12',
    highlightQuestions: [
      {
        question: 'What did AI assist with, and what did you personally design, test, or decide?',
        answer:
          'In PostForge AI, AI tools assisted with code scaffolding and content drafting, while I defined the system requirements, designed the approval and duplicate-protection workflow, investigated scheduling and API failures in logs, and verified end-to-end LinkedIn publication. In my book, automated editorial tools helped prepare the revision, while I wrote and reviewed the teaching structure, ran the Python 3.12.8 lab checks, and remained responsible for every publication decision.',
        evidenceLabel: 'Read the book’s editorial transparency note (pp. 7–9)',
        evidenceUrl: '/book?chapter=reel-question-book'
      },
      {
        question: 'Can I inspect executable technical checks from the book?',
        answer:
          'Yes. The six optional Python labs in The Foundations of Modern AI use only the Python standard library and explicit assert statements—testing gradient descent updates, finite-difference derivative checks, residual cancellation, causal attention masks, and zlib compression.',
        evidenceLabel: 'Inspect Lab 0 in the online book reader (pp. 111–114)',
        evidenceUrl: '/book?chapter=lab-0'
      }
    ],
    interviewPrefillRole: 'Junior AI / Software & Technical Documentation Role'
  }
];
