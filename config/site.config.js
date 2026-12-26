/**
 * Sankalp Fiduciary — Central Site, Advisory & SEBI Compliance Configuration
 */
export const SITE_CONFIG = {
  brand: {
    name: "Sankalp Fiduciary",
    shortName: "Sankalp",
    monogram: "S",
    tagline: "Fee-Only Investment Advisory & Wealth Architecture",
    city: "Kochi, Kerala",
    foundedYear: 2020,
  },
  regulatory: {
    registeredName: "Arvind Narayanan",
    entityType: "Individual — Investment Adviser",
    tradeName: "Sankalp Fiduciary",
    sebiRegNo: "INA000038412",
    iaasbMembership: "Membership No. 2849 (BSE Limited)",
    validity: "18 August 2020 — Perpetual",
    nismCert: "NISM-Series-X-A & X-B: Investment Adviser",
    registeredAddress: "Level 4, Menon Chambers, MG Road, Kochi, Kerala — 682016, India",
    principalOfficer: "Arvind Narayanan",
    grievanceOfficer: "Lakshmi Menon",
    circularRef: "Paragraph 1(xvii) of SEBI Master Circular for Investment Advisers dated 06 Feb 2026",
    scoresUrl: "https://scores.sebi.gov.in/",
    odrUrl: "https://smartodr.in/",
  },
  contact: {
    phone: "+91 484 402 7190",
    email: "advisory@sankalpfiduciary.in",
    grievanceEmail: "grievance@sankalpfiduciary.in",
    hours: "Mon–Fri, 9:30 AM – 6:00 PM IST",
  },
  complaintsCurrent: {
    month: "December 2026",
    pendingStart: 0,
    received: 0,
    resolved: 0,
    pendingEnd: 0,
    pendingOver3Months: 0,
    avgResolutionDays: "0d",
  },
  complaintsHistory: [
    { month: "December 2026", pendingStart: 0, received: 0, resolved: 0, pendingEnd: 0, over3m: 0, avgDays: "0 days" },
    { month: "November 2026", pendingStart: 0, received: 1, resolved: 1, pendingEnd: 0, over3m: 0, avgDays: "4 days" },
    { month: "October 2026", pendingStart: 0, received: 0, resolved: 0, pendingEnd: 0, over3m: 0, avgDays: "0 days" },
    { month: "September 2026", pendingStart: 0, received: 0, resolved: 0, pendingEnd: 0, over3m: 0, avgDays: "0 days" },
    { month: "August 2026", pendingStart: 0, received: 1, resolved: 1, pendingEnd: 0, over3m: 0, avgDays: "3 days" },
    { month: "July 2026", pendingStart: 0, received: 0, resolved: 0, pendingEnd: 0, over3m: 0, avgDays: "0 days" },
  ],
  researchBriefs: [
    {
      id: "direct-vs-regular-drag",
      category: "Fee Architecture",
      readTime: "6 min read",
      date: "Dec 2026",
      title: "The 1.15% Silent Drag: Why Commissioned Regular Plans Erode Decade-Long Compounding",
      summary: "An empirical breakdown of trail-commission compounding loss across ₹50L–₹3Cr Indian household portfolios over 15 years.",
      takeaways: [
        "A 1.10% annual trail commission compounds to 18–22% of terminal wealth over 15 years.",
        "Switching to Direct Plans requires zero redemption when executed via systematic capital-gains harvesting.",
        "Fee-only SEBI IAs decouple portfolio sizing from product incentives."
      ],
      body: "Most affluent Indian families believe mutual fund 'free advice' costs nothing. In practice, regular-plan equity funds embed 0.85% to 1.35% in annual trail commissions deducted daily from Net Asset Value (NAV). On a ₹1.5 Crore portfolio compounding at 12% gross, a 1.10% annual drag removes over ₹44 Lakhs of terminal wealth across 15 years. At Sankalp Fiduciary, every existing holding is audited for overlap, exit-load windows, and LTCG ₹1.25 Lakh annual exemption harvesting before transitioning to Direct Plans."
    },
    {
      id: "glidepath-retirement",
      category: "Asset Allocation",
      readTime: "8 min read",
      date: "Nov 2026",
      title: "Designing a Sequence-of-Returns Shield for Early Retirees (Age 45–58)",
      summary: "How a 3-bucket liquidity ladder protects retirement corpus from a 30% equity drawdown in the first five years.",
      takeaways: [
        "Bucket 1 holds 36 months of living expenses in Arbitrage & T-Bill ladders.",
        "Bucket 2 anchors 4–7 year inflation-indexed cash flows in short-duration sovereign debt.",
        "Bucket 3 compounds remaining capital in low-turnover equity index & flexi-cap sleeves."
      ],
      body: "Sequence-of-returns risk—not average return—is what derails early retirements. Experiencing a -25% equity drawdown in Year 1 while withdrawing 4.5% annually permanently impairs portfolio longevity. By ring-fencing three years of post-tax expenses in low-volatility arbitrage and liquid sovereign instruments, retirees never sell equities during market stress, allowing the core growth sleeve time to recover."
    },
    {
      id: "nri-fema-repatriation",
      category: "Tax & Cross-Border",
      readTime: "7 min read",
      date: "Nov 2026",
      title: "NRI NRE vs. NRO Structuring: Avoiding PFIC Traps and Double Taxation",
      summary: "Practical framework for US, UK, and UAE-based NRIs allocating capital into Indian equities and sovereign debt.",
      takeaways: [
        "US/Canada NRIs face punitive PFIC taxation on Indian mutual funds unless structured via direct equity/PMS or compliant vehicles.",
        "UAE & Singapore NRIs can leverage DTAA capital-gains reliefs with proper TRC documentation.",
        "Maintain strict segregation between NRE (repatriable) and NRO (non-repatriable) folios."
      ],
      body: "Cross-border wealth management fails when domestic advisers apply resident-Indian templates to NRIs. For US-tax-resident NRIs, Indian mutual funds are classified as Passive Foreign Investment Companies (PFICs), triggering mark-to-market taxation on unrealized gains. Our advisory framework maps residency status, DTAA treaties, and FEMA repatriation limits before recommending a single rupee of deployment."
    },
    {
      id: "debt-taxation-post-2023",
      category: "Fixed Income",
      readTime: "5 min read",
      date: "Oct 2026",
      title: "Post-Slab Debt Allocation: Arbitrage, Equity-Savings & Sovereign Strips Compared",
      summary: "Optimizing post-tax fixed income yields for investors in the 30%+ surcharge bracket.",
      takeaways: [
        "Arbitrage funds retain equity taxation (12.5% LTCG / 20% STCG) with near-liquid volatility.",
        "Equity Savings funds offer a balanced 65%+ gross equity floor for 3–5 year horizons.",
        "RBI Floating Rate Bonds and Target Maturity G-Secs suit held-to-maturity liability matching."
      ],
      body: "With debt mutual funds taxed at marginal slab rates regardless of holding period, investors in the 30%–39% tax bracket lose nearly a third of fixed-deposit and debt-fund interest every year. Re-routing 1–3 year liquidity into SEBI-categorized Arbitrage funds and 3–5 year goals into Equity Savings structures preserves 140–210 bps in net post-tax yield."
    },
    {
      id: "portfolio-overlap-audit",
      category: "Portfolio Hygiene",
      readTime: "6 min read",
      date: "Sep 2026",
      title: "The 14-Fund Illusion: Why Owning Too Many Mutual Funds Creates Closet Indexing",
      summary: "Forensic overlap analysis showing how 12+ equity schemes often collapse into the same 45 Nifty stocks at 1.4x cost.",
      takeaways: [
        "Beyond 4–5 well-selected equity funds, diversification benefits flatten while tracking error vanishes.",
        "Overlap above 38% across large/flexi-cap funds signals redundant active fees.",
        "Consolidation improves rebalancing speed and simplifies estate/nominee administration."
      ],
      body: "Retail and HNI portfolios frequently accumulate 12 to 20 mutual fund schemes over a decade of bank-RM pitches. Our forensic overlap audit consistently reveals 45%–62% stock duplication across those funds. Consolidating into 4–5 distinct style sleeves (Core Nifty/Large, Flexi-Cap, Mid-Cap, and International) lowers expense ratios and sharpens risk attribution."
    },
    {
      id: "behavioral-rebalancing",
      category: "Behavioral Finance",
      readTime: "5 min read",
      date: "Aug 2026",
      title: "Tolerance Bands Over Calendar Dates: Rules-Based Rebalancing in Volatile Cycles",
      summary: "Why 5% asset-class drift bands outperform rigid annual calendar rebalancing during sharp market rallies.",
      takeaways: [
        "Threshold rebalancing (e.g., ±5% equity drift) captures mean-reversion without over-trading.",
        "Fresh monthly SIPs are routed first to the underweight sleeve to minimize tax events.",
        "Written Investment Policy Statements (IPS) eliminate panic selling during 15%+ corrections."
      ],
      body: "Human emotion peaks precisely when market valuations are most extreme. By encoding ±5% tolerance bands inside a signed Investment Policy Statement, rebalancing becomes mechanical rather than emotional—trimming overextended equity gains into sovereign debt during euphoria and deploying cash systematically during drawdowns."
    }
  ],
  faqs: [
    {
      q: "How is a SEBI Registered Investment Adviser (IA) different from a Mutual Fund Distributor or Bank RM?",
      a: "A SEBI Registered Investment Adviser (INA) is legally bound by a fiduciary standard under SEBI (Investment Advisers) Regulations, 2013. We cannot accept commissions, trail fees, or kickbacks from any AMC, insurer, or broker. We recommend strictly Direct Plans and are compensated solely by the transparent fee you pay us."
    },
    {
      q: "Do you take custody of my money or ask for my demat login credentials?",
      a: "Never. Your capital remains 100% in your own bank, demat, and MF Central / AMC accounts under your sole control. We provide written, timestamped execution roadmaps and review statements—you retain full custody and execution authority at all times."
    },
    {
      q: "What are the SEBI-mandated fee caps for Investment Advisers?",
      a: "Under SEBI regulations, an Investment Adviser can charge either under the Fixed-Fee mode (capped at ₹1,51,000 per family per annum) or the Assets Under Advice (AUA) mode (capped at 2.5% per annum of AUA). Both modes cannot be charged simultaneously on the same client assets."
    },
    {
      q: "What is the minimum portfolio size or surplus required to engage Sankalp Fiduciary?",
      a: "Our Foundation Financial Plan has no minimum AUA requirement and is ideal for salaried professionals building their first ₹10L–₹50L corpus. Our Comprehensive Wealth Mandate is tailored for families with ₹50L+ in investable assets or ₹2L+/month in investable surplus."
    },
    {
      q: "How do you handle existing Regular Mutual Funds, ULIPs, or legacy stocks?",
      a: "During Stage 2 (Forensic Portfolio Audit), we analyze every legacy holding for exit loads, lock-in periods, and Short/Long-Term Capital Gains impact. We design a phased, tax-efficient transition schedule rather than recommending abrupt, tax-heavy liquidations."
    },
    {
      q: "Can NRIs (US, UK, UAE, Singapore) engage your advisory services?",
      a: "Yes. We advise NRIs across GCC, UK, Singapore, and Europe on NRE/NRO structuring and India-domiciled goals, and provide specialized non-PFIC direct-equity/structuring frameworks for US/Canada-based NRIs."
    }
  ]
};
