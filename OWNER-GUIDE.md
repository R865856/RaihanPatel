# Owner Guide — Raihan Patel Portfolio ("The Checking Margin", 2026–2031)

This guide explains how to update your portfolio, CVs, book editions, availability, and qualifications between **December 2026 and December 2031** without learning a framework or commissioning a redesign.

---

## 1. Where Your Content Lives

All content is stored in human-readable files inside `/src/content/` and one stylesheet at `/src/index.css`:

1. **`/src/content/profile.ts`** — Your name, Manchester location, approved hiring email (`patelraihan06@gmail.com`), confirmed public availability (`Wednesday–Sunday`), availability review/expiry date, and optional footer links.
2. **`/src/content/work.ts`** — Your technical projects (PostForge AI, EY Smart Futures, ConnectMuslim, Zoventrix, UCEN Manchester labs), education, internships, work experience, and milestones.
3. **`/src/content/book.ts`** — *The Foundations of Modern AI* editions, verified table of contents, PDF file link, and the faithful HTML reading excerpt.
4. **`/src/content/cvs.ts`** — Your role-specific CVs (IT Support & Service Desk, Cybersecurity, Apprenticeships, AI & Technology), version history, archive flags, and PDF approval status.
5. **`/src/content/routes.ts`** — The three employer routes (`/for/it-support`, `/for/cybersecurity`, `/for/ai`) and which case studies and CV each route recommends.
6. **`/src/content/assets.ts`** — The Asset Register tracking public and private files, dates, verification status, and replacement history so older shared links keep working.
7. **`/src/index.css`** — Basic design values (vellum `#F7F3E8`, ink `#192D32`, deep teal `#14545A`, burnt copper `#934825`, `Spectral` and `Atkinson Hyperlegible Next` fonts).

---

## 2. Copy-and-Paste Prompts for AI Studio

Whenever you want to update the site, open this project in AI Studio and paste one of the prompts below:

### Add a New Project or Lab
> "Read `/OWNER-GUIDE.md` and `/src/content/work.ts`. Add a new project titled `[Project Title]` under the `[IT Support / Cybersecurity / AI]` route. The problem was `[1-2 sentences]`. What I personally did: `[bullet points]`. How I checked the outcome: `[how you verified it]`. Public evidence link: `[URL or 'none — local environment only']`. Keep all existing projects and URLs working."

### Approve or Replace a CV Version
> "Read `/OWNER-GUIDE.md`, `/src/content/cvs.ts` and `/src/content/assets.ts`. I am uploading a new public-safe CV PDF for `[Role Name]`. Save it to `/public/assets/cvs/[filename].pdf`, verify it contains no private phone number, home address or employer-only confidential details, set `pdfApproved: true` on the new version, make it the recommended CV for `[Role Name]`, and move the previous version to `archived: true` while keeping its old `/cv/[old-version-id]` link working."

### Publish a New Book Edition
> "Read `/OWNER-GUIDE.md`, `/src/content/book.ts` and `/src/content/assets.ts`. I am supplying a new edition of *The Foundations of Modern AI* dated `[Month Year]`. Verify the PDF title, page count and contents, add the new edition to `bookEditions` as the current edition at `/book`, and keep the December 2026 edition accessible at `/book/editions/dec-2026` so previously shared links still work."

### Change Your Availability or Target Roles
> "Read `/OWNER-GUIDE.md` and `/src/content/profile.ts`. Update my public availability to `[new days and confirmed hours]` and set the availability `reviewByDate` to `[new date 3–6 months ahead]`. Update my target roles list if needed."

### Move an Item into the Archive
> "Read `/OWNER-GUIDE.md` and `/src/content/work.ts`. Move `[Project or Experience ID]` to `archived: true` so it no longer appears on the main showcase, while keeping its direct URL `/work/[slug]` and archive listing accessible."

### Refresh Portfolio from LinkedIn
> "Refresh my portfolio from LinkedIn and show me what changed"

