export interface AvailabilityConfig {
  days: string;
  hours: string;
  hoursPublished: boolean;
  workingPatternNote: string;
  rightToWorkSummary: string;
  lastConfirmedDate: string;
  reviewByDate: string; // ISO YYYY-MM-DD so the site can warn or expire stale timetables
  reviewByDisplay: string;
}

export interface ProfileData {
  publicBrandName: string;
  conversationalName: string;
  location: string;
  approvedEmail: string;
  homepageIntro: string;
  aboutOpening: string;
  aboutParagraphs: string[];
  preferredRoles: string[];
  availability: AvailabilityConfig;
  optionalFooterLinks: {
    label: string;
    url: string;
    note: string;
  }[];
}

export const profileData: ProfileData = {
  publicBrandName: 'Raihan Patel',
  conversationalName: 'Raihan',
  location: 'Manchester, UK',
  approvedEmail: 'patelraihan06@gmail.com',
  homepageIntro:
    'I study cybersecurity in Manchester. I built PostForge AI to automate publishing, and I wrote The Foundations of Modern AI to help people use AI with judgement.',
  aboutOpening: 'Hi, I’m Raihan.',
  aboutParagraphs: [
    'Hi, I’m Raihan. I am a cybersecurity undergraduate at UCEN Manchester (studying towards an FdSc in Cyber Security: Defensive Threat Detection, awarded by Manchester Metropolitan University) and an independent software builder.',
    'After moving to the UK from India in 2023 and adapting to UK schooling, I began my computing studies at The Manchester College in September 2024 and completed the BTEC Level 3 National Extended Diploma in Computing (Digital Development) with a Triple Distinction (DDD).',
    'Whether I am investigating why a scheduled API job failed in PostForge AI, troubleshooting a local PostgreSQL container in ConnectMuslim, or writing practical verification exercises for first-time AI readers, I try to follow the same habit: separate what a system claims from what the evidence actually shows.'
  ],
  preferredRoles: [
    'IT Support & Service Desk Analyst',
    'Junior Cybersecurity & Defensive Threat Detection (SOC / NOC)',
    'IT, Cybersecurity & Software Apprenticeships',
    'Junior AI Application Support & Technical Documentation'
  ],
  availability: {
    days: 'Wednesday–Sunday',
    hours: '35–40 hours per week',
    hoursPublished: false, // Keep hours unpublished until owner explicitly confirms them
    workingPatternNote: 'On-site in Greater Manchester, hybrid, or remote; shift pattern subject to agreement.',
    rightToWorkSummary: 'UK right to work without employer sponsorship at present.',
    lastConfirmedDate: '2 December 2026',
    reviewByDate: '2027-03-01',
    reviewByDisplay: '1 March 2027'
  },
  optionalFooterLinks: [
    {
      label: 'GitHub (SalamCircle/postforge-ai)',
      url: 'https://github.com/SalamCircle/postforge-ai',
      note: 'Public source repository'
    },
    {
      label: 'LinkedIn Profile (optional)',
      url: 'https://www.linkedin.com/in/raihan-patel-a6726332a/',
      note: 'Every hiring step on this website works without opening LinkedIn.'
    }
  ]
};
