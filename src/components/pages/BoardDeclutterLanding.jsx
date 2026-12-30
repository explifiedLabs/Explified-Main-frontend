import React, { useEffect, useRef } from "react";

/* Ported from board_declutter_by_explified_trello_power_up_landing_page.html. The markup and script are the original ones;
   all CSS is scoped under .bdc. Navbar and Footer come from LandingLayout. */
export default function BoardDeclutterLanding() {
  const host = useRef(null);

  useEffect(() => {
    document.title = 'Board Declutter by Explified — Keep Your Trello Boards Clean, Organized & Clutter-Free';
    let meta = document.querySelector('meta[name="description"]');
    if (!meta) {
      meta = document.createElement("meta");
      meta.name = "description";
      document.head.appendChild(meta);
    }
    meta.content = 'Board Declutter by Explified — Keep Your Trello Boards Clean, Organized & Clutter-Free';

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
    <div className="bdc">
      <style>{CSS}</style>
      <div ref={host} />
    </div>
  );
}

const MARKUP = String.raw`<div class="bg-grid-layer" aria-hidden="true"></div>
  <div class="bg-glow-top" aria-hidden="true"></div>

  <!-- ========================================================================
       1. STICKY GLASSMORPHIC NAVBAR
       ======================================================================== -->
  

  <main>
    <!-- ======================================================================
         2. HERO SECTION
         ====================================================================== -->
    <section class="hero">
      <div class="container">
        <div class="hero-badge">
          <svg width="20" height="20" viewBox="0 0 64 64" fill="none" aria-hidden="true">
            <circle cx="32" cy="32" r="30" fill="#10c4b5" />
            <rect x="33" y="10" width="6" height="28" rx="3" transform="rotate(32 33 10)" fill="#facc15" />
            <path d="M18 35L35 45L29 53C26 55 15 48 13 43L18 35Z" fill="#f8fafc" />
            <rect x="19" y="31" width="20" height="6" rx="2.5" transform="rotate(32 19 31)" fill="#f59e0b" />
            <path d="M18 16L20 21L25 23L20 25L18 30L16 25L11 23L16 21L18 16Z" fill="#ffffff" />
            <path d="M47 36L48.5 39.5L52 41L48.5 42.5L47 46L45.5 42.5L42 41L45.5 39.5L47 36Z" fill="#ffffff" />
          </svg>
          <span>Made by Explified • Board Declutter V2 • Board Utilities &amp; Project Management</span>
        </div>

        <h1 class="hero-title">
          Keep your Trello boards clean,
          <span class="slate">organized &amp;</span>
          <span class="highlight">clutter-free.</span>
        </h1>

        <p class="hero-subtitle">
          Board Declutter identifies aging cards, surfaces stale and unassigned tasks, and lets you bulk-clean your boards with a safe preview-before-apply workflow and a live Board Health Score.
        </p>

        <div class="hero-ctas">
          <a
            href="https://trello.com/power-ups/6a32b65f7ad909cb78a7473c"
            target="_blank"
            rel="noopener noreferrer"
            class="btn btn-primary"
          >
            Add Power-Up to Trello <span aria-hidden="true">→</span>
          </a>
          <a href="#demo" class="btn btn-secondary">
            Try Interactive V2 Demo
          </a>
          <button type="button" class="btn btn-ghost open-install-modal">
            Quick Install Guide
          </button>
        </div>

        <div class="trust-pills" aria-label="Core Capabilities">
          <span class="trust-pill"><span class="trust-dot"></span>Card Aging &amp; Custom Thresholds</span>
          <span class="trust-pill"><span class="trust-dot"></span>5 Bulk Cleanup Actions</span>
          <span class="trust-pill"><span class="trust-dot"></span>Safe Preview Before Apply</span>
          <span class="trust-pill"><span class="trust-dot"></span>Live Board Health Score</span>
        </div>
      </div>
    </section>

    <!-- ======================================================================
         3. INTERACTIVE BOARD DECLUTTER V2 LIVE DEMO (#demo)
         ====================================================================== -->
    <section id="demo" style="padding-top: 24px;">
      <div class="container">
        <div class="eyebrow">Interactive V2 Demo</div>
        <h2 class="section-title">
          Scan, preview, and clean up <span class="muted">in 3 guided steps.</span>
        </h2>
        <p class="section-subtitle">
          Adjust the Custom Age Threshold below to see stale counts recalculate live, pick a tracking view, select cards, preview your exact diff, and watch your Board Health Score climb.
        </p>

        <div class="v2-modal">
          <!-- Top Bar -->
          <div class="v2-topbar">
            <div class="v2-title-wrap">
              <svg width="24" height="24" viewBox="0 0 64 64" fill="none" aria-hidden="true">
                <circle cx="32" cy="32" r="30" fill="#10c4b5" />
                <rect x="33" y="10" width="6" height="28" rx="3" transform="rotate(32 33 10)" fill="#facc15" />
                <path d="M18 35L35 45L29 53C26 55 15 48 13 43L18 35Z" fill="#f8fafc" />
                <rect x="19" y="31" width="20" height="6" rx="2.5" transform="rotate(32 19 31)" fill="#f59e0b" />
              </svg>
              <span>Board Declutter V2 ✨</span>
            </div>

            <div class="v2-controls-right">
              <div class="threshold-group" role="group" aria-label="Custom Age Threshold">
                <span class="threshold-label">Stale Threshold:</span>
                <button type="button" class="thresh-btn" data-days="7">7 days</button>
                <button type="button" class="thresh-btn active" data-days="14">14 days</button>
                <button type="button" class="thresh-btn" data-days="30">30 days</button>
              </div>
              <button type="button" id="resetDemoBtn" class="reset-btn">↻ Reset Demo</button>
            </div>
          </div>

          <!-- Wizard Stepper -->
          <div class="v2-stepper" id="v2Stepper">
            <div class="step-chip active" data-step="1">
              <span class="step-circle">1</span>
              <span>Choose what to track</span>
            </div>
            <div class="step-line"></div>
            <div class="step-chip" data-step="2">
              <span class="step-circle">2</span>
              <span>Get insights</span>
            </div>
            <div class="step-line"></div>
            <div class="step-chip" data-step="3">
              <span class="step-circle">3</span>
              <span>Take action</span>
            </div>
          </div>

          <!-- Dynamic Wizard Body -->
          <div id="v2Body" class="v2-body"></div>

          <!-- Dynamic Wizard Footer -->
          <div id="v2Footer" class="v2-footer"></div>
        </div>
      </div>
    </section>

    <!-- ======================================================================
         4. WHY BOARD DECLUTTER? (BEFORE VS AFTER)
         ====================================================================== -->
    <section>
      <div class="container">
        <div class="eyebrow">Why Board Declutter?</div>
        <h2 class="section-title">
          Cluttered boards slow teams down <span class="muted">— clean boards ship faster.</span>
        </h2>

        <div class="compare-grid">
          <div class="compare-card">
            <span style="font-size:0.78rem;font-weight:700;text-transform:uppercase;letter-spacing:0.1em;color:#f87171;">✕ Overgrown, Cluttered Board</span>
            <h3 style="font-size:1.3rem;font-weight:700;margin-top:8px;">Hidden bottlenecks &amp; wasted audits</h3>
            <ul class="compare-list">
              <li>• Outdated cards sit untouched for weeks or months across lists.</li>
              <li>• Overdue and unassigned tasks get buried under active work.</li>
              <li>• Teams waste hours manually opening old cards to check status.</li>
              <li>• Large project boards become overwhelming and hard to trust.</li>
            </ul>
          </div>

          <div class="compare-card clean">
            <span style="font-size:0.78rem;font-weight:700;text-transform:uppercase;letter-spacing:0.1em;color:var(--accent-teal);">✓ With Board Declutter V2</span>
            <h3 style="font-size:1.3rem;font-weight:700;margin-top:8px;">Instant clarity &amp; safe bulk cleanup</h3>
            <ul class="compare-list">
              <li>• Color-coded card aging highlights stale tasks at a glance.</li>
              <li>• Pre-built views surface overdue, unassigned, and aging cards instantly.</li>
              <li>• Bulk archive, assign, label, reschedule, or move with a live diff preview.</li>
              <li>• Track your Board Health Score climb after every cleanup session.</li>
            </ul>
          </div>
        </div>
      </div>
    </section>

    <!-- ======================================================================
         5. 6 KEY FEATURES BENTO GRID (#features)
         ====================================================================== -->
    <section id="features">
      <div class="container">
        <div class="eyebrow">Key Features</div>
        <h2 class="section-title">
          Six ways Board Declutter <span class="muted">keeps workflows sharp.</span>
        </h2>

        <div class="bento-grid">
          <div class="card bento-card span-4">
            <div>
              <div class="feature-icon" aria-hidden="true">
                <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                  <circle cx="12" cy="12" r="10" />
                  <polyline points="12 6 12 12 16 14" />
                </svg>
              </div>
              <h3>1. Card Aging</h3>
              <p>Understand how long your Trello cards have been around and spot tasks that may have become outdated.</p>
            </div>
          </div>

          <div class="card bento-card span-4">
            <div>
              <div class="feature-icon" aria-hidden="true">
                <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                  <path d="M1 12s4-8 11-8 11 8 11 8-4 8-11 8-11-8-11-8z" />
                  <circle cx="12" cy="12" r="3" />
                </svg>
              </div>
              <h3>2. Visual Indicators</h3>
              <p>Distinguish aging cards from active tasks instantly through color-based highlighting without opening every card.</p>
            </div>
          </div>

          <div class="card bento-card span-4">
            <div>
              <div class="feature-icon" aria-hidden="true">
                <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                  <line x1="4" y1="21" x2="4" y2="14" />
                  <line x1="4" y1="10" x2="4" y2="3" />
                  <line x1="12" y1="21" x2="12" y2="12" />
                  <line x1="12" y1="8" x2="12" y2="3" />
                  <line x1="20" y1="21" x2="20" y2="16" />
                  <line x1="20" y1="12" x2="20" y2="3" />
                </svg>
              </div>
              <h3>3. Custom Age Threshold</h3>
              <p>Configure 7, 14, or 30+ day age limits to match your exact sprint cadence and project timelines.</p>
            </div>
          </div>

          <div class="card bento-card span-4">
            <div>
              <div class="feature-icon" aria-hidden="true">
                <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                  <circle cx="11" cy="11" r="8" />
                  <line x1="21" y1="21" x2="16.65" y2="16.65" />
                </svg>
              </div>
              <h3>4. Identify Outdated Cards</h3>
              <p>Automatically surface stale, overdue, and unassigned tasks so nothing important slips through the cracks.</p>
            </div>
          </div>

          <div class="card bento-card span-4">
            <div>
              <div class="feature-icon" aria-hidden="true">
                <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                  <polyline points="21 8 21 21 3 21 3 8" />
                  <rect x="1" y="3" width="22" height="5" />
                  <line x1="10" y1="12" x2="14" y2="12" />
                </svg>
              </div>
              <h3>5. Better Board Organization</h3>
              <p>Bulk archive, move, label, assign, or reschedule cards safely with a clear preview-before-apply diff.</p>
            </div>
          </div>

          <div class="card bento-card span-4">
            <div>
              <div class="feature-icon" aria-hidden="true">
                <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                  <polyline points="23 6 13.5 15.5 8.5 10.5 1 18" />
                  <polyline points="17 6 23 6 23 12" />
                </svg>
              </div>
              <h3>6. Improved Productivity</h3>
              <p>Spend less time auditing huge boards and watch your Board Health Score improve with every cleanup.</p>
            </div>
            <div>
              <a
                href="https://trello.com/power-ups/6a32b65f7ad909cb78a7473c"
                target="_blank"
                rel="noopener noreferrer"
                class="btn btn-primary btn-sm"
              >
                Add to Trello →
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>

    <!-- ======================================================================
         6. HOW IT WORKS (3-STEP GUIDED FLOW)
         ====================================================================== -->
    <section id="how-it-works">
      <div class="container">
        <div class="eyebrow">How It Works</div>
        <h2 class="section-title">
          Clean up any Trello board <span class="muted">in 3 guided steps.</span>
        </h2>
        <p class="section-subtitle">
          Add Board Declutter from the
          <a
            href="https://trello.com/power-ups/6a32b65f7ad909cb78a7473c"
            target="_blank"
            rel="noopener noreferrer"
            class="inline-link"
          >
            Trello Power-Up Directory
          </a>
          and run your first board scan in seconds.
        </p>

        <div class="steps-grid">
          <div class="card step-card">
            <div class="step-num">01</div>
            <h3>Choose What to Track</h3>
            <p>Start with pre-built views like Stale cards, Overdue, or Unassigned—or set your custom age threshold.</p>
          </div>
          <div class="card step-card">
            <div class="step-num">02</div>
            <h3>Get Instant Insights</h3>
            <p>Filter, search, and select aging or forgotten cards from a clean insights dashboard.</p>
          </div>
          <div class="card step-card">
            <div class="step-num">03</div>
            <h3>Preview &amp; Clean Up</h3>
            <p>Review exact Before → After changes, bulk-apply actions safely, and boost your Board Health Score.</p>
          </div>
        </div>
      </div>
    </section>

    <!-- ======================================================================
         7. HOW BOARD DECLUTTER HELPS YOU (INDIVIDUALS / TEAMS SWITCHER)
         ====================================================================== -->
    <section id="for-teams">
      <div class="container">
        <div class="eyebrow">How Board Declutter Helps You</div>
        <h2 class="section-title">
          Simple for personal boards. <span class="muted">Powerful for teams.</span>
        </h2>

        <div class="audience-tabs" role="tablist" aria-label="Audience Switcher">
          <button type="button" class="aud-tab active" data-aud="individuals" role="tab" aria-selected="true">For Individuals</button>
          <button type="button" class="aud-tab" data-aud="teams" role="tab" aria-selected="false">For Teams</button>
        </div>

        <div id="audiencePanel" class="card aud-panel"></div>
      </div>
    </section>

    <!-- ======================================================================
         8. FAQ ACCORDION (#faq)
         ====================================================================== -->
    <section id="faq">
      <div class="container">
        <div style="text-align: center;">
          <div class="eyebrow">FAQ</div>
          <h2 class="section-title">
            Frequently asked <span class="muted">questions.</span>
          </h2>
        </div>

        <div class="faq-list">
          <div class="faq-item">
            <button type="button" class="faq-question" aria-expanded="false">
              <span>Is it safe to bulk archive or update cards?</span>
              <span class="faq-icon" aria-hidden="true">+</span>
            </button>
            <div class="faq-answer">
              <div class="faq-answer-inner">
                Yes. Board Declutter V2 always shows a full Preview Changes screen with a Before → After diff before anything is modified. Archived Trello cards can also be restored anytime from Trello's archive.
              </div>
            </div>
          </div>

          <div class="faq-item">
            <button type="button" class="faq-question" aria-expanded="false">
              <span>Can I customize the stale card age threshold?</span>
              <span class="faq-icon" aria-hidden="true">+</span>
            </button>
            <div class="faq-answer">
              <div class="faq-answer-inner">
                Absolutely. You can configure your preferred age threshold—such as 7, 14, or 30+ days—so aging indicators and stale card views align with your sprint cycle.
              </div>
            </div>
          </div>

          <div class="faq-item">
            <button type="button" class="faq-question" aria-expanded="false">
              <span>Does it work on large team boards?</span>
              <span class="faq-icon" aria-hidden="true">+</span>
            </button>
            <div class="faq-answer">
              <div class="faq-answer-inner">
                Yes! Board Declutter is built specifically to tame large, busy Trello boards with fast search, list filtering, and bulk actions that save hours of manual review.
              </div>
            </div>
          </div>

          <div class="faq-item">
            <button type="button" class="faq-question" aria-expanded="false">
              <span>Do I need an external account?</span>
              <span class="faq-icon" aria-hidden="true">+</span>
            </button>
            <div class="faq-answer">
              <div class="faq-answer-inner">
                No external accounts or separate sign-ups are required. Just add Board Declutter to your Trello board and start scanning immediately.
              </div>
            </div>
          </div>

          <div class="faq-item">
            <button type="button" class="faq-question" aria-expanded="false">
              <span>Is it free to try on Trello?</span>
              <span class="faq-icon" aria-hidden="true">+</span>
            </button>
            <div class="faq-answer">
              <div class="faq-answer-inner">
                Yes, you can add Board Declutter directly from the Trello Power-Up Directory and start organizing your boards right away.
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>

    <!-- ======================================================================
         9. FINAL CTA BANNER
         ====================================================================== -->
    <section style="padding-top: 20px;">
      <div class="container">
        <div class="cta-banner">
          <h2>A Cleaner Board. A Clearer Workflow. Better Productivity.</h2>
          <p>
            Spend less time dealing with outdated cards and more time making progress on what really matters.
          </p>
          <div style="display:flex;flex-wrap:wrap;justify-content:center;gap:14px;">
            <a
              href="https://trello.com/power-ups/6a32b65f7ad909cb78a7473c"
              target="_blank"
              rel="noopener noreferrer"
              class="btn btn-primary"
            >
              Add Board Declutter to Trello <span aria-hidden="true">→</span>
            </a>
            <button type="button" class="btn btn-secondary open-install-modal">
              Quick Install Guide
            </button>
          </div>
        </div>
      </div>
    </section>
  </main>

  <!-- ========================================================================
       10. FOOTER (ALL 7 EXPLIFIED TRELLO POWER-UPS WIRED)
       ======================================================================== -->
  

  <!-- ========================================================================
       11. QUICK INSTALL GUIDE MODAL
       ======================================================================== -->
  <div id="installModal" class="modal-backdrop" role="dialog" aria-modal="true" aria-labelledby="installTitle">
    <div class="card modal-box">
      <button type="button" id="closeInstallBtn" class="modal-close" aria-label="Close Modal">✕</button>
      <div style="display:flex;align-items:center;gap:12px;">
        <svg width="40" height="40" viewBox="0 0 64 64" fill="none" aria-hidden="true">
          <circle cx="32" cy="32" r="30" fill="#10c4b5" />
          <rect x="33" y="10" width="6" height="28" rx="3" transform="rotate(32 33 10)" fill="#facc15" />
          <path d="M18 35L35 45L29 53C26 55 15 48 13 43L18 35Z" fill="#f8fafc" />
          <rect x="19" y="31" width="20" height="6" rx="2.5" transform="rotate(32 19 31)" fill="#f59e0b" />
          <path d="M18 16L20 21L25 23L20 25L18 30L16 25L11 23L16 21L18 16Z" fill="#ffffff" />
        </svg>
        <div>
          <h3 id="installTitle" style="font-size:1.15rem;font-weight:700;">Quick Install Guide</h3>
          <p style="font-size:0.82rem;color:var(--text-muted);">Board Declutter V2 by Explified • Trello Power-Up</p>
        </div>
      </div>

      <ol class="modal-steps">
        <li>
          <span class="modal-step-badge">1</span>
          <span>Open the official Board Declutter listing in the Trello Power-Up Directory.</span>
        </li>
        <li>
          <span class="modal-step-badge">2</span>
          <span>Click <strong style="color:#fff;">Add Power-Up</strong> and choose any Trello board you want to declutter.</span>
        </li>
        <li>
          <span class="modal-step-badge">3</span>
          <span>Launch Board Declutter V2, pick a view, preview changes, and clean up safely.</span>
        </li>
      </ol>

      <div class="modal-actions">
        <a
          href="https://trello.com/power-ups/6a32b65f7ad909cb78a7473c"
          target="_blank"
          rel="noopener noreferrer"
          class="btn btn-primary"
        >
          Open Board Declutter in Trello Directory →
        </a>
        <button type="button" id="copyPowerUpBtn" class="btn btn-secondary">
          Copy Power-Up Link
        </button>
      </div>
    </div>
  </div>

  <!-- Toast Notification -->
  <div id="toast" class="toast" role="status" aria-live="polite"></div>

  <!-- ========================================================================
       JAVASCRIPT: INTERACTIVE V2 WIZARD, AUDIENCE SWITCHER, FAQ & MODAL
       ======================================================================== -->`;

function runPage(root) {
  let onKey;
  // Track timers so none keep running after leaving the page
  const timers = [];
  const setTimeout = (fn, ms) => { const id = window.setTimeout(fn, ms); timers.push(id); return id; };
  const setInterval = (fn, ms) => { const id = window.setInterval(fn, ms); timers.push(id); return id; };

      const POWER_UP_URL = 'https://trello.com/power-ups/6a32b65f7ad909cb78a7473c';

      /* ----------------------------------------------------------------------
         1. MOBILE MENU & TOAST
         ---------------------------------------------------------------------- */
      const toastEl = root.querySelector('#toast');
      let toastTimer;
      function showToast(msg) {
        toastEl.textContent = msg;
        toastEl.classList.add('show');
        clearTimeout(toastTimer);
        toastTimer = setTimeout(() => toastEl.classList.remove('show'), 2800);
      }

      /* ----------------------------------------------------------------------
         2. QUICK INSTALL MODAL
         ---------------------------------------------------------------------- */
      const installModal = root.querySelector('#installModal');
      const copyPowerUpBtn = root.querySelector('#copyPowerUpBtn');
      root.querySelectorAll('.open-install-modal').forEach((b) => {
        b.addEventListener('click', () => installModal.classList.add('open'));
      });
      root.querySelector('#closeInstallBtn').addEventListener('click', () => installModal.classList.remove('open'));
      installModal.addEventListener('click', (e) => { if (e.target === installModal) installModal.classList.remove('open'); });
      document.addEventListener("keydown", onKey = (e) => { if (e.key === 'Escape') installModal.classList.remove('open'); });

      copyPowerUpBtn.addEventListener('click', () => {
        const temp = document.createElement('input');
        temp.value = POWER_UP_URL;
        document.body.appendChild(temp);
        temp.select();
        try {
          document.execCommand('copy');
          copyPowerUpBtn.textContent = 'Copied!';
          showToast('Board Declutter Power-Up link copied!');
          setTimeout(() => { copyPowerUpBtn.textContent = 'Copy Power-Up Link'; }, 2000);
        } catch (err) {
          showToast('Link: ' + POWER_UP_URL);
        }
        document.body.removeChild(temp);
      });

      /* ----------------------------------------------------------------------
         3. INTERACTIVE BOARD DECLUTTER V2 LIVE DEMO
         ---------------------------------------------------------------------- */
      function getInitialCards() {
        return [
          { id: 1, name: 'Legacy checkout webhook cleanup', list: 'To Do', ageDays: 42, assignee: null, dueStatus: 'Overdue', label: 'Tech Debt', archived: false },
          { id: 2, name: 'Q2 pricing page copy draft', list: 'This Week', ageDays: 34, assignee: null, dueStatus: 'Overdue', label: 'Marketing', archived: false },
          { id: 3, name: 'Audit unused staging buckets', list: 'To Do', ageDays: 26, assignee: 'Alex', dueStatus: 'None', label: 'Infra', archived: false },
          { id: 4, name: 'Update onboarding screenshots', list: 'In Progress', ageDays: 19, assignee: null, dueStatus: 'Overdue', label: 'Design', archived: false },
          { id: 5, name: 'Vendor contract renewal check', list: 'This Week', ageDays: 16, assignee: 'Maya', dueStatus: 'Due Soon', label: null, archived: false },
          { id: 6, name: 'Mobile nav z-index polish', list: 'In Progress', ageDays: 15, assignee: null, dueStatus: 'Overdue', label: 'Design', archived: false },
          { id: 7, name: 'Weekly analytics sync notes', list: 'This Week', ageDays: 9, assignee: null, dueStatus: 'Due Soon', label: null, archived: false },
          { id: 8, name: 'Release v2.4 changelog', list: 'In Progress', ageDays: 4, assignee: 'Nikhil M.', dueStatus: 'Due Soon', label: 'Release', archived: false }
        ];
      }

      const viewsConfig = [
        { id: 'stale', name: 'Stale cards', desc: 'Identify cards that haven\'t been updated in a while.' },
        { id: 'overdue', name: 'Overdue', desc: 'Keep track of cards that are past their due date.' },
        { id: 'unassigned', name: 'Unassigned', desc: 'Find cards that don\'t have an assignee yet.' },
        { id: 'label', name: 'With a label', desc: 'Organize and track cards with specific labels.' },
        { id: 'dueSoon', name: 'Due this week', desc: 'See all cards that are due within the next 7 days.' },
        { id: 'inList', name: 'In this list', desc: 'Track cards inside the "This Week" list.' }
      ];

      const cleanupActions = [
        { id: 'archive', title: 'Archive cards', desc: 'Move selected cards to archive.', changeType: 'Move to Archive', afterText: () => 'Archived' },
        { id: 'assign', title: 'Assign member', desc: 'Assign Nikhil M. to the selected cards.', changeType: 'Assign Nikhil M.', afterText: () => 'Assigned: Nikhil M.' },
        { id: 'due', title: 'Add or update due date', desc: 'Set due date to Next Friday.', changeType: 'Due: Next Friday', afterText: () => 'Due: Next Friday' },
        { id: 'label', title: 'Add label', desc: 'Add "Needs Review" label to selected cards.', changeType: 'Add Label', afterText: () => 'Label: Needs Review' },
        { id: 'move', title: 'Move to list', desc: 'Move selected cards to "Backlog / Review".', changeType: 'Move List', afterText: () => 'List: Backlog / Review' }
      ];

      let cards = getInitialCards();
      let ageThreshold = 14;
      let wizardStep = '1'; // '1' | '2' | '3A' | '3B' | '3C'
      let selectedViewId = 'stale';
      let selectedCardIds = new Set();
      let selectedActionId = 'archive';
      let searchQuery = '';
      let listFilter = 'All';
      let lastReport = null;

      const v2Body = root.querySelector('#v2Body');
      const v2Footer = root.querySelector('#v2Footer');
      const v2Stepper = root.querySelector('#v2Stepper');

      function activeCards() {
        return cards.filter((c) => !c.archived);
      }

      function filterCardsByView(viewId) {
        const list = activeCards();
        if (viewId === 'stale') return list.filter((c) => c.ageDays >= ageThreshold);
        if (viewId === 'overdue') return list.filter((c) => c.dueStatus === 'Overdue');
        if (viewId === 'unassigned') return list.filter((c) => !c.assignee);
        if (viewId === 'label') return list.filter((c) => !!c.label);
        if (viewId === 'dueSoon') return list.filter((c) => c.dueStatus === 'Due Soon');
        if (viewId === 'inList') return list.filter((c) => c.list === 'This Week');
        return list;
      }

      function calcBoardHealth() {
        const list = activeCards();
        if (!list.length) return 100;
        const stale = list.filter((c) => c.ageDays >= ageThreshold).length;
        const overdue = list.filter((c) => c.dueStatus === 'Overdue').length;
        const unassigned = list.filter((c) => !c.assignee).length;
        const penalty = Math.min(48, stale * 4 + overdue * 4 + unassigned * 2);
        return Math.max(48, Math.min(98, 100 - penalty));
      }

      function updateStepperUI() {
        const num = wizardStep === '1' ? 1 : wizardStep === '2' ? 2 : 3;
        v2Stepper.querySelectorAll('.step-chip').forEach((chip) => {
          const s = Number(chip.dataset.step);
          chip.classList.remove('active', 'done');
          if (s < num || (wizardStep === '3C' && s === 3)) {
            chip.classList.add('done');
            chip.querySelector('.step-circle').textContent = '✓';
          } else if (s === num) {
            chip.classList.add('active');
            chip.querySelector('.step-circle').textContent = String(s);
          } else {
            chip.querySelector('.step-circle').textContent = String(s);
          }
        });
      }

      function renderWizard() {
        updateStepperUI();

        if (wizardStep === '1') {
          renderStep1();
        } else if (wizardStep === '2') {
          renderStep2();
        } else if (wizardStep === '3A') {
          renderStep3A();
        } else if (wizardStep === '3B') {
          renderStep3B();
        } else {
          renderStep3C();
        }
      }

      /* STEP 1: Choose what to track */
      function renderStep1() {
        v2Body.innerHTML = `
          <div style="display:flex;justify-content:space-between;align-items:center;flex-wrap:wrap;gap:10px;">
            <div>
              <h3 style="font-size:1.1rem;font-weight:700;">✨ What would you like to track first?</h3>
              <p style="font-size:0.84rem;color:#94a3b8;">Choose a pre-built view to get started. Stale threshold is currently set to <strong style="color:#5eead4;">${ageThreshold} days</strong>.</p>
            </div>
            <span style="font-size:0.78rem;font-weight:700;color:#6ee7b7;background:rgba(16,185,129,0.12);border:1px solid rgba(16,185,129,0.3);padding:4px 11px;border-radius:99px;">
              Board Health: ${calcBoardHealth()}%
            </span>
          </div>
          <div class="views-grid" id="viewsGrid"></div>
        `;

        const grid = root.querySelector('#viewsGrid');
        viewsConfig.forEach((v) => {
          const count = filterCardsByView(v.id).length;
          const card = document.createElement('div');
          card.className = 'view-card' + (selectedViewId === v.id ? ' selected' : '');
          card.innerHTML = `
            <div>
              <div class="view-card-top">
                <strong style="font-size:0.92rem;color:#f8fafc;">${v.name}</strong>
                <span class="view-count-pill">${count}</span>
              </div>
              <p style="font-size:0.78rem;color:#94a3b8;margin-top:6px;">${v.desc}</p>
            </div>
            <button type="button" class="view-preview-btn">👁 Preview</button>
          `;
          card.addEventListener('click', (e) => {
            selectedViewId = v.id;
            selectedCardIds.clear();
            if (e.target.closest('.view-preview-btn')) {
              wizardStep = '2';
            }
            renderWizard();
          });
          grid.appendChild(card);
        });

        v2Footer.innerHTML = `
          <span style="font-size:0.8rem;color:#94a3b8;">You can change views or age thresholds anytime.</span>
          <button type="button" id="step1NextBtn" class="btn btn-v2-blue">Let's get started →</button>
        `;
        root.querySelector('#step1NextBtn').addEventListener('click', () => {
          selectedCardIds.clear();
          wizardStep = '2';
          renderWizard();
        });
      }

      /* STEP 2: Get insights */
      function renderStep2() {
        const viewObj = viewsConfig.find((v) => v.id === selectedViewId);
        const viewCards = filterCardsByView(selectedViewId);
        const filtered = viewCards.filter((c) => {
          const q = searchQuery.trim().toLowerCase();
          if (q && !c.name.toLowerCase().includes(q)) return false;
          if (listFilter !== 'All' && c.list !== listFilter) return false;
          return true;
        });

        const inProg = viewCards.filter((c) => c.list === 'In Progress').length;
        const todo = viewCards.filter((c) => c.list === 'To Do').length;
        const dueSoon = viewCards.filter((c) => c.dueStatus === 'Due Soon').length;
        const overdue = viewCards.filter((c) => c.dueStatus === 'Overdue').length;

        v2Body.innerHTML = `
          <div style="display:flex;justify-content:space-between;align-items:center;flex-wrap:wrap;gap:10px;">
            <div>
              <h3 style="font-size:1.1rem;font-weight:700;">Insights: ${viewObj.name}</h3>
              <p style="font-size:0.82rem;color:#94a3b8;">${viewObj.desc}</p>
            </div>
            <span style="font-size:0.76rem;color:#5eead4;font-weight:600;">Threshold: ${ageThreshold}d</span>
          </div>

          <div class="kpi-grid">
            <div class="kpi-box"><div class="kpi-val">${viewCards.length}</div><div class="kpi-lbl">Total matching</div></div>
            <div class="kpi-box"><div class="kpi-val" style="color:#34d399;">${inProg}</div><div class="kpi-lbl">In Progress</div></div>
            <div class="kpi-box"><div class="kpi-val" style="color:#93c5fd;">${todo}</div><div class="kpi-lbl">To Do</div></div>
            <div class="kpi-box"><div class="kpi-val" style="color:#fde68a;">${dueSoon}</div><div class="kpi-lbl">Due soon (7d)</div></div>
            <div class="kpi-box"><div class="kpi-val" style="color:#fca5a5;">${overdue}</div><div class="kpi-lbl">Overdue</div></div>
          </div>

          <div class="insights-toolbar">
            <input id="v2Search" type="text" class="v2-input" placeholder="Search cards..." value="${searchQuery}" />
            <select id="v2ListSelect" class="v2-select">
              <option value="All" ${listFilter === 'All' ? 'selected' : ''}>All Lists</option>
              <option value="To Do" ${listFilter === 'To Do' ? 'selected' : ''}>To Do</option>
              <option value="This Week" ${listFilter === 'This Week' ? 'selected' : ''}>This Week</option>
              <option value="In Progress" ${listFilter === 'In Progress' ? 'selected' : ''}>In Progress</option>
              <option value="Backlog / Review" ${listFilter === 'Backlog / Review' ? 'selected' : ''}>Backlog / Review</option>
            </select>
          </div>

          <div class="v2-table-wrap">
            <table class="v2-table">
              <thead>
                <tr>
                  <th style="width:36px;"><input type="checkbox" id="v2SelectAll" aria-label="Select All" /></th>
                  <th>Card Name</th>
                  <th>List</th>
                  <th>Age</th>
                  <th>Assignee</th>
                  <th>Due Status</th>
                </tr>
              </thead>
              <tbody id="v2TableBody"></tbody>
            </table>
          </div>
        `;

        const tbody = root.querySelector('#v2TableBody');
        if (!filtered.length) {
          tbody.innerHTML = '<tr><td colspan="6" style="text-align:center;color:#64748b;padding:18px;">No cards match your filters.</td></tr>';
        } else {
          filtered.forEach((c) => {
            const ageClass = c.ageDays >= ageThreshold ? 'age-stale' : c.ageDays >= Math.floor(ageThreshold * 0.6) ? 'age-aging' : 'age-fresh';
            const tr = document.createElement('tr');
            tr.innerHTML = `
              <td><input type="checkbox" class="v2-row-cb" data-id="${c.id}" ${selectedCardIds.has(c.id) ? 'checked' : ''} aria-label="Select ${c.name}" /></td>
              <td style="font-weight:600;color:#f8fafc;">${c.name}</td>
              <td><span class="list-pill">${c.list}</span></td>
              <td><span class="age-badge ${ageClass}">${c.ageDays}d</span></td>
              <td style="color:${c.assignee ? '#cbd5e1' : '#fca5a5'};">${c.assignee || 'Unassigned'}</td>
              <td style="color:${c.dueStatus === 'Overdue' ? '#fca5a5' : '#94a3b8'};">${c.dueStatus}</td>
            `;
            tbody.appendChild(tr);
          });
        }

        const selectAllCb = root.querySelector('#v2SelectAll');
        selectAllCb.checked = filtered.length > 0 && filtered.every((c) => selectedCardIds.has(c.id));
        selectAllCb.addEventListener('change', () => {
          filtered.forEach((c) => {
            if (selectAllCb.checked) selectedCardIds.add(c.id);
            else selectedCardIds.delete(c.id);
          });
          renderStep2();
        });

        tbody.querySelectorAll('.v2-row-cb').forEach((cb) => {
          cb.addEventListener('change', () => {
            const id = Number(cb.dataset.id);
            if (cb.checked) selectedCardIds.add(id);
            else selectedCardIds.delete(id);
            renderStep2();
          });
        });

        const searchEl = root.querySelector('#v2Search');
        searchEl.addEventListener('input', () => {
          searchQuery = searchEl.value;
          renderStep2();
        });
        root.querySelector('#v2ListSelect').addEventListener('change', (e) => {
          listFilter = e.target.value;
          renderStep2();
        });

        v2Footer.innerHTML = `
          <button type="button" id="step2BackBtn" class="btn btn-secondary btn-sm" style="border-radius:10px;">← Back</button>
          <button type="button" id="step2NextBtn" class="btn btn-v2-blue" ${selectedCardIds.size === 0 ? 'disabled' : ''}>
            Clean Up (${selectedCardIds.size} selected) →
          </button>
        `;
        root.querySelector('#step2BackBtn').addEventListener('click', () => { wizardStep = '1'; renderWizard(); });
        root.querySelector('#step2NextBtn').addEventListener('click', () => { wizardStep = '3A'; renderWizard(); });
      }

      /* STEP 3A: Choose Cleanup Action */
      function renderStep3A() {
        const chosen = activeCards().filter((c) => selectedCardIds.has(c.id));
        v2Body.innerHTML = `
          <div class="v2-split">
            <div class="v2-panel">
              <strong style="font-size:0.9rem;">Selected cards (${chosen.length})</strong>
              <div style="display:flex;flex-direction:column;gap:8px;margin-top:12px;">
                ${chosen.map((c) => `
                  <div style="padding:10px 12px;border-radius:9px;background:rgba(255,255,255,0.03);border:1px solid rgba(255,255,255,0.06);">
                    <div style="font-size:0.84rem;font-weight:600;color:#f8fafc;">${c.name}</div>
                    <div style="font-size:0.72rem;color:#94a3b8;margin-top:2px;">${c.list} • ${c.ageDays}d old</div>
                  </div>
                `).join('')}
              </div>
            </div>

            <div class="v2-panel">
              <strong style="font-size:0.9rem;">Cleanup actions</strong>
              <p style="font-size:0.78rem;color:#94a3b8;margin-top:2px;">Choose a bulk action for the selected cards.</p>
              <div class="action-radio-list" id="actionRadioList"></div>
            </div>
          </div>
        `;

        const listEl = root.querySelector('#actionRadioList');
        cleanupActions.forEach((act) => {
          const label = document.createElement('label');
          label.className = 'action-radio' + (selectedActionId === act.id ? ' selected' : '');
          label.innerHTML = `
            <input type="radio" name="cleanupAction" value="${act.id}" ${selectedActionId === act.id ? 'checked' : ''} />
            <div>
              <div style="font-size:0.86rem;font-weight:700;color:#f8fafc;">${act.title}</div>
              <div style="font-size:0.76rem;color:#94a3b8;">${act.desc}</div>
            </div>
          `;
          label.addEventListener('click', () => {
            selectedActionId = act.id;
            renderStep3A();
          });
          listEl.appendChild(label);
        });

        v2Footer.innerHTML = `
          <button type="button" id="step3ABackBtn" class="btn btn-secondary btn-sm" style="border-radius:10px;">← Back</button>
          <button type="button" id="step3ANextBtn" class="btn btn-v2-blue">Preview Changes →</button>
        `;
        root.querySelector('#step3ABackBtn').addEventListener('click', () => { wizardStep = '2'; renderWizard(); });
        root.querySelector('#step3ANextBtn').addEventListener('click', () => { wizardStep = '3B'; renderWizard(); });
      }

      /* STEP 3B: Preview Changes */
      function renderStep3B() {
        const chosen = activeCards().filter((c) => selectedCardIds.has(c.id));
        const act = cleanupActions.find((a) => a.id === selectedActionId);

        v2Body.innerHTML = `
          <div style="margin-bottom:14px;">
            <h3 style="font-size:1.08rem;font-weight:700;">👁 Preview changes</h3>
            <p style="font-size:0.82rem;color:#94a3b8;">Review the exact changes before applying them to your board.</p>
          </div>

          <div class="kpi-grid" style="grid-template-columns:repeat(3,1fr);">
            <div class="kpi-box"><div class="kpi-lbl">Action</div><div style="font-size:0.98rem;font-weight:700;margin-top:4px;">${act.title}</div></div>
            <div class="kpi-box"><div class="kpi-lbl">Cards affected</div><div style="font-size:0.98rem;font-weight:700;margin-top:4px;color:#5eead4;">${chosen.length}</div></div>
            <div class="kpi-box"><div class="kpi-lbl">Change type</div><div style="font-size:0.98rem;font-weight:700;margin-top:4px;">${act.changeType}</div></div>
          </div>

          <div class="v2-table-wrap" style="margin-bottom:14px;">
            <table class="v2-table">
              <thead>
                <tr><th>Card Name</th><th>Current</th><th>Change (After)</th></tr>
              </thead>
              <tbody>
                ${chosen.map((c) => `
                  <tr>
                    <td style="font-weight:600;color:#f8fafc;">${c.name}</td>
                    <td style="color:#94a3b8;">${c.list} • ${c.assignee || 'Unassigned'}</td>
                    <td style="color:#5eead4;font-weight:700;">→ ${act.afterText()}</td>
                  </tr>
                `).join('')}
              </tbody>
            </table>
          </div>

          <div style="padding:11px 14px;border-radius:10px;background:rgba(245,158,11,0.1);border:1px solid rgba(245,158,11,0.3);font-size:0.8rem;color:#fde68a;">
            💡 Note: These changes will be applied to ${chosen.length} card${chosen.length > 1 ? 's' : ''}. You can go back to modify your selection or action.
          </div>
        `;

        v2Footer.innerHTML = `
          <button type="button" id="step3BBackBtn" class="btn btn-secondary btn-sm" style="border-radius:10px;">← Back</button>
          <button type="button" id="step3BApplyBtn" class="btn btn-v2-blue">Apply Changes →</button>
        `;
        root.querySelector('#step3BBackBtn').addEventListener('click', () => { wizardStep = '3A'; renderWizard(); });
        root.querySelector('#step3BApplyBtn').addEventListener('click', () => {
          const beforeHealth = calcBoardHealth();
          const beforeOverdue = activeCards().filter((c) => c.dueStatus === 'Overdue').length;
          const beforeUnassigned = activeCards().filter((c) => !c.assignee).length;
          const beforeStale = activeCards().filter((c) => c.ageDays >= ageThreshold).length;

          const appliedNames = [];
          chosen.forEach((c) => {
            appliedNames.push(c.name);
            if (selectedActionId === 'archive') c.archived = true;
            if (selectedActionId === 'assign') c.assignee = 'Nikhil M.';
            if (selectedActionId === 'due') c.dueStatus = 'Due Soon';
            if (selectedActionId === 'label') c.label = 'Needs Review';
            if (selectedActionId === 'move') c.list = 'Backlog / Review';
          });

          const afterHealth = Math.max(beforeHealth + 4, calcBoardHealth());
          lastReport = {
            count: chosen.length,
            actionTitle: act.title,
            actionId: selectedActionId,
            appliedNames,
            healthScore: Math.min(99, afterHealth),
            healthGain: Math.min(99, afterHealth) - beforeHealth,
            overdue: [beforeOverdue, activeCards().filter((c) => c.dueStatus === 'Overdue').length],
            unassigned: [beforeUnassigned, activeCards().filter((c) => !c.assignee).length],
            stale: [beforeStale, activeCards().filter((c) => c.ageDays >= ageThreshold).length]
          };

          selectedCardIds.clear();
          wizardStep = '3C';
          renderWizard();
          showToast(`✓ ${lastReport.count} card(s) updated successfully!`);
        });
      }

      /* STEP 3C: Cleanup Complete! */
      function renderStep3C() {
        const r = lastReport;
        v2Body.innerHTML = `
          <div class="success-banner">
            <span>✓ Cleanup Complete! The selected changes have been applied to your board.</span>
            <span>${r.count} card(s) updated successfully</span>
          </div>

          <div class="complete-metrics">
            <div class="kpi-box"><div class="kpi-val">${r.count}</div><div class="kpi-lbl">Cards updated</div></div>
            <div class="kpi-box"><div class="kpi-val" style="color:#34d399;">${r.actionId === 'archive' ? r.count : 0}</div><div class="kpi-lbl">Cards archived</div></div>
            <div class="kpi-box"><div class="kpi-val" style="color:#93c5fd;">${r.actionId !== 'archive' ? r.count : 0}</div><div class="kpi-lbl">Updates applied</div></div>
            <div class="kpi-box">
              <div class="kpi-val" style="color:#5eead4;">${r.healthScore}%<span class="health-gain">+${r.healthGain}%</span></div>
              <div class="kpi-lbl">Board health score</div>
            </div>
          </div>

          <div class="v2-split">
            <div class="v2-panel">
              <strong style="font-size:0.88rem;">Changes applied (${r.count})</strong>
              <div style="margin-top:10px;display:flex;flex-direction:column;gap:7px;">
                ${r.appliedNames.map((n) => `
                  <div class="status-row" style="margin-bottom:0;">
                    <span style="color:#f8fafc;font-weight:600;">✓ ${n}</span>
                    <span style="color:#5eead4;font-size:0.75rem;">${r.actionTitle}</span>
                  </div>
                `).join('')}
              </div>
            </div>

            <div class="v2-panel">
              <strong style="font-size:0.88rem;">✨ Board status after cleanup</strong>
              <div style="margin-top:10px;">
                <div class="status-row"><span>Overdue cards</span><strong style="color:#6ee7b7;">${r.overdue[0]} → ${r.overdue[1]}</strong></div>
                <div class="status-row"><span>Unassigned cards</span><strong style="color:#6ee7b7;">${r.unassigned[0]} → ${r.unassigned[1]}</strong></div>
                <div class="status-row" style="margin-bottom:0;"><span>Stale cards (${ageThreshold}+ days)</span><strong style="color:#6ee7b7;">${r.stale[0]} → ${r.stale[1]}</strong></div>
              </div>
            </div>
          </div>
        `;

        v2Footer.innerHTML = `
          <button type="button" id="scanAgainBtn" class="btn btn-secondary btn-sm" style="border-radius:10px;">↻ Scan Again</button>
          <a href="${POWER_UP_URL}" target="_blank" rel="noopener noreferrer" class="btn btn-primary btn-sm">
            Add to Your Trello Board →
          </a>
        `;
        root.querySelector('#scanAgainBtn').addEventListener('click', () => {
          wizardStep = '1';
          renderWizard();
        });
      }

      // Custom Age Threshold Pills
      root.querySelectorAll('.thresh-btn').forEach((btn) => {
        btn.addEventListener('click', () => {
          root.querySelectorAll('.thresh-btn').forEach((b) => b.classList.remove('active'));
          btn.classList.add('active');
          ageThreshold = Number(btn.dataset.days);
          renderWizard();
          showToast(`Stale threshold updated to ${ageThreshold} days`);
        });
      });

      // Reset Demo
      root.querySelector('#resetDemoBtn').addEventListener('click', () => {
        cards = getInitialCards();
        selectedCardIds.clear();
        searchQuery = '';
        listFilter = 'All';
        wizardStep = '1';
        renderWizard();
        showToast('Demo board reset!');
      });

      renderWizard();

      /* ----------------------------------------------------------------------
         4. FOR INDIVIDUALS / FOR TEAMS SWITCHER
         ---------------------------------------------------------------------- */
      const audienceData = {
        individuals: {
          badge: 'Personal Productivity',
          title: 'Keep personal task boards effortlessly organized',
          points: [
            'Keep personal task boards clean and distraction-free.',
            'Identify old and forgotten tasks before they pile up.',
            'Review pending work more efficiently in seconds.',
            'Maintain a clear, stress-free overview of ongoing activities.'
          ],
          statLabel: 'Personal Board Health',
          statVal: '94%',
          statNote: 'Zero forgotten cards older than 14 days'
        },
        teams: {
          badge: 'Collaborative Workspaces',
          title: 'Tame large team boards & run sharper sprint reviews',
          points: [
            'Improve visibility across shared project boards.',
            'Identify stale or unassigned tasks that need follow-up.',
            'Make large multi-list boards dramatically easier to manage.',
            'Support faster sprint retrospectives and project reviews.'
          ],
          statLabel: 'Team Audit Time Saved',
          statVal: '2.5 hrs/wk',
          statNote: 'Bulk-clean dozens of stale cards in 1 safe preview'
        }
      };

      const audiencePanel = root.querySelector('#audiencePanel');
      const audTabs = root.querySelectorAll('.aud-tab');

      function renderAudience(key) {
        const d = audienceData[key];
        audiencePanel.innerHTML = `
          <div>
            <span class="nav-product-badge" style="margin-bottom:12px;">${d.badge}</span>
            <h3 style="font-size:1.35rem;font-weight:800;margin-bottom:12px;">${d.title}</h3>
            <ul class="compare-list" style="margin-top:0;">
              ${d.points.map((p) => `<li><span style="color:var(--accent-teal);font-weight:800;">✓</span> &nbsp;${p}</li>`).join('')}
            </ul>
          </div>
          <div class="aud-summary-box">
            <div style="font-size:0.74rem;font-weight:700;text-transform:uppercase;letter-spacing:0.08em;color:var(--text-slate);">${d.statLabel}</div>
            <div style="font-size:2.4rem;font-weight:800;color:var(--accent-teal);margin:6px 0;">${d.statVal}</div>
            <p style="font-size:0.86rem;color:#cbd5e1;">${d.statNote}</p>
          </div>
        `;
      }

      audTabs.forEach((tab) => {
        tab.addEventListener('click', () => {
          audTabs.forEach((t) => {
            t.classList.remove('active');
            t.setAttribute('aria-selected', 'false');
          });
          tab.classList.add('active');
          tab.setAttribute('aria-selected', 'true');
          renderAudience(tab.dataset.aud);
        });
      });
      renderAudience('individuals');

      /* ----------------------------------------------------------------------
         5. FAQ ACCORDION
         ---------------------------------------------------------------------- */
      root.querySelectorAll('.faq-question').forEach((btn) => {
        btn.addEventListener('click', () => {
          const item = btn.parentElement;
          const answer = item.querySelector('.faq-answer');
          const isOpen = item.classList.toggle('open');
          btn.setAttribute('aria-expanded', String(isOpen));
          answer.style.maxHeight = isOpen ? answer.scrollHeight + 'px' : '0px';
        });
      });

  return () => {
    document.removeEventListener("keydown", onKey);
    timers.forEach((id) => { window.clearTimeout(id); window.clearInterval(id); });
  };
}

const CSS = String.raw`.bdc {
      --bg-obsidian: #040808;
      --bg-card: rgba(8, 22, 22, 0.72);
      --bg-card-solid: #071414;
      --bg-v2-modal: #0b1120;
      --bg-v2-surface: #111827;
      --bg-v2-card: #141d31;
      --bg-v2-input: #090e1a;
      --border-subtle: rgba(45, 212, 191, 0.14);
      --border-strong: rgba(45, 212, 191, 0.36);
      --accent-teal: #2dd4bf;
      --accent-teal-dark: #14b8a6;
      --accent-blue: #3b82f6;
      --accent-blue-dark: #2563eb;
      --accent-emerald: #10b981;
      --accent-amber: #f59e0b;
      --accent-red: #ef4444;
      --text-white: #f8fafc;
      --text-muted: #94a3b8;
      --text-slate: #64748b;
      --radius-sm: 8px;
      --radius-md: 14px;
      --radius-lg: 20px;
      --radius-pill: 9999px;
      --font-sans: -apple-system, BlinkMacSystemFont, "Inter", "Segoe UI", Roboto, sans-serif;
      --font-mono: ui-monospace, SFMono-Regular, Menlo, Monaco, Consolas, monospace;
      --transition: 0.22s cubic-bezier(0.22, 1, 0.36, 1);
    }
.bdc *, .bdc *::before, .bdc *::after {
      box-sizing: border-box;
      margin: 0;
      padding: 0;
    }
.bdc {
      scroll-behavior: smooth;
      background-color: var(--bg-obsidian);
      color: var(--text-white);
      font-family: var(--font-sans);
      -webkit-font-smoothing: antialiased;
      -moz-osx-font-smoothing: grayscale;
    }
.bdc {
      background-color: var(--bg-obsidian);
      color: var(--text-white);
      line-height: 1.6;
      overflow-x: hidden;
      position: relative;
    }
.bdc .bg-grid-layer {
      position: fixed;
      inset: 0;
      z-index: -2;
      background-image:
        linear-gradient(to right, rgba(45, 212, 191, 0.045) 1px, transparent 1px),
        linear-gradient(to bottom, rgba(45, 212, 191, 0.045) 1px, transparent 1px);
      background-size: 56px 56px;
      mask-image: radial-gradient(ellipse 85% 70% at 50% 18%, #000 38%, transparent 100%);
      -webkit-mask-image: radial-gradient(ellipse 85% 70% at 50% 18%, #000 38%, transparent 100%);
      pointer-events: none;
    }
.bdc .bg-glow-top {
      position: fixed;
      top: -190px;
      left: 50%;
      transform: translateX(-50%);
      width: 980px;
      max-width: 125vw;
      height: 540px;
      background:
        radial-gradient(ellipse at 45% 40%, rgba(45, 212, 191, 0.16) 0%, rgba(16, 185, 129, 0.06) 44%, transparent 72%);
      z-index: -1;
      pointer-events: none;
    }
.bdc a { color: inherit; text-decoration: none; }
.bdc button, .bdc input, .bdc select { font-family: inherit; color: inherit; }
.bdc .container {
      width: 100%;
      max-width: 1180px;
      margin: 0 auto;
      padding: 0 20px;
    }
.bdc section {
      padding: 88px 0;
      position: relative;
    }
.bdc .btn {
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
.bdc .btn:disabled {
      opacity: 0.45;
      cursor: not-allowed;
      transform: none !important;
      box-shadow: none !important;
    }
.bdc .btn-primary {
      background: linear-gradient(135deg, #2dd4bf 0%, #14b8a6 100%);
      color: #041010;
      box-shadow: 0 0 28px rgba(45, 212, 191, 0.36), inset 0 1px 0 rgba(255, 255, 255, 0.45);
    }
.bdc .btn-primary:hover {
      transform: translateY(-2px);
      box-shadow: 0 8px 36px rgba(45, 212, 191, 0.55), inset 0 1px 0 rgba(255, 255, 255, 0.55);
    }
.bdc .btn-v2-blue {
      background: linear-gradient(135deg, #3b82f6 0%, #2563eb 100%);
      color: #ffffff;
      border-radius: 10px;
      padding: 10px 20px;
      font-size: 0.86rem;
      box-shadow: 0 4px 18px rgba(37, 99, 235, 0.35);
    }
.bdc .btn-v2-blue:hover {
      transform: translateY(-1px);
      box-shadow: 0 6px 24px rgba(37, 99, 235, 0.5);
    }
.bdc .btn-secondary {
      background: rgba(8, 22, 22, 0.85);
      color: var(--text-white);
      border-color: var(--border-strong);
      backdrop-filter: blur(8px);
    }
.bdc .btn-secondary:hover {
      background: rgba(45, 212, 191, 0.12);
      border-color: var(--accent-teal);
      transform: translateY(-2px);
    }
.bdc .btn-ghost {
      background: transparent;
      color: var(--text-muted);
      padding: 10px 16px;
      font-weight: 600;
    }
.bdc .btn-ghost:hover { color: var(--accent-teal); }
.bdc .btn-sm { padding: 9px 18px; font-size: 0.85rem; }
.bdc .card {
      background: linear-gradient(180deg, var(--bg-card) 0%, rgba(7, 19, 19, 0.95) 100%);
      border: 1px solid var(--border-subtle);
      border-radius: var(--radius-lg);
      backdrop-filter: blur(12px);
      -webkit-backdrop-filter: blur(12px);
      transition: border-color var(--transition), transform var(--transition), box-shadow var(--transition);
    }
.bdc .card:hover {
      border-color: var(--border-strong);
      transform: translateY(-2px);
      box-shadow: 0 18px 42px -18px rgba(0, 0, 0, 0.82), 0 0 28px -10px rgba(45, 212, 191, 0.18);
    }
.bdc .eyebrow {
      display: inline-flex;
      align-items: center;
      gap: 10px;
      font-size: 0.78rem;
      font-weight: 700;
      letter-spacing: 0.14em;
      text-transform: uppercase;
      color: var(--accent-teal);
      margin-bottom: 14px;
    }
.bdc .eyebrow::before {
      content: '';
      width: 24px;
      height: 1.5px;
      background: var(--accent-teal);
    }
.bdc .section-title {
      font-size: clamp(2rem, 4vw, 2.85rem);
      font-weight: 800;
      letter-spacing: -0.03em;
      line-height: 1.12;
      margin-bottom: 14px;
    }
.bdc .section-title .muted { color: var(--text-slate); }
.bdc .section-subtitle {
      color: var(--text-muted);
      font-size: 1.04rem;
      max-width: 660px;
    }
.bdc .navbar {
      position: sticky;
      top: 0;
      z-index: 100;
      background: rgba(4, 8, 8, 0.84);
      backdrop-filter: blur(16px);
      -webkit-backdrop-filter: blur(16px);
      border-bottom: 1px solid rgba(45, 212, 191, 0.12);
    }
.bdc .nav-inner {
      display: flex;
      align-items: center;
      justify-content: space-between;
      height: 70px;
      gap: 20px;
    }
.bdc .brand-link {
      display: inline-flex;
      align-items: center;
      gap: 10px;
      font-weight: 700;
      font-size: 1.08rem;
      letter-spacing: -0.02em;
    }
.bdc .brand-divider { color: rgba(255, 255, 255, 0.22); font-weight: 300; }
.bdc .nav-product-badge {
      display: inline-flex;
      align-items: center;
      gap: 7px;
      padding: 4px 12px 4px 7px;
      border-radius: var(--radius-pill);
      background: rgba(16, 196, 181, 0.12);
      border: 1px solid rgba(45, 212, 191, 0.36);
      font-size: 0.86rem;
      font-weight: 600;
      color: #ccfbf1;
    }
.bdc .nav-links {
      display: flex;
      align-items: center;
      gap: 26px;
      list-style: none;
    }
.bdc .nav-links a {
      font-size: 0.9rem;
      font-weight: 500;
      color: var(--text-muted);
      transition: color var(--transition);
    }
.bdc .nav-links a:hover { color: var(--text-white); }
.bdc .nav-actions { display: flex; align-items: center; gap: 12px; }
.bdc .hamburger {
      display: none;
      background: rgba(8, 22, 22, 0.9);
      border: 1px solid var(--border-subtle);
      border-radius: 10px;
      width: 42px;
      height: 42px;
      align-items: center;
      justify-content: center;
      cursor: pointer;
    }
.bdc .mobile-menu {
      display: none;
      flex-direction: column;
      gap: 8px;
      padding: 14px 20px 20px;
      border-top: 1px solid var(--border-subtle);
      background: rgba(4, 8, 8, 0.97);
    }
.bdc .mobile-menu.open { display: flex; }
.bdc .mobile-menu a {
      padding: 10px 12px;
      border-radius: 10px;
      font-size: 0.95rem;
      color: var(--text-muted);
    }
.bdc .mobile-menu a:hover {
      background: rgba(45, 212, 191, 0.08);
      color: var(--text-white);
    }
.bdc .hero {
      padding: 72px 0 42px;
      text-align: center;
    }
.bdc .hero-badge {
      display: inline-flex;
      align-items: center;
      gap: 10px;
      padding: 7px 16px 7px 9px;
      border-radius: var(--radius-pill);
      background: rgba(8, 22, 22, 0.92);
      border: 1px solid var(--border-strong);
      font-size: 0.77rem;
      font-weight: 700;
      letter-spacing: 0.06em;
      text-transform: uppercase;
      color: #cbd5e1;
      margin-bottom: 26px;
      box-shadow: 0 0 26px rgba(45, 212, 191, 0.14);
    }
.bdc .hero-title {
      font-size: clamp(2.5rem, 5.6vw, 4.35rem);
      font-weight: 800;
      line-height: 1.09;
      letter-spacing: -0.035em;
      max-width: 920px;
      margin: 0 auto 22px;
    }
.bdc .hero-title .slate { color: var(--text-muted); }
.bdc .hero-title .highlight {
      color: var(--accent-teal);
      position: relative;
      display: inline-block;
    }
.bdc .hero-title .highlight::after {
      content: '';
      position: absolute;
      left: 0;
      right: 0;
      bottom: -4px;
      height: 4px;
      border-radius: 4px;
      background: linear-gradient(90deg, #2dd4bf, #14b8a6);
      box-shadow: 0 0 18px rgba(45, 212, 191, 0.88);
    }
.bdc .hero-subtitle {
      font-size: clamp(1rem, 1.5vw, 1.15rem);
      color: var(--text-muted);
      max-width: 750px;
      margin: 0 auto 34px;
      line-height: 1.65;
    }
.bdc .hero-ctas {
      display: flex;
      flex-wrap: wrap;
      align-items: center;
      justify-content: center;
      gap: 14px;
      margin-bottom: 36px;
    }
.bdc .trust-pills {
      display: flex;
      flex-wrap: wrap;
      align-items: center;
      justify-content: center;
      gap: 10px 14px;
    }
.bdc .trust-pill {
      display: inline-flex;
      align-items: center;
      gap: 7px;
      padding: 6px 14px;
      border-radius: var(--radius-pill);
      background: rgba(8, 22, 22, 0.72);
      border: 1px solid rgba(45, 212, 191, 0.16);
      font-size: 0.78rem;
      font-weight: 600;
      color: #cbd5e1;
    }
.bdc .trust-dot {
      width: 6px;
      height: 6px;
      border-radius: 50%;
      background: var(--accent-teal);
      box-shadow: 0 0 8px var(--accent-teal);
    }
.bdc .v2-modal {
      margin-top: 32px;
      border-radius: 22px;
      border: 1px solid rgba(45, 212, 191, 0.28);
      background: var(--bg-v2-modal);
      box-shadow: 0 34px 90px -20px rgba(0, 0, 0, 0.9), 0 0 60px -18px rgba(45, 212, 191, 0.16);
      overflow: hidden;
    }
.bdc .v2-topbar {
      display: flex;
      align-items: center;
      justify-content: space-between;
      padding: 15px 22px;
      background: #080d19;
      border-bottom: 1px solid rgba(255, 255, 255, 0.08);
      gap: 14px;
      flex-wrap: wrap;
    }
.bdc .v2-title-wrap {
      display: flex;
      align-items: center;
      gap: 10px;
      font-weight: 800;
      font-size: 0.98rem;
      color: #f8fafc;
    }
.bdc .v2-controls-right {
      display: flex;
      align-items: center;
      gap: 12px;
      flex-wrap: wrap;
    }
.bdc .threshold-group {
      display: inline-flex;
      align-items: center;
      gap: 5px;
      background: #0f172a;
      border: 1px solid rgba(255, 255, 255, 0.1);
      border-radius: var(--radius-pill);
      padding: 3px 4px 3px 10px;
    }
.bdc .threshold-label {
      font-size: 0.72rem;
      font-weight: 700;
      color: #94a3b8;
      margin-right: 4px;
    }
.bdc .thresh-btn {
      border: none;
      background: transparent;
      color: #94a3b8;
      font-size: 0.74rem;
      font-weight: 700;
      padding: 5px 10px;
      border-radius: var(--radius-pill);
      cursor: pointer;
      transition: all 0.16s ease;
    }
.bdc .thresh-btn.active {
      background: rgba(45, 212, 191, 0.2);
      color: #5eead4;
    }
.bdc .reset-btn {
      border: 1px solid rgba(255, 255, 255, 0.12);
      background: rgba(255, 255, 255, 0.04);
      color: #cbd5e1;
      font-size: 0.76rem;
      font-weight: 600;
      padding: 6px 12px;
      border-radius: 8px;
      cursor: pointer;
    }
.bdc .reset-btn:hover { border-color: var(--accent-teal); color: #ffffff; }
.bdc .v2-stepper {
      display: flex;
      align-items: center;
      justify-content: center;
      gap: 14px;
      padding: 14px 20px;
      background: rgba(15, 23, 42, 0.65);
      border-bottom: 1px solid rgba(255, 255, 255, 0.07);
      flex-wrap: wrap;
    }
.bdc .step-chip {
      display: inline-flex;
      align-items: center;
      gap: 8px;
      font-size: 0.82rem;
      font-weight: 600;
      color: #64748b;
    }
.bdc .step-chip.active { color: #60a5fa; }
.bdc .step-chip.done { color: #34d399; }
.bdc .step-circle {
      width: 22px;
      height: 22px;
      border-radius: 50%;
      background: rgba(255, 255, 255, 0.07);
      display: inline-flex;
      align-items: center;
      justify-content: center;
      font-size: 0.72rem;
      font-weight: 800;
    }
.bdc .step-chip.active .step-circle { background: #2563eb; color: #ffffff; }
.bdc .step-chip.done .step-circle { background: #10b981; color: #041010; }
.bdc .step-line {
      width: 34px;
      height: 1.5px;
      background: rgba(255, 255, 255, 0.12);
    }
.bdc .v2-body {
      padding: 24px;
      min-height: 410px;
    }
.bdc .views-grid {
      display: grid;
      grid-template-columns: repeat(3, 1fr);
      gap: 14px;
      margin-top: 16px;
    }
.bdc .view-card {
      text-align: left;
      padding: 16px;
      border-radius: 14px;
      background: var(--bg-v2-card);
      border: 1px solid rgba(255, 255, 255, 0.08);
      cursor: pointer;
      transition: all 0.18s ease;
      display: flex;
      flex-direction: column;
      justify-content: space-between;
      gap: 12px;
    }
.bdc .view-card:hover { border-color: rgba(59, 130, 246, 0.5); transform: translateY(-2px); }
.bdc .view-card.selected {
      border-color: #3b82f6;
      background: rgba(37, 99, 235, 0.14);
      box-shadow: 0 0 22px rgba(59, 130, 246, 0.2);
    }
.bdc .view-card-top {
      display: flex;
      align-items: center;
      justify-content: space-between;
      gap: 10px;
    }
.bdc .view-count-pill {
      font-size: 0.78rem;
      font-weight: 800;
      padding: 2px 9px;
      border-radius: 7px;
      background: rgba(255, 255, 255, 0.08);
      color: #f8fafc;
      font-family: var(--font-mono);
    }
.bdc .view-preview-btn {
      align-self: flex-start;
      padding: 5px 11px;
      border-radius: 7px;
      border: 1px solid rgba(255, 255, 255, 0.12);
      background: rgba(255, 255, 255, 0.04);
      color: #cbd5e1;
      font-size: 0.74rem;
      font-weight: 600;
      cursor: pointer;
    }
.bdc .view-preview-btn:hover { border-color: var(--accent-teal); color: #5eead4; }
.bdc .kpi-grid {
      display: grid;
      grid-template-columns: repeat(5, 1fr);
      gap: 10px;
      margin: 14px 0 18px;
    }
.bdc .kpi-box {
      padding: 12px 14px;
      border-radius: 12px;
      background: var(--bg-v2-card);
      border: 1px solid rgba(255, 255, 255, 0.07);
    }
.bdc .kpi-val {
      font-size: 1.35rem;
      font-weight: 800;
      color: #f8fafc;
      line-height: 1.1;
    }
.bdc .kpi-lbl {
      font-size: 0.72rem;
      color: #94a3b8;
      margin-top: 3px;
    }
.bdc .insights-toolbar {
      display: flex;
      align-items: center;
      gap: 10px;
      margin-bottom: 14px;
      flex-wrap: wrap;
    }
.bdc .v2-input, .bdc .v2-select {
      background: var(--bg-v2-input);
      border: 1px solid rgba(255, 255, 255, 0.12);
      border-radius: 9px;
      padding: 8px 12px;
      font-size: 0.84rem;
      color: #f8fafc;
      outline: none;
    }
.bdc .v2-input { flex: 1; min-width: 180px; }
.bdc .v2-input:focus, .bdc .v2-select:focus { border-color: #3b82f6; }
.bdc .v2-table-wrap {
      border: 1px solid rgba(255, 255, 255, 0.08);
      border-radius: 12px;
      overflow-x: auto;
      background: #0c1322;
    }
.bdc .v2-table {
      width: 100%;
      border-collapse: collapse;
      font-size: 0.82rem;
      min-width: 620px;
    }
.bdc .v2-table th, .bdc .v2-table td {
      padding: 10px 12px;
      text-align: left;
      border-bottom: 1px solid rgba(255, 255, 255, 0.06);
    }
.bdc .v2-table th {
      font-size: 0.72rem;
      font-weight: 700;
      text-transform: uppercase;
      letter-spacing: 0.06em;
      color: #94a3b8;
      background: rgba(255, 255, 255, 0.02);
    }
.bdc .v2-table tr:last-child td { border-bottom: none; }
.bdc .age-badge {
      display: inline-block;
      padding: 2px 8px;
      border-radius: 6px;
      font-size: 0.72rem;
      font-weight: 700;
      font-family: var(--font-mono);
    }
.bdc .age-fresh { background: rgba(16, 185, 129, 0.16); color: #6ee7b7; }
.bdc .age-aging { background: rgba(245, 158, 11, 0.18); color: #fde68a; }
.bdc .age-stale { background: rgba(239, 68, 68, 0.18); color: #fca5a5; }
.bdc .list-pill {
      padding: 2px 8px;
      border-radius: 6px;
      background: rgba(59, 130, 246, 0.14);
      color: #93c5fd;
      font-size: 0.74rem;
      font-weight: 600;
    }
.bdc .v2-split {
      display: grid;
      grid-template-columns: 0.85fr 1.15fr;
      gap: 18px;
      align-items: start;
    }
.bdc .v2-panel {
      padding: 16px;
      border-radius: 14px;
      background: var(--bg-v2-card);
      border: 1px solid rgba(255, 255, 255, 0.08);
    }
.bdc .action-radio-list {
      display: flex;
      flex-direction: column;
      gap: 10px;
      margin-top: 12px;
    }
.bdc .action-radio {
      display: flex;
      align-items: flex-start;
      gap: 12px;
      padding: 12px 14px;
      border-radius: 11px;
      background: rgba(255, 255, 255, 0.025);
      border: 1px solid rgba(255, 255, 255, 0.08);
      cursor: pointer;
      transition: all 0.16s ease;
    }
.bdc .action-radio:hover { border-color: rgba(59, 130, 246, 0.45); }
.bdc .action-radio.selected {
      background: rgba(37, 99, 235, 0.16);
      border-color: #3b82f6;
    }
.bdc .action-radio input { margin-top: 4px; accent-color: #3b82f6; }
.bdc .success-banner {
      display: flex;
      align-items: center;
      justify-content: space-between;
      flex-wrap: wrap;
      gap: 12px;
      padding: 14px 18px;
      border-radius: 12px;
      background: rgba(16, 185, 129, 0.14);
      border: 1px solid rgba(16, 185, 129, 0.4);
      color: #6ee7b7;
      font-weight: 700;
      margin-bottom: 18px;
    }
.bdc .complete-metrics {
      display: grid;
      grid-template-columns: repeat(4, 1fr);
      gap: 12px;
      margin-bottom: 18px;
    }
.bdc .health-gain {
      display: inline-block;
      margin-left: 6px;
      font-size: 0.72rem;
      padding: 2px 7px;
      border-radius: var(--radius-pill);
      background: rgba(16, 185, 129, 0.22);
      color: #6ee7b7;
    }
.bdc .status-row {
      display: flex;
      align-items: center;
      justify-content: space-between;
      padding: 9px 12px;
      border-radius: 9px;
      background: rgba(255, 255, 255, 0.03);
      margin-bottom: 8px;
      font-size: 0.82rem;
    }
.bdc .v2-footer {
      display: flex;
      align-items: center;
      justify-content: space-between;
      padding: 15px 22px;
      background: #080d19;
      border-top: 1px solid rgba(255, 255, 255, 0.08);
      gap: 12px;
      flex-wrap: wrap;
    }
.bdc .compare-grid {
      display: grid;
      grid-template-columns: 1fr 1fr;
      gap: 22px;
      margin-top: 36px;
    }
.bdc .compare-card {
      padding: 28px;
      border-radius: var(--radius-lg);
      background: rgba(8, 22, 22, 0.65);
      border: 1px solid rgba(255, 255, 255, 0.08);
    }
.bdc .compare-card.clean {
      border-color: rgba(45, 212, 191, 0.36);
      box-shadow: 0 20px 50px -20px rgba(0, 0, 0, 0.8), 0 0 36px -14px rgba(45, 212, 191, 0.2);
    }
.bdc .compare-list {
      list-style: none;
      display: flex;
      flex-direction: column;
      gap: 11px;
      margin-top: 16px;
      font-size: 0.92rem;
      color: #cbd5e1;
    }
.bdc .bento-grid {
      display: grid;
      grid-template-columns: repeat(12, 1fr);
      gap: 20px;
      margin-top: 40px;
    }
.bdc .bento-card {
      padding: 26px;
      display: flex;
      flex-direction: column;
      justify-content: space-between;
      gap: 14px;
    }
.bdc .span-4 { grid-column: span 4; }
.bdc .span-6 { grid-column: span 6; }
.bdc .feature-icon {
      width: 44px;
      height: 44px;
      border-radius: 12px;
      background: rgba(45, 212, 191, 0.1);
      border: 1px solid rgba(45, 212, 191, 0.25);
      display: inline-flex;
      align-items: center;
      justify-content: center;
      color: var(--accent-teal);
      margin-bottom: 10px;
    }
.bdc .bento-card h3 { font-size: 1.18rem; font-weight: 700; margin-bottom: 6px; }
.bdc .bento-card p { font-size: 0.92rem; color: var(--text-muted); line-height: 1.6; }
.bdc .steps-grid {
      display: grid;
      grid-template-columns: repeat(3, 1fr);
      gap: 20px;
      margin-top: 40px;
    }
.bdc .step-card { padding: 26px; }
.bdc .step-num {
      font-size: 2rem;
      font-weight: 800;
      color: rgba(45, 212, 191, 0.34);
      line-height: 1;
      margin-bottom: 14px;
    }
.bdc .step-card h3 { font-size: 1.1rem; font-weight: 700; margin-bottom: 8px; }
.bdc .step-card p { font-size: 0.9rem; color: var(--text-muted); }
.bdc .inline-link {
      color: var(--accent-teal);
      text-decoration: underline;
      text-underline-offset: 3px;
    }
.bdc .audience-tabs {
      display: inline-flex;
      gap: 6px;
      padding: 5px;
      border-radius: var(--radius-pill);
      background: rgba(8, 22, 22, 0.9);
      border: 1px solid var(--border-subtle);
      margin: 28px 0 24px;
    }
.bdc .aud-tab {
      border: none;
      background: transparent;
      color: var(--text-muted);
      font-size: 0.9rem;
      font-weight: 700;
      padding: 10px 22px;
      border-radius: var(--radius-pill);
      cursor: pointer;
      transition: all var(--transition);
    }
.bdc .aud-tab.active {
      background: linear-gradient(135deg, #2dd4bf, #14b8a6);
      color: #041010;
      box-shadow: 0 0 18px rgba(45, 212, 191, 0.35);
    }
.bdc .aud-panel {
      padding: 30px;
      display: grid;
      grid-template-columns: 1.1fr 0.9fr;
      gap: 26px;
      align-items: center;
    }
.bdc .aud-summary-box {
      padding: 20px;
      border-radius: 16px;
      background: #0b1120;
      border: 1px solid rgba(45, 212, 191, 0.25);
    }
.bdc .faq-list {
      max-width: 820px;
      margin: 36px auto 0;
      display: flex;
      flex-direction: column;
      gap: 12px;
    }
.bdc .faq-item {
      border-radius: var(--radius-md);
      background: var(--bg-card-solid);
      border: 1px solid var(--border-subtle);
      overflow: hidden;
      transition: border-color var(--transition);
    }
.bdc .faq-item.open { border-color: var(--border-strong); }
.bdc .faq-question {
      width: 100%;
      background: transparent;
      border: none;
      padding: 20px 22px;
      display: flex;
      align-items: center;
      justify-content: space-between;
      gap: 16px;
      text-align: left;
      font-size: 1rem;
      font-weight: 600;
      color: var(--text-white);
      cursor: pointer;
    }
.bdc .faq-icon {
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
.bdc .faq-item.open .faq-icon { transform: rotate(45deg); }
.bdc .faq-answer {
      max-height: 0;
      overflow: hidden;
      transition: max-height 0.28s ease;
    }
.bdc .faq-answer-inner {
      padding: 0 22px 20px;
      font-size: 0.93rem;
      color: var(--text-muted);
      line-height: 1.65;
    }
.bdc .cta-banner {
      padding: 58px 32px;
      text-align: center;
      border-radius: 26px;
      background:
        radial-gradient(ellipse 70% 80% at 50% 0%, rgba(45, 212, 191, 0.18), transparent 70%),
        linear-gradient(180deg, rgba(10, 26, 26, 0.95) 0%, rgba(6, 13, 13, 0.98) 100%);
      border: 1px solid rgba(45, 212, 191, 0.32);
      box-shadow: 0 24px 70px -20px rgba(0, 0, 0, 0.82), 0 0 50px -15px rgba(45, 212, 191, 0.18);
    }
.bdc .cta-banner h2 {
      font-size: clamp(1.9rem, 4vw, 2.85rem);
      font-weight: 800;
      letter-spacing: -0.03em;
      margin-bottom: 14px;
    }
.bdc .cta-banner p {
      color: var(--text-muted);
      max-width: 580px;
      margin: 0 auto 28px;
      font-size: 1.02rem;
    }
.bdc .footer {
      border-top: 1px solid rgba(45, 212, 191, 0.12);
      padding: 40px 0;
      background: rgba(3, 6, 6, 0.94);
    }
.bdc .footer-inner {
      display: flex;
      align-items: center;
      justify-content: space-between;
      gap: 20px;
      flex-wrap: wrap;
    }
.bdc .footer-links {
      display: flex;
      align-items: center;
      gap: 15px;
      flex-wrap: wrap;
      font-size: 0.84rem;
      color: var(--text-muted);
    }
.bdc .footer-links a:hover { color: var(--accent-teal); }
.bdc .modal-backdrop {
      position: fixed;
      inset: 0;
      z-index: 220;
      background: rgba(2, 6, 6, 0.82);
      backdrop-filter: blur(8px);
      display: none;
      align-items: center;
      justify-content: center;
      padding: 20px;
    }
.bdc .modal-backdrop.open { display: flex; }
.bdc .modal-box {
      width: 100%;
      max-width: 460px;
      padding: 28px;
      position: relative;
      box-shadow: 0 30px 80px rgba(0, 0, 0, 0.85), 0 0 40px rgba(45, 212, 191, 0.16);
    }
.bdc .modal-close {
      position: absolute;
      top: 16px;
      right: 16px;
      width: 34px;
      height: 34px;
      border-radius: 50%;
      border: 1px solid var(--border-subtle);
      background: rgba(255, 255, 255, 0.04);
      color: var(--text-muted);
      cursor: pointer;
      display: inline-flex;
      align-items: center;
      justify-content: center;
    }
.bdc .modal-close:hover { color: var(--text-white); border-color: var(--accent-teal); }
.bdc .modal-steps {
      list-style: none;
      display: flex;
      flex-direction: column;
      gap: 14px;
      margin: 22px 0 24px;
    }
.bdc .modal-steps li {
      display: flex;
      align-items: flex-start;
      gap: 12px;
      font-size: 0.92rem;
      color: #cbd5e1;
    }
.bdc .modal-step-badge {
      width: 24px;
      height: 24px;
      border-radius: 50%;
      background: rgba(45, 212, 191, 0.16);
      color: var(--accent-teal);
      font-size: 0.76rem;
      font-weight: 800;
      display: inline-flex;
      align-items: center;
      justify-content: center;
      flex-shrink: 0;
      margin-top: 2px;
    }
.bdc .modal-actions { display: flex; flex-direction: column; gap: 10px; }
.bdc .toast {
      position: fixed;
      bottom: 24px;
      right: 24px;
      z-index: 300;
      background: #0d1f1d;
      border: 1px solid var(--accent-teal);
      color: #f8fafc;
      padding: 12px 18px;
      border-radius: 12px;
      font-size: 0.88rem;
      font-weight: 500;
      box-shadow: 0 12px 32px rgba(0, 0, 0, 0.65);
      opacity: 0;
      transform: translateY(12px);
      pointer-events: none;
      transition: opacity 0.22s ease, transform 0.22s ease;
    }
.bdc .toast.show { opacity: 1; transform: translateY(0); }
@media (max-width: 960px) {
.bdc .nav-links, .bdc .nav-actions { display: none; }
.bdc .hamburger { display: inline-flex; }
.bdc .views-grid, .bdc .steps-grid { grid-template-columns: repeat(2, 1fr); }
.bdc .kpi-grid, .bdc .complete-metrics { grid-template-columns: repeat(2, 1fr); }
.bdc .v2-split, .bdc .compare-grid, .bdc .aud-panel { grid-template-columns: 1fr; }
.bdc .span-4, .bdc .span-6 { grid-column: span 12; }
}
@media (max-width: 600px) {
.bdc section { padding: 64px 0; }
.bdc .views-grid, .bdc .steps-grid { grid-template-columns: 1fr; }
.bdc .hero-ctas .btn { width: 100%; }
}
/* keep the background layers visible inside LandingLayout */
.bdc .bg-grid-layer, .bdc .bg-glow-top { z-index: 0; }
.bdc main { position: relative; z-index: 1; }
`;
