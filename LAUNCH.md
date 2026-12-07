# RAIHAN PATEL — LAUNCH & VERIFICATION CHECKLIST

Last verified: **2 December 2026**  
Production target: `https://raihan-patel-ten.vercel.app/`

---

## 1. Completed Automated & Build Verifications

- [x] **10-Section Personal Brand Architecture Active**:
  - `/` (Home — Master Brand Hero + Interactive 5-Stage Evidence Line)
  - `/about` & `/journey` (About & My Journey + 10-Year Horizon)
  - `/projects` & `/work` (Projects + Interactive PostForge AI Three-Stage Verification Simulator)
  - `/cybersecurity-lab` & `/labs` (Cisco Packet Tracer SSH, IP Routing, Log Triage & Docker/PostgreSQL Labs)
  - `/ai-library` & `/book` (10 Verbatim Chapters, Full-Text Search, Bookmarks, 6 Python 3.12.8 Labs & Inline PDF Viewer)
  - `/experience` (Chronological Experience Matrix with Evidence Classifications)
  - `/certifications` & `/achievements` (Qualifications, Milestones & Interactive LinkedIn `Certifications.csv` Studio)
  - `/insights` & `/insights/:slug` (4 Technical Essays on AI Verification, Fault Isolation & Python Labs)
  - `/career` & `/cv` (Career & CV Centre with 4 Role-Specific CVs, Print View & Text-Only Mode)
  - `/contact` & `/hire` (Direct Contact & Structured Interview Invitation Builder)
- [x] **Legacy URL & Asset Compatibility**:
  - All existing URLs (`/work`, `/work/:slug`, `/book`, `/book/editions/:id`, `/cv`, `/cv/:versionId`, `/for/it-support`, `/for/cybersecurity`, `/for/ai`, `/hire`) resolve cleanly with zero broken links.
  - Book PDF (`/assets/books/the-foundations-of-modern-ai-dec-2026.pdf`, 14.3 MB, 157 numbered text pages / 170 PDF pages) is served directly with `Content-Type: application/pdf` headers in `/vercel.json`.
- [x] **Privacy & Evidence Guardrails**:
  - Private phone number (`07599 603408`) and home address are excluded from all public pages and public CV views.
  - Private Aareon-addressed source CV PDF is kept out of `/public/` until a generic public-safe PDF is approved.
  - Draft Stockport Post Office role (`exp-post-office-stockport-draft`) is kept `public: false` until official title and duties are confirmed.

---

## 2. Optional Future Owner Confirmations (When Ready)

1. **Stockport Post Office Role (`/src/content/work.ts`)**:
   - Confirm official job title, employer wording, and 1–2 public bullet points of duties, then change `public: false` to `public: true` on `exp-post-office-stockport-draft`.
2. **Public-Safe Certificate PDFs (`/public/assets/certificates/`)**:
   - When you have redacted, public-safe copies of your BTEC Triple Distinction (`DDD`) diploma certificate or Think Pacific Turing Scheme certificate, place them in `/public/assets/certificates/` and add an `evidenceLink` to the corresponding entry in `/src/content/work.ts`.
3. **Term-Time Availability Review (`/src/content/profile.ts`)**:
   - Review `availability.days` (`Wednesday–Sunday`) before `2027-03-01` (`1 March 2027`) when your next UCEN Manchester semester timetable is confirmed.
