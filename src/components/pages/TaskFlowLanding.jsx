import React, { useEffect, useRef } from "react";

/* Ported from taskflow_by_explified_trello_power_up_landing_page.html. The markup and script are the original ones;
   all CSS is scoped under .tkf. Navbar and Footer come from LandingLayout. */
export default function TaskFlowLanding() {
  const host = useRef(null);

  useEffect(() => {
    document.title = 'TaskFlow by Explified — Gantt Chart & Timeline for Trello';
    let meta = document.querySelector('meta[name="description"]');
    if (!meta) {
      meta = document.createElement("meta");
      meta.name = "description";
      document.head.appendChild(meta);
    }
    meta.content = 'TaskFlow by Explified — Gantt Chart & Timeline for Trello';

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
    <div className="tkf">
      <style>{CSS}</style>
      <div ref={host} />
    </div>
  );
}

const MARKUP = String.raw`<div class="page-stage">
<div class="bg-grid-layer" aria-hidden="true"></div>
  <div class="bg-glow-top" aria-hidden="true"></div>

  
<main>
    
    <section class="hero">
      <div class="container">
        <div class="hero-badge">
          <svg width="18" height="18" viewBox="0 0 40 40" fill="none" aria-hidden="true">
            <rect x="3" y="3" width="28" height="34" rx="4" fill="#e2e8f0" />
            <rect x="3" y="3" width="14" height="6" fill="#22d3ee" />
            <rect x="17" y="3" width="14" height="6" fill="#0284c7" />
            <rect x="11" y="13" width="26" height="4.5" rx="1" fill="#22c55e" />
            <rect x="11" y="21" width="26" height="4.5" rx="1" fill="#facc15" />
            <rect x="11" y="29" width="26" height="4.5" rx="1" fill="#ef4444" />
          </svg>
          <span>Made by Explified • 100+ Teams • IT &amp; Project Management</span>
        </div>

        <h1 class="hero-title">
          Turn Trello boards into
          <span class="slate-line"><span class="highlight">Gantt charts &amp; timelines.</span></span>
        </h1>

        <p class="hero-subtitle">
          TaskFlow transforms your Trello boards into interactive Gantt charts and visual timelines. Drag to schedule, extend due dates on the fly, and switch across all your boards in real time — without leaving Trello.
        </p>

        <div class="hero-ctas">
          <a
            href="https://trello.com/power-ups/6a0dbf85e4fd4906b2a2a1e9"
            target="_blank"
            rel="noopener noreferrer"
            class="btn btn-primary"
          >
            Add Power-Up to Trello <span aria-hidden="true">→</span>
          </a>
          <a href="#demo" class="btn btn-secondary">
            Try Interactive Gantt Demo
          </a>
          <button type="button" class="btn btn-ghost open-install-modal">
            Quick Install Guide
          </button>
        </div>

        <div class="capability-pills" aria-label="Core Capabilities">
          <span class="cap-pill"><span class="cap-dot"></span>Real-Time Trello Sync</span>
          <span class="cap-pill"><span class="cap-dot"></span>Multi-Board Sidebar</span>
          <span class="cap-pill"><span class="cap-dot"></span>Drag &amp; Drop Scheduling</span>
          <span class="cap-pill"><span class="cap-dot"></span>Zero Migration</span>
        </div>
      </div>
    </section>

    
    <section id="demo" style="padding-top: 24px;">
      <div class="container">
        <div class="eyebrow">Interactive Gantt Playground</div>
        <h2 class="section-title">
          Plan, drag, and resize <span class="muted">right on the timeline.</span>
        </h2>
        <p class="section-subtitle">
          Switch boards on the left, drag any card from Board Lists onto a date, hover bars to extend/shorten durations, click any empty date to add a card, or click any card to open the full Card Detail Modal.
        </p>

        <div class="tf-frame">
          <div class="tf-emerald-bar">TaskFlow — Interactive Gantt Chart &amp; Timeline</div>

          <div class="tf-workspace">
            
            <aside class="tf-sidebar" aria-label="Your Trello Boards">
              <div>
                <div class="tf-sidebar-brand">
                  <svg width="18" height="18" viewBox="0 0 40 40" fill="none" aria-hidden="true">
                    <rect x="3" y="3" width="28" height="34" rx="4" fill="#e2e8f0" />
                    <rect x="3" y="3" width="28" height="6" fill="#06b6d4" />
                    <rect x="11" y="13" width="26" height="4.5" fill="#22c55e" />
                    <rect x="11" y="21" width="26" height="4.5" fill="#facc15" />
                    <rect x="11" y="29" width="26" height="4.5" fill="#ef4444" />
                  </svg>
                  <span>TaskFlow</span>
                </div>

                <div class="tf-side-label">Your Boards</div>
                <div id="boardSidebarList"></div>
              </div>

              <div class="tf-sidebar-tip">
                <strong style="color:#5eead4;">Try it:</strong> Drag cards from the right panel onto any July date, or click an empty date to create a new card.
              </div>
            </aside>

            
            <div class="tf-main">
              <div class="tf-cal-toolbar">
                <div class="tf-month-title">
                  <span>July 2026</span>
                  <span id="activeBoardPill" class="tf-sync-pill">● Synced</span>
                </div>
                <span class="tf-cal-hint">Click empty date to add • Click bar for details</span>
              </div>

              <div class="tf-weekdays">
                <div class="tf-weekday">SUN</div>
                <div class="tf-weekday">MON</div>
                <div class="tf-weekday">TUE</div>
                <div class="tf-weekday">WED</div>
                <div class="tf-weekday">THU</div>
                <div class="tf-weekday">FRI</div>
                <div class="tf-weekday">SAT</div>
              </div>

              <div id="ganttWeeks" class="tf-weeks"></div>
            </div>

            
            <aside class="tf-right-panel" aria-label="Board Lists">
              <div class="tf-right-header">
                <span>Board Lists</span>
                <span id="boardCardCount" style="font-size:0.72rem;color:var(--accent-teal);">0 cards</span>
              </div>
              <div id="rightListsContainer"></div>
            </aside>
          </div>
        </div>

        
        <div class="demo-bottom-cta">
          <span style="font-size: 0.92rem; color: var(--text-muted);">
            Ready to visualize your own Trello boards on a live Gantt chart?
          </span>
          <a
            href="https://trello.com/power-ups/6a0dbf85e4fd4906b2a2a1e9"
            target="_blank"
            rel="noopener noreferrer"
            class="btn btn-primary btn-sm"
          >
            Install TaskFlow on Trello →
          </a>
        </div>
      </div>
    </section>

    
    <section id="features">
      <div class="container">
        <div class="eyebrow">Key Features</div>
        <h2 class="section-title">
          Everything you need to plan <span class="muted">without leaving Trello.</span>
        </h2>

        <div class="bento-grid">
          
          <div class="card bento-card span-7">
            <div>
              <div class="feature-icon" aria-hidden="true">
                <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                  <rect x="3" y="4" width="18" height="16" rx="2" />
                  <line x1="3" y1="10" x2="21" y2="10" />
                  <line x1="9" y1="4" x2="9" y2="20" />
                </svg>
              </div>
              <h3>Interactive Gantt Chart View</h3>
              <p>
                Visualize Trello cards across a clean timeline so your team immediately sees how work is distributed over time and which deadlines are approaching.
              </p>
            </div>
            <div class="mini-gantt-visual" aria-hidden="true">
              <div class="mini-gantt-row"><div class="mini-gantt-fill" style="margin-left:6%;width:44%;background:linear-gradient(90deg,#10b981,#2dd4bf);"></div></div>
              <div class="mini-gantt-row"><div class="mini-gantt-fill" style="margin-left:28%;width:48%;background:linear-gradient(90deg,#38bdf8,#0ea5e9);"></div></div>
              <div class="mini-gantt-row"><div class="mini-gantt-fill" style="margin-left:52%;width:38%;background:linear-gradient(90deg,#fbbf24,#f97316);"></div></div>
            </div>
          </div>

          
          <div class="card bento-card span-5">
            <div>
              <div class="feature-icon" aria-hidden="true">
                <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                  <polyline points="5 9 2 12 5 15" />
                  <polyline points="19 9 22 12 19 15" />
                  <line x1="2" y1="12" x2="22" y2="12" />
                </svg>
              </div>
              <h3>Drag-and-Drop Scheduling &amp; Resizing</h3>
              <p>
                Drag cards from the right panel directly onto any calendar date to schedule them, or stretch task durations on the fly to adjust due dates effortlessly.
              </p>
            </div>
          </div>

          
          <div class="card bento-card span-4">
            <div>
              <div class="feature-icon" aria-hidden="true">
                <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                  <circle cx="12" cy="12" r="10" />
                  <line x1="12" y1="8" x2="12" y2="16" />
                  <line x1="8" y1="12" x2="16" y2="12" />
                </svg>
              </div>
              <h3>Quick Card Creation</h3>
              <p>
                Click any date on the calendar to instantly create a new Trello card on that date. Pick a list, enter a title, and you're done.
              </p>
            </div>
          </div>

          
          <div class="card bento-card span-4">
            <div>
              <div class="feature-icon" aria-hidden="true">
                <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                  <line x1="8" y1="6" x2="21" y2="6" />
                  <line x1="8" y1="12" x2="21" y2="12" />
                  <line x1="8" y1="18" x2="21" y2="18" />
                  <line x1="3" y1="6" x2="3.01" y2="6" />
                  <line x1="3" y1="12" x2="3.01" y2="12" />
                  <line x1="3" y1="18" x2="3.01" y2="18" />
                </svg>
              </div>
              <h3>Board Lists Panel</h3>
              <p>
                Your board's lists and cards stay visible in the right sidebar—with due date indicators and color-coded labels—so you never lose context while planning.
              </p>
            </div>
          </div>

          
          <div class="card bento-card span-4">
            <div>
              <div class="feature-icon" aria-hidden="true">
                <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                  <rect x="3" y="3" width="18" height="18" rx="2" />
                  <line x1="7" y1="8" x2="17" y2="8" />
                  <line x1="7" y1="12" x2="17" y2="12" />
                  <line x1="7" y1="16" x2="12" y2="16" />
                </svg>
              </div>
              <h3>Full Card Detail Modal</h3>
              <p>
                Click any card to update members, labels, descriptions, checklists, and comments—or archive and open directly in Trello from one screen.
              </p>
            </div>
          </div>

          
          <div class="card bento-card span-6">
            <div>
              <div class="feature-icon" aria-hidden="true">
                <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                  <rect x="3" y="3" width="7" height="7" rx="1" />
                  <rect x="14" y="3" width="7" height="7" rx="1" />
                  <rect x="14" y="14" width="7" height="7" rx="1" />
                  <rect x="3" y="14" width="7" height="7" rx="1" />
                </svg>
              </div>
              <h3>Multi-Board Support</h3>
              <p>
                Switch between all of your Trello boards instantly from the left sidebar without leaving TaskFlow or opening extra browser tabs.
              </p>
            </div>
          </div>

          
          <div class="card bento-card span-6">
            <div>
              <div class="feature-icon" aria-hidden="true">
                <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                  <polyline points="23 4 23 10 17 10" />
                  <polyline points="1 20 1 14 7 14" />
                  <path d="M3.51 9a9 9 0 0 1 14.85-3.36L23 10M1 14l4.64 4.36A9 9 0 0 0 20.49 15" />
                </svg>
              </div>
              <h3>Real-Time Sync &amp; Zero Migration</h3>
              <p>
                Works seamlessly with your existing Trello boards. Every change made in TaskFlow reflects immediately in Trello and vice versa.
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>

    
    <section id="how-it-works">
      <div class="container">
        <div class="eyebrow">How It Works</div>
        <h2 class="section-title">
          From Trello board to live timeline <span class="muted">in 4 steps.</span>
        </h2>
        <p class="section-subtitle">
          Add TaskFlow from the
          <a
            href="https://trello.com/power-ups/6a0dbf85e4fd4906b2a2a1e9"
            target="_blank"
            rel="noopener noreferrer"
            class="inline-link"
          >
            Trello Power-Up Directory
          </a>
          — no migration or re-entry required.
        </p>

        <div class="steps-grid">
          <div class="card step-card">
            <div class="step-num">01</div>
            <h3>Add TaskFlow from Trello Power-Ups</h3>
            <p>Enable TaskFlow on any existing Trello board in one click.</p>
          </div>
          <div class="card step-card">
            <div class="step-num">02</div>
            <h3>Open TaskFlow from your board toolbar</h3>
            <p>Launch the full-screen interactive Gantt chart and Board Lists panel.</p>
          </div>
          <div class="card step-card">
            <div class="step-num">03</div>
            <h3>Drag cards onto dates &amp; stretch durations</h3>
            <p>Schedule unscheduled cards and extend due dates visually on the calendar.</p>
          </div>
          <div class="card step-card">
            <div class="step-num">04</div>
            <h3>Manage details &amp; sync across boards</h3>
            <p>Edit card details, post comments, and switch boards in real time.</p>
          </div>
        </div>
      </div>
    </section>

    
    <section id="use-cases">
      <div class="container">
        <div class="eyebrow">Perfect For</div>
        <h2 class="section-title">
          Built for every team <span class="muted">planning on Trello.</span>
        </h2>

        <div class="usecase-tabs-wrap" id="ucTabs" role="tablist" aria-label="Team Use Cases"></div>
        <div class="card uc-card" id="ucPreview"></div>
      </div>
    </section>

    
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
              <span>Do changes in TaskFlow sync with Trello in real time?</span>
              <span class="faq-icon" aria-hidden="true">+</span>
            </button>
            <div class="faq-answer">
              <div class="faq-answer-inner">
                Yes. TaskFlow uses real-time two-way Trello sync. Whenever you schedule a card, extend a due date, create a new card, or edit descriptions and comments, Trello updates immediately—and vice versa.
              </div>
            </div>
          </div>

          <div class="faq-item">
            <button type="button" class="faq-question" aria-expanded="false">
              <span>Does TaskFlow work with my existing Trello boards?</span>
              <span class="faq-icon" aria-hidden="true">+</span>
            </button>
            <div class="faq-answer">
              <div class="faq-answer-inner">
                Absolutely. No migration is required. Simply add TaskFlow to your existing Trello board and your lists, cards, labels, and due dates appear automatically.
              </div>
            </div>
          </div>

          <div class="faq-item">
            <button type="button" class="faq-question" aria-expanded="false">
              <span>Can I switch between multiple Trello boards inside TaskFlow?</span>
              <span class="faq-icon" aria-hidden="true">+</span>
            </button>
            <div class="faq-answer">
              <div class="faq-answer-inner">
                Yes! The left sidebar lists all of your connected Trello boards so you can jump between roadmaps, sprints, and client boards in one click without leaving TaskFlow.
              </div>
            </div>
          </div>

          <div class="faq-item">
            <button type="button" class="faq-question" aria-expanded="false">
              <span>Can I edit card details and comments directly inside TaskFlow?</span>
              <span class="faq-icon" aria-hidden="true">+</span>
            </button>
            <div class="faq-answer">
              <div class="faq-answer-inner">
                Yes. Clicking any card on the Gantt chart or in the Board Lists panel opens the full Card Detail Modal where you can manage dates, members, labels, descriptions, comments, and archive or open the card in Trello.
              </div>
            </div>
          </div>

          <div class="faq-item">
            <button type="button" class="faq-question" aria-expanded="false">
              <span>How is my Trello data kept secure and private?</span>
              <span class="faq-icon" aria-hidden="true">+</span>
            </button>
            <div class="faq-answer">
              <div class="faq-answer-inner">
                TaskFlow connects directly via official Trello authentication and respects your existing Trello board permissions. You can sign out or disconnect anytime from the sidebar.
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>

    
    <section style="padding-top: 20px;">
      <div class="container">
        <div class="cta-banner">
          <h2>See your whole project on one timeline.</h2>
          <p>
            Transform your Trello boards into interactive Gantt charts and deliver projects on schedule. Made by Explified.
          </p>
          <div style="display:flex;flex-wrap:wrap;justify-content:center;gap:14px;">
            <a
              href="https://trello.com/power-ups/6a0dbf85e4fd4906b2a2a1e9"
              target="_blank"
              rel="noopener noreferrer"
              class="btn btn-primary"
            >
              Add TaskFlow to Trello <span aria-hidden="true">→</span>
            </a>
            <button type="button" class="btn btn-secondary open-install-modal">
              Quick Install Guide
            </button>
          </div>
        </div>
      </div>
    </section>
  </main>
</div>

  <div id="quickPopover" class="quick-popover" role="dialog" aria-label="New Card">
    <div style="display:flex;align-items:center;justify-content:space-between;margin-bottom:10px;">
      <strong id="qpTitle" style="font-size:0.9rem;">New Card — Jul 1</strong>
      <button type="button" id="qpClose" style="background:none;border:none;color:#94a3b8;cursor:pointer;font-size:1rem;">✕</button>
    </div>
    <input id="qpNameInput" type="text" class="qp-input" placeholder="Enter card title..." maxlength="48" />
    <select id="qpListSelect" class="qp-select" aria-label="Select List">
      <option value="To Do">To Do</option>
      <option value="In Progress">In Progress</option>
      <option value="Review">Review</option>
    </select>
    <button type="button" id="qpAddBtn" class="btn btn-primary btn-sm" style="width:100%;border-radius:9px;">
      Add card
    </button>
  </div>

  
  <div id="cardDetailModal" class="modal-backdrop" role="dialog" aria-modal="true" aria-labelledby="cdModalTitle">
    <div class="card modal-box modal-box-wide">
      <button type="button" id="cdCloseBtn" class="modal-close" aria-label="Close Card Detail">✕</button>
      <div style="padding-right:34px;">
        <h3 id="cdModalTitle" style="font-size:1.28rem;font-weight:800;margin-bottom:4px;"></h3>
        <div id="cdModalDateSub" style="font-size:0.8rem;color:var(--accent-teal);font-weight:600;"></div>
      </div>

      <div class="cd-grid">
        <div>
          <div style="margin-bottom:14px;">
            <div style="font-size:0.74rem;font-weight:700;text-transform:uppercase;color:var(--text-slate);margin-bottom:6px;">Labels (click to toggle)</div>
            <div id="cdLabelsWrap" style="display:flex;flex-wrap:wrap;gap:6px;"></div>
          </div>

          <div style="margin-bottom:14px;">
            <label for="cdListSelect" style="display:block;font-size:0.74rem;font-weight:700;text-transform:uppercase;color:var(--text-slate);margin-bottom:6px;">List</label>
            <select id="cdListSelect" class="qp-select" style="margin-bottom:0;max-width:200px;">
              <option value="To Do">To Do</option>
              <option value="In Progress">In Progress</option>
              <option value="Review">Review</option>
            </select>
          </div>

          <div style="margin-bottom:14px;">
            <label for="cdDescInput" style="display:block;font-size:0.74rem;font-weight:700;text-transform:uppercase;color:var(--text-slate);margin-bottom:6px;">Description</label>
            <textarea id="cdDescInput" class="qp-input" style="min-height:78px;resize:vertical;margin-bottom:0;"></textarea>
          </div>

          <div>
            <div style="font-size:0.74rem;font-weight:700;text-transform:uppercase;color:var(--text-slate);margin-bottom:6px;">Comments</div>
            <div style="display:flex;gap:8px;margin-bottom:10px;">
              <input id="cdCommentInput" type="text" class="qp-input" placeholder="Write a comment..." style="margin-bottom:0;" />
              <button type="button" id="cdPostCommentBtn" class="btn btn-primary btn-sm" style="border-radius:8px;padding:8px 14px;">Post</button>
            </div>
            <div id="cdCommentsList" style="display:flex;flex-direction:column;gap:8px;max-height:140px;overflow-y:auto;"></div>
          </div>
        </div>

        <div>
          <div style="font-size:0.74rem;font-weight:700;text-transform:uppercase;color:var(--text-slate);margin-bottom:8px;">Actions</div>
          <a
            href="https://trello.com/power-ups/6a0dbf85e4fd4906b2a2a1e9"
            target="_blank"
            rel="noopener noreferrer"
            class="cd-action-btn"
          >
            ↗ Open in Trello
          </a>
          <button type="button" id="cdRemoveCalBtn" class="cd-action-btn">📅 Remove from calendar</button>
          <button type="button" id="cdArchiveBtn" class="cd-action-btn danger">🗄 Archive card</button>
        </div>
      </div>
    </div>
  </div>

  
  <div id="installModal" class="modal-backdrop" role="dialog" aria-modal="true" aria-labelledby="installTitle">
    <div class="card modal-box">
      <button type="button" id="closeInstallBtn" class="modal-close" aria-label="Close Modal">✕</button>
      <div style="display:flex;align-items:center;gap:12px;">
        <svg width="38" height="38" viewBox="0 0 40 40" fill="none" aria-hidden="true">
          <rect x="3" y="3" width="28" height="34" rx="4" fill="#e2e8f0" />
          <rect x="3" y="3" width="28" height="6" fill="#06b6d4" />
          <rect x="11" y="13" width="26" height="4.5" fill="#22c55e" />
          <rect x="11" y="21" width="26" height="4.5" fill="#facc15" />
          <rect x="11" y="29" width="26" height="4.5" fill="#ef4444" />
        </svg>
        <div>
          <h3 id="installTitle" style="font-size:1.15rem;font-weight:700;">Quick Install Guide</h3>
          <p style="font-size:0.82rem;color:var(--text-muted);">TaskFlow by Explified • Trello Power-Up</p>
        </div>
      </div>

      <ol class="modal-steps">
        <li>
          <span class="modal-step-badge">1</span>
          <span>Open the official TaskFlow listing in the Trello Power-Up Directory.</span>
        </li>
        <li>
          <span class="modal-step-badge">2</span>
          <span>Click <strong style="color:#fff;">Add Power-Up</strong> and select any Trello board you want to visualize.</span>
        </li>
        <li>
          <span class="modal-step-badge">3</span>
          <span>Open TaskFlow from your board toolbar—all your lists and cards sync automatically.</span>
        </li>
      </ol>

      <div class="modal-actions">
        <a
          href="https://trello.com/power-ups/6a0dbf85e4fd4906b2a2a1e9"
          target="_blank"
          rel="noopener noreferrer"
          class="btn btn-primary"
        >
          Open TaskFlow in Trello Directory →
        </a>
        <button type="button" id="copyPowerUpBtn" class="btn btn-secondary">
          Copy Power-Up Link
        </button>
      </div>
    </div>
  </div>

  
  <div id="toast" class="toast" role="status" aria-live="polite"></div>

  `;

/* The original page script, limited to elements inside root */
function runPage(root) {
  let onKey;

      const POWER_UP_URL = 'https://trello.com/power-ups/6a0dbf85e4fd4906b2a2a1e9';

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
          showToast('TaskFlow Power-Up link copied!');
          setTimeout(() => { copyPowerUpBtn.textContent = 'Copy Power-Up Link'; }, 2000);
        } catch (err) {
          showToast('Link: ' + POWER_UP_URL);
        }
        document.body.removeChild(temp);
      });

      /* ----------------------------------------------------------------------
         3. INTERACTIVE TASKFLOW GANTT & TIMELINE PLAYGROUND
         ---------------------------------------------------------------------- */
      const boardsData = [
        {
          id: 'my-board',
          name: 'My Trello Board',
          dot: '#a855f7',
          cards: [
            { id: 101, title: 'Perform End-to-End Testing', list: 'To Do', start: 2, duration: 4, color: 'emerald', labels: ['Release', 'Critical'], desc: 'Verify all core user journeys and edge cases before production launch.', comments: [{ author: 'Explified', text: 'QA checklist ready for sign-off.' }] },
            { id: 102, title: 'Build User Management Module', list: 'In Progress', start: 9, duration: 5, color: 'cyan', labels: ['Backend'], desc: 'Implement role-based access and session refresh tokens.', comments: [] },
            { id: 103, title: 'Deploy to Production', list: 'To Do', start: 17, duration: 3, color: 'amber', labels: ['Release'], desc: 'Run zero-downtime migration and monitor telemetry.', comments: [] },
            { id: 104, title: 'Setup MongoDB Database', list: 'To Do', start: null, duration: 3, color: 'coral', labels: ['Backend'], desc: 'Provision replica set and automated daily backups.', comments: [] }
          ]
        },
        {
          id: 'roadmap',
          name: 'Product Roadmap',
          dot: '#ec4899',
          cards: [
            { id: 201, title: 'Q3 User Research Interviews', list: 'In Progress', start: 3, duration: 4, color: 'cyan', labels: ['Design'], desc: 'Conduct 8 customer discovery calls on timeline workflows.', comments: [] },
            { id: 202, title: 'Mobile Responsive Audit', list: 'To Do', start: 11, duration: 3, color: 'emerald', labels: ['Design', 'Critical'], desc: 'Test touch interactions on iOS and Android viewports.', comments: [] },
            { id: 203, title: 'Analytics Dashboard v2', list: 'Review', start: 18, duration: 4, color: 'amber', labels: ['Release'], desc: 'Ship funnel metrics and exportable CSV reports.', comments: [] },
            { id: 204, title: 'Write Release Changelog', list: 'To Do', start: null, duration: 2, color: 'emerald', labels: ['Release'], desc: 'Draft customer-facing notes with GIF previews.', comments: [] }
          ]
        },
        {
          id: 'client',
          name: 'Client Launch',
          dot: '#3b82f6',
          cards: [
            { id: 301, title: 'Brand Wireframes Sign-Off', list: 'Review', start: 1, duration: 3, color: 'amber', labels: ['Design'], desc: 'Present homepage and pricing wireframes to client.', comments: [] },
            { id: 302, title: 'Frontend Implementation', list: 'In Progress', start: 8, duration: 5, color: 'emerald', labels: ['Critical'], desc: 'Build responsive landing pages and interactive demos.', comments: [] },
            { id: 303, title: 'Client UAT & Go-Live', list: 'To Do', start: 22, duration: 4, color: 'coral', labels: ['Release'], desc: 'Final stakeholder walkthrough and DNS cutover.', comments: [] }
          ]
        }
      ];

      const labelColors = {
        Release: '#10b981',
        Critical: '#ef4444',
        Backend: '#38bdf8',
        Design: '#a855f7'
      };

      let activeBoardId = 'my-board';
      let draggedCardId = null;
      let quickCreateDay = null;
      let activeDetailCardId = null;

      const boardSidebarList = root.querySelector('#boardSidebarList');
      const activeBoardPill = root.querySelector('#activeBoardPill');
      const ganttWeeks = root.querySelector('#ganttWeeks');
      const rightListsContainer = root.querySelector('#rightListsContainer');
      const boardCardCount = root.querySelector('#boardCardCount');

      const quickPopover = root.querySelector('#quickPopover');
      const qpTitle = root.querySelector('#qpTitle');
      const qpNameInput = root.querySelector('#qpNameInput');
      const qpListSelect = root.querySelector('#qpListSelect');

      const cardDetailModal = root.querySelector('#cardDetailModal');
      const cdModalTitle = root.querySelector('#cdModalTitle');
      const cdModalDateSub = root.querySelector('#cdModalDateSub');
      const cdLabelsWrap = root.querySelector('#cdLabelsWrap');
      const cdListSelect = root.querySelector('#cdListSelect');
      const cdDescInput = root.querySelector('#cdDescInput');
      const cdCommentInput = root.querySelector('#cdCommentInput');
      const cdCommentsList = root.querySelector('#cdCommentsList');

      function getBoard() {
        return boardsData.find((b) => b.id === activeBoardId);
      }

      function renderSidebar() {
        boardSidebarList.innerHTML = '';
        boardsData.forEach((b) => {
          const btn = document.createElement('button');
          btn.type = 'button';
          btn.className = 'tf-board-btn' + (b.id === activeBoardId ? ' active' : '');
          btn.innerHTML = `<span class="board-dot" style="background:${b.dot};"></span><span>${b.name}</span>`;
          btn.addEventListener('click', () => {
            activeBoardId = b.id;
            closeQuickPopover();
            renderAll();
            showToast(`Switched to "${b.name}"`);
          });
          boardSidebarList.appendChild(btn);
        });
      }

      function renderCalendar() {
        const board = getBoard();
        activeBoardPill.textContent = `● ${board.name} Synced`;
        ganttWeeks.innerHTML = '';

        for (let w = 0; w < 4; w++) {
          const weekStart = w * 7 + 1;
          const weekEnd = weekStart + 6;

          const row = document.createElement('div');
          row.className = 'tf-week-row';

          // 7 day cells
          for (let d = weekStart; d <= weekEnd; d++) {
            const cell = document.createElement('div');
            cell.className = 'tf-day-cell';
            cell.dataset.day = d;
            cell.innerHTML = `
              <span class="tf-day-num ${d === 9 ? 'today' : ''}">${d}</span>
              <span class="tf-add-hint">+ Add</span>
            `;

            cell.addEventListener('click', (e) => {
              if (e.target.closest('.tf-gantt-bar')) return;
              openQuickPopover(d, e.clientX, e.clientY);
            });

            cell.addEventListener('dragover', (e) => {
              e.preventDefault();
              cell.classList.add('drag-over');
            });
            cell.addEventListener('dragleave', () => cell.classList.remove('drag-over'));
            cell.addEventListener('drop', (e) => {
              e.preventDefault();
              cell.classList.remove('drag-over');
              if (draggedCardId !== null) {
                const card = board.cards.find((c) => c.id === draggedCardId);
                if (card) {
                  card.start = d;
                  renderAll();
                  showToast(`Scheduled "${card.title}" on Jul ${d}`);
                }
                draggedCardId = null;
              }
            });

            row.appendChild(cell);
          }

          // Gantt Bars overlay for cards intersecting this week
          const barsLayer = document.createElement('div');
          barsLayer.className = 'tf-bars-layer';

          const scheduled = board.cards.filter((c) => c.start !== null);
          scheduled.forEach((card) => {
            const cStart = card.start;
            const cEnd = Math.min(28, card.start + card.duration - 1);
            if (cEnd < weekStart || cStart > weekEnd) return;

            const segStart = Math.max(cStart, weekStart) - weekStart + 1;
            const segEnd = Math.min(cEnd, weekEnd) - weekStart + 2;

            const bar = document.createElement('div');
            bar.className = `tf-gantt-bar color-${card.color}`;
            bar.style.gridColumn = `${segStart} / ${segEnd}`;
            bar.draggable = true;
            bar.innerHTML = `
              <span class="tf-bar-title">${card.title}</span>
              <span class="tf-bar-controls">
                <button type="button" class="tf-dur-btn" data-delta="-1" title="Shorten 1 day">−</button>
                <button type="button" class="tf-dur-btn" data-delta="1" title="Extend 1 day">+</button>
              </span>
            `;

            bar.addEventListener('dragstart', () => { draggedCardId = card.id; });
            bar.addEventListener('click', (e) => {
              const durBtn = e.target.closest('.tf-dur-btn');
              if (durBtn) {
                e.stopPropagation();
                const delta = Number(durBtn.dataset.delta);
                card.duration = Math.max(1, Math.min(28 - card.start + 1, card.duration + delta));
                renderAll();
                showToast(`Updated "${card.title}" to ${card.duration} day${card.duration > 1 ? 's' : ''}`);
                return;
              }
              openCardDetail(card.id);
            });

            barsLayer.appendChild(bar);
          });

          row.appendChild(barsLayer);
          ganttWeeks.appendChild(row);
        }
      }

      function renderRightLists() {
        const board = getBoard();
        boardCardCount.textContent = `${board.cards.length} cards`;
        rightListsContainer.innerHTML = '';

        ['To Do', 'In Progress', 'Review'].forEach((listName) => {
          const items = board.cards.filter((c) => c.list === listName);
          const group = document.createElement('div');
          group.innerHTML = `
            <div class="tf-list-group-title">
              <span>${listName}</span>
              <span>${items.length}</span>
            </div>
          `;

          items.forEach((card) => {
            const el = document.createElement('div');
            el.className = 'tf-list-card';
            el.draggable = true;
            const labelHtml = card.labels
              .map((l) => `<span class="tf-label-bar" style="background:${labelColors[l] || '#2dd4bf'};"></span>`)
              .join('');
            const dueText = card.start !== null
              ? `Jul ${card.start}–${Math.min(28, card.start + card.duration - 1)}`
              : 'Drag to schedule';
            el.innerHTML = `
              <div class="tf-label-bars">${labelHtml}</div>
              <div class="tf-list-card-title">${card.title}</div>
              <div class="tf-list-card-meta">
                <span class="tf-due-badge ${card.start === null ? 'unscheduled' : ''}">${dueText}</span>
                <span>⋮⋮</span>
              </div>
            `;
            el.addEventListener('dragstart', () => { draggedCardId = card.id; });
            el.addEventListener('click', () => openCardDetail(card.id));
            group.appendChild(el);
          });

          rightListsContainer.appendChild(group);
        });
      }

      function renderAll() {
        renderSidebar();
        renderCalendar();
        renderRightLists();
      }

      /* Quick Card Creation Popover */
      function openQuickPopover(day, x, y) {
        quickCreateDay = day;
        qpTitle.textContent = `New Card — Jul ${day}, 2026`;
        qpNameInput.value = '';
        const left = Math.min(window.innerWidth - 290, Math.max(14, x - 120));
        const top = Math.min(window.innerHeight - 220, Math.max(112, y - 30));
        quickPopover.style.left = left + 'px';
        quickPopover.style.top = top + 'px';
        quickPopover.classList.add('open');
        qpNameInput.focus();
      }

      function closeQuickPopover() {
        quickPopover.classList.remove('open');
        quickCreateDay = null;
      }

      root.querySelector('#qpClose').addEventListener('click', closeQuickPopover);
      root.querySelector('#qpAddBtn').addEventListener('click', () => {
        const title = qpNameInput.value.trim();
        if (!title) {
          showToast('Please enter a card title.');
          return;
        }
        const colors = ['emerald', 'cyan', 'amber', 'coral'];
        const board = getBoard();
        board.cards.unshift({
          id: Date.now(),
          title,
          list: qpListSelect.value,
          start: quickCreateDay,
          duration: 3,
          color: colors[board.cards.length % colors.length],
          labels: ['Release'],
          desc: 'Created directly from the TaskFlow calendar.',
          comments: []
        });
        const dayAdded = quickCreateDay;
        closeQuickPopover();
        renderAll();
        showToast(`Added "${title}" on Jul ${dayAdded}!`);
      });

      /* Card Detail Modal */
      function openCardDetail(cardId) {
        const card = getBoard().cards.find((c) => c.id === cardId);
        if (!card) return;
        activeDetailCardId = cardId;
        cdModalTitle.textContent = card.title;
        cdModalDateSub.textContent = card.start !== null
          ? `Scheduled: Jul ${card.start} – Jul ${Math.min(28, card.start + card.duration - 1)}, 2026 (${card.duration}d)`
          : 'Unscheduled — drag onto calendar to set dates';
        cdListSelect.value = card.list;
        cdDescInput.value = card.desc;

        cdLabelsWrap.innerHTML = '';
        Object.keys(labelColors).forEach((lbl) => {
          const pill = document.createElement('button');
          pill.type = 'button';
          pill.className = 'cd-label-pill' + (card.labels.includes(lbl) ? ' active' : '');
          pill.style.background = labelColors[lbl];
          pill.style.color = '#040808';
          pill.textContent = lbl;
          pill.addEventListener('click', () => {
            if (card.labels.includes(lbl)) {
              card.labels = card.labels.filter((x) => x !== lbl);
            } else {
              card.labels.push(lbl);
            }
            openCardDetail(cardId);
            renderRightLists();
          });
          cdLabelsWrap.appendChild(pill);
        });

        renderComments(card);
        cardDetailModal.classList.add('open');
      }

      function renderComments(card) {
        cdCommentsList.innerHTML = '';
        if (!card.comments.length) {
          cdCommentsList.innerHTML = '<div style="font-size:0.78rem;color:#64748b;">No comments yet.</div>';
          return;
        }
        card.comments.forEach((c) => {
          const div = document.createElement('div');
          div.style.cssText = 'padding:8px 10px;border-radius:8px;background:#080e15;border:1px solid rgba(255,255,255,0.06);font-size:0.8rem;';
          div.innerHTML = `<strong style="color:#5eead4;">${c.author}</strong><div style="color:#cbd5e1;margin-top:2px;">${c.text}</div>`;
          cdCommentsList.appendChild(div);
        });
      }

      cdListSelect.addEventListener('change', () => {
        const card = getBoard().cards.find((c) => c.id === activeDetailCardId);
        if (card) {
          card.list = cdListSelect.value;
          renderRightLists();
          showToast(`Moved card to "${card.list}"`);
        }
      });

      cdDescInput.addEventListener('input', () => {
        const card = getBoard().cards.find((c) => c.id === activeDetailCardId);
        if (card) card.desc = cdDescInput.value;
      });

      root.querySelector('#cdPostCommentBtn').addEventListener('click', () => {
        const text = cdCommentInput.value.trim();
        const card = getBoard().cards.find((c) => c.id === activeDetailCardId);
        if (!text || !card) return;
        card.comments.unshift({ author: 'You', text });
        cdCommentInput.value = '';
        renderComments(card);
        showToast('Comment posted to card!');
      });

      root.querySelector('#cdRemoveCalBtn').addEventListener('click', () => {
        const card = getBoard().cards.find((c) => c.id === activeDetailCardId);
        if (card) {
          card.start = null;
          cardDetailModal.classList.remove('open');
          renderAll();
          showToast(`Removed "${card.title}" from calendar`);
        }
      });

      root.querySelector('#cdArchiveBtn').addEventListener('click', () => {
        const board = getBoard();
        const idx = board.cards.findIndex((c) => c.id === activeDetailCardId);
        if (idx > -1) {
          const [removed] = board.cards.splice(idx, 1);
          cardDetailModal.classList.remove('open');
          renderAll();
          showToast(`Archived "${removed.title}"`);
        }
      });

      root.querySelector('#cdCloseBtn').addEventListener('click', () => cardDetailModal.classList.remove('open'));
      cardDetailModal.addEventListener('click', (e) => { if (e.target === cardDetailModal) cardDetailModal.classList.remove('open'); });
      document.addEventListener('keydown', onKey = (e) => {
        if (e.key === 'Escape') {
          installModal.classList.remove('open');
          cardDetailModal.classList.remove('open');
          closeQuickPopover();
        }
      });

      renderAll();

      /* ----------------------------------------------------------------------
         4. PERFECT FOR — 6-ROLE USE-CASE SWITCHER
         ---------------------------------------------------------------------- */
      const useCases = [
        { id: 'pm', name: 'Project Managers', title: 'Track deliverables & dependencies in one view', desc: 'Spot overlapping schedules, balance workload across weeks, and keep stakeholders aligned without exporting Trello to spreadsheets.', saved: 'Saves 3+ hrs/week on status planning', milestones: [['Kickoff & Scope', 'Jul 1–4'], ['Design & Build', 'Jul 6–15'], ['UAT & Launch', 'Jul 18–24']] },
        { id: 'product', name: 'Product Teams', title: 'Visualize quarterly product roadmaps live', desc: 'Map feature specs, engineering builds, and beta launches directly from your existing Trello roadmap board.', saved: 'Zero duplicate roadmap tools', milestones: [['Discovery Calls', 'Jul 2–6'], ['MVP Sprint', 'Jul 8–16'], ['Public Release', 'Jul 20–23']] },
        { id: 'dev', name: 'Software Dev Teams', title: 'Coordinate sprints, QA, and deployments', desc: 'Drag sprint backlog cards onto release windows and stretch durations when scope changes—synced two-way with Trello.', saved: '100% real-time Trello sync', milestones: [['API & Schema', 'Jul 3–8'], ['End-to-End QA', 'Jul 10–14'], ['Prod Deploy', 'Jul 17–19']] },
        { id: 'marketing', name: 'Marketing Teams', title: 'Run campaign calendars without missed dates', desc: 'Keep blog posts, ad creatives, and product launches aligned on a single visual timeline with color-coded labels.', saved: 'Crystal-clear launch calendar', milestones: [['Copy & Assets', 'Jul 4–9'], ['Email Sequence', 'Jul 12–15'], ['Launch Day', 'Jul 18–20']] },
        { id: 'agency', name: 'Freelancers & Agencies', title: 'Switch across every client board in 1 click', desc: 'Use the Multi-Board sidebar to jump between client timelines instantly and keep every deliverable on schedule.', saved: 'All client boards in 1 sidebar', milestones: [['Wireframes', 'Jul 1–4'], ['Client Review', 'Jul 7–9'], ['Final Handoff', 'Jul 14–18']] },
        { id: 'edu', name: 'Students & Educators', title: 'Map semesters, assignments, and exams', desc: 'Turn course Trello boards into a visual study timeline so deadlines never sneak up during finals week.', saved: 'Stress-free semester planning', milestones: [['Research Outline', 'Jul 2–6'], ['Draft Review', 'Jul 10–14'], ['Final Submission', 'Jul 20–22']] }
      ];

      const ucTabs = root.querySelector('#ucTabs');
      const ucPreview = root.querySelector('#ucPreview');
      let activeUc = 'pm';

      function renderUseCases() {
        ucTabs.innerHTML = '';
        useCases.forEach((uc) => {
          const btn = document.createElement('button');
          btn.type = 'button';
          btn.className = 'uc-pill' + (uc.id === activeUc ? ' active' : '');
          btn.textContent = uc.name;
          btn.addEventListener('click', () => {
            activeUc = uc.id;
            renderUseCases();
          });
          ucTabs.appendChild(btn);
        });

        const current = useCases.find((u) => u.id === activeUc);
        ucPreview.innerHTML = `
          <div>
            <span class="nav-product-badge" style="margin-bottom:12px;">${current.saved}</span>
            <h3 style="font-size:1.35rem;font-weight:800;margin-bottom:8px;">${current.title}</h3>
            <p style="font-size:0.94rem;color:var(--text-muted);line-height:1.65;">${current.desc}</p>
          </div>
          <div class="uc-milestones">
            ${current.milestones.map((m) => `
              <div class="uc-milestone">
                <strong style="color:#f8fafc;">${m[0]}</strong>
                <span style="color:var(--accent-teal);font-weight:700;font-size:0.78rem;">${m[1]}</span>
              </div>
            `).join('')}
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
    
  return () => document.removeEventListener("keydown", onKey);
}

const CSS = String.raw`@import url("https://fonts.googleapis.com/css2?family=Inter:wght@300..900&display=swap");
.tkf {
      --bg-obsidian: #040808;
      --bg-card: rgba(12, 28, 26, 0.72);
      --bg-card-solid: #071312;
      --bg-app: #0a1017;
      --bg-app-sidebar: #070c12;
      --bg-app-cell: #0d1520;
      --border-subtle: rgba(45, 212, 191, 0.14);
      --border-strong: rgba(45, 212, 191, 0.36);
      --accent-teal: #2dd4bf;
      --accent-teal-dark: #14b8a6;
      --accent-emerald: #10b981;
      --accent-cyan: #38bdf8;
      --accent-amber: #fbbf24;
      --accent-coral: #f87171;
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
.tkf *,
.tkf *::before,
.tkf *::after {
      box-sizing: border-box;
      margin: 0;
      padding: 0;
    }
.tkf {
      scroll-behavior: smooth;
      background-color: var(--bg-obsidian);
      color: var(--text-white);
      font-family: var(--font-sans);
      -webkit-font-smoothing: antialiased;
      -moz-osx-font-smoothing: grayscale;
    }
.tkf {
      background-color: var(--bg-obsidian);
      color: var(--text-white);
      line-height: 1.6;
      overflow-x: hidden;
      position: relative;
    }
.tkf .bg-grid-layer {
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
.tkf .bg-glow-top {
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
.tkf a { color: inherit; text-decoration: none; }
.tkf button,
.tkf input,
.tkf select,
.tkf textarea { font-family: inherit; color: inherit; }
.tkf .container {
      width: 100%;
      max-width: 1220px;
      margin: 0 auto;
      padding: 0 20px;
    }
.tkf section {
      padding: 88px 0;
      position: relative;
    }
.tkf .btn {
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
.tkf .btn-primary {
      background: linear-gradient(135deg, #2dd4bf 0%, #14b8a6 100%);
      color: #040808;
      box-shadow: 0 0 28px rgba(45, 212, 191, 0.36), inset 0 1px 0 rgba(255, 255, 255, 0.45);
    }
.tkf .btn-primary:hover {
      transform: translateY(-2px);
      box-shadow: 0 8px 36px rgba(45, 212, 191, 0.55), inset 0 1px 0 rgba(255, 255, 255, 0.55);
    }
.tkf .btn-secondary {
      background: rgba(7, 19, 18, 0.85);
      color: var(--text-white);
      border-color: var(--border-strong);
      backdrop-filter: blur(8px);
    }
.tkf .btn-secondary:hover {
      background: rgba(20, 184, 166, 0.12);
      border-color: var(--accent-teal);
      transform: translateY(-2px);
    }
.tkf .btn-ghost {
      background: transparent;
      color: var(--text-muted);
      padding: 10px 16px;
      font-weight: 600;
    }
.tkf .btn-ghost:hover { color: var(--accent-teal); }
.tkf .btn-sm { padding: 9px 18px; font-size: 0.85rem; }
.tkf .card {
      background: linear-gradient(180deg, var(--bg-card) 0%, rgba(7, 19, 18, 0.95) 100%);
      border: 1px solid var(--border-subtle);
      border-radius: var(--radius-lg);
      backdrop-filter: blur(12px);
      -webkit-backdrop-filter: blur(12px);
      transition: border-color var(--transition), transform var(--transition), box-shadow var(--transition);
    }
.tkf .card:hover {
      border-color: var(--border-strong);
      transform: translateY(-2px);
      box-shadow: 0 18px 42px -18px rgba(0, 0, 0, 0.82), 0 0 28px -10px rgba(45, 212, 191, 0.18);
    }
.tkf .eyebrow {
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
.tkf .eyebrow::before {
      content: '';
      width: 24px;
      height: 1.5px;
      background: var(--accent-teal);
    }
.tkf .section-title {
      font-size: clamp(2rem, 4vw, 2.85rem);
      font-weight: 800;
      letter-spacing: -0.03em;
      line-height: 1.12;
      margin-bottom: 14px;
    }
.tkf .section-title .muted { color: var(--text-slate); }
.tkf .section-subtitle {
      color: var(--text-muted);
      font-size: 1.04rem;
      max-width: 660px;
    }
.tkf .hamburger {
      display: none;
      background: rgba(7, 19, 18, 0.9);
      border: 1px solid var(--border-subtle);
      border-radius: 10px;
      width: 42px;
      height: 42px;
      align-items: center;
      justify-content: center;
      cursor: pointer;
    }
.tkf .hero {
      padding: 72px 0 40px;
      text-align: center;
    }
.tkf .hero-badge {
      display: inline-flex;
      align-items: center;
      gap: 10px;
      padding: 7px 16px 7px 9px;
      border-radius: var(--radius-pill);
      background: rgba(7, 19, 18, 0.92);
      border: 1px solid var(--border-strong);
      font-size: 0.78rem;
      font-weight: 700;
      letter-spacing: 0.07em;
      text-transform: uppercase;
      color: #cbd5e1;
      margin-bottom: 28px;
      box-shadow: 0 0 26px rgba(45, 212, 191, 0.14);
    }
.tkf .hero-title {
      font-size: clamp(2.5rem, 5.6vw, 4.35rem);
      font-weight: 800;
      line-height: 1.08;
      letter-spacing: -0.035em;
      max-width: 920px;
      margin: 0 auto 22px;
    }
.tkf .hero-title .slate-line {
      display: block;
      color: var(--text-slate);
      margin-top: 8px;
    }
.tkf .hero-title .highlight {
      color: var(--accent-teal);
      position: relative;
      display: inline-block;
    }
.tkf .hero-title .highlight::after {
      content: '';
      position: absolute;
      left: 0;
      right: 0;
      bottom: -4px;
      height: 4px;
      border-radius: 4px;
      background: linear-gradient(90deg, #2dd4bf, #10b981);
      box-shadow: 0 0 18px rgba(45, 212, 191, 0.88);
    }
.tkf .hero-subtitle {
      font-size: clamp(1rem, 1.5vw, 1.15rem);
      color: var(--text-muted);
      max-width: 740px;
      margin: 0 auto 34px;
      line-height: 1.65;
    }
.tkf .hero-ctas {
      display: flex;
      flex-wrap: wrap;
      align-items: center;
      justify-content: center;
      gap: 14px;
      margin-bottom: 36px;
    }
.tkf .capability-pills {
      display: flex;
      flex-wrap: wrap;
      align-items: center;
      justify-content: center;
      gap: 10px 14px;
    }
.tkf .cap-pill {
      display: inline-flex;
      align-items: center;
      gap: 7px;
      padding: 6px 14px;
      border-radius: var(--radius-pill);
      background: rgba(12, 28, 26, 0.65);
      border: 1px solid rgba(45, 212, 191, 0.16);
      font-size: 0.78rem;
      font-weight: 600;
      color: #cbd5e1;
    }
.tkf .cap-dot {
      width: 6px;
      height: 6px;
      border-radius: 50%;
      background: var(--accent-teal);
      box-shadow: 0 0 8px var(--accent-teal);
    }
.tkf .tf-frame {
      margin-top: 32px;
      border-radius: 20px;
      border: 1px solid rgba(45, 212, 191, 0.28);
      background: var(--bg-app);
      box-shadow: 0 34px 90px -20px rgba(0, 0, 0, 0.9), 0 0 60px -18px rgba(16, 185, 129, 0.18);
      overflow: hidden;
    }
.tkf .tf-emerald-bar {
      height: 28px;
      background: linear-gradient(90deg, #059669 0%, #10b981 50%, #14b8a6 100%);
      display: flex;
      align-items: center;
      justify-content: center;
      font-size: 0.76rem;
      font-weight: 800;
      color: #031510;
      letter-spacing: 0.04em;
    }
.tkf .tf-workspace {
      display: grid;
      grid-template-columns: 205px 1fr 250px;
      min-height: 540px;
    }
.tkf .tf-sidebar {
      background: var(--bg-app-sidebar);
      border-right: 1px solid rgba(255, 255, 255, 0.07);
      padding: 16px 12px;
      display: flex;
      flex-direction: column;
      justify-content: space-between;
      gap: 16px;
    }
.tkf .tf-sidebar-brand {
      display: flex;
      align-items: center;
      gap: 9px;
      padding: 0 6px 12px;
      border-bottom: 1px solid rgba(255, 255, 255, 0.06);
      font-weight: 700;
      font-size: 0.92rem;
    }
.tkf .tf-side-label {
      font-size: 0.68rem;
      font-weight: 700;
      letter-spacing: 0.1em;
      text-transform: uppercase;
      color: var(--text-slate);
      padding: 0 8px;
      margin: 12px 0 8px;
    }
.tkf .tf-board-btn {
      width: 100%;
      display: flex;
      align-items: center;
      gap: 9px;
      padding: 9px 10px;
      border-radius: 9px;
      border: 1px solid transparent;
      background: transparent;
      color: #94a3b8;
      font-size: 0.83rem;
      font-weight: 600;
      text-align: left;
      cursor: pointer;
      transition: all 0.16s ease;
      margin-bottom: 4px;
    }
.tkf .tf-board-btn:hover {
      background: rgba(255, 255, 255, 0.04);
      color: #f8fafc;
    }
.tkf .tf-board-btn.active {
      background: rgba(16, 185, 129, 0.14);
      border-color: rgba(45, 212, 191, 0.32);
      color: #5eead4;
    }
.tkf .board-dot {
      width: 9px;
      height: 9px;
      border-radius: 3px;
      flex-shrink: 0;
    }
.tkf .tf-sidebar-tip {
      padding: 10px;
      border-radius: 10px;
      background: rgba(45, 212, 191, 0.06);
      border: 1px solid rgba(45, 212, 191, 0.14);
      font-size: 0.72rem;
      color: #94a3b8;
      line-height: 1.5;
    }
.tkf .tf-main {
      display: flex;
      flex-direction: column;
      min-width: 0;
      position: relative;
    }
.tkf .tf-cal-toolbar {
      display: flex;
      align-items: center;
      justify-content: space-between;
      padding: 12px 16px;
      border-bottom: 1px solid rgba(255, 255, 255, 0.07);
      background: rgba(7, 12, 18, 0.65);
      gap: 10px;
      flex-wrap: wrap;
    }
.tkf .tf-month-title {
      font-size: 0.96rem;
      font-weight: 700;
      color: #f8fafc;
      display: flex;
      align-items: center;
      gap: 10px;
    }
.tkf .tf-sync-pill {
      display: inline-flex;
      align-items: center;
      gap: 6px;
      font-size: 0.72rem;
      font-weight: 600;
      color: #6ee7b7;
      background: rgba(16, 185, 129, 0.12);
      border: 1px solid rgba(16, 185, 129, 0.3);
      padding: 3px 9px;
      border-radius: var(--radius-pill);
    }
.tkf .tf-cal-hint {
      font-size: 0.74rem;
      color: var(--text-slate);
    }
.tkf .tf-weekdays {
      display: grid;
      grid-template-columns: repeat(7, 1fr);
      border-bottom: 1px solid rgba(255, 255, 255, 0.07);
      background: rgba(7, 12, 18, 0.45);
    }
.tkf .tf-weekday {
      text-align: center;
      font-size: 0.7rem;
      font-weight: 700;
      letter-spacing: 0.08em;
      color: var(--text-slate);
      padding: 8px 4px;
    }
.tkf .tf-weeks {
      display: flex;
      flex-direction: column;
      flex: 1;
    }
.tkf .tf-week-row {
      position: relative;
      display: grid;
      grid-template-columns: repeat(7, 1fr);
      min-height: 112px;
      border-bottom: 1px solid rgba(255, 255, 255, 0.06);
    }
.tkf .tf-day-cell {
      border-right: 1px solid rgba(255, 255, 255, 0.05);
      padding: 6px 7px;
      cursor: pointer;
      transition: background 0.15s ease;
      position: relative;
    }
.tkf .tf-day-cell:last-child { border-right: none; }
.tkf .tf-day-cell:hover { background: rgba(45, 212, 191, 0.05); }
.tkf .tf-day-cell.drag-over {
      background: rgba(16, 185, 129, 0.18);
      box-shadow: inset 0 0 0 1.5px var(--accent-teal);
    }
.tkf .tf-day-num {
      font-size: 0.74rem;
      font-weight: 600;
      color: #64748b;
      display: inline-flex;
      align-items: center;
      justify-content: center;
      width: 22px;
      height: 22px;
      border-radius: 50%;
    }
.tkf .tf-day-num.today {
      background: var(--accent-emerald);
      color: #031510;
      font-weight: 800;
    }
.tkf .tf-add-hint {
      position: absolute;
      top: 6px;
      right: 6px;
      font-size: 0.68rem;
      color: var(--accent-teal);
      opacity: 0;
      transition: opacity 0.15s ease;
      pointer-events: none;
    }
.tkf .tf-day-cell:hover .tf-add-hint { opacity: 0.9; }
.tkf .tf-bars-layer {
      position: absolute;
      left: 0;
      right: 0;
      top: 30px;
      display: grid;
      grid-template-columns: repeat(7, 1fr);
      row-gap: 5px;
      padding: 0 3px;
      pointer-events: none;
    }
.tkf .tf-gantt-bar {
      pointer-events: auto;
      height: 25px;
      border-radius: 6px;
      padding: 0 8px;
      display: flex;
      align-items: center;
      justify-content: space-between;
      gap: 6px;
      font-size: 0.74rem;
      font-weight: 600;
      color: #f8fafc;
      cursor: grab;
      user-select: none;
      position: relative;
      overflow: hidden;
      transition: transform 0.14s ease, box-shadow 0.14s ease;
    }
.tkf .tf-gantt-bar:hover {
      transform: translateY(-1px);
      box-shadow: 0 6px 16px rgba(0, 0, 0, 0.5);
      z-index: 4;
    }
.tkf .tf-gantt-bar.color-emerald {
      background: rgba(16, 185, 129, 0.22);
      border-left: 3px solid #10b981;
      border-top: 1px solid rgba(16, 185, 129, 0.3);
      border-right: 1px solid rgba(16, 185, 129, 0.3);
      border-bottom: 1px solid rgba(16, 185, 129, 0.3);
    }
.tkf .tf-gantt-bar.color-cyan {
      background: rgba(56, 189, 248, 0.2);
      border-left: 3px solid #38bdf8;
      border-top: 1px solid rgba(56, 189, 248, 0.3);
      border-right: 1px solid rgba(56, 189, 248, 0.3);
      border-bottom: 1px solid rgba(56, 189, 248, 0.3);
    }
.tkf .tf-gantt-bar.color-amber {
      background: rgba(251, 191, 36, 0.2);
      border-left: 3px solid #fbbf24;
      border-top: 1px solid rgba(251, 191, 36, 0.3);
      border-right: 1px solid rgba(251, 191, 36, 0.3);
      border-bottom: 1px solid rgba(251, 191, 36, 0.3);
    }
.tkf .tf-gantt-bar.color-coral {
      background: rgba(248, 113, 113, 0.22);
      border-left: 3px solid #f87171;
      border-top: 1px solid rgba(248, 113, 113, 0.32);
      border-right: 1px solid rgba(248, 113, 113, 0.32);
      border-bottom: 1px solid rgba(248, 113, 113, 0.32);
    }
.tkf .tf-bar-title {
      white-space: nowrap;
      overflow: hidden;
      text-overflow: ellipsis;
    }
.tkf .tf-bar-controls {
      display: inline-flex;
      align-items: center;
      gap: 3px;
      opacity: 0;
      transition: opacity 0.14s ease;
      flex-shrink: 0;
    }
.tkf .tf-gantt-bar:hover .tf-bar-controls { opacity: 1; }
.tkf .tf-dur-btn {
      width: 18px;
      height: 17px;
      border-radius: 4px;
      border: none;
      background: rgba(4, 8, 8, 0.7);
      color: #e2e8f0;
      font-size: 0.68rem;
      font-weight: 800;
      cursor: pointer;
      display: inline-flex;
      align-items: center;
      justify-content: center;
    }
.tkf .tf-dur-btn:hover { background: var(--accent-teal); color: #040808; }
.tkf .tf-right-panel {
      background: var(--bg-app-sidebar);
      border-left: 1px solid rgba(255, 255, 255, 0.07);
      padding: 14px 12px;
      display: flex;
      flex-direction: column;
      gap: 14px;
      max-height: 560px;
      overflow-y: auto;
    }
.tkf .tf-right-header {
      display: flex;
      align-items: center;
      justify-content: space-between;
      font-size: 0.84rem;
      font-weight: 700;
      color: #f8fafc;
      padding-bottom: 8px;
      border-bottom: 1px solid rgba(255, 255, 255, 0.06);
    }
.tkf .tf-list-group-title {
      font-size: 0.73rem;
      font-weight: 700;
      color: #94a3b8;
      margin-bottom: 8px;
      display: flex;
      align-items: center;
      justify-content: space-between;
    }
.tkf .tf-list-card {
      background: #121b26;
      border: 1px solid rgba(255, 255, 255, 0.07);
      border-radius: 9px;
      padding: 9px 10px;
      margin-bottom: 8px;
      cursor: grab;
      transition: border-color 0.16s ease, transform 0.16s ease;
    }
.tkf .tf-list-card:hover {
      border-color: rgba(45, 212, 191, 0.42);
      transform: translateY(-1px);
    }
.tkf .tf-label-bars {
      display: flex;
      gap: 5px;
      margin-bottom: 6px;
    }
.tkf .tf-label-bar {
      height: 5px;
      width: 26px;
      border-radius: 3px;
    }
.tkf .tf-list-card-title {
      font-size: 0.79rem;
      font-weight: 600;
      color: #e2e8f0;
      margin-bottom: 6px;
      line-height: 1.35;
    }
.tkf .tf-list-card-meta {
      display: flex;
      align-items: center;
      justify-content: space-between;
      font-size: 0.68rem;
      color: #94a3b8;
    }
.tkf .tf-due-badge {
      padding: 2px 6px;
      border-radius: 5px;
      background: rgba(16, 185, 129, 0.14);
      color: #6ee7b7;
      font-weight: 600;
    }
.tkf .tf-due-badge.unscheduled {
      background: rgba(255, 255, 255, 0.06);
      color: #94a3b8;
    }
.tkf .quick-popover {
      position: fixed;
      z-index: 250;
      width: 270px;
      background: #111923;
      border: 1px solid rgba(45, 212, 191, 0.42);
      border-radius: 14px;
      padding: 16px;
      box-shadow: 0 24px 60px rgba(0, 0, 0, 0.85);
      display: none;
    }
.tkf .quick-popover.open { display: block; }
.tkf .qp-input,
.tkf .qp-select {
      width: 100%;
      background: #080e15;
      border: 1px solid rgba(45, 212, 191, 0.25);
      border-radius: 8px;
      padding: 9px 11px;
      font-size: 0.85rem;
      color: #f8fafc;
      margin-bottom: 10px;
      outline: none;
    }
.tkf .qp-input:focus,
.tkf .qp-select:focus {
      border-color: var(--accent-teal);
    }
.tkf .demo-bottom-cta {
      margin-top: 20px;
      display: flex;
      align-items: center;
      justify-content: space-between;
      gap: 14px;
      flex-wrap: wrap;
      padding: 16px 22px;
      border-radius: var(--radius-md);
      background: rgba(7, 19, 18, 0.86);
      border: 1px solid var(--border-subtle);
    }
.tkf .bento-grid {
      display: grid;
      grid-template-columns: repeat(12, 1fr);
      gap: 20px;
      margin-top: 40px;
    }
.tkf .bento-card {
      padding: 26px;
      display: flex;
      flex-direction: column;
      justify-content: space-between;
      gap: 16px;
    }
.tkf .span-7 { grid-column: span 7; }
.tkf .span-5 { grid-column: span 5; }
.tkf .span-4 { grid-column: span 4; }
.tkf .span-6 { grid-column: span 6; }
.tkf .span-12 { grid-column: span 12; }
.tkf .feature-icon {
      width: 44px;
      height: 44px;
      border-radius: 12px;
      background: rgba(45, 212, 191, 0.1);
      border: 1px solid rgba(45, 212, 191, 0.25);
      display: inline-flex;
      align-items: center;
      justify-content: center;
      color: var(--accent-teal);
      margin-bottom: 12px;
    }
.tkf .bento-card h3 {
      font-size: 1.18rem;
      font-weight: 700;
      margin-bottom: 8px;
    }
.tkf .bento-card p {
      font-size: 0.92rem;
      color: var(--text-muted);
      line-height: 1.6;
    }
.tkf .mini-gantt-visual {
      background: #060d12;
      border: 1px solid rgba(45, 212, 191, 0.16);
      border-radius: 12px;
      padding: 14px;
      display: flex;
      flex-direction: column;
      gap: 8px;
    }
.tkf .mini-gantt-row {
      height: 14px;
      border-radius: 5px;
      position: relative;
      background: rgba(255, 255, 255, 0.03);
    }
.tkf .mini-gantt-fill {
      height: 100%;
      border-radius: 5px;
    }
.tkf .steps-grid {
      display: grid;
      grid-template-columns: repeat(4, 1fr);
      gap: 18px;
      margin-top: 40px;
    }
.tkf .step-card { padding: 24px; }
.tkf .step-num {
      font-size: 1.9rem;
      font-weight: 800;
      color: rgba(45, 212, 191, 0.34);
      line-height: 1;
      margin-bottom: 12px;
    }
.tkf .step-card h3 {
      font-size: 1.04rem;
      font-weight: 700;
      margin-bottom: 6px;
    }
.tkf .step-card p { font-size: 0.88rem; color: var(--text-muted); }
.tkf .inline-link {
      color: var(--accent-teal);
      text-decoration: underline;
      text-underline-offset: 3px;
    }
.tkf .usecase-tabs-wrap {
      display: flex;
      flex-wrap: wrap;
      gap: 8px;
      margin: 30px 0 24px;
    }
.tkf .uc-pill {
      padding: 9px 18px;
      border-radius: var(--radius-pill);
      border: 1px solid var(--border-subtle);
      background: rgba(7, 19, 18, 0.84);
      color: var(--text-muted);
      font-size: 0.86rem;
      font-weight: 600;
      cursor: pointer;
      transition: all var(--transition);
    }
.tkf .uc-pill:hover { border-color: var(--border-strong); color: var(--text-white); }
.tkf .uc-pill.active {
      background: linear-gradient(135deg, #2dd4bf, #14b8a6);
      color: #040808;
      border-color: transparent;
      box-shadow: 0 0 20px rgba(45, 212, 191, 0.35);
    }
.tkf .uc-card {
      padding: 28px;
      display: grid;
      grid-template-columns: 1.1fr 0.9fr;
      gap: 24px;
      align-items: center;
    }
.tkf .uc-milestones {
      display: flex;
      flex-direction: column;
      gap: 10px;
    }
.tkf .uc-milestone {
      padding: 11px 14px;
      border-radius: 10px;
      background: #060e12;
      border: 1px solid rgba(45, 212, 191, 0.16);
      display: flex;
      align-items: center;
      justify-content: space-between;
      font-size: 0.84rem;
    }
.tkf .faq-list {
      max-width: 820px;
      margin: 36px auto 0;
      display: flex;
      flex-direction: column;
      gap: 12px;
    }
.tkf .faq-item {
      border-radius: var(--radius-md);
      background: var(--bg-card-solid);
      border: 1px solid var(--border-subtle);
      overflow: hidden;
      transition: border-color var(--transition);
    }
.tkf .faq-item.open { border-color: var(--border-strong); }
.tkf .faq-question {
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
.tkf .faq-icon {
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
.tkf .faq-item.open .faq-icon { transform: rotate(45deg); }
.tkf .faq-answer {
      max-height: 0;
      overflow: hidden;
      transition: max-height 0.28s ease;
    }
.tkf .faq-answer-inner {
      padding: 0 22px 20px;
      font-size: 0.93rem;
      color: var(--text-muted);
      line-height: 1.65;
    }
.tkf .cta-banner {
      padding: 58px 32px;
      text-align: center;
      border-radius: 26px;
      background:
        radial-gradient(ellipse 70% 80% at 50% 0%, rgba(45, 212, 191, 0.18), transparent 70%),
        linear-gradient(180deg, rgba(11, 26, 26, 0.95) 0%, rgba(6, 13, 13, 0.98) 100%);
      border: 1px solid rgba(45, 212, 191, 0.32);
      box-shadow: 0 24px 70px -20px rgba(0, 0, 0, 0.82), 0 0 50px -15px rgba(45, 212, 191, 0.18);
    }
.tkf .cta-banner h2 {
      font-size: clamp(1.9rem, 4vw, 2.85rem);
      font-weight: 800;
      letter-spacing: -0.03em;
      margin-bottom: 14px;
    }
.tkf .cta-banner p {
      color: var(--text-muted);
      max-width: 580px;
      margin: 0 auto 28px;
      font-size: 1.02rem;
    }
.tkf .modal-backdrop {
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
.tkf .modal-backdrop.open { display: flex; }
.tkf .modal-box {
      width: 100%;
      max-width: 470px;
      padding: 26px;
      position: relative;
      box-shadow: 0 30px 80px rgba(0, 0, 0, 0.85), 0 0 40px rgba(45, 212, 191, 0.16);
    }
.tkf .modal-box-wide {
      max-width: 680px;
      max-height: 88vh;
      overflow-y: auto;
    }
.tkf .modal-close {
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
.tkf .modal-close:hover { color: var(--text-white); border-color: var(--accent-teal); }
.tkf .cd-grid {
      display: grid;
      grid-template-columns: 1.35fr 0.65fr;
      gap: 20px;
      margin-top: 18px;
    }
.tkf .cd-label-pill {
      padding: 4px 10px;
      border-radius: 6px;
      font-size: 0.74rem;
      font-weight: 700;
      border: 1px solid transparent;
      cursor: pointer;
      opacity: 0.45;
      transition: opacity 0.15s ease, transform 0.15s ease;
    }
.tkf .cd-label-pill.active { opacity: 1; border-color: rgba(255, 255, 255, 0.45); }
.tkf .cd-action-btn {
      width: 100%;
      text-align: left;
      padding: 9px 12px;
      border-radius: 8px;
      background: rgba(255, 255, 255, 0.04);
      border: 1px solid rgba(255, 255, 255, 0.08);
      color: #cbd5e1;
      font-size: 0.82rem;
      font-weight: 600;
      cursor: pointer;
      margin-bottom: 8px;
      display: block;
    }
.tkf .cd-action-btn:hover { border-color: var(--accent-teal); color: #ffffff; }
.tkf .cd-action-btn.danger:hover { border-color: #f87171; color: #fca5a5; }
.tkf .modal-steps {
      list-style: none;
      display: flex;
      flex-direction: column;
      gap: 14px;
      margin: 22px 0 24px;
    }
.tkf .modal-steps li {
      display: flex;
      align-items: flex-start;
      gap: 12px;
      font-size: 0.92rem;
      color: #cbd5e1;
    }
.tkf .modal-step-badge {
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
.tkf .modal-actions { display: flex; flex-direction: column; gap: 10px; }
.tkf .toast {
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
.tkf .toast.show { opacity: 1; transform: translateY(0); }
@media (max-width: 1040px) {
.tkf .tf-workspace { grid-template-columns: 1fr; }
.tkf .tf-sidebar { border-right: none; border-bottom: 1px solid rgba(255, 255, 255, 0.07); }
.tkf .tf-right-panel { border-left: none; border-top: 1px solid rgba(255, 255, 255, 0.07); max-height: 320px; }
}
@media (max-width: 960px) {
.tkf .hamburger { display: inline-flex; }
.tkf .span-7,
.tkf .span-5,
.tkf .span-4,
.tkf .span-6,
.tkf .span-12 { grid-column: span 12; }
.tkf .steps-grid { grid-template-columns: repeat(2, 1fr); }
.tkf .uc-card,
.tkf .cd-grid { grid-template-columns: 1fr; }
}
@media (max-width: 600px) {
.tkf section { padding: 64px 0; }
.tkf .steps-grid { grid-template-columns: 1fr; }
.tkf .hero-ctas .btn { width: 100%; }
.tkf .tf-week-row { min-height: 92px; }
}
.tkf .bg-grid-layer, .tkf .bg-glow-top { display:none }
html:has(.tkf) { scroll-behavior:smooth }
.tkf { overflow-x:clip }
.tkf .page-stage { position:relative; isolation:isolate; clip-path:inset(0); background:var(--bg-obsidian) }
.tkf .hero { padding-top:144px }
.tkf section[id] { scroll-margin-top:96px }
.tkf .modal-backdrop, .tkf .toast { z-index:10000 }
`;
