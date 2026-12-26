# Implementation Plan (`implementation.md`)

## 1. Architecture Overview
`IA-2/` is built as a zero-dependency, static-ready, multi-page web application using semantic HTML5, modular CSS custom properties (`tokens.css` + `main.css`), centralized configuration (`config/site.config.js`), and progressive-enhancement ES6 modules (`scripts/app.js`).

## 2. File Map
- `IA-2/prompt.md` — Master prompt for Antigravity + Figma MCP + `example/` + `kalphora.com` reference.
- `IA-2/design.md` — Sovereign Alabaster & Obsidian Pine design tokens, typography, and responsive rules.
- `IA-2/implementation.md` — This architecture & verification guide.
- `IA-2/content-and-compliance.md` — SEBI IA Master Circular (Feb 2026) mapping and page-by-page content inventory.
- `IA-2/config/site.config.js` — Single source of truth for brand details, SEBI registration, complaints data, advisory mandates, research briefs, and FAQs.
- `IA-2/styles/tokens.css` — Light/Dark CSS variables, font stacks, spacing, and elevation tokens.
- `IA-2/styles/main.css` — Responsive grid system, anti-clipping header/drawer, interactive calculators, tables, cards, and print/accessibility rules.
- `IA-2/scripts/app.js` — Theme switcher, `A-/A/A+` font scaler, mobile drawer, SEBI fee-cap calculator, compounding fee-drag simulator, research brief filter/modal, risk-allocation checker, and multi-step enquiry intake.
- `IA-2/index.html` — Overview, Fiduciary Thesis, Fee-Drag Simulator, Client Profiles.
- `IA-2/advisory.html` — Advisory Mandates, SEBI Fee-Cap Estimator, Sample IPS Deliverable, FAQs.
- `IA-2/methodology.html` — 6-Stage Fiduciary Process, Core-Satellite Architecture, Risk Matrix, Rebalancing Rules.
- `IA-2/insights.html` — Filterable Research Briefs, Investor Curriculum, Emergency & Allocation Quick-Check.
- `IA-2/compliance.html` — Paragraph 1(xvii) SEBI Registration Table, Monthly Complaints Ledger, Investor Charter, Escalation Matrix.
- `IA-2/enquiry.html` — Structured Fiduciary Discovery Intake Form & Office Coordinates.

## 3. Step-by-Step Build & Verification Checklist
1. **Tokens & Layout Foundation:** Verify `tokens.css` and `main.css` enforce `overflow-x: clip`, `min-width: 0`, and fluid `clamp()` spacing.
2. **Central Config & Interactivity:** Populate `site.config.js` with rich, realistic SEBI IA data and wire `app.js` for all interactive widgets.
3. **Multi-Page HTML Build:** Author all 6 pages with distinct layouts and deep, non-repetitive content.
4. **Responsive & Functional Audit:** Test locally via HTTP server across `375px`, `768px`, `1024px`, and `1440px` viewports; verify zero horizontal overflow, active nav states, theme persistence, and interactive calculators.
