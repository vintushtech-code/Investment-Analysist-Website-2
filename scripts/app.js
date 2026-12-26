import { SITE_CONFIG } from '../config/site.config.js';

const NAV_ITEMS = [
  { href: 'index.html', label: 'Overview' },
  { href: 'advisory.html', label: 'Advisory & Fees' },
  { href: 'methodology.html', label: 'Methodology' },
  { href: 'insights.html', label: 'Insights & Academy' },
  { href: 'compliance.html', label: 'SEBI Compliance' },
  { href: 'enquiry.html', label: 'Start Enquiry' },
];

function getCurrentPage() {
  const path = window.location.pathname.split('/').pop();
  return path && path.length > 0 ? path : 'index.html';
}

/* ==========================================================================
   1. Shared Shell Injection (Top Strip, Header, Mobile Drawer, Footer)
   ========================================================================== */
function renderShell() {
  const current = getCurrentPage();
  const c = SITE_CONFIG.complaintsCurrent;
  const reg = SITE_CONFIG.regulatory;

  const topStripMount = document.getElementById('site-top-strip');
  if (topStripMount) {
    topStripMount.innerHTML = `
      <div class="top-strip">
        <div class="container top-strip-inner">
          <div class="complaints-strip" aria-label="SEBI Monthly Investor Complaints Summary">
            <span class="strip-badge">SEBI Investor Complaints</span>
            <div class="strip-metrics">
              <span>Month: <strong>${c.month}</strong></span>
              <span>Pending Start: <strong>${c.pendingStart}</strong></span>
              <span>Received: <strong>${c.received}</strong></span>
              <span>Resolved: <strong>${c.resolved}</strong></span>
              <span>Pending End: <strong>${c.pendingEnd}</strong></span>
              <span>Avg Resolution: <strong>${c.avgResolutionDays}</strong></span>
              <a class="strip-link" href="compliance.html#complaints-ledger">Full Disclosure →</a>
            </div>
          </div>
          <div class="top-controls">
            <div class="ctrl-group" role="group" aria-label="Text size">
              <button type="button" class="ctrl-btn" data-scale="0.92">A-</button>
              <button type="button" class="ctrl-btn" data-scale="1">A</button>
              <button type="button" class="ctrl-btn" data-scale="1.10">A+</button>
            </div>
            <div class="ctrl-group">
              <button type="button" class="ctrl-btn" id="theme-toggle" aria-label="Toggle color theme">Dark</button>
            </div>
          </div>
        </div>
      </div>
    `;
  }

  const headerMount = document.getElementById('site-header');
  if (headerMount) {
    const linksHtml = NAV_ITEMS.map(item => `
      <a class="nav-link ${current === item.href ? 'active' : ''}" href="${item.href}">${item.label}</a>
    `).join('');

    headerMount.innerHTML = `
      <header class="site-header">
        <div class="container nav-inner">
          <a href="index.html" class="brand-lockup">
            <span class="brand-mark">${SITE_CONFIG.brand.monogram}</span>
            <span class="brand-text">
              <span class="brand-name">${SITE_CONFIG.brand.name}</span>
              <span class="brand-sub">${SITE_CONFIG.brand.tagline}</span>
            </span>
          </a>
          <nav class="nav-links" aria-label="Primary Navigation">
            ${linksHtml}
          </nav>
          <div class="nav-actions">
            <a href="compliance.html" class="sebi-pill" title="SEBI Registered Investment Adviser">
              <span class="sebi-dot"></span>
              <span>SEBI IA · ${reg.sebiRegNo}</span>
            </a>
            <button type="button" class="menu-toggle" id="menu-open" aria-label="Open navigation menu" aria-expanded="false">
              <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                <line x1="3" y1="6" x2="21" y2="6"></line>
                <line x1="3" y1="12" x2="21" y2="12"></line>
                <line x1="3" y1="18" x2="21" y2="18"></line>
              </svg>
            </button>
          </div>
        </div>
      </header>
      <div class="mobile-drawer" id="mobile-drawer" aria-hidden="true">
        <div class="drawer-panel">
          <div class="drawer-header">
            <span class="brand-name">${SITE_CONFIG.brand.name}</span>
            <button type="button" class="menu-toggle" id="menu-close" aria-label="Close navigation menu">✕</button>
          </div>
          <div class="sebi-pill" style="display:inline-flex; align-self:flex-start;">
            <span class="sebi-dot"></span>
            <span>SEBI IA · ${reg.sebiRegNo}</span>
          </div>
          <nav class="drawer-nav" aria-label="Mobile Navigation">
            ${linksHtml}
          </nav>
          <div style="margin-top:auto; font-size:0.8rem; color:var(--text-muted); border-top:1px solid var(--border-hairline); padding-top:1rem;">
            <div><strong>Principal Officer:</strong> ${reg.principalOfficer}</div>
            <div style="margin-top:0.25rem;">${SITE_CONFIG.contact.email}</div>
          </div>
        </div>
      </div>
    `;
  }

  const footerMount = document.getElementById('site-footer');
  if (footerMount) {
    footerMount.innerHTML = `
      <footer class="site-footer">
        <div class="container">
          <div class="footer-grid">
            <div class="footer-col">
              <div class="brand-lockup" style="margin-bottom:0.85rem;">
                <span class="brand-mark">${SITE_CONFIG.brand.monogram}</span>
                <span class="brand-text">
                  <span class="brand-name">${SITE_CONFIG.brand.name}</span>
                  <span class="brand-sub">SEBI Registered Investment Adviser</span>
                </span>
              </div>
              <p style="font-size:0.88rem; color:var(--text-secondary); margin:0 0 0.85rem;">
                Independent, fee-only fiduciary wealth planning and portfolio architecture. Zero product commissions, zero conflict of interest.
              </p>
              <div class="mono" style="font-size:0.78rem; color:var(--brand-accent);">
                SEBI Reg: ${reg.sebiRegNo} · BSE IAASB: 2849
              </div>
            </div>
            <div class="footer-col">
              <h4>Advisory</h4>
              <ul class="footer-links">
                <li><a href="index.html">Overview & Thesis</a></li>
                <li><a href="advisory.html">Mandates & Fee Cap</a></li>
                <li><a href="methodology.html">6-Stage Methodology</a></li>
                <li><a href="insights.html">Research & Academy</a></li>
              </ul>
            </div>
            <div class="footer-col">
              <h4>Governance</h4>
              <ul class="footer-links">
                <li><a href="compliance.html">SEBI Particulars</a></li>
                <li><a href="compliance.html#complaints-ledger">Complaints Ledger</a></li>
                <li><a href="compliance.html#investor-charter">Investor Charter</a></li>
                <li><a href="${reg.scoresUrl}" target="_blank" rel="noopener">SEBI SCORES 2.0 ↗</a></li>
                <li><a href="${reg.odrUrl}" target="_blank" rel="noopener">SMART ODR Portal ↗</a></li>
              </ul>
            </div>
            <div class="footer-col">
              <h4>Registered Office</h4>
              <ul class="footer-links">
                <li>${reg.registeredAddress}</li>
                <li class="mono">${SITE_CONFIG.contact.phone}</li>
                <li><a href="mailto:${SITE_CONFIG.contact.email}">${SITE_CONFIG.contact.email}</a></li>
                <li><a href="enquiry.html" class="btn btn-primary btn-sm" style="margin-top:0.35rem;">Book Discovery Call →</a></li>
              </ul>
            </div>
          </div>

          <div class="statutory-box">
            <strong>Statutory SEBI Disclosure (${reg.circularRef}):</strong>
            Registered Name: <strong>${reg.registeredName}</strong> | Category: <strong>${reg.entityType}</strong> |
            SEBI Registration No.: <span class="mono">${reg.sebiRegNo}</span> | Validity: ${reg.validity} |
            ${reg.iaasbMembership}.<br/>
            <strong>Standard Risk Warning:</strong> Investment in securities market are subject to market risks. Read all the related documents carefully before investing. Registration granted by SEBI, membership of BASL/IAASB (BSE Limited), and certification from NISM in no way guarantee performance of the intermediary or provide any assurance of returns to investors.
          </div>

          <div class="footer-bottom">
            <span>© 2026 ${SITE_CONFIG.brand.name}. All rights reserved.</span>
            <span>Fee-Only Fiduciary · Zero Commission Distribution</span>
          </div>
        </div>
      </footer>
    `;
  }
}

