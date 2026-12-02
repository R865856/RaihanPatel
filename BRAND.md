# Brand & Art Direction Guide — Raihan Patel ("The Checking Margin")

This private file records the visual identity, mark geometry, colour contrast verification, typography, spacing rules, and layout examples for **Raihan Patel**.

- **Public brand name**: `Raihan Patel` (used for the wordmark, homepage H1, CV headings, and book author credit).
- **Conversational name**: `Raihan` (used in conversational copy; About introduction opens with *"Hi, I’m Raihan."*).
- **Internal design title**: **The Checking Margin**. A reader uses a margin to understand a passage; a recruiter uses the same space to see how Raihan checked a result. This shared behaviour connects the book, technical projects, and CVs into one coherent body of work.

---

## 1. The Original Mark (Inline SVG)

Two parallel vertical strokes suggest a book spine; one short horizontal stroke steps out from the right spine and ends at a square point.
- It is an original editorial symbol drawn for this website. Never claim the symbol is registered or globally unique.
- **Usage rule**: Carry the shape into the layout only where it has a functional job: the endpoint sits beside a real page reference, test result, or verified evidence link, always accompanied by an explicit text label. A missing or unverified source gets no endpoint mark. In the text-only CV view, the link label alone carries the meaning.

### 24 × 24 Grid Specification (Beside Wordmark & Margin Endpoints)

```xml
<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" width="24" height="24" fill="none" aria-hidden="true">
  <!-- Two parallel vertical strokes: book spine -->
  <path d="M5 3.5V20.5M10 3.5V20.5" stroke="currentColor" stroke-width="2" stroke-linecap="square" />
  <!-- Horizontal checking stroke stepping out from right spine -->
  <path d="M10 12H16.5" stroke="#934825" stroke-width="2" stroke-linecap="square" />
  <!-- Square endpoint -->
  <rect x="16.5" y="10" width="4" height="4" fill="#934825" />
</svg>
```

### 16 × 16 Simplified Specification (Favicon & Compact Inline Endpoint)

```xml
<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 16 16" width="16" height="16" fill="none" aria-hidden="true">
  <path d="M3.5 2.5V13.5M7 2.5V13.5M7 8H11.5" stroke="#192D32" stroke-width="1.75" stroke-linecap="square" />
  <rect x="11" y="6.5" width="3" height="3" fill="#934825" />
</svg>
```

---

## 2. Colour Palette & Rendered Contrast Checks

All core colours are defined in `/src/index.css` and checked against WCAG 2.2 AA (4.5:1 normal text, 3:1 large text and UI components):

| Role | Token | Hex | Rendered Pairing & Verified Contrast Ratio |
| :--- | :--- | :--- | :--- |
| **Main Surface (Vellum)** | `--color-vellum` | `#F7F3E8` | Base background across pages and book reader |
| **Subtle Vellum Surface** | `--color-vellum-subtle` | `#EFE9D8` | Secondary editorial panels and table headers |
| **Primary Text (Ink)** | `--color-ink` | `#192D32` | `#192D32` on `#F7F3E8` = **12.5 : 1** (AAA); on `#EFE9D8` = **11.4 : 1** (AAA) |
| **Primary Action (Deep Teal)** | `--color-teal` | `#14545A` | `#FFFFFF` on `#14545A` = **8.3 : 1** (AAA); `#14545A` link text on `#F7F3E8` = **7.5 : 1** (AAA) |
| **Rules & Margin Marks (Burnt Copper)** | `--color-copper` | `#934825` | `#934825` on `#F7F3E8` = **5.4 : 1** (AA text & 3:1 UI marks) |
| **Light Copper on Ink** | `--color-copper-light` | `#D88B68` | `#D88B68` on `#192D32` (PostForge AI ink panel) = **5.3 : 1** (AA) |

---

## 3. Typography & Measure

- **Titles & Long-form Book Passages**: `Spectral` (Regular 400, SemiBold 600, Bold 700, Italic 400), with local fallbacks `Georgia, "Times New Roman", serif`.
- **Navigation, CVs, Labels & Controls**: `Atkinson Hyperlegible Next` / `Atkinson Hyperlegible`, with local fallbacks `-apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, sans-serif`.
- **Code & Tabular Evidence**: `IBM Plex Mono` with `font-variant-numeric: tabular-nums`.
- **Body Copy Starting Size**: `18px` (`1.125rem`) with `1.65` line-height.
- **Book Reading Measure**: `60–70ch` (`max-width: 65ch`), with user-adjustable text size controls (`18px`, `20px`, `22px`).
- **Corner Geometry**: Square corners (`0px`) on all editorial panels; gently rounded corners (`6px` / `0.375rem`) on interactive buttons.
- **Imagery Policy**: Objects, letterforms, and geometry only. No decorative stamps, stock portraits, robots, fake terminal windows, carousels, skill scores, or depictions of people, animals, or religious figures.

---

## 4. Three Usage Examples of "The Checking Margin"

### Example A — Book Pages (`/book`)
- **Main Column**: Reflowable chapter prose set in `Spectral` at a 60–70 character measure.
- **Checking Margin**: Displays the verified PDF page reference (e.g., `pp. 14–22 · Dec 2026 PDF`) and a concise chapter context note explaining what the reader is practising.
- **Reader Space Rule**: When a book section or passage does not have a useful checking note, the margin column collapses cleanly so the space is given back to the reader.

### Example B — Technical Case Studies (`/work/postforge-ai`, `/work`)
- **Main Column**: Structured around the five editorial questions (*What was the problem? What did I personally do? How did I check the outcome? What evidence can the visitor inspect? What would I improve?*).
- **Checking Margin**: Holds the SVG endpoint mark beside the verified evidence link (e.g., *"Inspect the public code"* linking to `https://github.com/SalamCircle/postforge-ai`, checked HTTP 200 on 2 December 2026) and summarizes how queued state, API response, and live publication differ. If a project has no public link (e.g., local Docker setup in ConnectMuslim), no endpoint mark is rendered.

### Example C — CV Pages (`/cv`)
- **Main Column**: Accessible, role-specific HTML CV summary with clear headings, dates, and experience bullets, plus a plain-text mode where link labels alone carry the meaning without SVG marks.
- **Checking Margin**: Shows the CV version ID, last updated date, target role focus, print action (`Print / Save as PDF`), and the genuine PDF download action (shown only when the PDF version is marked approved and public).
