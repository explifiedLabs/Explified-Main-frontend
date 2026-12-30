import React, { useEffect, useRef } from "react";

/* Ported from easy_approve_by_explified_trello_power_up_landing_page.html. The markup and script are the original ones;
   all CSS is scoped under .eap. Navbar and Footer come from LandingLayout. */
export default function EasyApproveLanding() {
  const host = useRef(null);

  useEffect(() => {
    document.title = 'Easy Approve by Explified — Get Approvals Done Without Leaving Trello';
    let meta = document.querySelector('meta[name="description"]');
    if (!meta) {
      meta = document.createElement("meta");
      meta.name = "description";
      document.head.appendChild(meta);
    }
    meta.content = 'Easy Approve by Explified — Get Approvals Done Without Leaving Trello';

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
    <div className="eap">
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
         2. HERO SECTION & REALISTIC TRELLO BOARD SHOWCASE
         ====================================================================== -->
    <section class="hero">
      <!-- Subtle Floating Category Tags on Wide Screens -->
      <span class="hero-float-tag" style="top: 64px; left: 4%;">Board utilities</span>
      <span class="hero-float-tag" style="top: 160px; right: 4%;">Communication</span>
      <span class="hero-float-tag" style="top: 290px; left: 5%;">Multi-Approver</span>
      <span class="hero-float-tag" style="top: 320px; right: 5%;">1-Click Decisions</span>

      <div class="container">
        <div class="hero-badge">
          <svg width="20" height="20" viewBox="0 0 64 64" fill="none" aria-hidden="true">
            <path d="M32 3L39 7.5L47.5 6.5L51.5 14L59 17.5L58.5 26L62 33L58 40L58.5 48.5L51 52L46.5 59L38.5 57.5L32 61.5L25 57L16.5 58.5L13 51L5.5 47L6.5 38.5L2.5 32L6.5 24.5L5.5 16L13 13L17 5.5L25.5 7L32 3Z" fill="#4ade80" stroke="#052e16" stroke-width="2.2" stroke-linejoin="round" />
            <path d="M22 33L29 40L44 23" stroke="#052e16" stroke-width="5.2" stroke-linecap="round" stroke-linejoin="round" />
          </svg>
          <span>Made by Explified • 100+ Boards • Free Power-Up</span>
        </div>

        <h1 class="hero-title">
          Get approvals done
          <span class="accent-line"><span class="highlight">without leaving Trello.</span></span>
        </h1>

        <p class="hero-subtitle">
          Add one or more board members as approvers on any card. Reviewers see a live "Pending your approval" badge right on the card front — with one-click Approve or Decline from the card back or the Easy Approve popup.
        </p>

        <div class="hero-ctas">
          <a
            href="https://trello.com/power-ups/6a468ccfcafdf3b68af7fa8f/easy-approve"
            target="_blank"
            rel="noopener noreferrer"
            class="btn btn-primary"
          >
            Add Power-Up to Trello <span aria-hidden="true">→</span>
          </a>
          <a href="#demo" class="btn btn-secondary">
            Try Live Demo
          </a>
          <button type="button" class="btn btn-ghost open-install-modal">
            Quick Install Guide
          </button>
        </div>

        <!-- Hero Visual Showcase -->
        <div class="hero-showcase" aria-label="Easy Approve Trello Board Preview">
          <div class="hero-board-columns">
            <!-- Column 1: ToDo -->
            <div class="h-list">
              <div class="h-list-head"><span>ToDo</span><span style="color:#64748b;">2</span></div>
              <div class="h-card">
                <div class="h-card-title">deploy</div>
                <div class="h-card-meta">
                  <span class="ea-badge ea-badge-declined">Declined</span>
                  <span>💬 2</span>
                </div>
              </div>
              <div class="h-card">
                <div class="h-card-title">auth apis</div>
                <div class="h-card-meta">
                  <span class="ea-badge ea-badge-approved">Approved</span>
                  <span>💬 1</span>
                </div>
              </div>
            </div>

            <!-- Column 2: This Week -->
            <div class="h-list">
              <div class="h-list-head"><span>This Week</span><span style="color:#64748b;">2</span></div>
              <div class="h-card">
                <div class="h-card-title">fix ui</div>
                <div class="h-card-meta">
                  <span class="ea-badge ea-badge-pending-you">▲ Pending your approval</span>
                  <span>💬 1</span>
                </div>
              </div>
              <div class="h-card">
                <div class="h-card-title">build APIs</div>
                <div class="h-card-meta">
                  <span class="ea-badge ea-badge-pending-count">Pending (1/2)</span>
                  <span>💬 2</span>
                </div>
              </div>
            </div>

            <!-- Floating Easy Approve Board Popup -->
            <div class="h-popup">
              <div class="h-popup-head">
                <span style="display:inline-flex;align-items:center;gap:7px;">
                  <svg width="16" height="16" viewBox="0 0 64 64" fill="none" aria-hidden="true">
                    <path d="M32 3L39 7.5L47.5 6.5L51.5 14L59 17.5L58.5 26L62 33L58 40L58.5 48.5L51 52L46.5 59L38.5 57.5L32 61.5L25 57L16.5 58.5L13 51L5.5 47L6.5 38.5L2.5 32L6.5 24.5L5.5 16L13 13L17 5.5L25.5 7L32 3Z" fill="#4ade80" stroke="#052e16" stroke-width="2" />
                    <path d="M22 33L29 40L44 23" stroke="#052e16" stroke-width="5.2" stroke-linecap="round" stroke-linejoin="round" />
                  </svg>
                  Easy Approve Popup
                </span>
                <span class="ea-badge ea-badge-pending-you">2 pending</span>
              </div>

              <div class="h-popup-item">
                <div style="font-size:0.78rem;color:#cbd5e1;"><strong>explified</strong> requested your approval on <strong>fix ui</strong></div>
                <div style="display:flex;gap:8px;">
                  <a href="#demo" class="btn-approve" style="flex:1;text-align:center;">✓ Approve</a>
                  <a href="#demo" class="btn-decline" style="flex:1;text-align:center;">✕ Decline</a>
                </div>
              </div>

              <div class="h-popup-item">
                <div style="font-size:0.78rem;color:#cbd5e1;"><strong>Sarita</strong> requested your approval on <strong>build APIs</strong></div>
                <div style="display:flex;gap:8px;">
                  <a href="#demo" class="btn-approve" style="flex:1;text-align:center;">✓ Approve</a>
                  <a href="#demo" class="btn-decline" style="flex:1;text-align:center;">✕ Decline</a>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>

    <!-- ======================================================================
         3. INTERACTIVE EASY APPROVE LIVE DEMO (#demo)
         ====================================================================== -->
    <section id="demo">
      <div class="container">
        <div class="eyebrow">Interactive Live Demo</div>
        <h2 class="section-title">
          Click cards, switch reviewers, <span class="muted">approve in one click.</span>
        </h2>
        <p class="section-subtitle">
          Switch who is viewing the board to see dynamic "Pending your approval" badges update live. Request new approvers, approve or decline from the popup or card back, add an optional decline reason, and reset anytime.
        </p>

        <!-- Control Strip -->
        <div class="demo-control-strip">
          <div class="viewer-pills" role="group" aria-label="Viewing as perspective">
            <span class="viewer-label">Viewing as:</span>
            <button type="button" class="viewer-pill active" data-viewer="explified">explified (You)</button>
            <button type="button" class="viewer-pill" data-viewer="sarita">Sarita Mohanty</button>
            <button type="button" class="viewer-pill" data-viewer="abhay">Abhay</button>
          </div>

          <div class="demo-stats-group">
            <span class="stat-chip pending" id="statPending">Pending: 0</span>
            <span class="stat-chip approved" id="statApproved">Approved: 0</span>
            <span class="stat-chip declined" id="statDeclined">Declined: 0</span>
            <button type="button" id="togglePopupBtn" class="btn btn-secondary btn-sm">Easy Approve (0)</button>
            <button type="button" id="resetDemoBtn" class="btn btn-ghost btn-sm">↻ Reset Demo</button>
          </div>
        </div>

        <!-- Synchronized Workspace: Board + Board Popup -->
        <div class="demo-workspace">
          <div id="demoBoard" class="demo-board"></div>

          <aside id="popupPanel" class="popup-panel" aria-label="Easy Approve Board Popup">
            <div class="popup-panel-head">
              <span>Easy Approve</span>
              <span id="popupBadgeCount" class="ea-badge ea-badge-pending-you">0 pending</span>
            </div>
            <div id="popupList" style="display:flex;flex-direction:column;gap:10px;"></div>
          </aside>
        </div>

        <!-- Interactive Card Back Inspector -->
        <div id="cardInspector" class="inspector-box"></div>
      </div>
    </section>

    <!-- ======================================================================
         4. BEFORE VS. AFTER COMPARISON STRIP
         ====================================================================== -->
    <section>
      <div class="container">
        <div class="eyebrow">Before vs. After</div>
        <h2 class="section-title">
          Stop chasing approvals <span class="muted">in scattered threads.</span>
        </h2>

        <div class="compare-grid">
          <div class="compare-card">
            <span style="font-size:0.78rem;font-weight:700;text-transform:uppercase;letter-spacing:0.1em;color:#f87171;">✕ Without Easy Approve</span>
            <h3 style="font-size:1.28rem;font-weight:700;margin-top:8px;">Hidden bottlenecks &amp; guesswork</h3>
            <ul class="compare-list">
              <li>• Approvals lost in DMs, Slack threads, and emails.</li>
              <li>• Endless @mention comment chains just to ask "looks good?"</li>
              <li>• Zero card-front visibility into what's waiting for sign-off.</li>
              <li>• Unclear whether 1/2 or all reviewers have actually approved.</li>
            </ul>
          </div>

          <div class="compare-card with-ea">
            <span style="font-size:0.78rem;font-weight:700;text-transform:uppercase;letter-spacing:0.1em;color:var(--accent-teal);">✓ With Easy Approve</span>
            <h3 style="font-size:1.28rem;font-weight:700;margin-top:8px;">Crystal-clear sign-off right in Trello</h3>
            <ul class="compare-list">
              <li>• Live semantic status badges right on Trello card fronts.</li>
              <li>• Multi-member approval tracking (e.g. Pending 1/2 → Approved).</li>
              <li>• One-click Approve or Decline from card back or top-bar popup.</li>
              <li>• Optional decline feedback captured right where the work lives.</li>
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
          Built for fast, accountable <span class="muted">sign-offs on Trello.</span>
        </h2>

        <div class="bento-grid">
          <!-- 1. Wide: Multi-member requests -->
          <div class="card bento-card span-7">
            <div>
              <div class="feature-icon" aria-hidden="true">
                <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                  <path d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2" />
                  <circle cx="9" cy="7" r="4" />
                  <path d="M23 21v-2a4 4 0 0 0-3-3.87" />
                  <path d="M16 3.13a4 4 0 0 1 0 7.75" />
                </svg>
              </div>
              <h3>Request approval from any number of board members</h3>
              <p>Add one or multiple Trello board members as approvers on any card using a searchable member picker.</p>
            </div>
            <div style="display:flex;align-items:center;gap:8px;flex-wrap:wrap;padding:12px;border-radius:12px;background:#0a1116;border:1px solid rgba(45,212,191,0.16);">
              <span class="mini-avatar" style="background:#3b82f6;margin-left:0;">EX</span>
              <span class="mini-avatar" style="background:#8b5cf6;">SM</span>
              <span class="mini-avatar" style="background:#0d9488;">AB</span>
              <span style="font-size:0.8rem;color:#cbd5e1;margin-left:6px;">Send Request (3) →</span>
            </div>
          </div>

          <!-- 2. Live status badges -->
          <div class="card bento-card span-5">
            <div>
              <div class="feature-icon" aria-hidden="true">
                <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                  <path d="M20.59 13.41l-7.17 7.17a2 2 0 0 1-2.83 0L2 12V2h10l8.59 8.59a2 2 0 0 1 0 2.82z" />
                  <line x1="7" y1="7" x2="7.01" y2="7" />
                </svg>
              </div>
              <h3>Live status badges on card front &amp; back</h3>
              <p>Always know what needs action at a glance without opening a single card.</p>
            </div>
            <div style="display:flex;flex-wrap:wrap;gap:6px;">
              <span class="ea-badge ea-badge-pending-you">▲ Pending your approval</span>
              <span class="ea-badge ea-badge-pending-count">Pending (1/2)</span>
              <span class="ea-badge ea-badge-approved">Approved</span>
              <span class="ea-badge ea-badge-declined">Declined</span>
            </div>
          </div>

          <!-- 3. One-click Approve / Decline -->
          <div class="card bento-card span-4">
            <div>
              <div class="feature-icon" aria-hidden="true">
                <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                  <polyline points="9 11 12 14 22 4" />
                  <path d="M21 12v7a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h11" />
                </svg>
              </div>
              <h3>One-click Approve or Decline</h3>
              <p>Reviewers act in a single click directly from the card back or the top-bar Easy Approve popup.</p>
            </div>
          </div>

          <!-- 4. Optional decline comment -->
          <div class="card bento-card span-4">
            <div>
              <div class="feature-icon" aria-hidden="true">
                <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                  <path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z" />
                </svg>
              </div>
              <h3>Optional comment when declining</h3>
              <p>Share clear reasoning when requesting changes — or submit without a comment for instant feedback.</p>
            </div>
          </div>

          <!-- 5. Board-wide pending view -->
          <div class="card bento-card span-4">
            <div>
              <div class="feature-icon" aria-hidden="true">
                <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                  <rect x="3" y="3" width="7" height="7" rx="1" />
                  <rect x="14" y="3" width="7" height="7" rx="1" />
                  <rect x="14" y="14" width="7" height="7" rx="1" />
                  <rect x="3" y="14" width="7" height="7" rx="1" />
                </svg>
              </div>
              <h3>Board-wide pending requests view</h3>
              <p>See every pending approval across all lists in one clean Easy Approve popup.</p>
            </div>
          </div>

          <!-- 6. Reset / Change approvers -->
          <div class="card bento-card" style="grid-column: span 12;">
            <div style="display:flex;align-items:center;justify-content:space-between;gap:20px;flex-wrap:wrap;">
              <div style="max-width:680px;">
                <div class="feature-icon" aria-hidden="true">
                  <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                    <polyline points="23 4 23 10 17 10" />
                    <path d="M20.49 15a9 9 0 1 1-2.12-9.36L23 10" />
                  </svg>
                </div>
                <h3>Reset, change approvers, or remove all reviewers anytime</h3>
                <p>When specs evolve or stakeholders shift, update reviewers or reset approvals straight from the card's Settings menu.</p>
              </div>
              <a
                href="https://trello.com/power-ups/6a468ccfcafdf3b68af7fa8f/easy-approve"
                target="_blank"
                rel="noopener noreferrer"
                class="btn btn-primary"
              >
                Add to Trello →
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>

    <!-- ======================================================================
         6. HOW IT WORKS (#workflow)
         ====================================================================== -->
    <section id="workflow">
      <div class="container">
        <div class="eyebrow">How It Works</div>
        <h2 class="section-title">
          Approvals from request to sign-off <span class="muted">in 4 steps.</span>
        </h2>

        <div class="steps-grid">
          <div class="card step-card">
            <div class="step-num">01</div>
            <h3>Add Easy Approve to your board</h3>
            <p>
              Install in seconds from the
              <a
                href="https://trello.com/power-ups/6a468ccfcafdf3b68af7fa8f/easy-approve"
                target="_blank"
                rel="noopener noreferrer"
                class="inline-link"
              >
                Trello Power-Up Directory
              </a>.
            </p>
          </div>
          <div class="card step-card">
            <div class="step-num">02</div>
            <h3>Pick approvers &amp; send request</h3>
            <p>Open any card, select one or more board members, and click Send Request.</p>
          </div>
          <div class="card step-card">
            <div class="step-num">03</div>
            <h3>Approve or decline in one click</h3>
            <p>Reviewers act straight from the card back or popup, with an optional decline reason.</p>
          </div>
          <div class="card step-card">
            <div class="step-num">04</div>
            <h3>Track live badges or reset anytime</h3>
            <p>Monitor live card-front progress or reset approvals whenever you're ready for re-review.</p>
          </div>
        </div>
      </div>
    </section>

    <!-- ======================================================================
         7. USE CASES INTERACTIVE SWITCHER (#use-cases)
         ========================================================================== -->
    <section id="use-cases">
      <div class="container">
        <div class="eyebrow">Use Cases</div>
        <h2 class="section-title">
          Built for every team <span class="muted">that needs fast sign-off.</span>
        </h2>

        <div id="ucTabs" class="uc-tabs-row" role="tablist" aria-label="Use Case Tabs"></div>
        <div id="ucPanel" class="card uc-panel"></div>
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
              <span>How many approvers can I add to a single Trello card?</span>
              <span class="faq-icon" aria-hidden="true">+</span>
            </button>
            <div class="faq-answer">
              <div class="faq-answer-inner">
                You can request approval from any number of board members on a single card. Easy Approve tracks each reviewer's decision individually and displays live progress like "Pending (1/2)".
              </div>
            </div>
          </div>

          <div class="faq-item">
            <button type="button" class="faq-question" aria-expanded="false">
              <span>Can I approve or decline without opening the card?</span>
              <span class="faq-icon" aria-hidden="true">+</span>
            </button>
            <div class="faq-answer">
              <div class="faq-answer-inner">
                Yes! Click the Easy Approve button in your board's top toolbar to open the Board Popup listing all cards awaiting your decision, and click Approve or Decline in one click.
              </div>
            </div>
          </div>

          <div class="faq-item">
            <button type="button" class="faq-question" aria-expanded="false">
              <span>Are decline comments mandatory?</span>
              <span class="faq-icon" aria-hidden="true">+</span>
            </button>
            <div class="faq-answer">
              <div class="faq-answer-inner">
                No. When declining a request, you can enter an optional reason so the requester knows what to fix, or click "Submit without a comment" to decline immediately.
              </div>
            </div>
          </div>

          <div class="faq-item">
            <button type="button" class="faq-question" aria-expanded="false">
              <span>What do the different status badges mean?</span>
              <span class="faq-icon" aria-hidden="true">+</span>
            </button>
            <div class="faq-answer">
              <div class="faq-answer-inner">
                "▲ Pending your approval" appears only for assigned reviewers who haven't acted yet. "Pending (1/2)" shows overall progress to everyone else. "Approved" means all assigned reviewers signed off, and "Declined" flags a card that needs revisions.
              </div>
            </div>
          </div>

          <div class="faq-item">
            <button type="button" class="faq-question" aria-expanded="false">
              <span>Can I reset approvals or change reviewers later?</span>
              <span class="faq-icon" aria-hidden="true">+</span>
            </button>
            <div class="faq-answer">
              <div class="faq-answer-inner">
                Yes. From the card back's Easy Approve gear menu, you can change approvers, reset existing approvals to pending for a fresh review round, or remove all reviewers anytime.
              </div>
            </div>
          </div>

          <div class="faq-item">
            <button type="button" class="faq-question" aria-expanded="false">
              <span>How fast is setup?</span>
              <span class="faq-icon" aria-hidden="true">+</span>
            </button>
            <div class="faq-answer">
              <div class="faq-answer-inner">
                Instant. Add Easy Approve from the Trello Power-Up Directory—no external accounts, complex configuration, or migration required.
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
          <h2>No more chasing people in DMs or comments.</h2>
          <p>
            Approvals live where the work already is. Install Easy Approve on your Trello board in seconds.
          </p>
          <div style="display:flex;flex-wrap:wrap;justify-content:center;gap:14px;">
            <a
              href="https://trello.com/power-ups/6a468ccfcafdf3b68af7fa8f/easy-approve"
              target="_blank"
              rel="noopener noreferrer"
              class="btn btn-primary"
            >
              Add Easy Approve to Trello <span aria-hidden="true">→</span>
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
       10. UNIFIED EXPLIFIED FOOTER (ALL 8 POWER-UPS)
       ======================================================================== -->
  

  <!-- ========================================================================
       INLINE DEMO MODAL: SELECT APPROVERS (MEMBER PICKER)
       ======================================================================== -->
  <div id="memberPickerModal" class="modal-backdrop" role="dialog" aria-modal="true" aria-labelledby="mpTitle">
    <div class="card modal-box">
      <button type="button" id="mpCloseBtn" class="modal-close" aria-label="Close">✕</button>
      <h3 id="mpTitle" style="font-size:1.12rem;font-weight:700;">Select Approvers</h3>
      <p style="font-size:0.8rem;color:var(--text-muted);margin-top:2px;">Choose one or more board members to review this card.</p>
      <input id="mpSearchInput" type="text" class="member-search" placeholder="Search for a member..." />
      <div id="mpList" class="member-pick-list"></div>
      <div style="display:flex;gap:10px;justify-content:flex-end;">
        <button type="button" id="mpCancelBtn" class="btn btn-secondary btn-sm">Cancel</button>
        <button type="button" id="mpSendBtn" class="btn btn-primary btn-sm">Send Request (0)</button>
      </div>
    </div>
  </div>

  <!-- ========================================================================
       INLINE DEMO MODAL: DECLINE REQUEST
       ======================================================================== -->
  <div id="declineModal" class="modal-backdrop" role="dialog" aria-modal="true" aria-labelledby="dmTitle">
    <div class="card modal-box">
      <button type="button" id="dmCloseBtn" class="modal-close" aria-label="Close">✕</button>
      <h3 id="dmTitle" style="font-size:1.12rem;font-weight:700;">Decline Request</h3>
      <p style="font-size:0.82rem;color:var(--text-muted);margin-top:4px;">Reason for declining (optional)</p>
      <textarea id="dmReasonInput" class="inspector-desc" placeholder="e.g. Needs updated unit tests before deploying..." style="min-height:92px;margin:10px 0 16px;"></textarea>
      <div style="display:flex;flex-wrap:wrap;gap:8px;justify-content:flex-end;">
        <button type="button" id="dmCancelBtn" class="btn btn-ghost btn-sm">Cancel</button>
        <button type="button" id="dmSubmitNoCommentBtn" class="btn-decline">Submit without a comment</button>
        <button type="button" id="dmSubmitWithCommentBtn" class="btn-approve">Submit</button>
      </div>
    </div>
  </div>

  <!-- ========================================================================
       11. QUICK INSTALL GUIDE MODAL
       ======================================================================== -->
  <div id="installModal" class="modal-backdrop" role="dialog" aria-modal="true" aria-labelledby="installTitle">
    <div class="card modal-box">
      <button type="button" id="closeInstallBtn" class="modal-close" aria-label="Close Modal">✕</button>
      <div style="display:flex;align-items:center;gap:12px;">
        <svg width="40" height="40" viewBox="0 0 64 64" fill="none" aria-hidden="true">
          <path d="M32 3L39 7.5L47.5 6.5L51.5 14L59 17.5L58.5 26L62 33L58 40L58.5 48.5L51 52L46.5 59L38.5 57.5L32 61.5L25 57L16.5 58.5L13 51L5.5 47L6.5 38.5L2.5 32L6.5 24.5L5.5 16L13 13L17 5.5L25.5 7L32 3Z" fill="#4ade80" stroke="#052e16" stroke-width="2.2" />
          <path d="M22 33L29 40L44 23" stroke="#052e16" stroke-width="5.2" stroke-linecap="round" stroke-linejoin="round" />
        </svg>
        <div>
          <h3 id="installTitle" style="font-size:1.15rem;font-weight:700;">Quick Install Guide</h3>
          <p style="font-size:0.82rem;color:var(--text-muted);">Easy Approve by Explified • Free Power-Up</p>
        </div>
      </div>

      <ol class="modal-steps">
        <li>
          <span class="modal-step-badge">1</span>
          <span>Open the official Easy Approve listing in the Trello Power-Up Directory.</span>
        </li>
        <li>
          <span class="modal-step-badge">2</span>
          <span>Click <strong style="color:#fff;">Add Power-Up</strong> and select any Trello board where you need approvals.</span>
        </li>
        <li>
          <span class="modal-step-badge">3</span>
          <span>Open any card, click <strong style="color:#fff;">Request for Approval</strong>, and pick your reviewers.</span>
        </li>
      </ol>

      <div class="modal-actions">
        <a
          href="https://trello.com/power-ups/6a468ccfcafdf3b68af7fa8f/easy-approve"
          target="_blank"
          rel="noopener noreferrer"
          class="btn btn-primary"
        >
          Open Easy Approve in Trello Directory →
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
       VANILLA JAVASCRIPT: LIVE APPROVAL DEMO, MODALS, USE CASES & FAQ
       ======================================================================== -->`;

function runPage(root) {
  let onKey;
  // Track timers so none keep running after leaving the page
  const timers = [];
  const setTimeout = (fn, ms) => { const id = window.setTimeout(fn, ms); timers.push(id); return id; };
  const setInterval = (fn, ms) => { const id = window.setInterval(fn, ms); timers.push(id); return id; };

      const POWER_UP_URL = 'https://trello.com/power-ups/6a468ccfcafdf3b68af7fa8f/easy-approve';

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

      copyPowerUpBtn.addEventListener('click', () => {
        const temp = document.createElement('input');
        temp.value = POWER_UP_URL;
        document.body.appendChild(temp);
        temp.select();
        try {
          document.execCommand('copy');
          copyPowerUpBtn.textContent = 'Copied!';
          showToast('Easy Approve Power-Up link copied!');
          setTimeout(() => { copyPowerUpBtn.textContent = 'Copy Power-Up Link'; }, 2000);
        } catch (err) {
          showToast('Link: ' + POWER_UP_URL);
        }
        document.body.removeChild(temp);
      });

      /* ----------------------------------------------------------------------
         3. INTERACTIVE EASY APPROVE LIVE DEMO
         ---------------------------------------------------------------------- */
      const members = [
        { id: 'explified', name: 'explified', handle: '@explified2', initials: 'EX', color: '#3b82f6' },
        { id: 'sarita', name: 'Sarita Mohanty', handle: '@saritamohanty1', initials: 'SM', color: '#8b5cf6' },
        { id: 'abhay', name: 'Abhay', handle: '@abhay_dev', initials: 'AB', color: '#0d9488' },
        { id: 'gautam', name: 'Gautam', handle: '@gautam_pm', initials: 'GA', color: '#f59e0b' },
        { id: 'surbhi', name: 'Surbhi', handle: '@surbhi_ux', initials: 'SU', color: '#ec4899' }
      ];

      function getMember(id) {
        return members.find((m) => m.id === id) || members[0];
      }

      function createInitialCards() {
        return [
          {
            id: 'build-apis',
            list: 'This Week',
            title: 'build APIs',
            desc: 'Finalize REST endpoints for approval status webhooks and card-front badges.',
            requestedBy: 'explified',
            reviewers: [
              { id: 'sarita', status: 'approved', reason: '' },
              { id: 'explified', status: 'pending', reason: '' }
            ],
            activity: [
              { text: 'Sarita Mohanty approved this card.', time: '2h ago' },
              { text: 'explified requested approval from Sarita Mohanty and explified.', time: '5h ago' }
            ]
          },
          {
            id: 'auth-apis',
            list: 'ToDo',
            title: 'auth apis',
            desc: 'OAuth token rotation and session expiry handling verified on staging.',
            requestedBy: 'explified',
            reviewers: [
              { id: 'sarita', status: 'approved', reason: '' },
              { id: 'abhay', status: 'approved', reason: '' }
            ],
            activity: [
              { text: 'Abhay approved this card (2/2).', time: '1d ago' },
              { text: 'Sarita Mohanty approved this card.', time: '1d ago' }
            ]
          },
          {
            id: 'fix-ui',
            list: 'This Week',
            title: 'fix ui',
            desc: 'Align purple approval badge padding inside dark-mode Trello cards.',
            requestedBy: 'sarita',
            reviewers: [
              { id: 'explified', status: 'pending', reason: '' }
            ],
            activity: [
              { text: 'Sarita Mohanty requested approval from explified.', time: '3h ago' }
            ]
          },
          {
            id: 'deploy',
            list: 'ToDo',
            title: 'deploy',
            desc: 'Push production build to Render and verify edge caching headers.',
            requestedBy: 'abhay',
            reviewers: [
              { id: 'explified', status: 'declined', reason: 'Needs updated env variable check before production deploy.' }
            ],
            activity: [
              { text: 'explified declined with reason: "Needs updated env variable check before production deploy."', time: '4h ago' }
            ]
          },
          {
            id: 'design',
            list: 'Review',
            title: 'design',
            desc: 'Polish sketchy emerald-green seal icon for Power-Up directory listing.',
            requestedBy: 'explified',
            reviewers: [],
            activity: [
              { text: 'explified created this card in Review.', time: '1d ago' }
            ]
          }
        ];
      }

      let demoCards = createInitialCards();
      let currentViewer = 'explified';
      let selectedCardId = 'build-apis';
      let declineTargetCardId = null;
      let mpSelectedIds = new Set();

      const demoBoardEl = root.querySelector('#demoBoard');
      const popupPanel = root.querySelector('#popupPanel');
      const popupListEl = root.querySelector('#popupList');
      const popupBadgeCount = root.querySelector('#popupBadgeCount');
      const togglePopupBtn = root.querySelector('#togglePopupBtn');
      const cardInspector = root.querySelector('#cardInspector');
      const statPendingEl = root.querySelector('#statPending');
      const statApprovedEl = root.querySelector('#statApproved');
      const statDeclinedEl = root.querySelector('#statDeclined');

      function getCardStatus(card) {
        if (!card.reviewers.length) return { type: 'none', approved: 0, total: 0 };
        const declinedBy = card.reviewers.find((r) => r.status === 'declined');
        const approved = card.reviewers.filter((r) => r.status === 'approved').length;
        const total = card.reviewers.length;
        if (declinedBy) return { type: 'declined', declinedBy, approved, total };
        if (approved === total) return { type: 'approved', approved, total };
        const viewerRev = card.reviewers.find((r) => r.id === currentViewer && r.status === 'pending');
        if (viewerRev) return { type: 'pending-you', approved, total };
        return { type: 'pending-count', approved, total };
      }

      function renderBadgeHTML(card) {
        const st = getCardStatus(card);
        if (st.type === 'none') return '<span class="ea-badge ea-badge-none">No approvers</span>';
        if (st.type === 'declined') return '<span class="ea-badge ea-badge-declined">Declined</span>';
        if (st.type === 'approved') return '<span class="ea-badge ea-badge-approved">Approved</span>';
        if (st.type === 'pending-you') return '<span class="ea-badge ea-badge-pending-you">▲ Pending your approval</span>';
        return `<span class="ea-badge ea-badge-pending-count">Pending (${st.approved}/${st.total})</span>`;
      }

      function renderStatsAndPopup() {
        let p = 0, a = 0, d = 0;
        const pendingForViewer = [];
        demoCards.forEach((c) => {
          const st = getCardStatus(c);
          if (st.type === 'approved') a++;
          else if (st.type === 'declined') d++;
          else if (st.type === 'pending-you' || st.type === 'pending-count') p++;

          if (c.reviewers.some((r) => r.id === currentViewer && r.status === 'pending')) {
            pendingForViewer.push(c);
          }
        });

        statPendingEl.textContent = `Pending: ${p}`;
        statApprovedEl.textContent = `Approved: ${a}`;
        statDeclinedEl.textContent = `Declined: ${d}`;
        togglePopupBtn.textContent = `Easy Approve (${pendingForViewer.length})`;
        popupBadgeCount.textContent = `${pendingForViewer.length} pending`;

        popupListEl.innerHTML = '';
        if (!pendingForViewer.length) {
          popupListEl.innerHTML = `<div style="padding:18px;text-align:center;font-size:0.82rem;color:#64748b;border:1px dashed rgba(255,255,255,0.1);border-radius:10px;">All caught up! No cards awaiting ${getMember(currentViewer).name}'s approval.</div>`;
          return;
        }

        pendingForViewer.forEach((c) => {
          const req = getMember(c.requestedBy);
          const item = document.createElement('div');
          item.className = 'popup-request-card';
          item.innerHTML = `
            <div style="font-size:0.8rem;color:#cbd5e1;">
              <strong>${req.name}</strong> requested your approval on <strong style="color:#fff;">${c.title}</strong>
            </div>
            <div style="display:flex;gap:8px;">
              <button type="button" class="btn-approve" data-act="approve" style="flex:1;">✓ Approve</button>
              <button type="button" class="btn-decline" data-act="decline" style="flex:1;">✕ Decline</button>
            </div>
          `;
          item.querySelector('[data-act="approve"]').addEventListener('click', () => approveCard(c.id));
          item.querySelector('[data-act="decline"]').addEventListener('click', () => openDeclineModal(c.id));
          popupListEl.appendChild(item);
        });
      }

      function renderBoard() {
        demoBoardEl.innerHTML = '';
        ['ToDo', 'This Week', 'Review'].forEach((listName) => {
          const listEl = document.createElement('div');
          listEl.className = 'demo-list';
          const listCards = demoCards.filter((c) => c.list === listName);
          listEl.innerHTML = `<div class="demo-list-head"><span>${listName}</span><span style="color:#64748b;">${listCards.length}</span></div>`;

          listCards.forEach((c) => {
            const btn = document.createElement('button');
            btn.type = 'button';
            btn.className = 'demo-card' + (c.id === selectedCardId ? ' selected' : '');
            const avatars = c.reviewers
              .map((r) => {
                const m = getMember(r.id);
                return `<span class="mini-avatar" style="background:${m.color};" title="${m.name}">${m.initials}</span>`;
              })
              .join('');
            btn.innerHTML = `
              <div class="demo-card-title">${c.title}</div>
              <div>${renderBadgeHTML(c)}</div>
              <div class="demo-card-foot">
                <span>💬 ${c.activity.length}</span>
                <span class="avatar-stack">${avatars}</span>
              </div>
            `;
            btn.addEventListener('click', () => {
              selectedCardId = c.id;
              renderAll();
            });
            listEl.appendChild(btn);
          });

          demoBoardEl.appendChild(listEl);
        });
      }

      function renderInspector() {
        const card = demoCards.find((c) => c.id === selectedCardId) || demoCards[0];
        const st = getCardStatus(card);
        const viewerRev = card.reviewers.find((r) => r.id === currentViewer);

        let summaryHTML = '';
        if (st.type === 'declined') {
          const dm = getMember(st.declinedBy.id);
          summaryHTML = `
            <div class="summary-bar-status declined">Declined by ${dm.name}.</div>
            ${st.declinedBy.reason ? `<div class="declined-reason-banner"><strong>Reason:</strong> ${st.declinedBy.reason}</div>` : ''}
          `;
        } else if (st.type === 'approved') {
          summaryHTML = `<div class="summary-bar-status approved">Approved by all reviewers (${st.approved}/${st.total}).</div>`;
        } else if (st.total > 0) {
          summaryHTML = `<div class="summary-bar-status">Pending — requires a minimum of ${st.total} approval${st.total > 1 ? 's' : ''} (${st.approved}/${st.total} so far).</div>`;
        }

        const reviewersHTML = card.reviewers.length
          ? card.reviewers
              .map((r) => {
                const m = getMember(r.id);
                const badgeCls =
                  r.status === 'approved' ? 'ea-badge-approved' : r.status === 'declined' ? 'ea-badge-declined' : 'ea-badge-pending-count';
                const badgeTxt = r.status === 'approved' ? 'Approved' : r.status === 'declined' ? 'Declined' : 'Pending';
                return `
                  <div class="reviewer-row">
                    <div class="reviewer-info">
                      <span class="mini-avatar" style="width:28px;height:28px;font-size:0.7rem;background:${m.color};margin-left:0;">${m.initials}</span>
                      <div>
                        <div style="font-size:0.86rem;font-weight:700;color:#f8fafc;">${m.name}</div>
                        <div style="font-size:0.72rem;color:#64748b;">${m.handle}</div>
                      </div>
                    </div>
                    <span class="ea-badge ${badgeCls}">${badgeTxt}</span>
                  </div>
                `;
              })
              .join('')
          : '<div style="font-size:0.84rem;color:#64748b;padding:10px 0;">No approvers assigned yet. Click "+ Request Approval" to add reviewers.</div>';

        cardInspector.innerHTML = `
          <div class="inspector-head">
            <div>
              <div style="display:flex;align-items:center;gap:10px;flex-wrap:wrap;">
                <h3 style="font-size:1.25rem;font-weight:800;">${card.title}</h3>
                <span style="font-size:0.74rem;padding:2px 9px;border-radius:6px;background:rgba(255,255,255,0.06);color:#94a3b8;">in ${card.list}</span>
                ${renderBadgeHTML(card)}
              </div>
              <p style="font-size:0.8rem;color:#64748b;margin-top:4px;">Card Back Inspector • Viewing as <strong style="color:#5eead4;">${getMember(currentViewer).name}</strong></p>
            </div>

            <div class="inspector-actions">
              <button type="button" id="openPickerBtn" class="btn btn-primary btn-sm">
                ${card.reviewers.length ? 'Change Approvers' : '+ Request Approval'}
              </button>
              <button type="button" id="gearBtn" class="gear-btn" aria-label="Approval Settings">⚙</button>
              <div id="gearMenu" class="gear-menu">
                <button type="button" id="gmChangeBtn">Change approvers...</button>
                <button type="button" id="gmResetBtn">Reset approvals...</button>
                <button type="button" id="gmRemoveBtn" class="danger">Remove all reviewers...</button>
              </div>
            </div>
          </div>

          <div class="inspector-grid">
            <div>
              <div style="font-size:0.76rem;font-weight:700;text-transform:uppercase;letter-spacing:0.08em;color:#64748b;margin-bottom:8px;">
                Easy Approve — Reviewers
              </div>
              ${reviewersHTML}
              ${summaryHTML}

              ${
                viewerRev
                  ? `<div style="display:flex;gap:10px;margin-top:14px;flex-wrap:wrap;">
                      <button type="button" id="cbApproveBtn" class="btn-approve">✓ Approve</button>
                      <button type="button" id="cbDeclineBtn" class="btn-decline">✕ Decline</button>
                    </div>`
                  : ''
              }

              <div style="margin-top:18px;">
                <label for="cbDescInput" style="font-size:0.76rem;font-weight:700;text-transform:uppercase;letter-spacing:0.08em;color:#64748b;">Description</label>
                <textarea id="cbDescInput" class="inspector-desc">${card.desc}</textarea>
              </div>
            </div>

            <div>
              <div style="font-size:0.76rem;font-weight:700;text-transform:uppercase;letter-spacing:0.08em;color:#64748b;">Activity &amp; Comments</div>
              <div class="activity-log">
                ${card.activity
                  .map(
                    (act) => `
                  <div class="activity-item">
                    <div>${act.text}</div>
                    <div class="activity-time">${act.time}</div>
                  </div>
                `
                  )
                  .join('')}
              </div>
            </div>
          </div>
        `;

        root.querySelector('#openPickerBtn').addEventListener('click', openMemberPicker);

        const gearBtn = root.querySelector('#gearBtn');
        const gearMenu = root.querySelector('#gearMenu');
        gearBtn.addEventListener('click', (e) => {
          e.stopPropagation();
          gearMenu.classList.toggle('open');
        });
        root.querySelector('#gmChangeBtn').addEventListener('click', () => {
          gearMenu.classList.remove('open');
          openMemberPicker();
        });
        root.querySelector('#gmResetBtn').addEventListener('click', () => {
          gearMenu.classList.remove('open');
          card.reviewers.forEach((r) => { r.status = 'pending'; r.reason = ''; });
          card.activity.unshift({ text: `${getMember(currentViewer).name} reset all approvals to Pending.`, time: 'Just now' });
          renderAll();
          showToast(`Reset approvals on "${card.title}"`);
        });
        root.querySelector('#gmRemoveBtn').addEventListener('click', () => {
          gearMenu.classList.remove('open');
          card.reviewers = [];
          card.activity.unshift({ text: `${getMember(currentViewer).name} removed all reviewers.`, time: 'Just now' });
          renderAll();
          showToast(`Removed all reviewers from "${card.title}"`);
        });

        const cbApp = root.querySelector('#cbApproveBtn');
        const cbDec = root.querySelector('#cbDeclineBtn');
        if (cbApp) cbApp.addEventListener('click', () => approveCard(card.id));
        if (cbDec) cbDec.addEventListener('click', () => openDeclineModal(card.id));

        root.querySelector('#cbDescInput').addEventListener('input', (e) => {
          card.desc = e.target.value;
        });
      }

      function approveCard(cardId) {
        const card = demoCards.find((c) => c.id === cardId);
        if (!card) return;
        const rev = card.reviewers.find((r) => r.id === currentViewer);
        if (!rev) return;
        rev.status = 'approved';
        rev.reason = '';
        card.activity.unshift({ text: `${getMember(currentViewer).name} approved this card.`, time: 'Just now' });
        renderAll();
        showToast(`Approved "${card.title}"!`);
      }

      function renderAll() {
        renderStatsAndPopup();
        renderBoard();
        renderInspector();
      }

      // Close gear menu on outside click
      document.addEventListener('click', () => {
        const gm = root.querySelector('#gearMenu');
        if (gm) gm.classList.remove('open');
      });

      // Viewer Perspective Switcher
      root.querySelectorAll('.viewer-pill').forEach((pill) => {
        pill.addEventListener('click', () => {
          root.querySelectorAll('.viewer-pill').forEach((p) => p.classList.remove('active'));
          pill.classList.add('active');
          currentViewer = pill.dataset.viewer;
          renderAll();
        });
      });

      togglePopupBtn.addEventListener('click', () => {
        popupPanel.classList.toggle('hidden');
      });

      root.querySelector('#resetDemoBtn').addEventListener('click', () => {
        demoCards = createInitialCards();
        selectedCardId = 'build-apis';
        renderAll();
        showToast('Demo reset to default board state!');
      });

      /* Member Picker Modal */
      const memberPickerModal = root.querySelector('#memberPickerModal');
      const mpSearchInput = root.querySelector('#mpSearchInput');
      const mpList = root.querySelector('#mpList');
      const mpSendBtn = root.querySelector('#mpSendBtn');

      function openMemberPicker() {
        const card = demoCards.find((c) => c.id === selectedCardId);
        mpSelectedIds = new Set(card ? card.reviewers.map((r) => r.id) : []);
        mpSearchInput.value = '';
        renderMemberPickerList();
        memberPickerModal.classList.add('open');
        mpSearchInput.focus();
      }

      function renderMemberPickerList() {
        const q = mpSearchInput.value.trim().toLowerCase();
        const filtered = members.filter((m) => m.name.toLowerCase().includes(q) || m.handle.toLowerCase().includes(q));
        mpList.innerHTML = '';
        filtered.forEach((m) => {
          const checked = mpSelectedIds.has(m.id);
          const row = document.createElement('label');
          row.className = 'member-pick-row';
          row.innerHTML = `
            <div style="display:flex;align-items:center;gap:10px;">
              <span class="mini-avatar" style="width:28px;height:28px;font-size:0.7rem;background:${m.color};margin-left:0;">${m.initials}</span>
              <div>
                <div style="font-size:0.86rem;font-weight:700;color:#f8fafc;">${m.name}</div>
                <div style="font-size:0.72rem;color:#64748b;">${m.handle}</div>
              </div>
            </div>
            <input type="checkbox" ${checked ? 'checked' : ''} style="width:17px;height:17px;accent-color:#2dd4bf;" />
          `;
          row.querySelector('input').addEventListener('change', (e) => {
            if (e.target.checked) mpSelectedIds.add(m.id);
            else mpSelectedIds.delete(m.id);
            mpSendBtn.textContent = `Send Request (${mpSelectedIds.size})`;
          });
          mpList.appendChild(row);
        });
        mpSendBtn.textContent = `Send Request (${mpSelectedIds.size})`;
      }

      mpSearchInput.addEventListener('input', renderMemberPickerList);
      root.querySelector('#mpCloseBtn').addEventListener('click', () => memberPickerModal.classList.remove('open'));
      root.querySelector('#mpCancelBtn').addEventListener('click', () => memberPickerModal.classList.remove('open'));
      mpSendBtn.addEventListener('click', () => {
        const card = demoCards.find((c) => c.id === selectedCardId);
        if (!card) return;
        card.reviewers = Array.from(mpSelectedIds).map((id) => ({ id, status: 'pending', reason: '' }));
        card.requestedBy = currentViewer;
        card.activity.unshift({
          text: `${getMember(currentViewer).name} requested approval from ${card.reviewers.map((r) => getMember(r.id).name).join(', ') || 'no one'}.`,
          time: 'Just now'
        });
        memberPickerModal.classList.remove('open');
        renderAll();
        showToast(`Sent approval request to ${card.reviewers.length} member(s)!`);
      });

      /* Decline Request Modal */
      const declineModal = root.querySelector('#declineModal');
      const dmReasonInput = root.querySelector('#dmReasonInput');

      function openDeclineModal(cardId) {
        declineTargetCardId = cardId;
        dmReasonInput.value = '';
        declineModal.classList.add('open');
        dmReasonInput.focus();
      }

      function applyDecline(withComment) {
        const card = demoCards.find((c) => c.id === declineTargetCardId);
        if (!card) return;
        const rev = card.reviewers.find((r) => r.id === currentViewer);
        if (!rev) return;
        const reason = withComment ? dmReasonInput.value.trim() : '';
        rev.status = 'declined';
        rev.reason = reason;
        card.activity.unshift({
          text: reason
            ? `${getMember(currentViewer).name} declined with reason: "${reason}"`
            : `${getMember(currentViewer).name} declined this card.`,
          time: 'Just now'
        });
        declineModal.classList.remove('open');
        renderAll();
        showToast(`Declined "${card.title}"`);
      }

      root.querySelector('#dmCloseBtn').addEventListener('click', () => declineModal.classList.remove('open'));
      root.querySelector('#dmCancelBtn').addEventListener('click', () => declineModal.classList.remove('open'));
      root.querySelector('#dmSubmitWithCommentBtn').addEventListener('click', () => applyDecline(true));
      root.querySelector('#dmSubmitNoCommentBtn').addEventListener('click', () => applyDecline(false));

      document.addEventListener("keydown", onKey = (e) => {
        if (e.key === 'Escape') {
          installModal.classList.remove('open');
          memberPickerModal.classList.remove('open');
          declineModal.classList.remove('open');
        }
      });

      renderAll();

      /* ----------------------------------------------------------------------
         4. USE CASES INTERACTIVE SWITCHER
         ---------------------------------------------------------------------- */
      const useCases = [
        { id: 'eng', tab: 'Engineering & QA', title: 'Sign off on PRs and production deploys', desc: 'Require approvals from both Tech Lead and QA before moving a card to Ready for Release.', card: 'deploy API v2.4', list: 'Ready for Release', badge: 'Pending (1/2)', badgeCls: 'ea-badge-pending-count', approvers: ['EX', 'SM'] },
        { id: 'design', tab: 'Design Reviews', title: 'Unblock UI mockups without Slack threads', desc: 'Request feedback straight on the Figma card. Designers get clear decline notes if tweaks are needed.', card: 'Homepage Dark Hero', list: 'Design Review', badge: '▲ Pending your approval', badgeCls: 'ea-badge-pending-you', approvers: ['SU', 'EX'] },
        { id: 'product', tab: 'Product Specs', title: 'Align stakeholders on PRDs before sprint kickoff', desc: 'Keep a permanent card-level trail showing exactly who signed off on each feature spec.', card: 'Q4 Billing Spec', list: 'Spec Approval', badge: 'Approved', badgeCls: 'ea-badge-approved', approvers: ['GA', 'EX', 'SM'] },
        { id: 'marketing', tab: 'Marketing & Content', title: 'Approve blog posts, ads, and launch copy fast', desc: 'Editors review copy cards directly from the Easy Approve popup—zero digging through comments.', card: 'Launch Announcement', list: 'Editorial Review', badge: '▲ Pending your approval', badgeCls: 'ea-badge-pending-you', approvers: ['SM', 'AB'] },
        { id: 'client', tab: 'Client Sign-Off', title: 'Capture clear approval before shipping deliverables', desc: 'Know immediately when a deliverable is approved or declined with an optional revision reason.', card: 'Brand Guidelines PDF', list: 'Client Review', badge: 'Declined', badgeCls: 'ea-badge-declined', approvers: ['GA'] },
        { id: 'ops', tab: 'Operations', title: 'Streamline vendor contracts and budget requests', desc: 'Track multi-stakeholder sign-offs cleanly across your procurement and operations boards.', card: 'Annual Cloud Renewal', list: 'Finance Sign-Off', badge: 'Approved', badgeCls: 'ea-badge-approved', approvers: ['EX', 'GA'] }
      ];

      const ucTabs = root.querySelector('#ucTabs');
      const ucPanel = root.querySelector('#ucPanel');
      let activeUc = 'eng';

      function renderUseCases() {
        ucTabs.innerHTML = '';
        useCases.forEach((u) => {
          const btn = document.createElement('button');
          btn.type = 'button';
          btn.className = 'uc-tab' + (u.id === activeUc ? ' active' : '');
          btn.textContent = u.tab;
          btn.addEventListener('click', () => {
            activeUc = u.id;
            renderUseCases();
          });
          ucTabs.appendChild(btn);
        });

        const cur = useCases.find((u) => u.id === activeUc);
        ucPanel.innerHTML = `
          <div>
            <span class="nav-product-badge" style="margin-bottom:12px;">${cur.tab}</span>
            <h3 style="font-size:1.35rem;font-weight:800;margin-bottom:8px;">${cur.title}</h3>
            <p style="font-size:0.94rem;color:var(--text-muted);line-height:1.65;">${cur.desc}</p>
          </div>
          <div class="uc-mock-card">
            <div style="font-size:0.72rem;font-weight:700;text-transform:uppercase;color:#64748b;">Sample Card • ${cur.list}</div>
            <div style="font-size:1rem;font-weight:700;color:#f8fafc;">${cur.card}</div>
            <div><span class="ea-badge ${cur.badgeCls}">${cur.badge}</span></div>
            <div class="avatar-stack" style="margin-top:4px;">
              ${cur.approvers.map((ini, i) => `<span class="mini-avatar" style="background:${['#3b82f6','#8b5cf6','#0d9488'][i%3]};width:24px;height:24px;font-size:0.65rem;">${ini}</span>`).join('')}
            </div>
          </div>
        `;
      }
      renderUseCases();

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

const CSS = String.raw`.eap {
      --bg-obsidian: #040808;
      --bg-card: rgba(8, 22, 21, 0.72);
      --bg-card-solid: #071413;
      --bg-trello: #0b1015;
      --bg-trello-list: #11161c;
      --bg-trello-card: #182028;
      --bg-trello-modal: #141a22;
      --bg-input: #0a0f14;
      --border-subtle: rgba(45, 212, 191, 0.16);
      --border-strong: rgba(45, 212, 191, 0.38);
      --accent-teal: #2dd4bf;
      --accent-teal-dark: #14b8a6;
      --accent-green: #4ade80;
      --accent-green-mid: #22c55e;
      --badge-pending-you: #7e22ce;
      --badge-pending-count: #5b4b7a;
      --badge-approved: #15803d;
      --badge-declined: #b91c1c;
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
.eap *, .eap *::before, .eap *::after {
      box-sizing: border-box;
      margin: 0;
      padding: 0;
    }
.eap {
      scroll-behavior: smooth;
      background-color: var(--bg-obsidian);
      color: var(--text-white);
      font-family: var(--font-sans);
      -webkit-font-smoothing: antialiased;
      -moz-osx-font-smoothing: grayscale;
    }
.eap {
      background-color: var(--bg-obsidian);
      color: var(--text-white);
      line-height: 1.6;
      overflow-x: hidden;
      position: relative;
    }
.eap .bg-grid-layer {
      position: fixed;
      inset: 0;
      z-index: -2;
      background-image:
        linear-gradient(to right, rgba(45, 212, 191, 0.05) 1px, transparent 1px),
        linear-gradient(to bottom, rgba(45, 212, 191, 0.05) 1px, transparent 1px);
      background-size: 56px 56px;
      mask-image: radial-gradient(ellipse 85% 70% at 50% 18%, #000 38%, transparent 100%);
      -webkit-mask-image: radial-gradient(ellipse 85% 70% at 50% 18%, #000 38%, transparent 100%);
      pointer-events: none;
    }
.eap .bg-glow-top {
      position: fixed;
      top: -190px;
      left: 50%;
      transform: translateX(-50%);
      width: 980px;
      max-width: 125vw;
      height: 540px;
      background:
        radial-gradient(ellipse at 42% 40%, rgba(20, 184, 166, 0.16) 0%, rgba(45, 212, 191, 0.05) 45%, transparent 72%),
        radial-gradient(ellipse at 65% 48%, rgba(74, 222, 128, 0.1) 0%, transparent 64%);
      z-index: -1;
      pointer-events: none;
    }
.eap a { color: inherit; text-decoration: none; }
.eap button, .eap input, .eap textarea, .eap select { font-family: inherit; color: inherit; }
.eap .container {
      width: 100%;
      max-width: 1200px;
      margin: 0 auto;
      padding: 0 20px;
    }
.eap section {
      padding: 86px 0;
      position: relative;
    }
.eap .btn {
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
.eap .btn-primary {
      background: linear-gradient(135deg, #2dd4bf 0%, #14b8a6 100%);
      color: #041312;
      box-shadow: 0 0 28px rgba(45, 212, 191, 0.36), inset 0 1px 0 rgba(255, 255, 255, 0.45);
    }
.eap .btn-primary:hover {
      transform: translateY(-2px);
      box-shadow: 0 8px 36px rgba(45, 212, 191, 0.55), inset 0 1px 0 rgba(255, 255, 255, 0.55);
    }
.eap .btn-secondary {
      background: rgba(8, 22, 21, 0.88);
      color: var(--text-white);
      border-color: var(--border-strong);
      backdrop-filter: blur(8px);
    }
.eap .btn-secondary:hover {
      background: rgba(45, 212, 191, 0.12);
      border-color: var(--accent-teal);
      transform: translateY(-2px);
    }
.eap .btn-ghost {
      background: transparent;
      color: var(--text-muted);
      padding: 10px 16px;
      font-weight: 600;
    }
.eap .btn-ghost:hover { color: var(--accent-teal); }
.eap .btn-sm { padding: 8px 16px; font-size: 0.84rem; }
.eap .btn-approve {
      background: #16a34a;
      color: #ffffff;
      border-radius: 8px;
      padding: 7px 14px;
      font-size: 0.82rem;
      font-weight: 700;
      border: 1px solid rgba(74, 222, 128, 0.35);
      cursor: pointer;
      transition: background 0.16s ease, transform 0.16s ease;
    }
.eap .btn-approve:hover { background: #15803d; transform: translateY(-1px); }
.eap .btn-decline {
      background: #b91c1c;
      color: #ffffff;
      border-radius: 8px;
      padding: 7px 14px;
      font-size: 0.82rem;
      font-weight: 700;
      border: 1px solid rgba(248, 113, 113, 0.35);
      cursor: pointer;
      transition: background 0.16s ease, transform 0.16s ease;
    }
.eap .btn-decline:hover { background: #991b1b; transform: translateY(-1px); }
.eap .card {
      background: linear-gradient(180deg, var(--bg-card) 0%, rgba(6, 17, 16, 0.95) 100%);
      border: 1px solid var(--border-subtle);
      border-radius: var(--radius-lg);
      backdrop-filter: blur(12px);
      -webkit-backdrop-filter: blur(12px);
      transition: border-color var(--transition), transform var(--transition), box-shadow var(--transition);
    }
.eap .card:hover {
      border-color: var(--border-strong);
      transform: translateY(-2px);
      box-shadow: 0 18px 42px -18px rgba(0, 0, 0, 0.82), 0 0 28px -10px rgba(45, 212, 191, 0.18);
    }
.eap .eyebrow {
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
.eap .eyebrow::before {
      content: '';
      width: 24px;
      height: 1.5px;
      background: var(--accent-teal);
    }
.eap .section-title {
      font-size: clamp(2rem, 4vw, 2.85rem);
      font-weight: 800;
      letter-spacing: -0.03em;
      line-height: 1.12;
      margin-bottom: 14px;
    }
.eap .section-title .muted { color: var(--text-muted); }
.eap .section-subtitle {
      color: var(--text-muted);
      font-size: 1.04rem;
      max-width: 680px;
    }
.eap .ea-badge {
      display: inline-flex;
      align-items: center;
      gap: 5px;
      padding: 3px 9px;
      border-radius: 6px;
      font-size: 0.72rem;
      font-weight: 700;
      line-height: 1.3;
      white-space: nowrap;
    }
.eap .ea-badge-pending-you {
      background: linear-gradient(135deg, #7e22ce, #9333ea);
      color: #f8fafc;
      box-shadow: 0 0 12px rgba(147, 51, 234, 0.35);
    }
.eap .ea-badge-pending-count {
      background: #5b4b7a;
      color: #f1f5f9;
    }
.eap .ea-badge-approved {
      background: #15803d;
      color: #f0fdf4;
    }
.eap .ea-badge-declined {
      background: #b91c1c;
      color: #fef2f2;
    }
.eap .ea-badge-none {
      background: rgba(148, 163, 184, 0.14);
      color: #94a3b8;
    }
.eap .navbar {
      position: sticky;
      top: 0;
      z-index: 100;
      background: rgba(4, 8, 8, 0.84);
      backdrop-filter: blur(16px);
      -webkit-backdrop-filter: blur(16px);
      border-bottom: 1px solid rgba(45, 212, 191, 0.12);
    }
.eap .nav-inner {
      display: flex;
      align-items: center;
      justify-content: space-between;
      height: 70px;
      gap: 18px;
    }
.eap .brand-link {
      display: inline-flex;
      align-items: center;
      gap: 10px;
      font-weight: 700;
      font-size: 1.08rem;
      letter-spacing: -0.02em;
    }
.eap .brand-divider { color: rgba(255, 255, 255, 0.22); font-weight: 300; }
.eap .nav-product-badge {
      display: inline-flex;
      align-items: center;
      gap: 7px;
      padding: 4px 12px 4px 7px;
      border-radius: var(--radius-pill);
      background: rgba(74, 222, 128, 0.12);
      border: 1px solid rgba(74, 222, 128, 0.36);
      font-size: 0.86rem;
      font-weight: 600;
      color: #bbf7d0;
    }
.eap .nav-links {
      display: flex;
      align-items: center;
      gap: 24px;
      list-style: none;
    }
.eap .nav-links a {
      font-size: 0.9rem;
      font-weight: 500;
      color: var(--text-muted);
      transition: color var(--transition);
    }
.eap .nav-links a:hover { color: var(--text-white); }
.eap .nav-actions { display: flex; align-items: center; gap: 10px; }
.eap .hamburger {
      display: none;
      background: rgba(8, 22, 21, 0.9);
      border: 1px solid var(--border-subtle);
      border-radius: 10px;
      width: 42px;
      height: 42px;
      align-items: center;
      justify-content: center;
      cursor: pointer;
    }
.eap .mobile-menu {
      display: none;
      flex-direction: column;
      gap: 8px;
      padding: 14px 20px 20px;
      border-top: 1px solid var(--border-subtle);
      background: rgba(4, 8, 8, 0.97);
    }
.eap .mobile-menu.open { display: flex; }
.eap .mobile-menu a, .eap .mobile-menu button {
      padding: 10px 12px;
      border-radius: 10px;
      font-size: 0.95rem;
      color: var(--text-muted);
      text-align: left;
      background: transparent;
      border: none;
      cursor: pointer;
    }
.eap .mobile-menu a:hover, .eap .mobile-menu button:hover {
      background: rgba(45, 212, 191, 0.08);
      color: var(--text-white);
    }
.eap .hero {
      padding: 72px 0 56px;
      text-align: center;
      position: relative;
    }
.eap .hero-float-tag {
      position: absolute;
      padding: 6px 14px;
      border-radius: var(--radius-pill);
      background: rgba(8, 22, 21, 0.8);
      border: 1px solid rgba(45, 212, 191, 0.2);
      font-size: 0.74rem;
      font-weight: 600;
      color: var(--text-slate);
      backdrop-filter: blur(8px);
      pointer-events: none;
    }
.eap .hero-badge {
      display: inline-flex;
      align-items: center;
      gap: 10px;
      padding: 7px 16px 7px 9px;
      border-radius: var(--radius-pill);
      background: rgba(8, 22, 21, 0.92);
      border: 1px solid var(--border-strong);
      font-size: 0.78rem;
      font-weight: 700;
      letter-spacing: 0.06em;
      text-transform: uppercase;
      color: #cbd5e1;
      margin-bottom: 26px;
      box-shadow: 0 0 26px rgba(45, 212, 191, 0.14);
    }
.eap .hero-title {
      font-size: clamp(2.5rem, 5.8vw, 4.4rem);
      font-weight: 800;
      line-height: 1.08;
      letter-spacing: -0.035em;
      max-width: 900px;
      margin: 0 auto 22px;
    }
.eap .hero-title .accent-line {
      display: block;
      margin-top: 6px;
      color: var(--text-muted);
    }
.eap .hero-title .highlight {
      color: var(--accent-teal);
      position: relative;
      display: inline-block;
    }
.eap .hero-title .highlight::after {
      content: '';
      position: absolute;
      left: 0;
      right: 0;
      bottom: -4px;
      height: 4px;
      border-radius: 4px;
      background: linear-gradient(90deg, #2dd4bf, #4ade80);
      box-shadow: 0 0 18px rgba(45, 212, 191, 0.85);
    }
.eap .hero-subtitle {
      font-size: clamp(1rem, 1.5vw, 1.15rem);
      color: var(--text-muted);
      max-width: 740px;
      margin: 0 auto 34px;
      line-height: 1.65;
    }
.eap .hero-ctas {
      display: flex;
      flex-wrap: wrap;
      align-items: center;
      justify-content: center;
      gap: 14px;
      margin-bottom: 52px;
    }
.eap .hero-showcase {
      max-width: 1020px;
      margin: 0 auto;
      position: relative;
      border-radius: 24px;
      border: 1px solid rgba(45, 212, 191, 0.28);
      background:
        radial-gradient(ellipse 75% 65% at 25% 15%, rgba(20, 184, 166, 0.14), transparent 60%),
        linear-gradient(145deg, #0b2239 0%, #0d1a2c 50%, #08151b 100%);
      padding: 24px;
      box-shadow: 0 34px 90px -20px rgba(0, 0, 0, 0.9), 0 0 60px -18px rgba(45, 212, 191, 0.18);
      text-align: left;
      overflow: hidden;
    }
.eap .hero-board-columns {
      display: grid;
      grid-template-columns: 1fr 1fr 1.05fr;
      gap: 16px;
      align-items: start;
    }
.eap .h-list {
      background: rgba(16, 22, 28, 0.94);
      border: 1px solid rgba(255, 255, 255, 0.08);
      border-radius: 14px;
      padding: 13px;
      display: flex;
      flex-direction: column;
      gap: 10px;
    }
.eap .h-list-head {
      display: flex;
      justify-content: space-between;
      align-items: center;
      font-size: 0.85rem;
      font-weight: 700;
      color: #e2e8f0;
      padding: 0 3px 2px;
    }
.eap .h-card {
      background: #182028;
      border: 1px solid rgba(255, 255, 255, 0.07);
      border-radius: 10px;
      padding: 11px 12px;
      display: flex;
      flex-direction: column;
      gap: 8px;
    }
.eap .h-card-title {
      font-size: 0.86rem;
      font-weight: 600;
      color: #f1f5f9;
    }
.eap .h-card-meta {
      display: flex;
      align-items: center;
      gap: 8px;
      flex-wrap: wrap;
      font-size: 0.72rem;
      color: #94a3b8;
    }
.eap .h-popup {
      background: #141a22;
      border: 1px solid rgba(74, 222, 128, 0.36);
      border-radius: 16px;
      padding: 14px;
      box-shadow: 0 24px 60px rgba(0, 0, 0, 0.78), 0 0 30px rgba(74, 222, 128, 0.14);
      display: flex;
      flex-direction: column;
      gap: 10px;
    }
.eap .h-popup-head {
      display: flex;
      align-items: center;
      justify-content: space-between;
      padding-bottom: 8px;
      border-bottom: 1px solid rgba(255, 255, 255, 0.08);
      font-size: 0.84rem;
      font-weight: 700;
    }
.eap .h-popup-item {
      background: #1c242e;
      border: 1px solid rgba(255, 255, 255, 0.07);
      border-radius: 10px;
      padding: 10px 11px;
      display: flex;
      flex-direction: column;
      gap: 8px;
    }
.eap .demo-control-strip {
      display: flex;
      align-items: center;
      justify-content: space-between;
      flex-wrap: wrap;
      gap: 14px;
      padding: 14px 18px;
      border-radius: var(--radius-md);
      background: rgba(8, 22, 21, 0.88);
      border: 1px solid var(--border-subtle);
      margin: 30px 0 20px;
    }
.eap .viewer-pills {
      display: flex;
      align-items: center;
      flex-wrap: wrap;
      gap: 8px;
    }
.eap .viewer-label {
      font-size: 0.78rem;
      font-weight: 700;
      text-transform: uppercase;
      letter-spacing: 0.08em;
      color: var(--text-slate);
      margin-right: 4px;
    }
.eap .viewer-pill {
      padding: 7px 14px;
      border-radius: var(--radius-pill);
      border: 1px solid rgba(255, 255, 255, 0.12);
      background: rgba(255, 255, 255, 0.04);
      color: #cbd5e1;
      font-size: 0.82rem;
      font-weight: 600;
      cursor: pointer;
      transition: all 0.18s ease;
    }
.eap .viewer-pill.active {
      background: linear-gradient(135deg, #2dd4bf, #14b8a6);
      color: #041312;
      border-color: transparent;
      box-shadow: 0 0 16px rgba(45, 212, 191, 0.35);
    }
.eap .demo-stats-group {
      display: flex;
      align-items: center;
      flex-wrap: wrap;
      gap: 8px;
    }
.eap .stat-chip {
      padding: 5px 11px;
      border-radius: var(--radius-pill);
      font-size: 0.76rem;
      font-weight: 700;
      background: rgba(255, 255, 255, 0.05);
      border: 1px solid rgba(255, 255, 255, 0.1);
      color: #cbd5e1;
    }
.eap .stat-chip.pending { border-color: rgba(147, 51, 234, 0.45); color: #e9d5ff; }
.eap .stat-chip.approved { border-color: rgba(34, 197, 94, 0.45); color: #bbf7d0; }
.eap .stat-chip.declined { border-color: rgba(239, 68, 68, 0.45); color: #fecaca; }
.eap .demo-workspace {
      display: grid;
      grid-template-columns: 1.45fr 0.75fr;
      gap: 18px;
      align-items: start;
    }
.eap .demo-board {
      background: var(--bg-trello);
      border: 1px solid rgba(45, 212, 191, 0.2);
      border-radius: 18px;
      padding: 16px;
      display: grid;
      grid-template-columns: repeat(3, 1fr);
      gap: 12px;
    }
.eap .demo-list {
      background: var(--bg-trello-list);
      border: 1px solid rgba(255, 255, 255, 0.06);
      border-radius: 12px;
      padding: 11px;
      display: flex;
      flex-direction: column;
      gap: 9px;
    }
.eap .demo-list-head {
      display: flex;
      justify-content: space-between;
      font-size: 0.82rem;
      font-weight: 700;
      color: #e2e8f0;
      padding: 0 3px;
    }
.eap .demo-card {
      text-align: left;
      background: var(--bg-trello-card);
      border: 1px solid rgba(255, 255, 255, 0.07);
      border-radius: 10px;
      padding: 11px;
      cursor: pointer;
      display: flex;
      flex-direction: column;
      gap: 8px;
      transition: border-color 0.16s ease, transform 0.16s ease, box-shadow 0.16s ease;
    }
.eap .demo-card:hover {
      border-color: rgba(45, 212, 191, 0.42);
      transform: translateY(-1px);
    }
.eap .demo-card.selected {
      border-color: var(--accent-teal);
      box-shadow: 0 0 18px rgba(45, 212, 191, 0.22);
    }
.eap .demo-card-title {
      font-size: 0.84rem;
      font-weight: 600;
      color: #f8fafc;
    }
.eap .demo-card-foot {
      display: flex;
      align-items: center;
      justify-content: space-between;
      font-size: 0.72rem;
      color: #94a3b8;
    }
.eap .avatar-stack {
      display: flex;
      align-items: center;
    }
.eap .mini-avatar {
      width: 21px;
      height: 21px;
      border-radius: 50%;
      font-size: 0.62rem;
      font-weight: 800;
      display: inline-flex;
      align-items: center;
      justify-content: center;
      border: 1.5px solid #182028;
      margin-left: -5px;
      color: #ffffff;
    }
.eap .mini-avatar:first-child { margin-left: 0; }
.eap .popup-panel {
      background: #141a22;
      border: 1px solid rgba(74, 222, 128, 0.32);
      border-radius: 18px;
      padding: 16px;
      display: flex;
      flex-direction: column;
      gap: 12px;
      box-shadow: 0 18px 40px rgba(0, 0, 0, 0.5);
    }
.eap .popup-panel.hidden { display: none; }
.eap .popup-panel-head {
      display: flex;
      align-items: center;
      justify-content: space-between;
      padding-bottom: 10px;
      border-bottom: 1px solid rgba(255, 255, 255, 0.08);
      font-size: 0.88rem;
      font-weight: 700;
    }
.eap .popup-request-card {
      background: #1c242e;
      border: 1px solid rgba(255, 255, 255, 0.08);
      border-radius: 11px;
      padding: 12px;
      display: flex;
      flex-direction: column;
      gap: 9px;
    }
.eap .inspector-box {
      margin-top: 18px;
      background: var(--bg-trello-modal);
      border: 1px solid rgba(45, 212, 191, 0.26);
      border-radius: 18px;
      padding: 22px;
    }
.eap .inspector-head {
      display: flex;
      align-items: flex-start;
      justify-content: space-between;
      gap: 14px;
      flex-wrap: wrap;
      padding-bottom: 16px;
      border-bottom: 1px solid rgba(255, 255, 255, 0.08);
      margin-bottom: 18px;
    }
.eap .inspector-actions {
      display: flex;
      align-items: center;
      gap: 8px;
      position: relative;
      flex-wrap: wrap;
    }
.eap .gear-btn {
      width: 36px;
      height: 36px;
      border-radius: 8px;
      border: 1px solid rgba(255, 255, 255, 0.14);
      background: rgba(255, 255, 255, 0.05);
      color: #cbd5e1;
      cursor: pointer;
      display: inline-flex;
      align-items: center;
      justify-content: center;
      font-size: 1rem;
    }
.eap .gear-btn:hover { border-color: var(--accent-teal); color: #ffffff; }
.eap .gear-menu {
      position: absolute;
      right: 0;
      top: 42px;
      width: 210px;
      background: #1c242e;
      border: 1px solid rgba(255, 255, 255, 0.14);
      border-radius: 11px;
      padding: 6px;
      box-shadow: 0 20px 50px rgba(0, 0, 0, 0.85);
      display: none;
      z-index: 40;
    }
.eap .gear-menu.open { display: block; }
.eap .gear-menu button {
      width: 100%;
      text-align: left;
      padding: 9px 11px;
      border: none;
      background: transparent;
      color: #e2e8f0;
      font-size: 0.82rem;
      font-weight: 500;
      border-radius: 7px;
      cursor: pointer;
    }
.eap .gear-menu button:hover { background: rgba(45, 212, 191, 0.12); color: #5eead4; }
.eap .gear-menu button.danger:hover { background: rgba(239, 68, 68, 0.16); color: #fca5a5; }
.eap .inspector-grid {
      display: grid;
      grid-template-columns: 1.25fr 0.75fr;
      gap: 20px;
    }
.eap .reviewer-row {
      display: flex;
      align-items: center;
      justify-content: space-between;
      gap: 10px;
      padding: 10px 12px;
      border-radius: 10px;
      background: rgba(255, 255, 255, 0.03);
      border: 1px solid rgba(255, 255, 255, 0.06);
      margin-bottom: 8px;
      flex-wrap: wrap;
    }
.eap .reviewer-info {
      display: flex;
      align-items: center;
      gap: 10px;
    }
.eap .declined-reason-banner {
      padding: 11px 14px;
      border-radius: 10px;
      background: rgba(254, 202, 202, 0.14);
      border: 1px solid rgba(248, 113, 113, 0.42);
      color: #fecaca;
      font-size: 0.84rem;
      margin-top: 10px;
    }
.eap .summary-bar-status {
      padding: 10px 14px;
      border-radius: 10px;
      background: rgba(147, 51, 234, 0.12);
      border: 1px solid rgba(147, 51, 234, 0.32);
      color: #e9d5ff;
      font-size: 0.82rem;
      font-weight: 600;
      margin-top: 10px;
    }
.eap .summary-bar-status.approved {
      background: rgba(22, 163, 74, 0.14);
      border-color: rgba(74, 222, 128, 0.36);
      color: #bbf7d0;
    }
.eap .summary-bar-status.declined {
      background: rgba(185, 28, 28, 0.16);
      border-color: rgba(248, 113, 113, 0.42);
      color: #fecaca;
    }
.eap .inspector-desc {
      width: 100%;
      min-height: 70px;
      background: var(--bg-input);
      border: 1px solid rgba(255, 255, 255, 0.1);
      border-radius: 9px;
      padding: 10px 12px;
      font-size: 0.85rem;
      color: #e2e8f0;
      resize: vertical;
      outline: none;
      margin-top: 6px;
    }
.eap .inspector-desc:focus { border-color: var(--accent-teal); }
.eap .activity-log {
      display: flex;
      flex-direction: column;
      gap: 8px;
      max-height: 220px;
      overflow-y: auto;
      margin-top: 8px;
    }
.eap .activity-item {
      padding: 9px 11px;
      border-radius: 9px;
      background: rgba(255, 255, 255, 0.03);
      border: 1px solid rgba(255, 255, 255, 0.06);
      font-size: 0.78rem;
      color: #cbd5e1;
    }
.eap .activity-time {
      font-size: 0.68rem;
      color: #64748b;
      margin-top: 3px;
    }
.eap .compare-grid {
      display: grid;
      grid-template-columns: 1fr 1fr;
      gap: 22px;
      margin-top: 36px;
    }
.eap .compare-card {
      padding: 28px;
      border-radius: var(--radius-lg);
      background: rgba(8, 22, 21, 0.65);
      border: 1px solid rgba(255, 255, 255, 0.08);
    }
.eap .compare-card.with-ea {
      border-color: rgba(45, 212, 191, 0.36);
      box-shadow: 0 20px 50px -20px rgba(0, 0, 0, 0.82), 0 0 36px -14px rgba(45, 212, 191, 0.2);
    }
.eap .compare-list {
      list-style: none;
      display: flex;
      flex-direction: column;
      gap: 11px;
      margin-top: 14px;
      font-size: 0.92rem;
      color: #cbd5e1;
    }
.eap .bento-grid {
      display: grid;
      grid-template-columns: repeat(12, 1fr);
      gap: 20px;
      margin-top: 40px;
    }
.eap .bento-card {
      padding: 26px;
      display: flex;
      flex-direction: column;
      justify-content: space-between;
      gap: 16px;
    }
.eap .span-7 { grid-column: span 7; }
.eap .span-5 { grid-column: span 5; }
.eap .span-6 { grid-column: span 6; }
.eap .span-4 { grid-column: span 4; }
.eap .feature-icon {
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
.eap .bento-card h3 { font-size: 1.18rem; font-weight: 700; margin-bottom: 6px; }
.eap .bento-card p { font-size: 0.92rem; color: var(--text-muted); line-height: 1.6; }
.eap .steps-grid {
      display: grid;
      grid-template-columns: repeat(4, 1fr);
      gap: 18px;
      margin-top: 40px;
    }
.eap .step-card { padding: 24px; }
.eap .step-num {
      font-size: 1.9rem;
      font-weight: 800;
      color: rgba(45, 212, 191, 0.34);
      line-height: 1;
      margin-bottom: 12px;
    }
.eap .step-card h3 { font-size: 1.04rem; font-weight: 700; margin-bottom: 6px; }
.eap .step-card p { font-size: 0.88rem; color: var(--text-muted); }
.eap .inline-link {
      color: var(--accent-teal);
      text-decoration: underline;
      text-underline-offset: 3px;
    }
.eap .uc-tabs-row {
      display: flex;
      flex-wrap: wrap;
      gap: 8px;
      margin: 28px 0 22px;
    }
.eap .uc-tab {
      padding: 9px 18px;
      border-radius: var(--radius-pill);
      border: 1px solid var(--border-subtle);
      background: rgba(8, 22, 21, 0.84);
      color: var(--text-muted);
      font-size: 0.86rem;
      font-weight: 600;
      cursor: pointer;
      transition: all var(--transition);
    }
.eap .uc-tab:hover { border-color: var(--border-strong); color: var(--text-white); }
.eap .uc-tab.active {
      background: linear-gradient(135deg, #2dd4bf, #14b8a6);
      color: #041312;
      border-color: transparent;
      box-shadow: 0 0 20px rgba(45, 212, 191, 0.35);
    }
.eap .uc-panel {
      padding: 28px;
      display: grid;
      grid-template-columns: 1.1fr 0.9fr;
      gap: 24px;
      align-items: center;
    }
.eap .uc-mock-card {
      background: var(--bg-trello-card);
      border: 1px solid rgba(45, 212, 191, 0.25);
      border-radius: 14px;
      padding: 18px;
      display: flex;
      flex-direction: column;
      gap: 10px;
    }
.eap .faq-list {
      max-width: 820px;
      margin: 36px auto 0;
      display: flex;
      flex-direction: column;
      gap: 12px;
    }
.eap .faq-item {
      border-radius: var(--radius-md);
      background: var(--bg-card-solid);
      border: 1px solid var(--border-subtle);
      overflow: hidden;
      transition: border-color var(--transition);
    }
.eap .faq-item.open { border-color: var(--border-strong); }
.eap .faq-question {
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
.eap .faq-icon {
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
.eap .faq-item.open .faq-icon { transform: rotate(45deg); }
.eap .faq-answer {
      max-height: 0;
      overflow: hidden;
      transition: max-height 0.28s ease;
    }
.eap .faq-answer-inner {
      padding: 0 22px 20px;
      font-size: 0.93rem;
      color: var(--text-muted);
      line-height: 1.65;
    }
.eap .cta-banner {
      padding: 58px 32px;
      text-align: center;
      border-radius: 26px;
      background:
        radial-gradient(ellipse 70% 80% at 50% 0%, rgba(45, 212, 191, 0.18), transparent 70%),
        linear-gradient(180deg, rgba(8, 22, 21, 0.95) 0%, rgba(5, 12, 12, 0.98) 100%);
      border: 1px solid rgba(45, 212, 191, 0.32);
      box-shadow: 0 24px 70px -20px rgba(0, 0, 0, 0.82), 0 0 50px -15px rgba(45, 212, 191, 0.18);
    }
.eap .cta-banner h2 {
      font-size: clamp(1.9rem, 4vw, 2.85rem);
      font-weight: 800;
      letter-spacing: -0.03em;
      margin-bottom: 14px;
    }
.eap .cta-banner p {
      color: var(--text-muted);
      max-width: 580px;
      margin: 0 auto 28px;
      font-size: 1.02rem;
    }
.eap .footer {
      border-top: 1px solid rgba(45, 212, 191, 0.14);
      padding: 44px 0;
      background: rgba(3, 6, 6, 0.95);
    }
.eap .footer-top {
      display: flex;
      align-items: center;
      justify-content: space-between;
      gap: 20px;
      flex-wrap: wrap;
      padding-bottom: 24px;
      border-bottom: 1px solid rgba(255, 255, 255, 0.06);
      margin-bottom: 22px;
    }
.eap .footer-suite-label {
      font-size: 0.72rem;
      font-weight: 700;
      text-transform: uppercase;
      letter-spacing: 0.12em;
      color: var(--text-slate);
      margin-bottom: 12px;
    }
.eap .footer-suite-grid {
      display: flex;
      flex-wrap: wrap;
      gap: 8px;
    }
.eap .suite-chip {
      padding: 7px 14px;
      border-radius: var(--radius-pill);
      background: rgba(8, 22, 21, 0.8);
      border: 1px solid rgba(45, 212, 191, 0.16);
      font-size: 0.82rem;
      font-weight: 600;
      color: #cbd5e1;
      transition: all 0.18s ease;
    }
.eap .suite-chip:hover {
      border-color: var(--accent-teal);
      color: #5eead4;
      transform: translateY(-1px);
    }
.eap .suite-chip.current {
      background: rgba(45, 212, 191, 0.16);
      border-color: var(--accent-teal);
      color: #5eead4;
    }
.eap .modal-backdrop {
      position: fixed;
      inset: 0;
      z-index: 260;
      background: rgba(2, 6, 6, 0.82);
      backdrop-filter: blur(8px);
      display: none;
      align-items: center;
      justify-content: center;
      padding: 20px;
    }
.eap .modal-backdrop.open { display: flex; }
.eap .modal-box {
      width: 100%;
      max-width: 460px;
      padding: 26px;
      position: relative;
      box-shadow: 0 30px 80px rgba(0, 0, 0, 0.85), 0 0 40px rgba(45, 212, 191, 0.16);
    }
.eap .modal-close {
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
.eap .modal-close:hover { color: var(--text-white); border-color: var(--accent-teal); }
.eap .member-search {
      width: 100%;
      background: var(--bg-input);
      border: 1px solid rgba(255, 255, 255, 0.14);
      border-radius: 9px;
      padding: 9px 12px;
      font-size: 0.86rem;
      color: #f8fafc;
      margin: 14px 0 12px;
      outline: none;
    }
.eap .member-search:focus { border-color: var(--accent-teal); }
.eap .member-pick-list {
      display: flex;
      flex-direction: column;
      gap: 8px;
      max-height: 240px;
      overflow-y: auto;
      margin-bottom: 16px;
    }
.eap .member-pick-row {
      display: flex;
      align-items: center;
      justify-content: space-between;
      padding: 10px 12px;
      border-radius: 10px;
      background: rgba(255, 255, 255, 0.03);
      border: 1px solid rgba(255, 255, 255, 0.07);
      cursor: pointer;
    }
.eap .member-pick-row:hover { border-color: rgba(45, 212, 191, 0.4); }
.eap .modal-steps {
      list-style: none;
      display: flex;
      flex-direction: column;
      gap: 14px;
      margin: 22px 0 24px;
    }
.eap .modal-steps li {
      display: flex;
      align-items: flex-start;
      gap: 12px;
      font-size: 0.92rem;
      color: #cbd5e1;
    }
.eap .modal-step-badge {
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
.eap .modal-actions { display: flex; flex-direction: column; gap: 10px; }
.eap .toast {
      position: fixed;
      bottom: 24px;
      right: 24px;
      z-index: 320;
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
.eap .toast.show { opacity: 1; transform: translateY(0); }
@media (max-width: 1120px) {
.eap .hero-float-tag { display: none; }
}
@media (max-width: 980px) {
.eap .nav-links, .eap .nav-actions { display: none; }
.eap .hamburger { display: inline-flex; }
.eap .hero-board-columns, .eap .demo-workspace, .eap .inspector-grid, .eap .compare-grid, .eap .uc-panel { grid-template-columns: 1fr; }
.eap .demo-board { grid-template-columns: 1fr; }
.eap .span-7, .eap .span-5, .eap .span-6, .eap .span-4 { grid-column: span 12; }
.eap .steps-grid { grid-template-columns: repeat(2, 1fr); }
}
@media (max-width: 600px) {
.eap section { padding: 64px 0; }
.eap .steps-grid { grid-template-columns: 1fr; }
.eap .hero-ctas .btn { width: 100%; }
}
/* keep the background layers visible inside LandingLayout */
.eap .bg-grid-layer, .eap .bg-glow-top { z-index: 0; }
.eap main { position: relative; z-index: 1; }
`;