/* ==========================================================================
   2. Theme, Font Scale & Mobile Drawer Controls
   ========================================================================== */
function initControls() {
  const savedTheme = localStorage.getItem('sf_theme') || 'light';
  document.documentElement.setAttribute('data-theme', savedTheme);

  const themeBtn = document.getElementById('theme-toggle');
  const updateThemeBtn = (t) => {
    if (themeBtn) themeBtn.textContent = t === 'dark' ? 'Light' : 'Dark';
  };
  updateThemeBtn(savedTheme);

  themeBtn?.addEventListener('click', () => {
    const next = document.documentElement.getAttribute('data-theme') === 'dark' ? 'light' : 'dark';
    document.documentElement.setAttribute('data-theme', next);
    localStorage.setItem('sf_theme', next);
    updateThemeBtn(next);
  });

  const savedScale = localStorage.getItem('sf_scale') || '1';
  document.documentElement.style.setProperty('--font-scale', savedScale);
  const scaleBtns = document.querySelectorAll('[data-scale]');
  const syncScaleBtns = (val) => {
    scaleBtns.forEach(b => b.classList.toggle('active', b.dataset.scale === val));
  };
  syncScaleBtns(savedScale);
  scaleBtns.forEach(btn => {
    btn.addEventListener('click', () => {
      const val = btn.dataset.scale;
      document.documentElement.style.setProperty('--font-scale', val);
      localStorage.setItem('sf_scale', val);
      syncScaleBtns(val);
    });
  });

  const drawer = document.getElementById('mobile-drawer');
  const openBtn = document.getElementById('menu-open');
  const closeBtn = document.getElementById('menu-close');
  const toggleDrawer = (show) => {
    if (!drawer) return;
    drawer.classList.toggle('open', show);
    drawer.setAttribute('aria-hidden', String(!show));
    openBtn?.setAttribute('aria-expanded', String(show));
  };
  openBtn?.addEventListener('click', () => toggleDrawer(true));
  closeBtn?.addEventListener('click', () => toggleDrawer(false));
  drawer?.addEventListener('click', (e) => {
    if (e.target === drawer) toggleDrawer(false);
  });
}

