import React, { useEffect, useRef } from "react";

/* Ported from board_brief_by_explified_trello_power_up_landing_page.html. The markup and script are the original ones;
   all CSS is scoped under .bbf. Navbar and Footer come from LandingLayout. */
export default function BoardBriefLanding() {
  const host = useRef(null);

  useEffect(() => {
    document.title =
      "Board Brief by Explified — Turn Raw Trello Card Data Into Clear Team Updates";
    let meta = document.querySelector('meta[name="description"]');
    if (!meta) {
      meta = document.createElement("meta");
      meta.name = "description";
      document.head.appendChild(meta);
    }
    meta.content =
      "Board Brief by Explified — Turn Raw Trello Card Data Into Clear Team Updates";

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
    <div className="bbf">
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
          <svg width="16" height="19" viewBox="0 0 40 48" fill="none" aria-hidden="true">
            <rect width="40" height="48" rx="8" fill="#e5b55c" />
            <rect x="8" y="12" width="24" height="4.5" rx="2.25" fill="#1e1608" />
            <rect x="8" y="22" width="24" height="4.5" rx="2.25" fill="#1e1608" />
            <rect x="8" y="32" width="15" height="4.5" rx="2.25" fill="#1e1608" />
          </svg>
          <span>Trello Power-Up • Made by Explified • Communication &amp; Collaboration</span>
        </div>

        <h1 class="hero-title">
          Turn raw card data into a clear team update
          <span class="slate">—</span> <span class="highlight">in seconds.</span>
        </h1>

        <p class="hero-subtitle">
          Board Brief reads your Trello board and gives you a live insights dashboard, so you stop digging through lists to figure out what's overdue, unassigned, or stuck.
        </p>

        <div class="hero-ctas">
          <a
            href="https://trello.com/power-ups/69cd48d99c33e927bb9672d7"
            target="_blank"
            rel="noopener noreferrer"
            class="btn btn-primary"
          >
            Add Power-Up to Trello <span aria-hidden="true">→</span>
          </a>
          <a href="#demo" class="btn btn-secondary">
            Try Interactive Demo
          </a>
          <button type="button" class="btn btn-ghost open-install-modal">
            Quick Install Guide
          </button>
        </div>

        <div class="trust-strip" aria-label="Key Capabilities">
          <span>8 Live Metrics</span>
          <span class="trust-dot" aria-hidden="true"></span>
          <span>Built-in Markdown Editor</span>
          <span class="trust-dot" aria-hidden="true"></span>
          <span>Targeted Member Delivery</span>
          <span class="trust-dot" aria-hidden="true"></span>
          <span>Searchable Brief Inbox</span>
        </div>
      </div>
    </section>

    
    <section id="demo" style="padding-top: 24px;">
      <div class="container">
        <div class="eyebrow">Interactive Demo</div>
        <h2 class="section-title">
          Click any stat. <span class="muted">Draft &amp; send your brief.</span>
        </h2>
        <p class="section-subtitle">
          Try the live Board Brief workspace below—click any metric tile to drop it into your markdown draft, switch to Preview, and send it straight to the Inbox.
        </p>

        <div class="demo-shell">
          
          <div class="demo-topbar">
            <div class="demo-brand">
              <svg width="26" height="30" viewBox="0 0 40 48" fill="none" aria-hidden="true">
                <rect width="40" height="48" rx="8" fill="#e5b55c" />
                <rect x="8" y="12" width="24" height="4.5" rx="2.25" fill="#1e1608" />
                <rect x="8" y="22" width="24" height="4.5" rx="2.25" fill="#1e1608" />
                <rect x="8" y="32" width="15" height="4.5" rx="2.25" fill="#1e1608" />
              </svg>
              <div>
                <div class="demo-brand-title">Board Brief</div>
                <div class="demo-brand-sub">Draft this week's board update</div>
              </div>
            </div>

            <div class="demo-view-tabs" role="tablist">
              <button type="button" id="tabDraftEditor" class="demo-tab-btn active" role="tab" aria-selected="true">
                Draft Editor
              </button>
              <button type="button" id="tabInbox" class="demo-tab-btn" role="tab" aria-selected="false">
                Inbox (<span id="inboxCountBadge">2</span>)
              </button>
            </div>
          </div>

          
          <div class="demo-body">
            
            <div id="draftEditorView">
              
              <div class="attention-banner">
                <span class="attention-title">
                  <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2">
                    <path d="M10.29 3.86L1.82 18a2 2 0 0 0 1.71 3h16.94a2 2 0 0 0 1.71-3L13.71 3.86a2 2 0 0 0-3.42 0z" />
                    <line x1="12" y1="9" x2="12" y2="13" />
                    <line x1="12" y1="17" x2="12.01" y2="17" />
                  </svg>
                  16 items need attention
                </span>
                <div class="attention-pills">
                  <button type="button" class="attn-pill" data-insert="- **Overdue:** 7 cards past their due date">7 overdue</button>
                  <button type="button" class="attn-pill" data-insert="- **Unassigned:** 5 cards with nobody on them">5 unassigned</button>
                  <button type="button" class="attn-pill" data-insert="- **No Due Date:** 4 cards missing a deadline">4 no due date</button>
                </div>
              </div>

              
              <div id="statsGrid" class="stats-grid"></div>

              
              <div class="composer-box">
                <div class="composer-toolbar">
                  <div class="mode-switch">
                    <button type="button" id="btnWriteMode" class="mode-btn active">Write</button>
                    <button type="button" id="btnPreviewMode" class="mode-btn">Preview</button>
                  </div>
                  <button type="button" id="btnInsertAll" class="insert-all-btn">+ Insert All Insights</button>
                </div>

                <input
                  id="briefTitleInput"
                  type="text"
                  class="composer-input"
                  value="Weekly Board Brief — Product Sprint"
                  aria-label="Brief Title"
                />

                <textarea
                  id="briefMarkdown"
                  class="composer-textarea"
                  aria-label="Brief Markdown Editor"
                >### Sprint Update
Click any stat tile above or "+ Insert All Insights" to drop live Trello board metrics directly into your update.</textarea>

                <div id="briefPreview" class="md-preview" style="display: none;"></div>

                <div class="composer-footer">
                  <div class="recipient-row" id="recipientRow">
                    <span class="recipient-label">Send to:</span>
                    <button type="button" class="recipient-pill selected" data-recipient="Entire Board">Entire Board</button>
                    <button type="button" class="recipient-pill" data-recipient="Admins">Admins</button>
                    <button type="button" class="recipient-pill" data-recipient="Designers">Designers</button>
                    <button type="button" class="recipient-pill" data-recipient="Tech Leads">Tech Leads</button>
                  </div>

                  <div class="composer-actions">
                    <button type="button" id="btnSaveDraft" class="btn btn-secondary btn-sm">Save as Draft</button>
                    <button type="button" id="btnSendBrief" class="btn btn-amber btn-sm">Send Brief →</button>
                  </div>
                </div>
              </div>
            </div>

            
            <div id="inboxView" style="display: none;">
              <div class="inbox-grid">
                <div class="inbox-sidebar">
                  <input
                    id="inboxSearch"
                    type="text"
                    class="inbox-search"
                    placeholder="Search briefs..."
                    aria-label="Search briefs"
                  />
                  <div class="inbox-subtabs">
                    <button type="button" id="subtabReceived" class="inbox-subtab active">Received</button>
                    <button type="button" id="subtabSent" class="inbox-subtab">Sent</button>
                  </div>
                  <div id="inboxList" class="inbox-list"></div>
                </div>

                <div class="inbox-detail">
                  <div>
                    <div style="display:flex;justify-content:space-between;align-items:flex-start;gap:12px;margin-bottom:14px;flex-wrap:wrap;">
                      <div>
                        <h3 id="inboxDetailTitle" style="font-size:1.1rem;font-weight:700;color:#f8fafc;"></h3>
                        <div id="inboxDetailMeta" style="font-size:0.78rem;color:#94a3b8;margin-top:3px;"></div>
                      </div>
                      <button type="button" id="btnBackToDraft" class="btn btn-secondary btn-sm">← Back to Draft</button>
                    </div>
                    <div id="inboxDetailBody" class="md-preview" style="min-height: 240px;"></div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>

        
        <div class="demo-bottom-cta">
          <span style="font-size: 0.92rem; color: var(--text-slate);">
            Ready to generate live board briefs on your real Trello workspace?
          </span>
          <a
            href="https://trello.com/power-ups/69cd48d99c33e927bb9672d7"
            target="_blank"
            rel="noopener noreferrer"
            class="btn btn-primary btn-sm"
          >
            Install Board Brief on Your Trello Board →
          </a>
        </div>
      </div>
    </section>

    
    <section id="features">
      <div class="container">
        <div class="eyebrow">Key Features</div>
        <h2 class="section-title">
          Everything you need for <span class="muted">effortless board updates.</span>
        </h2>

        <div class="bento-grid">
          
          <div class="card bento-card span-7">
            <div>
              <div class="feature-icon amber" aria-hidden="true">
                <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                  <rect x="3" y="3" width="7" height="9" rx="2" />
                  <rect x="14" y="3" width="7" height="5" rx="2" />
                  <rect x="14" y="12" width="7" height="9" rx="2" />
                  <rect x="3" y="16" width="7" height="5" rx="2" />
                </svg>
              </div>
              <h3>Live Insights Dashboard</h3>
              <p>
                Automatically reads your Trello board and surfaces all 8 essential metrics—Total Cards, Completed, In Progress, Blocked, Overdue, Due Today, Unassigned, and No Due Date.
              </p>
            </div>
            <div class="mini-stats-strip">
              <div class="mini-stat">Total Cards<strong>12</strong></div>
              <div class="mini-stat">Overdue<strong style="color:#fbbf24;">7</strong></div>
              <div class="mini-stat">Unassigned<strong style="color:#fbbf24;">5</strong></div>
              <div class="mini-stat">Completed<strong style="color:#34d399;">1</strong></div>
            </div>
          </div>

          
          <div class="card bento-card span-5">
            <div>
              <div class="feature-icon" aria-hidden="true">
                <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                  <path d="M12 20h9" />
                  <path d="M16.5 3.5a2.121 2.121 0 0 1 3 3L7 19l-4 1 1-4L16.5 3.5z" />
                </svg>
              </div>
              <h3>Click-to-Insert Markdown Editor</h3>
              <p>
                Click any stat to drop it into your draft as formatted text. Write in markdown, preview live, or save as a draft for later.
              </p>
            </div>
          </div>

          
          <div class="card bento-card span-5">
            <div>
              <div class="feature-icon amber" aria-hidden="true">
                <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                  <path d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2" />
                  <circle cx="9" cy="7" r="4" />
                  <path d="M23 21v-2a4 4 0 0 0-3-3.87" />
                  <path d="M16 3.13a4 4 0 0 1 0 7.75" />
                </svg>
              </div>
              <h3>Send to Specific People</h3>
              <p>
                Choose exactly which board members receive each brief so admins, designers, and tech leads only see what's relevant to them.
              </p>
            </div>
          </div>

          
          <div class="card bento-card span-7">
            <div>
              <div class="feature-icon" aria-hidden="true">
                <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                  <polyline points="22 12 16 12 14 15 10 15 8 12 2 12" />
                  <path d="M5.45 5.11L2 12v6a2 2 0 0 0 2 2h16a2 2 0 0 0 2-2v-6l-3.45-6.89A2 2 0 0 0 16.76 4H7.24a2 2 0 0 0-1.79 1.11z" />
                </svg>
              </div>
              <h3>Searchable Received &amp; Sent Inbox</h3>
              <p>
                Never lose an update. Every brief you send or receive lands in a clean, searchable archive split into Received and Sent tabs for instant reference.
              </p>
            </div>
          </div>

          
          <div class="card bento-card" style="grid-column: span 12;">
            <div style="display:flex;align-items:center;justify-content:space-between;gap:20px;flex-wrap:wrap;">
              <div style="max-width:680px;">
                <div class="feature-icon amber" aria-hidden="true">
                  <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                    <path d="M10.29 3.86L1.82 18a2 2 0 0 0 1.71 3h16.94a2 2 0 0 0 1.71-3L13.71 3.86a2 2 0 0 0-3.42 0z" />
                    <line x1="12" y1="9" x2="12" y2="13" />
                    <line x1="12" y1="17" x2="12.01" y2="17" />
                  </svg>
                </div>
                <h3>Instant Attention Alerts</h3>
                <p>
                  Automatically surfaces overdue, unassigned, and undated cards in a single amber alert banner before they quietly turn into sprint blockers.
                </p>
              </div>
              <a
                href="https://trello.com/power-ups/69cd48d99c33e927bb9672d7"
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

    
    <section id="how-it-works">
      <div class="container">
        <div class="eyebrow">How It Works</div>
        <h2 class="section-title">
          From raw cards to sent brief <span class="muted">in 6 simple steps.</span>
        </h2>
        <p class="section-subtitle">
          Install Board Brief from the
          <a
            href="https://trello.com/power-ups/69cd48d99c33e927bb9672d7"
            target="_blank"
            rel="noopener noreferrer"
            class="inline-link"
          >
            Trello Power-Up Directory
          </a>
          and send your first update in under a minute.
        </p>

        <div class="steps-grid">
          <div class="card step-card">
            <div class="step-num">01</div>
            <h3>Sign in with Trello to connect your board</h3>
            <p>Authorize Board Brief once with your Trello account so it can read live board stats securely.</p>
          </div>
          <div class="card step-card">
            <div class="step-num">02</div>
            <h3>Open Board Brief from the board toolbar</h3>
            <p>Launch the workspace directly from the top bar of any Trello board.</p>
          </div>
          <div class="card step-card">
            <div class="step-num">03</div>
            <h3>Review live insights, loaded automatically</h3>
            <p>Instantly see all 8 key metrics plus overdue, unassigned, and undated alerts.</p>
          </div>
          <div class="card step-card">
            <div class="step-num">04</div>
            <h3>Click any stat to insert it into your draft</h3>
            <p>Drop formatted metrics straight into your update with a single click.</p>
          </div>
          <div class="card step-card">
            <div class="step-num">05</div>
            <h3>Write your update using markdown</h3>
            <p>Add context, highlights, and next steps with live Write and Preview tabs.</p>
          </div>
          <div class="card step-card">
            <div class="step-num">06</div>
            <h3>Save as draft, send to board, or selected members</h3>
            <p>Deliver targeted briefs to the right people and keep every update in your searchable Inbox.</p>
          </div>
        </div>
      </div>
    </section>

    
    <section id="use-cases">
      <div class="container">
        <div class="eyebrow">Use Cases</div>
        <h2 class="section-title">
          Built for teams that <span class="muted">ship on Trello.</span>
        </h2>

        <div class="usecase-layout">
          <div class="usecase-tabs" role="tablist" aria-label="Board Brief Use Cases">
            <button type="button" class="usecase-tab active" data-uc="sprint" role="tab" aria-selected="true">
              <span>Weekly Sprint Reviews</span>
              <span aria-hidden="true">→</span>
            </button>
            <button type="button" class="usecase-tab" data-uc="agency" role="tab" aria-selected="false">
              <span>Agency Client &amp; Lead Updates</span>
              <span aria-hidden="true">→</span>
            </button>
            <button type="button" class="usecase-tab" data-uc="unblock" role="tab" aria-selected="false">
              <span>Unblocking Stuck Work</span>
              <span aria-hidden="true">→</span>
            </button>
            <button type="button" class="usecase-tab" data-uc="async" role="tab" aria-selected="false">
              <span>Async Remote Teams</span>
              <span aria-hidden="true">→</span>
            </button>
          </div>

          <div class="card usecase-preview" id="usecasePreview"></div>
        </div>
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
              <span>What Trello permissions does Board Brief need?</span>
              <span class="faq-icon" aria-hidden="true">+</span>
            </button>
            <div class="faq-answer">
              <div class="faq-answer-inner">
                Board Brief connects via standard Trello authentication to read your board's cards, lists, due dates, and members so it can compute live insights and deliver briefs to selected teammates.
              </div>
            </div>
          </div>

          <div class="faq-item">
            <button type="button" class="faq-question" aria-expanded="false">
              <span>How are Blocked and Overdue cards detected?</span>
              <span class="faq-icon" aria-hidden="true">+</span>
            </button>
            <div class="faq-answer">
              <div class="faq-answer-inner">
                Blocked cards are automatically detected by matching list names or labels flagged as blocked, while Overdue cards are any open cards whose due date has passed without being marked complete.
              </div>
            </div>
          </div>

          <div class="faq-item">
            <button type="button" class="faq-question" aria-expanded="false">
              <span>Can I send a brief only to specific board members?</span>
              <span class="faq-icon" aria-hidden="true">+</span>
            </button>
            <div class="faq-answer">
              <div class="faq-answer-inner">
                Yes! Before sending, you can choose the entire board or select specific members—such as Admins, Designers, or Tech Leads—so everyone only receives updates relevant to their role.
              </div>
            </div>
          </div>

          <div class="faq-item">
            <button type="button" class="faq-question" aria-expanded="false">
              <span>Does the editor support full markdown formatting?</span>
              <span class="faq-icon" aria-hidden="true">+</span>
            </button>
            <div class="faq-answer">
              <div class="faq-answer-inner">
                Yes. You can format headings, bold highlights, and bulleted lists in Write mode, click any live stat tile to insert formatted markdown, and verify the final layout in the Preview tab.
              </div>
            </div>
          </div>

          <div class="faq-item">
            <button type="button" class="faq-question" aria-expanded="false">
              <span>Where do sent and received briefs go?</span>
              <span class="faq-icon" aria-hidden="true">+</span>
            </button>
            <div class="faq-answer">
              <div class="faq-answer-inner">
                Every brief you send or receive is stored in Board Brief's built-in searchable Inbox, organized cleanly into Received and Sent tabs so your team never loses track of past updates.
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>

    
    <section style="padding-top: 20px;">
      <div class="container">
        <div class="cta-banner">
          <h2>Stop digging through lists for status updates.</h2>
          <p>
            Turn live Trello board metrics into crisp, targeted team briefs in seconds. Made by Explified.
          </p>
          <div style="display:flex;flex-wrap:wrap;justify-content:center;gap:14px;">
            <a
              href="https://trello.com/power-ups/69cd48d99c33e927bb9672d7"
              target="_blank"
              rel="noopener noreferrer"
              class="btn btn-primary"
            >
              Add Board Brief to Trello <span aria-hidden="true">→</span>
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

  <div id="installModal" class="modal-backdrop" role="dialog" aria-modal="true" aria-labelledby="modalTitle">
    <div class="card modal-box">
      <button type="button" id="closeModalBtn" class="modal-close" aria-label="Close Modal">✕</button>
      <div style="display:flex;align-items:center;gap:12px;">
        <svg width="36" height="42" viewBox="0 0 40 48" fill="none" aria-hidden="true">
          <rect width="40" height="48" rx="8" fill="#e5b55c" />
          <rect x="8" y="12" width="24" height="4.5" rx="2.25" fill="#1e1608" />
          <rect x="8" y="22" width="24" height="4.5" rx="2.25" fill="#1e1608" />
          <rect x="8" y="32" width="15" height="4.5" rx="2.25" fill="#1e1608" />
        </svg>
        <div>
          <h3 id="modalTitle" style="font-size:1.15rem;font-weight:700;">Quick Install Guide</h3>
          <p style="font-size:0.82rem;color:var(--text-slate);">Board Brief by Explified • Trello Power-Up</p>
        </div>
      </div>

      <ol class="modal-steps">
        <li>
          <span class="modal-step-badge">1</span>
          <span>Open the official Board Brief listing in the Trello Power-Up Directory.</span>
        </li>
        <li>
          <span class="modal-step-badge">2</span>
          <span>Click <strong style="color:#fff;">Add Power-Up</strong> and choose the Trello board you want to summarize.</span>
        </li>
        <li>
          <span class="modal-step-badge">3</span>
          <span>Open Board Brief from the board toolbar, review live insights, and send your first brief.</span>
        </li>
      </ol>

      <div class="modal-actions">
        <a
          href="https://trello.com/power-ups/69cd48d99c33e927bb9672d7"
          target="_blank"
          rel="noopener noreferrer"
          class="btn btn-primary"
        >
          Open Board Brief in Trello Directory →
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

  const POWER_UP_URL = "https://trello.com/power-ups/69cd48d99c33e927bb9672d7";

  /* ----------------------------------------------------------------------
         1. MOBILE MENU
         ---------------------------------------------------------------------- */
  const toastEl = root.querySelector("#toast");
  let toastTimer;
  function showToast(msg) {
    toastEl.textContent = msg;
    toastEl.classList.add("show");
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => toastEl.classList.remove("show"), 2800);
  }

  /* ----------------------------------------------------------------------
         3. QUICK INSTALL GUIDE MODAL
         ---------------------------------------------------------------------- */
  const installModal = root.querySelector("#installModal");
  const closeModalBtn = root.querySelector("#closeModalBtn");
  const copyPowerUpBtn = root.querySelector("#copyPowerUpBtn");

  root.querySelectorAll(".open-install-modal").forEach((btn) => {
    btn.addEventListener("click", () => installModal.classList.add("open"));
  });
  closeModalBtn.addEventListener("click", () =>
    installModal.classList.remove("open"),
  );
  installModal.addEventListener("click", (e) => {
    if (e.target === installModal) installModal.classList.remove("open");
  });
  document.addEventListener(
    "keydown",
    (onKey = (e) => {
      if (e.key === "Escape") installModal.classList.remove("open");
    }),
  );

  copyPowerUpBtn.addEventListener("click", () => {
    const temp = document.createElement("input");
    temp.value = POWER_UP_URL;
    document.body.appendChild(temp);
    temp.select();
    try {
      document.execCommand("copy");
      copyPowerUpBtn.textContent = "Copied!";
      showToast("Board Brief Power-Up link copied!");
      setTimeout(() => {
        copyPowerUpBtn.textContent = "Copy Power-Up Link";
      }, 2000);
    } catch (err) {
      showToast("Link: " + POWER_UP_URL);
    }
    document.body.removeChild(temp);
  });

  /* ----------------------------------------------------------------------
         4. SIMPLE SAFE MARKDOWN RENDERER
         ---------------------------------------------------------------------- */
  function renderMarkdown(md) {
    const escaped = md
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;");

    const lines = escaped.split("\n");
    let html = "";
    let inList = false;

    lines.forEach((rawLine) => {
      const line = rawLine.trim();
      const bolded = line.replace(/\*\*(.+?)\*\*/g, "<strong>$1</strong>");

      if (bolded.startsWith("### ")) {
        if (inList) {
          html += "</ul>";
          inList = false;
        }
        html += `<h3>${bolded.slice(4)}</h3>`;
      } else if (bolded.startsWith("#### ")) {
        if (inList) {
          html += "</ul>";
          inList = false;
        }
        html += `<h4>${bolded.slice(5)}</h4>`;
      } else if (bolded.startsWith("- ") || bolded.startsWith("• ")) {
        if (!inList) {
          html += "<ul>";
          inList = true;
        }
        html += `<li>${bolded.slice(2)}</li>`;
      } else if (bolded === "") {
        if (inList) {
          html += "</ul>";
          inList = false;
        }
      } else {
        if (inList) {
          html += "</ul>";
          inList = false;
        }
        html += `<p style="margin-bottom:6px;">${bolded}</p>`;
      }
    });
    if (inList) html += "</ul>";
    return html || '<p style="color:#64748b;">Nothing written yet.</p>';
  }

  /* ----------------------------------------------------------------------
         5. INTERACTIVE BOARD BRIEF LIVE DEMO
         ---------------------------------------------------------------------- */
  const statTilesData = [
    { label: "Total Cards", val: 12, hint: "every open card", tone: "" },
    { label: "Completed", val: 1, hint: "marked done", tone: "good" },
    { label: "In Progress", val: 0, hint: "actively worked", tone: "" },
    { label: "Blocked", val: 0, hint: "flagged by list/label", tone: "" },
    { label: "Overdue", val: 7, hint: "past due date", tone: "warn" },
    { label: "Due Today", val: 0, hint: "due right now", tone: "" },
    { label: "Unassigned", val: 5, hint: "nobody on them", tone: "warn" },
    { label: "No Due Date", val: 4, hint: "missing deadline", tone: "warn" },
  ];

  const statsGrid = root.querySelector("#statsGrid");
  const briefTitleInput = root.querySelector("#briefTitleInput");
  const briefMarkdown = root.querySelector("#briefMarkdown");
  const briefPreview = root.querySelector("#briefPreview");
  const btnWriteMode = root.querySelector("#btnWriteMode");
  const btnPreviewMode = root.querySelector("#btnPreviewMode");

  function insertIntoDraft(snippet) {
    const current = briefMarkdown.value.trimEnd();
    briefMarkdown.value = current ? current + "\n" + snippet : snippet;
    if (briefPreview.style.display !== "none") {
      briefPreview.innerHTML = renderMarkdown(briefMarkdown.value);
    }
  }

  // Render 8 clickable stat tiles
  statTilesData.forEach((stat) => {
    const btn = document.createElement("button");
    btn.type = "button";
    btn.className = "stat-tile";
    btn.innerHTML = `
          <div class="stat-tile-top">
            <span class="stat-tile-label">${stat.label}</span>
            <span class="stat-tile-plus">+ Insert</span>
          </div>
          <div class="stat-tile-val ${stat.tone}">${stat.val}</div>
          <div class="stat-tile-hint">${stat.hint}</div>
        `;
    btn.addEventListener("click", () => {
      insertIntoDraft(`- **${stat.label}:** ${stat.val} (${stat.hint})`);
      btn.classList.add("flashed");
      showToast(`Inserted "${stat.label}: ${stat.val}" into draft`);
      setTimeout(() => btn.classList.remove("flashed"), 450);
    });
    statsGrid.appendChild(btn);
  });

  // Attention pills click-to-insert
  root.querySelectorAll(".attn-pill").forEach((pill) => {
    pill.addEventListener("click", () => {
      insertIntoDraft(pill.dataset.insert);
      showToast("Inserted attention alert into draft");
    });
  });

  // Insert All Insights
  root.querySelector("#btnInsertAll").addEventListener("click", () => {
    briefMarkdown.value = [
      "### Board Insights — Product Sprint",
      "#### Overview",
      "- **Total Cards:** 12",
      "- **Completed:** 1",
      "- **In Progress:** 0",
      "- **Blocked:** 0",
      "#### Timing",
      "- **Overdue:** 7",
      "- **Due Today:** 0",
      "- **No Due Date:** 4",
      "#### Ownership",
      "- **Unassigned:** 5",
    ].join("\n");
    if (briefPreview.style.display !== "none") {
      briefPreview.innerHTML = renderMarkdown(briefMarkdown.value);
    }
    showToast("Inserted full Overview, Timing & Ownership report!");
  });

  // Write / Preview toggle
  btnWriteMode.addEventListener("click", () => {
    btnWriteMode.classList.add("active");
    btnPreviewMode.classList.remove("active");
    briefMarkdown.style.display = "block";
    briefPreview.style.display = "none";
  });
  btnPreviewMode.addEventListener("click", () => {
    btnPreviewMode.classList.add("active");
    btnWriteMode.classList.remove("active");
    briefPreview.innerHTML = renderMarkdown(briefMarkdown.value);
    briefMarkdown.style.display = "none";
    briefPreview.style.display = "block";
  });

  // Recipient selector pills
  root.querySelectorAll(".recipient-pill").forEach((pill) => {
    pill.addEventListener("click", () => {
      pill.classList.toggle("selected");
    });
  });

  function getSelectedRecipients() {
    const selected = Array.from(
      root.querySelectorAll(".recipient-pill.selected"),
    ).map((p) => p.dataset.recipient);
    return selected.length ? selected.join(", ") : "Entire Board";
  }

  // Inbox State
  const inboxBriefs = [
    {
      id: 1,
      folder: "received",
      title: "Board Insights — My Trello Board",
      recipients: "Admins, Tech Leads",
      time: "Today, 09:40 AM",
      body: [
        "### Board Insights — My Trello Board",
        "#### Overview",
        "- **Total Cards:** 12",
        "- **Completed:** 1",
        "- **In Progress:** 0",
        "- **Blocked:** 0",
        "#### Timing",
        "- **Overdue:** 7",
        "- **Due Today:** 0",
        "- **No Due Date:** 4",
        "#### Ownership",
        "- **Unassigned:** 5",
      ].join("\n"),
    },
    {
      id: 2,
      folder: "sent",
      title: "Design Sprint Midweek Check-in",
      recipients: "Designers",
      time: "Yesterday, 04:15 PM",
      body: [
        "### Design Sprint Midweek Check-in",
        "#### Highlights",
        "- **Completed:** 1 card shipped to QA",
        "- **Unassigned:** 5 cards need owners before Friday standup",
        "- Please review overdue cards and add target dates.",
      ].join("\n"),
    },
  ];

  let activeInboxFolder = "received";
  let selectedBriefId = 1;

  const tabDraftEditor = root.querySelector("#tabDraftEditor");
  const tabInbox = root.querySelector("#tabInbox");
  const draftEditorView = root.querySelector("#draftEditorView");
  const inboxView = root.querySelector("#inboxView");
  const inboxCountBadge = root.querySelector("#inboxCountBadge");
  const inboxSearch = root.querySelector("#inboxSearch");
  const subtabReceived = root.querySelector("#subtabReceived");
  const subtabSent = root.querySelector("#subtabSent");
  const inboxList = root.querySelector("#inboxList");
  const inboxDetailTitle = root.querySelector("#inboxDetailTitle");
  const inboxDetailMeta = root.querySelector("#inboxDetailMeta");
  const inboxDetailBody = root.querySelector("#inboxDetailBody");

  function switchMainTab(tab) {
    if (tab === "draft") {
      tabDraftEditor.classList.add("active");
      tabInbox.classList.remove("active");
      draftEditorView.style.display = "block";
      inboxView.style.display = "none";
    } else {
      tabInbox.classList.add("active");
      tabDraftEditor.classList.remove("active");
      draftEditorView.style.display = "none";
      inboxView.style.display = "block";
      renderInbox();
    }
  }

  tabDraftEditor.addEventListener("click", () => switchMainTab("draft"));
  tabInbox.addEventListener("click", () => switchMainTab("inbox"));
  root
    .querySelector("#btnBackToDraft")
    .addEventListener("click", () => switchMainTab("draft"));

  function renderInbox() {
    inboxCountBadge.textContent = inboxBriefs.length;
    const query = inboxSearch.value.trim().toLowerCase();
    const filtered = inboxBriefs.filter(
      (b) =>
        b.folder === activeInboxFolder &&
        (b.title.toLowerCase().includes(query) ||
          b.body.toLowerCase().includes(query)),
    );

    inboxList.innerHTML = "";
    if (!filtered.length) {
      inboxList.innerHTML =
        '<div style="padding:14px;font-size:0.82rem;color:#64748b;text-align:center;">No briefs found.</div>';
      return;
    }

    if (!filtered.some((b) => b.id === selectedBriefId)) {
      selectedBriefId = filtered[0].id;
    }

    filtered.forEach((brief) => {
      const item = document.createElement("button");
      item.type = "button";
      item.className =
        "inbox-item" + (brief.id === selectedBriefId ? " active" : "");
      item.innerHTML = `
            <div class="inbox-item-title">${brief.title}</div>
            <div class="inbox-item-meta">
              <span>To: ${brief.recipients}</span>
              <span>${brief.time}</span>
            </div>
          `;
      item.addEventListener("click", () => {
        selectedBriefId = brief.id;
        renderInbox();
      });
      inboxList.appendChild(item);
    });

    const current =
      filtered.find((b) => b.id === selectedBriefId) || filtered[0];
    inboxDetailTitle.textContent = current.title;
    inboxDetailMeta.textContent = `To: ${current.recipients} • ${current.time}`;
    inboxDetailBody.innerHTML = renderMarkdown(current.body);
  }

  subtabReceived.addEventListener("click", () => {
    activeInboxFolder = "received";
    subtabReceived.classList.add("active");
    subtabSent.classList.remove("active");
    renderInbox();
  });
  subtabSent.addEventListener("click", () => {
    activeInboxFolder = "sent";
    subtabSent.classList.add("active");
    subtabReceived.classList.remove("active");
    renderInbox();
  });
  inboxSearch.addEventListener("input", renderInbox);

  root.querySelector("#btnSaveDraft").addEventListener("click", () => {
    showToast("Brief saved as draft!");
  });

  root.querySelector("#btnSendBrief").addEventListener("click", () => {
    const title = briefTitleInput.value.trim() || "Untitled Board Brief";
    const body =
      briefMarkdown.value.trim() || "### Board Brief\n- No content added.";
    const recipients = getSelectedRecipients();
    const newId = Date.now();
    inboxBriefs.unshift({
      id: newId,
      folder: "sent",
      title,
      recipients,
      time: "Just now",
      body,
    });
    activeInboxFolder = "sent";
    selectedBriefId = newId;
    subtabSent.classList.add("active");
    subtabReceived.classList.remove("active");
    switchMainTab("inbox");
    showToast(`Brief sent to ${recipients}!`);
  });

  /* ----------------------------------------------------------------------
         6. USE CASES INTERACTIVE SWITCHER
         ---------------------------------------------------------------------- */
  const useCaseData = {
    sprint: {
      tag: "PMs & Scrum Masters",
      title: "Weekly Sprint Reviews",
      sample:
        "“Click + Insert All Insights every Friday morning to generate an instant Overview, Timing, and Ownership summary—ready to share with the entire squad.”",
      desc: "Eliminate 20 minutes of manual card counting before standups and sprint retrospectives.",
    },
    agency: {
      tag: "Targeted Delivery",
      title: "Agency Client & Lead Updates",
      sample:
        "“Send high-level completion metrics to Admins and creative deadlines to Designers—without flooding everyone with irrelevant board noise.”",
      desc: "Pick exact Trello board members per brief so every stakeholder gets only what matters to them.",
    },
    unblock: {
      tag: "Attention Alerts",
      title: "Unblocking Stuck Work",
      sample:
        "“16 items need attention: 7 overdue, 5 unassigned, 4 no due date. Drop them into a brief and assign owners in seconds.”",
      desc: "Spot bottlenecks the moment they appear instead of discovering missed deadlines at the end of the sprint.",
    },
    async: {
      tag: "Searchable Archive",
      title: "Async Remote Teams",
      sample:
        "“Every weekly brief lives in a searchable Received & Sent Inbox, giving distributed teammates a clean timeline of board progress across time zones.”",
      desc: "Keep async updates structured, searchable, and permanently accessible right inside Trello.",
    },
  };

  const usecasePreview = root.querySelector("#usecasePreview");
  const usecaseTabs = root.querySelectorAll(".usecase-tab");

  function renderUseCase(key) {
    const data = useCaseData[key];
    usecasePreview.innerHTML = `
          <span class="nav-product-pill" style="margin-bottom:14px;">${data.tag}</span>
          <h3 style="font-size:1.3rem;font-weight:700;margin-bottom:6px;">${data.title}</h3>
          <div class="usecase-sample-box">${data.sample}</div>
          <p style="font-size:0.92rem;color:var(--text-slate);line-height:1.65;">${data.desc}</p>
        `;
  }

  usecaseTabs.forEach((tab) => {
    tab.addEventListener("click", () => {
      usecaseTabs.forEach((t) => {
        t.classList.remove("active");
        t.setAttribute("aria-selected", "false");
      });
      tab.classList.add("active");
      tab.setAttribute("aria-selected", "true");
      renderUseCase(tab.dataset.uc);
    });
  });
  renderUseCase("sprint");

  /* ----------------------------------------------------------------------
         7. FAQ ACCORDION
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
.bbf {
      --bg-obsidian: #040808;
      --bg-card: #091313;
      --bg-card-glass: rgba(13, 28, 28, 0.72);
      --bg-modal-dark: #0f172a;
      --bg-modal-panel: #151f32;
      --bg-modal-input: #0b1220;
      --border-subtle: rgba(45, 212, 191, 0.14);
      --border-strong: rgba(45, 212, 191, 0.36);
      --accent-teal: #2dd4bf;
      --accent-teal-dark: #14b8a6;
      --accent-amber: #f0bc5e;
      --accent-amber-deep: #eab308;
      --accent-amber-soft: rgba(240, 188, 94, 0.14);
      --text-white: #f8fafc;
      --text-slate: #94a3b8;
      --text-dim: #64748b;
      --radius-sm: 8px;
      --radius-md: 14px;
      --radius-lg: 20px;
      --radius-pill: 9999px;
      --font-sans: -apple-system, BlinkMacSystemFont, 'Inter', 'Segoe UI', Roboto, Oxygen, Ubuntu, Cantarell, sans-serif;
      --transition: 0.22s cubic-bezier(0.22, 1, 0.36, 1);
    }
.bbf *,
.bbf *::before,
.bbf *::after {
      box-sizing: border-box;
      margin: 0;
      padding: 0;
    }
.bbf {
      scroll-behavior: smooth;
      background-color: var(--bg-obsidian);
      color: var(--text-white);
      font-family: var(--font-sans);
      -webkit-font-smoothing: antialiased;
      -moz-osx-font-smoothing: grayscale;
    }
.bbf {
      background-color: var(--bg-obsidian);
      color: var(--text-white);
      line-height: 1.6;
      overflow-x: hidden;
      position: relative;
    }
.bbf .bg-grid-layer {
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
.bbf .bg-glow-top {
      position: fixed;
      top: -190px;
      left: 50%;
      transform: translateX(-50%);
      width: 980px;
      max-width: 125vw;
      height: 540px;
      background:
        radial-gradient(ellipse at 42% 40%, rgba(45, 212, 191, 0.14) 0%, rgba(20, 184, 166, 0.05) 42%, transparent 72%),
        radial-gradient(ellipse at 65% 48%, rgba(240, 188, 94, 0.09) 0%, transparent 64%);
      z-index: -1;
      pointer-events: none;
    }
.bbf a { color: inherit; text-decoration: none; }
.bbf button,
.bbf input,
.bbf textarea { font-family: inherit; color: inherit; }
.bbf .container {
      width: 100%;
      max-width: 1180px;
      margin: 0 auto;
      padding: 0 20px;
    }
.bbf section {
      padding: 88px 0;
      position: relative;
    }
.bbf .btn {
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
.bbf .btn-primary {
      background: linear-gradient(135deg, #2dd4bf 0%, #14b8a6 100%);
      color: #031312;
      box-shadow: 0 0 26px rgba(45, 212, 191, 0.34), inset 0 1px 0 rgba(255, 255, 255, 0.42);
    }
.bbf .btn-primary:hover {
      transform: translateY(-2px);
      box-shadow: 0 8px 34px rgba(45, 212, 191, 0.52), inset 0 1px 0 rgba(255, 255, 255, 0.55);
    }
.bbf .btn-amber {
      background: linear-gradient(135deg, #f0bc5e 0%, #eab308 100%);
      color: #1c1303;
      box-shadow: 0 0 22px rgba(240, 188, 94, 0.3), inset 0 1px 0 rgba(255, 255, 255, 0.45);
    }
.bbf .btn-amber:hover {
      transform: translateY(-1px);
      box-shadow: 0 6px 28px rgba(240, 188, 94, 0.48);
    }
.bbf .btn-secondary {
      background: rgba(9, 19, 19, 0.85);
      color: var(--text-white);
      border-color: var(--border-strong);
      backdrop-filter: blur(8px);
    }
.bbf .btn-secondary:hover {
      background: rgba(20, 184, 166, 0.12);
      border-color: var(--accent-teal);
      transform: translateY(-2px);
    }
.bbf .btn-ghost {
      background: transparent;
      color: var(--text-slate);
      padding: 10px 16px;
    }
.bbf .btn-ghost:hover { color: var(--accent-teal); }
.bbf .btn-sm { padding: 9px 18px; font-size: 0.86rem; }
.bbf .card {
      background: linear-gradient(180deg, var(--bg-card-glass) 0%, rgba(9, 19, 19, 0.95) 100%);
      border: 1px solid var(--border-subtle);
      border-radius: var(--radius-lg);
      backdrop-filter: blur(12px);
      transition: border-color var(--transition), transform var(--transition), box-shadow var(--transition);
    }
.bbf .card:hover {
      border-color: var(--border-strong);
      transform: translateY(-2px);
      box-shadow: 0 18px 42px -18px rgba(0, 0, 0, 0.8), 0 0 28px -10px rgba(45, 212, 191, 0.16);
    }
.bbf .eyebrow {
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
.bbf .eyebrow::before {
      content: '';
      width: 24px;
      height: 1.5px;
      background: var(--accent-teal);
    }
.bbf .section-title {
      font-size: clamp(2rem, 4vw, 2.85rem);
      font-weight: 800;
      letter-spacing: -0.03em;
      line-height: 1.12;
      margin-bottom: 14px;
    }
.bbf .section-title .muted { color: var(--text-slate); }
.bbf .section-subtitle {
      color: var(--text-slate);
      font-size: 1.04rem;
      max-width: 660px;
    }
.bbf .hamburger {
      display: none;
      background: rgba(9, 19, 19, 0.9);
      border: 1px solid var(--border-subtle);
      border-radius: 10px;
      width: 42px;
      height: 42px;
      align-items: center;
      justify-content: center;
      cursor: pointer;
    }
.bbf .hero {
      padding: 72px 0 48px;
      text-align: center;
    }
.bbf .hero-badge {
      display: inline-flex;
      align-items: center;
      gap: 10px;
      padding: 7px 16px 7px 10px;
      border-radius: var(--radius-pill);
      background: rgba(9, 19, 19, 0.92);
      border: 1px solid var(--border-strong);
      font-size: 0.84rem;
      font-weight: 500;
      color: #cbd5e1;
      margin-bottom: 28px;
      box-shadow: 0 0 26px rgba(45, 212, 191, 0.12);
    }
.bbf .hero-title {
      font-size: clamp(2.45rem, 5.6vw, 4.25rem);
      font-weight: 800;
      line-height: 1.09;
      letter-spacing: -0.035em;
      max-width: 920px;
      margin: 0 auto 22px;
    }
.bbf .hero-title .slate {
      color: var(--text-slate);
    }
.bbf .hero-title .highlight {
      color: var(--text-white);
      position: relative;
      display: inline-block;
    }
.bbf .hero-title .highlight::after {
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
.bbf .hero-subtitle {
      font-size: clamp(1rem, 1.5vw, 1.15rem);
      color: var(--text-slate);
      max-width: 720px;
      margin: 0 auto 34px;
      line-height: 1.65;
    }
.bbf .hero-ctas {
      display: flex;
      flex-wrap: wrap;
      align-items: center;
      justify-content: center;
      gap: 14px;
      margin-bottom: 34px;
    }
.bbf .trust-strip {
      display: flex;
      flex-wrap: wrap;
      align-items: center;
      justify-content: center;
      gap: 10px 18px;
      font-size: 0.74rem;
      font-weight: 700;
      letter-spacing: 0.12em;
      text-transform: uppercase;
      color: var(--text-dim);
    }
.bbf .trust-dot {
      width: 4px;
      height: 4px;
      border-radius: 50%;
      background: rgba(240, 188, 94, 0.55);
    }
.bbf .demo-shell {
      margin-top: 34px;
      border-radius: 22px;
      border: 1px solid rgba(240, 188, 94, 0.28);
      background: linear-gradient(180deg, #111b2e 0%, #0b1220 100%);
      box-shadow: 0 32px 90px -20px rgba(0, 0, 0, 0.88), 0 0 60px -18px rgba(240, 188, 94, 0.16);
      overflow: hidden;
    }
.bbf .demo-topbar {
      display: flex;
      align-items: center;
      justify-content: space-between;
      padding: 15px 22px;
      background: rgba(8, 13, 24, 0.82);
      border-bottom: 1px solid rgba(255, 255, 255, 0.08);
      gap: 14px;
      flex-wrap: wrap;
    }
.bbf .demo-brand {
      display: flex;
      align-items: center;
      gap: 12px;
    }
.bbf .demo-brand-title {
      font-size: 0.96rem;
      font-weight: 700;
      color: #f8fafc;
      line-height: 1.2;
    }
.bbf .demo-brand-sub {
      font-size: 0.76rem;
      color: #94a3b8;
    }
.bbf .demo-view-tabs {
      display: inline-flex;
      background: rgba(15, 23, 42, 0.95);
      border: 1px solid rgba(255, 255, 255, 0.1);
      border-radius: var(--radius-pill);
      padding: 4px;
      gap: 4px;
    }
.bbf .demo-tab-btn {
      border: none;
      background: transparent;
      color: #94a3b8;
      font-size: 0.82rem;
      font-weight: 600;
      padding: 7px 16px;
      border-radius: var(--radius-pill);
      cursor: pointer;
      transition: all var(--transition);
    }
.bbf .demo-tab-btn.active {
      background: rgba(240, 188, 94, 0.18);
      color: #fde68a;
      box-shadow: inset 0 0 0 1px rgba(240, 188, 94, 0.42);
    }
.bbf .demo-body {
      padding: 22px;
    }
.bbf .attention-banner {
      display: flex;
      align-items: center;
      justify-content: space-between;
      flex-wrap: wrap;
      gap: 12px;
      padding: 12px 16px;
      border-radius: 12px;
      background: rgba(240, 188, 94, 0.1);
      border: 1px solid rgba(240, 188, 94, 0.32);
      margin-bottom: 18px;
    }
.bbf .attention-title {
      display: inline-flex;
      align-items: center;
      gap: 8px;
      font-size: 0.86rem;
      font-weight: 700;
      color: #fde68a;
    }
.bbf .attention-pills {
      display: flex;
      flex-wrap: wrap;
      gap: 8px;
    }
.bbf .attn-pill {
      border: 1px solid rgba(240, 188, 94, 0.35);
      background: rgba(240, 188, 94, 0.14);
      color: #fef3c7;
      font-size: 0.75rem;
      font-weight: 600;
      padding: 5px 11px;
      border-radius: var(--radius-pill);
      cursor: pointer;
      transition: all 0.18s ease;
    }
.bbf .attn-pill:hover {
      background: rgba(240, 188, 94, 0.28);
      transform: translateY(-1px);
    }
.bbf .stats-grid {
      display: grid;
      grid-template-columns: repeat(4, 1fr);
      gap: 12px;
      margin-bottom: 22px;
    }
.bbf .stat-tile {
      text-align: left;
      padding: 13px 14px;
      border-radius: 12px;
      background: rgba(21, 31, 50, 0.92);
      border: 1px solid rgba(255, 255, 255, 0.08);
      cursor: pointer;
      transition: transform 0.16s ease, border-color 0.16s ease, background 0.16s ease, box-shadow 0.16s ease;
      position: relative;
      overflow: hidden;
    }
.bbf .stat-tile:hover {
      border-color: rgba(240, 188, 94, 0.5);
      background: rgba(30, 41, 66, 0.96);
      transform: translateY(-2px);
    }
.bbf .stat-tile.flashed {
      border-color: var(--accent-teal);
      box-shadow: 0 0 18px rgba(45, 212, 191, 0.35);
    }
.bbf .stat-tile-top {
      display: flex;
      align-items: center;
      justify-content: space-between;
      margin-bottom: 4px;
    }
.bbf .stat-tile-label {
      font-size: 0.76rem;
      font-weight: 600;
      color: #94a3b8;
    }
.bbf .stat-tile-plus {
      font-size: 0.7rem;
      font-weight: 700;
      color: var(--accent-amber);
      opacity: 0.8;
    }
.bbf .stat-tile-val {
      font-size: 1.55rem;
      font-weight: 800;
      color: #f8fafc;
      line-height: 1.1;
    }
.bbf .stat-tile-val.warn { color: #fbbf24; }
.bbf .stat-tile-val.good { color: #34d399; }
.bbf .stat-tile-hint {
      font-size: 0.69rem;
      color: #64748b;
      margin-top: 3px;
    }
.bbf .composer-box {
      background: rgba(15, 23, 42, 0.85);
      border: 1px solid rgba(255, 255, 255, 0.09);
      border-radius: 14px;
      padding: 18px;
    }
.bbf .composer-toolbar {
      display: flex;
      align-items: center;
      justify-content: space-between;
      flex-wrap: wrap;
      gap: 10px;
      margin-bottom: 14px;
    }
.bbf .mode-switch {
      display: inline-flex;
      background: #0b1220;
      border: 1px solid rgba(255, 255, 255, 0.08);
      border-radius: 8px;
      padding: 3px;
      gap: 3px;
    }
.bbf .mode-btn {
      border: none;
      background: transparent;
      color: #94a3b8;
      font-size: 0.78rem;
      font-weight: 600;
      padding: 5px 12px;
      border-radius: 6px;
      cursor: pointer;
    }
.bbf .mode-btn.active {
      background: rgba(45, 212, 191, 0.16);
      color: #5eead4;
    }
.bbf .insert-all-btn {
      border: 1px solid rgba(240, 188, 94, 0.36);
      background: rgba(240, 188, 94, 0.12);
      color: #fde68a;
      font-size: 0.78rem;
      font-weight: 600;
      padding: 6px 13px;
      border-radius: 8px;
      cursor: pointer;
      transition: all 0.18s ease;
    }
.bbf .insert-all-btn:hover {
      background: rgba(240, 188, 94, 0.24);
    }
.bbf .composer-input {
      width: 100%;
      background: var(--bg-modal-input);
      border: 1px solid rgba(255, 255, 255, 0.1);
      border-radius: 10px;
      padding: 10px 14px;
      font-size: 0.92rem;
      font-weight: 600;
      color: #f8fafc;
      margin-bottom: 10px;
      outline: none;
    }
.bbf .composer-input:focus,
.bbf .composer-textarea:focus {
      border-color: var(--accent-amber);
      box-shadow: 0 0 0 3px rgba(240, 188, 94, 0.15);
    }
.bbf .composer-textarea {
      width: 100%;
      min-height: 156px;
      background: var(--bg-modal-input);
      border: 1px solid rgba(255, 255, 255, 0.1);
      border-radius: 10px;
      padding: 12px 14px;
      font-size: 0.88rem;
      line-height: 1.6;
      color: #e2e8f0;
      resize: vertical;
      outline: none;
      font-family: ui-monospace, SFMono-Regular, Menlo, Monaco, Consolas, monospace;
    }
.bbf .md-preview {
      min-height: 156px;
      background: var(--bg-modal-input);
      border: 1px solid rgba(255, 255, 255, 0.1);
      border-radius: 10px;
      padding: 14px 18px;
      font-size: 0.9rem;
      color: #e2e8f0;
      line-height: 1.65;
    }
.bbf .md-preview h3 { font-size: 1.05rem; color: #f8fafc; margin: 10px 0 6px; }
.bbf .md-preview h4 { font-size: 0.92rem; color: #fde68a; margin: 10px 0 4px; }
.bbf .md-preview ul { padding-left: 18px; margin: 4px 0 8px; }
.bbf .md-preview li { margin-bottom: 3px; }
.bbf .md-preview strong { color: #ffffff; }
.bbf .composer-footer {
      display: flex;
      align-items: center;
      justify-content: space-between;
      flex-wrap: wrap;
      gap: 14px;
      margin-top: 14px;
      padding-top: 14px;
      border-top: 1px solid rgba(255, 255, 255, 0.08);
    }
.bbf .recipient-row {
      display: flex;
      align-items: center;
      flex-wrap: wrap;
      gap: 8px;
    }
.bbf .recipient-label {
      font-size: 0.76rem;
      font-weight: 600;
      color: #94a3b8;
      margin-right: 4px;
    }
.bbf .recipient-pill {
      border: 1px solid rgba(255, 255, 255, 0.12);
      background: rgba(255, 255, 255, 0.04);
      color: #cbd5e1;
      font-size: 0.76rem;
      font-weight: 600;
      padding: 5px 11px;
      border-radius: var(--radius-pill);
      cursor: pointer;
      transition: all 0.18s ease;
    }
.bbf .recipient-pill.selected {
      background: rgba(45, 212, 191, 0.16);
      border-color: var(--accent-teal);
      color: #5eead4;
    }
.bbf .composer-actions {
      display: flex;
      align-items: center;
      gap: 10px;
      flex-wrap: wrap;
    }
.bbf .inbox-grid {
      display: grid;
      grid-template-columns: 0.9fr 1.3fr;
      gap: 18px;
      min-height: 380px;
    }
.bbf .inbox-sidebar {
      background: rgba(15, 23, 42, 0.85);
      border: 1px solid rgba(255, 255, 255, 0.08);
      border-radius: 14px;
      padding: 14px;
      display: flex;
      flex-direction: column;
      gap: 12px;
    }
.bbf .inbox-search {
      width: 100%;
      background: var(--bg-modal-input);
      border: 1px solid rgba(255, 255, 255, 0.1);
      border-radius: 8px;
      padding: 8px 12px;
      font-size: 0.84rem;
      color: #f8fafc;
      outline: none;
    }
.bbf .inbox-search:focus { border-color: var(--accent-teal); }
.bbf .inbox-subtabs {
      display: grid;
      grid-template-columns: 1fr 1fr;
      gap: 6px;
    }
.bbf .inbox-subtab {
      border: 1px solid rgba(255, 255, 255, 0.08);
      background: rgba(255, 255, 255, 0.03);
      color: #94a3b8;
      font-size: 0.78rem;
      font-weight: 600;
      padding: 7px 10px;
      border-radius: 8px;
      cursor: pointer;
    }
.bbf .inbox-subtab.active {
      background: rgba(240, 188, 94, 0.16);
      border-color: rgba(240, 188, 94, 0.42);
      color: #fde68a;
    }
.bbf .inbox-list {
      display: flex;
      flex-direction: column;
      gap: 8px;
      max-height: 290px;
      overflow-y: auto;
    }
.bbf .inbox-item {
      text-align: left;
      padding: 11px 12px;
      border-radius: 10px;
      background: rgba(255, 255, 255, 0.03);
      border: 1px solid rgba(255, 255, 255, 0.06);
      cursor: pointer;
      transition: all 0.18s ease;
    }
.bbf .inbox-item:hover { border-color: rgba(240, 188, 94, 0.35); }
.bbf .inbox-item.active {
      background: rgba(45, 212, 191, 0.1);
      border-color: var(--accent-teal);
    }
.bbf .inbox-item-title {
      font-size: 0.85rem;
      font-weight: 700;
      color: #f8fafc;
      margin-bottom: 4px;
    }
.bbf .inbox-item-meta {
      display: flex;
      justify-content: space-between;
      font-size: 0.72rem;
      color: #94a3b8;
      gap: 8px;
    }
.bbf .inbox-detail {
      background: rgba(15, 23, 42, 0.85);
      border: 1px solid rgba(255, 255, 255, 0.08);
      border-radius: 14px;
      padding: 20px;
      display: flex;
      flex-direction: column;
      justify-content: space-between;
      gap: 16px;
    }
.bbf .demo-bottom-cta {
      margin-top: 22px;
      display: flex;
      align-items: center;
      justify-content: space-between;
      gap: 14px;
      flex-wrap: wrap;
      padding: 16px 22px;
      border-radius: var(--radius-md);
      background: rgba(9, 19, 19, 0.84);
      border: 1px solid var(--border-subtle);
    }
.bbf .bento-grid {
      display: grid;
      grid-template-columns: repeat(12, 1fr);
      gap: 20px;
      margin-top: 40px;
    }
.bbf .bento-card {
      padding: 28px;
      display: flex;
      flex-direction: column;
      justify-content: space-between;
      gap: 16px;
    }
.bbf .span-7 { grid-column: span 7; }
.bbf .span-5 { grid-column: span 5; }
.bbf .span-6 { grid-column: span 6; }
.bbf .span-8 { grid-column: span 8; }
.bbf .span-4 { grid-column: span 4; }
.bbf .feature-icon {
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
.bbf .feature-icon.amber {
      background: rgba(240, 188, 94, 0.12);
      border-color: rgba(240, 188, 94, 0.34);
      color: var(--accent-amber);
    }
.bbf .bento-card h3 {
      font-size: 1.22rem;
      font-weight: 700;
      margin-bottom: 8px;
    }
.bbf .bento-card p {
      font-size: 0.93rem;
      color: var(--text-slate);
      line-height: 1.6;
    }
.bbf .mini-stats-strip {
      display: grid;
      grid-template-columns: repeat(4, 1fr);
      gap: 8px;
    }
.bbf .mini-stat {
      padding: 10px;
      border-radius: 10px;
      background: rgba(4, 8, 8, 0.72);
      border: 1px solid rgba(255, 255, 255, 0.08);
      font-size: 0.72rem;
      color: #94a3b8;
    }
.bbf .mini-stat strong {
      display: block;
      font-size: 1.1rem;
      color: #f8fafc;
      margin-top: 2px;
    }
.bbf .steps-grid {
      display: grid;
      grid-template-columns: repeat(3, 1fr);
      gap: 18px;
      margin-top: 40px;
    }
.bbf .step-card { padding: 24px; }
.bbf .step-num {
      font-size: 1.85rem;
      font-weight: 800;
      color: rgba(240, 188, 94, 0.42);
      line-height: 1;
      margin-bottom: 12px;
    }
.bbf .step-card h3 {
      font-size: 1.04rem;
      font-weight: 700;
      margin-bottom: 6px;
    }
.bbf .step-card p { font-size: 0.88rem; color: var(--text-slate); }
.bbf .inline-link {
      color: var(--accent-teal);
      text-decoration: underline;
      text-underline-offset: 3px;
    }
.bbf .usecase-layout {
      display: grid;
      grid-template-columns: 0.95fr 1.05fr;
      gap: 24px;
      margin-top: 36px;
      align-items: start;
    }
.bbf .usecase-tabs {
      display: flex;
      flex-direction: column;
      gap: 10px;
    }
.bbf .usecase-tab {
      text-align: left;
      padding: 16px 20px;
      border-radius: var(--radius-md);
      background: rgba(9, 19, 19, 0.84);
      border: 1px solid var(--border-subtle);
      color: var(--text-slate);
      font-size: 0.95rem;
      font-weight: 600;
      cursor: pointer;
      transition: all var(--transition);
      display: flex;
      align-items: center;
      justify-content: space-between;
      gap: 12px;
    }
.bbf .usecase-tab:hover { border-color: var(--border-strong); color: var(--text-white); }
.bbf .usecase-tab.active {
      background: rgba(240, 188, 94, 0.12);
      border-color: var(--accent-amber);
      color: var(--text-white);
      box-shadow: 0 0 24px -8px rgba(240, 188, 94, 0.35);
    }
.bbf .usecase-preview { padding: 28px; }
.bbf .usecase-sample-box {
      margin: 16px 0;
      padding: 16px 18px;
      border-radius: 12px;
      background: #0b1220;
      border: 1px solid rgba(240, 188, 94, 0.28);
      font-size: 0.9rem;
      color: #e2e8f0;
      line-height: 1.65;
    }
.bbf .faq-list {
      max-width: 820px;
      margin: 36px auto 0;
      display: flex;
      flex-direction: column;
      gap: 12px;
    }
.bbf .faq-item {
      border-radius: var(--radius-md);
      background: var(--bg-card);
      border: 1px solid var(--border-subtle);
      overflow: hidden;
      transition: border-color var(--transition);
    }
.bbf .faq-item.open { border-color: var(--border-strong); }
.bbf .faq-question {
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
.bbf .faq-icon {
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
.bbf .faq-item.open .faq-icon { transform: rotate(45deg); }
.bbf .faq-answer {
      max-height: 0;
      overflow: hidden;
      transition: max-height 0.28s ease;
    }
.bbf .faq-answer-inner {
      padding: 0 22px 20px;
      font-size: 0.93rem;
      color: var(--text-slate);
      line-height: 1.65;
    }
.bbf .cta-banner {
      padding: 58px 32px;
      text-align: center;
      border-radius: 26px;
      background:
        radial-gradient(ellipse 70% 80% at 50% 0%, rgba(240, 188, 94, 0.16), transparent 70%),
        linear-gradient(180deg, rgba(11, 24, 24, 0.95) 0%, rgba(6, 13, 13, 0.98) 100%);
      border: 1px solid rgba(45, 212, 191, 0.3);
      box-shadow: 0 24px 70px -20px rgba(0, 0, 0, 0.82), 0 0 50px -15px rgba(45, 212, 191, 0.16);
    }
.bbf .cta-banner h2 {
      font-size: clamp(1.9rem, 4vw, 2.85rem);
      font-weight: 800;
      letter-spacing: -0.03em;
      margin-bottom: 14px;
    }
.bbf .cta-banner p {
      color: var(--text-slate);
      max-width: 580px;
      margin: 0 auto 28px;
      font-size: 1.02rem;
    }
.bbf .modal-backdrop {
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
.bbf .modal-backdrop.open { display: flex; }
.bbf .modal-box {
      width: 100%;
      max-width: 460px;
      padding: 28px;
      position: relative;
      box-shadow: 0 30px 80px rgba(0, 0, 0, 0.85), 0 0 40px rgba(240, 188, 94, 0.15);
    }
.bbf .modal-close {
      position: absolute;
      top: 16px;
      right: 16px;
      width: 34px;
      height: 34px;
      border-radius: 50%;
      border: 1px solid var(--border-subtle);
      background: rgba(255, 255, 255, 0.04);
      color: var(--text-slate);
      cursor: pointer;
      display: inline-flex;
      align-items: center;
      justify-content: center;
    }
.bbf .modal-close:hover { color: var(--text-white); border-color: var(--accent-teal); }
.bbf .modal-steps {
      list-style: none;
      display: flex;
      flex-direction: column;
      gap: 14px;
      margin: 22px 0 24px;
    }
.bbf .modal-steps li {
      display: flex;
      align-items: flex-start;
      gap: 12px;
      font-size: 0.92rem;
      color: #cbd5e1;
    }
.bbf .modal-step-badge {
      width: 24px;
      height: 24px;
      border-radius: 50%;
      background: rgba(240, 188, 94, 0.18);
      color: var(--accent-amber);
      font-size: 0.76rem;
      font-weight: 800;
      display: inline-flex;
      align-items: center;
      justify-content: center;
      flex-shrink: 0;
      margin-top: 2px;
    }
.bbf .modal-actions { display: flex; flex-direction: column; gap: 10px; }
.bbf .toast {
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
.bbf .toast.show { opacity: 1; transform: translateY(0); }
@media (max-width: 960px) {
.bbf .hamburger { display: inline-flex; }
.bbf .stats-grid { grid-template-columns: repeat(2, 1fr); }
.bbf .inbox-grid,
.bbf .usecase-layout { grid-template-columns: 1fr; }
.bbf .span-7,
.bbf .span-5,
.bbf .span-6,
.bbf .span-8,
.bbf .span-4 { grid-column: span 12; }
.bbf .steps-grid { grid-template-columns: repeat(2, 1fr); }
.bbf .mini-stats-strip { grid-template-columns: repeat(2, 1fr); }
}
@media (max-width: 600px) {
.bbf section { padding: 64px 0; }
.bbf .steps-grid { grid-template-columns: 1fr; }
.bbf .hero-ctas .btn { width: 100%; }
}
.bbf .bg-grid-layer, .bbf .bg-glow-top { display:none }
html:has(.bbf) { scroll-behavior:smooth }
.bbf { overflow-x:clip }
.bbf .page-stage { position:relative; isolation:isolate; clip-path:inset(0); background:var(--bg-obsidian) }
.bbf .hero { padding-top:144px }
.bbf section[id] { scroll-margin-top:96px }
.bbf .modal-backdrop, .bbf .toast { z-index:10000 }
`;
