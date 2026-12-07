# Brand Specification — Raihan Patel ("The Evidence Line", 2026–2036)

## 1. Master Brand & Philosophy
- **Master Brand**: **RAIHAN PATEL**
- **Creative Direction**: **The Evidence Line** (incorporating *The Checking Margin* editorial annotation system)
- **Brand Philosophy**: *Learning with purpose. Building with intelligence. Verifying with evidence.*
- **Primary Positioning**: Cybersecurity Student · Founder of PostForge AI · Author of *The Foundations of Modern AI*
- **Voice**: UK English throughout. Straightforward, curious, and specific. Object-only visual geometry—never depictions of people, animals, or religious figures.

---

## 2. Custom RP Monogram & Evidence Line Mark
- **RP Monogram (`RpMonogram` in `/src/components/BrandMark.tsx` & `/public/favicon.svg`)**:
  - Combines the `R` (Parchment `#E8DCC3`) and `P` (Copper `#C38B52`) stems inside a precision Midnight (`#0B1117`) frame, joined by a horizontal Intelligence Teal (`#39D6B4`) Evidence Line terminating at a square verification node.
- **The Evidence Line Endpoint (`EndpointGraphic` & `CheckingEndpointLink`)**:
  - Two parallel vertical strokes suggest a book spine; one short horizontal stroke steps out from the right spine and ends at a square point.
  - Sits only beside a real page reference, test result, or verified evidence link. Missing sources receive no endpoint mark. In the text-only CV (`?format=text`), the link label alone carries the meaning.
  - Never claimed to be a registered trademark or globally unique.

---

## 3. Colour System & Verified Contrast Ratios

| Token | Hex | Role | Verified Foreground / Contrast |
| --- | --- | --- | --- |
| **Midnight** | `#0B1117` | Primary brand canvas & technical code surfaces | `#E8DCC3` Parchment text (`12.8:1` AAA) & `#39D6B4` Intelligence Teal (`10.8:1` AAA) |
| **Intelligence Teal** | `#39D6B4` | Primary interactive actions, active Evidence Line nodes & highlights | `#0B1117` Midnight text on Teal buttons (`10.8:1` AAA) |
| **Parchment** | `#E8DCC3` / `#F4EFE3` | Long-form reading cards, book excerpts & A4 printable CV surfaces | `#0B1117` Midnight ink text (`13.6:1` AAA) |
| **Copper** | `#C38B52` / `#935825` | Precision structural rules, margin borders & metadata kickers | `#C38B52` on `#0B1117` (`6.7:1` AA) / `#935825` on `#F4EFE3` (`5.3:1` AA) |

---

## 4. Typography & Golden Ratio Proportions ($\varphi = 1.618$)
- **Editorial Serif (`Spectral`)**: Used for `h1`–`h3` headings and long-form book chapters (`60–70ch` measure).
- **UI & Accessibility Sans (`Atkinson Hyperlegible Next`)**: Used for navigation, CVs, labels, forms, and interactive controls (`18px` base body size).
- **Technical Monospace (`IBM Plex Mono`)**: Used for verification logs, hashes, CLI output, and Python 3.12.8 labs.
- **Golden Ratio Grid (`.golden-grid`)**: Desktop two-column spreads use a `1.618fr : 1fr` (`61.8% / 38.2%`) proportion between primary narrative and verification margin panels.