/* ==========================================================================
   3. Page-Specific Interactive Widgets
   ========================================================================== */
function formatINR(num) {
  if (num >= 10000000) return `₹${(num / 10000000).toFixed(2)} Cr`;
  if (num >= 100000) return `₹${(num / 100000).toFixed(2)} L`;
  return `₹${Math.round(num).toLocaleString('en-IN')}`;
}

function initFeeDragSimulator() {
  const corpusInput = document.getElementById('sim-corpus');
  const yearsInput = document.getElementById('sim-years');
  const dragInput = document.getElementById('sim-drag');
  if (!corpusInput || !yearsInput || !dragInput) return;

  const update = () => {
    const corpusLakhs = Number(corpusInput.value);
    const years = Number(yearsInput.value);
    const dragPct = Number(dragInput.value);
    const corpus = corpusLakhs * 100000;
    const grossRate = 0.12;
    const directVal = corpus * Math.pow(1 + grossRate, years);
    const regularVal = corpus * Math.pow(1 + (grossRate - dragPct / 100), years);
    const lost = directVal - regularVal;

    document.getElementById('sim-corpus-val').textContent = formatINR(corpus);
    document.getElementById('sim-years-val').textContent = `${years} Years`;
    document.getElementById('sim-drag-val').textContent = `${dragPct.toFixed(2)}% p.a.`;

    document.getElementById('out-direct').textContent = formatINR(directVal);
    document.getElementById('out-regular').textContent = formatINR(regularVal);
    document.getElementById('out-saved').textContent = formatINR(lost);
  };

  [corpusInput, yearsInput, dragInput].forEach(el => el.addEventListener('input', update));
  update();
}

