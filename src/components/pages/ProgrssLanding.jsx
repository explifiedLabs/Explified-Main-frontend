import React, { useEffect, useRef } from "react";

/* Ported from progress_by_explified_trello_power_up_landing_page.html. The markup and script are the original ones;
   all CSS is scoped under .prg. Navbar and Footer come from LandingLayout. */
export default function ProgrssLanding() {
  const host = useRef(null);

  useEffect(() => {
    document.title =
      "Progress by Explified — Real-Time Time Tracking & Billing for Trello";
    let meta = document.querySelector('meta[name="description"]');
    if (!meta) {
      meta = document.createElement("meta");
      meta.name = "description";
      document.head.appendChild(meta);
    }
    meta.content =
      "Progress by Explified — Real-Time Time Tracking & Billing for Trello";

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
    <div className="prg">
      <style>{CSS}</style>
      <div ref={host} />
    </div>
  );
}

const MARKUP = String.raw`<svg width="0" height="0" style="position:absolute" aria-hidden="true"><defs><linearGradient id="pgNavGrad" x1="0" y1="0" x2="64" y2="64" gradientUnits="userSpaceOnUse">
                <stop offset="0%" stop-color="#0ea5e9" />
                <stop offset="38%" stop-color="#06b6d4" />
                <stop offset="72%" stop-color="#10b981" />
                <stop offset="100%" stop-color="#34d399" />
              </linearGradient><linearGradient id="pgArrowNav" x1="12" y1="34" x2="54" y2="34" gradientUnits="userSpaceOnUse">
                <stop offset="0%" stop-color="#a3e635" />
                <stop offset="100%" stop-color="#10b981" />
              </linearGradient></defs></svg>

  <div class="bg-grid-layer" aria-hidden="true"></div>
  <div class="bg-glow-top" aria-hidden="true"></div>

  <!-- ========================================================================
       1. STICKY GLASSMORPHIC NAVBAR
       ======================================================================== -->
  

  <main>
    <!-- ======================================================================
         2. HERO SECTION & DARK TRELLO BOARD MOCKUP
         ====================================================================== -->
    <section class="hero">
      <span class="hero-float-pill" style="top: 68px; left: 4%;">Board Utilities</span>
      <span class="hero-float-pill" style="top: 155px; right: 4%;">Live Timer</span>
      <span class="hero-float-pill" style="top: 295px; left: 5%;">Billing</span>
      <span class="hero-float-pill" style="top: 325px; right: 5%;">CSV Export</span>

      <div class="container">
        <div class="hero-badge">
          <svg width="20" height="20" viewBox="0 0 64 64" fill="none" aria-hidden="true">
            <rect width="64" height="64" rx="12" fill="url(#pgNavGrad)" />
            <rect x="8" y="13" width="48" height="38" rx="6" fill="rgba(7,35,62,0.45)" />
            <rect x="12" y="24" width="11" height="21" rx="2.5" fill="rgba(255,255,255,0.2)" />
            <rect x="26.5" y="24" width="11" height="21" rx="2.5" fill="rgba(255,255,255,0.2)" />
            <rect x="41" y="24" width="11" height="21" rx="2.5" fill="rgba(255,255,255,0.2)" />
            <path d="M12 29H43V25.5L53 34L43 42.5V39H12V29Z" fill="url(#pgArrowNav)" />
            <text x="29" y="36.5" text-anchor="middle" fill="#052e16" font-family="sans-serif" font-size="9.5" font-weight="900">75%</text>
          </svg>
          <span>Made by Explified • 100+ Installs • Trello Power-Up</span>
        </div>

        <h1 class="hero-title">
          Track time, hit deadlines,
          <span class="hl-underline">know what you're owed</span>
          <span class="muted">— right inside Trello.</span>
        </h1>

        <p class="hero-subtitle">
          Stop guessing how much time your tasks take. Progress turns every Trello card into a live tracker with flexible estimates, overtime warnings, weekly and monthly reports, CSV exports, and passcode-protected billing rates.
        </p>

        <div class="hero-ctas">
          <a
            href="https://trello.com/power-ups/697e0da3633afc7009edebc2"
            target="_blank"
            rel="noopener noreferrer"
            class="btn btn-primary"
          >
            Add Progress to Trello <span aria-hidden="true">→</span>
          </a>
          <a href="#demo" class="btn btn-secondary">
            Try Interactive Demo
          </a>
          <button type="button" class="btn btn-ghost open-install-modal">
            Quick Install Guide
          </button>
        </div>

        <!-- Hero Visual Showcase -->
        <div class="hero-showcase" aria-label="Trello Board with Progress Power-Up Preview">
          <div class="mock-topbar">
            <div style="display:flex;align-items:center;gap:12px;">
              <div class="win-dots" aria-hidden="true"><span></span><span></span><span></span></div>
              <span style="font-size:0.88rem;font-weight:700;">My Trello board</span>
            </div>
            <span class="pill-tag green"><span class="live-dot"></span> Progress Active</span>
          </div>

          <div class="mock-body">
            <!-- Today -->
            <div class="mock-col">
              <div class="mock-col-head"><span>Today</span><span style="color:#64748b;">1</span></div>
              <div class="mock-card">
                <div class="mock-card-title">fixed download issue</div>
                <div style="display:flex;justify-content:space-between;font-size:0.72rem;color:#93c5fd;" class="mono">
                  <span>Completion</span><span>40%</span>
                </div>
                <div class="mini-bar-track">
                  <div class="mini-bar-fill" style="width:40%;background:linear-gradient(90deg,#3b82f6,#22d3ee);"></div>
                </div>
                <div class="mock-card-badges">
                  <span class="pill-tag blue mono">48:44</span>
                  <span class="pill-tag">3 sessions</span>
                  <span class="pill-tag green mono">$12/hr 🔒</span>
                </div>
              </div>
            </div>

            <!-- In Progress -->
            <div class="mock-col">
              <div class="mock-col-head"><span>In Progress</span><span style="color:#64748b;">2</span></div>
              <div class="mock-card">
                <div class="mock-card-title">Build Analytics Export</div>
                <div style="display:flex;justify-content:space-between;font-size:0.72rem;color:#6ee7b7;" class="mono">
                  <span>Completion</span><span>75%</span>
                </div>
                <div class="mini-bar-track">
                  <div class="mini-bar-fill" style="width:75%;background:linear-gradient(90deg,#06b6d4,#10b981);"></div>
                </div>
                <div class="mock-card-badges">
                  <span class="pill-tag green mono"><span class="live-dot"></span> 14.5h</span>
                </div>
              </div>

              <div class="mock-card">
                <div class="mock-card-title">Client Onboarding Flow</div>
                <div style="display:flex;justify-content:space-between;font-size:0.72rem;color:#fca5a5;" class="mono">
                  <span>Completion</span><span>108%</span>
                </div>
                <div class="mini-bar-track">
                  <div class="mini-bar-fill" style="width:100%;background:linear-gradient(90deg,#f59e0b,#f87171);"></div>
                </div>
                <div class="mock-card-badges">
                  <span class="pill-tag overtime">⚠ Overtime</span>
                </div>
              </div>
            </div>

            <!-- Completed -->
            <div class="mock-col">
              <div class="mock-col-head"><span>Completed</span><span style="color:#64748b;">1</span></div>
              <div class="mock-card">
                <div class="mock-card-title">Q4 Executive Deck</div>
                <div style="display:flex;justify-content:space-between;font-size:0.72rem;color:#6ee7b7;" class="mono">
                  <span>Completion</span><span>100%</span>
                </div>
                <div class="mini-bar-track">
                  <div class="mini-bar-fill" style="width:100%;background:#10b981;"></div>
                </div>
                <div class="mock-card-badges">
                  <span class="pill-tag green">✓ Done</span>
                  <span class="pill-tag mono">9.8h</span>
                </div>
              </div>
            </div>

            <!-- Floating Progress Summary Panel -->
            <aside class="mock-side-summary" aria-label="Progress Summary Panel">
              <div style="display:flex;align-items:center;justify-content:space-between;font-size:0.84rem;font-weight:700;">
                <span>Progress</span>
                <span style="font-size:0.7rem;color:#6ee7b7;">Live</span>
              </div>
              <div class="mock-sum-row"><span style="color:#94a3b8;">Active</span><strong class="mono">8</strong></div>
              <div class="mock-sum-row"><span style="color:#94a3b8;">Completed</span><strong class="mono" style="color:#34d399;">2</strong></div>
              <div class="mock-sum-row"><span style="color:#94a3b8;">Tracked</span><strong class="mono" style="color:#22d3ee;">326.1h</strong></div>
              <div class="mock-sum-row" style="border-color:rgba(52,211,153,0.3);background:rgba(16,185,129,0.08);">
                <span style="color:#a7f3d0;">Total Payable</span>
                <strong class="mono" style="color:#34d399;">$2,476.35</strong>
              </div>
              <div style="font-size:0.66rem;color:#64748b;text-align:center;">Illustrative board preview</div>
            </aside>
          </div>
        </div>

        <div class="trust-strip">
          BOARD UTILITIES · IT &amp; PROJECT MANAGEMENT · NO EXTERNAL ACCOUNTS · CSV EXPORT READY
        </div>
      </div>
    </section>

    <!-- ======================================================================
         3. INTERACTIVE PROGRESS WORKBENCH (#demo)
         ====================================================================== -->
    <section id="demo">
      <div class="container">
        <div class="eyebrow">Live Interactive Sandbox</div>
        <h2 class="section-title">
          Try Progress <span class="muted">right in your browser.</span>
        </h2>
        <p class="section-subtitle">
          Every action — starting/stopping timers, checking tasks, simulating +1h, unlocking passcode-protected rates, and exporting CSVs — syncs live across all three views.
        </p>

        <div class="workbench-shell">
          <div class="wb-topbar">
            <div class="wb-tabs" role="tablist" aria-label="Progress Workbench Tabs">
              <button type="button" class="wb-tab active" data-tab="tracker" role="tab" aria-selected="true">Card Tracker</button>
              <button type="button" class="wb-tab" data-tab="reports" role="tab" aria-selected="false">Reports &amp; Analytics</button>
              <button type="button" class="wb-tab" data-tab="billing" role="tab" aria-selected="false">Workspace &amp; Billing</button>
            </div>

            <div class="wb-status-group">
              <span id="wbLivePill" class="wb-live-pill mono">Idle</span>
              <button type="button" id="wbResetBtn" class="btn btn-secondary btn-xs">↻ Reset Demo</button>
            </div>
          </div>

          <div class="wb-body">
            <!-- TAB 1: CARD TRACKER -->
            <div id="tabPanelTracker">
              <div id="cardSelector" class="card-selector"></div>
              <div id="trackerContainer" class="tracker-box"></div>
            </div>

            <!-- TAB 2: REPORTS & ANALYTICS -->
            <div id="tabPanelReports" style="display:none;"></div>

            <!-- TAB 3: WORKSPACE & BILLING -->
            <div id="tabPanelBilling" style="display:none;"></div>

            <div class="wb-footer-bar">
              <span style="font-size:0.84rem;color:var(--text-muted);">
                Sample data synced live in memory · Demo PIN for locked rates: <strong class="mono" style="color:var(--accent-cyan);">2026</strong>
              </span>
              <a
                href="https://trello.com/power-ups/697e0da3633afc7009edebc2"
                target="_blank"
                rel="noopener noreferrer"
                class="btn btn-primary btn-sm"
              >
                Install Progress on Your Board →
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>

    <!-- ======================================================================
         4. BEFORE VS. AFTER COMPARISON STRIP
         ====================================================================== -->
    <section>
      <div class="container">
        <div class="eyebrow">Before vs. After</div>
        <h2 class="section-title">
          Replace spreadsheets <span class="muted">with live card intelligence.</span>
        </h2>

        <div class="compare-grid">
          <div class="card compare-card">
            <span class="pill-tag overtime">Without Progress</span>
            <h3 style="font-size:1.28rem;font-weight:700;margin-top:12px;">Scattered hours &amp; billing surprises</h3>
            <ul class="compare-list">
              <li>✕ Manual time spreadsheets forgotten by Friday afternoon.</li>
              <li>✕ Missed deadlines spotted only after sprints run late.</li>
              <li>✕ Scattered invoice math across tabs and chat threads.</li>
              <li>✕ Accidental or unauthorized edits to hourly billing rates.</li>
            </ul>
          </div>

          <div class="card compare-card positive">
            <span class="pill-tag green">With Progress</span>
            <h3 style="font-size:1.28rem;font-weight:700;margin-top:12px;">Clarity on every card &amp; dollar owed</h3>
            <ul class="compare-list">
              <li>✓ Live timer and completion % bar built into every card.</li>
              <li>✓ Instant overtime flags the moment work passes estimate.</li>
              <li>✓ Automatic hourly rate rollups into Total Payable.</li>
              <li>✓ Optional passcode lock protecting billing rates from edits.</li>
            </ul>
          </div>
        </div>
      </div>
    </section>

    <!-- ======================================================================
         5. BENTO FEATURE GRID (#features)
         ====================================================================== -->
    <section id="features">
      <div class="container">
        <div class="eyebrow">Key Features</div>
        <h2 class="section-title">
          Everything you need to track, <span class="muted">analyze, and bill.</span>
        </h2>

        <div class="bento-grid">
          <!-- Wide Card 1 -->
          <div class="card bento-card span-7">
            <div>
              <div class="feat-icon" aria-hidden="true">
                <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                  <circle cx="12" cy="12" r="10" /><polyline points="12 6 12 12 16 14" />
                </svg>
              </div>
              <h3>Flexible Time Units &amp; Live Completion</h3>
              <p>Estimate and track in Hours, Days, Weeks, or Months with 3 progress modes: <strong>Manual</strong>, <strong>From Tasks</strong>, and <strong>From Timer</strong>.</p>
            </div>
            <div style="display:flex;gap:8px;flex-wrap:wrap;">
              <span class="pill-tag blue">Manual Slider</span>
              <span class="pill-tag green">From Tasks</span>
              <span class="pill-tag">From Timer</span>
              <span class="pill-tag amber">Hours / Days / Weeks / Months</span>
            </div>
          </div>

          <!-- Secure Billing Access -->
          <div class="card bento-card span-5" style="border-color:rgba(14,165,233,0.34);">
            <div>
              <div class="feat-icon" aria-hidden="true">
                <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                  <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z" />
                  <rect x="9" y="11" width="6" height="5" rx="1" />
                </svg>
              </div>
              <h3>Secure Billing Access</h3>
              <p>Set an optional access code to restrict who can update hourly rates while keeping time tracking open to your team.</p>
            </div>
            <div>
              <span class="pill-tag blue mono">PIN Required · $12/hr 🔒</span>
            </div>
          </div>

          <!-- Active & Completed -->
          <div class="card bento-card span-4">
            <div>
              <div class="feat-icon emerald" aria-hidden="true">
                <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                  <polyline points="9 11 12 14 22 4" />
                  <path d="M21 12v7a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h11" />
                </svg>
              </div>
              <h3>Active &amp; Completed Cards</h3>
              <p>Automatically logs finished work and keeps every active task visible in one board-wide view.</p>
            </div>
          </div>

          <!-- Deadline Achievement -->
          <div class="card bento-card span-4">
            <div>
              <div class="feat-icon" aria-hidden="true">
                <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                  <rect x="3" y="4" width="18" height="18" rx="2" />
                  <line x1="16" y1="2" x2="16" y2="6" /><line x1="8" y1="2" x2="8" y2="6" />
                  <line x1="3" y1="10" x2="21" y2="10" />
                </svg>
              </div>
              <h3>Deadline Achievement</h3>
              <p>Measure how consistently your team hits due dates, rolled up automatically every week.</p>
            </div>
          </div>

          <!-- Overtime Warnings -->
          <div class="card bento-card span-4">
            <div>
              <div class="feat-icon" style="color:var(--accent-amber);border-color:rgba(245,158,11,0.35);background:rgba(245,158,11,0.12);" aria-hidden="true">
                <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                  <path d="M10.29 3.86L1.82 18a2 2 0 0 0 1.71 3h16.94a2 2 0 0 0 1.71-3L13.71 3.86a2 2 0 0 0-3.42 0z" />
                  <line x1="12" y1="9" x2="12" y2="13" /><line x1="12" y1="17" x2="12.01" y2="17" />
                </svg>
              </div>
              <h3>Overtime Warnings</h3>
              <p>Visual flags appear the instant tracked hours exceed a card's estimate so budgets stay protected.</p>
            </div>
          </div>

          <!-- Wide Card 2: Reports & CSV -->
          <div class="card bento-card span-7">
            <div>
              <div class="feat-icon emerald" aria-hidden="true">
                <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                  <line x1="18" y1="20" x2="18" y2="10" /><line x1="12" y1="20" x2="12" y2="4" />
                  <line x1="6" y1="20" x2="6" y2="14" />
                </svg>
              </div>
              <h3>Reports, Most Productive Day &amp; CSV Export</h3>
              <p>Toggle between Weekly and Monthly analytics with daily hour curves, spot your most productive day, and export clean CSVs for clients or accounting.</p>
            </div>
          </div>

          <!-- Billable Amounts -->
          <div class="card bento-card span-5">
            <div>
              <div class="feat-icon emerald" aria-hidden="true">
                <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                  <line x1="12" y1="1" x2="12" y2="23" />
                  <path d="M17 5H9.5a3.5 3.5 0 0 0 0 7h5a3.5 3.5 0 0 1 0 7H6" />
                </svg>
              </div>
              <h3>Billable Amounts &amp; Total Payable</h3>
              <p>Hourly rate × tracked time is computed per card and aggregated into one live Workspace &amp; Billing summary.</p>
            </div>
          </div>
        </div>
      </div>
    </section>

    <!-- ======================================================================
         6. HOW TO USE PROGRESS (6 STEPS)
         ====================================================================== -->
    <section id="how-it-works">
      <div class="container">
        <div class="eyebrow">How to Use Progress</div>
        <h2 class="section-title">
          From install to invoice <span class="muted">in 6 simple steps.</span>
        </h2>

        <div class="steps-grid">
          <div class="card step-card">
            <div class="step-num">01</div>
            <h3>Add Progress from Power-Ups</h3>
            <p>Enable Progress on your Trello board in one click from the Power-Ups menu.</p>
          </div>
          <div class="card step-card">
            <div class="step-num">02</div>
            <h3>Set your card estimate</h3>
            <p>Open any card and choose your estimate in Hours, Days, Weeks, or Months.</p>
          </div>
          <div class="card step-card">
            <div class="step-num">03</div>
            <h3>Hit Start on the timer</h3>
            <p>Your progress bar and deadline tracking update automatically as you work.</p>
          </div>
          <div class="card step-card">
            <div class="step-num">04</div>
            <h3>Stop when done</h3>
            <p>Each session logs itself with duration and feeds straight into your reports.</p>
          </div>
          <div class="card step-card">
            <div class="step-num">05</div>
            <h3>Set a billing rate</h3>
            <p>Assign an hourly rate (and optional access code) to track billable amounts.</p>
          </div>
          <div class="card step-card">
            <div class="step-num">06</div>
            <h3>Check Reports &amp; Billing</h3>
            <p>Review Weekly/Monthly stats, export CSVs, or view your Total Payable summary.</p>
          </div>
        </div>

        <div style="display:flex;flex-wrap:wrap;gap:12px;margin-top:26px;">
          <a
            href="https://trello.com/power-ups/697e0da3633afc7009edebc2"
            target="_blank"
            rel="noopener noreferrer"
            class="btn btn-primary btn-sm"
          >
            Open Progress on Trello →
          </a>
          <button type="button" class="btn btn-secondary btn-sm open-install-modal">Quick Install Guide</button>
        </div>
      </div>
    </section>

    <!-- ======================================================================
         7. USE CASES SWITCHER (#use-cases)
         ====================================================================== -->
    <section id="use-cases">
      <div class="container">
        <div class="eyebrow">Use Cases</div>
        <h2 class="section-title">
          Built for teams that <span class="muted">bill and deliver on Trello.</span>
        </h2>

        <div id="ucTabs" class="uc-tabs" role="tablist" aria-label="Role Use Cases"></div>
        <div id="ucPanel" class="card uc-panel"></div>
      </div>
    </section>

    <!-- ======================================================================
         8. FAQ ACCORDION (#faq)
         ====================================================================== -->
    <section id="faq">
      <div class="container">
        <div style="text-align:center;">
          <div class="eyebrow">FAQ</div>
          <h2 class="section-title">Frequently asked <span class="muted">questions.</span></h2>
        </div>

        <div class="faq-list">
          <div class="faq-item">
            <button type="button" class="faq-q" aria-expanded="false">
              <span>What time units can I use for estimates?</span>
              <span class="faq-chev">▾</span>
            </button>
            <div class="faq-a">
              <div class="faq-a-inner">You can set estimates in Hours, Days (8h), Weeks (40h), or Months (160h) directly from each card's ETA section, and change them anytime.</div>
            </div>
          </div>

          <div class="faq-item">
            <button type="button" class="faq-q" aria-expanded="false">
              <span>How do the three completion modes work?</span>
              <span class="faq-chev">▾</span>
            </button>
            <div class="faq-a">
              <div class="faq-a-inner"><strong>Manual</strong> gives you a free 0–100% slider. <strong>From Tasks</strong> calculates completion automatically from checked subtasks. <strong>From Timer</strong> tracks percentage directly from logged hours divided by your estimate.</div>
            </div>
          </div>

          <div class="faq-item">
            <button type="button" class="faq-q" aria-expanded="false">
              <span>How does Secure Billing Access protect hourly rates?</span>
              <span class="faq-chev">▾</span>
            </button>
            <div class="faq-a">
              <div class="faq-a-inner">You can set an optional access code on any card's Billing section. Only teammates who enter the correct code can modify hourly rates, while everyone can continue tracking time normally.</div>
            </div>
          </div>

          <div class="faq-item">
            <button type="button" class="faq-q" aria-expanded="false">
              <span>Can I export time and billing data out of Trello?</span>
              <span class="faq-chev">▾</span>
            </button>
            <div class="faq-a">
              <div class="faq-a-inner">Yes! Export Weekly or Monthly History Reports as CSV files, or export the full Workspace &amp; Billing summary straight from the Billing tab for invoicing and accounting.</div>
            </div>
          </div>

          <div class="faq-item">
            <button type="button" class="faq-q" aria-expanded="false">
              <span>When does an Overtime Warning trigger?</span>
              <span class="faq-chev">▾</span>
            </button>
            <div class="faq-a">
              <div class="faq-a-inner">An Overtime Warning appears automatically the moment total logged hours on a card exceed its estimated hours, helping you catch scope creep early.</div>
            </div>
          </div>

          <div class="faq-item">
            <button type="button" class="faq-q" aria-expanded="false">
              <span>Do I need external software or complex migration to start?</span>
              <span class="faq-chev">▾</span>
            </button>
            <div class="faq-a">
              <div class="faq-a-inner">No external accounts or migrations required. Add Progress directly to your existing Trello board and start tracking time and billing immediately.</div>
            </div>
          </div>
        </div>
      </div>
    </section>

    <!-- ======================================================================
         9. FINAL CTA BANNER
         ====================================================================== -->
    <section style="padding-top:20px;">
      <div class="container">
        <div class="cta-banner">
          <div style="display:inline-flex;margin-bottom:18px;">
            <svg width="52" height="52" viewBox="0 0 64 64" fill="none" aria-hidden="true">
              <rect width="64" height="64" rx="12" fill="url(#pgNavGrad)" />
              <rect x="8" y="13" width="48" height="38" rx="6" fill="rgba(7,35,62,0.45)" />
              <rect x="12" y="24" width="11" height="21" rx="2.5" fill="rgba(255,255,255,0.2)" />
              <rect x="26.5" y="24" width="11" height="21" rx="2.5" fill="rgba(255,255,255,0.2)" />
              <rect x="41" y="24" width="11" height="21" rx="2.5" fill="rgba(255,255,255,0.2)" />
              <path d="M12 29H43V25.5L53 34L43 42.5V39H12V29Z" fill="url(#pgArrowNav)" />
              <text x="29" y="36.5" text-anchor="middle" fill="#052e16" font-family="sans-serif" font-size="9.5" font-weight="900">75%</text>
            </svg>
          </div>
          <h2>Stop guessing where your hours go.</h2>
          <p>Turn every Trello card into a live timer, completion tracker, and passcode-protected billing ledger in seconds.</p>
          <div style="display:flex;flex-wrap:wrap;justify-content:center;gap:14px;">
            <a
              href="https://trello.com/power-ups/697e0da3633afc7009edebc2"
              target="_blank"
              rel="noopener noreferrer"
              class="btn btn-primary"
            >
              Add Progress to Trello <span aria-hidden="true">→</span>
            </a>
            <button type="button" class="btn btn-secondary open-install-modal">Quick Install Guide</button>
          </div>
        </div>
      </div>
    </section>
  </main>

  <!-- ========================================================================
       10. UNIFIED EXPLIFIED FOOTER (ALL 9 TRELLO POWER-UPS)
       ======================================================================== -->
  

  <!-- ========================================================================
       11. QUICK INSTALL GUIDE MODAL
       ======================================================================== -->
  <div id="installModal" class="modal-backdrop" role="dialog" aria-modal="true" aria-labelledby="installModalTitle">
    <div class="card modal-box">
      <button type="button" id="closeInstallBtn" class="modal-close" aria-label="Close Modal">✕</button>
      <div style="display:flex;align-items:center;gap:12px;">
        <svg width="42" height="42" viewBox="0 0 64 64" fill="none" aria-hidden="true">
          <rect width="64" height="64" rx="12" fill="url(#pgNavGrad)" />
          <path d="M12 29H43V25.5L53 34L43 42.5V39H12V29Z" fill="url(#pgArrowNav)" />
          <text x="29" y="36.5" text-anchor="middle" fill="#052e16" font-family="sans-serif" font-size="9.5" font-weight="900">75%</text>
        </svg>
        <div>
          <h3 id="installModalTitle" style="font-size:1.15rem;font-weight:700;">Quick Install Guide</h3>
          <p style="font-size:0.82rem;color:var(--text-muted);">Progress by Explified • Trello Power-Up</p>
        </div>
      </div>

      <ol class="modal-steps">
        <li><span class="step-badge">1</span><span>Open the official <strong>Progress</strong> listing in the Trello Power-Up Directory.</span></li>
        <li><span class="step-badge">2</span><span>Click <strong>Add Power-Up</strong> and pick any Trello board you want to track.</span></li>
        <li><span class="step-badge">3</span><span>Open a card, set an estimate, hit <strong>Start</strong>, and track time &amp; billing live.</span></li>
      </ol>

      <div style="display:flex;flex-direction:column;gap:10px;">
        <a
          href="https://trello.com/power-ups/697e0da3633afc7009edebc2"
          target="_blank"
          rel="noopener noreferrer"
          class="btn btn-primary"
        >
          Open Progress in Trello Directory →
        </a>
        <button type="button" id="copyLinkBtn" class="btn btn-secondary">Copy Power-Up Link</button>
      </div>
    </div>
  </div>

  <!-- Toast Notification -->
  <div id="toast" class="toast" role="status" aria-live="polite"></div>

  <!-- ========================================================================
       VANILLA JAVASCRIPT: FULL INTERACTIVE WORKBENCH, CHARTS, CSV & MODALS
       ======================================================================== -->`;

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

  const POWER_UP_URL = "https://trello.com/power-ups/697e0da3633afc7009edebc2";
  const UNIT_HOURS = { hours: 1, days: 8, weeks: 40, months: 160 };

  /* ----------------------------------------------------------------------
         1. MOBILE MENU & TOAST
         ---------------------------------------------------------------------- */
  const toastEl = root.querySelector("#toast");
  let toastTimer;
  function showToast(msg) {
    toastEl.textContent = msg;
    toastEl.classList.add("show");
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => toastEl.classList.remove("show"), 3000);
  }

  /* ----------------------------------------------------------------------
         2. QUICK INSTALL MODAL & CLIPBOARD
         ---------------------------------------------------------------------- */
  const installModal = root.querySelector("#installModal");
  const copyLinkBtn = root.querySelector("#copyLinkBtn");
  root.querySelectorAll(".open-install-modal").forEach((b) => {
    b.addEventListener("click", () => installModal.classList.add("open"));
  });
  root
    .querySelector("#closeInstallBtn")
    .addEventListener("click", () => installModal.classList.remove("open"));
  installModal.addEventListener("click", (e) => {
    if (e.target === installModal) installModal.classList.remove("open");
  });
  document.addEventListener(
    "keydown",
    (onKey = (e) => {
      if (e.key === "Escape") installModal.classList.remove("open");
    }),
  );

  copyLinkBtn.addEventListener("click", () => {
    const temp = document.createElement("input");
    temp.value = POWER_UP_URL;
    document.body.appendChild(temp);
    temp.select();
    try {
      document.execCommand("copy");
      copyLinkBtn.textContent = "Copied!";
      showToast("Progress Power-Up link copied!");
      setTimeout(() => {
        copyLinkBtn.textContent = "Copy Power-Up Link";
      }, 2000);
    } catch (err) {
      showToast("Link: " + POWER_UP_URL);
    }
    document.body.removeChild(temp);
  });

  /* ----------------------------------------------------------------------
         3. CSV EXPORT HELPER
         ---------------------------------------------------------------------- */
  function downloadCSV(filename, rows) {
    const csvContent = rows
      .map((r) => r.map((v) => `"${String(v).replace(/"/g, '""')}"`).join(","))
      .join("\n");
    const blob = new Blob([csvContent], { type: "text/csv;charset=utf-8;" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = filename;
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    URL.revokeObjectURL(url);
    showToast(`Downloaded ${filename}`);
  }

  /* ----------------------------------------------------------------------
         4. WORKBENCH STATE & PRELOADED SAMPLE DATA
         ---------------------------------------------------------------------- */
  function getInitialCards() {
    return [
      {
        id: 1,
        title: "fixed download issue",
        list: "In Progress",
        status: "active",
        manualPct: 40,
        mode: "manual",
        estimateVal: 60,
        estimateUnit: "hours",
        loggedSeconds: 48 * 3600 + 44 * 60,
        rate: 12,
        lockEnabled: true,
        pin: "2026",
        tasks: [
          { id: 1, text: "Reproduce ZIP timeout bug", done: true },
          { id: 2, text: "Patch chunked stream handler", done: true },
          { id: 3, text: "Add retry banner UI", done: false },
          { id: 4, text: "Verify Safari download flow", done: false },
          { id: 5, text: "Write regression tests", done: false },
        ],
        sessions: [
          { label: "Debug stream error", durationMin: 1240, day: "Sat" },
          { label: "Refactor download hook", durationMin: 1020, day: "Thu" },
          { label: "Cross-browser QA", durationMin: 664, day: "Tue" },
        ],
      },
      {
        id: 2,
        title: "API rate-limiter module",
        list: "In Progress",
        status: "active",
        manualPct: 82,
        mode: "timer",
        estimateVal: 2,
        estimateUnit: "days",
        loggedSeconds: Math.round(19.2 * 3600),
        rate: 65,
        lockEnabled: false,
        pin: "2026",
        tasks: [
          { id: 1, text: "Design sliding-window key schema", done: true },
          { id: 2, text: "Implement middleware check", done: true },
          { id: 3, text: "Load test peak RPS", done: false },
        ],
        sessions: [
          { label: "Schema & middleware", durationMin: 690, day: "Wed" },
          { label: "Redis benchmark", durationMin: 462, day: "Sat" },
        ],
      },
      {
        id: 3,
        title: "Client Q4 onboarding deck",
        list: "Completed",
        status: "completed",
        manualPct: 100,
        mode: "tasks",
        estimateVal: 12,
        estimateUnit: "hours",
        loggedSeconds: Math.round(9.8 * 3600),
        rate: 65,
        lockEnabled: false,
        pin: "2026",
        tasks: [
          { id: 1, text: "Gather board metrics", done: true },
          { id: 2, text: "Draft pricing summary", done: true },
          { id: 3, text: "Final stakeholder sign-off", done: true },
        ],
        sessions: [
          { label: "Metrics pull & slides", durationMin: 350, day: "Mon" },
          { label: "Final polish", durationMin: 238, day: "Fri" },
        ],
      },
    ];
  }

  let cards = getInitialCards();
  let activeTab = "tracker";
  let selectedCardId = 1;
  let reportPeriod = "weekly";
  let openAccordions = { eta: false, tasks: false, time: true, billing: false };
  let showSessions = false;
  let editingBilling = false;
  let unlockedCardIds = new Set();
  let pinPromptOpen = false;
  let pinErrorMsg = "";
  let timerRunning = false;
  let timerCardId = null;
  let timerElapsed = 0;
  let timerInterval = null;

  function getCard(id) {
    return cards.find((c) => c.id === id) || cards[0];
  }

  function getEstHours(card) {
    return Math.max(
      0.5,
      Number(card.estimateVal) * (UNIT_HOURS[card.estimateUnit] || 1),
    );
  }

  function getLoggedHours(card) {
    const extra = timerRunning && timerCardId === card.id ? timerElapsed : 0;
    return (card.loggedSeconds + extra) / 3600;
  }

  function isOvertime(card) {
    return getLoggedHours(card) > getEstHours(card);
  }

  function getCompletionPct(card) {
    if (card.mode === "manual") return card.manualPct;
    if (card.mode === "tasks") {
      if (!card.tasks.length) return 0;
      const done = card.tasks.filter((t) => t.done).length;
      return Math.round((done / card.tasks.length) * 100);
    }
    return Math.round((getLoggedHours(card) / getEstHours(card)) * 100);
  }

  function formatHMS(totalSec) {
    const s = Math.max(0, Math.floor(totalSec));
    const h = Math.floor(s / 3600);
    const m = Math.floor((s % 3600) / 60);
    const sec = s % 60;
    return `${String(h).padStart(2, "0")}:${String(m).padStart(2, "0")}:${String(sec).padStart(2, "0")}`;
  }

  function formatHM(totalSec) {
    const s = Math.max(0, Math.floor(totalSec));
    const h = Math.floor(s / 3600);
    const m = Math.floor((s % 3600) / 60);
    return `${String(h).padStart(2, "0")}:${String(m).padStart(2, "0")}`;
  }

  function formatCurrency(val) {
    return (
      "$" +
      val.toLocaleString("en-US", {
        minimumFractionDigits: 2,
        maximumFractionDigits: 2,
      })
    );
  }

  function updateLivePill() {
    const pill = root.querySelector("#wbLivePill");
    if (timerRunning) {
      pill.classList.add("running");
      pill.innerHTML = `<span class="live-dot"></span> Running: ${formatHMS(timerElapsed)}`;
    } else {
      pill.classList.remove("running");
      pill.textContent = "Idle";
    }
  }

  /* ----------------------------------------------------------------------
         5. TAB SWITCHING
         ---------------------------------------------------------------------- */
  const wbTabs = root.querySelectorAll(".wb-tab");
  const tabTracker = root.querySelector("#tabPanelTracker");
  const tabReports = root.querySelector("#tabPanelReports");
  const tabBilling = root.querySelector("#tabPanelBilling");

  function switchTab(tab) {
    activeTab = tab;
    wbTabs.forEach((b) => {
      const active = b.dataset.tab === tab;
      b.classList.toggle("active", active);
      b.setAttribute("aria-selected", String(active));
    });
    tabTracker.style.display = tab === "tracker" ? "block" : "none";
    tabReports.style.display = tab === "reports" ? "block" : "none";
    tabBilling.style.display = tab === "billing" ? "block" : "none";
    renderWorkbench();
  }

  wbTabs.forEach((b) =>
    b.addEventListener("click", () => switchTab(b.dataset.tab)),
  );

  root.querySelector("#wbResetBtn").addEventListener("click", () => {
    if (timerInterval) clearInterval(timerInterval);
    timerRunning = false;
    timerCardId = null;
    timerElapsed = 0;
    cards = getInitialCards();
    selectedCardId = 1;
    unlockedCardIds.clear();
    editingBilling = false;
    pinPromptOpen = false;
    pinErrorMsg = "";
    updateLivePill();
    renderWorkbench();
    showToast("Sandbox reset to default sample cards.");
  });

  /* ----------------------------------------------------------------------
         6. RENDER TAB 1: CARD TRACKER
         ---------------------------------------------------------------------- */
  function renderCardSelector() {
    const sel = root.querySelector("#cardSelector");
    sel.innerHTML = "";
    cards.forEach((c) => {
      const ot = isOvertime(c);
      const btn = document.createElement("button");
      btn.type = "button";
      btn.className = "cs-pill" + (c.id === selectedCardId ? " active" : "");
      let badge = "";
      if (c.status === "completed")
        badge = '<span class="pill-tag green">Done</span>';
      else if (ot) badge = '<span class="pill-tag overtime">Overtime</span>';
      btn.innerHTML = `<span>${c.title}</span>${badge}`;
      btn.addEventListener("click", () => {
        selectedCardId = c.id;
        editingBilling = false;
        pinPromptOpen = false;
        pinErrorMsg = "";
        renderTracker();
      });
      sel.appendChild(btn);
    });
  }

  function renderTracker() {
    renderCardSelector();
    const card = getCard(selectedCardId);
    const estH = getEstHours(card);
    const logH = getLoggedHours(card);
    const ot = logH > estH;
    const pct = getCompletionPct(card);
    const barW = Math.min(100, pct);
    const extraSec = timerRunning && timerCardId === card.id ? timerElapsed : 0;
    const totalSec = card.loggedSeconds + extraSec;
    const billableAmt = logH * card.rate;
    const isUnlocked = !card.lockEnabled || unlockedCardIds.has(card.id);

    const wrap = root.querySelector("#trackerContainer");
    wrap.innerHTML = `
          <div class="tracker-head">
            <div>
              <div class="tracker-title">${card.title}</div>
              <div style="display:flex;gap:8px;margin-top:6px;flex-wrap:wrap;">
                <span class="pill-tag blue">${card.list}</span>
                ${card.status === "completed" ? '<span class="pill-tag green">✓ Completed</span>' : '<span class="pill-tag">Active</span>'}
                ${card.lockEnabled ? '<span class="pill-tag amber mono">$' + card.rate + "/hr 🔒</span>" : '<span class="pill-tag green mono">$' + card.rate + "/hr</span>"}
              </div>
            </div>
            <div style="text-align:right;" class="mono">
              <div style="font-size:0.72rem;color:#7b8b8a;text-transform:uppercase;">Billable</div>
              <div style="font-size:1.3rem;font-weight:800;color:#34d399;">${formatCurrency(billableAmt)}</div>
            </div>
          </div>

          ${ot ? `<div class="overtime-banner">⚠ Overtime: +${(logH - estH).toFixed(1)}h over estimate (${logH.toFixed(1)}h logged / ${estH.toFixed(1)}h est)</div>` : ""}

          <div class="completion-block">
            <div class="completion-head">
              <span class="completion-label">COMPLETION</span>
              <span id="livePctText" class="completion-pct mono ${ot && card.mode === "timer" ? "overtime" : card.status === "completed" ? "done" : ""}">${pct}%</span>
            </div>
            <div class="prog-track">
              <div id="liveProgFill" class="prog-fill ${ot && card.mode === "timer" ? "overtime" : ""}" style="width:${barW}%;"></div>
            </div>
            <input id="manualSlider" type="range" min="0" max="100" value="${Math.min(100, pct)}" class="prog-slider" ${card.mode !== "manual" ? "disabled" : ""} aria-label="Completion Percentage" />
            ${
              card.mode === "tasks"
                ? `<div style="font-size:0.78rem;color:#7b8b8a;margin-bottom:10px;">Auto-calculated from ${card.tasks.filter((t) => t.done).length}/${card.tasks.length} checked tasks below.</div>`
                : card.mode === "timer"
                  ? `<div style="font-size:0.78rem;color:#7b8b8a;margin-bottom:10px;">Auto-calculated from ${logH.toFixed(1)}h logged ÷ ${estH.toFixed(1)}h estimate.</div>`
                  : ""
            }
            <div class="mode-seg">
              <button type="button" class="mode-btn ${card.mode === "manual" ? "active" : ""}" data-mode="manual">Manual</button>
              <button type="button" class="mode-btn ${card.mode === "tasks" ? "active" : ""}" data-mode="tasks">From Tasks</button>
              <button type="button" class="mode-btn ${card.mode === "timer" ? "active" : ""}" data-mode="timer">From Timer</button>
            </div>
          </div>

          <div class="acc-list">
            <!-- ETA -->
            <div class="acc-item ${openAccordions.eta ? "open" : ""}">
              <button type="button" class="acc-trigger" data-acc="eta">
                <span>&gt; ETA</span>
                <span class="acc-right mono">${card.estimateVal} ${card.estimateUnit} (${estH}h) ${ot ? '<span class="pill-tag overtime">Overtime</span>' : '<span class="pill-tag green">On Track</span>'}</span>
              </button>
              <div class="acc-body">
                <div style="display:flex;gap:10px;flex-wrap:wrap;align-items:center;">
                  <input id="etaValInput" type="number" min="0.5" step="0.5" value="${card.estimateVal}" class="field-input mono" style="width:110px;" aria-label="Estimate Value" />
                  <select id="etaUnitSelect" class="field-select" aria-label="Estimate Unit">
                    <option value="hours" ${card.estimateUnit === "hours" ? "selected" : ""}>Hours (1h)</option>
                    <option value="days" ${card.estimateUnit === "days" ? "selected" : ""}>Days (8h)</option>
                    <option value="weeks" ${card.estimateUnit === "weeks" ? "selected" : ""}>Weeks (40h)</option>
                    <option value="months" ${card.estimateUnit === "months" ? "selected" : ""}>Months (160h)</option>
                  </select>
                  <span style="font-size:0.82rem;color:#7b8b8a;" class="mono">= ${estH.toFixed(1)}h equivalent</span>
                </div>
              </div>
            </div>

            <!-- TASKS -->
            <div class="acc-item ${openAccordions.tasks ? "open" : ""}">
              <button type="button" class="acc-trigger" data-acc="tasks">
                <span>&gt; TASKS</span>
                <span class="acc-right mono">${card.tasks.filter((t) => t.done).length}/${card.tasks.length} done</span>
              </button>
              <div class="acc-body">
                <div id="tasksContainer">
                  ${card.tasks
                    .map(
                      (t) => `
                    <label class="task-row ${t.done ? "done" : ""}">
                      <input type="checkbox" class="task-cb" data-tid="${t.id}" ${t.done ? "checked" : ""} />
                      <span>${t.text}</span>
                    </label>
                  `,
                    )
                    .join("")}
                </div>
                <div style="display:flex;gap:8px;margin-top:10px;">
                  <input id="newTaskInput" type="text" class="field-input" placeholder="Add a subtask..." style="flex:1;" />
                  <button type="button" id="addTaskBtn" class="btn-blue">Add</button>
                </div>
              </div>
            </div>

            <!-- TIME TRACKING -->
            <div class="acc-item ${openAccordions.time ? "open" : ""}">
              <button type="button" class="acc-trigger" data-acc="time">
                <span>&gt; TIME TRACKING</span>
                <span class="acc-right mono">${formatHM(totalSec)} <span class="pill-tag blue" id="sessionsBadge">${card.sessions.length} sessions</span></span>
              </button>
              <div class="acc-body">
                <div class="timer-display-bar">
                  <div>
                    <div style="font-size:0.7rem;color:#7b8b8a;text-transform:uppercase;font-weight:700;">Total Logged</div>
                    <div id="liveTimerClock" class="timer-clock mono">${formatHMS(totalSec)}</div>
                  </div>
                  <div style="display:flex;gap:8px;flex-wrap:wrap;">
                    <button type="button" id="startStopBtn" class="btn ${timerRunning && timerCardId === card.id ? "btn-secondary" : "btn-primary"} btn-sm">
                      ${timerRunning && timerCardId === card.id ? "■ Stop & Log Session" : "▶ Start Timer"}
                    </button>
                    <button type="button" id="simHourBtn" class="btn btn-secondary btn-sm">+1h Sim</button>
                  </div>
                </div>
                <button type="button" id="toggleSessionsBtn" class="btn btn-ghost btn-xs" style="padding-left:0;">
                  ${showSessions ? "▾ Hide" : "▸ Show"} ${card.sessions.length} logged sessions
                </button>
                ${
                  showSessions
                    ? `<div class="session-list">
                        ${card.sessions
                          .map(
                            (s) => `
                          <div class="session-item mono">
                            <span>${s.label} <span style="color:#64748b;">(${s.day})</span></span>
                            <span style="color:#22d3ee;">${(s.durationMin / 60).toFixed(1)}h</span>
                          </div>
                        `,
                          )
                          .join("")}
                      </div>`
                    : ""
                }
              </div>
            </div>

            <!-- BILLING -->
            <div class="acc-item ${openAccordions.billing ? "open" : ""}">
              <button type="button" class="acc-trigger" data-acc="billing">
                <span>&gt; BILLING</span>
                <span class="acc-right mono">
                  <span style="color:#34d399;">$${card.rate}/hr</span>
                  ${card.lockEnabled ? (isUnlocked ? '<span class="pill-tag green">🔓 Unlocked</span>' : '<span class="pill-tag amber">🔒 Code Protected</span>') : '<span class="pill-tag">Open</span>'}
                </span>
              </button>
              <div class="acc-body">
                <div style="display:flex;justify-content:space-between;align-items:center;flex-wrap:wrap;gap:12px;">
                  <div>
                    <div style="font-size:0.74rem;color:#7b8b8a;">Hourly Rate × Tracked Hours</div>
                    <div class="mono" style="font-size:1rem;font-weight:700;margin-top:2px;">
                      $${card.rate}/hr × ${logH.toFixed(1)}h = <span style="color:#34d399;">${formatCurrency(billableAmt)}</span>
                    </div>
                  </div>
                  <div style="display:flex;gap:8px;align-items:center;flex-wrap:wrap;">
                    <button type="button" id="editRateBtn" class="btn-blue">Edit Rate</button>
                    <label style="display:inline-flex;align-items:center;gap:6px;font-size:0.78rem;color:#cbd5e1;cursor:pointer;">
                      <input type="checkbox" id="toggleLockCb" ${card.lockEnabled ? "checked" : ""} style="accent-color:#10b981;" />
                      Access Code Lock
                    </label>
                  </div>
                </div>

                ${
                  pinPromptOpen
                    ? `<div id="pinBox" class="${pinErrorMsg ? "shake" : ""}" style="margin-top:14px;padding:12px;border-radius:10px;background:#081217;border:1px solid rgba(245,158,11,0.38);">
                        <div style="font-size:0.8rem;font-weight:700;color:#fde68a;margin-bottom:8px;">🔒 Enter access code (Demo PIN: <span class="mono">${card.pin}</span>)</div>
                        <div style="display:flex;gap:8px;flex-wrap:wrap;">
                          <input id="pinInput" type="password" class="field-input mono" placeholder="Enter PIN..." style="width:150px;" />
                          <button type="button" id="unlockPinBtn" class="btn btn-primary btn-xs">Unlock</button>
                          <button type="button" id="cancelPinBtn" class="btn btn-ghost btn-xs">Cancel</button>
                        </div>
                        ${pinErrorMsg ? `<div style="font-size:0.76rem;color:#f87171;margin-top:6px;">${pinErrorMsg}</div>` : ""}
                      </div>`
                    : ""
                }

                ${
                  editingBilling && isUnlocked
                    ? `<div style="margin-top:14px;padding:12px;border-radius:10px;background:#081217;border:1px solid rgba(52,211,153,0.35);">
                        <div style="display:flex;gap:12px;flex-wrap:wrap;align-items:end;">
                          <div>
                            <label style="display:block;font-size:0.72rem;color:#7b8b8a;margin-bottom:4px;">Hourly Rate ($/hr)</label>
                            <input id="newRateInput" type="number" min="0" step="1" value="${card.rate}" class="field-input mono" style="width:110px;" />
                          </div>
                          <div>
                            <label style="display:block;font-size:0.72rem;color:#7b8b8a;margin-bottom:4px;">Access Code</label>
                            <input id="newPinInput" type="text" value="${card.pin}" class="field-input mono" style="width:110px;" />
                          </div>
                          <button type="button" id="saveRateBtn" class="btn btn-primary btn-xs">Save Rate</button>
                        </div>
                      </div>`
                    : ""
                }
              </div>
            </div>
          </div>
        `;

    // Wire slider & mode buttons
    const slider = root.querySelector("#manualSlider");
    slider.addEventListener("input", () => {
      card.manualPct = Number(slider.value);
      root.querySelector("#livePctText").textContent = card.manualPct + "%";
      root.querySelector("#liveProgFill").style.width = card.manualPct + "%";
    });

    wrap.querySelectorAll(".mode-btn").forEach((btn) => {
      btn.addEventListener("click", () => {
        card.mode = btn.dataset.mode;
        renderTracker();
      });
    });

    // Wire accordions
    wrap.querySelectorAll(".acc-trigger").forEach((trig) => {
      trig.addEventListener("click", (e) => {
        if (e.target.id === "sessionsBadge") return;
        const key = trig.dataset.acc;
        openAccordions[key] = !openAccordions[key];
        renderTracker();
      });
    });

    // Wire ETA
    root.querySelector("#etaValInput").addEventListener("change", (e) => {
      const val = parseFloat(e.target.value);
      if (val > 0) {
        card.estimateVal = val;
        renderTracker();
      }
    });
    root.querySelector("#etaUnitSelect").addEventListener("change", (e) => {
      card.estimateUnit = e.target.value;
      renderTracker();
    });

    // Wire Tasks
    wrap.querySelectorAll(".task-cb").forEach((cb) => {
      cb.addEventListener("change", () => {
        const t = card.tasks.find((x) => x.id === Number(cb.dataset.tid));
        if (t) t.done = cb.checked;
        renderTracker();
      });
    });
    root.querySelector("#addTaskBtn").addEventListener("click", () => {
      const inp = root.querySelector("#newTaskInput");
      const txt = inp.value.trim();
      if (!txt) return;
      card.tasks.push({ id: Date.now(), text: txt, done: false });
      renderTracker();
      showToast("Subtask added!");
    });

    // Wire Timer
    root.querySelector("#startStopBtn").addEventListener("click", () => {
      if (timerRunning && timerCardId === card.id) {
        clearInterval(timerInterval);
        timerInterval = null;
        const addMin = Math.max(1, Math.round(timerElapsed / 60));
        card.loggedSeconds += timerElapsed;
        card.sessions.unshift({
          label: "Live tracked session",
          durationMin: addMin,
          day: "Sat",
        });
        timerRunning = false;
        timerCardId = null;
        timerElapsed = 0;
        updateLivePill();
        renderWorkbench();
        showToast(`Session logged (${addMin} min) to "${card.title}"`);
      } else {
        if (timerInterval) clearInterval(timerInterval);
        timerRunning = true;
        timerCardId = card.id;
        timerElapsed = 0;
        timerInterval = setInterval(() => {
          timerElapsed++;
          updateLivePill();
          const clk = root.querySelector("#liveTimerClock");
          if (
            clk &&
            activeTab === "tracker" &&
            selectedCardId === timerCardId
          ) {
            clk.textContent = formatHMS(
              getCard(timerCardId).loggedSeconds + timerElapsed,
            );
          }
        }, 1000);
        updateLivePill();
        renderTracker();
        showToast(`Timer started for "${card.title}"`);
      }
    });

    root.querySelector("#simHourBtn").addEventListener("click", () => {
      card.loggedSeconds += 3600;
      card.sessions.unshift({
        label: "Simulated 1h work session",
        durationMin: 60,
        day: "Sat",
      });
      renderWorkbench();
      showToast(`+1.0h logged to "${card.title}"`);
    });

    root.querySelector("#toggleSessionsBtn").addEventListener("click", () => {
      showSessions = !showSessions;
      renderTracker();
    });

    // Wire Billing & PIN Lock
    root.querySelector("#toggleLockCb").addEventListener("change", (e) => {
      card.lockEnabled = e.target.checked;
      if (card.lockEnabled) unlockedCardIds.delete(card.id);
      editingBilling = false;
      pinPromptOpen = false;
      renderTracker();
      showToast(
        card.lockEnabled
          ? "Billing access code lock enabled"
          : "Billing lock disabled",
      );
    });

    root.querySelector("#editRateBtn").addEventListener("click", () => {
      if (isUnlocked) {
        editingBilling = !editingBilling;
        pinPromptOpen = false;
      } else {
        pinPromptOpen = true;
        pinErrorMsg = "";
      }
      renderTracker();
    });

    const unlockBtn = root.querySelector("#unlockPinBtn");
    if (unlockBtn) {
      unlockBtn.addEventListener("click", () => {
        const val = root.querySelector("#pinInput").value.trim();
        if (val === card.pin) {
          unlockedCardIds.add(card.id);
          pinPromptOpen = false;
          pinErrorMsg = "";
          editingBilling = true;
          renderTracker();
          showToast("Billing unlocked!");
        } else {
          pinErrorMsg = "Incorrect access code. Try " + card.pin + ".";
          renderTracker();
        }
      });
      root.querySelector("#cancelPinBtn").addEventListener("click", () => {
        pinPromptOpen = false;
        pinErrorMsg = "";
        renderTracker();
      });
    }

    const saveRateBtn = root.querySelector("#saveRateBtn");
    if (saveRateBtn) {
      saveRateBtn.addEventListener("click", () => {
        const newRate = parseFloat(root.querySelector("#newRateInput").value);
        const newPin = root.querySelector("#newPinInput").value.trim();
        if (!isNaN(newRate) && newRate >= 0) card.rate = newRate;
        if (newPin) card.pin = newPin;
        editingBilling = false;
        renderWorkbench();
        showToast(`Updated rate to $${card.rate}/hr`);
      });
    }
  }

  /* ----------------------------------------------------------------------
         7. RENDER TAB 2: REPORTS & ANALYTICS (DYNAMIC INLINE SVG CHARTS)
         ---------------------------------------------------------------------- */
  function renderReports() {
    const activeCount = cards.filter((c) => c.status === "active").length;
    const completedCount = cards.filter((c) => c.status === "completed").length;
    const totalHours = cards.reduce((sum, c) => sum + getLoggedHours(c), 0);
    const overtimeCount = cards.filter((c) => isOvertime(c)).length;

    const dayMap = { Mon: 0, Tue: 0, Wed: 0, Thu: 0, Fri: 0, Sat: 0, Sun: 0 };
    cards.forEach((c) => {
      c.sessions.forEach((s) => {
        if (dayMap[s.day] !== undefined) dayMap[s.day] += s.durationMin / 60;
      });
    });

    const labels =
      reportPeriod === "weekly"
        ? ["Mon", "Tue", "Wed", "Thu", "Fri", "Sat", "Sun"]
        : ["Wk 1", "Wk 2", "Wk 3", "Wk 4"];
    const hoursData =
      reportPeriod === "weekly"
        ? labels.map((d) => Number(dayMap[d].toFixed(1)))
        : [
            16.4,
            21.2,
            18.5,
            Number(Math.max(12, totalHours - 56.1).toFixed(1)),
          ];
    const deadlineData =
      reportPeriod === "weekly"
        ? [85, 92, 78, 95, 88, 90, 96]
        : [82, 88, 91, 94];

    let maxIdx = 0;
    hoursData.forEach((v, i) => {
      if (v > hoursData[maxIdx]) maxIdx = i;
    });
    const bestLabel = labels[maxIdx];
    const bestHours = hoursData[maxIdx];

    // SVG Bar Chart (Deadline Achievement)
    const barW = 36;
    const barGap = (380 - labels.length * barW) / (labels.length + 1);
    const barsSVG = deadlineData
      .map((val, i) => {
        const x = barGap + i * (barW + barGap);
        const h = (val / 100) * 110;
        const y = 130 - h;
        return `
            <rect x="${x}" y="${y}" width="${barW}" height="${h}" rx="6" fill="url(#barGrad)"><title>${labels[i]}: ${val}%</title></rect>
            <text x="${x + barW / 2}" y="${y - 6}" text-anchor="middle" fill="#cbd5e1" font-size="10" font-weight="700">${val}%</text>
            <text x="${x + barW / 2}" y="148" text-anchor="middle" fill="#7b8b8a" font-size="10">${labels[i]}</text>
          `;
      })
      .join("");

    // SVG Line + Area Chart (Hours Tracked)
    const maxH = Math.max(10, ...hoursData);
    const pts = hoursData.map((v, i) => {
      const x = 32 + i * (320 / (labels.length - 1 || 1));
      const y = 128 - (v / maxH) * 98;
      return { x, y, v, l: labels[i] };
    });
    const polyLine = pts.map((p) => `${p.x},${p.y}`).join(" ");
    const areaPath = `M${pts[0].x},128 L${pts.map((p) => `${p.x},${p.y}`).join(" L")} L${pts[pts.length - 1].x},128 Z`;

    tabReports.innerHTML = `
          <div style="display:flex;justify-content:space-between;align-items:center;flex-wrap:wrap;gap:12px;margin-bottom:18px;">
            <div>
              <h3 style="font-size:1.2rem;font-weight:800;">History reports &amp; export</h3>
              <p style="font-size:0.84rem;color:#7b8b8a;">Live analytics driven by your tracked sessions above.</p>
            </div>
            <div class="wb-tabs">
              <button type="button" class="wb-tab ${reportPeriod === "weekly" ? "active" : ""}" id="btnRepWeekly">Weekly report</button>
              <button type="button" class="wb-tab ${reportPeriod === "monthly" ? "active" : ""}" id="btnRepMonthly">Monthly report</button>
            </div>
          </div>

          <div class="kpi-grid-4">
            <div class="kpi-card"><div class="kpi-label">Active Cards</div><div class="kpi-value mono">${activeCount}</div></div>
            <div class="kpi-card"><div class="kpi-label">Completed Cards</div><div class="kpi-value mono" style="color:#34d399;">${completedCount}</div></div>
            <div class="kpi-card"><div class="kpi-label">Hours Tracked</div><div class="kpi-value mono" style="color:#22d3ee;">${totalHours.toFixed(1)}h</div></div>
            <div class="kpi-card"><div class="kpi-label">Overtime Warnings</div><div class="kpi-value mono" style="color:${overtimeCount ? "#f87171" : "#34d399"};">${overtimeCount}</div></div>
          </div>

          <div class="charts-grid-2">
            <div class="chart-box">
              <div class="chart-title">Deadline Achievement (%)</div>
              <svg viewBox="0 0 380 160" width="100%" height="160" aria-label="Deadline Achievement Bar Chart">
                <defs>
                  <linearGradient id="barGrad" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="0%" stop-color="#22d3ee" />
                    <stop offset="100%" stop-color="#0ea5e9" stop-opacity="0.5" />
                  </linearGradient>
                </defs>
                ${barsSVG}
              </svg>
            </div>

            <div class="chart-box">
              <div class="chart-title">Hours Tracked</div>
              <svg viewBox="0 0 380 160" width="100%" height="160" aria-label="Hours Tracked Line Chart">
                <defs>
                  <linearGradient id="areaGrad" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="0%" stop-color="#10b981" stop-opacity="0.35" />
                    <stop offset="100%" stop-color="#10b981" stop-opacity="0" />
                  </linearGradient>
                </defs>
                <path d="${areaPath}" fill="url(#areaGrad)" />
                <polyline points="${polyLine}" fill="none" stroke="#22d3ee" stroke-width="3" stroke-linecap="round" stroke-linejoin="round" />
                ${pts
                  .map(
                    (p) => `
                  <circle cx="${p.x}" cy="${p.y}" r="4.5" fill="#10b981" stroke="#040808" stroke-width="1.5"><title>${p.l}: ${p.v}h</title></circle>
                  <text x="${p.x}" y="148" text-anchor="middle" fill="#7b8b8a" font-size="10">${p.l}</text>
                `,
                  )
                  .join("")}
              </svg>
            </div>
          </div>

          <div class="productive-callout">
            <span>★ Most Productive ${reportPeriod === "weekly" ? "Day" : "Week"}: <strong style="color:#ffffff;">${bestLabel}</strong> — <span class="mono">${bestHours.toFixed(1)}h</span> logged</span>
            <button type="button" id="exportReportCsvBtn" class="btn-blue">↓ Export CSV</button>
          </div>

          <div class="table-wrap">
            <table class="data-table">
              <thead>
                <tr><th>Period</th><th>Active</th><th>Completed</th><th>Hours</th><th>Overtime</th><th>Achievement</th></tr>
              </thead>
              <tbody class="mono">
                <tr><td>Current (${reportPeriod})</td><td>${activeCount}</td><td>${completedCount}</td><td>${totalHours.toFixed(1)}h</td><td>${overtimeCount}</td><td style="color:#34d399;">91%</td></tr>
                <tr><td>Previous Period</td><td>6</td><td>3</td><td>64.2h</td><td>1</td><td style="color:#22d3ee;">88%</td></tr>
                <tr><td>2 Periods Ago</td><td>5</td><td>4</td><td>58.9h</td><td>0</td><td style="color:#34d399;">96%</td></tr>
              </tbody>
            </table>
          </div>
        `;

    root.querySelector("#btnRepWeekly").addEventListener("click", () => {
      reportPeriod = "weekly";
      renderReports();
    });
    root.querySelector("#btnRepMonthly").addEventListener("click", () => {
      reportPeriod = "monthly";
      renderReports();
    });
    root.querySelector("#exportReportCsvBtn").addEventListener("click", () => {
      const fname =
        reportPeriod === "weekly"
          ? "progress-weekly-report.csv"
          : "progress-monthly-report.csv";
      const rows = [
        ["Label", "Hours Tracked", "Deadline Achievement %"],
        ...labels.map((l, i) => [l, hoursData[i], deadlineData[i]]),
      ];
      downloadCSV(fname, rows);
    });
  }

  /* ----------------------------------------------------------------------
         8. RENDER TAB 3: WORKSPACE & BILLING
         ---------------------------------------------------------------------- */
  function renderBilling() {
    const totalHours = cards.reduce((sum, c) => sum + getLoggedHours(c), 0);
    const totalPayable = cards.reduce(
      (sum, c) => sum + getLoggedHours(c) * c.rate,
      0,
    );

    tabBilling.innerHTML = `
          <div style="display:flex;justify-content:space-between;align-items:center;flex-wrap:wrap;gap:12px;margin-bottom:18px;">
            <div>
              <h3 style="font-size:1.2rem;font-weight:800;">Workspace &amp; Billing</h3>
              <p style="font-size:0.84rem;color:#7b8b8a;">Click any card row to jump back and edit its rate or timer.</p>
            </div>
            <div style="display:flex;gap:10px;flex-wrap:wrap;">
              <span class="pill-tag blue mono">${totalHours.toFixed(1)}h tracked</span>
              <span class="pill-tag green mono" style="font-size:0.88rem;padding:6px 14px;">Total Payable: ${formatCurrency(totalPayable)}</span>
            </div>
          </div>

          <div class="table-wrap">
            <table class="data-table">
              <thead>
                <tr><th>Card Name</th><th>Status</th><th>Tracked Hours</th><th>Hourly Rate</th><th>Protection</th><th>Amount Payable</th></tr>
              </thead>
              <tbody>
                ${cards
                  .map((c) => {
                    const h = getLoggedHours(c);
                    const amt = h * c.rate;
                    return `
                    <tr class="billing-row" data-cid="${c.id}" style="cursor:pointer;">
                      <td style="font-weight:700;color:#f8fafc;">${c.title}</td>
                      <td>${c.status === "completed" ? '<span class="pill-tag green">Done</span>' : isOvertime(c) ? '<span class="pill-tag overtime">Overtime</span>' : '<span class="pill-tag blue">Active</span>'}</td>
                      <td class="mono">${h.toFixed(1)}h</td>
                      <td class="mono">$${c.rate}/hr</td>
                      <td>${c.lockEnabled ? '<span class="pill-tag amber">🔒 PIN</span>' : '<span class="pill-tag">Open</span>'}</td>
                      <td class="mono" style="color:#34d399;font-weight:700;">${formatCurrency(amt)}</td>
                    </tr>
                  `;
                  })
                  .join("")}
                <tr class="total-row mono">
                  <td colspan="2">TOTAL PAYABLE</td>
                  <td>${totalHours.toFixed(1)}h</td>
                  <td colspan="2"></td>
                  <td>${formatCurrency(totalPayable)}</td>
                </tr>
              </tbody>
            </table>
          </div>

          <div style="display:flex;justify-content:space-between;align-items:center;flex-wrap:wrap;gap:12px;margin-top:16px;">
            <button type="button" id="exportBillingCsvBtn" class="btn-blue">↓ Export Billing CSV</button>
            <a href="${POWER_UP_URL}" target="_blank" rel="noopener noreferrer" style="font-size:0.86rem;font-weight:700;color:var(--accent-teal);">
              Add Progress to Trello →
            </a>
          </div>
        `;

    tabBilling.querySelectorAll(".billing-row").forEach((row) => {
      row.addEventListener("click", () => {
        selectedCardId = Number(row.dataset.cid);
        openAccordions.billing = true;
        switchTab("tracker");
      });
    });

    root.querySelector("#exportBillingCsvBtn").addEventListener("click", () => {
      const rows = [
        [
          "Card Name",
          "Status",
          "Tracked Hours",
          "Hourly Rate",
          "Protection",
          "Amount Payable",
        ],
        ...cards.map((c) => {
          const h = getLoggedHours(c);
          return [
            c.title,
            c.status,
            h.toFixed(2),
            `$${c.rate}/hr`,
            c.lockEnabled ? "PIN Locked" : "Open",
            (h * c.rate).toFixed(2),
          ];
        }),
        [
          "TOTAL PAYABLE",
          "",
          totalHours.toFixed(2),
          "",
          "",
          totalPayable.toFixed(2),
        ],
      ];
      downloadCSV("progress-billing-summary.csv", rows);
    });
  }

  function renderWorkbench() {
    if (activeTab === "tracker") renderTracker();
    else if (activeTab === "reports") renderReports();
    else renderBilling();
  }

  renderWorkbench();

  /* ----------------------------------------------------------------------
         9. USE CASES SWITCHER
         ---------------------------------------------------------------------- */
  const useCases = [
    {
      id: "freelancers",
      label: "Freelancers",
      title: "Turn every Trello card into an accurate invoice",
      bullets: [
        "Start the card timer instead of tracking in spreadsheets.",
        "Set custom hourly rates per client card.",
        "Export clean billing CSVs at month-end in one click.",
      ],
      metricLabel: "Illustrative Monthly Rollup",
      metricVal: "$3,840.00",
      metricSub: "64.0 billable hours tracked",
    },
    {
      id: "agencies",
      label: "Agencies",
      title: "Protect client retainers with overtime warnings",
      bullets: [
        "Lock billing rates behind an optional access code.",
        "Flag scope creep the instant cards cross estimates.",
        "Review team-wide deadline achievement weekly.",
      ],
      metricLabel: "On-Time Delivery",
      metricVal: "94%",
      metricSub: "Up from 78% with live ETA alerts",
    },
    {
      id: "dev",
      label: "Product & Dev Teams",
      title: "Measure sprint velocity directly from tasks",
      bullets: [
        "Auto-calculate completion % from checked subtasks.",
        "Track debugging, QA, and deploy sessions per card.",
        "Compare weekly productive peaks across sprints.",
      ],
      metricLabel: "Most Productive Day",
      metricVal: "Saturday",
      metricSub: "28.4h focused engineering logged",
    },
    {
      id: "pm",
      label: "Project Managers",
      title: "See active, completed, and at-risk work at a glance",
      bullets: [
        "Estimate in Hours, Days, Weeks, or Months.",
        "Spot overtime cards before deadlines slip.",
        "Download weekly CSV reports for stakeholder decks.",
      ],
      metricLabel: "Overtime Caught Early",
      metricVal: "3 Cards",
      metricSub: "Flagged before sprint end",
    },
    {
      id: "consultants",
      label: "Consultants",
      title: "Keep client billing transparent and tamper-proof",
      bullets: [
        "Share board progress while keeping rates PIN-protected.",
        "Maintain timestamped session logs for every deliverable.",
        "Generate instant Total Payable summaries anytime.",
      ],
      metricLabel: "Audit Confidence",
      metricVal: "100%",
      metricSub: "Every hour tied to a Trello card",
    },
  ];

  const ucTabs = root.querySelector("#ucTabs");
  const ucPanel = root.querySelector("#ucPanel");
  let activeUc = "freelancers";

  function renderUseCases() {
    ucTabs.innerHTML = "";
    useCases.forEach((u) => {
      const btn = document.createElement("button");
      btn.type = "button";
      btn.className = "uc-tab" + (u.id === activeUc ? " active" : "");
      btn.textContent = u.label;
      btn.addEventListener("click", () => {
        activeUc = u.id;
        renderUseCases();
      });
      ucTabs.appendChild(btn);
    });
    const cur = useCases.find((u) => u.id === activeUc);
    ucPanel.innerHTML = `
          <div>
            <span class="pill-tag blue" style="margin-bottom:12px;">${cur.label}</span>
            <h3 style="font-size:1.35rem;font-weight:800;margin-bottom:12px;">${cur.title}</h3>
            <ul class="compare-list" style="margin-top:0;">
              ${cur.bullets.map((b) => `<li>✓ &nbsp;${b}</li>`).join("")}
            </ul>
          </div>
          <div style="padding:22px;border-radius:16px;background:#081416;border:1px solid rgba(52,211,153,0.3);">
            <div style="font-size:0.72rem;font-weight:700;text-transform:uppercase;letter-spacing:0.1em;color:#7b8b8a;">${cur.metricLabel}</div>
            <div class="mono" style="font-size:2.2rem;font-weight:800;color:#34d399;margin:6px 0;">${cur.metricVal}</div>
            <div style="font-size:0.84rem;color:#cbd5e1;">${cur.metricSub}</div>
          </div>
        `;
  }
  renderUseCases();

  /* ----------------------------------------------------------------------
         10. FAQ ACCORDION
         ---------------------------------------------------------------------- */
  root.querySelectorAll(".faq-q").forEach((btn) => {
    btn.addEventListener("click", () => {
      const item = btn.parentElement;
      const ans = item.querySelector(".faq-a");
      const isOpen = item.classList.toggle("open");
      btn.setAttribute("aria-expanded", String(isOpen));
      ans.style.maxHeight = isOpen ? ans.scrollHeight + "px" : "0px";
    });
  });

  return () => {
    document.removeEventListener("keydown", onKey);
    timers.forEach((id) => {
      window.clearTimeout(id);
      window.clearInterval(id);
    });
  };
}

const CSS = String.raw`.prg {
      --bg-obsidian: #040808;
      --bg-surface: rgba(9, 20, 20, 0.78);
      --bg-surface-solid: #071212;
      --bg-elevated: rgba(12, 26, 28, 0.9);
      --bg-input: #040b0c;
      --border-subtle: rgba(45, 212, 191, 0.14);
      --border-strong: rgba(52, 211, 153, 0.4);
      --accent-teal: #2dd4bf;
      --accent-cyan: #22d3ee;
      --accent-sky: #0ea5e9;
      --accent-blue: #3b82f6;
      --accent-emerald: #10b981;
      --accent-green: #34d399;
      --accent-amber: #f59e0b;
      --accent-red: #f87171;
      --text-white: #f8fafc;
      --text-light: #cbd5e1;
      --text-muted: #7b8b8a;
      --text-dim: #556666;
      --radius-sm: 8px;
      --radius-md: 12px;
      --radius-lg: 16px;
      --radius-xl: 22px;
      --radius-pill: 9999px;
      --font-sans: -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, Inter, sans-serif;
      --font-mono: ui-monospace, SFMono-Regular, Menlo, Monaco, Consolas, monospace;
      --transition: 0.22s cubic-bezier(0.22, 1, 0.36, 1);
    }
.prg *, .prg *::before, .prg *::after {
      box-sizing: border-box;
      margin: 0;
      padding: 0;
    }
.prg {
      scroll-behavior: smooth;
      background-color: var(--bg-obsidian);
      color: var(--text-white);
      font-family: var(--font-sans);
      -webkit-font-smoothing: antialiased;
      -moz-osx-font-smoothing: grayscale;
    }
.prg {
      background-color: var(--bg-obsidian);
      color: var(--text-white);
      line-height: 1.6;
      overflow-x: hidden;
      position: relative;
    }
.prg .bg-grid-layer {
      position: fixed;
      inset: 0;
      z-index: -2;
      background-image:
        linear-gradient(rgba(45, 212, 191, 0.045) 1px, transparent 1px),
        linear-gradient(90deg, rgba(45, 212, 191, 0.045) 1px, transparent 1px);
      background-size: 48px 48px;
      mask-image: radial-gradient(ellipse 90% 75% at 50% 15%, #000 35%, transparent 100%);
      -webkit-mask-image: radial-gradient(ellipse 90% 75% at 50% 15%, #000 35%, transparent 100%);
      pointer-events: none;
    }
.prg .bg-glow-top {
      position: fixed;
      top: -220px;
      left: 50%;
      transform: translateX(-50%);
      width: 1050px;
      max-width: 130vw;
      height: 560px;
      background:
        radial-gradient(ellipse at 35% 40%, rgba(14, 165, 233, 0.14) 0%, transparent 60%),
        radial-gradient(ellipse at 65% 45%, rgba(16, 185, 129, 0.15) 0%, rgba(20, 184, 166, 0.06) 45%, transparent 72%);
      z-index: -1;
      pointer-events: none;
    }
.prg a { color: inherit; text-decoration: none; }
.prg button, .prg input, .prg select { font-family: inherit; color: inherit; }
.prg button:focus-visible, .prg a:focus-visible, .prg input:focus-visible, .prg select:focus-visible {
      outline: 2px solid var(--accent-cyan);
      outline-offset: 2px;
    }
.prg .mono { font-family: var(--font-mono); }
.prg .container {
      width: 100%;
      max-width: 1200px;
      margin: 0 auto;
      padding: 0 20px;
    }
.prg section {
      padding: 88px 0;
      position: relative;
    }
.prg .btn {
      display: inline-flex;
      align-items: center;
      justify-content: center;
      gap: 8px;
      font-weight: 700;
      font-size: 0.94rem;
      border-radius: var(--radius-pill);
      padding: 12px 24px;
      border: 1px solid transparent;
      cursor: pointer;
      transition: transform var(--transition), box-shadow var(--transition), background var(--transition), border-color var(--transition), color var(--transition);
      white-space: nowrap;
    }
.prg .btn-primary {
      background: linear-gradient(135deg, #2dd4bf, #10b981);
      color: #031412;
      box-shadow: 0 0 26px rgba(16, 185, 129, 0.34), inset 0 1px 0 rgba(255, 255, 255, 0.45);
    }
.prg .btn-primary:hover {
      transform: translateY(-2px);
      box-shadow: 0 8px 34px rgba(16, 185, 129, 0.5), inset 0 1px 0 rgba(255, 255, 255, 0.55);
    }
.prg .btn-secondary {
      background: rgba(9, 20, 20, 0.85);
      color: var(--text-white);
      border-color: rgba(45, 212, 191, 0.28);
      backdrop-filter: blur(8px);
    }
.prg .btn-secondary:hover {
      background: rgba(45, 212, 191, 0.1);
      border-color: var(--accent-green);
      transform: translateY(-2px);
    }
.prg .btn-ghost {
      background: transparent;
      color: var(--text-light);
      padding: 10px 14px;
      font-weight: 600;
    }
.prg .btn-ghost:hover { color: var(--accent-cyan); }
.prg .btn-sm { padding: 8px 16px; font-size: 0.83rem; }
.prg .btn-xs { padding: 6px 12px; font-size: 0.78rem; border-radius: 8px; }
.prg .btn-blue {
      background: var(--accent-blue);
      color: #ffffff;
      border-radius: 9px;
      padding: 8px 16px;
      font-size: 0.83rem;
      font-weight: 700;
      border: 1px solid rgba(96, 165, 250, 0.4);
      cursor: pointer;
      transition: background 0.16s ease, transform 0.16s ease;
    }
.prg .btn-blue:hover { background: #2563eb; transform: translateY(-1px); }
.prg .card {
      background: var(--bg-surface);
      backdrop-filter: blur(12px);
      -webkit-backdrop-filter: blur(12px);
      border: 1px solid var(--border-subtle);
      border-radius: var(--radius-lg);
      transition: border-color var(--transition), transform var(--transition), box-shadow var(--transition);
    }
.prg .card:hover {
      border-color: var(--border-strong);
      transform: translateY(-2px);
      box-shadow: 0 18px 40px -18px rgba(0, 0, 0, 0.85), 0 0 28px -12px rgba(16, 185, 129, 0.22);
    }
.prg .eyebrow {
      display: inline-flex;
      align-items: center;
      gap: 10px;
      font-size: 0.76rem;
      font-weight: 700;
      letter-spacing: 0.14em;
      text-transform: uppercase;
      color: var(--accent-teal);
      margin-bottom: 14px;
    }
.prg .eyebrow::before {
      content: '';
      width: 22px;
      height: 1.5px;
      background: linear-gradient(90deg, var(--accent-sky), var(--accent-emerald));
    }
.prg .section-title {
      font-size: clamp(2rem, 4vw, 2.85rem);
      font-weight: 800;
      letter-spacing: -0.03em;
      line-height: 1.12;
      margin-bottom: 14px;
    }
.prg .section-title .muted { color: var(--text-muted); }
.prg .section-subtitle {
      color: var(--text-light);
      opacity: 0.82;
      font-size: 1.02rem;
      max-width: 680px;
    }
.prg .pill-tag {
      display: inline-flex;
      align-items: center;
      gap: 6px;
      padding: 4px 10px;
      border-radius: var(--radius-pill);
      font-size: 0.72rem;
      font-weight: 700;
      background: rgba(45, 212, 191, 0.1);
      border: 1px solid rgba(45, 212, 191, 0.24);
      color: #99f6e4;
    }
.prg .pill-tag.overtime {
      background: rgba(248, 113, 113, 0.15);
      border-color: rgba(248, 113, 113, 0.4);
      color: #fca5a5;
    }
.prg .pill-tag.amber {
      background: rgba(245, 158, 11, 0.15);
      border-color: rgba(245, 158, 11, 0.4);
      color: #fde68a;
    }
.prg .pill-tag.green {
      background: rgba(52, 211, 153, 0.14);
      border-color: rgba(52, 211, 153, 0.36);
      color: #6ee7b7;
    }
.prg .pill-tag.blue {
      background: rgba(59, 130, 246, 0.15);
      border-color: rgba(59, 130, 246, 0.38);
      color: #93c5fd;
    }
.prg .navbar {
      position: sticky;
      top: 0;
      z-index: 100;
      background: rgba(4, 8, 8, 0.84);
      backdrop-filter: blur(16px);
      -webkit-backdrop-filter: blur(16px);
      border-bottom: 1px solid rgba(45, 212, 191, 0.12);
    }
.prg .nav-inner {
      display: flex;
      align-items: center;
      justify-content: space-between;
      height: 70px;
      gap: 18px;
    }
.prg .brand-link {
      display: inline-flex;
      align-items: center;
      gap: 10px;
      font-weight: 700;
      font-size: 1.08rem;
      letter-spacing: -0.02em;
    }
.prg .brand-divider { color: rgba(255, 255, 255, 0.22); font-weight: 300; }
.prg .nav-product-badge {
      display: inline-flex;
      align-items: center;
      gap: 7px;
      padding: 4px 12px 4px 6px;
      border-radius: var(--radius-pill);
      background: rgba(14, 165, 233, 0.1);
      border: 1px solid rgba(34, 211, 238, 0.3);
      font-size: 0.86rem;
      font-weight: 600;
      color: #cffafe;
    }
.prg .nav-links {
      display: flex;
      align-items: center;
      gap: 26px;
      list-style: none;
    }
.prg .nav-links a {
      font-size: 0.9rem;
      font-weight: 500;
      color: var(--text-light);
      opacity: 0.82;
      transition: color var(--transition), opacity var(--transition);
    }
.prg .nav-links a:hover { color: var(--accent-teal); opacity: 1; }
.prg .nav-actions { display: flex; align-items: center; gap: 10px; }
.prg .hamburger {
      display: none;
      background: rgba(9, 20, 20, 0.9);
      border: 1px solid var(--border-subtle);
      border-radius: 10px;
      width: 42px;
      height: 42px;
      align-items: center;
      justify-content: center;
      cursor: pointer;
    }
.prg .mobile-menu {
      display: none;
      flex-direction: column;
      gap: 6px;
      padding: 12px 20px 18px;
      border-top: 1px solid var(--border-subtle);
      background: rgba(4, 8, 8, 0.98);
    }
.prg .mobile-menu.open { display: flex; }
.prg .mobile-menu a {
      padding: 10px 12px;
      border-radius: 10px;
      font-size: 0.95rem;
      color: var(--text-light);
    }
.prg .mobile-menu a:hover {
      background: rgba(45, 212, 191, 0.1);
      color: var(--accent-teal);
    }
.prg .hero {
      padding: 68px 0 56px;
      text-align: center;
      position: relative;
    }
.prg .hero-float-pill {
      position: absolute;
      padding: 6px 14px;
      border-radius: var(--radius-pill);
      background: rgba(9, 20, 20, 0.7);
      border: 1px solid rgba(45, 212, 191, 0.16);
      font-size: 0.73rem;
      font-weight: 600;
      color: var(--text-muted);
      backdrop-filter: blur(8px);
      pointer-events: none;
    }
.prg .hero-badge {
      display: inline-flex;
      align-items: center;
      gap: 10px;
      padding: 6px 16px 6px 8px;
      border-radius: var(--radius-pill);
      background: rgba(9, 20, 20, 0.9);
      border: 1px solid rgba(45, 212, 191, 0.3);
      font-size: 0.78rem;
      font-weight: 700;
      color: var(--text-light);
      margin-bottom: 26px;
      box-shadow: 0 0 24px rgba(14, 165, 233, 0.14);
    }
.prg .hero-title {
      font-size: clamp(2.45rem, 5.6vw, 4.3rem);
      font-weight: 800;
      line-height: 1.09;
      letter-spacing: -0.035em;
      max-width: 960px;
      margin: 0 auto 22px;
    }
.prg .hl-underline {
      color: var(--text-white);
      position: relative;
      display: inline-block;
    }
.prg .hl-underline::after {
      content: '';
      position: absolute;
      left: 0;
      right: 0;
      bottom: -4px;
      height: 4px;
      border-radius: 4px;
      background: linear-gradient(90deg, #22d3ee, #10b981);
      box-shadow: 0 0 18px rgba(34, 211, 238, 0.8);
    }
.prg .hero-title .muted {
      display: block;
      margin-top: 8px;
      color: var(--text-muted);
    }
.prg .hero-subtitle {
      font-size: clamp(1rem, 1.5vw, 1.14rem);
      color: var(--text-light);
      opacity: 0.82;
      max-width: 740px;
      margin: 0 auto 32px;
      line-height: 1.65;
    }
.prg .hero-ctas {
      display: flex;
      flex-wrap: wrap;
      align-items: center;
      justify-content: center;
      gap: 14px;
      margin-bottom: 50px;
    }
.prg .hero-showcase {
      max-width: 1080px;
      margin: 0 auto;
      border-radius: 22px;
      border: 1px solid rgba(45, 212, 191, 0.28);
      background:
        radial-gradient(ellipse 80% 60% at 20% 0%, rgba(14, 165, 233, 0.14), transparent 60%),
        linear-gradient(145deg, #0b1622 0%, #091418 55%, #071312 100%);
      box-shadow: 0 34px 90px -22px rgba(0, 0, 0, 0.92), 0 0 60px -18px rgba(16, 185, 129, 0.2);
      overflow: hidden;
      text-align: left;
    }
.prg .mock-topbar {
      display: flex;
      align-items: center;
      justify-content: space-between;
      padding: 12px 20px;
      background: rgba(4, 10, 14, 0.85);
      border-bottom: 1px solid rgba(255, 255, 255, 0.08);
      gap: 12px;
      flex-wrap: wrap;
    }
.prg .win-dots { display: flex; gap: 6px; }
.prg .win-dots span { width: 10px; height: 10px; border-radius: 50%; }
.prg .win-dots span:nth-child(1) { background: #ef4444; }
.prg .win-dots span:nth-child(2) { background: #f59e0b; }
.prg .win-dots span:nth-child(3) { background: #10b981; }
.prg .mock-body {
      padding: 20px;
      display: grid;
      grid-template-columns: 1fr 1fr 1fr 235px;
      gap: 14px;
      align-items: start;
    }
.prg .mock-col {
      background: rgba(10, 18, 22, 0.92);
      border: 1px solid rgba(255, 255, 255, 0.07);
      border-radius: 12px;
      padding: 12px;
      display: flex;
      flex-direction: column;
      gap: 10px;
    }
.prg .mock-col-head {
      display: flex;
      justify-content: space-between;
      font-size: 0.82rem;
      font-weight: 700;
      color: #e2e8f0;
      padding: 0 2px;
    }
.prg .mock-card {
      background: #132028;
      border: 1px solid rgba(255, 255, 255, 0.08);
      border-radius: 10px;
      padding: 11px 12px;
      display: flex;
      flex-direction: column;
      gap: 8px;
    }
.prg .mock-card-title { font-size: 0.85rem; font-weight: 600; color: #f1f5f9; }
.prg .mini-bar-track {
      width: 100%;
      height: 6px;
      border-radius: 99px;
      background: rgba(255, 255, 255, 0.08);
      overflow: hidden;
    }
.prg .mini-bar-fill {
      height: 100%;
      border-radius: 99px;
    }
.prg .mock-card-badges {
      display: flex;
      flex-wrap: wrap;
      gap: 5px;
      font-size: 0.69rem;
      font-weight: 600;
    }
.prg .live-dot {
      display: inline-block;
      width: 7px;
      height: 7px;
      border-radius: 50%;
      background: var(--accent-green);
      box-shadow: 0 0 8px var(--accent-green);
      animation: prg-pulseDot 1.6s ease-in-out infinite;
    }
@keyframes prg-pulseDot {
      0%, 100% { opacity: 1; transform: scale(1); }
      50% { opacity: 0.45; transform: scale(0.85); }
    }
.prg .mock-side-summary {
      background: rgba(6, 17, 20, 0.96);
      border: 1px solid rgba(52, 211, 153, 0.35);
      border-radius: 14px;
      padding: 14px;
      display: flex;
      flex-direction: column;
      gap: 10px;
      box-shadow: 0 18px 40px rgba(0, 0, 0, 0.55), 0 0 24px rgba(16, 185, 129, 0.14);
    }
.prg .mock-sum-row {
      display: flex;
      align-items: center;
      justify-content: space-between;
      font-size: 0.78rem;
      padding: 7px 9px;
      border-radius: 8px;
      background: rgba(255, 255, 255, 0.03);
      border: 1px solid rgba(255, 255, 255, 0.06);
    }
.prg .trust-strip {
      margin-top: 26px;
      font-size: 0.74rem;
      font-weight: 700;
      letter-spacing: 0.14em;
      text-transform: uppercase;
      color: var(--text-muted);
    }
.prg .workbench-shell {
      margin-top: 32px;
      border-radius: 20px;
      border: 1px solid rgba(45, 212, 191, 0.28);
      background: rgba(7, 16, 18, 0.94);
      backdrop-filter: blur(14px);
      box-shadow: 0 32px 84px -20px rgba(0, 0, 0, 0.9), 0 0 60px -18px rgba(14, 165, 233, 0.2);
      overflow: hidden;
    }
.prg .wb-topbar {
      display: flex;
      align-items: center;
      justify-content: space-between;
      padding: 14px 20px;
      background: rgba(4, 10, 12, 0.92);
      border-bottom: 1px solid rgba(45, 212, 191, 0.14);
      gap: 14px;
      flex-wrap: wrap;
    }
.prg .wb-tabs {
      display: inline-flex;
      flex-wrap: wrap;
      gap: 6px;
      background: rgba(9, 20, 20, 0.9);
      border: 1px solid rgba(255, 255, 255, 0.08);
      border-radius: var(--radius-pill);
      padding: 4px;
    }
.prg .wb-tab {
      border: none;
      background: transparent;
      color: var(--text-muted);
      font-size: 0.84rem;
      font-weight: 700;
      padding: 8px 16px;
      border-radius: var(--radius-pill);
      cursor: pointer;
      transition: all var(--transition);
    }
.prg .wb-tab:hover { color: var(--text-white); }
.prg .wb-tab.active {
      background: linear-gradient(135deg, #0ea5e9, #10b981);
      color: #031412;
      box-shadow: 0 0 18px rgba(16, 185, 129, 0.32);
    }
.prg .wb-status-group {
      display: flex;
      align-items: center;
      gap: 10px;
      flex-wrap: wrap;
    }
.prg .wb-live-pill {
      display: inline-flex;
      align-items: center;
      gap: 7px;
      padding: 6px 12px;
      border-radius: var(--radius-pill);
      font-size: 0.78rem;
      font-weight: 700;
      background: rgba(255, 255, 255, 0.05);
      border: 1px solid rgba(255, 255, 255, 0.1);
      color: var(--text-light);
    }
.prg .wb-live-pill.running {
      background: rgba(16, 185, 129, 0.16);
      border-color: rgba(52, 211, 153, 0.45);
      color: #6ee7b7;
    }
.prg .wb-body { padding: 24px; }
.prg .card-selector {
      display: flex;
      flex-wrap: wrap;
      gap: 8px;
      margin-bottom: 20px;
    }
.prg .cs-pill {
      display: inline-flex;
      align-items: center;
      gap: 8px;
      padding: 9px 15px;
      border-radius: 10px;
      background: rgba(255, 255, 255, 0.03);
      border: 1px solid rgba(255, 255, 255, 0.09);
      color: var(--text-light);
      font-size: 0.84rem;
      font-weight: 600;
      cursor: pointer;
      transition: all 0.18s ease;
    }
.prg .cs-pill:hover { border-color: rgba(45, 212, 191, 0.38); }
.prg .cs-pill.active {
      background: rgba(14, 165, 233, 0.14);
      border-color: var(--accent-cyan);
      color: #ffffff;
      box-shadow: 0 0 18px rgba(14, 165, 233, 0.18);
    }
.prg .tracker-box {
      background: #0b151a;
      border: 1px solid rgba(45, 212, 191, 0.18);
      border-radius: 16px;
      padding: 22px;
    }
.prg .tracker-head {
      display: flex;
      align-items: center;
      justify-content: space-between;
      flex-wrap: wrap;
      gap: 12px;
      margin-bottom: 18px;
    }
.prg .tracker-title { font-size: 1.25rem; font-weight: 800; }
.prg .overtime-banner {
      display: flex;
      align-items: center;
      gap: 8px;
      padding: 10px 14px;
      border-radius: 10px;
      background: rgba(248, 113, 113, 0.12);
      border: 1px solid rgba(248, 113, 113, 0.38);
      color: #fca5a5;
      font-size: 0.84rem;
      font-weight: 600;
      margin-bottom: 16px;
    }
.prg .completion-block {
      margin-bottom: 18px;
      padding-bottom: 18px;
      border-bottom: 1px solid rgba(255, 255, 255, 0.07);
    }
.prg .completion-head {
      display: flex;
      justify-content: space-between;
      align-items: baseline;
      margin-bottom: 10px;
    }
.prg .completion-label {
      font-size: 0.74rem;
      font-weight: 700;
      letter-spacing: 0.1em;
      text-transform: uppercase;
      color: var(--text-muted);
    }
.prg .completion-pct {
      font-size: 1.55rem;
      font-weight: 800;
      color: var(--accent-cyan);
    }
.prg .completion-pct.overtime { color: var(--accent-red); }
.prg .completion-pct.done { color: var(--accent-green); }
.prg .prog-track {
      width: 100%;
      height: 10px;
      border-radius: 99px;
      background: rgba(255, 255, 255, 0.08);
      overflow: hidden;
      margin-bottom: 12px;
    }
.prg .prog-fill {
      height: 100%;
      border-radius: 99px;
      background: linear-gradient(90deg, #3b82f6, #22d3ee, #10b981);
      transition: width 0.28s ease;
    }
.prg .prog-fill.overtime {
      background: linear-gradient(90deg, #f59e0b, #f87171);
    }
.prg .prog-slider {
      width: 100%;
      accent-color: var(--accent-cyan);
      margin-bottom: 12px;
      cursor: pointer;
    }
.prg .prog-slider:disabled { opacity: 0.45; cursor: not-allowed; }
.prg .mode-seg {
      display: grid;
      grid-template-columns: repeat(3, 1fr);
      gap: 8px;
    }
.prg .mode-btn {
      padding: 8px 10px;
      border-radius: 9px;
      border: 1px solid rgba(255, 255, 255, 0.1);
      background: rgba(255, 255, 255, 0.03);
      color: var(--text-light);
      font-size: 0.82rem;
      font-weight: 600;
      cursor: pointer;
      transition: all 0.16s ease;
    }
.prg .mode-btn.active {
      background: rgba(59, 130, 246, 0.2);
      border-color: var(--accent-blue);
      color: #ffffff;
    }
.prg .acc-list {
      display: flex;
      flex-direction: column;
      gap: 10px;
    }
.prg .acc-item {
      border-radius: 12px;
      background: rgba(4, 11, 13, 0.72);
      border: 1px solid rgba(255, 255, 255, 0.08);
      overflow: hidden;
    }
.prg .acc-trigger {
      width: 100%;
      padding: 13px 16px;
      background: transparent;
      border: none;
      display: flex;
      align-items: center;
      justify-content: space-between;
      cursor: pointer;
      text-align: left;
      font-size: 0.8rem;
      font-weight: 700;
      letter-spacing: 0.09em;
      text-transform: uppercase;
      color: var(--text-light);
    }
.prg .acc-trigger:hover { background: rgba(255, 255, 255, 0.02); }
.prg .acc-right {
      display: inline-flex;
      align-items: center;
      gap: 8px;
      text-transform: none;
      letter-spacing: 0;
      font-size: 0.82rem;
      font-weight: 600;
    }
.prg .acc-body {
      display: none;
      padding: 0 16px 16px;
      border-top: 1px solid rgba(255, 255, 255, 0.06);
      padding-top: 14px;
    }
.prg .acc-item.open .acc-body { display: block; }
.prg .field-input, .prg .field-select {
      background: var(--bg-input);
      border: 1px solid rgba(45, 212, 191, 0.22);
      border-radius: 9px;
      padding: 8px 12px;
      font-size: 0.88rem;
      color: #f8fafc;
      outline: none;
    }
.prg .field-input:focus, .prg .field-select:focus {
      border-color: var(--accent-cyan);
      box-shadow: 0 0 0 3px rgba(34, 211, 238, 0.14);
    }
.prg .task-row {
      display: flex;
      align-items: center;
      gap: 10px;
      padding: 8px 10px;
      border-radius: 8px;
      background: rgba(255, 255, 255, 0.025);
      margin-bottom: 6px;
      font-size: 0.86rem;
    }
.prg .task-row input[type="checkbox"] {
      width: 16px;
      height: 16px;
      accent-color: var(--accent-emerald);
      cursor: pointer;
    }
.prg .task-row.done span {
      text-decoration: line-through;
      color: var(--text-muted);
    }
.prg .timer-display-bar {
      display: flex;
      align-items: center;
      justify-content: space-between;
      flex-wrap: wrap;
      gap: 12px;
      padding: 12px 14px;
      border-radius: 10px;
      background: rgba(14, 165, 233, 0.07);
      border: 1px solid rgba(34, 211, 238, 0.2);
      margin-bottom: 12px;
    }
.prg .timer-clock {
      font-size: 1.45rem;
      font-weight: 800;
      color: #f8fafc;
    }
.prg .session-list {
      display: flex;
      flex-direction: column;
      gap: 6px;
      margin-top: 10px;
      max-height: 160px;
      overflow-y: auto;
    }
.prg .session-item {
      display: flex;
      justify-content: space-between;
      font-size: 0.8rem;
      padding: 7px 10px;
      border-radius: 7px;
      background: rgba(255, 255, 255, 0.03);
      color: var(--text-light);
    }
@keyframes prg-shakeX {
      0%, 100% { transform: translateX(0); }
      20%, 60% { transform: translateX(-6px); }
      40%, 80% { transform: translateX(6px); }
    }
.prg .shake { animation: prg-shakeX 0.35s ease; }
.prg .kpi-grid-4 {
      display: grid;
      grid-template-columns: repeat(4, 1fr);
      gap: 14px;
      margin-bottom: 20px;
    }
.prg .kpi-card {
      padding: 16px;
      border-radius: 14px;
      background: #0b151a;
      border: 1px solid rgba(45, 212, 191, 0.16);
    }
.prg .kpi-label {
      font-size: 0.72rem;
      font-weight: 700;
      letter-spacing: 0.08em;
      text-transform: uppercase;
      color: var(--text-muted);
      margin-bottom: 6px;
    }
.prg .kpi-value {
      font-size: 1.65rem;
      font-weight: 800;
      color: #f8fafc;
      line-height: 1.1;
    }
.prg .charts-grid-2 {
      display: grid;
      grid-template-columns: 1fr 1fr;
      gap: 16px;
      margin-bottom: 18px;
    }
.prg .chart-box {
      padding: 18px;
      border-radius: 14px;
      background: #0b151a;
      border: 1px solid rgba(45, 212, 191, 0.16);
    }
.prg .chart-title {
      font-size: 0.88rem;
      font-weight: 700;
      color: #f8fafc;
      margin-bottom: 12px;
    }
.prg .productive-callout {
      padding: 13px 16px;
      border-radius: 12px;
      background: linear-gradient(90deg, rgba(16, 185, 129, 0.14), rgba(14, 165, 233, 0.08));
      border: 1px solid rgba(52, 211, 153, 0.35);
      color: #a7f3d0;
      font-size: 0.88rem;
      font-weight: 700;
      margin-bottom: 18px;
      display: flex;
      align-items: center;
      justify-content: space-between;
      flex-wrap: wrap;
      gap: 10px;
    }
.prg .table-wrap {
      border: 1px solid rgba(255, 255, 255, 0.08);
      border-radius: 12px;
      overflow-x: auto;
      background: #0b151a;
    }
.prg .data-table {
      width: 100%;
      border-collapse: collapse;
      font-size: 0.84rem;
      min-width: 600px;
    }
.prg .data-table th, .prg .data-table td {
      padding: 11px 14px;
      text-align: left;
      border-bottom: 1px solid rgba(255, 255, 255, 0.06);
    }
.prg .data-table th {
      font-size: 0.72rem;
      font-weight: 700;
      text-transform: uppercase;
      letter-spacing: 0.07em;
      color: var(--text-muted);
      background: rgba(255, 255, 255, 0.025);
    }
.prg .data-table tr:last-child td { border-bottom: none; }
.prg .total-row td {
      background: rgba(16, 185, 129, 0.1);
      font-weight: 800;
      color: var(--accent-green);
      font-size: 0.94rem;
      border-top: 1px solid rgba(52, 211, 153, 0.35);
    }
.prg .wb-footer-bar {
      display: flex;
      align-items: center;
      justify-content: space-between;
      flex-wrap: wrap;
      gap: 12px;
      margin-top: 18px;
      padding-top: 16px;
      border-top: 1px solid rgba(255, 255, 255, 0.07);
    }
.prg .compare-grid {
      display: grid;
      grid-template-columns: 1fr 1fr;
      gap: 20px;
      margin-top: 32px;
    }
.prg .compare-card {
      padding: 28px;
    }
.prg .compare-card.positive {
      border-color: rgba(52, 211, 153, 0.38);
      box-shadow: 0 20px 50px -22px rgba(16, 185, 129, 0.25);
    }
.prg .compare-list {
      list-style: none;
      display: flex;
      flex-direction: column;
      gap: 10px;
      margin-top: 14px;
      font-size: 0.92rem;
      color: var(--text-light);
    }
.prg .bento-grid {
      display: grid;
      grid-template-columns: repeat(12, 1fr);
      gap: 18px;
      margin-top: 38px;
    }
.prg .bento-card {
      padding: 26px;
      display: flex;
      flex-direction: column;
      justify-content: space-between;
      gap: 14px;
    }
.prg .span-7 { grid-column: span 7; }
.prg .span-5 { grid-column: span 5; }
.prg .span-4 { grid-column: span 4; }
.prg .span-8 { grid-column: span 8; }
.prg .span-6 { grid-column: span 6; }
.prg .feat-icon {
      width: 44px;
      height: 44px;
      border-radius: 12px;
      background: rgba(14, 165, 233, 0.12);
      border: 1px solid rgba(34, 211, 238, 0.28);
      display: inline-flex;
      align-items: center;
      justify-content: center;
      color: var(--accent-cyan);
      margin-bottom: 10px;
    }
.prg .feat-icon.emerald {
      background: rgba(16, 185, 129, 0.12);
      border-color: rgba(52, 211, 153, 0.3);
      color: var(--accent-green);
    }
.prg .bento-card h3 { font-size: 1.18rem; font-weight: 700; margin-bottom: 6px; }
.prg .bento-card p { font-size: 0.92rem; color: var(--text-light); opacity: 0.82; }
.prg .steps-grid {
      display: grid;
      grid-template-columns: repeat(3, 1fr);
      gap: 18px;
      margin-top: 36px;
    }
.prg .step-card { padding: 24px; }
.prg .step-num {
      font-size: 1.85rem;
      font-weight: 800;
      color: rgba(34, 211, 238, 0.36);
      line-height: 1;
      margin-bottom: 12px;
    }
.prg .step-card h3 { font-size: 1.02rem; font-weight: 700; margin-bottom: 6px; }
.prg .step-card p { font-size: 0.88rem; color: var(--text-light); opacity: 0.8; }
.prg .uc-tabs {
      display: flex;
      flex-wrap: wrap;
      gap: 8px;
      margin: 28px 0 22px;
    }
.prg .uc-tab {
      padding: 9px 18px;
      border-radius: var(--radius-pill);
      border: 1px solid var(--border-subtle);
      background: rgba(9, 20, 20, 0.85);
      color: var(--text-light);
      font-size: 0.86rem;
      font-weight: 600;
      cursor: pointer;
      transition: all var(--transition);
    }
.prg .uc-tab.active {
      background: linear-gradient(135deg, #2dd4bf, #10b981);
      color: #031412;
      border-color: transparent;
      box-shadow: 0 0 18px rgba(16, 185, 129, 0.35);
    }
.prg .uc-panel {
      padding: 28px;
      display: grid;
      grid-template-columns: 1.15fr 0.85fr;
      gap: 24px;
      align-items: center;
    }
.prg .faq-list {
      max-width: 820px;
      margin: 34px auto 0;
      display: flex;
      flex-direction: column;
      gap: 12px;
    }
.prg .faq-item {
      border-radius: var(--radius-md);
      background: var(--bg-surface-solid);
      border: 1px solid var(--border-subtle);
      overflow: hidden;
      transition: border-color var(--transition);
    }
.prg .faq-item.open { border-color: var(--border-strong); }
.prg .faq-q {
      width: 100%;
      background: transparent;
      border: none;
      padding: 19px 22px;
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
.prg .faq-chev {
      width: 24px;
      height: 24px;
      border-radius: 50%;
      background: rgba(45, 212, 191, 0.12);
      color: var(--accent-teal);
      display: inline-flex;
      align-items: center;
      justify-content: center;
      flex-shrink: 0;
      transition: transform var(--transition);
    }
.prg .faq-item.open .faq-chev { transform: rotate(180deg); }
.prg .faq-a {
      max-height: 0;
      overflow: hidden;
      transition: max-height 0.28s ease;
    }
.prg .faq-a-inner {
      padding: 0 22px 20px;
      font-size: 0.92rem;
      color: var(--text-light);
      opacity: 0.85;
      line-height: 1.65;
    }
.prg .cta-banner {
      padding: 58px 32px;
      text-align: center;
      border-radius: 24px;
      background:
        radial-gradient(ellipse 75% 85% at 50% 0%, rgba(16, 185, 129, 0.2), transparent 70%),
        linear-gradient(180deg, rgba(8, 22, 24, 0.95) 0%, rgba(4, 10, 10, 0.98) 100%);
      border: 1px solid rgba(52, 211, 153, 0.34);
      box-shadow: 0 24px 70px -20px rgba(0, 0, 0, 0.85), 0 0 50px -15px rgba(16, 185, 129, 0.2);
    }
.prg .cta-banner h2 {
      font-size: clamp(1.9rem, 4vw, 2.85rem);
      font-weight: 800;
      letter-spacing: -0.03em;
      margin-bottom: 12px;
    }
.prg .cta-banner p {
      color: var(--text-light);
      opacity: 0.82;
      max-width: 560px;
      margin: 0 auto 28px;
      font-size: 1.02rem;
    }
.prg .footer {
      border-top: 1px solid rgba(45, 212, 191, 0.14);
      padding: 46px 0 38px;
      background: rgba(3, 6, 6, 0.96);
    }
.prg .footer-grid {
      display: grid;
      grid-template-columns: 1.2fr 1.5fr 0.8fr;
      gap: 32px;
      padding-bottom: 28px;
      border-bottom: 1px solid rgba(255, 255, 255, 0.06);
      margin-bottom: 22px;
    }
.prg .footer-col-title {
      font-size: 0.74rem;
      font-weight: 700;
      letter-spacing: 0.12em;
      text-transform: uppercase;
      color: var(--text-muted);
      margin-bottom: 12px;
    }
.prg .suite-links {
      display: flex;
      flex-wrap: wrap;
      gap: 8px;
    }
.prg .suite-link {
      padding: 6px 12px;
      border-radius: var(--radius-pill);
      background: rgba(9, 20, 20, 0.82);
      border: 1px solid rgba(45, 212, 191, 0.15);
      font-size: 0.8rem;
      font-weight: 600;
      color: var(--text-light);
      transition: all 0.16s ease;
    }
.prg .suite-link:hover { border-color: var(--accent-green); color: var(--accent-green); }
.prg .suite-link.current {
      background: rgba(16, 185, 129, 0.18);
      border-color: var(--accent-green);
      color: #6ee7b7;
    }
.prg .footer-nav {
      list-style: none;
      display: flex;
      flex-direction: column;
      gap: 8px;
      font-size: 0.86rem;
      color: var(--text-light);
      opacity: 0.82;
    }
.prg .footer-nav a:hover { color: var(--accent-teal); opacity: 1; }
.prg .modal-backdrop {
      position: fixed;
      inset: 0;
      z-index: 250;
      background: rgba(2, 6, 6, 0.82);
      backdrop-filter: blur(8px);
      display: none;
      align-items: center;
      justify-content: center;
      padding: 20px;
    }
.prg .modal-backdrop.open { display: flex; }
.prg .modal-box {
      width: 100%;
      max-width: 470px;
      padding: 28px;
      position: relative;
      box-shadow: 0 30px 80px rgba(0, 0, 0, 0.85), 0 0 40px rgba(16, 185, 129, 0.18);
    }
.prg .modal-close {
      position: absolute;
      top: 16px;
      right: 16px;
      width: 34px;
      height: 34px;
      border-radius: 50%;
      border: 1px solid var(--border-subtle);
      background: rgba(255, 255, 255, 0.04);
      color: var(--text-light);
      cursor: pointer;
    }
.prg .modal-close:hover { border-color: var(--accent-cyan); color: #ffffff; }
.prg .modal-steps {
      list-style: none;
      display: flex;
      flex-direction: column;
      gap: 14px;
      margin: 22px 0 24px;
    }
.prg .modal-steps li {
      display: flex;
      align-items: flex-start;
      gap: 12px;
      font-size: 0.92rem;
      color: var(--text-light);
    }
.prg .step-badge {
      width: 24px;
      height: 24px;
      border-radius: 50%;
      background: rgba(14, 165, 233, 0.2);
      color: var(--accent-cyan);
      font-size: 0.76rem;
      font-weight: 800;
      display: inline-flex;
      align-items: center;
      justify-content: center;
      flex-shrink: 0;
    }
.prg .toast {
      position: fixed;
      bottom: 24px;
      right: 24px;
      z-index: 320;
      background: #091d1a;
      border: 1px solid var(--accent-green);
      color: #f8fafc;
      padding: 12px 18px;
      border-radius: 12px;
      font-size: 0.88rem;
      font-weight: 600;
      box-shadow: 0 12px 32px rgba(0, 0, 0, 0.7);
      opacity: 0;
      transform: translateY(12px);
      pointer-events: none;
      transition: opacity 0.22s ease, transform 0.22s ease;
    }
.prg .toast.show { opacity: 1; transform: translateY(0); }
@media (max-width: 1024px) {
.prg .hero-float-pill { display: none; }
.prg .mock-body { grid-template-columns: 1fr 1fr; }
.prg .kpi-grid-4 { grid-template-columns: repeat(2, 1fr); }
.prg .footer-grid { grid-template-columns: 1fr 1fr; }
}
@media (max-width: 768px) {
.prg .nav-links, .prg .nav-actions { display: none; }
.prg .hamburger { display: inline-flex; }
.prg section { padding: 68px 0; }
.prg .mock-body, .prg .charts-grid-2, .prg .compare-grid, .prg .uc-panel, .prg .footer-grid { grid-template-columns: 1fr; }
.prg .span-7, .prg .span-5, .prg .span-4, .prg .span-8, .prg .span-6 { grid-column: span 12; }
.prg .steps-grid { grid-template-columns: 1fr; }
}
@media (max-width: 480px) {
.prg .kpi-grid-4, .prg .mode-seg { grid-template-columns: 1fr; }
.prg .hero-ctas .btn { width: 100%; }
.prg .wb-body { padding: 14px; }
.prg .tracker-box { padding: 16px; }
}
/* keep the background layers visible inside LandingLayout */
.prg .bg-grid-layer, .prg .bg-glow-top { z-index: 0; }
.prg main { position: relative; z-index: 1; }
`;
