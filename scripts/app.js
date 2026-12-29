// vintushtech - Ongoing Audits & Compliance Software Demo App
import { SITE_CONFIG } from "../config/site.config.js";

const state = {
  auditItems: structuredClone(SITE_CONFIG.auditChecklist),
  auditFilter: "All",
  adArchive: structuredClone(SITE_CONFIG.adArchive),
  adSearch: "",
  adPlatformFilter: "All",
  lastAdCheck: null,
  activeProofId: null,
  reminders: structuredClone(SITE_CONFIG.filingReminders),
  vaultRecords: structuredClone(SITE_CONFIG.vaultRecords),
  vaultCategory: "All",
  vaultSearch: ""
};

const AUDIT_FILTERS = ["All", "RA Workflow", "IA Workflow", "Completed", "Pending"];
const VAULT_CATEGORIES = [
  "All",
  "KYC & Risk Profiles",
  "Signed Agreements / MITC",
  "Research Rationales & Call Logs",
  "Grievance Register"
];

const PROHIBITED_TERMS = [
  "guaranteed",
  "guarantee",
  "assured return",
  "assured returns",
  "assured profit",
  "risk-free",
  "risk free",
  "100% accuracy",
  "sure shot",
  "doubling",
  "fixed return",
  "fixed profit",
  "zero loss",
  "multibagger",
  "#1",
  "best advisor",
  "unbeatable"
];

function escapeHtml(str) {
  return String(str ?? "")
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&#39;");
}

function nowIstTimestamp() {
  const now = new Date();
  const datePart = now.toISOString().slice(0, 10);
  const timePart = now.toTimeString().slice(0, 5);
  return `${datePart} ${timePart} IST`;
}

let toastTimer = null;
function showToast(message) {
  const el = document.getElementById("toast");
  if (!el) return;
  el.textContent = message;
  el.classList.add("show");
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => el.classList.remove("show"), 2600);
}

function triggerDownload(filename, content, mimeType) {
  const blob = new Blob([content], { type: mimeType });
  const url = URL.createObjectURL(blob);
  const a = document.createElement("a");
  a.href = url;
  a.download = filename;
  document.body.appendChild(a);
  a.click();
  a.remove();
  setTimeout(() => URL.revokeObjectURL(url), 500);
}

/* ---------- KPI Sync ---------- */
function updateKpis() {
  const total = state.auditItems.length;
  const completed = state.auditItems.filter((i) => i.status === "completed").length;
  const pending = total - completed;
  const pct = total ? Math.round((completed / total) * 100) : 0;

  document.getElementById("kpi-readiness").textContent = `${pct}%`;
  document.getElementById("kpi-readiness-sub").textContent = `${completed} of ${total} controls verified`;
  document.getElementById("kpi-pending").textContent = String(pending);
  document.getElementById("kpi-ads").textContent = String(state.adArchive.length);
  document.getElementById("kpi-records").textContent = String(state.vaultRecords.length);

  document.getElementById("readiness-pct").textContent = `${pct}%`;
  document.getElementById("readiness-fill").style.width = `${pct}%`;
  document.getElementById("readiness-progressbar").setAttribute("aria-valuenow", String(pct));
  document.getElementById("readiness-summary").textContent =
    `${completed} of ${total} controls verified (sample workflow data)`;
}

/* ---------- Pillar 1: Annual Audits ---------- */
function matchesAuditFilter(item, filter) {
  if (filter === "All") return true;
  if (filter === "RA Workflow") return item.workflows.includes("RA");
  if (filter === "IA Workflow") return item.workflows.includes("IA");
  if (filter === "Completed") return item.status === "completed";
  if (filter === "Pending") return item.status === "pending";
  return true;
}