function initFeeCapEstimator() {
  const auaSlider = document.getElementById('cap-aua');
  if (!auaSlider) return;

  const update = () => {
    const auaLakhs = Number(auaSlider.value);
    const aua = auaLakhs * 100000;
    const sebiMaxAuaFee = aua * 0.025;
    const sankalpAuaFee = aua * 0.0085;
    const fixedCap = 151000;
    const recommended = aua >= 15000000 ? 'AUA Mode (0.85% p.a.)' : 'Fixed-Fee Mandate';

    document.getElementById('cap-aua-val').textContent = formatINR(aua);
    document.getElementById('cap-sebi-aua').textContent = formatINR(sebiMaxAuaFee);
    document.getElementById('cap-sankalp-aua').textContent = formatINR(Math.min(sankalpAuaFee, sebiMaxAuaFee));
    document.getElementById('cap-fixed-ceiling').textContent = formatINR(fixedCap);
    document.getElementById('cap-recommended').textContent = recommended;
  };

  auaSlider.addEventListener('input', update);
  update();
}

function initInsightsPage() {
  const grid = document.getElementById('briefs-grid');
  const filterBar = document.getElementById('briefs-filter');
  const modal = document.getElementById('brief-modal');
  if (!grid || !filterBar) return;

  const briefs = SITE_CONFIG.researchBriefs;
  const categories = ['All', ...new Set(briefs.map(b => b.category))];
  let activeCat = 'All';

  filterBar.innerHTML = categories.map(cat => `
    <button type="button" class="filter-btn ${cat === 'All' ? 'active' : ''}" data-cat="${cat}">${cat}</button>
  `).join('');

  const renderCards = () => {
    const list = activeCat === 'All' ? briefs : briefs.filter(b => b.category === activeCat);
    grid.innerHTML = list.map(b => `
      <article class="card" style="display:flex; flex-direction:column; justify-content:space-between; gap:1rem;">
        <div>
          <div style="display:flex; justify-content:space-between; align-items:center; gap:0.5rem; margin-bottom:0.75rem;">
            <span class="tag">${b.category}</span>
            <span class="mono" style="font-size:0.75rem; color:var(--text-muted);">${b.date} · ${b.readTime}</span>
          </div>
          <h3 style="font-size:1.15rem; margin:0 0 0.6rem; line-height:1.35;">${b.title}</h3>
          <p style="font-size:0.9rem; color:var(--text-secondary); margin:0;">${b.summary}</p>
        </div>
        <button type="button" class="btn btn-outline btn-sm" data-read-brief="${b.id}" style="align-self:flex-start;">Read Full Brief →</button>
      </article>
    `).join('');

    grid.querySelectorAll('[data-read-brief]').forEach(btn => {
      btn.addEventListener('click', () => {
        const item = briefs.find(x => x.id === btn.dataset.readBrief);
        if (!item || !modal) return;
        document.getElementById('modal-cat').textContent = `${item.category} · ${item.date}`;
        document.getElementById('modal-title').textContent = item.title;
        document.getElementById('modal-body').textContent = item.body;
        document.getElementById('modal-takeaways').innerHTML = item.takeaways.map(t => `<li>${t}</li>`).join('');
        modal.classList.add('open');
      });
    });
  };

  filterBar.querySelectorAll('.filter-btn').forEach(btn => {
    btn.addEventListener('click', () => {
      activeCat = btn.dataset.cat;
      filterBar.querySelectorAll('.filter-btn').forEach(b => b.classList.toggle('active', b === btn));
      renderCards();
    });
  });

  document.getElementById('modal-close')?.addEventListener('click', () => modal?.classList.remove('open'));
  modal?.addEventListener('click', (e) => {
    if (e.target === modal) modal.classList.remove('open');
  });

  renderCards();

  // Emergency Runway & Equity Band Quick-Check
  const expInput = document.getElementById('qc-expense');
  const horizonInput = document.getElementById('qc-horizon');
  if (expInput && horizonInput) {
    const updateQC = () => {
      const exp = Number(expInput.value);
      const yrs = Number(horizonInput.value);
      const runway = exp * 9;
      const eqBand = yrs >= 10 ? '70% – 80% Equity' : yrs >= 5 ? '50% – 65% Equity' : '15% – 30% Equity';
      document.getElementById('qc-exp-val').textContent = formatINR(exp) + '/mo';
      document.getElementById('qc-hor-val').textContent = `${yrs} Years`;
      document.getElementById('qc-runway').textContent = formatINR(runway);
      document.getElementById('qc-band').textContent = eqBand;
    };
    [expInput, horizonInput].forEach(el => el.addEventListener('input', updateQC));
    updateQC();
  }
}

