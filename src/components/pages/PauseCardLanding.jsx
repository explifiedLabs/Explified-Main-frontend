import React, { useEffect, useRef } from "react";

/* Ported from pause_card_by_explified_trello_power_up_landing_page.html. The markup and script are the original ones;
   all CSS is scoped under .pc. Navbar and Footer come from LandingLayout. */
export default function PauseCardLanding() {
  const host = useRef(null);

  useEffect(() => {
    document.title = 'Pause Card by Explified — Pause Trello Cards & Bring Them Back Automatically';
    let meta = document.querySelector('meta[name="description"]');
    if (!meta) {
      meta = document.createElement("meta");
      meta.name = "description";
      document.head.appendChild(meta);
    }
    meta.content = 'Pause Card by Explified — Pause Trello Cards & Bring Them Back Automatically';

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
    <div className="pc">
      <style>{CSS}</style>
      <div ref={host} />
    </div>
  );
}

const MARKUP = String.raw`<div class="bg-grid" aria-hidden="true"></div>
  <div class="bg-glow" aria-hidden="true"></div>

  <!-- Reusable SVG Definitions -->
  <svg width="0" height="0" style="position:absolute;" aria-hidden="true">
    <defs>
      <linearGradient id="expTriGrad" x1="0" y1="0" x2="1" y2="1">
        <stop offset="0%" stop-color="#2dd4bf" />
        <stop offset="100%" stop-color="#0f766e" />
      </linearGradient>
      <linearGradient id="pauseBarGrad" x1="0" y1="0" x2="0" y2="1">
        <stop offset="0%" stop-color="#fcd34d" />
        <stop offset="100%" stop-color="#f59e0b" />
      </linearGradient>
    </defs>
  </svg>

  <!-- ========================================================================
       1. STICKY NAVBAR
       ======================================================================== -->
  

  <main>
    <!-- ======================================================================
         2. HERO SECTION
         ====================================================================== -->
    <section class="hero">
      <div class="container">
        <div class="hero-eyebrow">
          <span class="dot"></span>
          <span>Made by Explified · Automation · IT &amp; Project Management</span>
        </div>

        <h1 class="hero-title">
          Pause clutter.<br />
          Focus on <span class="underline-teal">what matters now.</span>
        </h1>

        <p class="hero-sub">
          Pause Card lets you temporarily hide Trello cards from your board and bring them back automatically at the exact right time. Keep your lists clean without losing track of future work.
        </p>

        <div class="hero-actions">
          <a
            href="https://trello.com/power-ups/69c1423a0b9e10a38bb0d6dd"
            target="_blank"
            rel="noopener noreferrer"
            class="btn btn-primary"
          >
            Add Power-Up to Trello <span aria-hidden="true">→</span>
          </a>
          <a href="#demo" class="btn btn-secondary">Try Interactive Demo</a>
          <button type="button" class="btn-link" id="openInstallHero">Quick Install Guide</button>
        </div>

        <!-- Hero Visual Showcase -->
        <div class="hero-showcase" aria-label="Trello Board Preview with Pause Card">
          <div class="hs-bar">
            <div style="display:flex;align-items:center;gap:10px;">
              <strong style="font-size:0.94rem;">test</strong>
              <span class="board-counter-pill">1 active · 1 paused</span>
            </div>
            <span class="archived-chip">
              <span>Archived items</span>
              <span class="mono">1 paused</span>
            </span>
          </div>

          <div class="hs-grid">
            <div class="hs-list">
              <div class="hs-list-title"><span>To Do</span><span style="color:#64748b;">1</span></div>
              <div class="hs-card">
                <div style="font-size:0.88rem;font-weight:600;">deploy on Vercel</div>
                <div style="font-size:0.72rem;color:#94a3b8;">Active card · Ready for review</div>
              </div>
            </div>

            <div class="hs-list">
              <div class="hs-list-title"><span>Paused Preview</span><span style="color:#60a5fa;">Auto-archived</span></div>
              <div class="hs-card paused-preview">
                <div style="display:flex;justify-content:space-between;align-items:center;gap:8px;flex-wrap:wrap;">
                  <strong style="font-size:0.88rem;">design wireframe</strong>
                  <span style="font-size:0.68rem;color:#fbbf24;font-weight:700;">In Archived Items</span>
                </div>
                <div>
                  <span class="pause-badge">|| Paused Until: April 15, 2026 at 8:30 AM</span>
                </div>
                <div style="font-size:0.72rem;color:#94a3b8;">Reappears automatically in <strong>To Do</strong> when due.</div>
              </div>
            </div>
          </div>
        </div>

        <div class="trust-strip">
          Made by Explified · Automation · 11 Quick Presets · Custom Calendar Picker · Auto-Archive &amp; Resume
        </div>
      </div>
    </section>

    <!-- ======================================================================
         3. INTERACTIVE PAUSE CARD LIVE DEMO (#demo)
         ====================================================================== -->
    <section class="section" id="demo">
      <div class="container">
        <div class="eyebrow">Interactive Simulator</div>
        <h2 class="section-title">Pause, time-travel, <span class="muted">&amp; watch cards resume automatically.</span></h2>
        <p class="section-sub">
          Click any card on the <strong>test</strong> board below to open its Card Back modal, pause it with any of the 11 quick presets or the custom calendar picker, inspect <strong>Archived items</strong>, or fast-forward the simulated clock to trigger auto-resume.
        </p>

        <!-- Simulated Clock & Time-Travel Bar -->
        <div class="clock-bar">
          <div class="clock-readout mono">
            <span>🕒</span>
            <span id="simClockDisplay">Dec 30, 2026 · 6:30 PM</span>
          </div>
          <div class="clock-btns">
            <button type="button" class="clock-btn" data-advance="hours:2">+2 Hours</button>
            <button type="button" class="clock-btn" data-advance="days:1">+1 Day</button>
            <button type="button" class="clock-btn" data-advance="days:7">+1 Week</button>
            <button type="button" class="clock-btn" data-advance="months:1">+1 Month</button>
            <button type="button" class="clock-btn reset" id="resetDemoBtn">Reset Demo</button>
          </div>
        </div>

        <!-- Trello Board Frame -->
        <div class="demo-frame">
          <div class="demo-board-header">
            <div class="demo-board-title">
              <span>test</span>
              <span class="board-counter-pill" id="boardCounterPill">5 active · 1 paused</span>
            </div>
            <button type="button" class="btn btn-secondary btn-sm" id="toggleArchiveBtn" style="padding:6px 14px;font-size:0.8rem;">
              Archived items (<span id="archivedCountNum">1</span>)
            </button>
          </div>

          <div class="demo-lists-wrap" id="demoListsWrap"></div>

          <!-- Slide-Over Archived Items Drawer -->
          <aside class="archive-drawer" id="archiveDrawer" aria-label="Archived Items Drawer">
            <div class="ad-head">
              <span>Archived items</span>
              <button type="button" id="closeArchiveBtn" style="background:none;border:none;color:#94a3b8;font-size:1.1rem;cursor:pointer;" aria-label="Close Archived Items">×</button>
            </div>
            <input type="text" class="ad-search" id="archiveSearchInput" placeholder="Search paused cards..." aria-label="Search paused cards" />
            <div class="ad-list" id="archiveListEl"></div>
          </aside>
        </div>

        <div class="demo-footer-strip">
          <span>Want automatic card pausing and resumption on your real Trello board?</span>
          <a href="https://trello.com/power-ups/69c1423a0b9e10a38bb0d6dd" target="_blank" rel="noopener noreferrer" style="color:var(--teal);font-weight:700;">
            Install Pause Card on Your Board →
          </a>
        </div>
      </div>
    </section>

    <!-- ======================================================================
         4. BEFORE VS. AFTER COMPARISON STRIP
         ====================================================================== -->
    <section class="section">
      <div class="container">
        <div class="eyebrow">Before vs. After</div>
        <h2 class="section-title">Clear the noise <span class="muted">without deleting a thing.</span></h2>

        <div class="ba-grid">
          <div class="ba-card before">
            <span style="font-size:0.72rem;font-weight:700;letter-spacing:0.1em;text-transform:uppercase;color:#fca5a5;">Without Pause Card</span>
            <ul class="ba-list">
              <li>✕ Active lists crowded with blocked or future tasks you can't act on yet.</li>
              <li>✕ Constant mental fatigue scanning past irrelevant cards every morning.</li>
              <li>✕ Hesitating to archive cards out of fear you'll forget about them forever.</li>
            </ul>
          </div>
          <div class="ba-card after">
            <span style="font-size:0.72rem;font-weight:700;letter-spacing:0.1em;text-transform:uppercase;color:var(--teal);">With Pause Card</span>
            <ul class="ba-list">
              <li>✓ Clean, focused lists showing only work you can act on right now.</li>
              <li>✓ Instant auto-archiving with a visible blue <strong>Paused Until</strong> badge.</li>
              <li>✓ Automatic reappearance at the right time — plus one-click manual resume.</li>
            </ul>
          </div>
        </div>
      </div>
    </section>

    <!-- ======================================================================
         5. BENTO FEATURE GRID (#features)
         ====================================================================== -->
    <section class="section" id="features">
      <div class="container">
        <div class="eyebrow">Features</div>
        <h2 class="section-title">Everything built <span class="muted">to keep boards distraction-free.</span></h2>

        <div class="bento-grid">
          <div class="glass-card bento-card">
            <div class="bento-icon amber">
              <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><circle cx="12" cy="12" r="10"/><polyline points="12 6 12 12 16 14"/></svg>
            </div>
            <h3>11 Quick Pause Presets</h3>
            <p>Defer cards in one click with smart presets built for daily and weekly sprints.</p>
            <div class="preset-chips">
              <span class="p-chip">1 hr</span><span class="p-chip">2 hrs</span><span class="p-chip">4 hrs</span>
              <span class="p-chip">Tomorrow AM</span><span class="p-chip">Tomorrow PM</span>
              <span class="p-chip">1 day</span><span class="p-chip">2 days</span><span class="p-chip">4 days</span>
              <span class="p-chip">1 week</span><span class="p-chip">2 weeks</span><span class="p-chip">1 month</span>
            </div>
          </div>

          <div class="glass-card bento-card">
            <div class="bento-icon">
              <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><rect x="3" y="4" width="18" height="18" rx="2"/><line x1="16" y1="2" x2="16" y2="6"/><line x1="8" y1="2" x2="8" y2="6"/><line x1="3" y1="10" x2="21" y2="10"/></svg>
            </div>
            <h3>Custom Calendar &amp; Time Picker</h3>
            <p>Pick an exact future date and time using the built-in calendar picker.</p>
            <div class="mini-cal" aria-hidden="true">
              <div style="display:flex;justify-content:space-between;font-weight:700;color:#e2e8f0;"><span>April 2026</span><span class="mono" style="color:#60a5fa;">08:30 AM</span></div>
              <div class="mini-cal-grid">
                <span>12</span><span>13</span><span>14</span><span class="sel">15</span><span>16</span><span>17</span><span>18</span>
              </div>
            </div>
          </div>

          <div class="glass-card bento-card">
            <div class="bento-icon">
              <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><polyline points="21 8 21 21 3 21 3 8"/><rect x="1" y="3" width="22" height="5"/><line x1="10" y1="12" x2="14" y2="12"/></svg>
            </div>
            <h3>Auto-Archive on Pause</h3>
            <p>Immediately archives paused cards from your active board so nothing distracts you until it's time to act.</p>
          </div>

          <div class="glass-card bento-card">
            <div class="bento-icon amber">
              <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><rect x="6" y="4" width="4" height="16" rx="1"/><rect x="14" y="4" width="4" height="16" rx="1"/></svg>
            </div>
            <h3>Blue Pause Badge &amp; Section</h3>
            <p>Every paused card displays a clear blue badge and dedicated <strong>Paused Until</strong> section.</p>
            <div style="margin-top:auto;">
              <span class="pause-badge">|| Apr 15, 2026 at 8:30 AM</span>
            </div>
          </div>

          <div class="glass-card bento-card">
            <div class="bento-icon">
              <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><polyline points="1 4 1 10 7 10"/><path d="M3.51 15a9 9 0 1 0 2.13-9.36L1 10"/></svg>
            </div>
            <h3>Instant Resume from Archived Items</h3>
            <p>Need a card back early? Open Trello's Archived Items section and hit <strong>Resume Card</strong> in one click.</p>
          </div>

          <div class="glass-card bento-card">
            <div class="bento-icon amber">
              <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><polygon points="13 2 3 14 12 14 11 22 21 10 12 10 13 2"/></svg>
            </div>
            <h3>Automatic Reappearance</h3>
            <p>Your cards return right back to their list automatically at the exact scheduled resume date and time.</p>
          </div>
        </div>
      </div>
    </section>

    <!-- ======================================================================
         6. HOW IT WORKS (#how-it-works)
         ====================================================================== -->
    <section class="section" id="how-it-works">
      <div class="container">
        <div class="eyebrow">How It Works</div>
        <h2 class="section-title">Defer and resume cards <span class="muted">in 4 simple steps.</span></h2>

        <div class="steps-grid">
          <div class="glass-card step-card">
            <div class="step-num">01</div>
            <h3>Open any Trello card</h3>
            <p>Hit the <strong>Pause Card</strong> button inside the Power-Ups section on the card back.</p>
          </div>
          <div class="glass-card step-card">
            <div class="step-num">02</div>
            <h3>Choose your pause time</h3>
            <p>Select one of 11 quick presets or pick an exact custom date &amp; time.</p>
          </div>
          <div class="glass-card step-card">
            <div class="step-num">03</div>
            <h3>Auto-archives cleanly</h3>
            <p>The card moves out of sight with a blue <strong>Paused Until</strong> badge and section.</p>
          </div>
          <div class="glass-card step-card">
            <div class="step-num">04</div>
            <h3>Returns right on time</h3>
            <p>It reappears automatically on schedule — or click <strong>Resume Card</strong> anytime.</p>
          </div>
        </div>
      </div>
    </section>

    <!-- ======================================================================
         7. WHY USE PAUSE CARD & PERFECT FOR (#use-cases)
         ====================================================================== -->
    <section class="section" id="use-cases">
      <div class="container">
        <div class="eyebrow">Why Use Pause Card?</div>
        <h2 class="section-title">Built for calm, <span class="muted">focused Trello workflows.</span></h2>

        <div class="uc-tabs" role="tablist" aria-label="Use Case Switcher">
          <button type="button" class="uc-tab active" data-uc="individuals">Individuals</button>
          <button type="button" class="uc-tab" data-uc="teams">Teams</button>
          <button type="button" class="uc-tab" data-uc="focus">Distraction-Free Workflows</button>
        </div>

        <div class="glass-card uc-panel">
          <div>
            <h3 id="ucTitle" style="font-size:1.25rem;font-weight:700;margin-bottom:14px;"></h3>
            <ul class="uc-list" id="ucBullets"></ul>
          </div>
          <div style="background:rgba(4,10,10,0.72);border:1px solid var(--border-subtle);border-radius:14px;padding:18px;">
            <div style="font-size:0.72rem;font-weight:700;letter-spacing:0.1em;text-transform:uppercase;color:var(--amber);margin-bottom:10px;">Core Benefits</div>
            <ul class="uc-list" style="font-size:0.86rem;">
              <li>✓ Stay focused on what matters now</li>
              <li>✓ Keep your board clean and distraction-free</li>
              <li>✓ Safely defer work without losing track of it</li>
              <li>✓ Manage future tasks without cluttering your workflow</li>
            </ul>
          </div>
        </div>
      </div>
    </section>

    <!-- ======================================================================
         8. FAQ ACCORDION (#faq)
         ====================================================================== -->
    <section class="section" id="faq">
      <div class="container">
        <div style="text-align:center;">
          <div class="eyebrow">FAQ</div>
          <h2 class="section-title">Frequently asked <span class="muted">questions.</span></h2>
        </div>

        <div class="faq-list">
          <div class="faq-item">
            <button type="button" class="faq-q" aria-expanded="false">
              <span>What happens to my card when I pause it?</span>
              <span class="faq-chev">▾</span>
            </button>
            <div class="faq-a">Pause Card immediately archives the card so it disappears from your active list, adds a blue <strong>Paused Until</strong> badge showing the exact resume date and time, and restores it automatically when that time arrives.</div>
          </div>
          <div class="faq-item">
            <button type="button" class="faq-q" aria-expanded="false">
              <span>What quick pause durations are included?</span>
              <span class="faq-chev">▾</span>
            </button>
            <div class="faq-a">All 11 quick presets are built in: 1 hour, 2 hours, 4 hours, Tomorrow morning, Tomorrow afternoon, 1 day, 2 days, 4 days, 1 week, 2 weeks, and 1 month.</div>
          </div>
          <div class="faq-item">
            <button type="button" class="faq-q" aria-expanded="false">
              <span>Can I pick an exact custom date and time?</span>
              <span class="faq-chev">▾</span>
            </button>
            <div class="faq-a">Yes. Choose <strong>Custom date &amp; time...</strong> to open the built-in calendar picker, select any future day and exact clock time, and hit Pause.</div>
          </div>
          <div class="faq-item">
            <button type="button" class="faq-q" aria-expanded="false">
              <span>Can I resume a card before its scheduled time?</span>
              <span class="faq-chev">▾</span>
            </button>
            <div class="faq-a">Anytime! Open Trello's Archived Items section, select your paused card, and click <strong>Resume Card</strong> to restore it to your board immediately.</div>
          </div>
          <div class="faq-item">
            <button type="button" class="faq-q" aria-expanded="false">
              <span>Will I lose comments, attachments, or checklists?</span>
              <span class="faq-chev">▾</span>
            </button>
            <div class="faq-a">No. Because Pause Card uses Trello's native archiving, all comments, activity history, attachments, labels, and checklists remain completely intact.</div>
          </div>
          <div class="faq-item">
            <button type="button" class="faq-q" aria-expanded="false">
              <span>How do I add Pause Card to my Trello board?</span>
              <span class="faq-chev">▾</span>
            </button>
            <div class="faq-a">Open the Pause Card listing in the Trello Power-Up Directory, click <strong>Add Power-Up</strong>, select your board, and open any card to start pausing.</div>
          </div>
        </div>
      </div>
    </section>

    <!-- ======================================================================
         9. FINAL CTA BANNER
         ====================================================================== -->
    <section class="section">
      <div class="container">
        <div class="cta-banner">
          <div style="display:inline-flex;margin-bottom:18px;">
            <svg width="64" height="54" viewBox="0 0 48 40" fill="none" aria-hidden="true">
              <rect x="2" y="2" width="44" height="36" rx="9" fill="#0f9d9e" stroke="#0a0f12" stroke-width="3" />
              <path d="M9 5.5H39" stroke="rgba(255,255,255,0.28)" stroke-width="2" stroke-linecap="round" />
              <rect x="13.5" y="10" width="7.5" height="20" rx="3.2" fill="url(#pauseBarGrad)" stroke="#0a0f12" stroke-width="2.4" />
              <rect x="27" y="10" width="7.5" height="20" rx="3.2" fill="url(#pauseBarGrad)" stroke="#0a0f12" stroke-width="2.4" />
            </svg>
          </div>
          <h2>Clear the noise. Keep the task.</h2>
          <p>Pause distracted or blocked cards today and let Trello bring them back automatically at the exact right moment.</p>
          <div class="hero-actions" style="margin-bottom:0;">
            <a
              href="https://trello.com/power-ups/69c1423a0b9e10a38bb0d6dd"
              target="_blank"
              rel="noopener noreferrer"
              class="btn btn-primary"
            >
              Add Pause Card to Trello <span aria-hidden="true">→</span>
            </a>
            <button type="button" class="btn btn-secondary" id="openInstallCta">Quick Install Guide</button>
          </div>
        </div>
      </div>
    </section>
  </main>

  <!-- ========================================================================
       11. UNIFIED EXPLIFIED FOOTER (ALL 12 POWER-UPS)
       ======================================================================== -->
  

  <!-- ========================================================================
       INTERACTIVE CARD BACK MODAL
       ======================================================================== -->
  <div class="modal-backdrop" id="cardModal" role="dialog" aria-modal="true" aria-labelledby="cbTitle">
    <div class="modal-box">
      <button type="button" class="modal-close" id="closeCardModal" aria-label="Close Card">×</button>
      <div id="cbContent"></div>
    </div>
  </div>

  <!-- ========================================================================
       10. QUICK INSTALL GUIDE MODAL
       ======================================================================== -->
  <div class="modal-backdrop" id="installModal" role="dialog" aria-modal="true" aria-labelledby="installTitle">
    <div class="modal-box small">
      <button type="button" class="modal-close" id="closeInstallModal" aria-label="Close Modal">×</button>
      <h3 id="installTitle" style="font-size:1.18rem;font-weight:700;">Quick Install Guide</h3>
      <p style="font-size:0.84rem;color:var(--text-slate);margin-top:3px;">Pause Card by Explified · Trello Power-Up</p>

      <ol class="install-steps">
        <li><span class="step-badge">1</span><span>Open the official <strong>Pause Card</strong> listing in the Trello Power-Up Directory.</span></li>
        <li><span class="step-badge">2</span><span>Click <strong>Add Power-Up</strong> and select any Trello board you want to declutter.</span></li>
        <li><span class="step-badge">3</span><span>Open any card, click <strong>Pause Card</strong> under Power-Ups, and pick your resume time.</span></li>
      </ol>

      <div style="display:flex;flex-direction:column;gap:10px;">
        <a href="https://trello.com/power-ups/69c1423a0b9e10a38bb0d6dd" target="_blank" rel="noopener noreferrer" class="btn btn-primary">
          Open Pause Card in Trello Directory →
        </a>
        <button type="button" class="btn btn-secondary" id="copyPowerUpBtn">Copy Power-Up Link</button>
      </div>
    </div>
  </div>

  <div class="toast-stack" id="toastStack" aria-live="polite"></div>`;

function runPage(root) {
  let onKey;
  const winListeners = [];
  const listen = (...args) => { window.addEventListener(...args); winListeners.push(args); };
  // Track timers so none keep running after leaving the page
  const timers = [];
  const setTimeout = (fn, ms) => { const id = window.setTimeout(fn, ms); timers.push(id); return id; };
  const setInterval = (fn, ms) => { const id = window.setInterval(fn, ms); timers.push(id); return id; };

      const POWER_UP_URL = "https://trello.com/power-ups/69c1423a0b9e10a38bb0d6dd";
      const INITIAL_CLOCK_ISO = "2026-12-30T18:30:00";

      const MONTHS_SHORT = ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"];
      const MONTHS_FULL = ["January", "February", "March", "April", "May", "June", "July", "August", "September", "October", "November", "December"];

      const el = (id) => root.querySelector("#" + id);

      function formatClockShort(d) {
        const mon = MONTHS_SHORT[d.getMonth()];
        const day = d.getDate();
        const yr = d.getFullYear();
        let hr = d.getHours();
        const min = String(d.getMinutes()).padStart(2, "0");
        const ap = hr >= 12 ? "PM" : "AM";
        hr = hr % 12 || 12;
        return `${mon} ${day}, ${yr} · ${hr}:${min} ${ap}`;
      }

      function formatFullDateTime(d) {
        const mon = MONTHS_FULL[d.getMonth()];
        const day = d.getDate();
        const yr = d.getFullYear();
        let hr = d.getHours();
        const min = String(d.getMinutes()).padStart(2, "0");
        const ap = hr >= 12 ? "PM" : "AM";
        hr = hr % 12 || 12;
        return `${mon} ${day}, ${yr} at ${hr}:${min} ${ap}`;
      }

      function toDateInputVal(d) {
        return `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, "0")}-${String(d.getDate()).padStart(2, "0")}`;
      }

      function toTimeInputVal(d) {
        return `${String(d.getHours()).padStart(2, "0")}:${String(d.getMinutes()).padStart(2, "0")}`;
      }

      function showToast(msg, type = "teal") {
        const stack = el("toastStack");
        const t = document.createElement("div");
        t.className = "toast-item" + (type === "amber" ? " amber" : "");
        t.textContent = msg;
        stack.appendChild(t);
        setTimeout(() => {
          t.style.opacity = "0";
          t.style.transform = "translateY(8px)";
          t.style.transition = "all 0.2s ease";
          setTimeout(() => t.remove(), 220);
        }, 3000);
      }

      /* ----------------------------------------------------------------------
         DEMO STATE
         ---------------------------------------------------------------------- */
      function seedCards() {
        return [
          {
            id: "deploy-vercel",
            title: "deploy on Vercel",
            list: "To Do",
            desc: "Verify production environment variables, domain DNS, and preview build checks.",
            paused: false,
            archivedAt: null,
            pausedUntil: null,
            activity: [{ text: "explified created this card in To Do", time: "Dec 30, 2026 at 10:15 AM" }]
          },
          {
            id: "review-api",
            title: "Review API endpoints",
            list: "To Do",
            desc: "Audit authentication middleware and rate-limit headers before release.",
            paused: false,
            archivedAt: null,
            pausedUntil: null,
            activity: [{ text: "explified added this card to To Do", time: "Dec 30, 2026 at 11:20 AM" }]
          },
          {
            id: "pricing-copy",
            title: "Update pricing copy",
            list: "To Do",
            desc: "Refresh annual discount callout and FAQ bullets on the pricing page.",
            paused: false,
            archivedAt: null,
            pausedUntil: null,
            activity: [{ text: "explified added this card to To Do", time: "Dec 30, 2026 at 1:05 PM" }]
          },
          {
            id: "sprint-demo",
            title: "Prepare sprint demo",
            list: "In Progress",
            desc: "Record quick walkthrough of Pause Card and archive-to-resume flow.",
            paused: false,
            archivedAt: null,
            pausedUntil: null,
            activity: [{ text: "explified moved this card to In Progress", time: "Dec 30, 2026 at 2:40 PM" }]
          },
          {
            id: "refactor-webhook",
            title: "Refactor webhook handler",
            list: "In Progress",
            desc: "Move retry queue into async worker to eliminate timeout spikes.",
            paused: false,
            archivedAt: null,
            pausedUntil: null,
            activity: [{ text: "explified moved this card to In Progress", time: "Dec 30, 2026 at 4:10 PM" }]
          },
          {
            id: "design-wireframe",
            title: "design wireframe",
            list: "To Do",
            desc: "Finalize updated mobile navigation wireframe and spacing tokens.",
            paused: true,
            archivedAt: new Date("2026-12-30T17:15:00"),
            pausedUntil: new Date("2027-01-06T09:00:00"),
            activity: [
              { text: "Paused card until January 6, 2027 at 9:00 AM (auto-archived)", time: "Dec 30, 2026 at 5:15 PM" },
              { text: "explified added this card to deploy on vercel", time: "Dec 29, 2026 at 6:26 PM" }
            ]
          }
        ];
      }

      let simClock = new Date(INITIAL_CLOCK_ISO);
      let cards = seedCards();
      let activeCardId = null;
      let popoverMode = null; // null | 'presets' | 'calendar'
      let calViewYear = 2027;
      let calViewMonth = 0; // Jan
      let calSelectedDate = new Date("2027-01-06T09:00:00");

      const QUICK_PRESETS = [
        { label: "In 1 hour", fn: (now) => new Date(now.getTime() + 3600 * 1000) },
        { label: "In 2 hours", fn: (now) => new Date(now.getTime() + 2 * 3600 * 1000) },
        { label: "In 4 hours", fn: (now) => new Date(now.getTime() + 4 * 3600 * 1000) },
        { label: "Tomorrow morning", fn: (now) => { const d = new Date(now); d.setDate(d.getDate() + 1); d.setHours(9, 0, 0, 0); return d; } },
        { label: "Tomorrow afternoon", fn: (now) => { const d = new Date(now); d.setDate(d.getDate() + 1); d.setHours(14, 0, 0, 0); return d; } },
        { label: "In 1 day", fn: (now) => new Date(now.getTime() + 86400 * 1000) },
        { label: "In 2 days", fn: (now) => new Date(now.getTime() + 2 * 86400 * 1000) },
        { label: "In 4 days", fn: (now) => new Date(now.getTime() + 4 * 86400 * 1000) },
        { label: "In 1 week", fn: (now) => new Date(now.getTime() + 7 * 86400 * 1000) },
        { label: "In 2 weeks", fn: (now) => new Date(now.getTime() + 14 * 86400 * 1000) },
        { label: "In 1 month", fn: (now) => { const d = new Date(now); d.setMonth(d.getMonth() + 1); return d; } }
      ];

      function renderBoard() {
        el("simClockDisplay").textContent = formatClockShort(simClock);
        const activeCount = cards.filter((c) => !c.paused).length;
        const pausedCount = cards.filter((c) => c.paused).length;
        el("boardCounterPill").textContent = `${activeCount} active · ${pausedCount} paused`;
        el("archivedCountNum").textContent = String(pausedCount);

        const wrap = el("demoListsWrap");
        wrap.innerHTML = "";

        ["To Do", "In Progress"].forEach((listName) => {
          const listEl = document.createElement("div");
          listEl.className = "trello-list";
          const items = cards.filter((c) => !c.paused && c.list === listName);
          listEl.innerHTML = `<div class="tl-head"><span>${listName}</span><span style="color:#64748b;">${items.length}</span></div>`;

          if (!items.length) {
            listEl.innerHTML += `<div class="empty-list-msg">No active cards in ${listName}. Check Archived items!</div>`;
          } else {
            items.forEach((c) => {
              const btn = document.createElement("button");
              btn.type = "button";
              btn.className = "trello-card";
              btn.innerHTML = `
                <div class="tc-title">${c.title}</div>
                <div class="tc-meta">
                  <span>Click to pause</span>
                  <span style="color:var(--teal);font-weight:700;">|| Pause</span>
                </div>
              `;
              btn.addEventListener("click", () => openCardModal(c.id));
              listEl.appendChild(btn);
            });
          }
          wrap.appendChild(listEl);
        });

        renderArchiveDrawer();
      }

      function renderArchiveDrawer() {
        const q = el("archiveSearchInput").value.trim().toLowerCase();
        const paused = cards.filter((c) => c.paused && c.title.toLowerCase().includes(q));
        const listEl = el("archiveListEl");
        listEl.innerHTML = "";

        if (!paused.length) {
          listEl.innerHTML = `<div class="empty-list-msg">No paused cards found.</div>`;
          return;
        }

        paused.forEach((c) => {
          const item = document.createElement("div");
          item.className = "ad-card";
          item.innerHTML = `
            <div style="display:flex;justify-content:space-between;align-items:center;gap:8px;">
              <strong style="font-size:0.86rem;">${c.title}</strong>
              <span style="font-size:0.68rem;color:#94a3b8;">${c.list}</span>
            </div>
            <div><span class="pause-badge">|| ${formatFullDateTime(c.pausedUntil)}</span></div>
            <div style="display:flex;gap:8px;margin-top:2px;">
              <button type="button" class="btn btn-secondary btn-xs" data-act="inspect" style="flex:1;">Inspect</button>
              <button type="button" class="btn-blue" data-act="restore" style="flex:1;padding:6px 10px;font-size:0.75rem;">Restore</button>
            </div>
          `;
          item.querySelector('[data-act="inspect"]').addEventListener("click", () => openCardModal(c.id));
          item.querySelector('[data-act="restore"]').addEventListener("click", () => resumeCard(c.id, false));
          listEl.appendChild(item);
        });
      }

      function pauseCard(cardId, resumeDate) {
        const card = cards.find((c) => c.id === cardId);
        if (!card) return;
        card.paused = true;
        card.archivedAt = new Date(simClock.getTime());
        card.pausedUntil = new Date(resumeDate.getTime());
        card.activity.unshift({
          text: `Paused card until ${formatFullDateTime(card.pausedUntil)} (auto-archived)`,
          time: formatFullDateTime(simClock)
        });
        popoverMode = null;
        renderBoard();
        renderCardModal();
        showToast(`Paused "${card.title}" until ${formatClockShort(card.pausedUntil)}`, "amber");
      }

      function resumeCard(cardId, isAuto) {
        const card = cards.find((c) => c.id === cardId);
        if (!card) return;
        card.paused = false;
        card.pausedUntil = null;
        card.archivedAt = null;
        card.activity.unshift({
          text: isAuto
            ? `Auto-resumed card back to ${card.list}`
            : `Manually resumed card back to ${card.list}`,
          time: formatFullDateTime(simClock)
        });
        popoverMode = null;
        renderBoard();
        if (activeCardId === cardId) renderCardModal();
        showToast(isAuto ? `Auto-resumed "${card.title}" back to ${card.list}!` : `Resumed "${card.title}" to ${card.list}`);
      }

      function checkAutoResume() {
        const dueCards = cards.filter((c) => c.paused && c.pausedUntil && c.pausedUntil <= simClock);
        dueCards.forEach((c) => resumeCard(c.id, true));
      }

      function openCardModal(cardId) {
        activeCardId = cardId;
        popoverMode = null;
        const card = cards.find((c) => c.id === cardId);
        if (card && card.pausedUntil) {
          calSelectedDate = new Date(card.pausedUntil.getTime());
        } else {
          const def = new Date(simClock.getTime() + 86400 * 1000);
          def.setHours(9, 0, 0, 0);
          calSelectedDate = def;
        }
        calViewYear = calSelectedDate.getFullYear();
        calViewMonth = calSelectedDate.getMonth();
        el("cardModal").classList.add("open");
        renderCardModal();
      }

      function buildCalendarHTML() {
        const firstDay = new Date(calViewYear, calViewMonth, 1).getDay();
        const daysInMonth = new Date(calViewYear, calViewMonth + 1, 0).getDate();
        let cells = "";
        ["Su", "Mo", "Tu", "We", "Th", "Fr", "Sa"].forEach((d) => {
          cells += `<span class="cal-day-lbl">${d}</span>`;
        });
        for (let i = 0; i < firstDay; i++) cells += `<span></span>`;
        for (let d = 1; d <= daysInMonth; d++) {
          const isSel =
            calSelectedDate.getFullYear() === calViewYear &&
            calSelectedDate.getMonth() === calViewMonth &&
            calSelectedDate.getDate() === d;
          cells += `<button type="button" class="cal-day-btn ${isSel ? "selected" : ""}" data-cal-day="${d}">${d}</button>`;
        }

        return `
          <div class="pause-popover">
            <div class="cal-picker">
              <div class="cal-head">
                <button type="button" class="cal-nav-btn" id="calPrevBtn" aria-label="Previous month">‹</button>
                <span>${MONTHS_FULL[calViewMonth]} ${calViewYear}</span>
                <button type="button" class="cal-nav-btn" id="calNextBtn" aria-label="Next month">›</button>
              </div>
              <div class="cal-days-grid">${cells}</div>
              <div class="dt-inputs">
                <input type="date" class="dt-input" id="calDateInput" value="${toDateInputVal(calSelectedDate)}" aria-label="Pause date" />
                <input type="time" class="dt-input" id="calTimeInput" value="${toTimeInputVal(calSelectedDate)}" aria-label="Pause time" />
              </div>
              <div style="font-size:0.75rem;color:#93c5fd;" class="mono">
                Resume: ${formatFullDateTime(calSelectedDate)}
              </div>
              <div style="display:flex;gap:8px;justify-content:flex-end;">
                <button type="button" class="btn btn-secondary btn-xs" id="calBackBtn">Back</button>
                <button type="button" class="btn-blue" id="calConfirmBtn">Pause</button>
              </div>
            </div>
          </div>
        `;
      }

      function renderCardModal() {
        const card = cards.find((c) => c.id === activeCardId);
        if (!card) return;

        let popoverHTML = "";
        if (popoverMode === "presets") {
          popoverHTML = `
            <div class="pause-popover">
              <div style="display:flex;justify-content:space-between;align-items:center;font-size:0.84rem;font-weight:700;">
                <span>Pause Until</span>
                <button type="button" id="closePopoverBtn" style="background:none;border:none;color:#94a3b8;cursor:pointer;">×</button>
              </div>
              <div class="preset-grid">
                ${QUICK_PRESETS.map((p, idx) => `<button type="button" class="preset-opt" data-preset="${idx}">${p.label}</button>`).join("")}
              </div>
              <button type="button" class="btn btn-secondary btn-sm" id="openCustomCalBtn" style="width:100%;border-radius:8px;">
                📅 Custom date &amp; time...
              </button>
            </div>
          `;
        } else if (popoverMode === "calendar") {
          popoverHTML = buildCalendarHTML();
        }

        el("cbContent").innerHTML = `
          ${card.paused ? `<div class="archived-banner">🗄 This card was archived on ${formatFullDateTime(card.archivedAt)}</div>` : ""}
          <div class="cb-grid">
            <div class="cb-left">
              <div>
                <div style="display:flex;align-items:center;gap:10px;flex-wrap:wrap;margin-bottom:6px;">
                  <h3 id="cbTitle" style="font-size:1.25rem;font-weight:800;">${card.title}</h3>
                  <span style="font-size:0.74rem;padding:2px 8px;border-radius:6px;background:rgba(255,255,255,0.07);color:#94a3b8;">in ${card.list}</span>
                </div>
                ${card.paused ? `<span class="pause-badge">|| ${formatFullDateTime(card.pausedUntil)}</span>` : ""}
              </div>

              ${card.paused ? `
                <div class="paused-until-card">
                  <div class="cb-section-label" style="margin-bottom:0;color:#93c5fd;">Paused Until</div>
                  <div class="mono" style="font-size:0.95rem;font-weight:700;color:#eff6ff;">${formatFullDateTime(card.pausedUntil)}</div>
                  <div style="display:flex;gap:8px;flex-wrap:wrap;">
                    <button type="button" class="btn btn-secondary btn-sm" id="cbChangePauseBtn">Change Pause Time</button>
                    <button type="button" class="btn btn-primary btn-sm" id="cbResumeBtn">Resume Card</button>
                  </div>
                  ${popoverHTML}
                </div>
              ` : `
                <div>
                  <div class="cb-section-label">Power-Ups</div>
                  <button type="button" class="btn btn-secondary btn-sm" id="cbOpenPauseBtn" style="border-radius:8px;border-color:rgba(251,191,36,0.45);color:#fde68a;">
                    || Pause Card
                  </button>
                  ${popoverHTML}
                </div>
              `}

              <div>
                <div class="cb-section-label">Description</div>
                <p style="font-size:0.86rem;color:#cbd5e1;background:#0f1419;border:1px solid rgba(255,255,255,0.08);border-radius:9px;padding:11px 12px;">
                  ${card.desc}
                </p>
              </div>
            </div>

            <div class="cb-right">
              <div class="cb-section-label" style="margin-bottom:2px;">Comments and activity</div>
              <div class="activity-list">
                ${card.activity.map((a) => `
                  <div class="act-item">
                    <div>${a.text}</div>
                    <div class="act-time">${a.time}</div>
                  </div>
                `).join("")}
              </div>
            </div>
          </div>
        `;

        // Wire Card Back controls
        const openPauseBtn = el("cbOpenPauseBtn");
        if (openPauseBtn) {
          openPauseBtn.addEventListener("click", () => {
            popoverMode = popoverMode === "presets" ? null : "presets";
            renderCardModal();
          });
        }

        const changePauseBtn = el("cbChangePauseBtn");
        if (changePauseBtn) {
          changePauseBtn.addEventListener("click", () => {
            popoverMode = "calendar";
            renderCardModal();
          });
        }

        const resumeBtn = el("cbResumeBtn");
        if (resumeBtn) {
          resumeBtn.addEventListener("click", () => resumeCard(card.id, false));
        }

        const closePop = el("closePopoverBtn");
        if (closePop) closePop.addEventListener("click", () => { popoverMode = null; renderCardModal(); });

        el("cbContent").querySelectorAll("[data-preset]").forEach((btn) => {
          btn.addEventListener("click", () => {
            const p = QUICK_PRESETS[Number(btn.dataset.preset)];
            pauseCard(card.id, p.fn(simClock));
          });
        });

        const openCalBtn = el("openCustomCalBtn");
        if (openCalBtn) {
          openCalBtn.addEventListener("click", () => {
            popoverMode = "calendar";
            renderCardModal();
          });
        }

        // Calendar events
        const calPrev = el("calPrevBtn");
        if (calPrev) {
          calPrev.addEventListener("click", () => {
            calViewMonth--;
            if (calViewMonth < 0) { calViewMonth = 11; calViewYear--; }
            renderCardModal();
          });
          el("calNextBtn").addEventListener("click", () => {
            calViewMonth++;
            if (calViewMonth > 11) { calViewMonth = 0; calViewYear++; }
            renderCardModal();
          });
          el("cbContent").querySelectorAll("[data-cal-day]").forEach((btn) => {
            btn.addEventListener("click", () => {
              calSelectedDate.setFullYear(calViewYear, calViewMonth, Number(btn.dataset.calDay));
              renderCardModal();
            });
          });
          el("calDateInput").addEventListener("change", (e) => {
            const parts = e.target.value.split("-");
            if (parts.length === 3) {
              calSelectedDate.setFullYear(Number(parts[0]), Number(parts[1]) - 1, Number(parts[2]));
              calViewYear = calSelectedDate.getFullYear();
              calViewMonth = calSelectedDate.getMonth();
              renderCardModal();
            }
          });
          el("calTimeInput").addEventListener("change", (e) => {
            const parts = e.target.value.split(":");
            if (parts.length === 2) {
              calSelectedDate.setHours(Number(parts[0]), Number(parts[1]), 0, 0);
              renderCardModal();
            }
          });
          el("calBackBtn").addEventListener("click", () => {
            popoverMode = card.paused ? null : "presets";
            renderCardModal();
          });
          el("calConfirmBtn").addEventListener("click", () => pauseCard(card.id, calSelectedDate));
        }
      }

      // Wire Time-Travel Clock Buttons
      root.querySelectorAll("[data-advance]").forEach((btn) => {
        btn.addEventListener("click", () => {
          const [unit, valStr] = btn.dataset.advance.split(":");
          const val = Number(valStr);
          if (unit === "hours") simClock = new Date(simClock.getTime() + val * 3600 * 1000);
          else if (unit === "days") simClock = new Date(simClock.getTime() + val * 86400 * 1000);
          else if (unit === "months") {
            const next = new Date(simClock.getTime());
            next.setMonth(next.getMonth() + val);
            simClock = next;
          }
          renderBoard();
          checkAutoResume();
        });
      });

      el("resetDemoBtn").addEventListener("click", () => {
        simClock = new Date(INITIAL_CLOCK_ISO);
        cards = seedCards();
        el("archiveSearchInput").value = "";
        el("archiveDrawer").classList.remove("open");
        el("cardModal").classList.remove("open");
        renderBoard();
        showToast("Demo board and clock reset.");
      });

      el("toggleArchiveBtn").addEventListener("click", () => el("archiveDrawer").classList.toggle("open"));
      el("closeArchiveBtn").addEventListener("click", () => el("archiveDrawer").classList.remove("open"));
      el("archiveSearchInput").addEventListener("input", renderArchiveDrawer);
      el("closeCardModal").addEventListener("click", () => el("cardModal").classList.remove("open"));

      /* ----------------------------------------------------------------------
         USE CASES SWITCHER
         ---------------------------------------------------------------------- */
      const USE_CASES = {
        individuals: {
          title: "Individuals managing busy task boards",
          bullets: [
            "Defer tasks waiting on emails, payments, or external replies until tomorrow or next week.",
            "Keep personal daily lists short and calm so you actually finish what matters today.",
            "Never lose track of deferred work — it lives safely in Archived Items with an exact badge."
          ]
        },
        teams: {
          title: "Teams juggling short-term and long-term work",
          bullets: [
            "Hide next-sprint or Q2 backlog cards until their kickoff date automatically arrives.",
            "Give every teammate a clear visual cue with the blue Paused Until badge inside each card.",
            "Resume urgent items early in one click whenever priorities shift."
          ]
        },
        focus: {
          title: "Anyone who wants a cleaner, more focused Trello experience",
          bullets: [
            "Replace cluttered holding lists like 'Later' or 'Waiting' with automated card pausing.",
            "Eliminate daily scrolling past cards you physically cannot act on right now.",
            "Enjoy native Trello archiving with zero lost comments, checklists, or attachments."
          ]
        }
      };

      function setUseCase(key) {
        const d = USE_CASES[key];
        el("ucTitle").textContent = d.title;
        el("ucBullets").innerHTML = d.bullets.map((b) => `<li>• ${b}</li>`).join("");
      }

      root.querySelectorAll(".uc-tab").forEach((tab) => {
        tab.addEventListener("click", () => {
          root.querySelectorAll(".uc-tab").forEach((t) => t.classList.remove("active"));
          tab.classList.add("active");
          setUseCase(tab.dataset.uc);
        });
      });
      setUseCase("individuals");

      /* ----------------------------------------------------------------------
         FAQ, NAVBAR, MODALS & CLIPBOARD
         ---------------------------------------------------------------------- */
      root.querySelectorAll(".faq-q").forEach((q) => {
        q.addEventListener("click", () => {
          const item = q.parentElement;
          const open = item.classList.toggle("open");
          q.setAttribute("aria-expanded", String(open));
        });
      });

      ["openInstallHero", "openInstallCta"].forEach((id) => {
        el(id)?.addEventListener("click", () => el("installModal").classList.add("open"));
      });
      el("closeInstallModal").addEventListener("click", () => el("installModal").classList.remove("open"));

      el("copyPowerUpBtn").addEventListener("click", () => {
        const ta = document.createElement("textarea");
        ta.value = POWER_UP_URL;
        document.body.appendChild(ta);
        ta.select();
        document.execCommand("copy");
        document.body.removeChild(ta);
        el("copyPowerUpBtn").textContent = "✓ Link Copied!";
        showToast("Pause Card Power-Up link copied!");
        setTimeout(() => { el("copyPowerUpBtn").textContent = "Copy Power-Up Link"; }, 2200);
      });

      root.querySelectorAll(".modal-backdrop").forEach((bd) => {
        bd.addEventListener("click", (e) => {
          if (e.target === bd) bd.classList.remove("open");
        });
      });

      document.addEventListener("keydown", onKey = (e) => {
        if (e.key === "Escape") {
          root.querySelectorAll(".modal-backdrop.open").forEach((m) => m.classList.remove("open"));
          el("archiveDrawer").classList.remove("open");
        }
      });

      renderBoard();

  return () => {
    document.removeEventListener("keydown", onKey);
    winListeners.forEach((args) => window.removeEventListener(...args));
    timers.forEach((id) => { window.clearTimeout(id); window.clearInterval(id); });
  };
}

const CSS = String.raw`.pc {
      --bg-obsidian: #040808;
      --bg-surface: rgba(10, 22, 22, 0.72);
      --bg-surface-solid: #081212;
      --bg-panel: #0f161a;
      --bg-trello-list: #10161a;
      --bg-trello-card: #182026;
      --bg-trello-modal: #161b20;
      --border-subtle: rgba(45, 212, 191, 0.14);
      --border-strong: rgba(45, 212, 191, 0.36);
      --teal: #2dd4bf;
      --teal-dark: #14b8a6;
      --teal-icon: #0f9d9e;
      --amber: #fbbf24;
      --amber-light: #fcd34d;
      --amber-deep: #f59e0b;
      --blue-badge: #1d4ed8;
      --blue-soft: #2563eb;
      --blue-sky: #60a5fa;
      --green: #34d399;
      --red: #f87171;
      --text-white: #f1f5f9;
      --text-slate: #94a3b8;
      --text-dim: #64748b;
      --radius-sm: 8px;
      --radius-md: 12px;
      --radius-lg: 18px;
      --radius-xl: 24px;
      --radius-pill: 9999px;
      --font-sans: -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, Inter, sans-serif;
      --font-mono: ui-monospace, SFMono-Regular, Menlo, Monaco, Consolas, monospace;
      --transition: 0.2s cubic-bezier(0.22, 1, 0.36, 1);
    }
.pc *, .pc *::before, .pc *::after {
      box-sizing: border-box;
      margin: 0;
      padding: 0;
    }
.pc {
      scroll-behavior: smooth;
      background-color: var(--bg-obsidian);
      color: var(--text-white);
      font-family: var(--font-sans);
      -webkit-font-smoothing: antialiased;
      -moz-osx-font-smoothing: grayscale;
    }
.pc {
      background-color: var(--bg-obsidian);
      color: var(--text-white);
      line-height: 1.58;
      overflow-x: hidden;
      min-height: 100vh;
      position: relative;
    }
.pc .bg-grid {
      position: fixed;
      inset: 0;
      z-index: -2;
      background-image:
        linear-gradient(to right, rgba(45, 212, 191, 0.045) 1px, transparent 1px),
        linear-gradient(to bottom, rgba(45, 212, 191, 0.045) 1px, transparent 1px);
      background-size: 44px 44px;
      mask-image: radial-gradient(ellipse 88% 72% at 50% 18%, #000 35%, transparent 100%);
      -webkit-mask-image: radial-gradient(ellipse 88% 72% at 50% 18%, #000 35%, transparent 100%);
      pointer-events: none;
    }
.pc .bg-glow {
      position: fixed;
      inset: 0;
      z-index: -1;
      background:
        radial-gradient(ellipse 52% 40% at 28% 12%, rgba(20, 184, 166, 0.16), transparent 70%),
        radial-gradient(ellipse 46% 36% at 74% 16%, rgba(251, 191, 36, 0.09), transparent 70%),
        radial-gradient(ellipse 48% 36% at 50% 62%, rgba(20, 184, 166, 0.07), transparent 72%);
      pointer-events: none;
    }
.pc a { color: inherit; text-decoration: none; }
.pc button, .pc input, .pc select { font-family: inherit; color: inherit; }
.pc button:focus-visible, .pc a:focus-visible, .pc input:focus-visible, .pc select:focus-visible {
      outline: 2px solid var(--teal);
      outline-offset: 2px;
    }
.pc .mono { font-family: var(--font-mono); }
.pc .container {
      width: 100%;
      max-width: 1180px;
      margin: 0 auto;
      padding: 0 20px;
    }
.pc .section {
      padding: 84px 0;
      position: relative;
    }
.pc .glass-card {
      background: var(--bg-surface);
      border: 1px solid var(--border-subtle);
      border-radius: var(--radius-lg);
      backdrop-filter: blur(14px);
      -webkit-backdrop-filter: blur(14px);
      transition: transform var(--transition), border-color var(--transition), box-shadow var(--transition);
    }
.pc .glass-card:hover {
      border-color: var(--border-strong);
      transform: translateY(-2px);
      box-shadow: 0 18px 40px -18px rgba(0, 0, 0, 0.8), 0 0 26px -12px rgba(45, 212, 191, 0.2);
    }
.pc .eyebrow {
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
.pc .eyebrow::before {
      content: "";
      width: 20px;
      height: 1.5px;
      background: linear-gradient(90deg, var(--teal), var(--amber));
    }
.pc .section-title {
      font-size: clamp(1.9rem, 3.8vw, 2.75rem);
      font-weight: 800;
      letter-spacing: -0.03em;
      line-height: 1.12;
      margin-bottom: 12px;
    }
.pc .section-title .muted {
      color: var(--text-slate);
    }
.pc .section-sub {
      color: var(--text-slate);
      font-size: 1.02rem;
      max-width: 680px;
    }
.pc .btn {
      display: inline-flex;
      align-items: center;
      justify-content: center;
      gap: 8px;
      padding: 12px 22px;
      border-radius: var(--radius-pill);
      font-size: 0.92rem;
      font-weight: 700;
      border: 1px solid transparent;
      cursor: pointer;
      transition: transform var(--transition), box-shadow var(--transition), background var(--transition), border-color var(--transition);
      white-space: nowrap;
    }
.pc .btn-primary {
      background: linear-gradient(135deg, #2dd4bf, #14b8a6);
      color: #041414;
      box-shadow: 0 0 26px rgba(45, 212, 191, 0.34), inset 0 1px 0 rgba(255, 255, 255, 0.45);
    }
.pc .btn-primary:hover {
      transform: translateY(-2px);
      box-shadow: 0 6px 34px rgba(45, 212, 191, 0.52), inset 0 1px 0 rgba(255, 255, 255, 0.55);
    }
.pc .btn-secondary {
      background: rgba(10, 22, 22, 0.85);
      color: var(--text-white);
      border-color: rgba(45, 212, 191, 0.28);
    }
.pc .btn-secondary:hover {
      background: rgba(45, 212, 191, 0.12);
      border-color: var(--teal);
      transform: translateY(-2px);
    }
.pc .btn-link {
      background: transparent;
      border: none;
      color: var(--text-slate);
      font-size: 0.9rem;
      font-weight: 600;
      text-decoration: underline;
      text-underline-offset: 4px;
      text-decoration-color: rgba(251, 191, 36, 0.5);
      cursor: pointer;
      padding: 10px 8px;
      transition: color var(--transition);
    }
.pc .btn-link:hover { color: var(--amber); }
.pc .btn-sm { padding: 8px 16px; font-size: 0.82rem; }
.pc .btn-xs { padding: 6px 11px; font-size: 0.76rem; border-radius: 8px; }
.pc .btn-blue {
      background: var(--blue-soft);
      color: #ffffff;
      border: none;
      border-radius: 8px;
      padding: 8px 14px;
      font-size: 0.82rem;
      font-weight: 700;
      cursor: pointer;
      transition: background var(--transition), transform var(--transition);
    }
.pc .btn-blue:hover { background: var(--blue-badge); transform: translateY(-1px); }
.pc .pause-badge {
      display: inline-flex;
      align-items: center;
      gap: 6px;
      padding: 4px 10px;
      border-radius: 6px;
      background: linear-gradient(135deg, #1d4ed8, #2563eb);
      color: #eff6ff;
      font-size: 0.72rem;
      font-weight: 700;
      font-family: var(--font-mono);
      border: 1px solid rgba(147, 197, 253, 0.35);
      box-shadow: 0 2px 10px rgba(29, 78, 216, 0.3);
      white-space: nowrap;
    }
.pc .navbar {
      position: sticky;
      top: 0;
      z-index: 100;
      background: rgba(4, 8, 8, 0.84);
      backdrop-filter: blur(16px);
      -webkit-backdrop-filter: blur(16px);
      border-bottom: 1px solid rgba(45, 212, 191, 0.12);
    }
.pc .nav-inner {
      display: flex;
      align-items: center;
      justify-content: space-between;
      height: 70px;
      gap: 16px;
    }
.pc .nav-brand {
      display: inline-flex;
      align-items: center;
      gap: 10px;
      font-weight: 700;
      font-size: 1rem;
      letter-spacing: -0.02em;
    }
.pc .nav-divider {
      width: 1px;
      height: 20px;
      background: rgba(255, 255, 255, 0.16);
    }
.pc .nav-product {
      display: inline-flex;
      align-items: center;
      gap: 8px;
      font-weight: 700;
      color: var(--text-white);
    }
.pc .nav-links {
      display: flex;
      align-items: center;
      gap: 26px;
      list-style: none;
    }
.pc .nav-links a {
      font-size: 0.88rem;
      font-weight: 500;
      color: var(--text-slate);
      transition: color var(--transition);
    }
.pc .nav-links a:hover { color: var(--text-white); }
.pc .nav-cta-desktop .btn {
      padding: 9px 18px;
      font-size: 0.84rem;
    }
.pc .hamburger {
      display: none;
      background: rgba(10, 22, 22, 0.9);
      border: 1px solid var(--border-subtle);
      border-radius: 8px;
      width: 40px;
      height: 40px;
      align-items: center;
      justify-content: center;
      cursor: pointer;
    }
.pc .mobile-menu {
      display: none;
      flex-direction: column;
      gap: 6px;
      padding: 14px 20px 20px;
      border-top: 1px solid var(--border-subtle);
      background: rgba(4, 8, 8, 0.98);
    }
.pc .mobile-menu.open { display: flex; }
.pc .mobile-menu a {
      padding: 10px 12px;
      border-radius: 8px;
      color: var(--text-slate);
      font-size: 0.95rem;
    }
.pc .mobile-menu a:hover {
      background: rgba(45, 212, 191, 0.08);
      color: var(--text-white);
    }
.pc .hero {
      padding: 72px 0 60px;
      text-align: center;
    }
.pc .hero-eyebrow {
      display: inline-flex;
      align-items: center;
      gap: 8px;
      padding: 6px 15px;
      border-radius: var(--radius-pill);
      background: rgba(10, 22, 22, 0.9);
      border: 1px solid rgba(45, 212, 191, 0.28);
      font-size: 0.78rem;
      font-weight: 600;
      color: var(--text-slate);
      margin-bottom: 24px;
    }
.pc .hero-eyebrow .dot {
      width: 7px;
      height: 7px;
      border-radius: 50%;
      background: var(--amber);
      box-shadow: 0 0 10px var(--amber);
    }
.pc .hero-title {
      font-size: clamp(2.55rem, 5.8vw, 4.35rem);
      font-weight: 800;
      letter-spacing: -0.04em;
      line-height: 1.07;
      max-width: 880px;
      margin: 0 auto 22px;
    }
.pc .underline-teal {
      color: var(--text-white);
      position: relative;
      display: inline-block;
    }
.pc .underline-teal::after {
      content: "";
      position: absolute;
      left: 0;
      right: 0;
      bottom: -4px;
      height: 4px;
      border-radius: 4px;
      background: linear-gradient(90deg, #2dd4bf, #fbbf24);
      box-shadow: 0 0 18px rgba(45, 212, 191, 0.75);
    }
.pc .hero-sub {
      font-size: clamp(1rem, 1.55vw, 1.14rem);
      color: var(--text-slate);
      max-width: 710px;
      margin: 0 auto 30px;
    }
.pc .hero-actions {
      display: flex;
      align-items: center;
      justify-content: center;
      flex-wrap: wrap;
      gap: 12px;
      margin-bottom: 48px;
    }
.pc .hero-showcase {
      max-width: 900px;
      margin: 0 auto 24px;
      border-radius: 20px;
      border: 1px solid rgba(45, 212, 191, 0.25);
      background:
        radial-gradient(ellipse 75% 65% at 20% 0%, rgba(15, 157, 158, 0.16), transparent 60%),
        linear-gradient(145deg, #1b111c 0%, #111820 50%, #091315 100%);
      padding: 20px;
      text-align: left;
      box-shadow: 0 32px 84px rgba(0, 0, 0, 0.75), 0 0 44px rgba(45, 212, 191, 0.12);
    }
.pc .hs-bar {
      display: flex;
      align-items: center;
      justify-content: space-between;
      flex-wrap: wrap;
      gap: 10px;
      padding-bottom: 14px;
      margin-bottom: 16px;
      border-bottom: 1px solid rgba(255, 255, 255, 0.08);
    }
.pc .hs-grid {
      display: grid;
      grid-template-columns: 1fr 1.15fr;
      gap: 16px;
      align-items: start;
    }
.pc .hs-list {
      background: rgba(16, 22, 26, 0.94);
      border: 1px solid rgba(255, 255, 255, 0.08);
      border-radius: 12px;
      padding: 13px;
      display: flex;
      flex-direction: column;
      gap: 10px;
    }
.pc .hs-list-title {
      font-size: 0.84rem;
      font-weight: 700;
      color: var(--text-white);
      display: flex;
      justify-content: space-between;
    }
.pc .hs-card {
      background: var(--bg-trello-card);
      border: 1px solid rgba(255, 255, 255, 0.07);
      border-radius: 10px;
      padding: 12px;
      display: flex;
      flex-direction: column;
      gap: 8px;
    }
.pc .hs-card.paused-preview {
      border-style: dashed;
      border-color: rgba(96, 165, 250, 0.45);
      background: rgba(29, 78, 216, 0.1);
    }
.pc .archived-chip {
      display: inline-flex;
      align-items: center;
      gap: 7px;
      padding: 5px 12px;
      border-radius: var(--radius-pill);
      background: rgba(251, 191, 36, 0.12);
      border: 1px solid rgba(251, 191, 36, 0.35);
      color: var(--amber-light);
      font-size: 0.76rem;
      font-weight: 700;
    }
.pc .trust-strip {
      font-size: 0.74rem;
      font-weight: 700;
      letter-spacing: 0.08em;
      text-transform: uppercase;
      color: var(--text-dim);
      margin-top: 12px;
    }
.pc .clock-bar {
      display: flex;
      align-items: center;
      justify-content: space-between;
      flex-wrap: wrap;
      gap: 12px;
      padding: 12px 16px;
      border-radius: var(--radius-md);
      background: rgba(10, 22, 22, 0.88);
      border: 1px solid rgba(45, 212, 191, 0.24);
      margin: 26px 0 16px;
    }
.pc .clock-readout {
      display: inline-flex;
      align-items: center;
      gap: 8px;
      font-size: 0.86rem;
      font-weight: 700;
      color: var(--teal);
    }
.pc .clock-btns {
      display: flex;
      flex-wrap: wrap;
      gap: 7px;
    }
.pc .clock-btn {
      padding: 6px 11px;
      border-radius: 8px;
      border: 1px solid rgba(45, 212, 191, 0.24);
      background: rgba(45, 212, 191, 0.08);
      color: #ccfbf1;
      font-size: 0.76rem;
      font-weight: 700;
      cursor: pointer;
      transition: all var(--transition);
    }
.pc .clock-btn:hover {
      background: rgba(45, 212, 191, 0.2);
      border-color: var(--teal);
    }
.pc .clock-btn.reset {
      border-color: rgba(251, 191, 36, 0.35);
      background: rgba(251, 191, 36, 0.08);
      color: var(--amber-light);
    }
.pc .demo-frame {
      position: relative;
      border-radius: 18px;
      border: 1px solid rgba(45, 212, 191, 0.25);
      background:
        radial-gradient(ellipse 65% 60% at 80% 10%, rgba(15, 157, 158, 0.14), transparent 60%),
        linear-gradient(145deg, #24121b 0%, #161420 55%, #0e171b 100%);
      overflow: hidden;
      box-shadow: 0 30px 75px rgba(0, 0, 0, 0.72);
    }
.pc .demo-board-header {
      display: flex;
      align-items: center;
      justify-content: space-between;
      flex-wrap: wrap;
      gap: 12px;
      padding: 14px 20px;
      background: rgba(6, 10, 14, 0.76);
      border-bottom: 1px solid rgba(255, 255, 255, 0.08);
    }
.pc .demo-board-title {
      display: flex;
      align-items: center;
      gap: 12px;
      font-size: 0.96rem;
      font-weight: 800;
    }
.pc .board-counter-pill {
      font-size: 0.74rem;
      font-weight: 600;
      padding: 4px 10px;
      border-radius: var(--radius-pill);
      background: rgba(255, 255, 255, 0.07);
      color: var(--text-slate);
    }
.pc .demo-lists-wrap {
      padding: 20px;
      display: grid;
      grid-template-columns: 1fr 1fr;
      gap: 18px;
      min-height: 330px;
      align-items: start;
    }
.pc .trello-list {
      background: rgba(16, 22, 26, 0.94);
      border: 1px solid rgba(255, 255, 255, 0.08);
      border-radius: 14px;
      padding: 13px;
      display: flex;
      flex-direction: column;
      gap: 10px;
    }
.pc .tl-head {
      display: flex;
      justify-content: space-between;
      align-items: center;
      font-size: 0.86rem;
      font-weight: 700;
      padding: 0 3px 2px;
    }
.pc .trello-card {
      text-align: left;
      width: 100%;
      background: var(--bg-trello-card);
      border: 1px solid rgba(255, 255, 255, 0.08);
      border-radius: 10px;
      padding: 12px 13px;
      cursor: pointer;
      display: flex;
      flex-direction: column;
      gap: 7px;
      transition: border-color var(--transition), transform var(--transition);
    }
.pc .trello-card:hover {
      border-color: rgba(45, 212, 191, 0.45);
      transform: translateY(-1px);
    }
.pc .tc-title {
      font-size: 0.88rem;
      font-weight: 600;
      color: var(--text-white);
    }
.pc .tc-meta {
      display: flex;
      align-items: center;
      justify-content: space-between;
      font-size: 0.72rem;
      color: var(--text-slate);
    }
.pc .empty-list-msg {
      padding: 18px 12px;
      border-radius: 10px;
      border: 1px dashed rgba(255, 255, 255, 0.12);
      text-align: center;
      font-size: 0.8rem;
      color: var(--text-dim);
    }
.pc .archive-drawer {
      position: absolute;
      top: 0;
      right: 0;
      bottom: 0;
      width: 340px;
      max-width: 92%;
      background: #10161b;
      border-left: 1px solid rgba(45, 212, 191, 0.28);
      box-shadow: -20px 0 50px rgba(0, 0, 0, 0.75);
      transform: translateX(100%);
      transition: transform 0.26s cubic-bezier(0.22, 1, 0.36, 1);
      display: flex;
      flex-direction: column;
      z-index: 25;
    }
.pc .archive-drawer.open {
      transform: translateX(0);
    }
.pc .ad-head {
      display: flex;
      align-items: center;
      justify-content: space-between;
      padding: 14px 16px;
      border-bottom: 1px solid rgba(255, 255, 255, 0.08);
      font-weight: 700;
      font-size: 0.92rem;
    }
.pc .ad-search {
      margin: 12px 14px 8px;
      padding: 8px 11px;
      border-radius: 8px;
      border: 1px solid rgba(255, 255, 255, 0.14);
      background: #080d11;
      color: var(--text-white);
      font-size: 0.82rem;
      outline: none;
    }
.pc .ad-search:focus { border-color: var(--teal); }
.pc .ad-list {
      padding: 6px 14px 16px;
      overflow-y: auto;
      display: flex;
      flex-direction: column;
      gap: 10px;
      flex: 1;
    }
.pc .ad-card {
      background: #182026;
      border: 1px solid rgba(255, 255, 255, 0.09);
      border-radius: 10px;
      padding: 12px;
      display: flex;
      flex-direction: column;
      gap: 8px;
    }
.pc .demo-footer-strip {
      margin-top: 16px;
      display: flex;
      align-items: center;
      justify-content: space-between;
      flex-wrap: wrap;
      gap: 12px;
      padding: 14px 20px;
      border-radius: var(--radius-md);
      background: rgba(10, 22, 22, 0.8);
      border: 1px solid var(--border-subtle);
      font-size: 0.9rem;
      color: var(--text-slate);
    }
.pc .ba-grid {
      display: grid;
      grid-template-columns: 1fr 1fr;
      gap: 20px;
      margin-top: 32px;
    }
.pc .ba-card { padding: 26px; border-radius: var(--radius-lg); }
.pc .ba-card.before {
      background: rgba(24, 14, 16, 0.72);
      border: 1px solid rgba(248, 113, 113, 0.25);
    }
.pc .ba-card.after {
      background: linear-gradient(145deg, rgba(10, 26, 26, 0.85), rgba(16, 24, 22, 0.85));
      border: 1px solid rgba(45, 212, 191, 0.35);
    }
.pc .ba-list {
      list-style: none;
      display: flex;
      flex-direction: column;
      gap: 11px;
      margin-top: 14px;
      font-size: 0.92rem;
      color: #cbd5e1;
    }
.pc .bento-grid {
      display: grid;
      grid-template-columns: repeat(3, 1fr);
      gap: 18px;
      margin-top: 36px;
    }
.pc .bento-card {
      padding: 24px;
      display: flex;
      flex-direction: column;
      gap: 12px;
    }
.pc .bento-icon {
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
.pc .bento-icon.amber {
      background: rgba(251, 191, 36, 0.12);
      border-color: rgba(251, 191, 36, 0.34);
      color: var(--amber);
    }
.pc .bento-card h3 { font-size: 1.12rem; font-weight: 700; }
.pc .bento-card p { font-size: 0.88rem; color: var(--text-slate); }
.pc .preset-chips {
      display: flex;
      flex-wrap: wrap;
      gap: 6px;
      margin-top: auto;
    }
.pc .p-chip {
      font-size: 0.7rem;
      font-weight: 600;
      font-family: var(--font-mono);
      padding: 4px 8px;
      border-radius: 6px;
      background: rgba(4, 10, 10, 0.75);
      border: 1px solid rgba(45, 212, 191, 0.18);
      color: #cbd5e1;
    }
.pc .mini-cal {
      margin-top: auto;
      background: #0c1317;
      border: 1px solid rgba(255, 255, 255, 0.1);
      border-radius: 10px;
      padding: 10px;
      font-size: 0.7rem;
    }
.pc .mini-cal-grid {
      display: grid;
      grid-template-columns: repeat(7, 1fr);
      gap: 4px;
      text-align: center;
      margin-top: 6px;
      color: var(--text-slate);
    }
.pc .mini-cal-grid .sel {
      background: var(--blue-soft);
      color: #ffffff;
      border-radius: 4px;
      font-weight: 800;
    }
.pc .steps-grid {
      display: grid;
      grid-template-columns: repeat(4, 1fr);
      gap: 16px;
      margin-top: 34px;
    }
.pc .step-card { padding: 22px; }
.pc .step-num {
      font-size: 1.5rem;
      font-weight: 800;
      font-family: var(--font-mono);
      color: var(--amber);
      margin-bottom: 10px;
    }
.pc .step-card h3 { font-size: 1rem; font-weight: 700; margin-bottom: 6px; }
.pc .step-card p { font-size: 0.86rem; color: var(--text-slate); }
.pc .uc-tabs {
      display: flex;
      flex-wrap: wrap;
      gap: 8px;
      margin: 26px 0 18px;
    }
.pc .uc-tab {
      padding: 9px 18px;
      border-radius: var(--radius-pill);
      background: rgba(10, 22, 22, 0.85);
      border: 1px solid var(--border-subtle);
      color: var(--text-slate);
      font-size: 0.86rem;
      font-weight: 600;
      cursor: pointer;
      transition: all var(--transition);
    }
.pc .uc-tab.active {
      background: linear-gradient(135deg, #2dd4bf, #14b8a6);
      color: #041414;
      border-color: transparent;
    }
.pc .uc-panel {
      padding: 28px;
      display: grid;
      grid-template-columns: 1.1fr 0.9fr;
      gap: 24px;
      align-items: start;
    }
.pc .uc-list {
      list-style: none;
      display: flex;
      flex-direction: column;
      gap: 10px;
      font-size: 0.92rem;
      color: #cbd5e1;
    }
.pc .faq-list {
      max-width: 820px;
      margin: 34px auto 0;
      display: flex;
      flex-direction: column;
      gap: 12px;
    }
.pc .faq-item {
      border-radius: var(--radius-md);
      background: var(--bg-surface);
      border: 1px solid var(--border-subtle);
      overflow: hidden;
    }
.pc .faq-q {
      width: 100%;
      padding: 18px 22px;
      background: transparent;
      border: none;
      display: flex;
      align-items: center;
      justify-content: space-between;
      gap: 16px;
      text-align: left;
      font-size: 0.96rem;
      font-weight: 600;
      color: var(--text-white);
      cursor: pointer;
    }
.pc .faq-chev {
      color: var(--teal);
      transition: transform var(--transition);
      flex-shrink: 0;
    }
.pc .faq-item.open .faq-chev { transform: rotate(180deg); }
.pc .faq-a {
      display: none;
      padding: 0 22px 18px;
      font-size: 0.9rem;
      color: var(--text-slate);
      line-height: 1.65;
    }
.pc .faq-item.open .faq-a { display: block; }
.pc .cta-banner {
      padding: 58px 32px;
      border-radius: var(--radius-xl);
      text-align: center;
      background:
        radial-gradient(ellipse 68% 80% at 30% 0%, rgba(45, 212, 191, 0.2), transparent 70%),
        radial-gradient(ellipse 60% 70% at 75% 10%, rgba(251, 191, 36, 0.12), transparent 70%),
        linear-gradient(180deg, rgba(10, 22, 22, 0.94), rgba(5, 12, 12, 0.98));
      border: 1px solid rgba(45, 212, 191, 0.34);
      box-shadow: 0 26px 70px rgba(0, 0, 0, 0.7);
    }
.pc .cta-banner h2 {
      font-size: clamp(1.9rem, 3.8vw, 2.8rem);
      font-weight: 800;
      letter-spacing: -0.03em;
      margin-bottom: 12px;
    }
.pc .cta-banner p {
      color: var(--text-slate);
      max-width: 560px;
      margin: 0 auto 26px;
      font-size: 1.02rem;
    }
.pc .footer {
      border-top: 1px solid rgba(45, 212, 191, 0.14);
      background: #030606;
      padding: 56px 0 32px;
    }
.pc .footer-grid {
      display: grid;
      grid-template-columns: 1fr 2fr;
      gap: 40px;
      padding-bottom: 30px;
      border-bottom: 1px solid rgba(255, 255, 255, 0.06);
      margin-bottom: 22px;
    }
.pc .suite-label {
      font-size: 0.72rem;
      font-weight: 700;
      letter-spacing: 0.12em;
      text-transform: uppercase;
      color: var(--text-dim);
      margin-bottom: 14px;
    }
.pc .suite-cols {
      display: grid;
      grid-template-columns: repeat(3, 1fr);
      gap: 10px 16px;
    }
.pc .suite-link {
      font-size: 0.85rem;
      font-weight: 500;
      color: var(--text-slate);
      transition: color var(--transition);
      display: inline-flex;
      align-items: center;
      gap: 6px;
    }
.pc .suite-link:hover { color: var(--teal); }
.pc .suite-link.current {
      color: var(--teal);
      font-weight: 700;
    }
.pc .current-tag {
      font-size: 0.64rem;
      padding: 1px 6px;
      border-radius: var(--radius-pill);
      background: rgba(45, 212, 191, 0.16);
      color: var(--teal);
    }
.pc .footer-bottom {
      display: flex;
      justify-content: space-between;
      align-items: center;
      flex-wrap: wrap;
      gap: 12px;
      font-size: 0.8rem;
      color: var(--text-dim);
    }
.pc .modal-backdrop {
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
.pc .modal-backdrop.open { display: flex; }
.pc .modal-box {
      width: 100%;
      max-width: 720px;
      max-height: 90vh;
      overflow-y: auto;
      background: var(--bg-trello-modal);
      border: 1px solid rgba(45, 212, 191, 0.28);
      border-radius: var(--radius-lg);
      position: relative;
      box-shadow: 0 32px 84px rgba(0, 0, 0, 0.85);
    }
.pc .modal-box.small {
      max-width: 470px;
      padding: 26px;
      background: var(--bg-surface-solid);
    }
.pc .modal-close {
      position: absolute;
      top: 14px;
      right: 14px;
      width: 34px;
      height: 34px;
      border-radius: 50%;
      background: rgba(255, 255, 255, 0.06);
      border: 1px solid rgba(255, 255, 255, 0.14);
      color: var(--text-white);
      cursor: pointer;
      z-index: 10;
    }
.pc .archived-banner {
      padding: 10px 20px;
      background: rgba(251, 191, 36, 0.12);
      border-bottom: 1px solid rgba(251, 191, 36, 0.3);
      color: var(--amber-light);
      font-size: 0.82rem;
      font-weight: 600;
      display: flex;
      align-items: center;
      gap: 8px;
    }
.pc .cb-grid {
      display: grid;
      grid-template-columns: 1.25fr 0.85fr;
    }
.pc .cb-left {
      padding: 22px;
      border-right: 1px solid rgba(255, 255, 255, 0.08);
      display: flex;
      flex-direction: column;
      gap: 18px;
    }
.pc .cb-right {
      padding: 22px;
      background: #11161a;
      display: flex;
      flex-direction: column;
      gap: 12px;
    }
.pc .cb-section-label {
      font-size: 0.72rem;
      font-weight: 700;
      text-transform: uppercase;
      letter-spacing: 0.09em;
      color: var(--text-slate);
      margin-bottom: 8px;
    }
.pc .paused-until-card {
      background: rgba(29, 78, 216, 0.12);
      border: 1px solid rgba(96, 165, 250, 0.36);
      border-radius: 12px;
      padding: 14px;
      display: flex;
      flex-direction: column;
      gap: 10px;
    }
.pc .pause-popover {
      margin-top: 10px;
      background: #0d1318;
      border: 1px solid rgba(45, 212, 191, 0.32);
      border-radius: 12px;
      padding: 14px;
    }
.pc .preset-grid {
      display: grid;
      grid-template-columns: 1fr 1fr;
      gap: 6px;
      margin: 10px 0;
    }
.pc .preset-opt {
      text-align: left;
      padding: 8px 10px;
      border-radius: 7px;
      border: 1px solid rgba(255, 255, 255, 0.09);
      background: rgba(255, 255, 255, 0.03);
      color: #e2e8f0;
      font-size: 0.79rem;
      font-weight: 600;
      cursor: pointer;
      transition: all 0.15s ease;
    }
.pc .preset-opt:hover {
      border-color: var(--teal);
      background: rgba(45, 212, 191, 0.12);
      color: var(--teal);
    }
.pc .cal-picker {
      display: flex;
      flex-direction: column;
      gap: 10px;
    }
.pc .cal-head {
      display: flex;
      align-items: center;
      justify-content: space-between;
      font-size: 0.84rem;
      font-weight: 700;
    }
.pc .cal-nav-btn {
      width: 26px;
      height: 26px;
      border-radius: 6px;
      border: 1px solid rgba(255, 255, 255, 0.14);
      background: rgba(255, 255, 255, 0.05);
      color: var(--text-white);
      cursor: pointer;
    }
.pc .cal-days-grid {
      display: grid;
      grid-template-columns: repeat(7, 1fr);
      gap: 4px;
      text-align: center;
      font-size: 0.74rem;
    }
.pc .cal-day-lbl {
      color: var(--text-dim);
      font-size: 0.65rem;
      font-weight: 700;
      padding-bottom: 4px;
    }
.pc .cal-day-btn {
      padding: 6px 0;
      border-radius: 6px;
      border: 1px solid transparent;
      background: transparent;
      color: #cbd5e1;
      cursor: pointer;
    }
.pc .cal-day-btn:hover { background: rgba(255, 255, 255, 0.08); }
.pc .cal-day-btn.selected {
      background: var(--blue-soft);
      color: #ffffff;
      font-weight: 800;
    }
.pc .dt-inputs {
      display: grid;
      grid-template-columns: 1fr 1fr;
      gap: 8px;
    }
.pc .dt-input {
      background: #070b0f;
      border: 1px solid rgba(255, 255, 255, 0.14);
      border-radius: 7px;
      padding: 7px 9px;
      font-size: 0.78rem;
      color: var(--text-white);
      font-family: var(--font-mono);
    }
.pc .activity-list {
      display: flex;
      flex-direction: column;
      gap: 9px;
      max-height: 300px;
      overflow-y: auto;
    }
.pc .act-item {
      padding: 9px 11px;
      border-radius: 8px;
      background: rgba(255, 255, 255, 0.03);
      border: 1px solid rgba(255, 255, 255, 0.06);
      font-size: 0.78rem;
      color: #cbd5e1;
    }
.pc .act-time {
      font-size: 0.68rem;
      color: var(--text-dim);
      font-family: var(--font-mono);
      margin-top: 3px;
    }
.pc .install-steps {
      list-style: none;
      display: flex;
      flex-direction: column;
      gap: 14px;
      margin: 20px 0 24px;
    }
.pc .install-steps li {
      display: flex;
      gap: 12px;
      align-items: flex-start;
      font-size: 0.9rem;
      color: #cbd5e1;
    }
.pc .step-badge {
      width: 24px;
      height: 24px;
      border-radius: 50%;
      background: rgba(45, 212, 191, 0.18);
      color: var(--teal);
      font-weight: 800;
      font-size: 0.76rem;
      display: inline-flex;
      align-items: center;
      justify-content: center;
      flex-shrink: 0;
    }
.pc .toast-stack {
      position: fixed;
      right: 20px;
      bottom: 20px;
      z-index: 350;
      display: flex;
      flex-direction: column;
      gap: 8px;
      pointer-events: none;
    }
.pc .toast-item {
      background: #0a1f1e;
      border: 1px solid var(--teal);
      color: var(--text-white);
      padding: 11px 16px;
      border-radius: 10px;
      font-size: 0.84rem;
      font-weight: 600;
      box-shadow: 0 12px 30px rgba(0, 0, 0, 0.65);
      animation: pc-toastIn 0.22s ease;
    }
.pc .toast-item.amber { border-color: var(--amber); }
@keyframes pc-toastIn {
      from { opacity: 0; transform: translateY(10px); }
      to { opacity: 1; transform: translateY(0); }
    }
@media (max-width: 960px) {
.pc .nav-links, .pc .nav-cta-desktop { display: none; }
.pc .hamburger { display: inline-flex; }
.pc .bento-grid { grid-template-columns: repeat(2, 1fr); }
.pc .steps-grid { grid-template-columns: repeat(2, 1fr); }
.pc .footer-grid { grid-template-columns: 1fr; }
.pc .cb-grid { grid-template-columns: 1fr; }
.pc .cb-left { border-right: none; border-bottom: 1px solid rgba(255, 255, 255, 0.08); }
}
@media (max-width: 640px) {
.pc .section { padding: 62px 0; }
.pc .hs-grid, .pc .demo-lists-wrap, .pc .ba-grid, .pc .bento-grid, .pc .steps-grid, .pc .uc-panel {
        grid-template-columns: 1fr;
      }
.pc .suite-cols { grid-template-columns: repeat(2, 1fr); }
.pc .hero-actions .btn { width: 100%; }
.pc .preset-grid, .pc .dt-inputs { grid-template-columns: 1fr; }
}
/* keep the background layers visible inside LandingLayout */
.pc .bg-grid, .pc .bg-glow { z-index: 0; }
.pc main { position: relative; z-index: 1; }
`;