function renderAuditFilters() {
  const wrap = document.getElementById("audit-filters");
  wrap.innerHTML = AUDIT_FILTERS.map((label) => {
    const count = state.auditItems.filter((i) => matchesAuditFilter(i, label)).length;
    const active = state.auditFilter === label ? "active" : "";
    return `<button type="button" class="filter-pill ${active}" data-audit-filter="${escapeHtml(label)}">${escapeHtml(label)} (${count})</button>`;
  }).join("");
}

function renderAuditList() {
  const list = document.getElementById("audit-list");
  const filtered = state.auditItems.filter((i) => matchesAuditFilter(i, state.auditFilter));

  if (!filtered.length) {
    list.innerHTML = `<div class="empty-state">No audit controls match the selected filter.</div>`;
    return;
  }

  list.innerHTML = filtered.map((item) => {
    const isDone = item.status === "completed";
    const statusPill = isDone
      ? `<span class="pill pill-ok">Verified</span>`
      : item.evidenceFile
        ? `<span class="pill pill-warn">Evidence Uploaded</span>`
        : `<span class="pill pill-warn">Pending</span>`;

    const workflowBadges = item.workflows
      .map((wf) => `<span class="pill">${wf} Workflow</span>`)
      .join("");

    const evidenceLine = isDone
      ? `<div class="check-evidence">
           <span class="mono">${escapeHtml(item.evidenceFile)}</span>
           <span>Verified ${escapeHtml(item.verifiedAt)}</span>
           <span class="portal-note">${escapeHtml(SITE_CONFIG.brand.portalNote)}</span>
         </div>`
      : item.evidenceFile
        ? `<div class="check-evidence">
             <span class="mono">Attached: ${escapeHtml(item.evidenceFile)}</span>
             <span class="portal-note">${escapeHtml(SITE_CONFIG.brand.portalNote)}</span>
           </div>`
        : "";

    const actionButtons = isDone
      ? `<button type="button" class="btn btn-outline btn-sm" data-audit-action="undo" data-id="${escapeHtml(item.id)}">Undo</button>`
      : `${
          !item.evidenceFile
            ? `<button type="button" class="btn btn-outline btn-sm" data-audit-action="upload" data-id="${escapeHtml(item.id)}">Simulate Evidence Upload (Demo)</button>`
            : ""
        }
         <button type="button" class="btn btn-primary btn-sm" data-audit-action="verify" data-id="${escapeHtml(item.id)}">Mark Verified</button>`;

    return `
      <article class="check-row ${isDone ? "is-completed" : ""}">
        <div class="check-main">
          <div class="check-meta">
            <span class="pill mono">${escapeHtml(item.id)}</span>
            ${workflowBadges}
            ${statusPill}
            <span style="font-size:0.74rem; color:var(--text-muted);">${escapeHtml(item.frequency)}</span>
          </div>
          <h3 class="check-title">${escapeHtml(item.title)}</h3>
          <p class="check-desc">${escapeHtml(item.description)}</p>
          ${evidenceLine}
        </div>
        <div class="check-actions">${actionButtons}</div>
      </article>
    `;
  }).join("");
}

function renderAuditSection() {
  renderAuditFilters();
  renderAuditList();
  updateKpis();
}

