export interface AssetRecord {
  id: string;
  title: string;
  date: string;
  visibility: 'public' | 'private';
  status: 'verified-public' | 'private-source-only' | 'awaiting-owner-supply';
  publicUrl?: string;
  legacyAliases?: string[];
  sourceNote: string;
  replacementHistory: {
    date: string;
    action: string;
    previousPath?: string;
  }[];
}

/**
 * ASSET REGISTER (2026–2031)
 * Tracks every document, external repository, live demo, and private source file.
 * Private source files must never be placed in /public/ or shipped in the deployed build.
 */
export const assetRegister: AssetRecord[] = [
  {
    id: 'book-foundations-ai-dec-2026-pdf',
    title: 'The Foundations of Modern AI — Object-only reader-test edition (December 2026 PDF, 157 numbered text pages / 170 PDF pages)',
    date: '2 December 2026',
    visibility: 'public',
    status: 'verified-public',
    publicUrl: '/assets/books/the-foundations-of-modern-ai-dec-2026.pdf',
    legacyAliases: [
      '/assets/aistudio/The_Foundations_of_Modern_AI_-_Raihan_Patel_5e8f2b24.pdf',
      '/book/pdf/dec-2026'
    ],
    sourceNote: 'Supplied PDF verified: title, author Raihan Patel, December 2026 edition, 27 research works, 6 optional Python labs, 12-week plan.',
    replacementHistory: [
      {
        date: '2 December 2026',
        action: 'Registered initial December 2026 reader-test edition PDF and preserved canonical and attachment paths.'
      }
    ]
  },
  {
    id: 'repo-postforge-ai',
    title: 'PostForge AI Public Code Repository (GitHub)',
    date: '2 December 2026',
    visibility: 'public',
    status: 'verified-public',
    publicUrl: 'https://github.com/SalamCircle/postforge-ai',
    sourceNote: 'Checked destination on 2 December 2026 (HTTP 200). Open-source AI publishing engine with LinkedIn integration, GitHub Actions and duplicate protection.',
    replacementHistory: [
      {
        date: '2 December 2026',
        action: 'Verified live GitHub repository response and title.'
      }
    ]
  },
  {
    id: 'demo-ecoglow',
    title: 'EcoGlow Live Prototype (EY Smart Futures One-Day Challenge)',
    date: 'May 2025 (Checked 2 December 2026)',
    visibility: 'public',
    status: 'verified-public',
    publicUrl: 'https://ecoglow1.netlify.app/',
    sourceNote: 'Checked destination on 2 December 2026 (HTTP 200). Title: "EcoGlow - Handmade with Heart, Powered by Nature".',
    replacementHistory: [
      {
        date: '2 December 2026',
        action: 'Verified live Netlify deployment.'
      }
    ]
  },
  {
    id: 'demo-mealmind',
    title: 'MealMind Live Prototype (EY Smart Futures Four-Hour Challenge)',
    date: 'May 2025 (Checked 2 December 2026)',
    visibility: 'public',
    status: 'verified-public',
    publicUrl: 'https://mealmind1.netlify.app/',
    sourceNote: 'Checked destination on 2 December 2026 (HTTP 200). Title: "MealMind AI - Eat Smart. Cook Easy. Live Well."',
    replacementHistory: [
      {
        date: '2 December 2026',
        action: 'Verified live Netlify deployment.'
      }
    ]
  },
  {
    id: 'cv-source-aareon-private',
    title: 'Original Support Analyst CV (Addressed to Aareon; contains private mobile number)',
    date: '2 December 2026',
    visibility: 'private',
    status: 'private-source-only',
    sourceNote: 'Stored outside /public/ in /private-sources/Raihan_Patel_Aareon_Support_Analyst_CV_Updated_afb77650.pdf. Used strictly as a private source for the reusable IT Support public HTML summary.',
    replacementHistory: [
      {
        date: '2 December 2026',
        action: 'Moved out of public build directory to /private-sources/ to prevent exposure of private phone number and employer-addressed filename.'
      }
    ]
  },
  {
    id: 'cv-it-support-public-pdf',
    title: 'Raihan Patel — IT Support & Service Desk CV (Public PDF)',
    date: 'December 2026',
    visibility: 'public',
    status: 'awaiting-owner-supply',
    sourceNote: 'Public HTML summary and print-to-PDF view are live at /cv/it-support-v2026-12. Direct PDF file download stays hidden until Raihan approves the general draft.',
    replacementHistory: [
      {
        date: '2 December 2026',
        action: 'Drafted public HTML summary from private source CV; awaiting owner confirmation before enabling direct PDF download.'
      }
    ]
  },
  {
    id: 'cert-think-pacific-bali',
    title: 'Think Pacific (Bali) — Turing Scheme Global Citizenship & Sustainability Certificate',
    date: 'May 2026',
    visibility: 'public',
    status: 'awaiting-owner-supply',
    sourceNote: 'Entry is published in the experience record. Public-safe certificate file link will appear in the checking margin once supplied.',
    replacementHistory: []
  }
];
