# Sankalp Fiduciary — SEBI Registered Investment Adviser Website (`IA-2`)

A multi-page, zero-dependency, responsive web application for **Sankalp Fiduciary** (`Sankalp Wealth & Investment Advisory`), an independent fee-only SEBI Registered Investment Adviser (`INA000038412`, IAASB BSE Membership `2849`).

---

## Aesthetic & Responsive Engineering
- **Sovereign Alabaster & Obsidian Pine Palette:** Warm Alabaster (`#F6F5F1`), Deep Obsidian Pine (`#0E2923`), Sage-Jade (`#1F5E4E`), and Oxblood Crimson (`#9E2A2B`) with a persistent Dark Mode (`#0B0F0E`) and `A- / A / A+` font-scale accessibility controls.
- **Zero Horizontal Clipping (`320px` – `1920px+`):** Built with `overflow-x: clip`, `min-width: 0` grid/flex safety, wrapping SEBI monthly complaints ticker, adaptive desktop header, and a slide-over mobile navigation drawer below `1024px`.
- **Typography:** `Instrument Serif` (display) + `Plus Jakarta Sans` (UI/body) + `IBM Plex Mono` (`tabular-nums` for INR figures, CAGRs, and SEBI registration IDs).

---

## Multi-Page Architecture

| Page | Purpose & Interactive Features |
| :--- | :--- |
| [`index.html`](index.html) | Fiduciary thesis, **15-Year Commission Drag Simulator**, 4 Diagnostic Pillars, Fee-Only vs. Commission Distributor table, and 4 Client Archetypes. |
| [`advisory.html`](advisory.html) | 3 Advisory Mandates, **SEBI Statutory Fee-Cap Estimator** (Fixed Fee vs. 2.5% AUA ceiling), Sample Investment Policy Statement (IPS), and 6-item FAQ Accordion. |
| [`methodology.html`](methodology.html) | 6-Stage Fiduciary Protocol (Day 1 to Ongoing), 4-Tier Risk Calibration Matrix, and Governance Exclusion Rules. |
| [`insights.html`](insights.html) | Filterable 6-Brief Research Library with full-text reader modal, 4-Module Investor Curriculum, and **Emergency Runway & Equity Band Quick-Check**. |
| [`compliance.html`](compliance.html) | Paragraph 1(xvii) SEBI Master Circular (06 Feb 2026) Registration Particulars, 6-Month Investor Complaints Ledger, SEBI Investor Charter, and 3-Level Escalation Matrix. |
| [`enquiry.html`](enquiry.html) | Structured Fiduciary Discovery Intake Form with live brief summary, Kochi Office Coordinates, and Pre-Call Checklist. |

---

## Documentation Files
- [`prompt.md`](prompt.md) — Reusable master build prompt.
- [`design.md`](design.md) — Design system tokens, typography scale, and responsive rules.
- [`implementation.md`](implementation.md) — File map and verification checklist.
- [`content-and-compliance.md`](content-and-compliance.md) — SEBI IA Master Circular mapping and content inventory.

---

## One-Step Netlify Deploy
This repository is pre-configured for **zero-build, one-step Netlify deployment**:
1. In Netlify, choose **Add new site -> Import an existing project -> GitHub**.
2. Select `vintushtech-code/Investment-Analysist-Website-2`.
3. Leave **Build command** blank and **Publish directory** as `.` (auto-detected via [`netlify.toml`](netlify.toml)).
4. Click **Deploy site**.

Includes:
- [`netlify.toml`](netlify.toml) — Clean URL rewrites (`/advisory`, `/methodology`, `/insights`, `/compliance`, `/enquiry`), security headers, and asset caching.
- [`404.html`](404.html) — Branded fallback page.
- **Netlify Forms** — Enabled on `enquiry.html` (`data-netlify="true"`).

## Local Preview

```bash
python -m http.server 8192 --directory .
```

Then open `http://127.0.0.1:8192/index.html`.

---

## Customization
Edit [`config/site.config.js`](config/site.config.js) to update the registered name, SEBI registration number, IAASB membership, contact details, monthly complaints ledger, research briefs, or FAQs across all 6 pages simultaneously.
