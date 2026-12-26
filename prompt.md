# Master Build Prompt — Institutional Investment Adviser Website (`IA-2`)

> **How to use:** Paste this prompt into Antigravity (with Figma MCP / Web / Codebase tools enabled). Optionally replace the brand & SEBI block at the bottom with your own registration details before running.

---

## Prompt

Build a **multi-page, ultra-responsive, institutional-grade Investment Adviser (IA) website** inside the `IA-2/` folder using all available Antigravity resources (Figma MCP for design system/component specs if connected, local `example/` folder screenshots for domain content & SEBI IA Master Circular structure, and `https://kalphora.com/` as a structural reference for multi-desk clarity and investor education).

### 1. Strict Visual & Anti-AI Aesthetic Rules
- **NO AI-looking color palettes:** Strictly **ZERO gold, amber, yellow-gold, neon cyan, purple-indigo gradients, or glowing glassmorphism**.
- **Color Direction (Sovereign Alabaster & Obsidian Pine):**
  - **Light Mode (Default):** Warm Alabaster canvas (`#F6F5F1`), Pure Chalk cards (`#FFFFFF`), Soft Stone panels (`#ECEAE3`), Deep Obsidian Pine primary (`#0E2923`), Muted Sage-Jade secondary (`#1F5E4E`), Oxblood Crimson alerts (`#9E2A2B`), and Deep Ink Charcoal text (`#141716`).
  - **Dark Mode (Toggleable):** Deep Charcoal-Moss canvas (`#0B0F0E`), Elevated Pine-Slate surfaces (`#121816`), Crisp Sage-Mint highlights (`#6EE7B7` / `#52B788` muted), Warm Chalk CTAs (`#F2F0EA`).
- **Typography:** Editorial Serif (`Instrument Serif`) for display headlines + Geometric Sans (`Plus Jakarta Sans`) for UI & body + Monospace (`IBM Plex Mono`, `tabular-nums`) for all financial numbers, fee caps, CAGRs, and SEBI registration IDs.
- **Anti-Repetition:** Do **NOT** reuse any brand name, layout, color palette, or copy from `RA/`, `RA-2/`, or `IA/`.

### 2. Bulletproof Responsiveness (Zero Clipping on Any Screen)
- Must render cleanly at **`320px`, `375px`, `480px`, `768px`, `1024px`, `1280px`, `1440px`, and `1920px+`**.
- **Header & Top Bar Anti-Clipping:**
  - Never let the top regulatory bar or navbar pills clip off the left or right edges on `1024px–1280px` laptops or mobile screens.
  - Use `overflow-x: clip`, `min-width: 0` on all flex/grid children, fluid `clamp()` typography, and an accessible slide-over mobile navigation drawer below `1024px`.
  - Include `A- / A / A+` font-scale accessibility controls and `Light / Dark` theme toggle that persist across pages.

### 3. Multi-Page Architecture & Rich Content Requirements
Every page must have **substantial, deep, realistic financial-advisory content** (no sparse 2-card pages) and a **distinct layout rhythm**:
1. **`index.html` (Overview & Fiduciary Thesis):**
   - Live SEBI Monthly Investor Complaints strip (wrapping cleanly on all screens).
   - Asymmetric editorial hero with interactive **Portfolio Risk & Fee-Drag Preview** card (no generic stock villa photos).
   - 4-pillar diagnostic strip (Cash Flow, Goal Architecture, Portfolio Overlap, Execution Roadmap).
   - Interactive **Wealth Compounding & Fee-Drag Simulator** (Regular Mutual Fund vs. Direct Plan Fiduciary Advisory).
   - Fiduciary Charter comparison table (Fee-Only SEBI IA vs. Commission-Driven Distributor).
   - Client Mandate Profiles (Salaried Tech/Exec, Business Owners, Pre-Retirees, NRI Repatriation).
   - Full SEBI IA Master Circular (Feb 2026) footer & statutory disclosures.
2. **`advisory.html` (Mandates, Fee Structure & Calculators):**
   - Fixed-Fee vs. AUA-Capped (2.5% SEBI ceiling) transparent pricing matrix with interactive **SEBI Fee-Cap Estimator**.
   - Detailed deliverables per mandate (Cash-Flow Audit, Tax-Loss Harvesting, Asset Allocation IPS, Quarterly Rebalancing).
   - Sample Deliverable Preview (anonymized Investment Policy Statement & Asset Allocation blueprint).
   - Onboarding & Engagement Scope FAQ accordion.
3. **`methodology.html` (Investment Framework & 6-Stage Process):**
   - 6-stage chronological Fiduciary Process with realistic timelines (Day 1 to Day 30+ ongoing review).
   - Core-Satellite Portfolio Architecture visual breakdown (Core Index/Flexi, Debt/Liquid Ladder, Tactical Satellite, Gold/International Hedge).
   - Risk Profiling Matrix (Conservative, Balanced, Growth, Aggressive) with drawdown tolerance & equity bands.
   - Behavioral Guardrails & Rebalancing Triggers table.
4. **`insights.html` (Research Briefs & Investor Academy):**
   - Filterable & searchable Research Briefs / Market Notes (Equity Valuation, Fixed Income Yields, Tax Structuring, Behavioral Finance) with expandable full-read modal/drawer.
   - Structured Investor Curriculum Modules (inspired by Kalphora's education clarity, tailored for long-term wealth builders).
   - Interactive **Asset Allocation & Emergency Runway Quick-Check**.
5. **`compliance.html` (SEBI Disclosures, Investor Charter & Complaints Ledger):**
   - Complete Paragraph 1(xvii) SEBI Master Circular for Investment Advisers (dated 06 Feb 2026) Registration Particulars table.
   - Interactive **Monthly & Annual Investor Complaints Trend Ledger** (Pending Start, Received, Resolved, Pending End, >3 Months, Avg Resolution Days).
   - Official Investor Charter (Rights & Responsibilities of Investors, Dos & Don'ts).
   - Escalation Matrix (Principal Officer -> Grievance Officer -> SEBI SCORES 2.0 -> SMART ODR).
   - Annual Compliance Audit & Conflict-of-Interest Disclosure statements.
6. **`enquiry.html` (Client Intake & Discovery Call):**
   - Multi-step / structured **Fiduciary Discovery Intake Form** (Goal Horizon, Investable Surplus, Current Portfolio Mix, Advisory Mode) with instant client-side validation & summary preview.
   - Direct Office Coordinates, Working Hours, and Pre-Call Preparation Checklist.

### 4. Documentation Deliverables (`.md` Files)
Create and maintain inside `IA-2/`:
- `prompt.md` — This master prompt.
- `design.md` — Color tokens, typography scale, spacing, anti-clipping responsive rules.
- `implementation.md` — Step-by-step build architecture, file map, and verification checklist.
- `content-and-compliance.md` — SEBI IA regulatory mapping, content inventory, and customization guide.

---

### Optional Brand & SEBI Block (Customize Anytime)
```text
Brand Name: Sankalp Fiduciary (Sankalp Wealth & Investment Advisory)
Principal Officer: Arvind Narayanan (NISM-Series-X-A & X-B)
SEBI Reg. No.: INA000038412 | Category: Individual — Investment Adviser
IAASB (BSE Ltd.) Membership: 2849 | Validity: Perpetual
Email: advisory@sankalpfiduciary.in | Grievance: grievance@sankalpfiduciary.in
Office: Level 4, Menon Chambers, MG Road, Kochi, Kerala — 682016
```