function initFaqsAndLedger() {
  const faqMount = document.getElementById('faq-list');
  if (faqMount) {
    faqMount.innerHTML = SITE_CONFIG.faqs.map((item, idx) => `
      <div class="faq-item ${idx === 0 ? 'open' : ''}">
        <button type="button" class="faq-trigger">
          <span>${item.q}</span>
          <span class="mono">${idx === 0 ? '−' : '+'}</span>
        </button>
        <div class="faq-panel">${item.a}</div>
      </div>
    `).join('');

    faqMount.querySelectorAll('.faq-trigger').forEach(btn => {
      btn.addEventListener('click', () => {
        const parent = btn.closest('.faq-item');
        const isOpen = parent.classList.toggle('open');
        btn.querySelector('.mono').textContent = isOpen ? '−' : '+';
      });
    });
  }

  const ledgerBody = document.getElementById('complaints-ledger-body');
  if (ledgerBody) {
    ledgerBody.innerHTML = SITE_CONFIG.complaintsHistory.map(row => `
      <tr>
        <td><strong>${row.month}</strong></td>
        <td class="mono">${row.pendingStart}</td>
        <td class="mono">${row.received}</td>
        <td class="mono">${row.resolved}</td>
        <td class="mono">${row.pendingEnd}</td>
        <td class="mono">${row.over3m}</td>
        <td class="mono">${row.avgDays}</td>
      </tr>
    `).join('');
  }
}

function initEnquiryForm() {
  const form = document.getElementById('enquiry-form');
  if (!form) return;
  const output = document.getElementById('enquiry-confirmation');

  form.addEventListener('submit', async (e) => {
    e.preventDefault();
    const data = new FormData(form);
    const name = data.get('fullName');
    const mandate = data.get('mandate');
    const horizon = data.get('horizon');
    const surplus = data.get('surplus');

    try {
      await fetch('/', {
        method: 'POST',
        headers: { 'Content-Type': 'application/x-www-form-urlencoded' },
        body: new URLSearchParams(data).toString(),
      });
    } catch (_) {
      // Local static preview fallback; Netlify captures POST in production.
    }

    if (output) {
      output.style.display = 'block';
      output.innerHTML = `
        <div class="eyebrow">Discovery Request Logged</div>
        <h3 style="margin:0 0 0.5rem;">Thank you, ${name}.</h3>
        <p style="margin:0 0 0.75rem; color:var(--text-secondary);">
          Your preliminary brief for <strong>${mandate}</strong> (Horizon: <strong>${horizon}</strong>, Investable Base: <strong>${surplus}</strong>) has been prepared.
          To schedule your 30-minute fiduciary discovery call, email this reference to
          <a href="mailto:${SITE_CONFIG.contact.email}" style="color:var(--brand-accent); text-decoration:underline;">${SITE_CONFIG.contact.email}</a>
          or call <span class="mono">${SITE_CONFIG.contact.phone}</span>.
        </p>
        <div class="mono" style="font-size:0.78rem; color:var(--text-muted);">
          Note: No advisory relationship or fee obligation is created until a formal Client Agreement & Risk Profile is signed per SEBI IA Regulations.
        </div>
      `;
      output.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
    }
  });
}

document.addEventListener('DOMContentLoaded', () => {
  renderShell();
  initControls();
  initFeeDragSimulator();
  initFeeCapEstimator();
  initInsightsPage();
  initFaqsAndLedger();
  initEnquiryForm();
});
