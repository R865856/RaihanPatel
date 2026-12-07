# RAIHAN PATEL — OWNER MAINTENANCE GUIDE (2026–2036)

**Master Brand**: `RAIHAN PATEL`  
**Creative Direction**: *The Evidence Line*  
**Internal Design Title**: *The Checking Margin*  
**Brand Philosophy**: *Learning with purpose. Building with intelligence. Verifying with evidence.*

---

## 1. Where Content Lives (Plain TypeScript Data Files)

You never need to edit React layout code to update your biography, projects, degree milestones, certifications, technical insights, book editions, or CVs. Every piece of content is stored in structured TypeScript files inside `/src/content/`:

1. **`/src/content/profile.ts`**:
   - Your headline, conversational introduction (`"Hi, I’m Raihan."`), five journey chapters (`2023–2026`), the five interactive stages of **The Evidence Line** (`Learning`, `Building`, `Testing`, `Verification`, `Publication`), your ten-year roadmap (`2026–2036`), and your term-time availability review date (`reviewByDate`).
2. **`/src/content/work.ts`**:
   - **`caseStudies`**: All five engineering case studies (`postforge-ai`, `ey-smart-futures`, `connectmuslim`, `ucen-cyber-labs`, `zoventrix`) and `postForgeShowcaseData`.
   - **`experienceTimeline`**: Your chronological experience entries, each with an `evidenceClassification` badge. Entries with `public: false` (such as the draft Stockport Post Office entry) stay completely off the public site until you confirm their wording and set `public: true`.
   - **`qualificationsAndCertifications`**: Your UCEN Manchester FdSc Cyber Security degree, Cisco Networking Academy labs, BTEC Level 3 Triple Distinction (`DDD`), and Think Pacific Turing Scheme record.
   - **`cyberLabExercises`**: Documented labs shown in the **Cybersecurity Lab** (`/cybersecurity-lab`).
   - **`insightsArticles`**: Technical essays shown in **Insights** (`/insights`).
3. **`/src/content/book.ts`**:
   - **`bookEditions`**: Metadata and PDF URL (`/assets/books/the-foundations-of-modern-ai-dec-2026.pdf`) for *The Foundations of Modern AI*.
   - **`bookExcerptChapters`**: The 10 word-for-word online chapters rendered in the reflowable reader.
   - **`pythonLabResources`**: The 6 standard-library Python 3.12.8 verification labs and their verified outputs.
4. **`/src/content/cvs.ts`**:
   - **`cvLibrary`**: Your 4 active role-specific CVs (`it-support-v2026-12`, `cybersecurity-v2026-12`, `apprenticeships-v2026-12`, `ai-technology-v2026-12`) plus archived versions for permanent URL stability.

---

## 2. How to Import Certificates from a LinkedIn Data Export

Because LinkedIn blocks unauthenticated scraping, this website uses an honest, owner-verified workflow:

1. Request your official data archive from LinkedIn (**Settings & Privacy → Data Privacy → Get a copy of your data → Certifications**).
2. Open `Certifications.csv` and visit `/certifications` on your website.
3. Paste the CSV rows into the **LinkedIn `Certifications.csv` Import & TypeScript Generator Studio** to preview the parsed and deduplicated records.
4. Copy the verified details into `qualificationsAndCertifications` in `/src/content/work.ts` and place any public-safe certificate PDFs in `/public/assets/certificates/`.

---

## 3. How to Add a New Book Edition or Archive an Old CV

- **Adding a 2027+ Book Edition**:
  1. Place the new PDF in `/public/assets/books/`.
  2. Add a new entry to `bookEditions` in `/src/content/book.ts` with `current: true`, and set `current: false` on the `dec-2026` edition.
  3. The December 2026 edition will remain permanently accessible at `/book/editions/dec-2026`.
- **Archiving an Older CV Version**:
  1. In `/src/content/cvs.ts`, duplicate the CV object, give the new version its new ID (e.g. `cybersecurity-v2027-06`), and mark the old version `archived: true`.
  2. Anyone visiting the older `/cv/cybersecurity-v2026-12` URL will still see the historical CV along with a banner linking to your newest version.

---

## 4. Verification & Regression Command

Before deploying any update to Vercel or Cloudflare Pages, run:

```bash
npx tsx --test src/utils/portfolio.test.ts
npm run build
```
