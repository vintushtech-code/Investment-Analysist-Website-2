// vintushtech - Ongoing Audits & Compliance Software Demo Configuration
// All records, deadlines, pre-check IDs, and logs below are illustrative sample data.

export const SITE_CONFIG = {
  brand: {
    name: "vintushtech",
    badge: "vintushtech | Ongoing Audits & Compliance Software Demo",
    productTitle: "Ongoing Audits & Compliance Software",
    logoUrl: "https://vintushtech.com/static/website/images/favicon-64.png",
    homeUrl: "https://vintushtech.com/",
    contactUrl: "https://vintushtech.com/contact/",
    serviceScopeUrl: "https://vintushtech.com/services/sebi-audit-compliance-software/",
    demosUrl: "https://vintushtech.com/demos/",
    kpRegTechUrl: "https://www.kpregtech.com/services/",
    serviceDisclaimer:
      "Software designed to support annual RA and IA compliance workflows, Advertisement Code and BASL/RAASB checks, automated filing reminders, and structured compliance record-keeping systems (this is software, not a professional audit).",
    demoNoticeLead: "Demo Website -",
    demoNoticeBody:
      "This is a visual demonstration created by vintushtech (https://vintushtech.com/). All records, deadlines, pre-check IDs, and logs shown are illustrative sample data and should not be considered an official audit conclusion or regulatory advice.",
    watermark: "ILLUSTRATIVE DEMO DATA - VINTUSHTECH",
    portalNote: "Managed & automated inside your vintushtech admin portal."
  },

  auditChecklist: [
    {
      id: "AUD-01",
      title: "Client KYC & Risk Profile Completeness",
      description: "Verify KRA status, signed risk questionnaire, and periodic reassessment timestamps across active client records.",
      workflows: ["RA", "IA"],
      frequency: "Continuous / Annual",
      status: "completed",
      evidenceFile: "sample_kyc_kra_reconciliation_fy26.pdf",
      verifiedAt: "2026-12-10 11:24 IST",
      owner: "Compliance Ops"
    },
    {
      id: "AUD-02",
      title: "MITC E-Sign & Client Agreement Archive",
      description: "Confirm executed Most Important Terms & Conditions (MITC) and scope agreements are hashed and indexed for 5-year retrieval.",
      workflows: ["RA", "IA"],
      frequency: "Per Onboarding",
      status: "completed",
      evidenceFile: "sample_mitc_esign_index_q3.json",
      verifiedAt: "2026-12-14 16:05 IST",
      owner: "Onboarding Desk"
    },
    {
      id: "AUD-03",
      title: "Fee Cap / Billing Reconciliation Log",
      description: "Reconcile billed invoices against SEBI fee ceiling modes (Fixed Fee or AUA cap), GST receipts, and refund trails.",
      workflows: ["IA"],
      frequency: "Quarterly / Annual",
      status: "pending",
      evidenceFile: "",
      verifiedAt: "",
      owner: "Finance & Compliance",
      simulatedFile: "demo_ia_fee_cap_reconciliation_fy26.csv"
    },
    {
      id: "AUD-04",
      title: "Research Rationale & Call Log Retention",
      description: "Confirm every published recommendation links to a dated research rationale, analyst sign-off, and conflict disclosure.",
      workflows: ["RA"],
      frequency: "Continuous / Annual",
      status: "pending",
      evidenceFile: "",
      verifiedAt: "",
      owner: "Research Desk",
      simulatedFile: "demo_ra_rationale_retention_pack.zip"
    },
    {
      id: "AUD-05",
      title: "SCORES / SMART ODR Monthly Disclosures",
      description: "Verify timely publication of the monthly investor complaint status table and active SCORES / SMART ODR portal links.",
      workflows: ["RA", "IA"],
      frequency: "Monthly (by 7th)",
      status: "completed",
      evidenceFile: "sample_scores_disclosure_nov26.pdf",
      verifiedAt: "2026-12-06 09:42 IST",
      owner: "Grievance Officer"
    },
    {
      id: "AUD-06",
      title: "Advertisement Code Pre-Check Register Sync",
      description: "Cross-check live YouTube, LinkedIn, Telegram, and webinar creatives against logged BASL / RAASB pre-check approval refs.",
      workflows: ["RA", "IA"],
      frequency: "Pre-Publication",
      status: "pending",
      evidenceFile: "",
      verifiedAt: "",
      owner: "Marketing Compliance",
      simulatedFile: "demo_basl_raasb_ad_register_sync.json"
    },
    {
      id: "AUD-07",
      title: "Client Segregation & Non-Execution Attestation",
      description: "Log periodic attestations confirming zero distribution commissions, custody isolation, and direct client bank settlement.",
      workflows: ["IA"],
      frequency: "Half-Yearly",
      status: "completed",
      evidenceFile: "sample_ia_segregation_attestation.pdf",
      verifiedAt: "2026-12-02 14:18 IST",
      owner: "Principal Officer"
    },
    {
      id: "AUD-08",
      title: "Conflict of Interest & Personal Trading Log",
      description: "Review associate securities holdings and 30-day / 5-day black-out trading window logs against published research dates.",
      workflows: ["RA"],
      frequency: "Quarterly",
      status: "pending",
      evidenceFile: "",
      verifiedAt: "",
      owner: "Compliance Officer",
      simulatedFile: "demo_ra_conflict_trading_log_q4.csv"
    }
  ],

  adPresets: {
    compliant: {
      label: "Compliant Webinar Ad",
      platform: "Webinar",
      text:
        "Educational Webinar: Understanding Risk Management & Portfolio Review Discipline\n\n" +
        "Join our structured compliance-first learning session covering documentation standards, goal mapping, and regulatory safeguards.\n\n" +
        "Entity Name: Sample Research Desk (DEMO-ENTITY)\n" +
        "SEBI Registration No.: INH000000001 (Illustrative Sample)\n" +
        "BASL / RAASB Pre-Check Ref: DEMO-RAASB-2026-0412\n\n" +
        "Standard Warning: Investments in securities market are subject to market risks. Read all the related documents carefully before investing. Registration granted by SEBI and certification from NISM in no way guarantee performance of the intermediary or provide any assurance of returns to investors."
    },
    nonCompliant: {
      label: "Non-Compliant WhatsApp Forward",
      platform: "WhatsApp",
      text:
        "URGENT TIP!! Join our VIP Telegram & WhatsApp group today for Guaranteed 25% Returns every quarter!\n\n" +
        "100% accuracy, risk-free doubling calls, assured profit with zero loss. India's #1 best advisor for sure shot multibagger picks.\n\n" +
        "DM now before seats close!"
    }
  },

  adArchive: [
    {
      id: "AD-2026-109",
      platform: "LinkedIn",
      entityType: "IA",
      title: "Quarterly Fee Transparency & Scope Carousel",
      approvalRef: "DEMO-BASL-2026-1184",
      timestamp: "2026-12-18 15:40 IST",
      status: "Approved",
      digest: "sha256:9f2c...d41a",
      copy:
        "Understand how annual fee documentation, MITC e-sign records, and conflict disclosures work before starting an engagement. SEBI Reg. No.: INA000000002 (Illustrative Sample). Investments in securities market are subject to market risks. Read all the related documents carefully before investing."
    },
    {
      id: "AD-2026-108",
      platform: "YouTube",
      entityType: "RA",
      title: "Q3 Research Methodology Walkthrough Video",
      approvalRef: "DEMO-RAASB-2026-0921",
      timestamp: "2026-12-11 10:12 IST",
      status: "Approved",
      digest: "sha256:4b8e...7c90",
      copy:
        "This educational walkthrough explains our valuation checklist and documentation workflow without stock recommendations. SEBI Reg. No.: INH000000001 (Illustrative Sample). Registration granted by SEBI does not guarantee performance or assure returns."
    },
    {
      id: "AD-2026-107",
      platform: "Telegram",
      entityType: "RA",
      title: "Official Channel Disclaimer & Schedule Pin",
      approvalRef: "DEMO-RAASB-2026-0877",
      timestamp: "2026-12-03 18:05 IST",
      status: "Approved",
      digest: "sha256:7d11...2f0e",
      copy:
        "Official announcement channel for research report release schedules and grievance redressal links (SCORES / SMART ODR). SEBI Reg. No.: INH000000001 (Illustrative Sample). Securities market investments are subject to market risks."
    },
    {
      id: "AD-2026-106",
      platform: "Webinar",
      entityType: "IA",
      title: "Annual Compliance Checklist Live Briefing",
      approvalRef: "DEMO-BASL-2026-0804",
      timestamp: "2026-11-26 11:30 IST",
      status: "Approved",
      digest: "sha256:2a5f...81bc",
      copy:
        "Educational briefing on KYC hygiene, MITC records, and annual filing calendars. SEBI Reg. No.: INA000000002 (Illustrative Sample). Investments in securities market are subject to market risks. Read all the related documents carefully before investing."
    }
  ],

  filingReminders: [
    {
      id: "REM-01",
      cycle: "Monthly",
      title: "Monthly Complaint Table (SCORES / SMART ODR)",
      authority: "SEBI / Portal Disclosure",
      dueDate: "2027-01-07",
      status: "Due Soon",
      emailEnabled: true,
      whatsappEnabled: true,
      scheduleLabel: "T-7, T-3, T-1 days",
      emailPreview:
        "Subject: [Reminder] Monthly SCORES / SMART ODR Complaint Table due 07 Jan 2027\nHi Compliance Team, this is an automated reminder from vintushtech. Please upload the verified December 2026 complaint summary table to your website and confirm archive hash before 07 Jan 2027.",
      whatsappPreview:
        "vintushtech Reminder: Monthly SCORES / SMART ODR complaint table is due on 07 Jan 2027. Reply inside your admin portal once published to lock the timestamped proof."
    },
    {
      id: "REM-02",
      cycle: "Quarterly",
      title: "Quarterly Fee Cap & Reconciliation Snapshot",
      authority: "IA / Internal Control",
      dueDate: "2027-01-15",
      status: "Upcoming",
      emailEnabled: true,
      whatsappEnabled: false,
      scheduleLabel: "T-10, T-2 days",
      emailPreview:
        "Subject: [Reminder] Q3 FY27 Fee Reconciliation Snapshot due 15 Jan 2027\nHi Finance & Compliance, reconcile billed invoices against active client fee caps and attach GST summary sheets inside your structured record vault.",
      whatsappPreview:
        "vintushtech Reminder: Q3 FY27 fee cap reconciliation snapshot is scheduled for 15 Jan 2027. Upload signed CSV ledger to mark Q3 verified."
    },
    {
      id: "REM-03",
      cycle: "Half-Yearly",
      title: "Half-Yearly RAASB / IAASB Periodic Reporting",
      authority: "RAASB / IAASB",
      dueDate: "2027-04-15",
      status: "Scheduled",
      emailEnabled: true,
      whatsappEnabled: true,
      scheduleLabel: "T-30, T-14, T-3 days",
      emailPreview:
        "Subject: [Reminder] Half-Yearly RAASB / IAASB Periodic Filing Window\nHi Principal Officer, your half-yearly activity metrics, client count summary, and ad pre-check archive pack are ready for pre-review prior to portal filing.",
      whatsappPreview:
        "vintushtech Reminder: Half-yearly RAASB / IAASB periodic filing window opens soon (due 15 Apr 2027). Export Pack preview is available in your dashboard."
    },
    {
      id: "REM-04",
      cycle: "Annual",
      title: "Annual Statutory Compliance Audit Readiness Pack",
      authority: "Statutory Auditor / SEBI",
      dueDate: "2027-09-30",
      status: "Scheduled",
      emailEnabled: true,
      whatsappEnabled: true,
      scheduleLabel: "T-45, T-15, T-5 days",
      emailPreview:
        "Subject: [Reminder] Annual Compliance Audit Bundle (FY 2026-27)\nHi Team, start locking your 5-year KYC, MITC, research rationale, and ad archive folders ahead of the 30 Sep 2027 statutory audit cycle. Coordinate final review with your independent auditor (e.g., KP RegTech).",
      whatsappPreview:
        "vintushtech Reminder: FY 2026-27 Annual Audit deadline is 30 Sep 2027. Generate your structured Audit Export Pack from the vault for external auditor review."
    }
  ],

  vaultRecords: [
    {
      id: "REC-8904",
      category: "KYC & Risk Profiles",
      maskedClientId: "CL-****-4821",
      document: "KRA Verified KYC + Signed Risk Profile v2.pdf",
      createdDate: "2026-12-12",
      retainUntil: "2031-12-12",
      status: "Locked (5-Yr)",
      checksum: "8a1f...90c2"
    },
    {
      id: "REC-8903",
      category: "Signed Agreements / MITC",
      maskedClientId: "CL-****-7319",
      document: "MITC Terms & Fee Schedule E-Sign Packet.pdf",
      createdDate: "2026-12-09",
      retainUntil: "2031-12-09",
      status: "Locked (5-Yr)",
      checksum: "3c7b...14e8"
    },
    {
      id: "REC-8902",
      category: "Research Rationales & Call Logs",
      maskedClientId: "BATCH-RA-114",
      document: "Dated Research Rationale Note + Analyst Sign-off.pdf",
      createdDate: "2026-12-05",
      retainUntil: "2031-12-05",
      status: "Locked (5-Yr)",
      checksum: "6d2e...55af"
    },
    {
      id: "REC-8901",
      category: "Grievance Register",
      maskedClientId: "GRV-****-0042",
      document: "Monthly SCORES / SMART ODR Zero-Pending Log.csv",
      createdDate: "2026-12-01",
      retainUntil: "2031-12-01",
      status: "Locked (5-Yr)",
      checksum: "1e9d...a730"
    },
    {
      id: "REC-8900",
      category: "KYC & Risk Profiles",
      maskedClientId: "CL-****-1590",
      document: "Annual Re-KYC & Risk Tolerance Refresh.pdf",
      createdDate: "2026-11-24",
      retainUntil: "2031-11-24",
      status: "Locked (5-Yr)",
      checksum: "5f0a...c281"
    },
    {
      id: "REC-8899",
      category: "Signed Agreements / MITC",
      maskedClientId: "CL-****-6044",
      document: "Onboarding Agreement + Conflict Disclosure.pdf",
      createdDate: "2026-11-18",
      retainUntil: "2031-11-18",
      status: "Locked (5-Yr)",
      checksum: "9b4c...07de"
    },
    {
      id: "REC-8898",
      category: "Research Rationales & Call Logs",
      maskedClientId: "CL-****-9127",
      document: "Advisory Call Summary & Timestamped Audit Note.json",
      createdDate: "2026-11-14",
      retainUntil: "2031-11-14",
      status: "Locked (5-Yr)",
      checksum: "2d8f...e914"
    },
    {
      id: "REC-8897",
      category: "Grievance Register",
      maskedClientId: "GRV-****-0041",
      document: "Escalation Matrix & Closure Acknowledgement.pdf",
      createdDate: "2026-11-04",
      retainUntil: "2031-11-04",
      status: "Locked (5-Yr)",
      checksum: "7a3c...4b62"
    }
  ]
};