/* ---------- Pillar 2: Ad Code Checker ---------- */
function evaluateAdCopy(rawText) {
  const text = rawText.trim();
  const bodyWithoutStandardDisclaimer = text
    .toLowerCase()
    .replace(/in no way guarantee performance[^.]*\.?/gi, "")
    .replace(/does not guarantee performance[^.]*\.?/gi, "")
    .replace(/no guarantee of (?:future )?returns[^.]*\.?/gi, "")
    .replace(/provide any assurance of returns[^.]*\.?/gi, "");

  const flaggedTerms = PROHIBITED_TERMS.filter((term) => {
    if (term === "guarantee" && bodyWithoutStandardDisclaimer.includes("guaranteed")) {
      return /\bguarantee\b/.test(bodyWithoutStandardDisclaimer);
    }
    return bodyWithoutStandardDisclaimer.includes(term);
  });
  const hasSebiReg = /\bIN[AH]\d{9}\b/i.test(text) || /sebi\s*reg(?:istration)?\.?\s*no\.?\s*:/i.test(text);
  const hasMarketRisk = /subject to market risks?/i.test(text);
  const hasNoGuaranteeNote =
    /in no way guarantee|does not guarantee|no assurance of returns|read all (?:the )?related documents/i.test(text);

  const rules = [
    {
      name: "Prohibited Words & Return Promises",
      passed: flaggedTerms.length === 0,
      detail: flaggedTerms.length === 0
        ? "No prohibited return promises or superlative claims detected."
        : "Remove exaggerated return guarantees, risk-free wording, or superlatives.",
      matches: flaggedTerms
    },
    {
      name: "SEBI Registration Number",
      passed: hasSebiReg,
      detail: hasSebiReg
        ? "SEBI registration identifier format detected."
        : "Include your valid SEBI Registration No. (e.g., INH/INA format)."
    },
    {
      name: "Standard Market Risk Warning",
      passed: hasMarketRisk,
      detail: hasMarketRisk
        ? "Standard 'subject to market risks' warning detected."
        : "Add standard warning: 'Investments in securities market are subject to market risks.'"
    },
    {
      name: "Non-Endorsement / Document Caution",
      passed: hasNoGuaranteeNote,
      detail: hasNoGuaranteeNote
        ? "Related documents / non-guarantee disclaimer detected."
        : "Add disclaimer clarifying SEBI registration does not guarantee performance or returns."
    }
  ];

  const passCount = rules.filter((r) => r.passed).length;
  return {
    passed: passCount === rules.length,
    passCount,
    totalRules: rules.length,
    rules,
    flaggedTerms
  };
}

function renderAdCheckResult(result, platform, text) {
  const badge = document.getElementById("ad-result-badge");
  const summary = document.getElementById("ad-result-summary");
  const list = document.getElementById("ad-rule-list");
  const logBtn = document.getElementById("log-ad-btn");

  if (!result) {
    badge.className = "pill";
    badge.textContent = "Ready to Scan";
    summary.textContent = "Click a sample preset or enter creative text and press \"Run Instant Rule Check\".";
    list.innerHTML = "";
    logBtn.hidden = true;
    state.lastAdCheck = null;
    return;
  }

  state.lastAdCheck = { result, platform, text };

  if (result.passed) {
    badge.className = "pill pill-ok";
    badge.textContent = `PASS (${result.passCount}/${result.totalRules})`;
    summary.textContent = `Draft for ${platform} cleared automated demo checks and is ready for BASL / RAASB pre-check logging.`;
    logBtn.hidden = false;
  } else {
    badge.className = "pill pill-err";
    badge.textContent = `FLAGGED (${result.passCount}/${result.totalRules})`;
    summary.textContent = `Draft for ${platform} failed ${result.totalRules - result.passCount} rule(s). Resolve highlighted items before submission.`;
    logBtn.hidden = true;
  }

  list.innerHTML = result.rules.map((rule) => {
    const chips = rule.matches && rule.matches.length
      ? `<div class="flag-chips">${rule.matches.map((m) => `<span class="pill pill-err mono">${escapeHtml(m)}</span>`).join("")}</div>`
      : "";
    return `
      <li class="rule-item">
        <div>
          <strong>${escapeHtml(rule.name)}</strong>
          <span>${escapeHtml(rule.detail)}</span>
          ${chips}
        </div>
        <span class="pill ${rule.passed ? "pill-ok" : "pill-err"}">${rule.passed ? "Pass" : "Flag"}</span>
      </li>
    `;
  }).join("");
}

