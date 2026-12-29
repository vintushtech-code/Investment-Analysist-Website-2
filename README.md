# vintushtech - Ongoing Audits & Compliance Software Demo

Interactive live software demonstration for **vintushtech** (`https://vintushtech.com/services/sebi-audit-compliance-software/`).

> Software designed to support annual RA and IA compliance workflows, Advertisement Code and BASL/RAASB checks, automated filing reminders, and structured compliance record-keeping systems (this is software, not a professional audit).

> **Demo Website -** This is a visual demonstration created by **vintushtech** (`https://vintushtech.com/`). All records, deadlines, pre-check IDs, and logs shown are illustrative sample data and should not be considered an official audit conclusion or regulatory advice.

---

## Core Interactive Pillars

1. **Annual Audits (`Annual RA & IA Compliance Workflows`)**
   - Filterable checklist (`All`, `RA Workflow`, `IA Workflow`, `Completed`, `Pending`).
   - Interactive `Simulate Evidence Upload (Demo)` and `Mark Verified` actions updating the Audit Readiness `%` bar live.
2. **Ad Code Checks (`Advertisement Code & BASL / RAASB Pre-Check Archive`)**
   - Live rule-based Ad Compliance Checker with `Compliant Webinar Ad` and `Non-Compliant "Guaranteed 25% Returns" WhatsApp Forward` presets.
   - Searchable BASL / RAASB pre-check archive table with clickable `View Archived Proof` modal.
3. **Automated Filing Reminders & Structured Records (`5-Year Record-Keeping Vault`)**
   - Upcoming SEBI monthly, quarterly, half-yearly (RAASB/IAASB), and annual audit deadlines with interactive `Email / WhatsApp Reminder Rule` preview toggles.
   - Filterable 5-year compliance vault with privacy-masked client IDs.
   - 1-click `Generate Audit Export Pack` modal previewing `01_Annual_Audit_Checklist`, `02_BASL_RAASB_Ad_Archive`, `03_KYC_MITC_Records`, and `04_Complaint_History` with real watermarked CSV and JSON downloads (`ILLUSTRATIVE DEMO DATA - VINTUSHTECH`).

---

## Local Preview

```bash
python -m http.server 8192 --directory .
```

Then open `http://127.0.0.1:8192/index.html`.

---

## Netlify Deployment

Zero-build static deployment configured via `netlify.toml`. Leave build command blank and set publish directory to `.`.

---

## Partner Clarification

`vintushtech` provides the ongoing compliance software while **KP RegTech** supports statutory annual audits and regulatory advisory (`https://www.kpregtech.com/services/`).
