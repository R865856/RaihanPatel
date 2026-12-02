# Launch Checklist & Owner Tracker — Raihan Patel

When you say **"Continue my website"**, AI Studio reads this file first and resumes from **Next single action**.

---

## Done

- **Brand & Art Direction ("The Checking Margin")**: Implemented vellum (`#F7F3E8`), ink (`#192D32`), deep teal (`#14545A`), and burnt copper (`#934825`) palette in `/src/index.css` with verified WCAG 2.2 AA/AAA contrast, `Spectral` + `Atkinson Hyperlegible Next` typography, and the inline SVG spine-and-endpoint mark (24 px and 16 px).
- **Homepage & Mobile-First Reading Order**: Built compact masthead (`Raihan Patel`, `Work`, `Book`, `CVs`, `Hire`), two-column desktop spread, flagship ink panel for PostForge AI, three plain-language employer routes, and experience index.
- **Book Reader (`/book`)**: Connected the supplied December 2026 PDF (*The Foundations of Modern AI*, 157 numbered text pages / 170 PDF pages total) at `/assets/books/the-foundations-of-modern-ai-dec-2026.pdf` with on-demand download/open and a faithful, verbatim reflowable HTML reading excerpt covering key chapters (*Disclaimer*, *A Reel, a question, and a book*, *Choose your route*, *Your first ten minutes with AI*, *Ask clearly. Check carefully.*, *Explain what you need*, *Improve an answer and keep control*, *Two notices disagree*, *From a conversation to a model*, *Lab 0*, and *Careers: make your evidence inspectable*).
- **Three Employer Routes (`/for/it-support`, `/for/cybersecurity`, `/for/ai`)**: Built shareable role views with tailored introductions, verified project examples, recommended CVs, and direct interview actions.
- **Work & Case Studies (`/work`, `/work/postforge-ai`, `/work/ey-smart-futures`, `/work/connectmuslim`, `/work/zoventrix`, `/work/ucen-cyber-labs`)**: Verified external links (`https://github.com/SalamCircle/postforge-ai`, `https://ecoglow1.netlify.app/`, `https://mealmind1.netlify.app/` all returned HTTP 200 on 2 December 2026).
- **CV Centre (`/cv`) & Direct Hiring Route (`/hire`)**: Created public role-specific HTML CV summaries (with print styles and legacy link redirection) and a no-login interview invitation builder at `/hire` using `patelraihan06@gmail.com` and confirmed `Wednesday–Sunday` availability. Moved the employer-addressed Aareon CV containing a private phone number out of `/public/` into `/private-sources/` so it is never exposed in the public build.

---

## Next single action

- **Page**: `/cv` (IT Support and Service Desk CV — `it-support-v2026-12`)
- **Exact thing to do**: Review the public HTML summary for the **IT Support & Service Desk CV** at `/cv/it-support-v2026-12` (derived from your supplied Aareon Support Analyst CV with the employer name and private phone number `07599 603408` removed) and tell me **"Approve the general IT Support CV for PDF download"** (or supply your preferred public PDF file).
- **How you can tell it worked**: The `"Download approved PDF"` button becomes active on `/cv` and `/cv/it-support-v2026-12` and downloads a public-safe PDF whose title matches `"Raihan Patel — IT Support & Service Desk CV"` with no private phone number or employer-specific addressing.

---

## Later

1. **Page**: `/work` (Education and certifications — LinkedIn Import)
   - **Exact thing to do**: On 2 December 2026, direct automated requests to `https://www.linkedin.com/in/raihan-patel-a6726332a/` returned HTTP 999 / LinkedIn's public sign-in authwall (`https://www.linkedin.com/authwall`), making **Licences & certifications** (and its "Show all" view), **Experience**, **Education**, **Projects**, **Skills**, **Honours and awards**, and **Volunteering** unreadable without sign-in. Supply screenshots or copied text from your LinkedIn **Licences & certifications** section (or the `Certifications.csv` file from your LinkedIn data export).
   - **How you can tell it worked**: Each approved certification appears under **Education and certifications** on `/work` and the relevant `/for/*` route with exact title, issuer, date, and verification status (`listed on LinkedIn` or `issuer verified`).

2. **Page**: `/work` (Experience Index — Post Office, Stockport, reported from September 2025)
   - **Exact thing to do**: Confirm your official job title, approved employer wording, and 1–2 public bullet points of duties for your Post Office work in Stockport (currently held in `/src/content/work.ts` with `public: false`).
   - **How you can tell it worked**: The Post Office entry becomes visible in the public Experience Index on `/` and `/work` and can be included in your customer-facing IT Support CV.

3. **Page**: `/hire` (Availability Hours)
   - **Exact thing to do**: Confirm whether you want specific hours (for example, `35–40 hours per week; working pattern subject to agreement`) displayed alongside your confirmed `Wednesday–Sunday` availability in `/src/content/profile.ts`.
   - **How you can tell it worked**: The confirmed hours appear in the availability panel on `/hire` and `/cv` alongside the review date.

4. **Page**: `/work` (Optional Public-Safe Assets & Milestones)
   - **Exact thing to do**: Supply any public-safe copies of your **Think Pacific (Bali, Turing Scheme)** certificate, **Accenture (2026)** work experience details, or confirmed stage/date evidence for hackathons (e.g. Meta hackathon selection) or fellowships (e.g. GovAI fellowship assessment stage).
   - **How you can tell it worked**: The corresponding entry on `/work` gains a checking-margin endpoint mark linking to the verified public-safe document or displays the exact confirmed stage and date.
