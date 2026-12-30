import React, { useEffect, useRef } from "react";

/* Ported from smart_attachments_by_explified_trello_power_up_landing_page.html. The markup and script are the original ones;
   all CSS is scoped under .sat. Navbar and Footer come from LandingLayout. */
export default function SmartAttachmentsLanding() {
  const host = useRef(null);

  useEffect(() => {
    document.title = 'Smart Attachments by Explified — Make Trello Attachments Impossible to Miss';
    let meta = document.querySelector('meta[name="description"]');
    if (!meta) {
      meta = document.createElement("meta");
      meta.name = "description";
      document.head.appendChild(meta);
    }
    meta.content = 'Smart Attachments by Explified — Make Trello Attachments Impossible to Miss';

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
    <div className="sat">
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
         2. HERO SECTION & BEFORE / AFTER COMPARISON
         ====================================================================== -->
    <section class="hero">
      <div class="container">
        <div class="hero-badge">
          <svg width="19" height="19" viewBox="0 0 64 64" fill="none" aria-hidden="true">
            <defs>
              <linearGradient id="saHeroGrad" x1="0" y1="0" x2="1" y2="1">
                <stop offset="0%" stop-color="#ff6b53" />
                <stop offset="100%" stop-color="#dc1f1f" />
              </linearGradient>
            </defs>
            <circle cx="32" cy="32" r="30" fill="url(#saHeroGrad)" />
            <path d="M41.5 22.5L25.5 38.5C23.5 40.5 23.5 43.8 25.5 45.8C27.5 47.8 30.8 47.8 32.8 45.8L48.5 30.1C52.1 26.5 52.1 20.6 48.5 17C44.9 13.4 39 13.4 35.4 17L19.1 33.3C14 38.4 14 46.7 19.1 51.8" stroke="#ffffff" stroke-width="5.2" stroke-linecap="round" stroke-linejoin="round" transform="translate(-1,-2) scale(0.92)" />
          </svg>
          <span>Trello Power-Up • Made by Explified • 100+ Boards</span>
        </div>

        <div class="hero-cats">
          <span class="cat-tag">File management</span>
          <span class="cat-tag">Board utilities</span>
        </div>

        <h1 class="hero-title">
          <span class="slate">Make Trello attachments</span>
          <span class="highlight">impossible to miss.</span>
        </h1>

        <p class="hero-subtitle">
          Smart Attachments brings attachment visibility directly to the front of your cards by displaying attachment names as colored badges — so teams spot important files without opening every card.
        </p>

        <div class="hero-ctas">
          <a
            href="https://trello.com/power-ups/6a296bba91260f7910d46197"
            target="_blank"
            rel="noopener noreferrer"
            class="btn btn-primary"
          >
            Add Power-Up to Trello <span aria-hidden="true">→</span>
          </a>
          <a href="#playground" class="btn btn-secondary">
            Try Live Board Demo
          </a>
          <button type="button" class="btn btn-ghost open-install-modal">
            Quick Install Guide
          </button>
        </div>

        <!-- Side-by-Side Before / After Dark-Mode Trello Card Comparison -->
        <div class="compare-grid" aria-label="Before and After Smart Attachments Comparison">
          <!-- Without Smart Attachments -->
          <div class="compare-box">
            <span class="compare-label">✕ Without Smart Attachments</span>
            <div class="mock-trello-card">
              <div class="mock-card-title">Q4 Product Launch Assets</div>
              <div class="mock-card-meta">
                <span>📎 3 &nbsp;&nbsp; 💬 4</span>
                <span class="avatar-pill">NM</span>
              </div>
            </div>
            <p style="font-size:0.82rem;color:var(--text-slate);">
              Files stay hidden behind a cryptic paperclip count until you click into every single card.
            </p>
          </div>

          <!-- With Smart Attachments -->
          <div class="compare-box after">
            <span class="compare-label">✓ With Smart Attachments</span>
            <div class="mock-trello-card">
              <div class="mock-card-title">Q4 Product Launch Assets</div>
              <div class="attach-badges-wrap">
                <span class="att-badge" style="background:#2dd4bf;">Q4_Roadmap.pdf</span>
                <span class="att-badge" style="background:#2dd4bf;">Hero_Mockup_v3.png</span>
                <span class="att-badge" style="background:#2dd4bf;">Launch_Teaser.mp4</span>
              </div>
              <div class="mock-card-meta">
                <span>📎 3 &nbsp;&nbsp; 💬 4</span>
                <span class="avatar-pill me">NM</span>
              </div>
            </div>
            <p style="font-size:0.82rem;color:#cbd5e1;">
              Every filename surfaces right on the card front in your chosen badge color—scan the entire board in seconds.
            </p>
          </div>
        </div>
      </div>
    </section>

    <!-- ======================================================================
         3. INTERACTIVE SMART ATTACHMENTS BOARD PLAYGROUND (#playground)
         ====================================================================== -->
    <section id="playground">
      <div class="container">
        <div class="eyebrow">Interactive Board Playground</div>
        <h2 class="section-title">
          Test Board-Wide Settings <span class="muted">live on a Trello board.</span>
        </h2>
        <p class="section-subtitle">
          Toggle Smart Attachments ON/OFF, pick a badge color, filter by card assignment, or hide noisy file types to see how clean your Trello board becomes.
        </p>

        <div class="playground-shell">
          <!-- Board-Wide Settings Control Panel -->
          <div class="pg-settings-bar">
            <div class="pg-top-controls">
              <!-- a) Master Toggle -->
              <div class="pg-control-group">
                <span class="pg-label">Power-Up Status</span>
                <button type="button" id="masterToggleBtn" class="master-toggle-btn">
                  <span class="master-dot"></span>
                  <span id="masterToggleLabel">Smart Attachments: ON</span>
                </button>
              </div>

              <!-- b) Badge Color Picker -->
              <div class="pg-control-group">
                <span class="pg-label">Badge Color</span>
                <div id="colorSwatches" class="swatch-row"></div>
              </div>

              <!-- c) User-Based Visibility Filter -->
              <div class="pg-control-group">
                <span class="pg-label">User-Based Visibility</span>
                <div class="seg-pills" id="userFilterPills">
                  <button type="button" class="seg-pill active" data-user="all">All Cards</button>
                  <button type="button" class="seg-pill" data-user="me">Assigned to Me (NM)</button>
                  <button type="button" class="seg-pill" data-user="unassigned">Unassigned Cards Only</button>
                </div>
              </div>
            </div>

            <!-- d) File Type Filter Chips + Quick Presets -->
            <div class="filetype-bar">
              <div class="pg-control-group" style="flex:1;">
                <span class="pg-label">Visible File Types (Click to Show / Hide)</span>
                <div id="fileTypeChips" class="filetype-chips"></div>
              </div>
              <div class="preset-btns">
                <button type="button" id="presetAllBtn" class="preset-btn">Show All</button>
                <button type="button" id="presetDocsBtn" class="preset-btn">Docs Only</button>
              </div>
            </div>
          </div>

          <!-- 3-List Trello Board -->
          <div id="pgBoard" class="pg-board"></div>

          <!-- Live Status Bar + Contextual CTA -->
          <div class="pg-status-bar">
            <div id="pgStatusText" class="pg-status-text"></div>
            <a
              href="https://trello.com/power-ups/6a296bba91260f7910d46197"
              target="_blank"
              rel="noopener noreferrer"
              class="btn btn-primary btn-sm"
            >
              Add Smart Attachments to Your Board →
            </a>
          </div>
        </div>
      </div>
    </section>

    <!-- ======================================================================
         4. BENTO FEATURES GRID (#features & #file-types)
         ====================================================================== -->
    <section id="features">
      <div class="container">
        <div class="eyebrow">Key Features</div>
        <h2 class="section-title">
          Built for attachment-heavy <span class="muted">Trello boards.</span>
        </h2>

        <div class="bento-grid">
          <!-- Card 1 (Wide): Display Attachment Names on Card Fronts -->
          <div class="card bento-card span-7">
            <div>
              <div class="feature-icon coral" aria-hidden="true">
                <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                  <path d="M21.44 11.05l-9.19 9.19a6 6 0 0 1-8.49-8.49l9.19-9.19a4 4 0 0 1 5.66 5.66l-9.2 9.19a2 2 0 0 1-2.83-2.83l8.49-8.48" />
                </svg>
              </div>
              <h3>Display Attachment Names on Card Fronts</h3>
              <p>
                Identify deliverables, briefs, and creative assets instantly from the board view without clicking into card after card.
              </p>
            </div>
            <div class="attach-badges-wrap">
              <span class="att-badge" style="background:#22c55e;">Spec_v2.pdf</span>
              <span class="att-badge" style="background:#2dd4bf;">Homepage_Hero.webp</span>
              <span class="att-badge" style="background:#f59e0b;">Q4_Deck.pptx</span>
            </div>
          </div>

          <!-- Card 2: Customizable Badge Colors -->
          <div class="card bento-card span-5">
            <div>
              <div class="feature-icon" aria-hidden="true">
                <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                  <circle cx="12" cy="12" r="9" />
                  <path d="M12 3a9 9 0 0 0 0 18 2.5 2.5 0 0 0 0-5 2.5 2.5 0 0 1 0-5" />
                </svg>
              </div>
              <h3>Customizable Badge Colors</h3>
              <p>
                Choose from multiple crisp badge colors to match your board theme, highlight deliverables, and improve visual organization.
              </p>
            </div>
          </div>

          <!-- Card 3: Filter by File Type (#file-types) -->
          <div id="file-types" class="card bento-card span-12">
            <div>
              <div class="feature-icon" aria-hidden="true">
                <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                  <polygon points="22 3 2 3 10 12.46 10 19 14 21 14 12.46 22 3" />
                </svg>
              </div>
              <h3>Filter by File Type (9 Supported Format Groups)</h3>
              <p>
                Hide noisy screenshots or focus purely on PDFs, presentations, spreadsheets, and videos. Supported file types include:
              </p>
            </div>
            <div class="format-pills-grid">
              <span class="format-pill">JPG / JPEG</span>
              <span class="format-pill">PNG / GIF / WEBP</span>
              <span class="format-pill">PDF</span>
              <span class="format-pill">DOC / DOCX</span>
              <span class="format-pill">XLS / XLSX</span>
              <span class="format-pill">PPT / PPTX</span>
              <span class="format-pill">MP4 / MOV / AVI / WEBM</span>
              <span class="format-pill">ZIP</span>
              <span class="format-pill">TXT</span>
            </div>
          </div>

          <!-- Card 4: User-Based Visibility Filters -->
          <div class="card bento-card span-6">
            <div>
              <div class="feature-icon coral" aria-hidden="true">
                <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                  <path d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2" />
                  <circle cx="9" cy="7" r="4" />
                  <path d="M23 21v-2a4 4 0 0 0-3-3.87" />
                  <path d="M16 3.13a4 4 0 0 1 0 7.75" />
                </svg>
              </div>
              <h3>User-Based Visibility Filters</h3>
              <p>
                Control exactly where attachment badges appear: show badges across all cards, only on unassigned cards, or only on cards assigned to the current user.
              </p>
            </div>
          </div>

          <!-- Card 5: Board-Wide Settings -->
          <div class="card bento-card span-6">
            <div style="display:flex;flex-direction:column;justify-content:space-between;height:100%;gap:16px;">
              <div>
                <div class="feature-icon" aria-hidden="true">
                  <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                    <circle cx="12" cy="12" r="3" />
                    <path d="M19.4 15a1.65 1.65 0 0 0 .33 1.82l.06.06a2 2 0 0 1-2.83 2.83l-.06-.06a1.65 1.65 0 0 0-1.82-.33 1.65 1.65 0 0 0-1 1.51V21a2 2 0 0 1-4 0v-.09A1.65 1.65 0 0 0 9 19.4a1.65 1.65 0 0 0-1.82.33l-.06.06a2 2 0 0 1-2.83-2.83l.06-.06a1.65 1.65 0 0 0 .33-1.82 1.65 1.65 0 0 0-1.51-1H3a2 2 0 0 1 0-4h.09A1.65 1.65 0 0 0 4.6 9a1.65 1.65 0 0 0-.33-1.82l-.06-.06a2 2 0 0 1 2.83-2.83l.06.06a1.65 1.65 0 0 0 1.82.33H9a1.65 1.65 0 0 0 1-1.51V3a2 2 0 0 1 4 0v.09a1.65 1.65 0 0 0 1 1.51 1.65 1.65 0 0 0 1.82-.33l.06-.06a2 2 0 0 1 2.83 2.83l-.06.06a1.65 1.65 0 0 0-.33 1.82V9a1.65 1.65 0 0 0 1.51 1H21a2 2 0 0 1 0 4h-.09a1.65 1.65 0 0 0-1.51 1z" />
                  </svg>
                </div>
                <h3>Board-Wide Settings</h3>
                <p>
                  Configure your attachment display preferences once and apply them consistently across the entire Trello board.
                </p>
              </div>
              <div>
                <a
                  href="https://trello.com/power-ups/6a296bba91260f7910d46197"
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
      </div>
    </section>

    <!-- ======================================================================
         5. HOW IT WORKS (4-STEP FLOW)
         ====================================================================== -->
    <section id="how-it-works">
      <div class="container">
        <div class="eyebrow">How It Works</div>
        <h2 class="section-title">
          Zero extra clicks <span class="muted">in 4 simple steps.</span>
        </h2>

        <div class="steps-grid">
          <div class="card step-card">
            <div class="step-num">01</div>
            <h3>Add Smart Attachments</h3>
            <p>
              Install directly from the
              <a
                href="https://trello.com/power-ups/6a296bba91260f7910d46197"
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
            <h3>Pick Your Badge Color</h3>
            <p>Open Board-Wide Settings and choose the badge color that fits your board.</p>
          </div>
          <div class="card step-card">
            <div class="step-num">03</div>
            <h3>Set Visibility Filters</h3>
            <p>Toggle file types and user-based visibility rules (Me, Unassigned, or All).</p>
          </div>
          <div class="card step-card">
            <div class="step-num">04</div>
            <h3>Scan Every File Instantly</h3>
            <p>Spot PDFs, designs, videos, and decks directly on card fronts—zero extra clicks.</p>
          </div>
        </div>
      </div>
    </section>

    <!-- ======================================================================
         6. "PERFECT FOR" INTERACTIVE ROLE SWITCHER (6 TABS)
         ====================================================================== -->
    <section id="use-cases">
      <div class="container">
        <div class="eyebrow">Perfect For</div>
        <h2 class="section-title">
          Tailored for every team <span class="muted">managing files in Trello.</span>
        </h2>

        <div id="ucTabs" class="uc-tabs-row" role="tablist" aria-label="Team Roles"></div>
        <div id="ucPanel" class="card uc-panel"></div>
      </div>
    </section>

    <!-- ======================================================================
         7. WHY SMART ATTACHMENTS? & FAQ ACCORDION (#faq)
         ====================================================================== -->
    <section id="faq">
      <div class="container">
        <div class="philosophy-strip">
          <div class="eyebrow" style="justify-content:center;">Why Smart Attachments?</div>
          <h3>Spend less time opening cards and more time getting work done.</h3>
          <p>
            Trello attachments are powerful, but they often remain hidden until a card is opened. Smart Attachments surfaces those files directly on the board, making it easier to locate assets, review deliverables, and keep work organized.
          </p>
        </div>

        <div style="text-align: center;">
          <div class="eyebrow">FAQ</div>
          <h2 class="section-title">
            Frequently asked <span class="muted">questions.</span>
          </h2>
        </div>

        <div class="faq-list">
          <div class="faq-item">
            <button type="button" class="faq-question" aria-expanded="false">
              <span>How long does it take to set up Smart Attachments?</span>
              <span class="faq-icon" aria-hidden="true">+</span>
            </button>
            <div class="faq-answer">
              <div class="faq-answer-inner">
                Under 30 seconds. Add Smart Attachments from the Trello Power-Up Directory, open Board-Wide Settings to pick your badge color, and attachment names appear on your card fronts immediately.
              </div>
            </div>
          </div>

          <div class="faq-item">
            <button type="button" class="faq-question" aria-expanded="false">
              <span>Which file types are supported for filtering?</span>
              <span class="faq-icon" aria-hidden="true">+</span>
            </button>
            <div class="faq-answer">
              <div class="faq-answer-inner">
                Smart Attachments supports filtering across 9 major format groups: JPG/JPEG, PNG/GIF/WEBP, PDF, DOC/DOCX, XLS/XLSX, PPT/PPTX, MP4/MOV/AVI/WEBM, ZIP, and TXT.
              </div>
            </div>
          </div>

          <div class="faq-item">
            <button type="button" class="faq-question" aria-expanded="false">
              <span>How do user-based visibility filters work?</span>
              <span class="faq-icon" aria-hidden="true">+</span>
            </button>
            <div class="faq-answer">
              <div class="faq-answer-inner">
                You can choose to display attachment badges on all cards, only on unassigned cards (great for triage), or only on cards assigned to you so you stay focused on your own deliverables.
              </div>
            </div>
          </div>

          <div class="faq-item">
            <button type="button" class="faq-question" aria-expanded="false">
              <span>Do I have to configure settings on every card?</span>
              <span class="faq-icon" aria-hidden="true">+</span>
            </button>
            <div class="faq-answer">
              <div class="faq-answer-inner">
                No. Smart Attachments uses Board-Wide Settings—configure your badge color, file type filters, and visibility preferences once, and they apply consistently across every card on the board.
              </div>
            </div>
          </div>

          <div class="faq-item">
            <button type="button" class="faq-question" aria-expanded="false">
              <span>Does Smart Attachments modify or store my files?</span>
              <span class="faq-icon" aria-hidden="true">+</span>
            </button>
            <div class="faq-answer">
              <div class="faq-answer-inner">
                No. Smart Attachments simply reads attachment metadata from your Trello cards to render clean front-of-card badges. Your files remain safely stored inside Trello.
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>

    <!-- ======================================================================
         8. FINAL CTA BANNER
         ====================================================================== -->
    <section style="padding-top: 20px;">
      <div class="container">
        <div class="cta-banner">
          <h2>Surface every file on your Trello board today.</h2>
          <p>
            Stop hunting through cards for PDFs, designs, and decks. Make every attachment impossible to miss with Smart Attachments by Explified.
          </p>
          <div style="display:flex;flex-wrap:wrap;justify-content:center;gap:14px;">
            <a
              href="https://trello.com/power-ups/6a296bba91260f7910d46197"
              target="_blank"
              rel="noopener noreferrer"
              class="btn btn-primary"
            >
              Add Smart Attachments to Trello <span aria-hidden="true">→</span>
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
       FOOTER (ALL 6 EXPLIFIED TRELLO POWER-UPS WIRED)
       ======================================================================== -->
  

  <!-- ========================================================================
       9. QUICK INSTALL GUIDE MODAL
       ======================================================================== -->
  <div id="installModal" class="modal-backdrop" role="dialog" aria-modal="true" aria-labelledby="installTitle">
    <div class="card modal-box">
      <button type="button" id="closeInstallBtn" class="modal-close" aria-label="Close Modal">✕</button>
      <div style="display:flex;align-items:center;gap:12px;">
        <svg width="40" height="40" viewBox="0 0 64 64" fill="none" aria-hidden="true">
          <defs>
            <linearGradient id="saModalGrad" x1="0" y1="0" x2="1" y2="1">
              <stop offset="0%" stop-color="#ff6b53" />
              <stop offset="100%" stop-color="#dc1f1f" />
            </linearGradient>
          </defs>
          <circle cx="32" cy="32" r="30" fill="url(#saModalGrad)" />
          <path d="M41.5 22.5L25.5 38.5C23.5 40.5 23.5 43.8 25.5 45.8C27.5 47.8 30.8 47.8 32.8 45.8L48.5 30.1C52.1 26.5 52.1 20.6 48.5 17C44.9 13.4 39 13.4 35.4 17L19.1 33.3C14 38.4 14 46.7 19.1 51.8" stroke="#ffffff" stroke-width="5.2" stroke-linecap="round" stroke-linejoin="round" transform="translate(-1,-2) scale(0.92)" />
        </svg>
        <div>
          <h3 id="installTitle" style="font-size:1.15rem;font-weight:700;">Quick Install Guide</h3>
          <p style="font-size:0.82rem;color:var(--text-muted);">Smart Attachments by Explified • Trello Power-Up</p>
        </div>
      </div>

      <ol class="modal-steps">
        <li>
          <span class="modal-step-badge">1</span>
          <span>Open the official Smart Attachments listing in the Trello Power-Up Directory.</span>
        </li>
        <li>
          <span class="modal-step-badge">2</span>
          <span>Click <strong style="color:#fff;">Add Power-Up</strong> and select any Trello board with attachments.</span>
        </li>
        <li>
          <span class="modal-step-badge">3</span>
          <span>Pick your badge color and file-type filters once—every card updates automatically.</span>
        </li>
      </ol>

      <div class="modal-actions">
        <a
          href="https://trello.com/power-ups/6a296bba91260f7910d46197"
          target="_blank"
          rel="noopener noreferrer"
          class="btn btn-primary"
        >
          Open Smart Attachments in Trello →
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
       JAVASCRIPT: INTERACTIVE BOARD PLAYGROUND, ROLE SWITCHER, FAQ & MODAL
       ======================================================================== -->`;

function runPage(root) {
  let onKey;
  // Track timers so none keep running after leaving the page
  const timers = [];
  const setTimeout = (fn, ms) => { const id = window.setTimeout(fn, ms); timers.push(id); return id; };
  const setInterval = (fn, ms) => { const id = window.setInterval(fn, ms); timers.push(id); return id; };

      const POWER_UP_URL = 'https://trello.com/power-ups/6a296bba91260f7910d46197';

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
          showToast('Smart Attachments Power-Up link copied!');
          setTimeout(() => { copyPowerUpBtn.textContent = 'Copy Power-Up Link'; }, 2000);
        } catch (err) {
          showToast('Link: ' + POWER_UP_URL);
        }
        document.body.removeChild(temp);
      });

      /* ----------------------------------------------------------------------
         3. INTERACTIVE SMART ATTACHMENTS BOARD PLAYGROUND
         ---------------------------------------------------------------------- */
      const badgeSwatches = [
        { name: 'Emerald Green', bg: '#22c55e', fg: '#04120a' },
        { name: 'Explified Teal', bg: '#2dd4bf', fg: '#041010' },
        { name: 'Coral Red', bg: '#ff5a45', fg: '#ffffff' },
        { name: 'Trello Blue', bg: '#3b82f6', fg: '#ffffff' },
        { name: 'Amber Gold', bg: '#f59e0b', fg: '#1c1202' },
        { name: 'Violet', bg: '#a855f7', fg: '#ffffff' }
      ];

      const allFileTypes = [
        'JPG/JPEG',
        'PNG/GIF/WEBP',
        'PDF',
        'DOC/DOCX',
        'XLS/XLSX',
        'PPT/PPTX',
        'MP4/MOV/AVI/WEBM',
        'ZIP',
        'TXT'
      ];

      const boardCards = [
        {
          list: 'To Do',
          title: 'Q4 Product Launch Brief',
          assignee: 'me',
          assigneeLabel: 'You (NM)',
          files: [
            { name: 'Q4_Roadmap.pdf', type: 'PDF' },
            { name: 'Launch_Notes.txt', type: 'TXT' }
          ]
        },
        {
          list: 'To Do',
          title: 'Budget & Vendor Estimates',
          assignee: 'unassigned',
          assigneeLabel: 'Unassigned',
          files: [
            { name: 'Q4_Budget.xlsx', type: 'XLS/XLSX' },
            { name: 'Vendor_Contract.docx', type: 'DOC/DOCX' }
          ]
        },
        {
          list: 'In Progress',
          title: 'Homepage Hero & Social Visuals',
          assignee: 'me',
          assigneeLabel: 'You (NM)',
          files: [
            { name: 'Hero_Mockup_v3.png', type: 'PNG/GIF/WEBP' },
            { name: 'Banner_Print.jpg', type: 'JPG/JPEG' }
          ]
        },
        {
          list: 'In Progress',
          title: 'Product Walkthrough Video',
          assignee: 'teammates',
          assigneeLabel: 'Teammates',
          files: [
            { name: 'Launch_Teaser.mp4', type: 'MP4/MOV/AVI/WEBM' },
            { name: 'Raw_Assets.zip', type: 'ZIP' }
          ]
        },
        {
          list: 'Ready for Review',
          title: 'Investor & Stakeholder Deck',
          assignee: 'me',
          assigneeLabel: 'You (NM)',
          files: [
            { name: 'Board_Deck_Final.pptx', type: 'PPT/PPTX' },
            { name: 'Executive_Summary.pdf', type: 'PDF' }
          ]
        },
        {
          list: 'Ready for Review',
          title: 'Unassigned Design Handoff',
          assignee: 'unassigned',
          assigneeLabel: 'Unassigned',
          files: [
            { name: 'Icons_Pack.zip', type: 'ZIP' },
            { name: 'Preview_Dark.webp', type: 'PNG/GIF/WEBP' }
          ]
        }
      ];

      let powerUpEnabled = true;
      let activeSwatch = badgeSwatches[0];
      let activeUserFilter = 'all';
      let activeTypes = new Set(allFileTypes);

      const masterToggleBtn = root.querySelector('#masterToggleBtn');
      const masterToggleLabel = root.querySelector('#masterToggleLabel');
      const colorSwatchesEl = root.querySelector('#colorSwatches');
      const fileTypeChipsEl = root.querySelector('#fileTypeChips');
      const pgBoardEl = root.querySelector('#pgBoard');
      const pgStatusText = root.querySelector('#pgStatusText');

      function renderSwatches() {
        colorSwatchesEl.innerHTML = '';
        badgeSwatches.forEach((sw) => {
          const btn = document.createElement('button');
          btn.type = 'button';
          btn.className = 'color-swatch' + (activeSwatch.bg === sw.bg ? ' active' : '');
          btn.style.background = sw.bg;
          btn.title = sw.name;
          btn.setAttribute('aria-label', sw.name);
          btn.addEventListener('click', () => {
            activeSwatch = sw;
            renderSwatches();
            renderBoard();
          });
          colorSwatchesEl.appendChild(btn);
        });
      }

      function renderFileTypeChips() {
        fileTypeChipsEl.innerHTML = '';
        allFileTypes.forEach((ft) => {
          const btn = document.createElement('button');
          btn.type = 'button';
          btn.className = 'ft-chip' + (activeTypes.has(ft) ? ' active' : '');
          btn.textContent = ft;
          btn.addEventListener('click', () => {
            if (activeTypes.has(ft)) {
              activeTypes.delete(ft);
            } else {
              activeTypes.add(ft);
            }
            renderFileTypeChips();
            renderBoard();
          });
          fileTypeChipsEl.appendChild(btn);
        });
      }

      function cardMatchesUserFilter(card) {
        if (activeUserFilter === 'all') return true;
        if (activeUserFilter === 'me') return card.assignee === 'me';
        if (activeUserFilter === 'unassigned') return card.assignee === 'unassigned';
        return true;
      }

      function renderBoard() {
        pgBoardEl.innerHTML = '';
        let surfacedCount = 0;
        let totalFiles = 0;

        ['To Do', 'In Progress', 'Ready for Review'].forEach((listName) => {
          const listEl = document.createElement('div');
          listEl.className = 'pg-list';
          const listCards = boardCards.filter((c) => c.list === listName);
          listEl.innerHTML = `
            <div class="pg-list-head">
              <span>${listName}</span>
              <span style="color:#64748b;font-size:0.76rem;">${listCards.length}</span>
            </div>
          `;

          listCards.forEach((card) => {
            totalFiles += card.files.length;
            const visibleFiles =
              powerUpEnabled && cardMatchesUserFilter(card)
                ? card.files.filter((f) => activeTypes.has(f.type))
                : [];
            surfacedCount += visibleFiles.length;

            const badgesHtml = visibleFiles.length
              ? `<div class="attach-badges-wrap">
                  ${visibleFiles
                    .map(
                      (f) =>
                        `<span class="att-badge" style="background:${activeSwatch.bg};color:${activeSwatch.fg};">${f.name}</span>`
                    )
                    .join('')}
                </div>`
              : '';

            const cardEl = document.createElement('div');
            cardEl.className = 'pg-card';
            cardEl.innerHTML = `
              <div class="pg-card-title">${card.title}</div>
              ${badgesHtml}
              <div class="pg-card-footer">
                <span>📎 ${card.files.length}</span>
                <span class="avatar-pill ${card.assignee === 'me' ? 'me' : card.assignee === 'unassigned' ? 'unassigned' : ''}">
                  ${card.assigneeLabel}
                </span>
              </div>
            `;
            listEl.appendChild(cardEl);
          });

          pgBoardEl.appendChild(listEl);
        });

        const hiddenCount = totalFiles - surfacedCount;
        pgStatusText.innerHTML = powerUpEnabled
          ? `Surfacing <strong>${surfacedCount} attachment badge${surfacedCount === 1 ? '' : 's'}</strong> on card fronts • ${hiddenCount} hidden by filters`
          : `Smart Attachments is <strong>OFF</strong> — all ${totalFiles} attachments hidden inside cards`;
      }

      masterToggleBtn.addEventListener('click', () => {
        powerUpEnabled = !powerUpEnabled;
        masterToggleBtn.classList.toggle('off', !powerUpEnabled);
        masterToggleLabel.textContent = powerUpEnabled ? 'Smart Attachments: ON' : 'Smart Attachments: OFF';
        renderBoard();
      });

      root.querySelectorAll('#userFilterPills .seg-pill').forEach((pill) => {
        pill.addEventListener('click', () => {
          root.querySelectorAll('#userFilterPills .seg-pill').forEach((p) => p.classList.remove('active'));
          pill.classList.add('active');
          activeUserFilter = pill.dataset.user;
          renderBoard();
        });
      });

      root.querySelector('#presetAllBtn').addEventListener('click', () => {
        activeTypes = new Set(allFileTypes);
        renderFileTypeChips();
        renderBoard();
      });

      root.querySelector('#presetDocsBtn').addEventListener('click', () => {
        activeTypes = new Set(['PDF', 'DOC/DOCX', 'XLS/XLSX', 'PPT/PPTX', 'TXT']);
        renderFileTypeChips();
        renderBoard();
      });

      renderSwatches();
      renderFileTypeChips();
      renderBoard();

      /* ----------------------------------------------------------------------
         4. PERFECT FOR — 6-TAB ROLE SWITCHER
         ---------------------------------------------------------------------- */
      const roles = [
        {
          id: 'pm',
          label: 'Project Managers',
          title: 'Spot project plans, contracts, and reports at a glance',
          desc: 'Filter out noisy screenshots and surface only PDFs, DOCX specs, and XLSX trackers so you can audit deliverables across every list in seconds.',
          preset: 'Recommended Preset: PDF + DOC/DOCX + XLS/XLSX',
          cardTitle: 'Q4 Milestone Sign-Off',
          badges: ['SOW_Signed.pdf', 'Timeline_v4.xlsx', 'Risk_Register.docx'],
          color: '#2dd4bf'
        },
        {
          id: 'product',
          label: 'Product Teams',
          title: 'Keep PRDs, user flows, and decks visible on roadmap cards',
          desc: 'Use "Assigned to Me" visibility to focus purely on your own feature specs and stakeholder presentations without board clutter.',
          preset: 'Recommended Preset: PDF + PPT/PPTX + PNG/GIF/WEBP',
          cardTitle: 'Onboarding Flow v2',
          badges: ['PRD_Onboarding.pdf', 'Flow_Diagram.png', 'Exec_Pitch.pptx'],
          color: '#3b82f6'
        },
        {
          id: 'design',
          label: 'Designers',
          title: 'Scan mockups, exports, and asset packs without opening cards',
          desc: 'Surface PNG, WEBP, JPG, and ZIP asset bundles in vibrant badges so creative reviews move twice as fast.',
          preset: 'Recommended Preset: PNG/GIF/WEBP + JPG/JPEG + ZIP',
          cardTitle: 'Landing Page Redesign',
          badges: ['Hero_Dark.webp', 'Social_Kit.zip', 'Banner_2x.png'],
          color: '#ff5a45'
        },
        {
          id: 'marketing',
          label: 'Marketing Teams',
          title: 'Locate campaign videos, copy docs, and decks instantly',
          desc: 'Highlight MP4 teasers, PPTX campaign decks, and DOCX copy sheets right on the board before launch day.',
          preset: 'Recommended Preset: MP4/MOV/AVI/WEBM + PPT/PPTX + DOC/DOCX',
          cardTitle: 'Product Hunt Launch',
          badges: ['Demo_60s.mp4', 'Launch_Copy.docx', 'Press_Deck.pptx'],
          color: '#f59e0b'
        },
        {
          id: 'ops',
          label: 'Operations Teams',
          title: 'Triage unassigned invoices, SOPs, and spreadsheets fast',
          desc: 'Turn on "Unassigned Cards Only" to immediately spot incoming PDFs and Excel sheets waiting for an owner.',
          preset: 'Recommended Preset: PDF + XLS/XLSX + TXT',
          cardTitle: 'Monthly Vendor Audit',
          badges: ['Invoice_1042.pdf', 'Ops_Ledger.xlsx', 'Notes.txt'],
          color: '#22c55e'
        },
        {
          id: 'heavy',
          label: 'Heavy File Managers',
          title: 'Tame boards with hundreds of mixed attachments',
          desc: 'Combine Board-Wide Settings with granular 9-format filtering so even your largest file-heavy boards stay effortless to scan.',
          preset: 'Recommended Preset: All 9 Formats + Custom Badge Color',
          cardTitle: 'Master Asset Archive',
          badges: ['Archive_2026.zip', 'Manual.pdf', 'Walkthrough.mov'],
          color: '#a855f7'
        }
      ];

      const ucTabs = root.querySelector('#ucTabs');
      const ucPanel = root.querySelector('#ucPanel');
      let activeRole = 'pm';

      function renderRoles() {
        ucTabs.innerHTML = '';
        roles.forEach((r) => {
          const btn = document.createElement('button');
          btn.type = 'button';
          btn.className = 'uc-tab' + (r.id === activeRole ? ' active' : '');
          btn.textContent = r.label;
          btn.addEventListener('click', () => {
            activeRole = r.id;
            renderRoles();
          });
          ucTabs.appendChild(btn);
        });

        const cur = roles.find((r) => r.id === activeRole);
        const fg = ['#ff5a45', '#3b82f6', '#a855f7'].includes(cur.color) ? '#ffffff' : '#041010';
        ucPanel.innerHTML = `
          <div>
            <span class="nav-product-badge" style="margin-bottom:12px;">${cur.preset}</span>
            <h3 style="font-size:1.35rem;font-weight:800;margin-bottom:8px;">${cur.title}</h3>
            <p style="font-size:0.94rem;color:var(--text-muted);line-height:1.65;">${cur.desc}</p>
          </div>
          <div class="uc-example-card">
            <div style="font-size:0.74rem;font-weight:700;text-transform:uppercase;color:var(--text-slate);">Example Surfaced Card</div>
            <div style="font-size:0.98rem;font-weight:700;color:#f8fafc;">${cur.cardTitle}</div>
            <div class="attach-badges-wrap">
              ${cur.badges.map((b) => `<span class="att-badge" style="background:${cur.color};color:${fg};">${b}</span>`).join('')}
            </div>
          </div>
        `;
      }
      renderRoles();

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

const CSS = String.raw`.sat {
      --bg-obsidian: #040808;
      --bg-card: rgba(10, 26, 26, 0.72);
      --bg-card-solid: #081515;
      --bg-trello: #0b1116;
      --bg-trello-list: #10171e;
      --bg-trello-card: #18212a;
      --border-subtle: rgba(45, 212, 191, 0.16);
      --border-strong: rgba(45, 212, 191, 0.38);
      --accent-teal: #2dd4bf;
      --accent-teal-dark: #14b8a6;
      --accent-coral: #ff5a45;
      --accent-coral-deep: #dc1f1f;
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
.sat *, .sat *::before, .sat *::after {
      box-sizing: border-box;
      margin: 0;
      padding: 0;
    }
.sat {
      scroll-behavior: smooth;
      background-color: var(--bg-obsidian);
      color: var(--text-white);
      font-family: var(--font-sans);
      -webkit-font-smoothing: antialiased;
      -moz-osx-font-smoothing: grayscale;
    }
.sat {
      background-color: var(--bg-obsidian);
      color: var(--text-white);
      line-height: 1.6;
      overflow-x: hidden;
      position: relative;
    }
.sat .bg-grid-layer {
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
.sat .bg-glow-top {
      position: fixed;
      top: -190px;
      left: 50%;
      transform: translateX(-50%);
      width: 980px;
      max-width: 125vw;
      height: 540px;
      background:
        radial-gradient(ellipse at 42% 40%, rgba(45, 212, 191, 0.15) 0%, rgba(20, 184, 166, 0.05) 42%, transparent 72%),
        radial-gradient(ellipse at 65% 46%, rgba(255, 90, 69, 0.09) 0%, transparent 64%);
      z-index: -1;
      pointer-events: none;
    }
.sat a { color: inherit; text-decoration: none; }
.sat button, .sat input { font-family: inherit; color: inherit; }
.sat .container {
      width: 100%;
      max-width: 1200px;
      margin: 0 auto;
      padding: 0 20px;
    }
.sat section {
      padding: 88px 0;
      position: relative;
    }
.sat .btn {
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
.sat .btn-primary {
      background: linear-gradient(135deg, #2dd4bf 0%, #14b8a6 100%);
      color: #041010;
      box-shadow: 0 0 28px rgba(45, 212, 191, 0.36), inset 0 1px 0 rgba(255, 255, 255, 0.45);
    }
.sat .btn-primary:hover {
      transform: translateY(-2px);
      box-shadow: 0 8px 36px rgba(45, 212, 191, 0.55), inset 0 1px 0 rgba(255, 255, 255, 0.55);
    }
.sat .btn-secondary {
      background: rgba(8, 21, 21, 0.85);
      color: var(--text-white);
      border-color: var(--border-strong);
      backdrop-filter: blur(8px);
    }
.sat .btn-secondary:hover {
      background: rgba(45, 212, 191, 0.12);
      border-color: var(--accent-teal);
      transform: translateY(-2px);
    }
.sat .btn-ghost {
      background: transparent;
      color: var(--text-muted);
      padding: 10px 16px;
      font-weight: 600;
    }
.sat .btn-ghost:hover { color: var(--accent-teal); }
.sat .btn-sm { padding: 9px 18px; font-size: 0.85rem; }
.sat .card {
      background: linear-gradient(180deg, var(--bg-card) 0%, rgba(7, 18, 18, 0.95) 100%);
      border: 1px solid var(--border-subtle);
      border-radius: var(--radius-lg);
      backdrop-filter: blur(12px);
      -webkit-backdrop-filter: blur(12px);
      transition: border-color var(--transition), transform var(--transition), box-shadow var(--transition);
    }
.sat .card:hover {
      border-color: var(--border-strong);
      transform: translateY(-2px);
      box-shadow: 0 18px 42px -18px rgba(0, 0, 0, 0.82), 0 0 28px -10px rgba(45, 212, 191, 0.18);
    }
.sat .eyebrow {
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
.sat .eyebrow::before {
      content: '';
      width: 24px;
      height: 1.5px;
      background: var(--accent-teal);
    }
.sat .section-title {
      font-size: clamp(2rem, 4vw, 2.85rem);
      font-weight: 800;
      letter-spacing: -0.03em;
      line-height: 1.12;
      margin-bottom: 14px;
    }
.sat .section-title .muted { color: var(--text-slate); }
.sat .section-subtitle {
      color: var(--text-muted);
      font-size: 1.04rem;
      max-width: 660px;
    }
.sat .navbar {
      position: sticky;
      top: 0;
      z-index: 100;
      background: rgba(4, 8, 8, 0.84);
      backdrop-filter: blur(16px);
      -webkit-backdrop-filter: blur(16px);
      border-bottom: 1px solid rgba(45, 212, 191, 0.12);
    }
.sat .nav-inner {
      display: flex;
      align-items: center;
      justify-content: space-between;
      height: 70px;
      gap: 20px;
    }
.sat .brand-link {
      display: inline-flex;
      align-items: center;
      gap: 10px;
      font-weight: 700;
      font-size: 1.08rem;
      letter-spacing: -0.02em;
    }
.sat .brand-divider { color: rgba(255, 255, 255, 0.22); font-weight: 300; }
.sat .nav-product-badge {
      display: inline-flex;
      align-items: center;
      gap: 7px;
      padding: 4px 12px 4px 7px;
      border-radius: var(--radius-pill);
      background: rgba(255, 90, 69, 0.12);
      border: 1px solid rgba(255, 90, 69, 0.36);
      font-size: 0.86rem;
      font-weight: 600;
      color: #fecaca;
    }
.sat .nav-links {
      display: flex;
      align-items: center;
      gap: 26px;
      list-style: none;
    }
.sat .nav-links a {
      font-size: 0.9rem;
      font-weight: 500;
      color: var(--text-muted);
      transition: color var(--transition);
    }
.sat .nav-links a:hover { color: var(--text-white); }
.sat .nav-actions { display: flex; align-items: center; gap: 12px; }
.sat .hamburger {
      display: none;
      background: rgba(8, 21, 21, 0.9);
      border: 1px solid var(--border-subtle);
      border-radius: 10px;
      width: 42px;
      height: 42px;
      align-items: center;
      justify-content: center;
      cursor: pointer;
    }
.sat .mobile-menu {
      display: none;
      flex-direction: column;
      gap: 8px;
      padding: 14px 20px 20px;
      border-top: 1px solid var(--border-subtle);
      background: rgba(4, 8, 8, 0.97);
    }
.sat .mobile-menu.open { display: flex; }
.sat .mobile-menu a {
      padding: 10px 12px;
      border-radius: 10px;
      font-size: 0.95rem;
      color: var(--text-muted);
    }
.sat .mobile-menu a:hover {
      background: rgba(45, 212, 191, 0.08);
      color: var(--text-white);
    }
.sat .hero {
      padding: 72px 0 56px;
      text-align: center;
    }
.sat .hero-badge {
      display: inline-flex;
      align-items: center;
      gap: 10px;
      padding: 7px 16px 7px 9px;
      border-radius: var(--radius-pill);
      background: rgba(8, 21, 21, 0.92);
      border: 1px solid var(--border-strong);
      font-size: 0.78rem;
      font-weight: 700;
      letter-spacing: 0.07em;
      text-transform: uppercase;
      color: #cbd5e1;
      margin-bottom: 16px;
      box-shadow: 0 0 26px rgba(45, 212, 191, 0.14);
    }
.sat .hero-cats {
      display: flex;
      justify-content: center;
      gap: 10px;
      margin-bottom: 24px;
      flex-wrap: wrap;
    }
.sat .cat-tag {
      font-size: 0.74rem;
      font-weight: 600;
      color: var(--text-muted);
      padding: 4px 12px;
      border-radius: var(--radius-pill);
      background: rgba(255, 255, 255, 0.04);
      border: 1px solid rgba(255, 255, 255, 0.09);
    }
.sat .hero-title {
      font-size: clamp(2.5rem, 5.6vw, 4.35rem);
      font-weight: 800;
      line-height: 1.09;
      letter-spacing: -0.035em;
      max-width: 920px;
      margin: 0 auto 22px;
    }
.sat .hero-title .slate {
      color: var(--text-slate);
    }
.sat .hero-title .highlight {
      color: var(--text-white);
      position: relative;
      display: inline-block;
    }
.sat .hero-title .highlight::after {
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
.sat .hero-subtitle {
      font-size: clamp(1rem, 1.5vw, 1.15rem);
      color: var(--text-muted);
      max-width: 740px;
      margin: 0 auto 34px;
      line-height: 1.65;
    }
.sat .hero-ctas {
      display: flex;
      flex-wrap: wrap;
      align-items: center;
      justify-content: center;
      gap: 14px;
      margin-bottom: 52px;
    }
.sat .compare-grid {
      display: grid;
      grid-template-columns: 1fr 1fr;
      gap: 22px;
      max-width: 920px;
      margin: 0 auto;
      text-align: left;
    }
.sat .compare-box {
      padding: 22px;
      border-radius: 20px;
      background: rgba(11, 17, 22, 0.92);
      border: 1px solid rgba(255, 255, 255, 0.08);
      display: flex;
      flex-direction: column;
      gap: 16px;
    }
.sat .compare-box.after {
      border-color: rgba(45, 212, 191, 0.36);
      box-shadow: 0 24px 60px -20px rgba(0, 0, 0, 0.85), 0 0 40px -12px rgba(45, 212, 191, 0.18);
    }
.sat .compare-label {
      display: inline-flex;
      align-items: center;
      gap: 8px;
      font-size: 0.76rem;
      font-weight: 700;
      text-transform: uppercase;
      letter-spacing: 0.1em;
      color: var(--text-slate);
    }
.sat .compare-box.after .compare-label {
      color: var(--accent-teal);
    }
.sat .mock-trello-card {
      background: var(--bg-trello-card);
      border: 1px solid rgba(255, 255, 255, 0.08);
      border-radius: 12px;
      padding: 15px 16px;
      display: flex;
      flex-direction: column;
      gap: 10px;
    }
.sat .mock-card-title {
      font-size: 0.95rem;
      font-weight: 700;
      color: #f1f5f9;
    }
.sat .mock-card-meta {
      display: flex;
      align-items: center;
      justify-content: space-between;
      font-size: 0.76rem;
      color: #94a3b8;
    }
.sat .attach-badges-wrap {
      display: flex;
      flex-wrap: wrap;
      gap: 6px;
    }
.sat .att-badge {
      display: inline-flex;
      align-items: center;
      gap: 5px;
      padding: 3px 9px;
      border-radius: 6px;
      font-size: 0.72rem;
      font-weight: 700;
      font-family: var(--font-mono);
      color: #041010;
      background: #22c55e;
      transition: background 0.2s ease, color 0.2s ease, transform 0.16s ease;
    }
.sat .att-badge:hover {
      transform: translateY(-1px);
    }
.sat .playground-shell {
      margin-top: 34px;
      border-radius: 22px;
      border: 1px solid rgba(45, 212, 191, 0.28);
      background: var(--bg-trello);
      box-shadow: 0 34px 90px -20px rgba(0, 0, 0, 0.9), 0 0 60px -18px rgba(45, 212, 191, 0.16);
      overflow: hidden;
    }
.sat .pg-settings-bar {
      padding: 20px 22px;
      background: rgba(8, 16, 20, 0.92);
      border-bottom: 1px solid rgba(45, 212, 191, 0.15);
      display: flex;
      flex-direction: column;
      gap: 18px;
    }
.sat .pg-top-controls {
      display: flex;
      align-items: center;
      justify-content: space-between;
      flex-wrap: wrap;
      gap: 16px;
    }
.sat .pg-control-group {
      display: flex;
      flex-direction: column;
      gap: 7px;
    }
.sat .pg-label {
      font-size: 0.7rem;
      font-weight: 700;
      letter-spacing: 0.1em;
      text-transform: uppercase;
      color: var(--text-slate);
    }
.sat .master-toggle-btn {
      display: inline-flex;
      align-items: center;
      gap: 10px;
      padding: 8px 16px;
      border-radius: var(--radius-pill);
      border: 1px solid rgba(45, 212, 191, 0.45);
      background: rgba(45, 212, 191, 0.14);
      color: #5eead4;
      font-size: 0.84rem;
      font-weight: 700;
      cursor: pointer;
      transition: all 0.2s ease;
    }
.sat .master-toggle-btn.off {
      border-color: rgba(255, 255, 255, 0.14);
      background: rgba(255, 255, 255, 0.04);
      color: #94a3b8;
    }
.sat .master-dot {
      width: 10px;
      height: 10px;
      border-radius: 50%;
      background: var(--accent-teal);
      box-shadow: 0 0 10px var(--accent-teal);
    }
.sat .master-toggle-btn.off .master-dot {
      background: #64748b;
      box-shadow: none;
    }
.sat .swatch-row {
      display: flex;
      align-items: center;
      gap: 8px;
      flex-wrap: wrap;
    }
.sat .color-swatch {
      width: 28px;
      height: 28px;
      border-radius: 8px;
      border: 2px solid transparent;
      cursor: pointer;
      transition: transform 0.16s ease, border-color 0.16s ease, box-shadow 0.16s ease;
    }
.sat .color-swatch:hover { transform: scale(1.1); }
.sat .color-swatch.active {
      border-color: #ffffff;
      box-shadow: 0 0 14px rgba(255, 255, 255, 0.4);
      transform: scale(1.1);
    }
.sat .seg-pills {
      display: inline-flex;
      flex-wrap: wrap;
      gap: 6px;
    }
.sat .seg-pill {
      padding: 7px 13px;
      border-radius: 9px;
      border: 1px solid rgba(255, 255, 255, 0.1);
      background: rgba(255, 255, 255, 0.03);
      color: #cbd5e1;
      font-size: 0.78rem;
      font-weight: 600;
      cursor: pointer;
      transition: all 0.18s ease;
    }
.sat .seg-pill:hover { border-color: rgba(45, 212, 191, 0.4); }
.sat .seg-pill.active {
      background: rgba(45, 212, 191, 0.16);
      border-color: var(--accent-teal);
      color: #5eead4;
    }
.sat .filetype-bar {
      display: flex;
      align-items: center;
      justify-content: space-between;
      flex-wrap: wrap;
      gap: 10px;
      padding-top: 14px;
      border-top: 1px solid rgba(255, 255, 255, 0.07);
    }
.sat .filetype-chips {
      display: flex;
      flex-wrap: wrap;
      gap: 7px;
    }
.sat .ft-chip {
      padding: 5px 11px;
      border-radius: 7px;
      border: 1px solid rgba(255, 255, 255, 0.1);
      background: rgba(255, 255, 255, 0.03);
      color: #94a3b8;
      font-size: 0.74rem;
      font-weight: 700;
      font-family: var(--font-mono);
      cursor: pointer;
      transition: all 0.16s ease;
    }
.sat .ft-chip.active {
      background: rgba(45, 212, 191, 0.14);
      border-color: rgba(45, 212, 191, 0.45);
      color: #5eead4;
    }
.sat .preset-btns {
      display: flex;
      gap: 7px;
    }
.sat .preset-btn {
      padding: 5px 11px;
      border-radius: 7px;
      border: 1px solid rgba(255, 90, 69, 0.35);
      background: rgba(255, 90, 69, 0.1);
      color: #fecaca;
      font-size: 0.74rem;
      font-weight: 700;
      cursor: pointer;
    }
.sat .preset-btn:hover { background: rgba(255, 90, 69, 0.22); }
.sat .pg-board {
      padding: 22px;
      background: linear-gradient(145deg, #0d1624 0%, #0b131e 55%, #0d191b 100%);
      display: grid;
      grid-template-columns: repeat(3, 1fr);
      gap: 16px;
      align-items: start;
    }
.sat .pg-list {
      background: var(--bg-trello-list);
      border: 1px solid rgba(255, 255, 255, 0.07);
      border-radius: 14px;
      padding: 13px;
      display: flex;
      flex-direction: column;
      gap: 11px;
    }
.sat .pg-list-head {
      display: flex;
      align-items: center;
      justify-content: space-between;
      font-size: 0.85rem;
      font-weight: 700;
      color: #e2e8f0;
      padding: 2px 4px;
    }
.sat .pg-card {
      background: var(--bg-trello-card);
      border: 1px solid rgba(255, 255, 255, 0.07);
      border-radius: 11px;
      padding: 12px 13px;
      display: flex;
      flex-direction: column;
      gap: 9px;
      transition: border-color 0.18s ease;
    }
.sat .pg-card:hover { border-color: rgba(45, 212, 191, 0.3); }
.sat .pg-card-title {
      font-size: 0.86rem;
      font-weight: 600;
      color: #f1f5f9;
      line-height: 1.35;
    }
.sat .pg-card-footer {
      display: flex;
      align-items: center;
      justify-content: space-between;
      font-size: 0.72rem;
      color: #94a3b8;
      margin-top: 2px;
    }
.sat .avatar-pill {
      display: inline-flex;
      align-items: center;
      gap: 5px;
      padding: 2px 8px;
      border-radius: var(--radius-pill);
      font-size: 0.68rem;
      font-weight: 700;
      background: rgba(255, 255, 255, 0.06);
      color: #cbd5e1;
    }
.sat .avatar-pill.me {
      background: rgba(45, 212, 191, 0.16);
      color: #5eead4;
    }
.sat .avatar-pill.unassigned {
      background: rgba(255, 90, 69, 0.14);
      color: #fca5a5;
    }
.sat .pg-status-bar {
      display: flex;
      align-items: center;
      justify-content: space-between;
      flex-wrap: wrap;
      gap: 14px;
      padding: 15px 22px;
      background: rgba(6, 13, 15, 0.95);
      border-top: 1px solid rgba(45, 212, 191, 0.15);
    }
.sat .pg-status-text {
      font-size: 0.86rem;
      color: var(--text-muted);
    }
.sat .pg-status-text strong { color: var(--accent-teal); }
.sat .bento-grid {
      display: grid;
      grid-template-columns: repeat(12, 1fr);
      gap: 20px;
      margin-top: 40px;
    }
.sat .bento-card {
      padding: 28px;
      display: flex;
      flex-direction: column;
      justify-content: space-between;
      gap: 16px;
    }
.sat .span-7 { grid-column: span 7; }
.sat .span-5 { grid-column: span 5; }
.sat .span-6 { grid-column: span 6; }
.sat .span-12 { grid-column: span 12; }
.sat .feature-icon {
      width: 46px;
      height: 46px;
      border-radius: 12px;
      background: rgba(45, 212, 191, 0.1);
      border: 1px solid rgba(45, 212, 191, 0.25);
      display: inline-flex;
      align-items: center;
      justify-content: center;
      color: var(--accent-teal);
      margin-bottom: 12px;
    }
.sat .feature-icon.coral {
      background: rgba(255, 90, 69, 0.12);
      border-color: rgba(255, 90, 69, 0.34);
      color: #ff7a68;
    }
.sat .bento-card h3 {
      font-size: 1.22rem;
      font-weight: 700;
      margin-bottom: 8px;
    }
.sat .bento-card p {
      font-size: 0.93rem;
      color: var(--text-muted);
      line-height: 1.62;
    }
.sat .format-pills-grid {
      display: flex;
      flex-wrap: wrap;
      gap: 8px;
    }
.sat .format-pill {
      font-size: 0.74rem;
      font-weight: 700;
      font-family: var(--font-mono);
      padding: 5px 11px;
      border-radius: 8px;
      background: rgba(4, 10, 10, 0.78);
      border: 1px solid rgba(45, 212, 191, 0.22);
      color: #5eead4;
    }
.sat .steps-grid {
      display: grid;
      grid-template-columns: repeat(4, 1fr);
      gap: 18px;
      margin-top: 40px;
    }
.sat .step-card { padding: 24px; }
.sat .step-num {
      font-size: 1.9rem;
      font-weight: 800;
      color: rgba(45, 212, 191, 0.34);
      line-height: 1;
      margin-bottom: 12px;
    }
.sat .step-card h3 {
      font-size: 1.04rem;
      font-weight: 700;
      margin-bottom: 6px;
    }
.sat .step-card p { font-size: 0.88rem; color: var(--text-muted); }
.sat .inline-link {
      color: var(--accent-teal);
      text-decoration: underline;
      text-underline-offset: 3px;
    }
.sat .uc-tabs-row {
      display: flex;
      flex-wrap: wrap;
      gap: 8px;
      margin: 30px 0 22px;
    }
.sat .uc-tab {
      padding: 9px 18px;
      border-radius: var(--radius-pill);
      border: 1px solid var(--border-subtle);
      background: rgba(8, 21, 21, 0.84);
      color: var(--text-muted);
      font-size: 0.86rem;
      font-weight: 600;
      cursor: pointer;
      transition: all var(--transition);
    }
.sat .uc-tab:hover { border-color: var(--border-strong); color: var(--text-white); }
.sat .uc-tab.active {
      background: linear-gradient(135deg, #2dd4bf, #14b8a6);
      color: #041010;
      border-color: transparent;
      box-shadow: 0 0 20px rgba(45, 212, 191, 0.35);
    }
.sat .uc-panel {
      padding: 28px;
      display: grid;
      grid-template-columns: 1.1fr 0.9fr;
      gap: 24px;
      align-items: center;
    }
.sat .uc-example-card {
      background: var(--bg-trello-card);
      border: 1px solid rgba(45, 212, 191, 0.24);
      border-radius: 14px;
      padding: 18px;
      display: flex;
      flex-direction: column;
      gap: 12px;
    }
.sat .philosophy-strip {
      padding: 36px 32px;
      border-radius: 22px;
      background:
        radial-gradient(ellipse 65% 80% at 50% 0%, rgba(255, 90, 69, 0.14), transparent 70%),
        linear-gradient(180deg, rgba(10, 26, 26, 0.88) 0%, rgba(6, 14, 14, 0.96) 100%);
      border: 1px solid rgba(45, 212, 191, 0.24);
      text-align: center;
      margin-bottom: 64px;
    }
.sat .philosophy-strip h3 {
      font-size: clamp(1.5rem, 3vw, 2.15rem);
      font-weight: 800;
      letter-spacing: -0.025em;
      margin-bottom: 10px;
    }
.sat .philosophy-strip p {
      color: var(--text-muted);
      max-width: 680px;
      margin: 0 auto;
      font-size: 0.98rem;
    }
.sat .faq-list {
      max-width: 820px;
      margin: 36px auto 0;
      display: flex;
      flex-direction: column;
      gap: 12px;
    }
.sat .faq-item {
      border-radius: var(--radius-md);
      background: var(--bg-card-solid);
      border: 1px solid var(--border-subtle);
      overflow: hidden;
      transition: border-color var(--transition);
    }
.sat .faq-item.open { border-color: var(--border-strong); }
.sat .faq-question {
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
.sat .faq-icon {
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
.sat .faq-item.open .faq-icon { transform: rotate(45deg); }
.sat .faq-answer {
      max-height: 0;
      overflow: hidden;
      transition: max-height 0.28s ease;
    }
.sat .faq-answer-inner {
      padding: 0 22px 20px;
      font-size: 0.93rem;
      color: var(--text-muted);
      line-height: 1.65;
    }
.sat .cta-banner {
      padding: 58px 32px;
      text-align: center;
      border-radius: 26px;
      background:
        radial-gradient(ellipse 70% 80% at 50% 0%, rgba(45, 212, 191, 0.18), transparent 70%),
        linear-gradient(180deg, rgba(10, 26, 26, 0.95) 0%, rgba(6, 13, 13, 0.98) 100%);
      border: 1px solid rgba(45, 212, 191, 0.32);
      box-shadow: 0 24px 70px -20px rgba(0, 0, 0, 0.82), 0 0 50px -15px rgba(45, 212, 191, 0.18);
    }
.sat .cta-banner h2 {
      font-size: clamp(1.9rem, 4vw, 2.85rem);
      font-weight: 800;
      letter-spacing: -0.03em;
      margin-bottom: 14px;
    }
.sat .cta-banner p {
      color: var(--text-muted);
      max-width: 580px;
      margin: 0 auto 28px;
      font-size: 1.02rem;
    }
.sat .footer {
      border-top: 1px solid rgba(45, 212, 191, 0.12);
      padding: 40px 0;
      background: rgba(3, 6, 6, 0.94);
    }
.sat .footer-inner {
      display: flex;
      align-items: center;
      justify-content: space-between;
      gap: 20px;
      flex-wrap: wrap;
    }
.sat .footer-links {
      display: flex;
      align-items: center;
      gap: 16px;
      flex-wrap: wrap;
      font-size: 0.84rem;
      color: var(--text-muted);
    }
.sat .footer-links a:hover, .sat .footer-link-btn:hover { color: var(--accent-teal); }
.sat .footer-link-btn {
      background: none;
      border: none;
      font-size: 0.84rem;
      color: var(--text-muted);
      cursor: pointer;
    }
.sat .modal-backdrop {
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
.sat .modal-backdrop.open { display: flex; }
.sat .modal-box {
      width: 100%;
      max-width: 460px;
      padding: 28px;
      position: relative;
      box-shadow: 0 30px 80px rgba(0, 0, 0, 0.85), 0 0 40px rgba(45, 212, 191, 0.16);
    }
.sat .modal-close {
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
.sat .modal-close:hover { color: var(--text-white); border-color: var(--accent-teal); }
.sat .modal-steps {
      list-style: none;
      display: flex;
      flex-direction: column;
      gap: 14px;
      margin: 22px 0 24px;
    }
.sat .modal-steps li {
      display: flex;
      align-items: flex-start;
      gap: 12px;
      font-size: 0.92rem;
      color: #cbd5e1;
    }
.sat .modal-step-badge {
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
.sat .modal-actions { display: flex; flex-direction: column; gap: 10px; }
.sat .toast {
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
.sat .toast.show { opacity: 1; transform: translateY(0); }
@media (max-width: 960px) {
.sat .nav-links, .sat .nav-actions { display: none; }
.sat .hamburger { display: inline-flex; }
.sat .compare-grid, .sat .pg-board, .sat .uc-panel { grid-template-columns: 1fr; }
.sat .span-7, .sat .span-5, .sat .span-6, .sat .span-12 { grid-column: span 12; }
.sat .steps-grid { grid-template-columns: repeat(2, 1fr); }
}
@media (max-width: 600px) {
.sat section { padding: 64px 0; }
.sat .steps-grid { grid-template-columns: 1fr; }
.sat .hero-ctas .btn { width: 100%; }
}
/* keep the background layers visible inside LandingLayout */
.sat .bg-grid-layer, .sat .bg-glow-top { z-index: 0; }
.sat main { position: relative; z-index: 1; }
`;