/* ---------- Pillar 2: Archive Table ---------- */
function renderAdArchive() {
  const body = document.getElementById("ad-archive-body");
  const q = state.adSearch.trim().toLowerCase();
  const pf = state.adPlatformFilter;

  const filtered = state.adArchive.filter((entry) => {
    const platformMatch = pf === "All" || entry.platform === pf;
    const textMatch = !q || [entry.id, entry.platform, entry.title, entry.approvalRef, entry.timestamp]
      .some((v) => v.toLowerCase().includes(q));
    return platformMatch && textMatch;
  });

  if (!filtered.length) {
    body.innerHTML = `<tr><td colspan="7" style="text-align:center; color:var(--text-muted); padding:1.25rem;">No archived creatives match your search.</td></tr>`;
    return;
  }

  body.innerHTML = filtered.map((entry) => `
    <tr>
      <td class="mono">${escapeHtml(entry.id)}</td>
      <td><span class="pill">${escapeHtml(entry.platform)}</span></td>
      <td>${escapeHtml(entry.title)}</td>
      <td class="mono">${escapeHtml(entry.approvalRef)}</td>
      <td class="mono" style="white-space:nowrap;">${escapeHtml(entry.timestamp)}</td>
      <td><span class="pill pill-ok">${escapeHtml(entry.status)}</span></td>
      <td>
        <button type="button" class="btn btn-outline btn-sm" data-view-proof="${escapeHtml(entry.id)}">View Archived Proof</button>
      </td>
    </tr>
  `).join("");
}

function openProofModal(id) {
  const entry = state.adArchive.find((e) => e.id === id);
  if (!entry) return;
  state.activeProofId = id;

  document.getElementById("proof-modal-title").textContent = `${entry.id} - ${entry.title}`;
  document.getElementById("proof-modal-body").innerHTML = `
    <div class="kv-grid">
      <div class="kv-cell"><div class="kv-label">Platform</div><div class="kv-val">${escapeHtml(entry.platform)} (${escapeHtml(entry.entityType)})</div></div>
      <div class="kv-cell"><div class="kv-label">BASL / RAASB Ref</div><div class="kv-val mono">${escapeHtml(entry.approvalRef)}</div></div>
      <div class="kv-cell"><div class="kv-label">Pre-Check Timestamp</div><div class="kv-val mono">${escapeHtml(entry.timestamp)}</div></div>
      <div class="kv-cell"><div class="kv-label">Sample Digest</div><div class="kv-val mono">${escapeHtml(entry.digest)}</div></div>
    </div>
    <div style="font-size:0.75rem; font-weight:600; color:var(--text-muted); margin-bottom:0.3rem;">Archived Creative Snapshot</div>
    <div class="proof-copy">${escapeHtml(entry.copy)}</div>
    <span class="portal-note">${escapeHtml(SITE_CONFIG.brand.watermark)}</span>
  `;

  document.getElementById("proof-modal").hidden = false;
}

