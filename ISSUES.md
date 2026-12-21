# Portfolio Inspection Issues

Inspected `http://localhost:8080/` across desktop (`1280×800`), tablet (`796×812`), and mobile (`390×844`) viewports. No console or uncaught page errors were observed.

---

## 1. Broken Hero Portrait Image
- **Location:** Hero section (`<img alt="Nkumeh Favour Alozie.">`)
- **Details:** Image `src` points to `/__l5e/assets-v1/938e796d-243b-4168-9fdf-0209339747bb/alozie.png` (referenced in `src/assets/alozie.png.asset.json`), which is a Lovable-hosted asset not stored locally.
- **Impact:** Renders a broken-image icon and alt text over the dark portrait card.

## 2. Tablet Header Overlap (`796×812`)
- **Location:** Top sticky navigation bar
- **Details:** At intermediate tablet widths (`796px`), the desktop nav is active while the brand name wraps onto 2 lines, the `Contact` nav link touches/overlaps the Admin gear icon, and `Hire me` wraps onto 2 lines inside a tall pill (`58px` height).
- **Note:** Desktop (`1280×800`) and mobile (`390×844` hamburger menu) render cleanly.

## 3. Placeholder Links & Contact Email
- **Location:** Resume (`#resume`), Contact (`#contact`), and Footer
- **Details:**
  - `Download Resume` (Resume), `Schedule a meeting` (Contact), and `Download CV` (Contact) all use `href="#"` and jump back to the top of the page.
  - `Email me` (`mailto:favour.alozie@example.com`) and the Footer display the placeholder `example.com` email address.

## 4. Certification Year Badge Alignment
- **Location:** `06 — Certifications & Learning` (`#certs`)
- **Details:** On single-line certification titles (e.g., `Notion for Teams`), the year badge (`2025`) sits on the far right next to the title. When a title wraps onto 2 lines (e.g., `AI Productivity & Prompting`, `Project Management Foundations`, `Asana Workflow Specialist` at `796px`), the year badge wraps underneath the title above the issuer name.

## 5. Scroll-Reveal Timing & Static Cards
- **Location:** Multiple sections (`#expertise`, `#why`, `#skills`, `#projects`, `#blog`)
- **Details:**
  - Sections/cards start at `opacity: 0` (and skill rings at `0%`) until scrolled into view, which can briefly show blank areas or `0%` rings during fast scrolling or anchor jumps.
  - Anchor jumps to `#projects` or `#skills` can land slightly offset while scroll-reveal transitions settle.
  - `Featured Projects` (`#projects`) and `Insights` (`#blog`) cards are static display cards with no clickable links or detail modals.