**How the LinkedIn refresh workflow works:**
1. When you run `"Refresh my portfolio from LinkedIn and show me what changed"`, the builder attempts to read `https://www.linkedin.com/in/raihan-patel-a6726332a/` (or inspects the screenshots / copied text / LinkedIn data export CSV files you attach if LinkedIn's public authwall blocks automated access).
2. It compares retrieved certifications, experience, education, and awards against `/src/content/work.ts` and deduplicates by **issuer + title + date**.
3. It records any additions, conflicts, or removals in the Owner Review List inside `/LAUNCH.md` with source links and the date checked — without overwriting your approved hiring email (`patelraihan06@gmail.com`) or availability.
4. You review the diff and say `"Approve the new LinkedIn entries"`, after which they appear under **Education and certifications** on the site.

---

## 3. Five-Year Maintenance Plan (2027–2031)

These are scheduled maintenance decisions, never predictions about your achievements:

- **2027** — Add verified labs, certificates, work samples, and early employer feedback. Check which evidence best supports each target role (`/for/it-support`, `/for/cybersecurity`, `/for/ai`).
- **2028** — Confirm your actual FdSc Cyber Security degree outcome and updated availability. Change `"studying"` or `"expected 2028"` in `/src/content/work.ts` and `/src/content/cvs.ts` only after you supply confirmation.
- **2029** — Allow professional case studies to move above student projects in `/src/content/work.ts` when you have permission to share them. Preserve early work (such as BTEC, EY Smart Futures, and early independent builds) in the archive so old links never break.
- **2030** — Support additional book editions or publications and revised specialist areas in `/src/content/book.ts` and `/src/content/routes.ts` without changing the main navigation (`Work`, `Book`, `CVs`, `Hire`).
- **2031 (Five-Year Review)** — Conduct a complete review covering:
  1. **Current professional title & strongest evidence**: Update `headline` and featured case study order in `/src/content/profile.ts` and `/src/content/work.ts`.
  2. **Current CVs & expired availability**: Archive outdated CVs in `/src/content/cvs.ts`; update `availability` and `reviewByDate` in `/src/content/profile.ts`.
  3. **Accessibility & browser compatibility**: Re-test keyboard focus, 200% zoom, mobile viewports (320px–1440px), and print styles (`@media print`).
  4. **Dependencies, hosting costs, backups & domain ownership**: Check `package.json`, renew domain registration, and store an offline `.zip` + GitHub backup of the repository and `/public/assets/`.

---

## 4. Yearly Review Checklist

Run through this checklist once every year (or at each semester change):

- [ ] Is the availability statement in `/src/content/profile.ts` current, and is `reviewByDate` set to a future date?
- [ ] Does every external link in `/src/content/assets.ts` (GitHub repository, Netlify demos, certificate verifications) still return HTTP 200?
- [ ] Do the recommended CVs at `/cv` match your current qualifications and exclude private phone numbers, home addresses, and referee details?
- [ ] Are any private source PDFs stored safely in `/private-sources/` (outside `/public/` and `/dist/`)?
- [ ] Does `npm run build` succeed cleanly with zero broken links?

---

## 5. Exporting, Rebuilding, Restoring & Migrating Hosts

This site is a static-compatible React + TypeScript application built with Vite. It requires **no Gemini API key, no paid AI calls, no database, no analytics service, and no backend login**.

### Build & Output Settings
- **Install dependencies**: `npm install`
- **Run local preview**: `npm run dev` (starts on port 3000)
- **Run verification tests**: `npx --yes tsx --test src/utils/portfolio.test.ts`
- **Production build command**: `npm run build`
- **Build output folder**: `dist/`

### How to Export to GitHub and Migrate Hosts While Keeping URLs
1. Export or push the project repository to GitHub. Ensure `/private-sources/` remains listed in `.gitignore` so private source CVs are never pushed to a public repository.
2. Connect the repository to any static host (Cloudflare Pages, Netlify, Vercel, or GitHub Pages) with:
   - **Build command**: `npm run build`
   - **Publish directory**: `dist`
3. Configure single-page application (SPA) fallback routing so direct visits and refreshes on `/book`, `/work/postforge-ai`, `/cv`, `/hire`, and `/for/it-support` serve `/index.html` (a `_redirects` file is already included in `/public/_redirects`).
4. Point your custom domain's DNS (`A` / `CNAME` records) to the new host. Because all internal links use relative paths (`/book`, `/work/postforge-ai`, `/cv`, `/hire`), every shared link continues to work without changes.