/* ---------- Automated Filing Reminders ---------- */
function renderReminders() {
  const wrap = document.getElementById("reminder-list");

  wrap.innerHTML = state.reminders.map((rem) => {
    const statusClass = rem.status === "Due Soon" ? "pill-warn" : rem.status === "Upcoming" ? "pill" : "pill-ok";

    const previews = [];
    if (rem.emailEnabled) {
      previews.push(`<div class="preview-box"><strong>Email Preview (${escapeHtml(rem.scheduleLabel)})</strong>${escapeHtml(rem.emailPreview)}</div>`);
    }
    if (rem.whatsappEnabled) {
      previews.push(`<div class="preview-box"><strong>WhatsApp Preview (${escapeHtml(rem.scheduleLabel)})</strong>${escapeHtml(rem.whatsappPreview)}</div>`);
    }
    if (!previews.length) {
      previews.push(`<div class="preview-box"><strong>Reminders Paused</strong>Enable Email or WhatsApp above to preview automated reminder messages.</div>`);
    }

    return `
      <article class="reminder-card">
        <div class="reminder-top">
          <div style="display:flex; gap:0.4rem; flex-wrap:wrap; align-items:center;">
            <span class="pill pill-dark">${escapeHtml(rem.cycle)}</span>
            <span class="pill mono">${escapeHtml(rem.id)}</span>
          </div>
          <span class="pill ${statusClass}">${escapeHtml(rem.status)}</span>
        </div>
        <h3 class="reminder-title">${escapeHtml(rem.title)}</h3>
        <div class="reminder-meta">
          <span>Due: <strong class="mono">${escapeHtml(rem.dueDate)}</strong></span>
          <span>Scope: ${escapeHtml(rem.authority)}</span>
        </div>
        <div class="toggle-row" role="group" aria-label="Reminder channels for ${escapeHtml(rem.title)}">
          <button type="button" class="toggle-btn ${rem.emailEnabled ? "active" : ""}" data-rem-id="${escapeHtml(rem.id)}" data-rem-channel="email" aria-pressed="${rem.emailEnabled}">
            ${rem.emailEnabled ? "Email: ON" : "Email: OFF"}
          </button>
          <button type="button" class="toggle-btn ${rem.whatsappEnabled ? "active" : ""}" data-rem-id="${escapeHtml(rem.id)}" data-rem-channel="whatsapp" aria-pressed="${rem.whatsappEnabled}">
            ${rem.whatsappEnabled ? "WhatsApp: ON" : "WhatsApp: OFF"}
          </button>
        </div>
        ${previews.join("")}
      </article>
    `;
  }).join("");
}

/* ---------- Pillar 3: Structured Records Vault ---------- */
function renderVaultFilters() {
  const wrap = document.getElementById("vault-filters");
  wrap.innerHTML = VAULT_CATEGORIES.map((cat) => {
    const count = cat === "All"
      ? state.vaultRecords.length
      : state.vaultRecords.filter((r) => r.category === cat).length;
    const active = state.vaultCategory === cat ? "active" : "";
    return `<button type="button" class="filter-pill ${active}" data-vault-cat="${escapeHtml(cat)}">${escapeHtml(cat)} (${count})</button>`;
  }).join("");
}

function renderVaultTable() {
  const body = document.getElementById("vault-body");
  const q = state.vaultSearch.trim().toLowerCase();

  const filtered = state.vaultRecords.filter((rec) => {
    const catOk = state.vaultCategory === "All" || rec.category === state.vaultCategory;
    const searchOk = !q || [rec.id, rec.category, rec.maskedClientId, rec.document, rec.createdDate, rec.retainUntil]
      .some((v) => v.toLowerCase().includes(q));
    return catOk && searchOk;
  });

  if (!filtered.length) {
    body.innerHTML = `<tr><td colspan="6" style="text-align:center; color:var(--text-muted); padding:1.25rem;">No compliance vault records match your filters.</td></tr>`;
    return;
  }

  body.innerHTML = filtered.map((rec) => `
    <tr>
      <td class="mono">${escapeHtml(rec.id)}</td>
      <td><span class="pill">${escapeHtml(rec.category)}</span></td>
      <td class="mono">${escapeHtml(rec.maskedClientId)}</td>
      <td>
        <div>${escapeHtml(rec.document)}</div>
        <div class="mono" style="font-size:0.71rem; color:var(--text-muted);">sha256: ${escapeHtml(rec.checksum)}</div>
      </td>
      <td class="mono" style="white-space:nowrap;">${escapeHtml(rec.createdDate)} -&gt; ${escapeHtml(rec.retainUntil)}</td>
      <td><span class="pill pill-ok">${escapeHtml(rec.status)}</span></td>
    </tr>
  `).join("");
}

