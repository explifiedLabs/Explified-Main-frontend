import React, { useEffect, useRef } from "react";

/* Ported from summify_by_explified_trello_power_up_landing_page.html. The markup and script are the original ones;
   all CSS is scoped under .smf. Navbar and Footer come from LandingLayout. */
export default function SummifyLandingNew() {
  const host = useRef(null);

  useEffect(() => {
    document.title =
      "Summify by Explified — Turn Trello Chaos into Clear Insights";
    let meta = document.querySelector('meta[name="description"]');
    if (!meta) {
      meta = document.createElement("meta");
      meta.name = "description";
      document.head.appendChild(meta);
    }
    meta.content =
      "Summify by Explified — Turn Trello Chaos into Clear Insights";

    // A fresh node per mount, so React StrictMode never binds events twice
    const root = document.createElement("div");
    root.innerHTML = MARKUP;
    host.current.appendChild(root);
    const stop = runPage(root);

    return () => {
      stop();
      root.remove();
      document.title = "Explified";
    };
  }, []);

  return (
    <div className="smf">
      <style>{CSS}</style>
      <div ref={host} />
    </div>
  );
}

const MARKUP = String.raw`<div class="bg-grid" aria-hidden="true"></div>
  <div class="bg-glow" aria-hidden="true"></div>

  <!-- ========================================================================
       1. STICKY GLASSMORPHIC NAVBAR
       ======================================================================== -->
  

  <main>
    <!-- ======================================================================
         2. HERO SECTION
         ====================================================================== -->
    <section class="hero">
      <div class="hero-float-pill fp-1">Board Utilities</div>
      <div class="hero-float-pill fp-2">PDF Reporting</div>
      <div class="hero-float-pill fp-3">File Management</div>
      <div class="hero-float-pill fp-4">Zero Config</div>

      <div class="container">
        <div class="hero-badge">
          <span class="dot"></span>
          <span>Made by Explified • 100+ Boards • Board Utilities &amp; File Management</span>
        </div>

        <h1 class="hero-title">
          <span class="slate">Turn Trello Chaos into</span><br />
          <span class="teal-underline">Clear Insights.</span>
        </h1>

        <p class="hero-subtitle">
          Stop digging through endless lists of cards. Summify transforms scattered Trello boards into a compact, executive-ready dashboard with List Summaries, deep multi-filter task analysis, and one-click PDF reporting.
        </p>

        <div class="hero-ctas">
          <a
            href="https://trello.com/power-ups/69b424a01952fa85643762dd"
            target="_blank"
            rel="noopener noreferrer"
            class="btn btn-primary"
          >
            Add Power-Up to Trello <span aria-hidden="true">→</span>
          </a>
          <a href="#demo" class="btn btn-secondary">Try Live Dashboard</a>
          <button type="button" class="btn btn-ghost" id="openInstallHero">Quick Install Guide</button>
        </div>

        <!-- Hero Visual Mockup -->
        <div class="hero-mockup-frame">
          <div class="hero-window-bar">
            <div class="window-dots" aria-hidden="true"><span></span><span></span><span></span></div>
            <span>Summify — Native Trello Reporting Preview</span>
            <span style="color: var(--teal); font-weight: 600;">● Live Sync</span>
          </div>

          <div class="hero-light-sheet">
            <div class="hls-head">
              <div>
                <div class="hls-title">
                  <svg width="18" height="18" viewBox="0 0 24 24" fill="none" aria-hidden="true">
                    <rect x="3" y="2" width="18" height="18" rx="3" stroke="#0c66e4" stroke-width="2" />
                    <rect x="7" y="6" width="10" height="5" rx="1" stroke="#0c66e4" stroke-width="1.6" />
                    <path d="M9.5 20V23L12 21.3L14.5 23V20" fill="#0c66e4" />
                  </svg>
                  Summify Dashboard
                </div>
                <div class="hls-sub">Board: My Trello board</div>
              </div>
              <a href="#demo" class="btn-pdf">
                <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4"><path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"/><polyline points="7 10 12 15 17 10"/><line x1="12" y1="15" x2="12" y2="3"/></svg>
                Download PDF
              </a>
            </div>

            <div class="hls-kpis">
              <div class="hls-kpi blue">
                <div class="hls-kpi-label">Total Tasks</div>
                <div class="hls-kpi-num">11</div>
              </div>
              <div class="hls-kpi green">
                <div class="hls-kpi-label">Completed</div>
                <div class="hls-kpi-num">1</div>
              </div>
              <div class="hls-kpi red">
                <div class="hls-kpi-label">Running Late</div>
                <div class="hls-kpi-num">1</div>
              </div>
            </div>

            <div class="hls-list-preview">
              <strong>List Summary (4 Lists)</strong>
              <div class="mini-bar-track" aria-hidden="true">
                <div class="mini-bar-done"></div>
                <div class="mini-bar-pending"></div>
                <div class="mini-bar-late"></div>
              </div>
              <span><strong style="color:#d97706;">9</strong> Pending • <strong style="color:#1f845a;">1</strong> Done • <strong style="color:#c9372c;">1</strong> Overdue</span>
            </div>
          </div>

          <div style="text-align: center;">
            <a href="#demo" class="hero-demo-hint">Explore Interactive Demo ↓</a>
          </div>
        </div>
      </div>
    </section>

    <!-- ======================================================================
         3. STATS / TRUST STRIP
         ====================================================================== -->
    <div class="trust-strip">
      <div class="container trust-grid">
        <div>
          <div class="trust-num">100+ <span>Boards</span></div>
          <div class="trust-label">Running Summify on Trello</div>
        </div>
        <div>
          <div class="trust-num">4 Filter <span>Modes</span></div>
          <div class="trust-label">Status, Member, Labels &amp; Date</div>
        </div>
        <div>
          <div class="trust-num">1-Click <span>PDF</span></div>
          <div class="trust-label">Exports your exact filtered view</div>
        </div>
      </div>
    </div>

    <!-- ======================================================================
         4. BEFORE VS. AFTER STRIP
         ====================================================================== -->
    <section class="section">
      <div class="container">
        <div class="section-eyebrow">Why Teams Switch</div>
        <h2 class="section-heading">Clarity over <span class="muted">manual board checks.</span></h2>

        <div class="ba-grid">
          <div class="ba-card before">
            <span class="ba-tag">Without Summify</span>
            <ul class="ba-list">
              <li><span style="color:#f87171;">✕</span> Opening dozens of lists just to count pending work.</li>
              <li><span style="color:#f87171;">✕</span> Losing track of overdue cards buried in backlog columns.</li>
              <li><span style="color:#f87171;">✕</span> Taking messy cropped screenshots for weekly updates.</li>
              <li><span style="color:#f87171;">✕</span> Manually copying card names and due dates into spreadsheets.</li>
            </ul>
          </div>
          <div class="ba-card after">
            <span class="ba-tag">With Summify</span>
            <ul class="ba-list">
              <li><span style="color:var(--teal);">✓</span> Instant Total, Completed &amp; Running Late KPI strip.</li>
              <li><span style="color:var(--teal);">✓</span> Automatic Pending breakdown for every list on your board.</li>
              <li><span style="color:var(--teal);">✓</span> Instant filtering across members, unnamed labels &amp; dates.</li>
              <li><span style="color:var(--teal);">✓</span> Crisp one-click PDF report of your exact filtered view.</li>
            </ul>
          </div>
        </div>
      </div>
    </section>

    <!-- ======================================================================
         5. INTERACTIVE SUMMIFY LIVE DASHBOARD DEMO (#demo)
         ====================================================================== -->
    <section class="section" id="demo">
      <div class="container">
        <div class="section-eyebrow">Interactive Sandbox</div>
        <h2 class="section-heading">Experience Summify <span class="muted">Live</span></h2>
        <p class="section-sub">
          Switch boards, flip between native Atlassian Light and Explified Dark UI, click list rows to filter, filter by unnamed color labels or calendar date, click any status pill to cycle DONE / PENDING / OVERDUE, and generate a real filtered PDF report preview.
        </p>

        <!-- Control Toolbar -->
        <div class="demo-toolbar">
          <div class="demo-controls-left">
            <div class="board-pill-group" role="tablist" aria-label="Select Trello Board">
              <button type="button" class="seg-btn active" data-board="myBoard">My Trello board</button>
              <button type="button" class="seg-btn" data-board="q4Launch">Q4 Product Launch</button>
              <button type="button" class="seg-btn" data-board="agencySprint">Client Agency Sprint</button>
            </div>

            <div class="theme-toggle-group" role="group" aria-label="Toggle UI Theme">
              <button type="button" class="seg-btn active-blue" id="themeLightBtn">Atlassian Light</button>
              <button type="button" class="seg-btn" id="themeDarkBtn">Explified Dark</button>
            </div>
          </div>

          <div class="demo-tip">Tip: Click any status pill to cycle DONE / PENDING / OVERDUE</div>
        </div>

        <!-- Summify Dashboard App Frame -->
        <div class="summify-app" id="summifyApp">
          <div class="sa-header">
            <div class="sa-title-group">
              <span class="summify-mark-badge" aria-hidden="true">
                <svg width="18" height="18" viewBox="0 0 24 24" fill="none">
                  <rect x="4" y="2.5" width="16" height="17" rx="2.5" stroke="#ffffff" stroke-width="2" />
                  <rect x="7.5" y="6" width="9" height="5" rx="1" stroke="#67e8f9" stroke-width="1.6" />
                  <line x1="9.5" y1="8.5" x2="14.5" y2="8.5" stroke="#ffffff" stroke-width="1.6" stroke-linecap="round" />
                  <path d="M9.5 19.5V22.5L12 21L14.5 22.5V19.5" fill="#2dd4bf" />
                </svg>
              </span>
              <div>
                <h3>Summify Dashboard</h3>
                <div class="sa-board-sub">Board: <span id="activeBoardName">My Trello board</span></div>
              </div>
            </div>

            <div class="sa-header-actions">
              <span id="activeFilterChip" class="active-filter-chip" style="display: none;"></span>
              <button type="button" class="btn-pdf" id="openPdfBtn">
                <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4"><path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"/><polyline points="7 10 12 15 17 10"/><line x1="12" y1="15" x2="12" y2="3"/></svg>
                Download PDF
              </button>
            </div>
          </div>

          <div class="sa-body">
            <!-- Row 1: KPI Cards -->
            <div class="sa-kpis">
              <div class="sa-kpi-card blue">
                <div class="sa-kpi-label"><span>Total Tasks</span></div>
                <div class="sa-kpi-value" id="kpiTotal">11</div>
                <div class="sa-kpi-note" id="kpiTotalNote">Across 4 lists</div>
              </div>
              <div class="sa-kpi-card green">
                <div class="sa-kpi-label"><span>Completed</span><span id="kpiDonePct">9%</span></div>
                <div class="sa-kpi-value" id="kpiDone">1</div>
                <div class="progress-track"><div class="progress-fill" id="kpiDoneBar" style="width: 9%;"></div></div>
              </div>
              <div class="sa-kpi-card red">
                <div class="sa-kpi-label"><span>Running Late</span><span class="pulse-dot" id="kpiLatePulse"></span></div>
                <div class="sa-kpi-value" id="kpiLate">1</div>
                <div class="sa-kpi-note" id="kpiLateNote">Needs attention</div>
              </div>
            </div>

            <!-- Row 2: Intelligent List Summary -->
            <div class="sa-panel">
              <div class="sa-panel-head">
                <div class="sa-panel-title">List Summary</div>
                <div class="sa-panel-hint">Click any list row to filter Detailed Task Analysis below</div>
              </div>
              <div class="table-scroll">
                <table class="sa-table" aria-label="List Summary Table">
                  <thead>
                    <tr>
                      <th>List Name</th>
                      <th>Total Cards</th>
                      <th>Completed</th>
                      <th>Pending</th>
                      <th>Workload Bar</th>
                    </tr>
                  </thead>
                  <tbody id="listSummaryBody"></tbody>
                </table>
              </div>
            </div>

            <!-- Row 3: Detailed Task Analysis -->
            <div class="sa-panel">
              <div class="sa-panel-head">
                <div class="sa-panel-title">Detailed Task Analysis</div>
                <span class="active-filter-chip" id="showingCountBadge">Showing 11 of 11 tasks</span>
              </div>

              <div class="filter-bar">
                <input type="text" class="filter-input" id="filterSearch" placeholder="Search task..." aria-label="Search task" />
                <select class="filter-select" id="filterStatus" aria-label="Filter by Status">
                  <option value="ALL">Status: All</option>
                  <option value="DONE">DONE</option>
                  <option value="PENDING">PENDING</option>
                  <option value="OVERDUE">OVERDUE</option>
                </select>
                <select class="filter-select" id="filterMember" aria-label="Filter by Member">
                  <option value="ALL">Member: All</option>
                  <option value="Alex M.">Alex M.</option>
                  <option value="Maya R.">Maya R.</option>
                  <option value="Sam K.">Sam K.</option>
                  <option value="Priya D.">Priya D.</option>
                  <option value="Unassigned">Unassigned</option>
                </select>
                <select class="filter-select" id="filterLabel" aria-label="Filter by Label">
                  <option value="ALL">Label: All</option>
                  <option value="Backend">Backend (Blue)</option>
                  <option value="Design">Design (Purple)</option>
                  <option value="Urgent">Urgent (Red)</option>
                  <option value="QA">QA (Green)</option>
                  <option value="__orange">[Orange Label - Unnamed]</option>
                  <option value="__yellow">[Yellow Label - Unnamed]</option>
                </select>
                <select class="filter-select" id="filterDueMode" aria-label="Filter by Due Date">
                  <option value="ALL">Due Date: All</option>
                  <option value="OVERDUE">Overdue</option>
                  <option value="THIS_WEEK">Due This Week</option>
                  <option value="HAS_DATE">Has Due Date</option>
                  <option value="NO_DATE">No Due Date</option>
                  <option value="SPECIFIC">Specific Date...</option>
                </select>
                <input type="date" class="filter-input" id="filterSpecificDate" style="display: none; flex: 0 0 auto; min-width: 140px;" aria-label="Select specific due date" />
                <button type="button" class="btn-reset-filters" id="resetFiltersBtn">Reset Filters</button>
              </div>

              <div class="table-scroll">
                <table class="sa-table" aria-label="Detailed Task Analysis Table">
                  <thead>
                    <tr>
                      <th>Task</th>
                      <th>List</th>
                      <th>Members</th>
                      <th>Labels</th>
                      <th>Due Date</th>
                      <th>Status</th>
                    </tr>
                  </thead>
                  <tbody id="taskTableBody"></tbody>
                </table>
              </div>
              <div id="emptyTaskState" class="empty-state" style="display: none;">
                <p style="margin-bottom: 10px;">No tasks match your current filters.</p>
                <button type="button" class="btn-reset-filters" id="emptyClearBtn">Clear Filters</button>
              </div>
            </div>
          </div>
        </div>

        <div class="demo-footer-bar">
          <span>Ready to run this on your real Trello board?</span>
          <a href="https://trello.com/power-ups/69b424a01952fa85643762dd" target="_blank" rel="noopener noreferrer">
            Install Summify on Trello →
          </a>
        </div>
      </div>
    </section>

    <!-- ======================================================================
         6. BENTO FEATURES GRID (#features)
         ====================================================================== -->
    <section class="section" id="features">
      <div class="container">
        <div class="section-eyebrow">Key Features</div>
        <h2 class="section-heading">Everything needed for <span class="muted">clean Trello reporting.</span></h2>

        <div class="bento-grid">
          <div class="glass-card bento-card bento-wide">
            <div class="bento-icon blue">
              <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><rect x="3" y="3" width="7" height="9" rx="1"/><rect x="14" y="3" width="7" height="5" rx="1"/><rect x="14" y="12" width="7" height="9" rx="1"/><rect x="3" y="16" width="7" height="5" rx="1"/></svg>
            </div>
            <h3>The Big Picture, Instantly</h3>
            <p>High-visibility Total Tasks, Completed Items, and Running Late stat widgets give you an immediate pulse check on board health and deadlines.</p>
            <div class="bento-visual" style="display: grid; grid-template-columns: repeat(3, 1fr); gap: 8px; text-align: center;">
              <div style="border-top: 3px solid #0c66e4; padding-top: 6px;"><strong style="font-size: 1.2rem; color: #388bff;">11</strong><div style="font-size: 0.68rem; color: #94a3b8;">TOTAL</div></div>
              <div style="border-top: 3px solid #1f845a; padding-top: 6px;"><strong style="font-size: 1.2rem; color: #2dd4bf;">1</strong><div style="font-size: 0.68rem; color: #94a3b8;">DONE</div></div>
              <div style="border-top: 3px solid #c9372c; padding-top: 6px;"><strong style="font-size: 1.2rem; color: #f87171;">1</strong><div style="font-size: 0.68rem; color: #94a3b8;">LATE</div></div>
            </div>
          </div>

          <div class="glass-card bento-card">
            <div class="bento-icon">
              <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><line x1="8" y1="6" x2="21" y2="6"/><line x1="8" y1="12" x2="21" y2="12"/><line x1="8" y1="18" x2="21" y2="18"/><line x1="3" y1="6" x2="3.01" y2="6"/><line x1="3" y1="12" x2="3.01" y2="12"/><line x1="3" y1="18" x2="3.01" y2="18"/></svg>
            </div>
            <h3>Intelligent List Summaries</h3>
            <p>Total vs. Completed plus a dedicated Pending Tasks count per list to pinpoint overloaded stages in your workflow.</p>
          </div>

          <div class="glass-card bento-card">
            <div class="bento-icon blue">
              <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><rect x="3" y="4" width="18" height="16" rx="2"/><line x1="3" y1="10" x2="21" y2="10"/></svg>
            </div>
            <h3>Native High-Density UI</h3>
            <p>Compact, Atlassian-inspired layout engineered for scanning dozens of cards comfortably without visual clutter.</p>
          </div>

          <div class="glass-card bento-card bento-wide">
            <div class="bento-icon">
              <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><polygon points="22 3 2 3 10 12.46 10 19 14 21 14 12.46 22 3"/></svg>
            </div>
            <h3>Detailed Analysis &amp; Smart Filtering</h3>
            <p>Drill down in seconds by Status, Member, Custom Labels (including unnamed colored Trello labels), and a dynamic specific-date Calendar Picker.</p>
            <div class="bento-visual" style="display: flex; flex-wrap: wrap; gap: 6px; align-items: center;">
              <span class="label-pill" style="background: #0c66e4;">Backend</span>
              <span class="label-pill" style="background: #8270db;">Design</span>
              <span class="label-unnamed" style="background: #f59e0b;" title="Unnamed orange label"></span>
              <span class="label-unnamed" style="background: #eab308;" title="Unnamed yellow label"></span>
              <span style="font-size: 0.74rem; color: #94a3b8; margin-left: 6px;">+ Calendar Date Picker</span>
            </div>
          </div>

          <div class="glass-card bento-card">
            <div class="bento-icon blue">
              <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"/><polyline points="14 2 14 8 20 8"/><line x1="12" y1="18" x2="12" y2="12"/><polyline points="9 15 12 18 15 15"/></svg>
            </div>
            <h3>One-Click Filtered PDF Reports</h3>
            <p>Generate clean, executive-ready PDF reports from your exact active filter view. No more messy screenshots.</p>
          </div>

          <div class="glass-card bento-card bento-wide">
            <div class="bento-icon">
              <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><polygon points="13 2 3 14 12 14 11 22 21 10 12 10 13 2"/></svg>
            </div>
            <h3>Zero Configuration Setup</h3>
            <p>Install once, open inside Trello, and Summify immediately reads your live board data—no manual field mapping or external account setup required.</p>
          </div>
        </div>
      </div>
    </section>

    <!-- ======================================================================
         7. HOW IT WORKS (#how-it-works)
         ====================================================================== -->
    <section class="section" id="how-it-works">
      <div class="container">
        <div class="section-eyebrow">How It Works</div>
        <h2 class="section-heading">From scattered cards to PDF <span class="muted">in four steps.</span></h2>

        <div class="steps-grid">
          <div class="glass-card step-card">
            <div class="step-num">1</div>
            <h3>Add Summify</h3>
            <p>Install from the <a href="https://trello.com/power-ups/69b424a01952fa85643762dd" target="_blank" rel="noopener noreferrer">Trello Power-Up Directory</a> in one click.</p>
          </div>
          <div class="glass-card step-card">
            <div class="step-num">2</div>
            <h3>Open Dashboard</h3>
            <p>Click Summify in your board header to load KPIs and List Summaries automatically.</p>
          </div>
          <div class="glass-card step-card">
            <div class="step-num">3</div>
            <h3>Slice &amp; Filter</h3>
            <p>Drill down by status, member, named or unnamed color labels, or a specific due date.</p>
          </div>
          <div class="glass-card step-card">
            <div class="step-num">4</div>
            <h3>Download PDF</h3>
            <p>Hit the blue Download PDF button to generate a clean report of your current filtered view.</p>
          </div>
        </div>
      </div>
    </section>

    <!-- ======================================================================
         8. WHY CHOOSE SUMMIFY & USE CASES (#use-cases)
         ====================================================================== -->
    <section class="section" id="use-cases">
      <div class="container">
        <div class="section-eyebrow">Why Choose Summify</div>
        <h2 class="section-heading">Built for managers, agencies <span class="muted">&amp; busy teams.</span></h2>

        <div class="why-pillars">
          <div class="glass-card pillar">
            <h3>Compact, Professional UI</h3>
            <p>Native Atlassian-inspired clarity maximized for data density so you see more in less scrolling.</p>
          </div>
          <div class="glass-card pillar">
            <h3>Zero Configuration</h3>
            <p>Reads your board instantly with no manual setup, custom fields, or spreadsheet imports.</p>
          </div>
          <div class="glass-card pillar">
            <h3>Made for Managers &amp; Teams</h3>
            <p>Keep projects on track with fast bottleneck detection and per-list workload visibility.</p>
          </div>
        </div>

        <div class="uc-tabs" id="ucTabs" role="tablist" aria-label="Role Use Cases">
          <button type="button" class="uc-tab active" data-uc="pm">Project Managers</button>
          <button type="button" class="uc-tab" data-uc="agency">Client Agencies</button>
          <button type="button" class="uc-tab" data-uc="product">Product Teams</button>
          <button type="button" class="uc-tab" data-uc="stakeholders">Stakeholder Reviews</button>
          <button type="button" class="uc-tab" data-uc="ops">Operations Leads</button>
        </div>

        <div class="glass-card uc-panel" id="ucPanel">
          <div>
            <div class="uc-col-label">Pain Point</div>
            <p id="ucPain"></p>
          </div>
          <div>
            <div class="uc-col-label">Recommended Filter Combo</div>
            <p id="ucFilter"></p>
          </div>
          <div>
            <div class="uc-col-label">PDF Report Output</div>
            <p id="ucOutput"></p>
          </div>
        </div>
      </div>
    </section>

    <!-- ======================================================================
         9. FAQ ACCORDION (#faq)
         ====================================================================== -->
    <section class="section" id="faq">
      <div class="container">
        <div style="text-align: center;">
          <div class="section-eyebrow">FAQ</div>
          <h2 class="section-heading">Frequently asked <span class="muted">questions.</span></h2>
        </div>

        <div class="faq-list" id="faqList">
          <div class="faq-item">
            <button type="button" class="faq-q" aria-expanded="false">
              <span>How do I install Summify on my Trello board?</span>
              <span class="faq-chevron">▾</span>
            </button>
            <div class="faq-a">Open the Summify listing in the Trello Power-Up Directory, click "Add Power-Up", choose your Trello board, and open Summify directly from the board header.</div>
          </div>
          <div class="faq-item">
            <button type="button" class="faq-q" aria-expanded="false">
              <span>Does the PDF export include only my filtered tasks?</span>
              <span class="faq-chevron">▾</span>
            </button>
            <div class="faq-a">Yes. Summify generates your PDF report from the exact active filter view—including your current Status, Member, Label, List, and Due Date selections—so you only share what matters.</div>
          </div>
          <div class="faq-item">
            <button type="button" class="faq-q" aria-expanded="false">
              <span>Does Summify work with unnamed colored Trello labels?</span>
              <span class="faq-chevron">▾</span>
            </button>
            <div class="faq-a">Yes. Unnamed colored labels are supported both inside the Detailed Task Analysis table (rendered cleanly as solid color bars) and in the Label filter dropdown.</div>
          </div>
          <div class="faq-item">
            <button type="button" class="faq-q" aria-expanded="false">
              <span>How does Summify calculate Pending vs. Overdue statuses?</span>
              <span class="faq-chevron">▾</span>
            </button>
            <div class="faq-a">Completed cards show as DONE, open cards past their due date show as OVERDUE (counted in Running Late), and all other active cards are counted as PENDING.</div>
          </div>
          <div class="faq-item">
            <button type="button" class="faq-q" aria-expanded="false">
              <span>Is any complex setup or account linking required?</span>
              <span class="faq-chevron">▾</span>
            </button>
            <div class="faq-a">No. Summify uses zero-configuration setup and reads your board data directly inside Trello with no external account linking or manual mapping needed.</div>
          </div>
          <div class="faq-item">
            <button type="button" class="faq-q" aria-expanded="false">
              <span>Does Summify modify or delete any of my Trello cards?</span>
              <span class="faq-chevron">▾</span>
            </button>
            <div class="faq-a">No. Summify is designed for reporting and visibility—it reads your board to compute KPIs, List Summaries, and downloadable reports without deleting or overwriting your cards.</div>
          </div>
        </div>
      </div>
    </section>

    <!-- ======================================================================
         10. FINAL CTA BANNER
         ====================================================================== -->
    <section class="section">
      <div class="container">
        <div class="cta-banner">
          <h2>Stop digging through lists. Start seeing the whole board.</h2>
          <p>Add Summify to your Trello board for instant KPI visibility, List Summaries, and one-click PDF reporting.</p>
          <div class="hero-ctas" style="margin-bottom: 0;">
            <a
              href="https://trello.com/power-ups/69b424a01952fa85643762dd"
              target="_blank"
              rel="noopener noreferrer"
              class="btn btn-primary"
            >
              Add Summify to Trello <span aria-hidden="true">→</span>
            </a>
            <button type="button" class="btn btn-secondary" id="openInstallCta">Quick Install Guide</button>
          </div>
        </div>
      </div>
    </section>
  </main>

  <!-- ========================================================================
       11. UNIFIED EXPLIFIED FOOTER
       ======================================================================== -->
  

  <!-- ========================================================================
       12. MODALS: ONE-CLICK PDF REPORT PREVIEW & QUICK INSTALL GUIDE
       ======================================================================== -->
  <div class="modal-backdrop" id="pdfModal" role="dialog" aria-modal="true" aria-labelledby="pdfModalTitle">
    <div class="modal-card pdf-modal">
      <button type="button" class="modal-close" id="closePdfModal" aria-label="Close PDF Preview">×</button>
      <div class="no-print">
        <h3 id="pdfModalTitle" style="font-size: 1.15rem; font-weight: 700;">One-Click PDF Report Preview</h3>
        <p style="font-size: 0.84rem; color: var(--text-muted); margin-top: 2px;">Generated from your current filtered dashboard view.</p>
      </div>

      <div class="pdf-paper" id="pdfPaperContent"></div>

      <div class="modal-actions no-print">
        <button type="button" class="btn-pdf" id="printPdfBtn">Print / Save as PDF</button>
        <button type="button" class="btn btn-secondary" style="padding: 9px 16px; font-size: 0.84rem;" id="downloadHtmlReportBtn">Download Report (.html)</button>
        <button type="button" class="btn btn-ghost" style="padding: 9px 16px; font-size: 0.84rem;" id="exportCsvBtn">Export CSV</button>
      </div>
    </div>
  </div>

  <div class="modal-backdrop" id="installModal" role="dialog" aria-modal="true" aria-labelledby="installModalTitle">
    <div class="modal-card">
      <button type="button" class="modal-close" id="closeInstallModal" aria-label="Close Install Guide">×</button>
      <h3 id="installModalTitle" style="font-size: 1.2rem; font-weight: 700;">Install Summify on Trello</h3>
      <p style="font-size: 0.86rem; color: var(--text-muted); margin-top: 4px;">Zero configuration required. Ready in under a minute.</p>

      <ol class="install-steps">
        <li><span class="install-num">1</span><span>Open the official <strong>Summify</strong> listing in the Trello Power-Up Directory.</span></li>
        <li><span class="install-num">2</span><span>Click <strong>Add Power-Up</strong> and select the Trello board you want to summarize.</span></li>
        <li><span class="install-num">3</span><span>Click <strong>Summify</strong> in your board header to view KPIs, filter tasks, and download PDF reports.</span></li>
      </ol>

      <div class="modal-actions">
        <a
          href="https://trello.com/power-ups/69b424a01952fa85643762dd"
          target="_blank"
          rel="noopener noreferrer"
          class="btn btn-primary"
        >
          Open Summify in Trello Directory →
        </a>
        <button type="button" class="btn btn-secondary" id="copyLinkBtn">Copy Power-Up Link</button>
      </div>
    </div>
  </div>

  <div class="toast" id="toast" role="status" aria-live="polite"></div>`;

