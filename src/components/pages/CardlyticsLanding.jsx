import React, { useEffect, useRef } from "react";

/* Ported from cardlytics_by_explified_trello_power_up_landing_page.html. The markup and script are the original ones;
   all CSS is scoped under .cly. Navbar and Footer come from LandingLayout. */
export default function CardlyticsLanding() {
  const host = useRef(null);

  useEffect(() => {
    document.title =
      "CardLytics by Explified — Visual Dashboard Cards for Trello";
    let meta = document.querySelector('meta[name="description"]');
    if (!meta) {
      meta = document.createElement("meta");
      meta.name = "description";
      document.head.appendChild(meta);
    }
    meta.content =
      "CardLytics by Explified — Visual Dashboard Cards for Trello";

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
    <div className="cly">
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
          <svg width="24" height="24" viewBox="0 0 64 64" fill="none" aria-hidden="true">
            <circle cx="32" cy="32" r="30" fill="#14b8a6" />
            <rect x="33" y="10" width="6" height="28" rx="3" transform="rotate(32 33 10)" fill="#facc15" />
            <path d="M18 35L35 45L29 53C26 55 15 48 13 43L18 35Z" fill="#f8fafc" />
            <rect x="19" y="31" width="20" height="6" rx="2.5" transform="rotate(32 19 31)" fill="#f59e0b" />
            <path d="M18 16L20 21L25 23L20 25L18 30L16 25L11 23L16 21L18 16Z" fill="#ffffff" />
            <path d="M47 36L48.5 39.5L52 41L48.5 42.5L47 46L45.5 42.5L42 41L45.5 39.5L47 36Z" fill="#ffffff" />
          </svg>
          <span>Trello Power-Up by Explified • 100+ Boards</span>
        </div>

        
        <h1 class="hero-title">
          Turn Trello boards into
          <span class="highlight">visual dashboards</span>
          <span class="slate">your team actually reads.</span>
        </h1>

        
        <p class="hero-subtitle">
          CardLytics brings powerful visual analytics directly into Trello through customizable dashboard-style cards. Track matching cards, assigned members, workload distribution, and progress in real time—without leaving your board.
        </p>

        
        <div class="hero-ctas">
          <a
            href="https://trello.com/power-ups/69345803ec5875c4f362fa5e"
            target="_blank"
            rel="noopener noreferrer"
            class="btn btn-primary"
          >
            Add Power-Up to Trello <span aria-hidden="true">→</span>
          </a>
          <a href="#playground" class="btn btn-secondary">
            Try Interactive Demo
          </a>
          <button type="button" id="openModalHero" class="btn btn-ghost">
            Quick Install Guide
          </button>
        </div>

        
        <div class="trello-shell" aria-label="Trello Board with CardLytics Dashcards Preview">
          <div class="trello-topbar">
            <div class="trello-topbar-left">
              <div class="window-dots" aria-hidden="true">
                <span></span><span></span><span></span>
              </div>
              <span class="trello-board-name">My Trello Board — Product Sprint</span>
            </div>
            <span class="trello-powerup-pill">
              <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4">
                <polyline points="22 12 18 12 15 21 9 3 6 12 2 12" />
              </svg>
              CardLytics Active
            </span>
          </div>

          <div class="trello-board-grid">
            
            <div class="trello-list">
              <div class="trello-list-header">
                <span>Today</span>
                <span style="color: #64748b;">•••</span>
              </div>

              <div class="trello-task-card">
                <div class="trello-labels">
                  <span class="t-label red"></span>
                  <span class="t-label teal"></span>
                </div>
                <div class="trello-task-title">Fix checkout webhook timeout</div>
                <div class="trello-task-meta">
                  <span class="t-due">Dec 28</span>
                  <span class="t-avatar">AL</span>
                </div>
              </div>

              <div class="trello-task-card">
                <div class="trello-labels">
                  <span class="t-label amber"></span>
                </div>
                <div class="trello-task-title">QA sign-off on mobile drawer</div>
                <div class="trello-task-meta">
                  <span class="t-due ok">Today</span>
                  <span class="t-avatar">MY</span>
                </div>
              </div>
            </div>

            
            <div class="trello-list">
              <div class="trello-list-header">
                <span>This Week</span>
                <span style="color: #64748b;">•••</span>
              </div>

              <div class="trello-dashcard">
                <div class="dashcard-cover">
                  
                  <svg viewBox="0 0 320 140" preserveAspectRatio="none" aria-hidden="true">
                    <defs>
                      <linearGradient id="meadowSky" x1="0" y1="0" x2="0" y2="1">
                        <stop offset="0%" stop-color="#14532d" />
                        <stop offset="55%" stop-color="#15803d" />
                        <stop offset="100%" stop-color="#4d7c0f" />
                      </linearGradient>
                    </defs>
                    <rect width="320" height="140" fill="url(#meadowSky)" />
                    <circle cx="255" cy="34" r="24" fill="#bef264" opacity="0.28" />
                    <path d="M0 95 Q80 68 165 88 T320 82 L320 140 L0 140 Z" fill="#166534" />
                    <path d="M0 112 Q110 88 210 108 T320 100 L320 140 L0 140 Z" fill="#14532d" />
                  </svg>
                  <span class="dashcard-cover-num">2</span>
                </div>
                <div class="dashcard-body">
                  <span class="dashcard-name">Dashcard</span>
                  <span class="dashcard-live-dot">Live</span>
                </div>
              </div>
            </div>

            
            <div class="trello-list">
              <div class="trello-list-header">
                <span>Later</span>
                <span style="color: #64748b;">•••</span>
              </div>

              <div class="trello-dashcard">
                <div class="dashcard-cover">
                  
                  <svg viewBox="0 0 320 140" preserveAspectRatio="none" aria-hidden="true">
                    <defs>
                      <linearGradient id="lakeSky" x1="0" y1="0" x2="0" y2="1">
                        <stop offset="0%" stop-color="#0f172a" />
                        <stop offset="55%" stop-color="#1e3a5f" />
                        <stop offset="100%" stop-color="#38bdf8" />
                      </linearGradient>
                    </defs>
                    <rect width="320" height="140" fill="url(#lakeSky)" />
                    <polygon points="0,105 75,45 145,105" fill="#1e293b" opacity="0.85" />
                    <polygon points="110,105 205,36 310,105" fill="#0f172a" opacity="0.9" />
                    <rect y="102" width="320" height="38" fill="#0c4a6e" opacity="0.78" />
                    <path d="M0 112 Q160 104 320 114" stroke="#7dd3fc" stroke-width="1.5" fill="none" opacity="0.45" />
                  </svg>
                  <span class="dashcard-cover-num">1</span>
                </div>
                <div class="dashcard-body">
                  <span class="dashcard-name">Dashcard</span>
                  <span class="dashcard-live-dot">Live</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>

    
    <section class="metrics-section" aria-label="Key Highlights">
      <div class="container metrics-grid">
        <div class="metric-item">
          <div class="metric-value">100+ <span>Active Boards</span></div>
          <p class="metric-desc">Analytics &amp; reporting trusted by Trello teams</p>
        </div>
        <div class="metric-item">
          <div class="metric-value">Real-Time <span>Live Sync</span></div>
          <p class="metric-desc">Updates automatically on every card move or edit</p>
        </div>
        <div class="metric-item">
          <div class="metric-value">Zero Setup <span>Instant Start</span></div>
          <p class="metric-desc">No external accounts, logins, or complex config</p>
        </div>
      </div>
    </section>

    
    <section id="playground">
      <div class="container">
        <div class="eyebrow">Interactive Studio</div>
        <h2 class="section-title">
          Build a live Dashcard <span class="muted">in seconds.</span>
        </h2>
        <p class="section-subtitle">
          Filter sample Trello cards, customize the visual cover, and simulate new matching cards to see how CardLytics updates in real time.
        </p>

        <div class="playground-grid">
          
          <div class="card playground-panel">
            <div class="form-group">
              <label for="dashcardNameInput" class="form-label">Dashcard Name</label>
              <input
                id="dashcardNameInput"
                type="text"
                class="form-input"
                value="Sprint Blockers"
                maxlength="40"
              />
            </div>

            <div class="filters-2col">
              <div class="form-group">
                <label for="filterList" class="form-label">List</label>
                <select id="filterList" class="form-select">
                  <option value="All">All Lists</option>
                  <option value="Today">Today</option>
                  <option value="This Week">This Week</option>
                  <option value="Later">Later</option>
                </select>
              </div>

              <div class="form-group">
                <label for="filterLabel" class="form-label">Label</label>
                <select id="filterLabel" class="form-select">
                  <option value="All">All Labels</option>
                  <option value="Urgent">Urgent</option>
                  <option value="Design">Design</option>
                  <option value="Engineering">Engineering</option>
                  <option value="QA">QA</option>
                </select>
              </div>

              <div class="form-group">
                <label for="filterMember" class="form-label">Member</label>
                <select id="filterMember" class="form-select">
                  <option value="All">All Members</option>
                  <option value="Alex">Alex</option>
                  <option value="Maya">Maya</option>
                  <option value="Sam">Sam</option>
                </select>
              </div>

              <div class="form-group">
                <label for="filterDue" class="form-label">Due Status</label>
                <select id="filterDue" class="form-select">
                  <option value="All">All Dates</option>
                  <option value="Overdue">Overdue</option>
                  <option value="Due Soon">Due Soon</option>
                </select>
              </div>
            </div>

            
            <div class="form-group" style="margin-bottom: 0;">
              <span class="form-label">Background Cover</span>
              <div class="bg-picker-tabs">
                <button type="button" id="tabScenic" class="picker-tab active">Unsplash Scenic</button>
                <button type="button" id="tabSolid" class="picker-tab">Solid Colors</button>
              </div>
              <div id="scenicSwatches" class="swatch-grid"></div>
              <div id="solidSwatches" class="swatch-grid" style="display: none;"></div>
            </div>
          </div>

          
          <div class="card playground-panel">
            
            <div class="preview-card-wrap">
              <div id="previewCover" class="preview-cover">
                <div id="previewCoverBg" class="preview-cover-bg"></div>
                <div id="previewCount" class="preview-count">0</div>
              </div>
              <div class="preview-meta">
                <span id="previewTitle" class="preview-title">Sprint Blockers</span>
                <span id="previewFilterSummary" class="filter-summary-pill">All Cards</span>
              </div>
            </div>

            
            <div class="matched-header">
              <h4>Matched Cards (<span id="matchedCountLabel">0</span>)</h4>
              <button type="button" id="simulateCardBtn" class="btn btn-secondary btn-sm">
                + Simulate New Matching Card
              </button>
            </div>

            <div id="matchedList" class="matched-list"></div>

            
            <div class="playground-footer-cta">
              <span style="font-size: 0.84rem; color: var(--text-muted);">
                Ready to add live Dashcards to your real board?
              </span>
              <a
                href="https://trello.com/power-ups/69345803ec5875c4f362fa5e"
                target="_blank"
                rel="noopener noreferrer"
                style="font-size: 0.88rem; font-weight: 700; color: var(--accent-teal);"
              >
                Install CardLytics on Your Board →
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>

    
    <section id="features">
      <div class="container">
        <div class="eyebrow">Key Features</div>
        <h2 class="section-title">
          Every metric your board holds <span class="muted">— now visual.</span>
        </h2>
        <p class="section-subtitle">
          Designed to feel native to Trello while giving your team instant clarity on workload, blockers, and progress.
        </p>

        <div class="bento-grid">
          
          <div class="card bento-card bento-span-7">
            <div>
              <div class="feature-icon" aria-hidden="true">
                <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                  <rect x="3" y="3" width="7" height="9" rx="2" />
                  <rect x="14" y="3" width="7" height="5" rx="2" />
                  <rect x="14" y="12" width="7" height="9" rx="2" />
                  <rect x="3" y="16" width="7" height="5" rx="2" />
                </svg>
              </div>
              <h3>Dynamic Dashboard Cards</h3>
              <p>
                Create dedicated Dashcards that act as live counters showing filtered results based on labels, assigned members, lists, due dates, or combined board conditions.
              </p>
            </div>
          </div>

          
          <div class="card bento-card bento-span-5">
            <div>
              <div class="feature-icon" aria-hidden="true">
                <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                  <polyline points="22 12 18 12 15 21 9 3 6 12 2 12" />
                </svg>
              </div>
              <h3>Real-Time Tracking</h3>
              <p>
                Dashboard values automatically update the moment cards are created, assigned, labeled, or moved across your Trello board.
              </p>
            </div>
          </div>

          
          <div class="card bento-card bento-span-6">
            <div>
              <div class="feature-icon" aria-hidden="true">
                <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                  <circle cx="12" cy="12" r="9" />
                  <path d="M12 3a9 9 0 0 0 0 18 2.5 2.5 0 0 0 0-5 2.5 2.5 0 0 1 0-5" />
                </svg>
              </div>
              <h3>Visual Customization</h3>
              <p>
                Personalize every Dashcard with a clean, modern interface, bold typography, and color-coded layouts crafted for effortless readability.
              </p>
            </div>
          </div>

          
          <div class="card bento-card bento-span-6">
            <div>
              <div class="feature-icon" aria-hidden="true">
                <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                  <rect x="3" y="4" width="18" height="16" rx="2" />
                  <circle cx="8.5" cy="9.5" r="1.5" />
                  <path d="M21 15l-5-5L5 20" />
                </svg>
              </div>
              <h3>Unsplash Background Integration</h3>
              <p>
                Search and apply high-quality Unsplash photography as Dashcard covers so teams can visually distinguish workflows, sprints, and priorities.
              </p>
            </div>
          </div>

          
          <div class="card bento-card bento-span-12">
            <div style="max-width: 680px;">
              <div class="feature-icon" aria-hidden="true">
                <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                  <polygon points="13 2 3 14 12 14 11 22 21 10 12 10 13 2" />
                </svg>
              </div>
              <h3>No Setup Required</h3>
              <p>
                CardLytics works instantly right after installation. No external accounts, third-party authentication, or complex configuration needed.
              </p>
            </div>
            <a
              href="https://trello.com/power-ups/69345803ec5875c4f362fa5e"
              target="_blank"
              rel="noopener noreferrer"
              class="btn btn-primary"
            >
              Install in 1 Click →
            </a>
          </div>
        </div>
      </div>
    </section>

    
    <section id="how-it-works">
      <div class="container">
        <div class="eyebrow">How It Works</div>
        <h2 class="section-title">
          From install to live dashboard <span class="muted">in 3 steps.</span>
        </h2>

        <div class="steps-grid">
          <div class="card step-card">
            <div class="step-num">01</div>
            <h3>Add CardLytics from the Trello Directory</h3>
            <p>
              Install the Power-Up on any board in one click directly from the
              <a
                href="https://trello.com/power-ups/69345803ec5875c4f362fa5e"
                target="_blank"
                rel="noopener noreferrer"
                class="inline-link"
              >
                Trello Power-Up Directory
              </a>. No sign-ups required.
            </p>
          </div>

          <div class="card step-card">
            <div class="step-num">02</div>
            <h3>Configure Your Dashcard Filters</h3>
            <p>
              Choose the lists, labels, assigned members, or due date rules you want to monitor. CardLytics immediately calculates matching cards.
            </p>
          </div>

          <div class="card step-card">
            <div class="step-num">03</div>
            <h3>Style &amp; Track in Real Time</h3>
            <p>
              Pick an Unsplash backdrop or solid color cover, place the Dashcard anywhere on your board, and watch counts stay synced automatically.
            </p>
          </div>
        </div>
      </div>
    </section>

    
    <section id="use-cases">
      <div class="container">
        <div class="eyebrow">Use Cases</div>
        <h2 class="section-title">
          Built for every workflow <span class="muted">on Trello.</span>
        </h2>

        <div class="tabs-bar" role="tablist" aria-label="Team Use Cases">
          <button type="button" class="usecase-tab active" data-usecase="product" role="tab" aria-selected="true">
            Product &amp; Engineering
          </button>
          <button type="button" class="usecase-tab" data-usecase="agency" role="tab" aria-selected="false">
            Agencies &amp; Client Work
          </button>
          <button type="button" class="usecase-tab" data-usecase="ops" role="tab" aria-selected="false">
            Ops &amp; Personal Boards
          </button>
        </div>

        <div id="usecaseGrid" class="usecase-grid"></div>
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

        <div class="faq-list" id="faqList">
          <div class="faq-item">
            <button type="button" class="faq-question" aria-expanded="false">
              <span>Is setup or an external account required?</span>
              <span class="faq-icon" aria-hidden="true">+</span>
            </button>
            <div class="faq-answer">
              <div class="faq-answer-inner">
                No. CardLytics works immediately after you add it to your Trello board. There are no external accounts to create, no extra logins, and zero configuration hurdles.
              </div>
            </div>
          </div>

          <div class="faq-item">
            <button type="button" class="faq-question" aria-expanded="false">
              <span>Do Dashcards update automatically?</span>
              <span class="faq-icon" aria-hidden="true">+</span>
            </button>
            <div class="faq-answer">
              <div class="faq-answer-inner">
                Yes! Whenever cards are created, moved between lists, assigned to members, or updated with labels and due dates, your Dashcards automatically recalculate in real time.
              </div>
            </div>
          </div>

          <div class="faq-item">
            <button type="button" class="faq-question" aria-expanded="false">
              <span>How does Unsplash integration work?</span>
              <span class="faq-icon" aria-hidden="true">+</span>
            </button>
            <div class="faq-answer">
              <div class="faq-answer-inner">
                Right inside the Dashcard appearance settings, you can search Unsplash for high-resolution photography or pick solid colors to give each metric card a distinct visual identity.
              </div>
            </div>
          </div>

          <div class="faq-item">
            <button type="button" class="faq-question" aria-expanded="false">
              <span>Does it work on existing boards?</span>
              <span class="faq-icon" aria-hidden="true">+</span>
            </button>
            <div class="faq-answer">
              <div class="faq-answer-inner">
                Absolutely. You can enable CardLytics on any existing Trello board without changing your current lists, labels, or team workflow.
              </div>
            </div>
          </div>

          <div class="faq-item">
            <button type="button" class="faq-question" aria-expanded="false">
              <span>How is my Trello data handled?</span>
              <span class="faq-icon" aria-hidden="true">+</span>
            </button>
            <div class="faq-answer">
              <div class="faq-answer-inner">
                CardLytics runs natively inside Trello using Trello's Power-Up architecture. Your board data stays within Trello—we do not store your cards on external servers.
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>

    
    <section style="padding-top: 24px;">
      <div class="container">
        <div class="cta-banner">
          <h2>Make every Trello board effortless to read.</h2>
          <p>
            Turn scattered lists into live, visual Dashcards in under a minute. Built by Explified for teams that move fast.
          </p>
          <a
            href="https://trello.com/power-ups/69345803ec5875c4f362fa5e"
            target="_blank"
            rel="noopener noreferrer"
            class="btn btn-primary"
          >
            Add CardLytics to Trello <span aria-hidden="true">→</span>
          </a>
        </div>
      </div>
    </section>
  </main>
</div>

  <div id="installModal" class="modal-backdrop" role="dialog" aria-modal="true" aria-labelledby="modalTitle">
    <div class="card modal-box">
      <button type="button" id="closeModalBtn" class="modal-close" aria-label="Close Modal">✕</button>
      <div style="display: flex; align-items: center; gap: 12px;">
        <svg width="42" height="42" viewBox="0 0 64 64" fill="none" aria-hidden="true">
          <circle cx="32" cy="32" r="30" fill="#14b8a6" />
          <rect x="33" y="10" width="6" height="28" rx="3" transform="rotate(32 33 10)" fill="#facc15" />
          <path d="M18 35L35 45L29 53C26 55 15 48 13 43L18 35Z" fill="#f8fafc" />
          <rect x="19" y="31" width="20" height="6" rx="2.5" transform="rotate(32 19 31)" fill="#f59e0b" />
          <path d="M18 16L20 21L25 23L20 25L18 30L16 25L11 23L16 21L18 16Z" fill="#ffffff" />
        </svg>
        <div>
          <h3 id="modalTitle" style="font-size: 1.15rem; font-weight: 700;">Quick Install Guide</h3>
          <p style="font-size: 0.82rem; color: var(--text-muted);">CardLytics by Explified • Free Power-Up</p>
        </div>
      </div>

      <ol class="modal-steps">
        <li>
          <span class="modal-step-badge">1</span>
          <span>Open the official CardLytics listing in the Trello Power-Up Directory.</span>
        </li>
        <li>
          <span class="modal-step-badge">2</span>
          <span>Click <strong style="color: #fff;">Add Power-Up</strong> and choose the Trello board you want to visualize.</span>
        </li>
        <li>
          <span class="modal-step-badge">3</span>
          <span>Create your first Dashcard—no external accounts or setup required.</span>
        </li>
      </ol>

      <div class="modal-actions">
        <a
          href="https://trello.com/power-ups/69345803ec5875c4f362fa5e"
          target="_blank"
          rel="noopener noreferrer"
          class="btn btn-primary"
          id="modalDirLink"
        >
          Open CardLytics in Trello Directory →
        </a>
        <button type="button" id="copyLinkBtn" class="btn btn-secondary">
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

  const POWER_UP_URL = "https://trello.com/power-ups/69345803ec5875c4f362fa5e";

  /* ----------------------------------------------------------------------
         1. MOBILE MENU
         ---------------------------------------------------------------------- */
  const toastEl = root.querySelector("#toast");
  let toastTimeout;
  function showToast(message) {
    toastEl.textContent = message;
    toastEl.classList.add("show");
    clearTimeout(toastTimeout);
    toastTimeout = setTimeout(() => toastEl.classList.remove("show"), 2800);
  }

  /* ----------------------------------------------------------------------
         3. QUICK INSTALL GUIDE MODAL
         ---------------------------------------------------------------------- */
  const installModal = root.querySelector("#installModal");
  const openModalHero = root.querySelector("#openModalHero");
  const closeModalBtn = root.querySelector("#closeModalBtn");
  const copyLinkBtn = root.querySelector("#copyLinkBtn");

  function openModal() {
    installModal.classList.add("open");
  }
  function closeModal() {
    installModal.classList.remove("open");
  }

  openModalHero.addEventListener("click", openModal);
  closeModalBtn.addEventListener("click", closeModal);
  installModal.addEventListener("click", (e) => {
    if (e.target === installModal) closeModal();
  });
  document.addEventListener(
    "keydown",
    (onKey = (e) => {
      if (e.key === "Escape") closeModal();
    }),
  );

  copyLinkBtn.addEventListener("click", () => {
    const tempInput = document.createElement("input");
    tempInput.value = POWER_UP_URL;
    document.body.appendChild(tempInput);
    tempInput.select();
    try {
      document.execCommand("copy");
      copyLinkBtn.textContent = "Copied!";
      showToast("Power-Up link copied to clipboard!");
      setTimeout(() => {
        copyLinkBtn.textContent = "Copy Power-Up Link";
      }, 2000);
    } catch (err) {
      showToast("Link: " + POWER_UP_URL);
    }
    document.body.removeChild(tempInput);
  });

  /* ----------------------------------------------------------------------
         4. INTERACTIVE CARDLYTICS PLAYGROUND
         ---------------------------------------------------------------------- */
  const scenicThemes = [
    {
      id: "meadow",
      name: "Meadow",
      svg: `<svg viewBox="0 0 400 180" preserveAspectRatio="none" style="width:100%;height:100%;display:block;">
            <defs><linearGradient id="gMeadow" x1="0" y1="0" x2="0" y2="1"><stop offset="0%" stop-color="#14532d"/><stop offset="55%" stop-color="#15803d"/><stop offset="100%" stop-color="#4d7c0f"/></linearGradient></defs>
            <rect width="400" height="180" fill="url(#gMeadow)"/>
            <circle cx="320" cy="40" r="28" fill="#bef264" opacity="0.28"/>
            <path d="M0 120 Q100 86 210 112 T400 105 L400 180 L0 180 Z" fill="#166534"/>
            <path d="M0 144 Q140 112 270 138 T400 128 L400 180 L0 180 Z" fill="#14532d"/>
          </svg>`,
    },
    {
      id: "ocean",
      name: "Ocean",
      svg: `<svg viewBox="0 0 400 180" preserveAspectRatio="none" style="width:100%;height:100%;display:block;">
            <defs><linearGradient id="gOcean" x1="0" y1="0" x2="1" y2="1"><stop offset="0%" stop-color="#082f49"/><stop offset="55%" stop-color="#0369a1"/><stop offset="100%" stop-color="#0d9488"/></linearGradient></defs>
            <rect width="400" height="180" fill="url(#gOcean)"/>
            <path d="M0 108 Q100 86 200 108 T400 104 L400 180 L0 180 Z" fill="#0c4a6e" opacity="0.7"/>
            <path d="M0 135 Q120 118 240 138 T400 130 L400 180 L0 180 Z" fill="#083344" opacity="0.85"/>
          </svg>`,
    },
    {
      id: "mountain",
      name: "Mountain",
      svg: `<svg viewBox="0 0 400 180" preserveAspectRatio="none" style="width:100%;height:100%;display:block;">
            <defs><linearGradient id="gMtn" x1="0" y1="0" x2="0" y2="1"><stop offset="0%" stop-color="#0f172a"/><stop offset="60%" stop-color="#1e3a5f"/><stop offset="100%" stop-color="#38bdf8"/></linearGradient></defs>
            <rect width="400" height="180" fill="url(#gMtn)"/>
            <polygon points="0,140 95,52 190,140" fill="#1e293b"/>
            <polygon points="140,140 260,38 390,140" fill="#0f172a"/>
            <rect y="136" width="400" height="44" fill="#0c4a6e" opacity="0.8"/>
          </svg>`,
    },
    {
      id: "sunset",
      name: "Sunset",
      svg: `<svg viewBox="0 0 400 180" preserveAspectRatio="none" style="width:100%;height:100%;display:block;">
            <defs><linearGradient id="gSun" x1="0" y1="0" x2="0" y2="1"><stop offset="0%" stop-color="#4c1d95"/><stop offset="50%" stop-color="#be185d"/><stop offset="100%" stop-color="#f97316"/></linearGradient></defs>
            <rect width="400" height="180" fill="url(#gSun)"/>
            <circle cx="200" cy="112" r="36" fill="#fde047" opacity="0.85"/>
            <path d="M0 132 Q120 116 240 132 T400 126 L400 180 L0 180 Z" fill="#2e1065" opacity="0.9"/>
          </svg>`,
    },
    {
      id: "forest",
      name: "Forest",
      svg: `<svg viewBox="0 0 400 180" preserveAspectRatio="none" style="width:100%;height:100%;display:block;">
            <defs><linearGradient id="gFor" x1="0" y1="0" x2="0" y2="1"><stop offset="0%" stop-color="#022c22"/><stop offset="60%" stop-color="#065f46"/><stop offset="100%" stop-color="#10b981"/></linearGradient></defs>
            <rect width="400" height="180" fill="url(#gFor)"/>
            <polygon points="30,180 65,92 100,180" fill="#064e3b"/>
            <polygon points="110,180 155,74 200,180" fill="#022c22"/>
            <polygon points="230,180 280,82 330,180" fill="#064e3b"/>
            <polygon points="310,180 355,98 400,180" fill="#022c22"/>
          </svg>`,
    },
  ];

  const solidColors = [
    { id: "teal", name: "Teal", color: "#0d9488" },
    { id: "indigo", name: "Indigo", color: "#4f46e5" },
    { id: "rose", name: "Rose", color: "#e11d48" },
    { id: "amber", name: "Amber", color: "#d97706" },
    { id: "emerald", name: "Emerald", color: "#059669" },
  ];

  const sampleCards = [
    {
      title: "Fix checkout webhook timeout",
      list: "Today",
      label: "Urgent",
      member: "Alex",
      due: "Overdue",
    },
    {
      title: "Finalize dark-mode icon set",
      list: "Today",
      label: "Design",
      member: "Maya",
      due: "Due Soon",
    },
    {
      title: "Refactor Dashcard filter cache",
      list: "This Week",
      label: "Engineering",
      member: "Alex",
      due: "Due Soon",
    },
    {
      title: "Regression test mobile drawer",
      list: "Today",
      label: "QA",
      member: "Sam",
      due: "Overdue",
    },
    {
      title: "Update Trello Power-Up screenshots",
      list: "This Week",
      label: "Design",
      member: "Maya",
      due: "Due Soon",
    },
    {
      title: "Resolve Safari flexbox alignment",
      list: "This Week",
      label: "Urgent",
      member: "Sam",
      due: "Overdue",
    },
    {
      title: "Add keyboard shortcuts to modal",
      list: "Later",
      label: "Engineering",
      member: "Alex",
      due: "Due Soon",
    },
    {
      title: "Verify Unsplash rate-limit fallback",
      list: "Later",
      label: "QA",
      member: "Sam",
      due: "Due Soon",
    },
  ];

  let bgMode = "scenic";
  let selectedScenic = scenicThemes[0];
  let selectedSolid = solidColors[0];
  let simulatedIndex = 1;

  const nameInput = root.querySelector("#dashcardNameInput");
  const filterList = root.querySelector("#filterList");
  const filterLabel = root.querySelector("#filterLabel");
  const filterMember = root.querySelector("#filterMember");
  const filterDue = root.querySelector("#filterDue");
  const previewCoverBg = root.querySelector("#previewCoverBg");
  const previewCount = root.querySelector("#previewCount");
  const previewTitle = root.querySelector("#previewTitle");
  const previewFilterSummary = root.querySelector("#previewFilterSummary");
  const matchedCountLabel = root.querySelector("#matchedCountLabel");
  const matchedList = root.querySelector("#matchedList");
  const scenicSwatches = root.querySelector("#scenicSwatches");
  const solidSwatches = root.querySelector("#solidSwatches");
  const tabScenic = root.querySelector("#tabScenic");
  const tabSolid = root.querySelector("#tabSolid");

  function renderSwatches() {
    scenicSwatches.innerHTML = "";
    scenicThemes.forEach((theme) => {
      const btn = document.createElement("button");
      btn.type = "button";
      btn.className =
        "swatch-btn" +
        (bgMode === "scenic" && selectedScenic.id === theme.id
          ? " active"
          : "");
      btn.innerHTML = `<div style="position:absolute;inset:0;">${theme.svg}</div><span class="swatch-label">${theme.name}</span>`;
      btn.addEventListener("click", () => {
        bgMode = "scenic";
        selectedScenic = theme;
        renderSwatches();
        updatePreviewCover();
      });
      scenicSwatches.appendChild(btn);
    });

    solidSwatches.innerHTML = "";
    solidColors.forEach((swatch) => {
      const btn = document.createElement("button");
      btn.type = "button";
      btn.className =
        "swatch-btn" +
        (bgMode === "solid" && selectedSolid.id === swatch.id ? " active" : "");
      btn.style.background = swatch.color;
      btn.innerHTML = `<span class="swatch-label">${swatch.name}</span>`;
      btn.addEventListener("click", () => {
        bgMode = "solid";
        selectedSolid = swatch;
        renderSwatches();
        updatePreviewCover();
      });
      solidSwatches.appendChild(btn);
    });
  }

  function updatePreviewCover() {
    if (bgMode === "scenic") {
      previewCoverBg.style.background = "none";
      previewCoverBg.innerHTML = selectedScenic.svg;
    } else {
      previewCoverBg.innerHTML = "";
      previewCoverBg.style.background = selectedSolid.color;
    }
  }

  tabScenic.addEventListener("click", () => {
    bgMode = "scenic";
    tabScenic.classList.add("active");
    tabSolid.classList.remove("active");
    scenicSwatches.style.display = "grid";
    solidSwatches.style.display = "none";
    renderSwatches();
    updatePreviewCover();
  });

  tabSolid.addEventListener("click", () => {
    bgMode = "solid";
    tabSolid.classList.add("active");
    tabScenic.classList.remove("active");
    solidSwatches.style.display = "grid";
    scenicSwatches.style.display = "none";
    renderSwatches();
    updatePreviewCover();
  });

  function updatePlayground(animateCount) {
    const listVal = filterList.value;
    const labelVal = filterLabel.value;
    const memberVal = filterMember.value;
    const dueVal = filterDue.value;

    const matches = sampleCards.filter((card) => {
      if (listVal !== "All" && card.list !== listVal) return false;
      if (labelVal !== "All" && card.label !== labelVal) return false;
      if (memberVal !== "All" && card.member !== memberVal) return false;
      if (dueVal !== "All" && card.due !== dueVal) return false;
      return true;
    });

    previewTitle.textContent = nameInput.value.trim() || "Dashcard";
    previewCount.textContent = matches.length;
    matchedCountLabel.textContent = matches.length;

    if (animateCount) {
      previewCount.classList.remove("bump");
      void previewCount.offsetWidth;
      previewCount.classList.add("bump");
      setTimeout(() => previewCount.classList.remove("bump"), 220);
    }

    const activeFilters = [];
    if (listVal !== "All") activeFilters.push(listVal);
    if (labelVal !== "All") activeFilters.push(labelVal);
    if (memberVal !== "All") activeFilters.push(memberVal);
    if (dueVal !== "All") activeFilters.push(dueVal);
    previewFilterSummary.textContent = activeFilters.length
      ? activeFilters.join(" • ")
      : "All Board Cards";

    matchedList.innerHTML = "";
    if (matches.length === 0) {
      matchedList.innerHTML =
        '<div style="padding:14px;text-align:center;font-size:0.84rem;color:#64748b;">No cards match these filters yet. Click "+ Simulate New Matching Card" to test live updates.</div>';
      return;
    }

    matches.forEach((card) => {
      const initials = card.member.slice(0, 2).toUpperCase();
      const row = document.createElement("div");
      row.className = "matched-item";
      row.innerHTML = `
            <div class="matched-item-left">
              <span class="matched-item-title">${card.title}</span>
              <div class="matched-tags">
                <span class="tag-chip tag-${card.label}">${card.label}</span>
                <span>${card.list}</span>
                <span>•</span>
                <span>${card.due}</span>
              </div>
            </div>
            <span class="t-avatar" title="${card.member}">${initials}</span>
          `;
      matchedList.appendChild(row);
    });
  }

  [nameInput, filterList, filterLabel, filterMember, filterDue].forEach(
    (el) => {
      el.addEventListener("input", () => updatePlayground(true));
      el.addEventListener("change", () => updatePlayground(true));
    },
  );

  root.querySelector("#simulateCardBtn").addEventListener("click", () => {
    const newCard = {
      title: `Live Synced Task #${simulatedIndex++}`,
      list: filterList.value === "All" ? "Today" : filterList.value,
      label: filterLabel.value === "All" ? "Urgent" : filterLabel.value,
      member: filterMember.value === "All" ? "Alex" : filterMember.value,
      due: filterDue.value === "All" ? "Due Soon" : filterDue.value,
    };
    sampleCards.unshift(newCard);
    updatePlayground(true);
    showToast("New matching card added — Dashcard updated live!");
  });

  renderSwatches();
  updatePreviewCover();
  updatePlayground(false);

  /* ----------------------------------------------------------------------
         5. USE CASES SWITCHER
         ---------------------------------------------------------------------- */
  const useCaseData = {
    product: [
      {
        num: 4,
        title: "Sprint Blockers",
        desc: "Cards labeled Urgent across Active Sprint lists.",
        filter: "Urgent • Today",
        theme: scenicThemes[3],
      },
      {
        num: 9,
        title: "In Code Review",
        desc: "Engineering PRs waiting for peer sign-off.",
        filter: "Engineering • This Week",
        theme: scenicThemes[1],
      },
      {
        num: 3,
        title: "QA Ready",
        desc: "Verified builds ready for production release.",
        filter: "QA • Due Soon",
        theme: scenicThemes[0],
      },
    ],
    agency: [
      {
        num: 6,
        title: "Client Approvals",
        desc: "Deliverables awaiting client feedback this week.",
        filter: "Design • This Week",
        theme: scenicThemes[2],
      },
      {
        num: 2,
        title: "Overdue Deliverables",
        desc: "High-priority milestones needing immediate attention.",
        filter: "Urgent • Overdue",
        theme: scenicThemes[3],
      },
      {
        num: 11,
        title: "Active Campaigns",
        desc: "Total live campaigns distributed across account leads.",
        filter: "All Lists • Active",
        theme: scenicThemes[4],
      },
    ],
    ops: [
      {
        num: 5,
        title: "Due Today",
        desc: "Daily operational tasks scheduled before EOD.",
        filter: "Today • Due Soon",
        theme: scenicThemes[0],
      },
      {
        num: 7,
        title: "Assigned to Me",
        desc: "Personal focus queue across all board lists.",
        filter: "Member: Alex",
        theme: scenicThemes[1],
      },
      {
        num: 14,
        title: "Backlog Ideas",
        desc: "Upcoming initiatives queued for next month.",
        filter: "Later • All Labels",
        theme: scenicThemes[2],
      },
    ],
  };

  const usecaseGrid = root.querySelector("#usecaseGrid");
  const usecaseTabs = root.querySelectorAll(".usecase-tab");

  function renderUseCases(key) {
    usecaseGrid.innerHTML = "";
    useCaseData[key].forEach((item) => {
      const card = document.createElement("div");
      card.className = "card usecase-card";
      card.innerHTML = `
            <div class="usecase-cover">
              <div style="position:absolute;inset:0;">${item.theme.svg}</div>
              <span class="usecase-num">${item.num}</span>
            </div>
            <div class="usecase-body">
              <h4>${item.title}</h4>
              <p>${item.desc}</p>
              <span class="filter-summary-pill">${item.filter}</span>
            </div>
          `;
      usecaseGrid.appendChild(card);
    });
  }

  usecaseTabs.forEach((tab) => {
    tab.addEventListener("click", () => {
      usecaseTabs.forEach((t) => {
        t.classList.remove("active");
        t.setAttribute("aria-selected", "false");
      });
      tab.classList.add("active");
      tab.setAttribute("aria-selected", "true");
      renderUseCases(tab.dataset.usecase);
    });
  });

  renderUseCases("product");

  /* ----------------------------------------------------------------------
         6. FAQ ACCORDION
         ---------------------------------------------------------------------- */
  root.querySelectorAll(".faq-question").forEach((btn) => {
    btn.addEventListener("click", () => {
      const item = btn.parentElement;
      const answer = item.querySelector(".faq-answer");
      const isOpen = item.classList.toggle("open");
      btn.setAttribute("aria-expanded", String(isOpen));
      answer.style.maxHeight = isOpen ? answer.scrollHeight + "px" : "0px";
    });
  });

  return () => document.removeEventListener("keydown", onKey);
}

const CSS = String.raw`@import url("https://fonts.googleapis.com/css2?family=Inter:wght@300..900&display=swap");
.cly {
      --bg-obsidian: #040808;
      --bg-card: #091312;
      --bg-card-hover: #0d1c1a;
      --bg-elevated: #0c1817;
      --border-subtle: rgba(45, 212, 191, 0.14);
      --border-strong: rgba(45, 212, 191, 0.36);
      --accent-teal: #2dd4bf;
      --accent-teal-dark: #14b8a6;
      --accent-glow: rgba(45, 212, 191, 0.35);
      --text-white: #f8fafc;
      --text-muted: #94a3b8;
      --text-slate: #64748b;
      --radius-sm: 8px;
      --radius-md: 14px;
      --radius-lg: 20px;
      --radius-pill: 9999px;
      --font-sans: 'Inter', -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, Oxygen, Ubuntu, Cantarell, sans-serif;
      --transition: 0.22s cubic-bezier(0.22, 1, 0.36, 1);
    }
.cly *,
.cly *::before,
.cly *::after {
      box-sizing: border-box;
      margin: 0;
      padding: 0;
    }
.cly {
      scroll-behavior: smooth;
      background-color: var(--bg-obsidian);
      color: var(--text-white);
      font-family: var(--font-sans);
      -webkit-font-smoothing: antialiased;
      -moz-osx-font-smoothing: grayscale;
    }
.cly {
      background-color: var(--bg-obsidian);
      color: var(--text-white);
      line-height: 1.6;
      overflow-x: hidden;
      position: relative;
    }
.cly .bg-grid-layer {
      position: fixed;
      inset: 0;
      z-index: -2;
      background-image:
        linear-gradient(to right, rgba(45, 212, 191, 0.045) 1px, transparent 1px),
        linear-gradient(to bottom, rgba(45, 212, 191, 0.045) 1px, transparent 1px);
      background-size: 56px 56px;
      mask-image: radial-gradient(ellipse 85% 70% at 50% 20%, #000 40%, transparent 100%);
      -webkit-mask-image: radial-gradient(ellipse 85% 70% at 50% 20%, #000 40%, transparent 100%);
      pointer-events: none;
    }
.cly .bg-glow-top {
      position: fixed;
      top: -180px;
      left: 50%;
      transform: translateX(-50%);
      width: 900px;
      max-width: 120vw;
      height: 520px;
      background: radial-gradient(ellipse at center, rgba(45, 212, 191, 0.14) 0%, rgba(20, 184, 166, 0.05) 45%, transparent 72%);
      z-index: -1;
      pointer-events: none;
    }
.cly a {
      color: inherit;
      text-decoration: none;
    }
.cly button,
.cly input,
.cly select {
      font-family: inherit;
      color: inherit;
    }
.cly .container {
      width: 100%;
      max-width: 1180px;
      margin: 0 auto;
      padding: 0 20px;
    }
.cly section {
      padding: 88px 0;
      position: relative;
    }
.cly .btn {
      display: inline-flex;
      align-items: center;
      justify-content: center;
      gap: 8px;
      font-weight: 600;
      font-size: 0.95rem;
      border-radius: var(--radius-pill);
      padding: 12px 24px;
      border: 1px solid transparent;
      cursor: pointer;
      transition: transform var(--transition), box-shadow var(--transition), background var(--transition), border-color var(--transition), color var(--transition);
      white-space: nowrap;
    }
.cly .btn-primary {
      background: linear-gradient(135deg, #2dd4bf 0%, #14b8a6 100%);
      color: #031312;
      box-shadow: 0 0 26px rgba(45, 212, 191, 0.34), inset 0 1px 0 rgba(255, 255, 255, 0.4);
    }
.cly .btn-primary:hover {
      transform: translateY(-2px);
      box-shadow: 0 6px 34px rgba(45, 212, 191, 0.52), inset 0 1px 0 rgba(255, 255, 255, 0.5);
    }
.cly .btn-secondary {
      background: rgba(9, 19, 18, 0.85);
      color: var(--text-white);
      border-color: var(--border-strong);
      backdrop-filter: blur(8px);
    }
.cly .btn-secondary:hover {
      background: rgba(20, 184, 166, 0.12);
      border-color: var(--accent-teal);
      transform: translateY(-2px);
    }
.cly .btn-ghost {
      background: transparent;
      color: var(--text-muted);
      padding: 10px 16px;
    }
.cly .btn-ghost:hover {
      color: var(--accent-teal);
    }
.cly .btn-sm {
      padding: 9px 18px;
      font-size: 0.86rem;
    }
.cly .card {
      background: linear-gradient(180deg, rgba(13, 28, 26, 0.86) 0%, rgba(9, 19, 18, 0.94) 100%);
      border: 1px solid var(--border-subtle);
      border-radius: var(--radius-lg);
      backdrop-filter: blur(12px);
      transition: border-color var(--transition), transform var(--transition), box-shadow var(--transition);
    }
.cly .card:hover {
      border-color: var(--border-strong);
      box-shadow: 0 16px 40px -16px rgba(0, 0, 0, 0.75), 0 0 28px -10px rgba(45, 212, 191, 0.16);
    }
.cly .eyebrow {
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
.cly .eyebrow::before {
      content: '';
      width: 24px;
      height: 1.5px;
      background: var(--accent-teal);
    }
.cly .section-title {
      font-size: clamp(2rem, 4vw, 2.85rem);
      font-weight: 800;
      letter-spacing: -0.03em;
      line-height: 1.12;
      margin-bottom: 14px;
    }
.cly .section-title .muted {
      color: var(--text-slate);
    }
.cly .section-subtitle {
      color: var(--text-muted);
      font-size: 1.05rem;
      max-width: 640px;
    }
.cly .hamburger {
      display: none;
      background: rgba(9, 19, 18, 0.9);
      border: 1px solid var(--border-subtle);
      border-radius: 10px;
      width: 42px;
      height: 42px;
      align-items: center;
      justify-content: center;
      cursor: pointer;
    }
.cly .hero {
      padding: 72px 0 64px;
      text-align: center;
    }
.cly .hero-badge {
      display: inline-flex;
      align-items: center;
      gap: 10px;
      padding: 7px 16px 7px 9px;
      border-radius: var(--radius-pill);
      background: rgba(9, 19, 18, 0.9);
      border: 1px solid var(--border-strong);
      font-size: 0.84rem;
      font-weight: 500;
      color: #cbd5e1;
      margin-bottom: 28px;
      box-shadow: 0 0 24px rgba(45, 212, 191, 0.12);
    }
.cly .hero-title {
      font-size: clamp(2.5rem, 5.8vw, 4.35rem);
      font-weight: 800;
      line-height: 1.08;
      letter-spacing: -0.035em;
      max-width: 920px;
      margin: 0 auto 22px;
    }
.cly .hero-title .highlight {
      color: var(--accent-teal);
      position: relative;
      display: inline-block;
    }
.cly .hero-title .highlight::after {
      content: '';
      position: absolute;
      left: 0;
      right: 0;
      bottom: -4px;
      height: 4px;
      border-radius: 4px;
      background: linear-gradient(90deg, #2dd4bf, #14b8a6);
      box-shadow: 0 0 18px rgba(45, 212, 191, 0.85);
    }
.cly .hero-title .slate {
      color: var(--text-slate);
      display: block;
      margin-top: 8px;
    }
.cly .hero-subtitle {
      font-size: clamp(1rem, 1.5vw, 1.15rem);
      color: var(--text-muted);
      max-width: 720px;
      margin: 0 auto 34px;
      line-height: 1.65;
    }
.cly .hero-ctas {
      display: flex;
      flex-wrap: wrap;
      align-items: center;
      justify-content: center;
      gap: 14px;
      margin-bottom: 54px;
    }
.cly .trello-shell {
      max-width: 1020px;
      margin: 0 auto;
      border-radius: 22px;
      border: 1px solid rgba(45, 212, 191, 0.24);
      background: linear-gradient(145deg, #1b132b 0%, #2b1840 48%, #162436 100%);
      box-shadow: 0 30px 90px -20px rgba(0, 0, 0, 0.85), 0 0 60px -15px rgba(45, 212, 191, 0.16);
      overflow: hidden;
      text-align: left;
    }
.cly .trello-topbar {
      display: flex;
      align-items: center;
      justify-content: space-between;
      padding: 13px 20px;
      background: rgba(10, 14, 20, 0.65);
      border-bottom: 1px solid rgba(255, 255, 255, 0.08);
      gap: 12px;
      flex-wrap: wrap;
    }
.cly .trello-topbar-left {
      display: flex;
      align-items: center;
      gap: 12px;
    }
.cly .window-dots {
      display: flex;
      gap: 6px;
    }
.cly .window-dots span {
      width: 10px;
      height: 10px;
      border-radius: 50%;
      background: rgba(255, 255, 255, 0.2);
    }
.cly .window-dots span:nth-child(1) { background: #ef4444; }
.cly .window-dots span:nth-child(2) { background: #f59e0b; }
.cly .window-dots span:nth-child(3) { background: #22c55e; }
.cly .trello-board-name {
      font-weight: 700;
      font-size: 0.92rem;
      color: #f8fafc;
    }
.cly .trello-powerup-pill {
      display: inline-flex;
      align-items: center;
      gap: 6px;
      font-size: 0.75rem;
      font-weight: 600;
      padding: 4px 11px;
      border-radius: var(--radius-pill);
      background: rgba(45, 212, 191, 0.16);
      border: 1px solid rgba(45, 212, 191, 0.4);
      color: #5eead4;
    }
.cly .trello-board-grid {
      display: grid;
      grid-template-columns: repeat(3, 1fr);
      gap: 16px;
      padding: 20px;
      align-items: start;
    }
.cly .trello-list {
      background: rgba(16, 18, 22, 0.92);
      border: 1px solid rgba(255, 255, 255, 0.07);
      border-radius: 14px;
      padding: 12px;
      display: flex;
      flex-direction: column;
      gap: 10px;
    }
.cly .trello-list-header {
      display: flex;
      align-items: center;
      justify-content: space-between;
      padding: 2px 4px 4px;
      font-size: 0.85rem;
      font-weight: 700;
      color: #e2e8f0;
    }
.cly .trello-task-card {
      background: #1d2128;
      border: 1px solid rgba(255, 255, 255, 0.06);
      border-radius: 10px;
      padding: 10px 12px;
    }
.cly .trello-labels {
      display: flex;
      gap: 6px;
      margin-bottom: 7px;
      flex-wrap: wrap;
    }
.cly .t-label {
      height: 7px;
      width: 34px;
      border-radius: 4px;
    }
.cly .t-label.red { background: #f87171; }
.cly .t-label.teal { background: #2dd4bf; }
.cly .t-label.amber { background: #fbbf24; }
.cly .t-label.purple { background: #a78bfa; }
.cly .trello-task-title {
      font-size: 0.83rem;
      font-weight: 500;
      color: #e2e8f0;
      margin-bottom: 8px;
    }
.cly .trello-task-meta {
      display: flex;
      align-items: center;
      justify-content: space-between;
      font-size: 0.72rem;
      color: #94a3b8;
    }
.cly .t-due {
      padding: 2px 7px;
      border-radius: 5px;
      background: rgba(248, 113, 113, 0.18);
      color: #fca5a5;
      font-weight: 600;
    }
.cly .t-due.ok {
      background: rgba(45, 212, 191, 0.14);
      color: #5eead4;
    }
.cly .t-avatar {
      width: 22px;
      height: 22px;
      border-radius: 50%;
      background: linear-gradient(135deg, #2dd4bf, #0f766e);
      color: #041312;
      font-size: 0.65rem;
      font-weight: 800;
      display: inline-flex;
      align-items: center;
      justify-content: center;
    }
.cly .trello-dashcard {
      border-radius: 12px;
      overflow: hidden;
      border: 1px solid rgba(255, 255, 255, 0.14);
      background: #14181f;
      box-shadow: 0 10px 24px rgba(0, 0, 0, 0.45);
    }
.cly .dashcard-cover {
      height: 112px;
      position: relative;
      display: flex;
      align-items: center;
      justify-content: center;
      overflow: hidden;
    }
.cly .dashcard-cover svg {
      position: absolute;
      inset: 0;
      width: 100%;
      height: 100%;
      object-fit: cover;
    }
.cly .dashcard-cover-num {
      position: relative;
      z-index: 2;
      font-size: 2.85rem;
      font-weight: 800;
      color: #ffffff;
      text-shadow: 0 4px 18px rgba(0, 0, 0, 0.55);
      line-height: 1;
    }
.cly .dashcard-body {
      padding: 10px 12px;
      display: flex;
      align-items: center;
      justify-content: space-between;
    }
.cly .dashcard-name {
      font-size: 0.85rem;
      font-weight: 700;
      color: #f8fafc;
    }
.cly .dashcard-live-dot {
      display: inline-flex;
      align-items: center;
      gap: 5px;
      font-size: 0.68rem;
      color: #5eead4;
      font-weight: 600;
    }
.cly .dashcard-live-dot::before {
      content: '';
      width: 6px;
      height: 6px;
      border-radius: 50%;
      background: #2dd4bf;
      box-shadow: 0 0 8px #2dd4bf;
    }
.cly .metrics-section {
      padding: 36px 0;
      border-top: 1px solid rgba(45, 212, 191, 0.1);
      border-bottom: 1px solid rgba(45, 212, 191, 0.1);
      background: rgba(6, 13, 13, 0.65);
    }
.cly .metrics-grid {
      display: grid;
      grid-template-columns: repeat(3, 1fr);
      gap: 24px;
    }
.cly .metric-item {
      padding: 12px 24px;
      position: relative;
    }
.cly .metric-item:not(:last-child)::after {
      content: '';
      position: absolute;
      right: 0;
      top: 14%;
      bottom: 14%;
      width: 1px;
      background: rgba(45, 212, 191, 0.16);
    }
.cly .metric-value {
      font-size: clamp(1.75rem, 3vw, 2.35rem);
      font-weight: 800;
      letter-spacing: -0.03em;
      color: var(--text-white);
      display: flex;
      align-items: baseline;
      gap: 10px;
      flex-wrap: wrap;
    }
.cly .metric-value span {
      font-size: 1rem;
      font-weight: 600;
      color: var(--accent-teal);
    }
.cly .metric-desc {
      font-size: 0.88rem;
      color: var(--text-muted);
      margin-top: 4px;
    }
.cly .playground-grid {
      display: grid;
      grid-template-columns: 1.05fr 0.95fr;
      gap: 28px;
      margin-top: 40px;
      align-items: start;
    }
.cly .playground-panel {
      padding: 28px;
    }
.cly .form-group {
      margin-bottom: 18px;
    }
.cly .form-label {
      display: block;
      font-size: 0.8rem;
      font-weight: 600;
      text-transform: uppercase;
      letter-spacing: 0.08em;
      color: var(--text-muted);
      margin-bottom: 8px;
    }
.cly .form-input,
.cly .form-select {
      width: 100%;
      background: rgba(4, 10, 10, 0.9);
      border: 1px solid rgba(45, 212, 191, 0.2);
      border-radius: 10px;
      padding: 11px 14px;
      font-size: 0.92rem;
      color: var(--text-white);
      outline: none;
      transition: border-color var(--transition), box-shadow var(--transition);
    }
.cly .form-input:focus,
.cly .form-select:focus {
      border-color: var(--accent-teal);
      box-shadow: 0 0 0 3px rgba(45, 212, 191, 0.14);
    }
.cly .filters-2col {
      display: grid;
      grid-template-columns: 1fr 1fr;
      gap: 14px;
    }
.cly .bg-picker-tabs {
      display: flex;
      gap: 8px;
      margin-bottom: 12px;
    }
.cly .picker-tab {
      font-size: 0.78rem;
      font-weight: 600;
      padding: 6px 12px;
      border-radius: 8px;
      background: rgba(255, 255, 255, 0.04);
      border: 1px solid rgba(255, 255, 255, 0.08);
      color: var(--text-muted);
      cursor: pointer;
      transition: all var(--transition);
    }
.cly .picker-tab.active {
      background: rgba(45, 212, 191, 0.14);
      border-color: var(--accent-teal);
      color: var(--accent-teal);
    }
.cly .swatch-grid {
      display: grid;
      grid-template-columns: repeat(5, 1fr);
      gap: 10px;
    }
.cly .swatch-btn {
      height: 46px;
      border-radius: 10px;
      border: 2px solid transparent;
      cursor: pointer;
      position: relative;
      overflow: hidden;
      transition: transform var(--transition), border-color var(--transition);
      display: flex;
      align-items: flex-end;
      justify-content: center;
      padding-bottom: 4px;
    }
.cly .swatch-btn:hover {
      transform: translateY(-2px);
    }
.cly .swatch-btn.active {
      border-color: var(--accent-teal);
      box-shadow: 0 0 14px rgba(45, 212, 191, 0.45);
    }
.cly .swatch-label {
      position: relative;
      z-index: 2;
      font-size: 0.65rem;
      font-weight: 700;
      color: #ffffff;
      text-shadow: 0 1px 4px rgba(0, 0, 0, 0.85);
    }
.cly .preview-card-wrap {
      border-radius: 16px;
      overflow: hidden;
      border: 1px solid rgba(45, 212, 191, 0.3);
      background: #10161b;
      box-shadow: 0 20px 50px -15px rgba(0, 0, 0, 0.75);
      margin-bottom: 20px;
    }
.cly .preview-cover {
      height: 156px;
      position: relative;
      display: flex;
      flex-direction: column;
      align-items: center;
      justify-content: center;
      overflow: hidden;
      transition: background 0.3s ease;
    }
.cly .preview-cover-bg {
      position: absolute;
      inset: 0;
      width: 100%;
      height: 100%;
    }
.cly .preview-count {
      position: relative;
      z-index: 2;
      font-size: 4rem;
      font-weight: 800;
      color: #ffffff;
      line-height: 1;
      text-shadow: 0 6px 24px rgba(0, 0, 0, 0.55);
      transition: transform 0.2s cubic-bezier(0.34, 1.56, 0.64, 1);
    }
.cly .preview-count.bump {
      transform: scale(1.25);
    }
.cly .preview-meta {
      padding: 16px 18px;
      display: flex;
      align-items: center;
      justify-content: space-between;
      gap: 12px;
      flex-wrap: wrap;
    }
.cly .preview-title {
      font-size: 1.05rem;
      font-weight: 700;
      color: #ffffff;
    }
.cly .filter-summary-pill {
      font-size: 0.75rem;
      font-weight: 600;
      padding: 4px 10px;
      border-radius: var(--radius-pill);
      background: rgba(45, 212, 191, 0.12);
      border: 1px solid rgba(45, 212, 191, 0.28);
      color: #5eead4;
    }
.cly .matched-header {
      display: flex;
      align-items: center;
      justify-content: space-between;
      margin-bottom: 10px;
      gap: 10px;
      flex-wrap: wrap;
    }
.cly .matched-header h4 {
      font-size: 0.85rem;
      font-weight: 700;
      color: var(--text-muted);
      text-transform: uppercase;
      letter-spacing: 0.08em;
    }
.cly .matched-list {
      display: flex;
      flex-direction: column;
      gap: 8px;
      max-height: 220px;
      overflow-y: auto;
      padding-right: 4px;
      margin-bottom: 18px;
    }
.cly .matched-item {
      display: flex;
      align-items: center;
      justify-content: space-between;
      gap: 10px;
      padding: 10px 12px;
      border-radius: 10px;
      background: rgba(255, 255, 255, 0.03);
      border: 1px solid rgba(255, 255, 255, 0.06);
      font-size: 0.84rem;
    }
.cly .matched-item-left {
      display: flex;
      flex-direction: column;
      gap: 4px;
    }
.cly .matched-item-title {
      font-weight: 600;
      color: #f1f5f9;
    }
.cly .matched-tags {
      display: flex;
      align-items: center;
      gap: 6px;
      flex-wrap: wrap;
      font-size: 0.72rem;
      color: var(--text-muted);
    }
.cly .tag-chip {
      padding: 2px 7px;
      border-radius: 5px;
      font-weight: 600;
      font-size: 0.68rem;
    }
.cly .tag-Urgent { background: rgba(248, 113, 113, 0.18); color: #fca5a5; }
.cly .tag-Design { background: rgba(167, 139, 250, 0.18); color: #ddd6fe; }
.cly .tag-Engineering { background: rgba(45, 212, 191, 0.16); color: #5eead4; }
.cly .tag-QA { background: rgba(251, 191, 36, 0.18); color: #fde68a; }
.cly .playground-footer-cta {
      display: flex;
      align-items: center;
      justify-content: space-between;
      gap: 12px;
      padding-top: 16px;
      border-top: 1px solid var(--border-subtle);
      flex-wrap: wrap;
    }
.cly .bento-grid {
      display: grid;
      grid-template-columns: repeat(12, 1fr);
      gap: 20px;
      margin-top: 40px;
    }
.cly .bento-card {
      padding: 28px;
      display: flex;
      flex-direction: column;
      justify-content: space-between;
      gap: 16px;
    }
.cly .bento-span-7 { grid-column: span 7; }
.cly .bento-span-5 { grid-column: span 5; }
.cly .bento-span-6 { grid-column: span 6; }
.cly .bento-span-12 {
      grid-column: span 12;
      flex-direction: row;
      align-items: center;
      justify-content: space-between;
      flex-wrap: wrap;
    }
.cly .feature-icon {
      width: 46px;
      height: 46px;
      border-radius: 12px;
      background: rgba(45, 212, 191, 0.1);
      border: 1px solid rgba(45, 212, 191, 0.25);
      display: inline-flex;
      align-items: center;
      justify-content: center;
      color: var(--accent-teal);
      margin-bottom: 8px;
    }
.cly .bento-card h3 {
      font-size: 1.25rem;
      font-weight: 700;
      margin-bottom: 8px;
      color: var(--text-white);
    }
.cly .bento-card p {
      font-size: 0.94rem;
      color: var(--text-muted);
      line-height: 1.6;
    }
.cly .steps-grid {
      display: grid;
      grid-template-columns: repeat(3, 1fr);
      gap: 22px;
      margin-top: 40px;
    }
.cly .step-card {
      padding: 28px;
    }
.cly .step-num {
      font-size: 2.3rem;
      font-weight: 800;
      color: rgba(45, 212, 191, 0.28);
      line-height: 1;
      margin-bottom: 16px;
    }
.cly .step-card h3 {
      font-size: 1.15rem;
      font-weight: 700;
      margin-bottom: 10px;
    }
.cly .step-card p {
      font-size: 0.92rem;
      color: var(--text-muted);
    }
.cly .inline-link {
      color: var(--accent-teal);
      text-decoration: underline;
      text-underline-offset: 3px;
    }
.cly .tabs-bar {
      display: inline-flex;
      flex-wrap: wrap;
      gap: 8px;
      padding: 6px;
      border-radius: var(--radius-pill);
      background: rgba(9, 19, 18, 0.9);
      border: 1px solid var(--border-subtle);
      margin: 32px 0 28px;
    }
.cly .usecase-tab {
      padding: 10px 20px;
      border-radius: var(--radius-pill);
      border: none;
      background: transparent;
      color: var(--text-muted);
      font-size: 0.9rem;
      font-weight: 600;
      cursor: pointer;
      transition: all var(--transition);
    }
.cly .usecase-tab.active {
      background: linear-gradient(135deg, #2dd4bf, #14b8a6);
      color: #031312;
      box-shadow: 0 0 20px rgba(45, 212, 191, 0.35);
    }
.cly .usecase-grid {
      display: grid;
      grid-template-columns: repeat(3, 1fr);
      gap: 20px;
    }
.cly .usecase-card {
      overflow: hidden;
    }
.cly .usecase-cover {
      height: 118px;
      position: relative;
      display: flex;
      align-items: center;
      justify-content: center;
    }
.cly .usecase-num {
      position: relative;
      z-index: 2;
      font-size: 2.8rem;
      font-weight: 800;
      color: #ffffff;
      text-shadow: 0 4px 16px rgba(0, 0, 0, 0.55);
    }
.cly .usecase-body {
      padding: 18px 20px 22px;
    }
.cly .usecase-body h4 {
      font-size: 1.05rem;
      font-weight: 700;
      margin-bottom: 6px;
    }
.cly .usecase-body p {
      font-size: 0.86rem;
      color: var(--text-muted);
      margin-bottom: 12px;
    }
.cly .faq-list {
      max-width: 820px;
      margin: 36px auto 0;
      display: flex;
      flex-direction: column;
      gap: 12px;
    }
.cly .faq-item {
      border-radius: var(--radius-md);
      background: var(--bg-card);
      border: 1px solid var(--border-subtle);
      overflow: hidden;
      transition: border-color var(--transition);
    }
.cly .faq-item.open {
      border-color: var(--border-strong);
    }
.cly .faq-question {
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
.cly .faq-icon {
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
.cly .faq-item.open .faq-icon {
      transform: rotate(45deg);
    }
.cly .faq-answer {
      max-height: 0;
      overflow: hidden;
      transition: max-height 0.28s ease;
    }
.cly .faq-answer-inner {
      padding: 0 22px 20px;
      font-size: 0.93rem;
      color: var(--text-muted);
      line-height: 1.65;
    }
.cly .cta-banner {
      padding: 58px 32px;
      text-align: center;
      border-radius: 26px;
      background:
        radial-gradient(ellipse 70% 80% at 50% 0%, rgba(45, 212, 191, 0.18), transparent 70%),
        linear-gradient(180deg, rgba(11, 24, 23, 0.95) 0%, rgba(6, 13, 13, 0.98) 100%);
      border: 1px solid rgba(45, 212, 191, 0.3);
      box-shadow: 0 24px 70px -20px rgba(0, 0, 0, 0.8), 0 0 50px -15px rgba(45, 212, 191, 0.18);
    }
.cly .cta-banner h2 {
      font-size: clamp(1.9rem, 4vw, 2.9rem);
      font-weight: 800;
      letter-spacing: -0.03em;
      margin-bottom: 14px;
    }
.cly .cta-banner p {
      color: var(--text-muted);
      max-width: 580px;
      margin: 0 auto 28px;
      font-size: 1.02rem;
    }
.cly .modal-backdrop {
      position: fixed;
      inset: 0;
      z-index: 200;
      background: rgba(2, 6, 6, 0.78);
      backdrop-filter: blur(8px);
      display: none;
      align-items: center;
      justify-content: center;
      padding: 20px;
    }
.cly .modal-backdrop.open {
      display: flex;
    }
.cly .modal-box {
      width: 100%;
      max-width: 460px;
      padding: 28px;
      position: relative;
      box-shadow: 0 30px 80px rgba(0, 0, 0, 0.85), 0 0 40px rgba(45, 212, 191, 0.15);
    }
.cly .modal-close {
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
.cly .modal-close:hover {
      color: var(--text-white);
      border-color: var(--accent-teal);
    }
.cly .modal-steps {
      list-style: none;
      display: flex;
      flex-direction: column;
      gap: 14px;
      margin: 22px 0 24px;
    }
.cly .modal-steps li {
      display: flex;
      align-items: flex-start;
      gap: 12px;
      font-size: 0.92rem;
      color: #cbd5e1;
    }
.cly .modal-step-badge {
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
.cly .modal-actions {
      display: flex;
      flex-direction: column;
      gap: 10px;
    }
.cly .toast {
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
      box-shadow: 0 12px 32px rgba(0, 0, 0, 0.6);
      opacity: 0;
      transform: translateY(12px);
      pointer-events: none;
      transition: opacity 0.22s ease, transform 0.22s ease;
    }
.cly .toast.show {
      opacity: 1;
      transform: translateY(0);
    }
@media (max-width: 960px) {
.cly .hamburger {
        display: inline-flex;
      }
.cly .trello-board-grid,
.cly .playground-grid,
.cly .steps-grid,
.cly .usecase-grid {
        grid-template-columns: 1fr;
      }
.cly .bento-span-7,
.cly .bento-span-5,
.cly .bento-span-6,
.cly .bento-span-12 {
        grid-column: span 12;
      }
.cly .metrics-grid {
        grid-template-columns: 1fr;
      }
.cly .metric-item:not(:last-child)::after {
        display: none;
      }
.cly .metric-item {
        padding: 10px 0;
        border-bottom: 1px solid rgba(45, 212, 191, 0.1);
      }
.cly .metric-item:last-child {
        border-bottom: none;
      }
}
@media (max-width: 560px) {
.cly section {
        padding: 64px 0;
      }
.cly .filters-2col {
        grid-template-columns: 1fr;
      }
.cly .swatch-grid {
        grid-template-columns: repeat(5, 1fr);
        gap: 6px;
      }
.cly .hero-ctas .btn {
        width: 100%;
      }
}
.cly .bg-grid-layer, .cly .bg-glow-top { display:none }
html:has(.cly) { scroll-behavior:smooth }
.cly { overflow-x:clip }
.cly .page-stage { position:relative; isolation:isolate; clip-path:inset(0); background:var(--bg-obsidian) }
.cly .hero { padding-top:144px }
.cly section[id] { scroll-margin-top:96px }
.cly .modal-backdrop, .cly .toast { z-index:10000 }
`;