/* ---------- Audit Export Pack ---------- */
function buildExportPayload() {
  const kycMitc = state.vaultRecords.filter(
    (r) => r.category === "KYC & Risk Profiles" || r.category === "Signed Agreements / MITC"
  );
  const complaints = state.vaultRecords.filter((r) => r.category === "Grievance Register");

  return {
    watermark: SITE_CONFIG.brand.watermark,
    generated_at: nowIstTimestamp(),
    source: "vintushtech Ongoing Audits & Compliance Software Demo",
    disclaimer: SITE_CONFIG.brand.serviceDisclaimer,
    "01_Annual_Audit_Checklist": state.auditItems.map((i) => ({
      id: i.id,
      title: i.title,
      workflows: i.workflows.join("/"),
      status: i.status,
      evidenceFile: i.evidenceFile || "PENDING",
      verifiedAt: i.verifiedAt || "N/A"
    })),
    "02_BASL_RAASB_Ad_Archive": state.adArchive.map((a) => ({
      id: a.id,
      platform: a.platform,
      title: a.title,
      approvalRef: a.approvalRef,
      timestamp: a.timestamp,
      status: a.status
    })),
    "03_KYC_MITC_Records": kycMitc,
    "04_Complaint_History": complaints
  };
}

function buildExportCsv(payload) {
  const csvEsc = (v) => `"${String(v ?? "").replace(/"/g, '""')}"`;
  const lines = [
    csvEsc(SITE_CONFIG.brand.watermark),
    csvEsc(`Generated: ${payload.generated_at}`),
    "",
    ["Folder", "Record ID", "Title / Document", "Scope / Ref", "Timestamp / Retention", "Status"].map(csvEsc).join(",")
  ];

  payload["01_Annual_Audit_Checklist"].forEach((i) => {
    lines.push(["01_Annual_Audit_Checklist", i.id, i.title, i.workflows, i.verifiedAt, i.status].map(csvEsc).join(","));
  });
  payload["02_BASL_RAASB_Ad_Archive"].forEach((a) => {
    lines.push(["02_BASL_RAASB_Ad_Archive", a.id, a.title, a.approvalRef, a.timestamp, a.status].map(csvEsc).join(","));
  });
  payload["03_KYC_MITC_Records"].forEach((r) => {
    lines.push(["03_KYC_MITC_Records", r.id, r.document, r.maskedClientId, `${r.createdDate} -> ${r.retainUntil}`, r.status].map(csvEsc).join(","));
  });
  payload["04_Complaint_History"].forEach((c) => {
    lines.push(["04_Complaint_History", c.id, c.document, c.maskedClientId, `${c.createdDate} -> ${c.retainUntil}`, c.status].map(csvEsc).join(","));
  });

  return lines.join("\n");
}

function openExportModal() {
  const payload = buildExportPayload();
  const bundles = [
    { name: "01_Annual_Audit_Checklist", count: `${payload["01_Annual_Audit_Checklist"].length} controls` },
    { name: "02_BASL_RAASB_Ad_Archive", count: `${payload["02_BASL_RAASB_Ad_Archive"].length} archived proofs` },
    { name: "03_KYC_MITC_Records", count: `${payload["03_KYC_MITC_Records"].length} 5-yr records` },
    { name: "04_Complaint_History", count: `${payload["04_Complaint_History"].length} grievance logs` }
  ];

  document.getElementById("export-bundle-list").innerHTML = bundles.map((b) => `
    <div class="bundle-item">
      <strong class="mono">${escapeHtml(b.name)}</strong>
      <span class="pill">${escapeHtml(b.count)}</span>
    </div>
  `).join("");

  document.getElementById("export-modal").hidden = false;
}

/* ---------- Modal Helpers ---------- */
function closeModal(id) {
  const el = document.getElementById(id);
  if (el) el.hidden = true;
}