function runPage(root) {
  let onKey;
  // Track timers so none keep running after leaving the page
  const timers = [];
  const setTimeout = (fn, ms) => {
    const id = window.setTimeout(fn, ms);
    timers.push(id);
    return id;
  };
  const setInterval = (fn, ms) => {
    const id = window.setInterval(fn, ms);
    timers.push(id);
    return id;
  };

  const SUMMIFY_URL = "https://trello.com/power-ups/69b424a01952fa85643762dd";
  const TODAY_STR = "2026-12-29";
  const WEEK_END_STR = "2027-01-05";

  const LABEL_META = {
    Backend: { name: "Backend", color: "#0c66e4", unnamed: false },
    Design: { name: "Design", color: "#8270db", unnamed: false },
    Urgent: { name: "Urgent", color: "#c9372c", unnamed: false },
    QA: { name: "QA", color: "#1f845a", unnamed: false },
    __orange: { name: "", color: "#f59e0b", unnamed: true },
    __yellow: { name: "", color: "#eab308", unnamed: true },
  };

  const MEMBER_COLORS = {
    "Alex M.": "#0c66e4",
    "Maya R.": "#8270db",
    "Sam K.": "#0d9488",
    "Priya D.": "#d97706",
    Unassigned: "#64748b",
  };

  // Seed Data: "My Trello board" matches screenshot KPIs (11 Total, 1 Completed, 1 Running Late)
  const BOARDS = {
    myBoard: {
      name: "My Trello board",
      lists: ["Trello Starter Guide", "Today", "This Week", "Later"],
      tasks: [
        {
          id: 1,
          title: "Capture cards from email, Slack & Teams",
          list: "Trello Starter Guide",
          member: "Alex M.",
          labels: ["Backend"],
          due: "2026-12-30",
          status: "PENDING",
        },
        {
          id: 2,
          title: "Dive into Trello board basics",
          list: "Trello Starter Guide",
          member: "Maya R.",
          labels: ["Design"],
          due: "",
          status: "PENDING",
        },
        {
          id: 3,
          title: "Download the Trello mobile app",
          list: "Trello Starter Guide",
          member: "Unassigned",
          labels: ["__yellow"],
          due: "",
          status: "PENDING",
        },
        {
          id: 4,
          title: "Manage your team's active projects",
          list: "Trello Starter Guide",
          member: "Priya D.",
          labels: ["QA"],
          due: "2027-01-02",
          status: "PENDING",
        },
        {
          id: 5,
          title: "Invite workspace members to board",
          list: "Trello Starter Guide",
          member: "Sam K.",
          labels: ["__orange"],
          due: "",
          status: "PENDING",
        },
        {
          id: 6,
          title: "Review starter automation rules",
          list: "Trello Starter Guide",
          member: "Unassigned",
          labels: ["Backend"],
          due: "2027-01-05",
          status: "PENDING",
        },
        {
          id: 7,
          title: "Publish Summify overview checklist",
          list: "Today",
          member: "Maya R.",
          labels: ["Design", "QA"],
          due: "2026-12-29",
          status: "DONE",
        },
        {
          id: 8,
          title: "Finalize Q1 label color taxonomy",
          list: "This Week",
          member: "Alex M.",
          labels: ["__orange"],
          due: "2026-12-30",
          status: "PENDING",
        },
        {
          id: 9,
          title: "Audit sprint backlog estimates",
          list: "This Week",
          member: "Priya D.",
          labels: ["Backend"],
          due: "2027-01-02",
          status: "PENDING",
        },
        {
          id: 10,
          title: "Prepare weekly PDF status deck",
          list: "This Week",
          member: "Sam K.",
          labels: ["__yellow"],
          due: "2027-01-05",
          status: "PENDING",
        },
        {
          id: 11,
          title: "Resolve legacy webhook timeout",
          list: "Later",
          member: "Alex M.",
          labels: ["Urgent", "Backend"],
          due: "2026-12-18",
          status: "OVERDUE",
        },
      ],
    },
    q4Launch: {
      name: "Q4 Product Launch",
      lists: ["Backlog", "In Progress", "QA Review", "Launched"],
      tasks: [
        {
          id: 101,
          title: "Finalize landing page copy",
          list: "Launched",
          member: "Maya R.",
          labels: ["Design"],
          due: "2026-12-20",
          status: "DONE",
        },
        {
          id: 102,
          title: "Set up analytics event tracking",
          list: "Launched",
          member: "Alex M.",
          labels: ["Backend"],
          due: "2026-12-21",
          status: "DONE",
        },
        {
          id: 103,
          title: "Configure production CDN rules",
          list: "Launched",
          member: "Sam K.",
          labels: ["Backend", "QA"],
          due: "2026-12-22",
          status: "DONE",
        },
        {
          id: 104,
          title: "Cross-browser mobile drawer QA",
          list: "QA Review",
          member: "Priya D.",
          labels: ["QA"],
          due: "2026-12-30",
          status: "PENDING",
        },
        {
          id: 105,
          title: "Verify PDF print margin styles",
          list: "QA Review",
          member: "Maya R.",
          labels: ["__yellow", "QA"],
          due: "2026-12-31",
          status: "PENDING",
        },
        {
          id: 106,
          title: "Fix dark mode contrast on badges",
          list: "In Progress",
          member: "Maya R.",
          labels: ["Design", "Urgent"],
          due: "2026-12-19",
          status: "OVERDUE",
        },
        {
          id: 107,
          title: "Record 60s product walkthrough",
          list: "In Progress",
          member: "Sam K.",
          labels: ["__orange"],
          due: "2027-01-02",
          status: "PENDING",
        },
        {
          id: 108,
          title: "Publish release changelog email",
          list: "In Progress",
          member: "Priya D.",
          labels: ["Design"],
          due: "2027-01-03",
          status: "PENDING",
        },
        {
          id: 109,
          title: "Update security FAQ entries",
          list: "Backlog",
          member: "Unassigned",
          labels: ["Backend"],
          due: "",
          status: "PENDING",
        },
        {
          id: 110,
          title: "Plan February feature survey",
          list: "Backlog",
          member: "Alex M.",
          labels: ["__yellow"],
          due: "2027-01-12",
          status: "PENDING",
        },
        {
          id: 111,
          title: "Patch API rate-limit header",
          list: "QA Review",
          member: "Alex M.",
          labels: ["Urgent", "Backend"],
          due: "2026-12-15",
          status: "OVERDUE",
        },
        {
          id: 112,
          title: "Archive outdated launch drafts",
          list: "Launched",
          member: "Unassigned",
          labels: ["QA"],
          due: "2026-12-24",
          status: "DONE",
        },
      ],
    },
    agencySprint: {
      name: "Client Agency Sprint",
      lists: ["Briefing", "Design & Dev", "Client Review", "Approved"],
      tasks: [
        {
          id: 201,
          title: "Client brand discovery workshop",
          list: "Approved",
          member: "Priya D.",
          labels: ["Design"],
          due: "2026-12-16",
          status: "DONE",
        },
        {
          id: 202,
          title: "Deliver homepage wireframe PDF",
          list: "Approved",
          member: "Maya R.",
          labels: ["Design"],
          due: "2026-12-19",
          status: "DONE",
        },
        {
          id: 203,
          title: "Build responsive pricing matrix",
          list: "Design & Dev",
          member: "Alex M.",
          labels: ["Backend"],
          due: "2026-12-30",
          status: "PENDING",
        },
        {
          id: 204,
          title: "Integrate CRM lead form webhook",
          list: "Design & Dev",
          member: "Sam K.",
          labels: ["Backend", "Urgent"],
          due: "2026-12-20",
          status: "OVERDUE",
        },
        {
          id: 205,
          title: "Review icon stroke weights",
          list: "Client Review",
          member: "Maya R.",
          labels: ["__orange"],
          due: "2026-12-31",
          status: "PENDING",
        },
        {
          id: 206,
          title: "Send weekly stakeholder PDF",
          list: "Client Review",
          member: "Priya D.",
          labels: ["__yellow"],
          due: "2027-01-02",
          status: "PENDING",
        },
        {
          id: 207,
          title: "Confirm staging domain DNS",
          list: "Briefing",
          member: "Unassigned",
          labels: ["Backend"],
          due: "",
          status: "PENDING",
        },
        {
          id: 208,
          title: "Final accessibility audit",
          list: "Client Review",
          member: "Priya D.",
          labels: ["QA"],
          due: "2027-01-04",
          status: "PENDING",
        },
        {
          id: 209,
          title: "Approve footer social links",
          list: "Approved",
          member: "Sam K.",
          labels: ["QA"],
          due: "2026-12-23",
          status: "DONE",
        },
        {
          id: 210,
          title: "Upload final vector logo pack",
          list: "Briefing",
          member: "Maya R.",
          labels: ["Design"],
          due: "2027-01-05",
          status: "PENDING",
        },
      ],
    },
  };

  const USE_CASES = {
    pm: {
      pain: "Checking four or five lists manually every morning just to know which sprint cards are done, pending, or overdue.",
      filter:
        "Status: OVERDUE + List Summary row click to isolate overloaded columns.",
      output:
        "Clean 1-page PDF showing board KPIs, list workload bars, and urgent overdue items for standup.",
    },
    agency: {
      pain: "Taking cropped screenshots of client Trello boards every Friday and pasting them into slide decks.",
      filter: "Member: Assigned lead + Label: Client Deliverable / Design.",
      output:
        "Client-ready executive PDF report generated in one click—no sensitive internal clutter.",
    },
    product: {
      pain: "Tracking feature specs across unnamed colored labels without losing visibility into QA readiness.",
      filter: "Label: [Orange/Yellow Unnamed] or QA + Due Date: Due This Week.",
      output:
        "Focused release-readiness table exported as PDF or CSV before go-live.",
    },
    stakeholders: {
      pain: "Leadership wants a fast high-level smf-pulse check without navigating raw Trello boards.",
      filter:
        "Status: All + Active Board overview (Total / Completed / Running Late).",
      output:
        "Compact executive summary PDF with completion progress bar and full task index.",
    },
    ops: {
      pain: "Spotting unassigned cards and forgotten deadlines across recurring operations checklists.",
      filter:
        "Member: Unassigned + Due Date: Overdue or Specific Calendar Date.",
      output:
        "Actionable triage PDF highlighting ownerless tasks needing immediate assignment.",
    },
  };

  let state = {
    boardKey: "myBoard",
    theme: "light",
    selectedList: null,
    search: "",
    status: "ALL",
    member: "ALL",
    label: "ALL",
    dueMode: "ALL",
    specificDate: "",
  };

  const el = (id) => root.querySelector("#" + id);

  function showToast(msg) {
    const t = el("toast");
    t.textContent = msg;
    t.classList.add("show");
    clearTimeout(t._timer);
    t._timer = setTimeout(() => t.classList.remove("show"), 2600);
  }

  function escapeHtml(str) {
    return String(str).replace(
      /[&<>"']/g,
      (m) =>
        ({
          "&": "&amp;",
          "<": "&lt;",
          ">": "&gt;",
          '"': "&quot;",
          "'": "&#39;",
        })[m],
    );
  }

  function getFilteredTasks() {
    const board = BOARDS[state.boardKey];
    const q = state.search.trim().toLowerCase();
    return board.tasks.filter((task) => {
      if (state.selectedList && task.list !== state.selectedList) return false;
      if (
        q &&
        !task.title.toLowerCase().includes(q) &&
        !task.list.toLowerCase().includes(q)
      )
        return false;
      if (state.status !== "ALL" && task.status !== state.status) return false;
      if (state.member !== "ALL" && task.member !== state.member) return false;
      if (state.label !== "ALL" && !task.labels.includes(state.label))
        return false;
      if (state.dueMode === "OVERDUE" && task.status !== "OVERDUE")
        return false;
      if (
        state.dueMode === "THIS_WEEK" &&
        (!task.due || task.due < TODAY_STR || task.due > WEEK_END_STR)
      )
        return false;
      if (state.dueMode === "HAS_DATE" && !task.due) return false;
      if (state.dueMode === "NO_DATE" && task.due) return false;
      if (
        state.dueMode === "SPECIFIC" &&
        state.specificDate &&
        task.due !== state.specificDate
      )
        return false;
      return true;
    });
  }

  function getActiveFilterSummary() {
    const parts = [];
    if (state.selectedList) parts.push("List: " + state.selectedList);
    if (state.search.trim())
      parts.push('Search: "' + state.search.trim() + '"');
    if (state.status !== "ALL") parts.push("Status: " + state.status);
    if (state.member !== "ALL") parts.push("Member: " + state.member);
    if (state.label !== "ALL") {
      parts.push(
        "Label: " +
          (LABEL_META[state.label].unnamed
            ? "Unnamed Color"
            : LABEL_META[state.label].name),
      );
    }
    if (state.dueMode === "SPECIFIC" && state.specificDate)
      parts.push("Due: " + state.specificDate);
    else if (state.dueMode !== "ALL")
      parts.push("Due: " + state.dueMode.replace("_", " "));
    return parts;
  }

  function renderLabels(labels) {
    if (!labels || !labels.length)
      return '<span style="color: var(--sa-muted);">—</span>';
    return labels
      .map((key) => {
        const meta = LABEL_META[key];
        if (!meta) return "";
        if (meta.unnamed) {
          return `<span class="label-unnamed" style="background:${meta.color};" title="Unnamed colored label"></span>`;
        }
        return `<span class="label-pill" style="background:${meta.color};">${escapeHtml(meta.name)}</span>`;
      })
      .join("");
  }

  function renderDashboard() {
    const board = BOARDS[state.boardKey];
    const filtered = getFilteredTasks();
    const activeFilters = getActiveFilterSummary();

    el("activeBoardName").textContent = board.name;
    const chip = el("activeFilterChip");
    if (activeFilters.length) {
      chip.style.display = "inline-flex";
      chip.textContent = `${activeFilters.length} filter${activeFilters.length > 1 ? "s" : ""} active`;
    } else {
      chip.style.display = "none";
    }

    // KPI counts from entire active board (with filtered note if filtered)
    const totalAll = board.tasks.length;
    const doneAll = board.tasks.filter((t) => t.status === "DONE").length;
    const lateAll = board.tasks.filter((t) => t.status === "OVERDUE").length;
    const donePct = totalAll ? Math.round((doneAll / totalAll) * 100) : 0;

    el("kpiTotal").textContent = activeFilters.length
      ? filtered.length
      : totalAll;
    el("kpiTotalNote").textContent = activeFilters.length
      ? `Filtered from ${totalAll} total cards`
      : `Across ${board.lists.length} lists`;
    el("kpiDone").textContent = activeFilters.length
      ? filtered.filter((t) => t.status === "DONE").length
      : doneAll;
    el("kpiDonePct").textContent =
      (activeFilters.length
        ? filtered.length
          ? Math.round(
              (filtered.filter((t) => t.status === "DONE").length /
                filtered.length) *
                100,
            )
          : 0
        : donePct) + "%";
    el("kpiDoneBar").style.width = el("kpiDonePct").textContent;
    const lateDisplay = activeFilters.length
      ? filtered.filter((t) => t.status === "OVERDUE").length
      : lateAll;
    el("kpiLate").textContent = lateDisplay;
    el("kpiLatePulse").style.display =
      lateDisplay > 0 ? "inline-block" : "none";
    el("kpiLateNote").textContent =
      lateDisplay > 0 ? "Needs attention" : "All on schedule";

    // List Summary Table (always calculated from active board)
    const lsBody = el("listSummaryBody");
    lsBody.innerHTML = board.lists
      .map((listName) => {
        const items = board.tasks.filter((t) => t.list === listName);
        const total = items.length;
        const done = items.filter((t) => t.status === "DONE").length;
        const overdue = items.filter((t) => t.status === "OVERDUE").length;
        const pending = total - done;
        const pDone = total ? (done / total) * 100 : 0;
        const pOver = total ? (overdue / total) * 100 : 0;
        const pPend = total ? ((pending - overdue) / total) * 100 : 0;
        const selectedClass = state.selectedList === listName ? "selected" : "";
        return `
              <tr class="list-row ${selectedClass}" data-list="${escapeHtml(listName)}">
                <td><strong>${escapeHtml(listName)}</strong></td>
                <td>${total}</td>
                <td style="color:#1f845a;font-weight:700;">${done}</td>
                <td class="pending-amber">${pending}</td>
                <td>
                  <div class="workload-bar" title="Done: ${done}, Pending: ${pending - overdue}, Overdue: ${overdue}">
                    <div class="wb-done" style="width:${pDone}%"></div>
                    <div class="wb-pending" style="width:${pPend}%"></div>
                    <div class="wb-overdue" style="width:${pOver}%"></div>
                  </div>
                </td>
              </tr>
            `;
      })
      .join("");

    lsBody.querySelectorAll(".list-row").forEach((row) => {
      row.addEventListener("click", () => {
        const name = row.getAttribute("data-list");
        state.selectedList = state.selectedList === name ? null : name;
        renderDashboard();
      });
    });

    // Detailed Task Analysis Table
    el("showingCountBadge").textContent =
      `Showing ${filtered.length} of ${totalAll} tasks`;
    const tb = el("taskTableBody");
    const empty = el("emptyTaskState");
    if (!filtered.length) {
      tb.innerHTML = "";
      empty.style.display = "block";
    } else {
      empty.style.display = "none";
      tb.innerHTML = filtered
        .map((task) => {
          const initials =
            task.member === "Unassigned"
              ? "—"
              : task.member
                  .split(" ")
                  .map((p) => p[0])
                  .join("");
          const avColor = MEMBER_COLORS[task.member] || "#64748b";
          const dueHtml = task.due
            ? `<span class="${task.status === "OVERDUE" ? "due-overdue" : ""}">${task.due}</span>`
            : `<span style="color:var(--sa-muted);">—</span>`;
          return `
                <tr>
                  <td><strong>${escapeHtml(task.title)}</strong></td>
                  <td>${escapeHtml(task.list)}</td>
                  <td>
                    <span class="member-cell">
                      <span class="avatar" style="background:${avColor};">${initials}</span>
                      <span>${escapeHtml(task.member)}</span>
                    </span>
                  </td>
                  <td>${renderLabels(task.labels)}</td>
                  <td>${dueHtml}</td>
                  <td><button type="button" class="status-pill status-${task.status}" data-task-id="${task.id}" title="Click to cycle status">${task.status}</button></td>
                </tr>
              `;
        })
        .join("");

      tb.querySelectorAll(".status-pill").forEach((btn) => {
        btn.addEventListener("click", () => {
          const id = Number(btn.getAttribute("data-task-id"));
          const task = board.tasks.find((t) => t.id === id);
          if (!task) return;
          const order = ["PENDING", "DONE", "OVERDUE"];
          task.status = order[(order.indexOf(task.status) + 1) % order.length];
          renderDashboard();
          showToast(`Updated "${task.title}" to ${task.status}`);
        });
      });
    }
  }

  function resetFilters() {
    state.selectedList = null;
    state.search = "";
    state.status = "ALL";
    state.member = "ALL";
    state.label = "ALL";
    state.dueMode = "ALL";
    state.specificDate = "";
    el("filterSearch").value = "";
    el("filterStatus").value = "ALL";
    el("filterMember").value = "ALL";
    el("filterLabel").value = "ALL";
    el("filterDueMode").value = "ALL";
    el("filterSpecificDate").value = "";
    el("filterSpecificDate").style.display = "none";
    renderDashboard();
  }

  function buildPdfPaperHtml() {
    const board = BOARDS[state.boardKey];
    const filtered = getFilteredTasks();
    const activeFilters = getActiveFilterSummary();
    const total = filtered.length;
    const done = filtered.filter((t) => t.status === "DONE").length;
    const late = filtered.filter((t) => t.status === "OVERDUE").length;

    const listRows = board.lists
      .map((listName) => {
        const items = filtered.filter((t) => t.list === listName);
        if (!items.length && activeFilters.length) return "";
        const d = items.filter((t) => t.status === "DONE").length;
        const p = items.length - d;
        return `<tr><td><strong>${escapeHtml(listName)}</strong></td><td>${items.length}</td><td style="color:#1f845a;">${d}</td><td style="color:#d97706;font-weight:700;">${p}</td></tr>`;
      })
      .join("");

    const taskRows = filtered
      .map(
        (t) =>
          `<tr><td><strong>${escapeHtml(t.title)}</strong></td><td>${escapeHtml(t.list)}</td><td>${escapeHtml(t.member)}</td><td>${t.due || "—"}</td><td><strong>${t.status}</strong></td></tr>`,
      )
      .join("");

    return `
          <div class="pdf-paper-head">
            <div>
              <div style="font-size:0.75rem;font-weight:700;color:#0c66e4;letter-spacing:0.06em;text-transform:uppercase;">Summify by Explified</div>
              <h3 style="font-size:1.35rem;font-weight:800;color:#172b4d;">Board Progress Report</h3>
              <div style="font-size:0.84rem;color:#5e6c84;">Board: <strong>${escapeHtml(board.name)}</strong></div>
            </div>
            <div style="text-align:right;font-size:0.78rem;color:#5e6c84;">
              <div>Generated</div>
              <strong style="color:#172b4d;">December 29, 2026</strong>
            </div>
          </div>

          <div class="pdf-filter-badges">
            ${
              activeFilters.length
                ? activeFilters
                    .map(
                      (f) => `<span class="pdf-fbadge">${escapeHtml(f)}</span>`,
                    )
                    .join("")
                : '<span class="pdf-fbadge">Full Board (No Filters Applied)</span>'
            }
          </div>

          <div class="pdf-kpis">
            <div class="pdf-kpi"><div style="font-size:0.65rem;color:#5e6c84;font-weight:700;">TOTAL TASKS</div><div style="font-size:1.5rem;font-weight:800;color:#0c66e4;">${total}</div></div>
            <div class="pdf-kpi g"><div style="font-size:0.65rem;color:#5e6c84;font-weight:700;">COMPLETED</div><div style="font-size:1.5rem;font-weight:800;color:#1f845a;">${done}</div></div>
            <div class="pdf-kpi r"><div style="font-size:0.65rem;color:#5e6c84;font-weight:700;">RUNNING LATE</div><div style="font-size:1.5rem;font-weight:800;color:#c9372c;">${late}</div></div>
          </div>

          <h4>List Summary</h4>
          <table class="pdf-table">
            <thead><tr><th>List Name</th><th>Total Cards</th><th>Completed</th><th>Pending</th></tr></thead>
            <tbody>${listRows || '<tr><td colspan="4">No matching list items.</td></tr>'}</tbody>
          </table>

          <h4>Detailed Task Analysis (${total} tasks)</h4>
          <table class="pdf-table">
            <thead><tr><th>Task</th><th>List</th><th>Member</th><th>Due Date</th><th>Status</th></tr></thead>
            <tbody>${taskRows || '<tr><td colspan="5">No matching tasks.</td></tr>'}</tbody>
          </table>
        `;
  }

  // Wire Controls
  root.querySelectorAll("[data-board]").forEach((btn) => {
    btn.addEventListener("click", () => {
      root
        .querySelectorAll("[data-board]")
        .forEach((b) => b.classList.remove("active"));
      btn.classList.add("active");
      state.boardKey = btn.getAttribute("data-board");
      state.selectedList = null;
      renderDashboard();
    });
  });

  el("themeLightBtn").addEventListener("click", () => {
    el("summifyApp").classList.remove("theme-dark");
    el("themeLightBtn").classList.add("active-blue");
    el("themeDarkBtn").classList.remove("active");
  });

  el("themeDarkBtn").addEventListener("click", () => {
    el("summifyApp").classList.add("theme-dark");
    el("themeDarkBtn").classList.add("active");
    el("themeLightBtn").classList.remove("active-blue");
  });

  el("filterSearch").addEventListener("input", (e) => {
    state.search = e.target.value;
    renderDashboard();
  });
  el("filterStatus").addEventListener("change", (e) => {
    state.status = e.target.value;
    renderDashboard();
  });
  el("filterMember").addEventListener("change", (e) => {
    state.member = e.target.value;
    renderDashboard();
  });
  el("filterLabel").addEventListener("change", (e) => {
    state.label = e.target.value;
    renderDashboard();
  });
  el("filterDueMode").addEventListener("change", (e) => {
    state.dueMode = e.target.value;
    el("filterSpecificDate").style.display =
      state.dueMode === "SPECIFIC" ? "inline-block" : "none";
    renderDashboard();
  });
  el("filterSpecificDate").addEventListener("change", (e) => {
    state.specificDate = e.target.value;
    renderDashboard();
  });
  el("resetFiltersBtn").addEventListener("click", resetFilters);
  el("emptyClearBtn").addEventListener("click", resetFilters);

  // Use Cases Tabs
  function setUseCase(key) {
    const d = USE_CASES[key];
    el("ucPain").textContent = d.pain;
    el("ucFilter").textContent = d.filter;
    el("ucOutput").textContent = d.output;
  }
  root.querySelectorAll(".uc-tab").forEach((tab) => {
    tab.addEventListener("click", () => {
      root
        .querySelectorAll(".uc-tab")
        .forEach((t) => t.classList.remove("active"));
      tab.classList.add("active");
      setUseCase(tab.getAttribute("data-uc"));
    });
  });
  setUseCase("pm");

  // FAQ Accordion
  root.querySelectorAll(".faq-q").forEach((q) => {
    q.addEventListener("click", () => {
      const item = q.parentElement;
      const isOpen = item.classList.toggle("open");
      q.setAttribute("aria-expanded", String(isOpen));
    });
  });

  // Modals
  function openModal(id) {
    el(id).classList.add("open");
  }
  function closeModal(id) {
    el(id).classList.remove("open");
  }

  el("openPdfBtn").addEventListener("click", () => {
    el("pdfPaperContent").innerHTML = buildPdfPaperHtml();
    openModal("pdfModal");
  });
  el("closePdfModal").addEventListener("click", () => closeModal("pdfModal"));
  el("printPdfBtn").addEventListener("click", () => window.print());

  el("downloadHtmlReportBtn").addEventListener("click", () => {
    const html = `<!DOCTYPE html><html lang="en"><head><meta charset="UTF-8"><title>Summify Report - ${BOARDS[state.boardKey].name}</title><style>body{font-family:-apple-system,BlinkMacSystemFont,Segoe UI,sans-serif;padding:32px;color:#172b4d;max-width:900px;margin:auto}.pdf-paper-head{display:flex;justify-content:space-between;border-bottom:2px solid #0c66e4;padding-bottom:14px;margin-bottom:16px}.pdf-filter-badges{display:flex;gap:6px;flex-wrap:wrap;margin-bottom:14px}.pdf-fbadge{font-size:12px;background:#e9f2ff;color:#0c66e4;padding:3px 9px;border-radius:4px}.pdf-kpis{display:grid;grid-template-columns:repeat(3,1fr);gap:10px}.pdf-kpi{border:1px solid #dfe1e6;border-top:3px solid #0c66e4;padding:10px;border-radius:6px}.pdf-kpi.g{border-top-color:#1f845a}.pdf-kpi.r{border-top-color:#c9372c}.pdf-table{width:100%;border-collapse:collapse;font-size:12px;margin-top:8px}.pdf-table th,.pdf-table td{padding:7px 9px;border-bottom:1px solid #ebecf0;text-align:left}.pdf-table th{background:#f4f5f7;text-transform:uppercase;font-size:10px}</style></head><body>${buildPdfPaperHtml()}</body></html>`;
    const blob = new Blob([html], { type: "text/html" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = `summify-report-${state.boardKey}.html`;
    a.click();
    URL.revokeObjectURL(url);
    showToast("Downloaded printable HTML report!");
  });

  el("exportCsvBtn").addEventListener("click", () => {
    const filtered = getFilteredTasks();
    const rows = [["Task", "List", "Member", "Labels", "Due Date", "Status"]];
    filtered.forEach((t) => {
      const lbls = t.labels
        .map((k) =>
          LABEL_META[k].unnamed
            ? `Unnamed(${k.replace("__", "")})`
            : LABEL_META[k].name,
        )
        .join("; ");
      rows.push([t.title, t.list, t.member, lbls, t.due || "", t.status]);
    });
    const csv = rows
      .map((r) => r.map((v) => `"${String(v).replace(/"/g, '""')}"`).join(","))
      .join("\n");
    const blob = new Blob([csv], { type: "text/csv" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = `summify-tasks-${state.boardKey}.csv`;
    a.click();
    URL.revokeObjectURL(url);
    showToast("Exported filtered tasks as CSV!");
  });

  ["openInstallHero", "openInstallCta", "openInstallFooter"].forEach((id) => {
    el(id)?.addEventListener("click", () => openModal("installModal"));
  });
  el("closeInstallModal").addEventListener("click", () =>
    closeModal("installModal"),
  );

  el("copyLinkBtn").addEventListener("click", () => {
    const ta = document.createElement("textarea");
    ta.value = SUMMIFY_URL;
    document.body.appendChild(ta);
    ta.select();
    document.execCommand("copy");
    document.body.removeChild(ta);
    showToast("Summify Power-Up link copied!");
  });

  root.querySelectorAll(".modal-backdrop").forEach((bd) => {
    bd.addEventListener("click", (e) => {
      if (e.target === bd) bd.classList.remove("open");
    });
  });

  document.addEventListener(
    "keydown",
    (onKey = (e) => {
      if (e.key === "Escape") {
        root
          .querySelectorAll(".modal-backdrop.open")
          .forEach((m) => m.classList.remove("open"));
      }
    }),
  );

  // Initial render
  renderDashboard();

  return () => {
    document.removeEventListener("keydown", onKey);
    timers.forEach((id) => {
      window.clearTimeout(id);
      window.clearInterval(id);
    });
  };
}

const CSS = String.raw`.smf {
      --bg-obsidian: #040808;
      --bg-surface: #081212;
      --bg-glass: rgba(12, 24, 24, 0.72);
      --border-teal: rgba(45, 212, 191, 0.16);
      --border-teal-strong: rgba(45, 212, 191, 0.38);
      --teal: #2dd4bf;
      --teal-dark: #0d9488;
      --teal-mid: #14b8a6;
      --atlassian-blue: #0c66e4;
      --atlassian-blue-hover: #0055cc;
      --atlassian-sky: #388bff;
      --status-green: #1f845a;
      --status-green-bg: #dcfff1;
      --status-amber: #a54800;
      --status-amber-bg: #fff7d6;
      --status-red: #c9372c;
      --status-red-bg: #ffeceb;
      --text-white: #f8fafc;
      --text-slate: #64748b;
      --text-muted: #94a3b8;
      --font-sans: -apple-system, BlinkMacSystemFont, "Segoe UI", Inter, Roboto, sans-serif;
      --radius-sm: 6px;
      --radius-md: 10px;
      --radius-lg: 16px;
      --radius-xl: 22px;
      --radius-pill: 9999px;
      --transition: 0.2s cubic-bezier(0.2, 0.8, 0.2, 1);
    }
.smf *, .smf *::before, .smf *::after {
      box-sizing: border-box;
      margin: 0;
      padding: 0;
    }
.smf {
      scroll-behavior: smooth;
      background-color: var(--bg-obsidian);
      color: var(--text-white);
      font-family: var(--font-sans);
      -webkit-font-smoothing: antialiased;
      -moz-osx-font-smoothing: grayscale;
    }
.smf {
      background-color: var(--bg-obsidian);
      color: var(--text-white);
      line-height: 1.55;
      overflow-x: hidden;
      position: relative;
      min-height: 100vh;
    }
.smf .bg-grid {
      position: fixed;
      inset: 0;
      z-index: -2;
      background-image:
        linear-gradient(to right, rgba(45, 212, 191, 0.04) 1px, transparent 1px),
        linear-gradient(to bottom, rgba(45, 212, 191, 0.04) 1px, transparent 1px);
      background-size: 56px 56px;
      mask-image: radial-gradient(ellipse 85% 75% at 50% 25%, #000 40%, transparent 100%);
      -webkit-mask-image: radial-gradient(ellipse 85% 75% at 50% 25%, #000 40%, transparent 100%);
      pointer-events: none;
    }
.smf .bg-glow {
      position: fixed;
      inset: 0;
      z-index: -1;
      background:
        radial-gradient(circle at 22% 14%, rgba(20, 184, 166, 0.14), transparent 42%),
        radial-gradient(circle at 78% 18%, rgba(12, 102, 228, 0.13), transparent 40%),
        radial-gradient(circle at 50% 62%, rgba(20, 184, 166, 0.07), transparent 48%);
      pointer-events: none;
    }
.smf a {
      color: inherit;
      text-decoration: none;
    }
.smf button, .smf input, .smf select {
      font-family: inherit;
      color: inherit;
    }
.smf .container {
      width: 100%;
      max-width: 1200px;
      margin: 0 auto;
      padding: 0 20px;
    }
.smf .glass-card {
      background: var(--bg-glass);
      border: 1px solid var(--border-teal);
      border-radius: var(--radius-lg);
      backdrop-filter: blur(14px);
      -webkit-backdrop-filter: blur(14px);
    }
.smf .section {
      padding: 84px 0;
      position: relative;
    }
.smf .section-eyebrow {
      display: inline-flex;
      align-items: center;
      gap: 8px;
      font-size: 0.72rem;
      font-weight: 700;
      letter-spacing: 0.12em;
      text-transform: uppercase;
      color: var(--teal);
      margin-bottom: 12px;
    }
.smf .section-heading {
      font-size: clamp(1.9rem, 3.6vw, 2.75rem);
      font-weight: 800;
      letter-spacing: -0.03em;
      line-height: 1.12;
      color: var(--text-white);
      margin-bottom: 12px;
    }
.smf .section-heading .muted {
      color: var(--text-slate);
    }
.smf .section-sub {
      font-size: 1.02rem;
      color: var(--text-muted);
      max-width: 680px;
    }
.smf .btn {
      display: inline-flex;
      align-items: center;
      justify-content: center;
      gap: 8px;
      padding: 12px 22px;
      border-radius: var(--radius-pill);
      font-size: 0.92rem;
      font-weight: 700;
      cursor: pointer;
      border: 1px solid transparent;
      transition: transform var(--transition), box-shadow var(--transition), background var(--transition), border-color var(--transition);
      white-space: nowrap;
    }
.smf .btn:active {
      transform: translateY(1px);
    }
.smf .btn-primary {
      background: linear-gradient(135deg, #2dd4bf 0%, #0d9488 100%);
      color: #041212;
      box-shadow: 0 0 24px rgba(45, 212, 191, 0.32), 0 8px 20px rgba(0, 0, 0, 0.35);
    }
.smf .btn-primary:hover {
      box-shadow: 0 0 32px rgba(45, 212, 191, 0.5), 0 10px 24px rgba(0, 0, 0, 0.45);
      transform: translateY(-2px);
    }
.smf .btn-secondary {
      background: rgba(8, 18, 18, 0.85);
      color: var(--text-white);
      border-color: rgba(45, 212, 191, 0.28);
    }
.smf .btn-secondary:hover {
      background: rgba(20, 184, 166, 0.14);
      border-color: var(--teal);
      transform: translateY(-2px);
    }
.smf .btn-ghost {
      background: transparent;
      color: var(--text-muted);
      border-color: rgba(148, 163, 184, 0.2);
      padding: 12px 18px;
    }
.smf .btn-ghost:hover {
      color: var(--text-white);
      border-color: rgba(148, 163, 184, 0.45);
      background: rgba(255, 255, 255, 0.04);
    }
.smf .btn-pdf {
      background: var(--atlassian-blue);
      color: #ffffff;
      border-radius: var(--radius-sm);
      padding: 8px 14px;
      font-size: 0.84rem;
      font-weight: 600;
      border: none;
      display: inline-flex;
      align-items: center;
      gap: 7px;
      cursor: pointer;
      transition: background var(--transition), transform var(--transition);
    }
.smf .btn-pdf:hover {
      background: var(--atlassian-blue-hover);
      transform: translateY(-1px);
    }
.smf .navbar {
      position: sticky;
      top: 0;
      z-index: 100;
      background: rgba(4, 8, 8, 0.82);
      backdrop-filter: blur(16px);
      -webkit-backdrop-filter: blur(16px);
      border-bottom: 1px solid rgba(45, 212, 191, 0.12);
    }
.smf .nav-inner {
      display: flex;
      align-items: center;
      justify-content: space-between;
      height: 70px;
      gap: 16px;
    }
.smf .nav-brand {
      display: inline-flex;
      align-items: center;
      gap: 10px;
      font-weight: 700;
      font-size: 1rem;
      letter-spacing: -0.02em;
    }
.smf .brand-sep {
      color: var(--text-slate);
      font-weight: 400;
      font-size: 0.9rem;
    }
.smf .summify-mark-badge {
      display: inline-flex;
      align-items: center;
      justify-content: center;
      width: 30px;
      height: 30px;
      border-radius: 8px;
      background: linear-gradient(135deg, #0b192c 0%, #0c66e4 100%);
      border: 1px solid rgba(56, 139, 255, 0.45);
      box-shadow: 0 4px 12px rgba(12, 102, 228, 0.35);
      flex-shrink: 0;
    }
.smf .nav-links {
      display: flex;
      align-items: center;
      gap: 26px;
      list-style: none;
    }
.smf .nav-links a {
      font-size: 0.88rem;
      font-weight: 500;
      color: var(--text-muted);
      transition: color var(--transition);
    }
.smf .nav-links a:hover {
      color: var(--text-white);
    }
.smf .nav-cta-desktop {
      display: inline-flex;
    }
.smf .nav-cta-desktop .btn {
      padding: 9px 18px;
      font-size: 0.84rem;
    }
.smf .hamburger {
      display: none;
      background: rgba(12, 24, 24, 0.85);
      border: 1px solid var(--border-teal);
      border-radius: 8px;
      width: 40px;
      height: 40px;
      align-items: center;
      justify-content: center;
      cursor: pointer;
    }
.smf .mobile-menu {
      display: none;
      flex-direction: column;
      gap: 8px;
      padding: 16px 20px 22px;
      border-top: 1px solid var(--border-teal);
      background: rgba(4, 8, 8, 0.96);
    }
.smf .mobile-menu.open {
      display: flex;
    }
.smf .mobile-menu a {
      padding: 10px 12px;
      border-radius: 8px;
      color: var(--text-muted);
      font-size: 0.95rem;
      font-weight: 500;
    }
.smf .mobile-menu a:hover {
      background: rgba(45, 212, 191, 0.08);
      color: var(--text-white);
    }
.smf .hero {
      padding: 72px 0 64px;
      text-align: center;
      position: relative;
    }
.smf .hero-float-pill {
      position: absolute;
      padding: 6px 14px;
      border-radius: var(--radius-pill);
      background: rgba(8, 18, 18, 0.78);
      border: 1px solid rgba(45, 212, 191, 0.2);
      color: var(--text-muted);
      font-size: 0.75rem;
      font-weight: 600;
      backdrop-filter: blur(8px);
      pointer-events: none;
    }
.smf .fp-1 { top: 88px; left: 4%; }
.smf .fp-2 { top: 185px; right: 4%; border-color: rgba(56, 139, 255, 0.3); color: #93c5fd; }
.smf .fp-3 { top: 320px; left: 5%; border-color: rgba(56, 139, 255, 0.28); color: #93c5fd; }
.smf .fp-4 { top: 350px; right: 5%; }
.smf .hero-badge {
      display: inline-flex;
      align-items: center;
      gap: 8px;
      padding: 6px 15px;
      border-radius: var(--radius-pill);
      background: rgba(12, 24, 24, 0.85);
      border: 1px solid rgba(45, 212, 191, 0.28);
      font-size: 0.78rem;
      font-weight: 600;
      color: #cbd5e1;
      margin-bottom: 24px;
    }
.smf .hero-badge .dot {
      width: 7px;
      height: 7px;
      border-radius: 50%;
      background: var(--teal);
      box-shadow: 0 0 10px var(--teal);
    }
.smf .hero-title {
      font-size: clamp(2.5rem, 6vw, 4.35rem);
      font-weight: 800;
      letter-spacing: -0.04em;
      line-height: 1.07;
      max-width: 900px;
      margin: 0 auto 22px;
    }
.smf .hero-title .slate {
      color: var(--text-slate);
    }
.smf .hero-title .teal-underline {
      color: var(--text-white);
      position: relative;
      display: inline-block;
    }
.smf .hero-title .teal-underline::after {
      content: "";
      position: absolute;
      left: 0;
      right: 0;
      bottom: -4px;
      height: 5px;
      border-radius: 4px;
      background: linear-gradient(90deg, #2dd4bf, #388bff);
      box-shadow: 0 0 18px rgba(45, 212, 191, 0.55);
    }
.smf .hero-subtitle {
      font-size: clamp(1rem, 1.8vw, 1.16rem);
      color: var(--text-muted);
      max-width: 710px;
      margin: 0 auto 32px;
    }
.smf .hero-ctas {
      display: flex;
      align-items: center;
      justify-content: center;
      flex-wrap: wrap;
      gap: 12px;
      margin-bottom: 52px;
    }
.smf .hero-mockup-frame {
      max-width: 960px;
      margin: 0 auto;
      border-radius: 18px;
      background: #0a1414;
      border: 1px solid rgba(45, 212, 191, 0.25);
      padding: 12px;
      box-shadow: 0 32px 80px rgba(0, 0, 0, 0.65), 0 0 40px rgba(12, 102, 228, 0.14);
      text-align: left;
    }
.smf .hero-window-bar {
      display: flex;
      align-items: center;
      justify-content: space-between;
      padding: 4px 8px 12px;
      color: var(--text-muted);
      font-size: 0.78rem;
    }
.smf .window-dots {
      display: flex;
      gap: 6px;
    }
.smf .window-dots span {
      width: 10px;
      height: 10px;
      border-radius: 50%;
      background: rgba(148, 163, 184, 0.25);
    }
.smf .hero-light-sheet {
      background: #f4f5f7;
      color: #172b4d;
      border-radius: 12px;
      padding: 20px;
      border: 1px solid #dfe1e6;
    }
.smf .hls-head {
      display: flex;
      align-items: center;
      justify-content: space-between;
      flex-wrap: wrap;
      gap: 12px;
      margin-bottom: 16px;
    }
.smf .hls-title {
      font-size: 1.05rem;
      font-weight: 700;
      color: #172b4d;
      display: flex;
      align-items: center;
      gap: 8px;
    }
.smf .hls-sub {
      font-size: 0.78rem;
      color: #5e6c84;
    }
.smf .hls-kpis {
      display: grid;
      grid-template-columns: repeat(3, 1fr);
      gap: 12px;
      margin-bottom: 14px;
    }
.smf .hls-kpi {
      background: #ffffff;
      border: 1px solid #dfe1e6;
      border-radius: 8px;
      padding: 12px 14px;
      border-top-width: 4px;
    }
.smf .hls-kpi.blue { border-top-color: #0c66e4; }
.smf .hls-kpi.green { border-top-color: #1f845a; }
.smf .hls-kpi.red { border-top-color: #c9372c; }
.smf .hls-kpi-label {
      font-size: 0.68rem;
      font-weight: 700;
      letter-spacing: 0.06em;
      color: #5e6c84;
      text-transform: uppercase;
    }
.smf .hls-kpi-num {
      font-size: 1.7rem;
      font-weight: 800;
      line-height: 1.15;
      margin-top: 2px;
    }
.smf .hls-kpi.blue .hls-kpi-num { color: #0c66e4; }
.smf .hls-kpi.green .hls-kpi-num { color: #1f845a; }
.smf .hls-kpi.red .hls-kpi-num { color: #c9372c; }
.smf .hls-list-preview {
      background: #ffffff;
      border: 1px solid #dfe1e6;
      border-radius: 8px;
      padding: 10px 14px;
      display: flex;
      align-items: center;
      justify-content: space-between;
      flex-wrap: wrap;
      gap: 10px;
      font-size: 0.8rem;
      color: #44546f;
    }
.smf .mini-bar-track {
      flex: 1;
      min-width: 140px;
      height: 8px;
      border-radius: 99px;
      background: #ebecf0;
      overflow: hidden;
      display: flex;
    }
.smf .mini-bar-done { background: #1f845a; width: 9%; }
.smf .mini-bar-pending { background: #f59e0b; width: 82%; }
.smf .mini-bar-late { background: #c9372c; width: 9%; }
.smf .hero-demo-hint {
      display: inline-flex;
      align-items: center;
      gap: 6px;
      margin-top: 14px;
      font-size: 0.82rem;
      font-weight: 600;
      color: var(--teal);
    }
.smf .trust-strip {
      padding: 36px 0;
      border-top: 1px solid rgba(45, 212, 191, 0.1);
      border-bottom: 1px solid rgba(45, 212, 191, 0.1);
      background: rgba(8, 18, 18, 0.55);
    }
.smf .trust-grid {
      display: grid;
      grid-template-columns: repeat(3, 1fr);
      gap: 24px;
      text-align: center;
    }
.smf .trust-num {
      font-size: 1.75rem;
      font-weight: 800;
      letter-spacing: -0.02em;
      color: var(--text-white);
    }
.smf .trust-num span {
      color: var(--teal);
    }
.smf .trust-label {
      font-size: 0.86rem;
      color: var(--text-muted);
      margin-top: 4px;
    }
.smf .ba-grid {
      display: grid;
      grid-template-columns: 1fr 1fr;
      gap: 20px;
      margin-top: 32px;
    }
.smf .ba-card {
      padding: 28px;
      border-radius: var(--radius-lg);
    }
.smf .ba-card.before {
      background: rgba(20, 14, 16, 0.72);
      border: 1px solid rgba(201, 55, 44, 0.25);
    }
.smf .ba-card.after {
      background: linear-gradient(145deg, rgba(12, 28, 28, 0.85), rgba(10, 24, 42, 0.85));
      border: 1px solid rgba(45, 212, 191, 0.35);
    }
.smf .ba-tag {
      display: inline-block;
      font-size: 0.72rem;
      font-weight: 700;
      letter-spacing: 0.08em;
      text-transform: uppercase;
      padding: 4px 10px;
      border-radius: var(--radius-pill);
      margin-bottom: 14px;
    }
.smf .ba-card.before .ba-tag {
      background: rgba(201, 55, 44, 0.16);
      color: #fca5a5;
    }
.smf .ba-card.after .ba-tag {
      background: rgba(45, 212, 191, 0.16);
      color: var(--teal);
    }
.smf .ba-list {
      list-style: none;
      display: flex;
      flex-direction: column;
      gap: 12px;
      font-size: 0.94rem;
      color: #cbd5e1;
    }
.smf .ba-list li {
      display: flex;
      align-items: flex-start;
      gap: 10px;
    }
.smf .demo-toolbar {
      display: flex;
      align-items: center;
      justify-content: space-between;
      flex-wrap: wrap;
      gap: 14px;
      margin: 28px 0 16px;
      padding: 12px 16px;
      border-radius: var(--radius-md);
      background: rgba(8, 18, 18, 0.85);
      border: 1px solid var(--border-teal);
    }
.smf .demo-controls-left {
      display: flex;
      align-items: center;
      flex-wrap: wrap;
      gap: 10px;
    }
.smf .board-pill-group, .smf .theme-toggle-group {
      display: inline-flex;
      background: rgba(4, 8, 8, 0.8);
      padding: 3px;
      border-radius: 9px;
      border: 1px solid rgba(45, 212, 191, 0.15);
      gap: 3px;
    }
.smf .seg-btn {
      background: transparent;
      border: none;
      color: var(--text-muted);
      font-size: 0.8rem;
      font-weight: 600;
      padding: 6px 12px;
      border-radius: 7px;
      cursor: pointer;
      transition: all var(--transition);
    }
.smf .seg-btn:hover {
      color: var(--text-white);
    }
.smf .seg-btn.active {
      background: rgba(45, 212, 191, 0.18);
      color: var(--teal);
    }
.smf .seg-btn.active-blue {
      background: var(--atlassian-blue);
      color: #ffffff;
    }
.smf .demo-tip {
      font-size: 0.78rem;
      color: #93c5fd;
      background: rgba(12, 102, 228, 0.14);
      border: 1px solid rgba(56, 139, 255, 0.28);
      padding: 5px 12px;
      border-radius: var(--radius-pill);
    }
.smf .summify-app {
      border-radius: var(--radius-lg);
      overflow: hidden;
      border: 1px solid rgba(45, 212, 191, 0.28);
      box-shadow: 0 28px 70px rgba(0, 0, 0, 0.55);
      transition: background 0.25s ease, color 0.25s ease;
      --sa-bg: #f4f5f7;
      --sa-surface: #ffffff;
      --sa-border: #dfe1e6;
      --sa-text: #172b4d;
      --sa-muted: #5e6c84;
      --sa-row-hover: #f0f4ff;
      --sa-row-active: #e9f2ff;
      --sa-input-bg: #ffffff;
      background: var(--sa-bg);
      color: var(--sa-text);
    }
.smf .summify-app.theme-dark {
      --sa-bg: #081212;
      --sa-surface: #0b1616;
      --sa-border: rgba(45, 212, 191, 0.18);
      --sa-text: #f1f5f9;
      --sa-muted: #94a3b8;
      --sa-row-hover: rgba(45, 212, 191, 0.06);
      --sa-row-active: rgba(12, 102, 228, 0.18);
      --sa-input-bg: #040808;
    }
.smf .sa-header {
      display: flex;
      align-items: center;
      justify-content: space-between;
      flex-wrap: wrap;
      gap: 12px;
      padding: 18px 24px;
      background: var(--sa-surface);
      border-bottom: 1px solid var(--sa-border);
    }
.smf .sa-title-group {
      display: flex;
      align-items: center;
      gap: 12px;
    }
.smf .sa-title-group h3 {
      font-size: 1.15rem;
      font-weight: 700;
      color: var(--sa-text);
      line-height: 1.2;
    }
.smf .sa-board-sub {
      font-size: 0.82rem;
      color: var(--sa-muted);
    }
.smf .sa-header-actions {
      display: flex;
      align-items: center;
      gap: 10px;
      flex-wrap: wrap;
    }
.smf .active-filter-chip {
      display: inline-flex;
      align-items: center;
      gap: 6px;
      padding: 5px 10px;
      border-radius: var(--radius-pill);
      background: rgba(12, 102, 228, 0.12);
      color: #0c66e4;
      font-size: 0.76rem;
      font-weight: 700;
    }
.smf .summify-app.theme-dark .active-filter-chip {
      background: rgba(56, 139, 255, 0.2);
      color: #93c5fd;
    }
.smf .sa-body {
      padding: 22px 24px;
      display: flex;
      flex-direction: column;
      gap: 22px;
    }
.smf .sa-kpis {
      display: grid;
      grid-template-columns: repeat(3, 1fr);
      gap: 16px;
    }
.smf .sa-kpi-card {
      background: var(--sa-surface);
      border: 1px solid var(--sa-border);
      border-top-width: 4px;
      border-radius: var(--radius-md);
      padding: 16px 18px;
      display: flex;
      flex-direction: column;
      gap: 6px;
    }
.smf .sa-kpi-card.blue { border-top-color: #0c66e4; }
.smf .sa-kpi-card.green { border-top-color: #1f845a; }
.smf .sa-kpi-card.red { border-top-color: #c9372c; }
.smf .sa-kpi-label {
      font-size: 0.72rem;
      font-weight: 700;
      letter-spacing: 0.06em;
      text-transform: uppercase;
      color: var(--sa-muted);
      display: flex;
      align-items: center;
      justify-content: space-between;
    }
.smf .sa-kpi-value {
      font-size: 2rem;
      font-weight: 800;
      line-height: 1.1;
    }
.smf .sa-kpi-card.blue .sa-kpi-value { color: #0c66e4; }
.smf .sa-kpi-card.green .sa-kpi-value { color: #1f845a; }
.smf .sa-kpi-card.red .sa-kpi-value { color: #c9372c; }
.smf .summify-app.theme-dark .sa-kpi-card.blue .sa-kpi-value { color: #388bff; }
.smf .summify-app.theme-dark .sa-kpi-card.green .sa-kpi-value { color: #2dd4bf; }
.smf .summify-app.theme-dark .sa-kpi-card.red .sa-kpi-value { color: #f87171; }
.smf .sa-kpi-note {
      font-size: 0.76rem;
      color: var(--sa-muted);
    }
.smf .pulse-dot {
      display: inline-block;
      width: 8px;
      height: 8px;
      border-radius: 50%;
      background: #c9372c;
      animation: smf-pulse 1.6s infinite;
    }
@keyframes smf-pulse {
      0% { box-shadow: 0 0 0 0 rgba(201, 55, 44, 0.65); }
      70% { box-shadow: 0 0 0 7px rgba(201, 55, 44, 0); }
      100% { box-shadow: 0 0 0 0 rgba(201, 55, 44, 0); }
    }
.smf .progress-track {
      width: 100%;
      height: 6px;
      border-radius: 99px;
      background: rgba(148, 163, 184, 0.25);
      overflow: hidden;
      margin-top: 2px;
    }
.smf .progress-fill {
      height: 100%;
      background: #1f845a;
      border-radius: 99px;
      transition: width 0.25s ease;
    }
.smf .sa-panel {
      background: var(--sa-surface);
      border: 1px solid var(--sa-border);
      border-radius: var(--radius-md);
      overflow: hidden;
    }
.smf .sa-panel-head {
      display: flex;
      align-items: center;
      justify-content: space-between;
      flex-wrap: wrap;
      gap: 10px;
      padding: 14px 18px;
      border-bottom: 1px solid var(--sa-border);
    }
.smf .sa-panel-title {
      font-size: 0.94rem;
      font-weight: 700;
      color: var(--sa-text);
      display: flex;
      align-items: center;
      gap: 8px;
    }
.smf .sa-panel-hint {
      font-size: 0.78rem;
      color: var(--sa-muted);
    }
.smf .table-scroll {
      width: 100%;
      overflow-x: auto;
    }
.smf .sa-table {
      width: 100%;
      border-collapse: collapse;
      font-size: 0.84rem;
      text-align: left;
      min-width: 680px;
    }
.smf .sa-table th {
      font-size: 0.68rem;
      font-weight: 700;
      letter-spacing: 0.06em;
      text-transform: uppercase;
      color: var(--sa-muted);
      padding: 10px 16px;
      border-bottom: 1px solid var(--sa-border);
      background: rgba(148, 163, 184, 0.06);
      white-space: nowrap;
    }
.smf .sa-table td {
      padding: 11px 16px;
      border-bottom: 1px solid var(--sa-border);
      color: var(--sa-text);
      vertical-align: middle;
    }
.smf .sa-table tbody tr:last-child td {
      border-bottom: none;
    }
.smf .sa-table tbody tr.list-row {
      cursor: pointer;
      transition: background var(--transition);
    }
.smf .sa-table tbody tr.list-row:hover {
      background: var(--sa-row-hover);
    }
.smf .sa-table tbody tr.list-row.selected {
      background: var(--sa-row-active);
      font-weight: 600;
    }
.smf .pending-amber {
      color: #d97706;
      font-weight: 800;
    }
.smf .workload-bar {
      width: 110px;
      height: 7px;
      border-radius: 99px;
      background: rgba(148, 163, 184, 0.2);
      overflow: hidden;
      display: flex;
    }
.smf .wb-done { background: #1f845a; }
.smf .wb-pending { background: #f59e0b; }
.smf .wb-overdue { background: #c9372c; }
.smf .filter-bar {
      display: flex;
      flex-wrap: wrap;
      align-items: center;
      gap: 8px;
      padding: 12px 18px;
      border-bottom: 1px solid var(--sa-border);
      background: rgba(148, 163, 184, 0.04);
    }
.smf .filter-input, .smf .filter-select {
      padding: 6px 10px;
      font-size: 0.8rem;
      border-radius: 6px;
      border: 1px solid var(--sa-border);
      background: var(--sa-input-bg);
      color: var(--sa-text);
      outline: none;
    }
.smf .filter-input {
      min-width: 165px;
      flex: 1;
    }
.smf .filter-input:focus, .smf .filter-select:focus {
      border-color: var(--atlassian-blue);
    }
.smf .btn-reset-filters {
      background: transparent;
      border: 1px solid var(--sa-border);
      color: var(--sa-muted);
      font-size: 0.78rem;
      font-weight: 600;
      padding: 6px 11px;
      border-radius: 6px;
      cursor: pointer;
    }
.smf .btn-reset-filters:hover {
      color: var(--sa-text);
      border-color: var(--sa-text);
    }
.smf .member-cell {
      display: inline-flex;
      align-items: center;
      gap: 7px;
      white-space: nowrap;
    }
.smf .avatar {
      width: 24px;
      height: 24px;
      border-radius: 50%;
      font-size: 0.65rem;
      font-weight: 700;
      display: inline-flex;
      align-items: center;
      justify-content: center;
      color: #ffffff;
      flex-shrink: 0;
    }
.smf .label-pill {
      display: inline-flex;
      align-items: center;
      font-size: 0.7rem;
      font-weight: 700;
      padding: 2px 8px;
      border-radius: 4px;
      color: #ffffff;
      margin-right: 4px;
      white-space: nowrap;
    }
.smf .label-unnamed {
      display: inline-block;
      width: 34px;
      height: 10px;
      border-radius: 3px;
      vertical-align: middle;
      margin-right: 4px;
    }
.smf .due-overdue {
      color: #c9372c;
      font-weight: 700;
    }
.smf .status-pill {
      display: inline-flex;
      align-items: center;
      justify-content: center;
      padding: 4px 10px;
      border-radius: 5px;
      font-size: 0.7rem;
      font-weight: 800;
      letter-spacing: 0.04em;
      border: none;
      cursor: pointer;
      transition: transform 0.12s ease, opacity 0.12s ease;
    }
.smf .status-pill:hover {
      transform: scale(1.05);
      opacity: 0.92;
    }
.smf .status-DONE { background: var(--status-green-bg); color: var(--status-green); }
.smf .status-PENDING { background: var(--status-amber-bg); color: var(--status-amber); }
.smf .status-OVERDUE { background: var(--status-red-bg); color: var(--status-red); }
.smf .summify-app.theme-dark .status-DONE { background: rgba(31, 132, 90, 0.25); color: #6ee7b7; }
.smf .summify-app.theme-dark .status-PENDING { background: rgba(245, 158, 11, 0.2); color: #fcd34d; }
.smf .summify-app.theme-dark .status-OVERDUE { background: rgba(201, 55, 44, 0.25); color: #fca5a5; }
.smf .empty-state {
      padding: 36px 20px;
      text-align: center;
      color: var(--sa-muted);
    }
.smf .demo-footer-bar {
      display: flex;
      align-items: center;
      justify-content: space-between;
      flex-wrap: wrap;
      gap: 12px;
      margin-top: 16px;
      padding: 14px 20px;
      border-radius: var(--radius-md);
      background: rgba(8, 18, 18, 0.8);
      border: 1px solid var(--border-teal);
      font-size: 0.9rem;
      color: var(--text-muted);
    }
.smf .demo-footer-bar a {
      color: var(--teal);
      font-weight: 700;
    }
.smf .demo-footer-bar a:hover {
      text-decoration: underline;
    }
.smf .bento-grid {
      display: grid;
      grid-template-columns: repeat(3, 1fr);
      gap: 18px;
      margin-top: 36px;
    }
.smf .bento-card {
      padding: 26px;
      display: flex;
      flex-direction: column;
      gap: 12px;
      transition: transform var(--transition), border-color var(--transition);
    }
.smf .bento-card:hover {
      transform: translateY(-3px);
      border-color: var(--border-teal-strong);
    }
.smf .bento-wide {
      grid-column: span 2;
    }
.smf .bento-icon {
      width: 42px;
      height: 42px;
      border-radius: 10px;
      display: inline-flex;
      align-items: center;
      justify-content: center;
      background: rgba(45, 212, 191, 0.12);
      border: 1px solid rgba(45, 212, 191, 0.28);
      color: var(--teal);
    }
.smf .bento-icon.blue {
      background: rgba(12, 102, 228, 0.16);
      border-color: rgba(56, 139, 255, 0.32);
      color: #60a5fa;
    }
.smf .bento-card h3 {
      font-size: 1.16rem;
      font-weight: 700;
      color: var(--text-white);
    }
.smf .bento-card p {
      font-size: 0.92rem;
      color: var(--text-muted);
    }
.smf .bento-visual {
      margin-top: auto;
      padding: 12px;
      border-radius: 10px;
      background: rgba(4, 8, 8, 0.65);
      border: 1px solid rgba(45, 212, 191, 0.12);
    }
.smf .steps-grid {
      display: grid;
      grid-template-columns: repeat(4, 1fr);
      gap: 18px;
      margin-top: 38px;
      position: relative;
    }
.smf .step-card {
      padding: 24px;
      position: relative;
    }
.smf .step-num {
      width: 34px;
      height: 34px;
      border-radius: 50%;
      background: linear-gradient(135deg, #2dd4bf, #0c66e4);
      color: #041212;
      font-weight: 800;
      font-size: 0.9rem;
      display: inline-flex;
      align-items: center;
      justify-content: center;
      margin-bottom: 14px;
    }
.smf .step-card h3 {
      font-size: 1.05rem;
      font-weight: 700;
      margin-bottom: 8px;
    }
.smf .step-card p {
      font-size: 0.88rem;
      color: var(--text-muted);
    }
.smf .step-card a {
      color: var(--teal);
      text-decoration: underline;
    }
.smf .why-pillars {
      display: grid;
      grid-template-columns: repeat(3, 1fr);
      gap: 18px;
      margin: 30px 0 36px;
    }
.smf .pillar {
      padding: 22px;
    }
.smf .pillar h3 {
      font-size: 1.04rem;
      font-weight: 700;
      margin-bottom: 6px;
      color: var(--text-white);
    }
.smf .pillar p {
      font-size: 0.88rem;
      color: var(--text-muted);
    }
.smf .uc-tabs {
      display: flex;
      flex-wrap: wrap;
      gap: 8px;
      margin-bottom: 18px;
    }
.smf .uc-tab {
      padding: 9px 16px;
      border-radius: var(--radius-pill);
      background: rgba(8, 18, 18, 0.8);
      border: 1px solid var(--border-teal);
      color: var(--text-muted);
      font-size: 0.85rem;
      font-weight: 600;
      cursor: pointer;
      transition: all var(--transition);
    }
.smf .uc-tab:hover {
      color: var(--text-white);
      border-color: var(--teal);
    }
.smf .uc-tab.active {
      background: linear-gradient(135deg, #2dd4bf, #0d9488);
      color: #041212;
      border-color: transparent;
    }
.smf .uc-panel {
      padding: 28px;
      display: grid;
      grid-template-columns: repeat(3, 1fr);
      gap: 22px;
    }
.smf .uc-col-label {
      font-size: 0.72rem;
      font-weight: 700;
      letter-spacing: 0.1em;
      text-transform: uppercase;
      color: var(--teal);
      margin-bottom: 8px;
    }
.smf .uc-panel p {
      font-size: 0.94rem;
      color: #e2e8f0;
    }
.smf .faq-list {
      max-width: 820px;
      margin: 34px auto 0;
      display: flex;
      flex-direction: column;
      gap: 12px;
    }
.smf .faq-item {
      border-radius: var(--radius-md);
      background: var(--bg-glass);
      border: 1px solid var(--border-teal);
      overflow: hidden;
    }
.smf .faq-q {
      width: 100%;
      padding: 18px 22px;
      background: transparent;
      border: none;
      display: flex;
      align-items: center;
      justify-content: space-between;
      gap: 16px;
      text-align: left;
      font-size: 0.98rem;
      font-weight: 600;
      color: var(--text-white);
      cursor: pointer;
    }
.smf .faq-chevron {
      color: var(--teal);
      font-size: 1.1rem;
      transition: transform var(--transition);
      flex-shrink: 0;
    }
.smf .faq-item.open .faq-chevron {
      transform: rotate(180deg);
    }
.smf .faq-a {
      display: none;
      padding: 0 22px 18px;
      font-size: 0.92rem;
      color: var(--text-muted);
      line-height: 1.65;
    }
.smf .faq-item.open .faq-a {
      display: block;
    }
.smf .cta-banner {
      padding: 56px 32px;
      border-radius: var(--radius-xl);
      text-align: center;
      background: linear-gradient(135deg, rgba(12, 28, 28, 0.92) 0%, rgba(10, 26, 48, 0.92) 100%);
      border: 1px solid rgba(45, 212, 191, 0.35);
      box-shadow: 0 24px 60px rgba(0, 0, 0, 0.45), 0 0 40px rgba(12, 102, 228, 0.16);
    }
.smf .cta-banner h2 {
      font-size: clamp(1.85rem, 3.6vw, 2.75rem);
      font-weight: 800;
      letter-spacing: -0.03em;
      margin-bottom: 12px;
    }
.smf .cta-banner p {
      color: var(--text-muted);
      font-size: 1.02rem;
      max-width: 600px;
      margin: 0 auto 28px;
    }
.smf .footer {
      border-top: 1px solid rgba(45, 212, 191, 0.14);
      background: #030606;
      padding: 60px 0 32px;
    }
.smf .footer-grid {
      display: grid;
      grid-template-columns: 1.2fr 1.6fr 0.8fr 0.9fr;
      gap: 36px;
      margin-bottom: 40px;
    }
.smf .footer-brand-desc {
      font-size: 0.88rem;
      color: var(--text-muted);
      margin: 14px 0 16px;
      max-width: 260px;
    }
.smf .footer-col h4 {
      font-size: 0.78rem;
      font-weight: 700;
      letter-spacing: 0.1em;
      text-transform: uppercase;
      color: var(--text-white);
      margin-bottom: 14px;
    }
.smf .footer-links {
      list-style: none;
      display: flex;
      flex-direction: column;
      gap: 9px;
      font-size: 0.86rem;
    }
.smf .footer-powerups-list {
      display: grid;
      grid-template-columns: 1fr 1fr;
      gap: 9px 18px;
    }
.smf .footer-links a, .smf .footer-links button {
      color: var(--text-muted);
      background: none;
      border: none;
      cursor: pointer;
      text-align: left;
      font-size: 0.86rem;
      transition: color var(--transition);
      display: inline-flex;
      align-items: center;
      gap: 6px;
    }
.smf .footer-links a:hover, .smf .footer-links button:hover {
      color: var(--teal);
    }
.smf .current-pill {
      font-size: 0.65rem;
      font-weight: 700;
      padding: 1px 6px;
      border-radius: var(--radius-pill);
      background: rgba(45, 212, 191, 0.18);
      color: var(--teal);
    }
.smf .cat-badges {
      display: flex;
      flex-wrap: wrap;
      gap: 6px;
      margin: 10px 0 14px;
    }
.smf .cat-badge {
      font-size: 0.72rem;
      padding: 3px 9px;
      border-radius: 6px;
      border: 1px solid var(--border-teal);
      color: var(--text-muted);
    }
.smf .footer-bottom {
      padding-top: 22px;
      border-top: 1px solid rgba(45, 212, 191, 0.1);
      display: flex;
      justify-content: space-between;
      align-items: center;
      flex-wrap: wrap;
      gap: 12px;
      font-size: 0.8rem;
      color: var(--text-slate);
    }
.smf .modal-backdrop {
      position: fixed;
      inset: 0;
      z-index: 200;
      background: rgba(2, 6, 6, 0.8);
      backdrop-filter: blur(8px);
      display: none;
      align-items: center;
      justify-content: center;
      padding: 20px;
    }
.smf .modal-backdrop.open {
      display: flex;
    }
.smf .modal-card {
      width: 100%;
      max-width: 500px;
      background: #081212;
      border: 1px solid var(--border-teal-strong);
      border-radius: var(--radius-lg);
      padding: 26px;
      max-height: 92vh;
      overflow-y: auto;
      position: relative;
      box-shadow: 0 30px 80px rgba(0, 0, 0, 0.75);
    }
.smf .modal-card.pdf-modal {
      max-width: 860px;
      background: #0b1616;
    }
.smf .modal-close {
      position: absolute;
      top: 18px;
      right: 18px;
      width: 34px;
      height: 34px;
      border-radius: 8px;
      background: rgba(255, 255, 255, 0.06);
      border: 1px solid rgba(255, 255, 255, 0.12);
      color: var(--text-white);
      font-size: 1.1rem;
      cursor: pointer;
    }
.smf .modal-close:hover {
      background: rgba(255, 255, 255, 0.14);
    }
.smf .install-steps {
      list-style: none;
      display: flex;
      flex-direction: column;
      gap: 14px;
      margin: 20px 0 24px;
    }
.smf .install-steps li {
      display: flex;
      gap: 12px;
      align-items: flex-start;
      font-size: 0.92rem;
      color: #cbd5e1;
    }
.smf .install-num {
      width: 24px;
      height: 24px;
      border-radius: 50%;
      background: rgba(45, 212, 191, 0.18);
      color: var(--teal);
      font-weight: 800;
      font-size: 0.78rem;
      display: inline-flex;
      align-items: center;
      justify-content: center;
      flex-shrink: 0;
      margin-top: 2px;
    }
.smf .modal-actions {
      display: flex;
      flex-wrap: wrap;
      gap: 10px;
    }
.smf .pdf-paper {
      background: #ffffff;
      color: #172b4d;
      border-radius: 10px;
      padding: 28px 32px;
      margin: 18px 0;
      box-shadow: 0 10px 30px rgba(0, 0, 0, 0.35);
    }
.smf .pdf-paper-head {
      display: flex;
      justify-content: space-between;
      align-items: flex-start;
      flex-wrap: wrap;
      gap: 12px;
      padding-bottom: 16px;
      border-bottom: 2px solid #0c66e4;
      margin-bottom: 18px;
    }
.smf .pdf-paper h4 {
      font-size: 0.78rem;
      font-weight: 700;
      text-transform: uppercase;
      letter-spacing: 0.06em;
      color: #44546f;
      margin: 18px 0 8px;
    }
.smf .pdf-filter-badges {
      display: flex;
      flex-wrap: wrap;
      gap: 6px;
      margin-bottom: 14px;
    }
.smf .pdf-fbadge {
      font-size: 0.72rem;
      font-weight: 600;
      background: #e9f2ff;
      color: #0c66e4;
      padding: 3px 9px;
      border-radius: 4px;
    }
.smf .pdf-kpis {
      display: grid;
      grid-template-columns: repeat(3, 1fr);
      gap: 10px;
    }
.smf .pdf-kpi {
      border: 1px solid #dfe1e6;
      border-top: 3px solid #0c66e4;
      border-radius: 6px;
      padding: 10px 12px;
    }
.smf .pdf-kpi.g { border-top-color: #1f845a; }
.smf .pdf-kpi.r { border-top-color: #c9372c; }
.smf .pdf-table {
      width: 100%;
      border-collapse: collapse;
      font-size: 0.76rem;
    }
.smf .pdf-table th, .smf .pdf-table td {
      padding: 7px 9px;
      border-bottom: 1px solid #ebecf0;
      text-align: left;
    }
.smf .pdf-table th {
      background: #f4f5f7;
      font-size: 0.65rem;
      text-transform: uppercase;
      color: #5e6c84;
    }
.smf .toast {
      position: fixed;
      right: 22px;
      bottom: 22px;
      z-index: 300;
      background: #0d1f1f;
      border: 1px solid var(--teal);
      color: var(--text-white);
      padding: 12px 18px;
      border-radius: 10px;
      font-size: 0.86rem;
      font-weight: 600;
      box-shadow: 0 12px 30px rgba(0, 0, 0, 0.55);
      opacity: 0;
      transform: translateY(14px);
      pointer-events: none;
      transition: all 0.22s ease;
    }
.smf .toast.show {
      opacity: 1;
      transform: translateY(0);
    }
@media (max-width: 1040px) {
.smf .hero-float-pill { display: none; }
.smf .steps-grid { grid-template-columns: repeat(2, 1fr); }
.smf .footer-grid { grid-template-columns: 1fr 1fr; }
}
@media (max-width: 820px) {
.smf .nav-links, .smf .nav-cta-desktop { display: none; }
.smf .hamburger { display: inline-flex; }
.smf .bento-grid, .smf .why-pillars, .smf .uc-panel, .smf .ba-grid, .smf .sa-kpis, .smf .hls-kpis, .smf .trust-grid {
        grid-template-columns: 1fr;
      }
.smf .bento-wide { grid-column: span 1; }
.smf .footer-powerups-list { grid-template-columns: 1fr; }
}
@media (max-width: 560px) {
.smf .steps-grid, .smf .footer-grid, .smf .pdf-kpis { grid-template-columns: 1fr; }
.smf .section { padding: 62px 0; }
.smf .hero { padding: 52px 0 48px; }
.smf .sa-body { padding: 14px; }
.smf .pdf-paper { padding: 18px; }
}
@media print {
.smf #pdfModal {
        position: static !important;
        display: block !important;
        background: #ffffff !important;
        padding: 0 !important;
      }
.smf #pdfModal .modal-card {
        border: none !important;
        box-shadow: none !important;
        background: #ffffff !important;
        max-width: 100% !important;
        max-height: none !important;
        padding: 0 !important;
      }
.smf #pdfModal .modal-close, .smf #pdfModal .no-print { display: none !important; }
.smf .pdf-paper {
        box-shadow: none !important;
        margin: 0 !important;
        padding: 12px !important;
      }
body *:not(:has(#pdfModal.open)):not(#pdfModal.open):not(#pdfModal.open *) { display: none !important; }
body :has(#pdfModal.open) { position: static !important; overflow: visible !important; min-height: 0 !important; margin: 0 !important; padding: 0 !important; }
}

/* keep the background layers visible inside LandingLayout */
.smf .bg-grid-layer, .smf .bg-glow-top { z-index: 0; }
.smf main { position: relative; z-index: 1; }
`;