/* ---------- Event Wiring ---------- */
function initEvents() {
  // Mobile menu
  const menuBtn = document.getElementById("mobile-menu-btn");
  const drawer = document.getElementById("mobile-drawer");
  menuBtn.addEventListener("click", () => {
    const isOpen = drawer.classList.toggle("open");
    menuBtn.setAttribute("aria-expanded", String(isOpen));
  });
  drawer.querySelectorAll("a").forEach((link) => {
    link.addEventListener("click", () => {
      drawer.classList.remove("open");
      menuBtn.setAttribute("aria-expanded", "false");
    });
  });

  // Pillar 1 filters & actions
  document.getElementById("audit-filters").addEventListener("click", (e) => {
    const btn = e.target.closest("[data-audit-filter]");
    if (!btn) return;
    state.auditFilter = btn.dataset.auditFilter;
    renderAuditSection();
  });

  document.getElementById("audit-list").addEventListener("click", (e) => {
    const btn = e.target.closest("[data-audit-action]");
    if (!btn) return;
    const item = state.auditItems.find((i) => i.id === btn.dataset.id);
    if (!item) return;

    const action = btn.dataset.auditAction;
    if (action === "upload") {
      item.evidenceFile = item.simulatedFile || `demo_evidence_${item.id.toLowerCase()}.pdf`;
      showToast(`Simulated upload attached for ${item.id}.`);
    } else if (action === "verify") {
      if (!item.evidenceFile) {
        item.evidenceFile = item.simulatedFile || `demo_evidence_${item.id.toLowerCase()}.pdf`;
      }
      item.status = "completed";
      item.verifiedAt = nowIstTimestamp();
      showToast(`${item.id} marked verified.`);
    } else if (action === "undo") {
      item.status = "pending";
      item.verifiedAt = "";
      item.evidenceFile = "";
      showToast(`${item.id} moved back to pending.`);
    }
    renderAuditSection();
  });

  document.getElementById("reset-audit-btn").addEventListener("click", () => {
    state.auditItems = structuredClone(SITE_CONFIG.auditChecklist);
    state.auditFilter = "All";
    renderAuditSection();
    showToast("Demo checklist reset to default state.");
  });

  // Pillar 2 checker
  const platformSelect = document.getElementById("ad-platform");
  const copyInput = document.getElementById("ad-copy-input");

  document.getElementById("preset-compliant").addEventListener("click", () => {
    const p = SITE_CONFIG.adPresets.compliant;
    platformSelect.value = p.platform;
    copyInput.value = p.text;
    renderAdCheckResult(evaluateAdCopy(p.text), p.platform, p.text);
  });

  document.getElementById("preset-noncompliant").addEventListener("click", () => {
    const p = SITE_CONFIG.adPresets.nonCompliant;
    platformSelect.value = p.platform;
    copyInput.value = p.text;
    renderAdCheckResult(evaluateAdCopy(p.text), p.platform, p.text);
  });

  document.getElementById("preset-clear").addEventListener("click", () => {
    copyInput.value = "";
    renderAdCheckResult(null);
  });

  document.getElementById("run-ad-check-btn").addEventListener("click", () => {
    const text = copyInput.value.trim();
    if (!text) {
      showToast("Enter ad copy or load a sample preset first.");
      copyInput.focus();
      return;
    }
    renderAdCheckResult(evaluateAdCopy(text), platformSelect.value, text);
  });

  document.getElementById("log-ad-btn").addEventListener("click", () => {
    if (!state.lastAdCheck || !state.lastAdCheck.result.passed) return;
    const nextNum = 110 + (state.adArchive.length - SITE_CONFIG.adArchive.length);
    const id = `AD-2026-${nextNum}`;
    const ref = `DEMO-PRECHECK-2026-${Math.floor(1000 + Math.random() * 8999)}`;
    const firstLine = state.lastAdCheck.text.split("\n")[0].slice(0, 56);
    state.adArchive.unshift({
      id,
      platform: state.lastAdCheck.platform,
      entityType: "RA / IA",
      title: firstLine || "Custom Checked Creative",
      approvalRef: ref,
      timestamp: nowIstTimestamp(),
      status: "Approved",
      digest: "sha256:demo...log1",
      copy: state.lastAdCheck.text
    });
    renderAdArchive();
    updateKpis();
    document.getElementById("log-ad-btn").hidden = true;
    showToast(`Saved ${id} to demo BASL / RAASB archive.`);
  });

  // Pillar 2 archive search & modal
  document.getElementById("ad-search").addEventListener("input", (e) => {
    state.adSearch = e.target.value;
    renderAdArchive();
  });

  document.getElementById("ad-platform-filter").addEventListener("change", (e) => {
    state.adPlatformFilter = e.target.value;
    renderAdArchive();
  });

  document.getElementById("ad-archive-body").addEventListener("click", (e) => {
    const btn = e.target.closest("[data-view-proof]");
    if (!btn) return;
    openProofModal(btn.dataset.viewProof);
  });

  document.getElementById("download-proof-json").addEventListener("click", () => {
    const entry = state.adArchive.find((e) => e.id === state.activeProofId);
    if (!entry) return;
    const content = JSON.stringify({ watermark: SITE_CONFIG.brand.watermark, proof: entry }, null, 2);
    triggerDownload(`vintushtech_${entry.id.toLowerCase()}_proof_demo.json`, content, "application/json");
    showToast(`Downloaded ${entry.id} proof JSON.`);
  });

  // Filing Reminders toggles
  document.getElementById("reminder-list").addEventListener("click", (e) => {
    const btn = e.target.closest("[data-rem-id]");
    if (!btn) return;
    const rem = state.reminders.find((r) => r.id === btn.dataset.remId);
    if (!rem) return;
    if (btn.dataset.remChannel === "email") rem.emailEnabled = !rem.emailEnabled;
    if (btn.dataset.remChannel === "whatsapp") rem.whatsappEnabled = !rem.whatsappEnabled;
    renderReminders();
  });

  // Pillar 3 Vault filters & search
  document.getElementById("vault-filters").addEventListener("click", (e) => {
    const btn = e.target.closest("[data-vault-cat]");
    if (!btn) return;
    state.vaultCategory = btn.dataset.vaultCat;
    renderVaultFilters();
    renderVaultTable();
  });

  document.getElementById("vault-search").addEventListener("input", (e) => {
    state.vaultSearch = e.target.value;
    renderVaultTable();
  });

  // Export Pack modal & downloads
  document.getElementById("open-export-btn").addEventListener("click", openExportModal);

  document.getElementById("download-export-json").addEventListener("click", () => {
    const payload = buildExportPayload();
    triggerDownload("vintushtech_audit_export_demo.json", JSON.stringify(payload, null, 2), "application/json");
    showToast("Sample JSON export pack downloaded.");
  });

  document.getElementById("download-export-csv").addEventListener("click", () => {
    const payload = buildExportPayload();
    triggerDownload("vintushtech_audit_export_demo.csv", buildExportCsv(payload), "text/csv;charset=utf-8");
    showToast("Sample CSV export pack downloaded.");
  });

  // Close modals (buttons, backdrop click, Escape key)
  document.querySelectorAll("[data-close-modal]").forEach((btn) => {
    btn.addEventListener("click", () => closeModal(btn.dataset.closeModal));
  });

  document.querySelectorAll(".modal-backdrop").forEach((backdrop) => {
    backdrop.addEventListener("click", (e) => {
      if (e.target === backdrop) backdrop.hidden = true;
    });
  });

  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape") {
      closeModal("proof-modal");
      closeModal("export-modal");
    }
  });
}

/* ---------- Boot ---------- */
function init() {
  renderAuditSection();
  renderAdArchive();
  renderReminders();
  renderVaultFilters();
  renderVaultTable();

  // Pre-load the compliant webinar ad in the live checker so visitors see a working rule check immediately
  const initialPreset = SITE_CONFIG.adPresets.compliant;
  document.getElementById("ad-platform").value = initialPreset.platform;
  document.getElementById("ad-copy-input").value = initialPreset.text;
  renderAdCheckResult(evaluateAdCopy(initialPreset.text), initialPreset.platform, initialPreset.text);

  initEvents();
}

init();
