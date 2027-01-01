import React, { useEffect, useRef } from "react";

/* Ported from commentai_by_explified_trello_power_up_landing_page.html. The markup and script are the original ones;
   all CSS is scoped under .cai. Navbar and Footer come from LandingLayout. */
export default function CommentAILanding() {
  const host = useRef(null);

  useEffect(() => {
    document.title =
      "commentAI by Explified — AI Comments, Descriptions & Subtasks for Trello";
    let meta = document.querySelector('meta[name="description"]');
    if (!meta) {
      meta = document.createElement("meta");
      meta.name = "description";
      document.head.appendChild(meta);
    }
    meta.content =
      "commentAI by Explified — AI Comments, Descriptions & Subtasks for Trello";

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
    <div className="cai">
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
      <linearGradient id="expGrad1" x1="0" y1="0" x2="1" y2="1">
        <stop offset="0%" stop-color="#22d3c5" />
        <stop offset="100%" stop-color="#0d9488" />
      </linearGradient>
      <linearGradient id="caiBubbleGrad" x1="0" y1="0" x2="1" y2="1">
        <stop offset="0%" stop-color="#38bdf8" />
        <stop offset="100%" stop-color="#0284c7" />
      </linearGradient>
    </defs>
  </svg>

  <!-- ========================================================================
       1. STICKY GLASS NAVBAR
       ======================================================================== -->
  

  <main>
    <!-- ======================================================================
         2. HERO SECTION
         ====================================================================== -->
    <section class="hero">
      <div class="float-pill fp-1">Developer tools</div>
      <div class="float-pill fp-2">IT &amp; project management</div>
      <div class="float-pill fp-3">Gemini API</div>
      <div class="float-pill fp-4">Screenshot Context</div>

      <div class="container">
        <div class="hero-eyebrow-pill">
          <span class="dot"></span>
          <span>Trello Power-Up · Made by Explified · 100+ installs</span>
        </div>

        <h1 class="hero-title">
          <span class="muted">Turn rough Trello ideas into</span><br />
          <span class="grad-underline">structured updates.</span>
        </h1>

        <p class="hero-sub">
          Comment AI brings artificial intelligence directly into your Trello cards. Generate polished comments, refine task descriptions, attach screenshots for visual context, and break work into actionable subtasks — without leaving your board.
        </p>

        <div class="hero-actions">
          <a
            href="https://trello.com/power-ups/69aeca46657d2e50febb8cdd"
            target="_blank"
            rel="noopener noreferrer"
            class="btn btn-primary"
          >
            Add commentAI to Trello <span aria-hidden="true">→</span>
          </a>
          <a href="#demo" class="btn btn-secondary">Try Live Demo</a>
          <button type="button" class="btn-link" id="openInstallHero">Quick Install Guide</button>
        </div>

        <div class="trust-strip">
          <span>BYO Gemini API Key</span>
          <span class="sep">·</span>
          <span>Visual Screenshot Context</span>
          <span class="sep">·</span>
          <span>1-Click Card Insert</span>
          <span class="sep">·</span>
          <span>No App Switching</span>
        </div>

        <!-- Hero Card Transformation Preview -->
        <div class="hero-preview" aria-label="commentAI Rough Idea to Structured Update Preview">
          <div class="hp-grid">
            <div class="hp-box">
              <div class="hp-label">Rough 1-Line Note</div>
              <p style="font-size:0.9rem;color:#cbd5e1;font-style:italic;">
                "build auth api for web app, make sure login &amp; reset work"
              </p>
              <div style="margin-top:10px;display:flex;gap:6px;flex-wrap:wrap;">
                <span style="font-size:0.68rem;padding:2px 7px;border-radius:5px;background:rgba(56,189,248,0.12);color:#7dd3fc;">+ dashboard-ui.png</span>
              </div>
            </div>

            <div class="hp-arrow" aria-hidden="true">→</div>

            <div class="hp-box ai-out">
              <div class="hp-label">
                <svg width="14" height="14" viewBox="0 0 36 36" fill="none" aria-hidden="true">
                  <path d="M7 10C7 7.8 8.8 6 11 6H25C27.2 6 29 7.8 29 10V21C29 23.2 27.2 25 25 25H15L9 30V25H11C8.8 25 7 23.2 7 21V10Z" fill="url(#caiBubbleGrad)" />
                </svg>
                commentAI Output
              </div>
              <div style="font-size:0.84rem;color:#e2e8f0;line-height:1.55;">
                <strong>Task: Implement Web App Auth Flow</strong><br />
                • Add JWT login, logout, and refresh endpoints<br />
                • Build password-reset email &amp; token verification<br />
                • Align error states with attached UI screenshot
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>

    <!-- ======================================================================
         3. INTERACTIVE COMMENT AI TRELLO CARD DEMO (#demo)
         ====================================================================== -->
    <section class="section" id="demo">
      <div class="container">
        <div class="eyebrow">Interactive Card Demo</div>
        <h2 class="section-title">Try commentAI <span class="muted">inside a live Trello card.</span></h2>
        <p class="section-sub">
          Switch cards, pick a Quick Action, attach a sample wireframe (or upload your own image), edit the prompt, and click <strong>Ask Comment AI</strong> to insert directly into Comments or Description.
        </p>

        <div class="card-switcher" role="tablist" aria-label="Choose Sample Trello Card">
          <button type="button" class="switch-pill active" data-card="monday">monday (UI Review)</button>
          <button type="button" class="switch-pill" data-card="auth">Build Auth API</button>
          <button type="button" class="switch-pill" data-card="q4">Q4 Launch Brief</button>
        </div>

        <div class="trello-modal">
          <div class="tm-topbar">
            <div class="tm-title-group">
              <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="#94a3b8" stroke-width="2"><rect x="3" y="4" width="18" height="16" rx="2"/><line x1="7" y1="8" x2="17" y2="8"/><line x1="7" y1="12" x2="13" y2="12"/></svg>
              <span class="tm-card-title" id="demoCardTitle">monday</span>
              <span class="tm-list-pill" id="demoCardList">In Review</span>
              <span id="demoCardLabels" style="display:inline-flex;gap:5px;flex-wrap:wrap;"></span>
            </div>

            <div class="tm-top-right">
              <div class="avatar-stack" aria-label="Assigned Members">
                <span class="avatar" style="background:#0d9488;">NM</span>
                <span class="avatar" style="background:#0284c7;">AM</span>
                <span class="avatar" style="background:#7c3aed;">SM</span>
              </div>
              <button type="button" class="btn btn-secondary btn-sm" id="resetCardBtn" style="padding:5px 12px;font-size:0.76rem;">Reset Card</button>
            </div>
          </div>

          <div class="tm-grid">
            <!-- LEFT COLUMN -->
            <div class="tm-left">
              <!-- Description -->
              <div>
                <div class="tm-section-head">
                  <span>Description</span>
                  <button type="button" class="undo-link" id="undoDescBtn" style="display:none;">Undo last insert</button>
                </div>
                <textarea id="demoDescBox" class="desc-box" aria-label="Card Description"></textarea>
              </div>

              <!-- Embedded commentAI Panel -->
              <div class="ai-panel">
                <div class="ai-panel-head">
                  <div style="display:inline-flex;align-items:center;gap:8px;font-weight:700;font-size:0.95rem;">
                    <svg width="20" height="20" viewBox="0 0 36 36" fill="none" aria-hidden="true">
                      <path d="M7 10C7 7.8 8.8 6 11 6H25C27.2 6 29 7.8 29 10V21C29 23.2 27.2 25 25 25H15L9 30V25H11C8.8 25 7 23.2 7 21V10Z" fill="url(#caiBubbleGrad)" />
                      <circle cx="13.5" cy="15.5" r="1.9" fill="#ffffff" />
                      <circle cx="18" cy="15.5" r="1.9" fill="#e0f2fe" />
                      <circle cx="22.5" cy="15.5" r="1.9" fill="#ffffff" />
                      <path d="M29 2L30 4.6L32.6 5.6L30 6.6L29 9.2L28 6.6L25.4 5.6L28 4.6L29 2Z" fill="#7dd3fc" />
                    </svg>
                    <span>commentAI</span>
                  </div>
                  <button type="button" class="key-badge" id="openApiKeyModal">
                    <span>●</span>
                    <span id="keyBadgeText">Gemini Key: Connected</span>
                  </button>
                </div>

                <!-- Quick Actions -->
                <div class="quick-actions">
                  <button type="button" class="qa-btn active" data-qa="suggest">Suggest improvements</button>
                  <button type="button" class="qa-btn" data-qa="subtasks">Break into subtasks</button>
                  <button type="button" class="qa-btn" id="toggleSsDrawer">Attach screenshot</button>
                </div>

                <!-- Screenshot Drawer -->
                <div class="ss-drawer" id="ssDrawer">
                  <div style="font-size:0.74rem;color:#94a3b8;font-weight:600;">Add visual context from a sample wireframe or your device:</div>
                  <div class="ss-options">
                    <button type="button" class="ss-sample-btn" data-sample="dashboard-ui.png">
                      <svg width="24" height="18" viewBox="0 0 24 18" fill="none"><rect width="24" height="18" rx="2" fill="#1e293b"/><rect x="2" y="2" width="6" height="14" rx="1" fill="#38bdf8" opacity="0.5"/><rect x="10" y="2" width="12" height="5" rx="1" fill="#22d3c5" opacity="0.6"/><rect x="10" y="9" width="12" height="7" rx="1" fill="#64748b" opacity="0.45"/></svg>
                      dashboard-ui.png
                    </button>
                    <button type="button" class="ss-sample-btn" data-sample="mobile-layout-v2.png">
                      <svg width="24" height="18" viewBox="0 0 24 18" fill="none"><rect width="24" height="18" rx="2" fill="#1e293b"/><rect x="7" y="1" width="10" height="16" rx="1.5" fill="#0f172a" stroke="#38bdf8" stroke-width="1"/><rect x="9" y="4" width="6" height="3" rx="0.5" fill="#22d3c5"/><rect x="9" y="9" width="6" height="5" rx="0.5" fill="#64748b"/></svg>
                      mobile-layout-v2.png
                    </button>
                    <label class="ss-sample-btn" style="cursor:pointer;">
                      <span>↑ Upload image</span>
                      <input type="file" accept="image/*" id="uploadSsInput" style="display:none;" />
                    </label>
                  </div>
                </div>

                <!-- Attached Screenshot Chips -->
                <div class="ss-chips" id="ssChips"></div>

                <!-- Prompt Box -->
                <textarea id="aiPromptInput" class="prompt-area" placeholder="Ask commentAI to polish a comment, rewrite a description, or break this card into subtasks..."></textarea>

                <div style="display:flex;align-items:center;justify-content:space-between;flex-wrap:wrap;gap:10px;">
                  <button type="button" class="btn-ai" id="askAiBtn">
                    <svg width="14" height="14" viewBox="0 0 24 24" fill="currentColor"><path d="M12 2l2.2 6.6L21 11l-6.8 2.4L12 20l-2.2-6.6L3 11l6.8-2.4L12 2z"/></svg>
                    Ask Comment AI
                  </button>
                  <span style="font-size:0.72rem;color:#6f8589;">Powered by your Gemini API key</span>
                </div>

                <!-- Animated Shimmer -->
                <div class="ai-shimmer" id="aiShimmer">Analyzing task &amp; visual context...</div>

                <!-- Formatted AI Result -->
                <div class="ai-result-card" id="aiResultCard">
                  <div style="font-size:0.72rem;font-weight:700;letter-spacing:0.08em;text-transform:uppercase;color:#22d3c5;">Generated Response</div>
                  <div class="ai-result-body" id="aiResultBody"></div>
                  <div class="ai-result-actions">
                    <button type="button" class="act-btn primary" id="insertCommentBtn">Insert to Comment</button>
                    <button type="button" class="act-btn" id="insertDescBtn">Insert to Description</button>
                    <button type="button" class="act-btn" id="copyResultBtn">Copy</button>
                    <button type="button" class="act-btn" id="clearResultBtn">Clear</button>
                  </div>
                </div>
              </div>
            </div>

            <!-- RIGHT COLUMN: Comments and Activity -->
            <div class="tm-right">
              <div class="tm-section-head" style="margin-bottom:2px;">
                <span>Comments and activity</span>
                <span style="font-size:0.74rem;color:var(--text-slate);" id="commentCountLabel">2 entries</span>
              </div>
              <div class="comments-feed" id="commentsFeed"></div>
            </div>
          </div>
        </div>

        <div class="demo-bottom-bar">
          <span>Ready to run this on your real boards?</span>
          <a href="https://trello.com/power-ups/69aeca46657d2e50febb8cdd" target="_blank" rel="noopener noreferrer" style="color:var(--teal);font-weight:700;">
            Add commentAI to Trello →
          </a>
        </div>
      </div>
    </section>

    <!-- ======================================================================
         4. BEFORE VS. AFTER COMPARISON STRIP
         ====================================================================== -->
    <section class="section">
      <div class="container">
        <div class="eyebrow">Why Teams Use commentAI</div>
        <h2 class="section-heading">Clarity on the card, <span class="muted">not in another tab.</span></h2>

        <div class="ba-grid">
          <div class="ba-card before">
            <span style="font-size:0.72rem;font-weight:700;letter-spacing:0.1em;text-transform:uppercase;color:#fca5a5;">Without commentAI</span>
            <ul class="ba-list">
              <li>✕ Vague one-line comments that leave teammates guessing.</li>
              <li>✕ Copying card specs back and forth into separate AI chat tabs.</li>
              <li>✕ Losing visual screenshot context when asking for feedback.</li>
              <li>✕ Manually turning huge epic tasks into subtask checklists.</li>
            </ul>
          </div>
          <div class="ba-card after">
            <span style="font-size:0.72rem;font-weight:700;letter-spacing:0.1em;text-transform:uppercase;color:var(--teal);">With commentAI</span>
            <ul class="ba-list">
              <li>✓ Structured, team-ready updates generated directly on the card.</li>
              <li>✓ Attach screenshots inline so Gemini sees visual UI context.</li>
              <li>✓ One-click insert straight into Comments or Descriptions.</li>
              <li>✓ Built-in Quick Actions for faster reviews and task breakdowns.</li>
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
        <h2 class="section-heading">Everything built <span class="muted">into your Trello card.</span></h2>

        <div class="bento-grid">
          <div class="glass-card bento-card bento-wide">
            <div class="bento-icon sky">
              <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z"/></svg>
            </div>
            <h3>Generate Better Comments</h3>
            <p>Turn quick ideas, notes, or questions into polished, structured comments ready to share with your team.</p>
            <div class="mini-diff">
              <div style="color:#94a3b8;"><strong style="color:#fca5a5;">Rough:</strong> "fix spacing on nav &amp; check mobile"</div>
              <div style="color:#e2e8f0;"><strong style="color:#22d3c5;">Polished:</strong> "Update navbar gap to 24px on desktop and collapse links into drawer below 880px."</div>
            </div>
          </div>

          <div class="glass-card bento-card">
            <div class="bento-icon">
              <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"/><line x1="8" y1="13" x2="16" y2="13"/><line x1="8" y1="17" x2="13" y2="17"/></svg>
            </div>
            <h3>Improve Task Descriptions</h3>
            <p>Transform brief notes into clear, detailed task briefs so every teammate understands scope immediately.</p>
          </div>

          <div class="glass-card bento-card">
            <div class="bento-icon">
              <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><polyline points="9 11 12 14 22 4"/><path d="M21 12v7a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h11"/></svg>
            </div>
            <h3>Break Tasks Into Subtasks</h3>
            <p>Convert large tasks into concrete, actionable step lists that slot directly into your sprint workflow.</p>
          </div>

          <div class="glass-card bento-card">
            <div class="bento-icon sky">
              <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><rect x="3" y="3" width="18" height="18" rx="2"/><circle cx="8.5" cy="8.5" r="1.5"/><path d="M21 15l-5-5L5 21"/></svg>
            </div>
            <h3>Use Screenshots for Context</h3>
            <p>Attach UI screenshots directly to your prompt so AI understands visual layout and gives sharper feedback.</p>
          </div>

          <div class="glass-card bento-card bento-wide">
            <div class="bento-icon">
              <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><polygon points="13 2 3 14 12 14 11 22 21 10 12 10 13 2"/></svg>
            </div>
            <h3>Insert Results Directly Into Trello</h3>
            <p>One click pushes generated responses straight into <strong>Card comments</strong> or <strong>Card descriptions</strong> — zero copying or app switching required.</p>
          </div>

          <div class="glass-card bento-card" style="grid-column: 1 / -1;">
            <div style="display:flex;align-items:center;justify-content:space-between;flex-wrap:wrap;gap:16px;">
              <div>
                <h3 style="margin-bottom:4px;">Built-In Quick Actions</h3>
                <p>Speed up common workflows with one-tap prompt shortcuts right inside the panel.</p>
              </div>
              <div style="display:flex;flex-wrap:wrap;gap:8px;">
                <span class="qa-btn active">Suggest improvements</span>
                <span class="qa-btn active">Break into subtasks</span>
                <span class="qa-btn active">Attach screenshots</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>

    <!-- ======================================================================
         6. SECURE API KEY SPOTLIGHT
         ====================================================================== -->
    <section class="section">
      <div class="container">
        <div class="glass-card security-panel">
          <div>
            <div class="eyebrow">Privacy First</div>
            <h2 class="section-title" style="font-size:clamp(1.6rem,3vw,2.25rem);">
              Secure API Key Configuration <span class="muted">— Bring Your Own Gemini Key.</span>
            </h2>
            <p class="section-sub" style="margin-bottom:18px;">
              Connect your own Gemini API key directly from Google AI Studio. Your API key is stored securely inside Trello and is never shared with other users or third-party servers.
            </p>
            <button type="button" class="btn btn-secondary btn-sm" id="openApiKeySpotlight">
              Preview Key Settings Modal
            </button>
          </div>

          <div style="background:#050b0e;border:1px solid rgba(56,189,248,0.22);border-radius:14px;padding:18px;">
            <svg viewBox="0 0 420 150" width="100%" height="150" aria-label="BYO Gemini API Key Architecture Diagram">
              <!-- Arrows -->
              <line x1="112" y1="75" x2="152" y2="75" stroke="#22d3c5" stroke-width="2.5" stroke-dasharray="4 3" />
              <polygon points="156,75 148,70 148,80" fill="#22d3c5" />
              <line x1="274" y1="75" x2="314" y2="75" stroke="#38bdf8" stroke-width="2.5" stroke-dasharray="4 3" />
              <polygon points="318,75 310,70 310,80" fill="#38bdf8" />
              <!-- Node 1: User -->
              <rect x="14" y="42" width="96" height="66" rx="10" fill="#0d1e20" stroke="#22d3c5" stroke-width="1.5" />
              <text x="62" y="72" text-anchor="middle" fill="#f8fafc" font-size="11" font-weight="700">Your Browser</text>
              <text x="62" y="90" text-anchor="middle" fill="#6f8589" font-size="9">Gemini Key</text>
              <!-- Node 2: Trello Storage -->
              <rect x="158" y="34" width="114" height="82" rx="10" fill="#0b1b29" stroke="#38bdf8" stroke-width="1.8" />
              <text x="215" y="66" text-anchor="middle" fill="#7dd3fc" font-size="11" font-weight="700">Trello Private</text>
              <text x="215" y="82" text-anchor="middle" fill="#7dd3fc" font-size="11" font-weight="700">Member Storage</text>
              <text x="215" y="100" text-anchor="middle" fill="#34d399" font-size="8.5" font-weight="700">Never Shared</text>
              <!-- Node 3: Gemini -->
              <rect x="320" y="42" width="88" height="66" rx="10" fill="#0d1e20" stroke="#34d399" stroke-width="1.5" />
              <text x="364" y="72" text-anchor="middle" fill="#f8fafc" font-size="11" font-weight="700">Google</text>
              <text x="364" y="90" text-anchor="middle" fill="#6ee7b7" font-size="9.5" font-weight="700">Gemini API</text>
              <!-- Footer Note -->
              <text x="210" y="138" text-anchor="middle" fill="#6f8589" font-size="9">Zero key sharing · Zero Explified backend key storage</text>
            </svg>
          </div>
        </div>
      </div>
    </section>

    <!-- ======================================================================
         7. HOW IT WORKS (#how-it-works)
         ====================================================================== -->
    <section class="section" id="how-it-works">
      <div class="container">
        <div class="eyebrow">How It Works</div>
        <h2 class="section-heading">Five steps from prompt <span class="muted">to polished card.</span></h2>

        <div class="steps-grid">
          <div class="glass-card step-card">
            <div class="step-num">1</div>
            <h3>Open a Trello card</h3>
            <p>Launch any card on your board where commentAI is enabled.</p>
          </div>
          <div class="glass-card step-card">
            <div class="step-num">2</div>
            <h3>Enter your prompt</h3>
            <p>Type a quick idea or pick a Quick Action inside the commentAI panel.</p>
          </div>
          <div class="glass-card step-card">
            <div class="step-num">3</div>
            <h3>Attach screenshots</h3>
            <p>Optionally drop in UI screenshots for sharper visual context.</p>
          </div>
          <div class="glass-card step-card">
            <div class="step-num">4</div>
            <h3>Click Ask Comment AI</h3>
            <p>Receive a structured, task-specific response powered by Gemini.</p>
          </div>
          <div class="glass-card step-card">
            <div class="step-num">5</div>
            <h3>Insert into the card</h3>
            <p>Push results straight into Comments or Description in one click.</p>
          </div>
        </div>

        <div style="margin-top:24px;">
          <a href="https://trello.com/power-ups/69aeca46657d2e50febb8cdd" target="_blank" rel="noopener noreferrer" class="btn-link">
            Open commentAI in the Trello Power-Up Directory →
          </a>
        </div>
      </div>
    </section>

    <!-- ======================================================================
         8. PERFECT FOR — 5-ROLE USE CASE SWITCHER (#use-cases)
         ====================================================================== -->
    <section class="section" id="use-cases">
      <div class="container">
        <div class="eyebrow">Perfect For</div>
        <h2 class="section-heading">Tailored for every role <span class="muted">collaborating in Trello.</span></h2>

        <div class="uc-tabs" role="tablist" aria-label="Use Cases by Role">
          <button type="button" class="uc-tab active" data-uc="pm">Product Managers</button>
          <button type="button" class="uc-tab" data-uc="dev">Developers</button>
          <button type="button" class="uc-tab" data-uc="design">Designers</button>
          <button type="button" class="uc-tab" data-uc="proj">Project Managers</button>
          <button type="button" class="uc-tab" data-uc="collab">Collab Teams</button>
        </div>

        <div class="glass-card uc-panel">
          <div style="display:flex;flex-direction:column;gap:14px;">
            <div>
              <div style="font-size:0.72rem;font-weight:700;letter-spacing:0.1em;text-transform:uppercase;color:var(--teal);margin-bottom:4px;">Prompt Example</div>
              <p id="ucPrompt" style="font-size:0.94rem;color:#f8fafc;font-style:italic;"></p>
            </div>
            <div>
              <div style="font-size:0.72rem;font-weight:700;letter-spacing:0.1em;text-transform:uppercase;color:var(--sky);margin-bottom:4px;">Context Tip</div>
              <p id="ucTip" style="font-size:0.88rem;color:#cbd5e1;"></p>
            </div>
            <div>
              <div style="font-size:0.72rem;font-weight:700;letter-spacing:0.1em;text-transform:uppercase;color:#34d399;margin-bottom:4px;">Workflow Benefit</div>
              <p id="ucBenefit" style="font-size:0.88rem;color:#cbd5e1;"></p>
            </div>
          </div>

          <div>
            <div style="font-size:0.72rem;font-weight:700;letter-spacing:0.1em;text-transform:uppercase;color:var(--text-slate);margin-bottom:8px;">Sample AI Output Preview</div>
            <div class="uc-output-box" id="ucOutput"></div>
          </div>
        </div>
      </div>
    </section>

    <!-- ======================================================================
         9. FAQ ACCORDION (#faq)
         ====================================================================== -->
    <section class="section" id="faq">
      <div class="container">
        <div style="text-align:center;">
          <div class="eyebrow">FAQ</div>
          <h2 class="section-heading">Frequently asked <span class="muted">questions.</span></h2>
        </div>

        <div class="faq-list">
          <div class="faq-item">
            <button type="button" class="faq-q" aria-expanded="false">
              <span>How do I set up my Gemini API key?</span>
              <span class="faq-chev">▾</span>
            </button>
            <div class="faq-a">Get a Gemini API key from Google AI Studio, open the commentAI Settings button inside any Trello card, paste your key, and save.</div>
          </div>
          <div class="faq-item">
            <button type="button" class="faq-q" aria-expanded="false">
              <span>Is my API key shared with my team?</span>
              <span class="faq-chev">▾</span>
            </button>
            <div class="faq-a">No. Your Gemini API key is stored securely inside Trello's private member storage and is never shared with other users on your board.</div>
          </div>
          <div class="faq-item">
            <button type="button" class="faq-q" aria-expanded="false">
              <span>Can commentAI read attached screenshots?</span>
              <span class="faq-chev">▾</span>
            </button>
            <div class="faq-a">Yes. You can attach screenshots directly in the prompt panel so Gemini understands visual UI context and produces more accurate suggestions.</div>
          </div>
          <div class="faq-item">
            <button type="button" class="faq-q" aria-expanded="false">
              <span>Where can I insert generated responses?</span>
              <span class="faq-chev">▾</span>
            </button>
            <div class="faq-a">With one click, you can insert AI-generated output directly into Card comments or Card descriptions—or copy it to your clipboard anytime.</div>
          </div>
          <div class="faq-item">
            <button type="button" class="faq-q" aria-expanded="false">
              <span>Which Trello categories and boards does it work with?</span>
              <span class="faq-chev">▾</span>
            </button>
            <div class="faq-a">commentAI is listed under Developer tools and IT &amp; project management and runs directly inside Trello card backs on any board you enable it on.</div>
          </div>
          <div class="faq-item">
            <button type="button" class="faq-q" aria-expanded="false">
              <span>Is there a usage cost for Gemini?</span>
              <span class="faq-chev">▾</span>
            </button>
            <div class="faq-a">commentAI connects to your own Google AI Studio Gemini API key, so usage quotas and any billing follow your Google AI Studio account tier.</div>
          </div>
        </div>
      </div>
    </section>

    <!-- ======================================================================
         10. FINAL CONVERSION BANNER
         ====================================================================== -->
    <section class="section">
      <div class="container">
        <div class="cta-banner">
          <h2>Write clearer updates. Ship faster from Trello.</h2>
          <p>Bring AI-powered comments, task refinements, screenshot context, and subtask breakdowns directly into your cards.</p>
          <div class="hero-actions" style="margin-bottom:0;">
            <a
              href="https://trello.com/power-ups/69aeca46657d2e50febb8cdd"
              target="_blank"
              rel="noopener noreferrer"
              class="btn btn-primary"
            >
              Add commentAI to Trello <span aria-hidden="true">→</span>
            </a>
            <button type="button" class="btn btn-secondary" id="openInstallCta">Quick Install Guide</button>
          </div>
        </div>
      </div>
    </section>
  </main>

  <!-- ========================================================================
       11. UNIFIED EXPLIFIED FOOTER (ALL 11 POWER-UPS)
       ======================================================================== -->
  

  <!-- ========================================================================
       12. MODALS: QUICK INSTALL GUIDE & BYO GEMINI API KEY SETTINGS
       ======================================================================== -->
  <div class="modal-backdrop" id="installModal" role="dialog" aria-modal="true" aria-labelledby="installTitle">
    <div class="modal-box">
      <button type="button" class="modal-close" id="closeInstallModal" aria-label="Close">×</button>
      <h3 id="installTitle" style="font-size:1.18rem;font-weight:700;">Quick Install Guide</h3>
      <p style="font-size:0.84rem;color:var(--text-slate);margin-top:3px;">commentAI by Explified · Trello Power-Up</p>
      <ol class="install-steps">
        <li><span class="step-badge">1</span><span>Open the official <strong>commentAI</strong> listing in the Trello Power-Up Directory.</span></li>
        <li><span class="step-badge">2</span><span>Click <strong>Add Power-Up</strong> and select any Trello board.</span></li>
        <li><span class="step-badge">3</span><span>Open a card, add your Google AI Studio Gemini key in Settings, and click <strong>Ask Comment AI</strong>.</span></li>
      </ol>
      <div style="display:flex;flex-direction:column;gap:10px;">
        <a href="https://trello.com/power-ups/69aeca46657d2e50febb8cdd" target="_blank" rel="noopener noreferrer" class="btn btn-primary">
          Open commentAI in Trello Directory →
        </a>
        <button type="button" class="btn btn-secondary" id="copyPowerUpUrlBtn">Copy Power-Up Link</button>
      </div>
    </div>
  </div>

  <div class="modal-backdrop" id="apiKeyModal" role="dialog" aria-modal="true" aria-labelledby="apiKeyTitle">
    <div class="modal-box">
      <button type="button" class="modal-close" id="closeApiKeyModal" aria-label="Close">×</button>
      <h3 id="apiKeyTitle" style="font-size:1.15rem;font-weight:700;">Gemini API Key Configuration</h3>
      <p style="font-size:0.84rem;color:var(--text-light);opacity:0.82;margin-top:6px;">
        Paste your Google AI Studio Gemini API key. In the live Power-Up, your key is stored securely inside Trello's private member storage and is never shared with other users.
      </p>
      <div class="key-input-row">
        <input type="password" id="geminiKeyInput" class="key-input" placeholder="AIzaSy..." value="AIzaSyDemoKey-LocalOnly-8x92" aria-label="Gemini API Key" />
        <button type="button" class="btn btn-secondary btn-sm" id="toggleKeyVisBtn">Show</button>
      </div>
      <div style="display:flex;gap:10px;justify-content:flex-end;margin-top:16px;">
        <button type="button" class="btn btn-secondary btn-sm" id="clearKeyBtn">Clear Key</button>
        <button type="button" class="btn btn-primary btn-sm" id="saveKeyBtn">Save Key</button>
      </div>
    </div>
  </div>

  <div class="toast" id="toast" role="status" aria-live="polite"></div>`;

function runPage(root) {
  let onKey;
  const winListeners = [];
  const listen = (...args) => {
    window.addEventListener(...args);
    winListeners.push(args);
  };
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

  const POWER_UP_URL = "https://trello.com/power-ups/69aeca46657d2e50febb8cdd";

  const CARDS_SEED = {
    monday: {
      title: "monday",
      list: "In Review",
      labels: [
        { text: "UI Review", color: "#38bdf8" },
        { text: "Frontend", color: "#22d3c5" },
      ],
      desc: "Check layout spacing, contrast, and responsive drawer on the new Trello card modal.",
      comments: [
        {
          author: "explified",
          initials: "EX",
          color: "#0d9488",
          time: "2h ago",
          text: "Uploaded initial dark-mode card modal build for review.",
        },
        {
          author: "AM",
          initials: "AM",
          color: "#0284c7",
          time: "45m ago",
          text: "Looks solid overall — can we tighten the prompt area padding on mobile?",
        },
      ],
    },
    auth: {
      title: "Build Auth API",
      list: "To Do",
      labels: [
        { text: "Backend", color: "#a78bfa" },
        { text: "Security", color: "#34d399" },
      ],
      desc: "Need login, signup, JWT refresh, and password reset endpoints for the web app.",
      comments: [
        {
          author: "SM",
          initials: "SM",
          color: "#7c3aed",
          time: "3h ago",
          text: "Make sure refresh tokens expire after 7 days and rotate on reuse.",
        },
      ],
    },
    q4: {
      title: "Q4 Launch Brief",
      list: "In Progress",
      labels: [
        { text: "Launch", color: "#fbbf24" },
        { text: "GTM", color: "#38bdf8" },
      ],
      desc: "Coordinate landing page, demo video, release changelog, and social thread for next Tuesday.",
      comments: [
        {
          author: "NM",
          initials: "NM",
          color: "#0d9488",
          time: "1h ago",
          text: "Drafted headline options — need a crisp summary comment for stakeholders.",
        },
      ],
    },
  };

  const PROMPTS = {
    suggest: {
      monday:
        "Suggest UI clarity and spacing improvements for this card review.",
      auth: "Suggest security and API design improvements for this Auth API task.",
      q4: "Suggest improvements to tighten this Q4 Launch Brief for stakeholders.",
    },
    subtasks: {
      monday: "Break this UI review card into clear, actionable subtasks.",
      auth: "Break this authentication task into clear, actionable subtasks.",
      q4: "Break this Q4 Launch Brief into concrete launch-day subtasks.",
    },
  };

  const USE_CASES = {
    pm: {
      prompt:
        '"Rewrite this rough release note into a crisp stakeholder update with risks and next steps."',
      tip: "Attach a sprint metrics screenshot so AI highlights completed vs. overdue milestones.",
      benefit:
        "Eliminates 15 minutes of status-comment editing before every weekly sync.",
      output:
        "**Release Update — v2.4**\n• Core flow QA complete and ready for staged rollout\n• Key risk: Safari mobile drawer test pending sign-off\n• Next step: Publish changelog after final approval tomorrow at 10 AM",
    },
    dev: {
      prompt:
        '"Break this authentication card into backend, validation, and testing subtasks."',
      tip: "Paste API edge cases right in the prompt or attach an endpoint error screenshot.",
      benefit:
        "Converts vague tickets into implementation-ready checklists without leaving Trello.",
      output:
        "**Subtasks — Auth API**\n1. Define POST /auth/login and /auth/refresh schemas\n2. Hash passwords with Argon2 & store salted hashes\n3. Add rate limiting (5 req/min) on auth routes\n4. Write integration tests for expired & revoked tokens",
    },
    design: {
      prompt:
        '"Review the attached dashboard screenshot and suggest 3 hierarchy improvements."',
      tip: "Use Attach screenshot to feed real mockups or wireframes straight into Gemini.",
      benefit:
        "Produces structured, objective design feedback right inside the card's comment feed.",
      output:
        "**Design Review Notes**\n• Increase vertical breathing room between KPI row and task table\n• Boost contrast on muted slate captions for WCAG AA readability\n• Align primary CTA pill weight with secondary outline buttons",
    },
    proj: {
      prompt:
        '"Turn these 4 bullet notes into a clean task description with clear acceptance criteria."',
      tip: "Click Insert to Description to replace rough notes and keep an Undo option ready.",
      benefit:
        "Keeps every card on large boards readable, scoped, and ready for handoff.",
      output:
        "**Objective**\nFinalize Q4 vendor onboarding documentation.\n\n**Acceptance Criteria**\n• Checklist verified by Ops & Legal\n• PDF summary attached to card before Friday EOD\n• Owner assigned for quarterly review",
    },
    collab: {
      prompt:
        '"Polish this quick question into a clear comment tagging next actions for the team."',
      tip: "Insert straight to Comments so everyone reads crisp context instead of chat fragments.",
      benefit:
        "Cuts back-and-forth clarifications across async and remote Trello teams.",
      output:
        "**Quick Alignment Needed**\nBefore we lock the Friday release:\n• Confirm final copy on the hero banner\n• Verify analytics event names on the CTA buttons\n• Drop a 👍 once your section is good to ship",
    },
  };

  const el = (id) => root.querySelector("#" + id);

  let activeCardKey = "monday";
  let activeQa = "suggest";
  let cardState = JSON.parse(JSON.stringify(CARDS_SEED));
  let attachments = [];
  let prevDesc = null;
  let lastResultText = "";
  let demoKey = "AIzaSyDemoKey-LocalOnly-8x92";

  function showToast(msg) {
    const t = el("toast");
    t.textContent = msg;
    t.classList.add("show");
    clearTimeout(t._timer);
    t._timer = setTimeout(() => t.classList.remove("show"), 2600);
  }

  function renderCard() {
    const c = cardState[activeCardKey];
    el("demoCardTitle").textContent = c.title;
    el("demoCardList").textContent = c.list;
    el("demoCardLabels").innerHTML = c.labels
      .map(
        (l) =>
          `<span class="tm-label" style="background:${l.color};">${l.text}</span>`,
      )
      .join("");
    el("demoDescBox").value = c.desc;
    el("aiPromptInput").value = PROMPTS[activeQa][activeCardKey];
    renderComments();
  }

  function renderComments(highlightFirst = false) {
    const c = cardState[activeCardKey];
    el("commentCountLabel").textContent =
      `${c.comments.length} entr${c.comments.length === 1 ? "y" : "ies"}`;
    el("commentsFeed").innerHTML = c.comments
      .map(
        (cm, idx) => `
            <div class="comment-item ${highlightFirst && idx === 0 ? "just-added" : ""}">
              <div class="comment-head">
                <span class="comment-author">
                  <span class="avatar" style="background:${cm.color};width:22px;height:22px;border:none;margin:0;">${cm.initials}</span>
                  <span>${cm.author}</span>
                </span>
                <span class="comment-time">${cm.time}</span>
              </div>
              <div class="comment-text">${cm.text.replace(/</g, "&lt;").replace(/>/g, "&gt;")}</div>
            </div>
          `,
      )
      .join("");
  }

  function renderAttachments() {
    el("ssChips").innerHTML = attachments
      .map(
        (att, idx) => `
            <span class="ss-chip">
              ${
                att.dataUrl
                  ? `<img src="${att.dataUrl}" alt="${att.name}" />`
                  : `<svg viewBox="0 0 24 18" fill="none"><rect width="24" height="18" rx="2" fill="#1e293b"/><rect x="3" y="3" width="18" height="12" rx="1" fill="#38bdf8" opacity="0.45"/></svg>`
              }
              <span>${att.name}</span>
              <button type="button" class="ss-remove" data-rm="${idx}" aria-label="Remove screenshot">×</button>
            </span>
          `,
      )
      .join("");
    el("ssChips")
      .querySelectorAll(".ss-remove")
      .forEach((btn) => {
        btn.addEventListener("click", () => {
          attachments.splice(Number(btn.dataset.rm), 1);
          renderAttachments();
        });
      });
  }

  function buildAiResponse() {
    const card = cardState[activeCardKey];
    const prompt = el("aiPromptInput").value.trim();
    const ssNote = attachments.length
      ? `\n\nVisual Context (${attachments.map((a) => a.name).join(", ")}):\n• Confirmed hierarchy and alignment across attached frame\n• Flagged contrast check on secondary caption elements`
      : "";

    if (activeQa === "subtasks") {
      return `Actionable Subtasks — ${card.title}\n\n1. Audit current scope: "${card.desc.slice(0, 68)}${card.desc.length > 68 ? "..." : ""}"\n2. Implement core changes and handle edge cases\n3. Verify visual states on desktop & mobile viewports\n4. Share structured review comment and request sign-off${ssNote}`;
    }
    return `Structured Update — ${card.title}\n\nPrompt Focus: ${prompt || "Improve clarity and team alignment"}\n\n• Clarified primary objective and acceptance criteria\n• Highlighted key UI/technical checks to resolve before moving lists\n• Suggested concise owner next steps so reviewers can act fast${ssNote}`;
  }

  // Wire Card Switcher
  root.querySelectorAll(".switch-pill").forEach((btn) => {
    btn.addEventListener("click", () => {
      root
        .querySelectorAll(".switch-pill")
        .forEach((b) => b.classList.remove("active"));
      btn.classList.add("active");
      activeCardKey = btn.dataset.card;
      prevDesc = null;
      el("undoDescBtn").style.display = "none";
      el("aiResultCard").classList.remove("visible");
      renderCard();
    });
  });

  // Wire Quick Actions
  root.querySelectorAll("[data-qa]").forEach((btn) => {
    btn.addEventListener("click", () => {
      root
        .querySelectorAll("[data-qa]")
        .forEach((b) => b.classList.remove("active"));
      btn.classList.add("active");
      activeQa = btn.dataset.qa;
      el("aiPromptInput").value = PROMPTS[activeQa][activeCardKey];
    });
  });

  el("toggleSsDrawer").addEventListener("click", () => {
    el("ssDrawer").classList.toggle("open");
  });

  root.querySelectorAll("[data-sample]").forEach((btn) => {
    btn.addEventListener("click", () => {
      const name = btn.dataset.sample;
      if (!attachments.some((a) => a.name === name)) {
        attachments.push({ name, dataUrl: null });
        renderAttachments();
        showToast(`Attached ${name} for visual context`);
      }
    });
  });

  el("uploadSsInput").addEventListener("change", (e) => {
    const file = e.target.files[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = (ev) => {
      attachments.push({ name: file.name, dataUrl: ev.target.result });
      renderAttachments();
      showToast(`Attached ${file.name}`);
    };
    reader.readAsDataURL(file);
    e.target.value = "";
  });

  el("askAiBtn").addEventListener("click", () => {
    const btn = el("askAiBtn");
    btn.disabled = true;
    el("aiResultCard").classList.remove("visible");
    el("aiShimmer").classList.add("active");
    setTimeout(() => {
      el("aiShimmer").classList.remove("active");
      lastResultText = buildAiResponse();
      el("aiResultBody").textContent = lastResultText;
      el("aiResultCard").classList.add("visible");
      btn.disabled = false;
    }, 720);
  });

  el("insertCommentBtn").addEventListener("click", () => {
    if (!lastResultText) return;
    cardState[activeCardKey].comments.unshift({
      author: "Explified (AI)",
      initials: "AI",
      color: "#0284c7",
      time: "Just now",
      text: lastResultText,
    });
    renderComments(true);
    showToast("Inserted AI response into Comments!");
  });

  el("insertDescBtn").addEventListener("click", () => {
    if (!lastResultText) return;
    prevDesc = cardState[activeCardKey].desc;
    cardState[activeCardKey].desc = lastResultText;
    const box = el("demoDescBox");
    box.value = lastResultText;
    box.classList.add("flash");
    el("undoDescBtn").style.display = "inline";
    setTimeout(() => box.classList.remove("flash"), 1200);
    showToast("Inserted AI response into Description!");
  });

  el("undoDescBtn").addEventListener("click", () => {
    if (prevDesc === null) return;
    cardState[activeCardKey].desc = prevDesc;
    el("demoDescBox").value = prevDesc;
    prevDesc = null;
    el("undoDescBtn").style.display = "none";
    showToast("Restored previous description");
  });

  el("demoDescBox").addEventListener("input", (e) => {
    cardState[activeCardKey].desc = e.target.value;
  });

  el("copyResultBtn").addEventListener("click", () => {
    const ta = document.createElement("textarea");
    ta.value = lastResultText;
    document.body.appendChild(ta);
    ta.select();
    document.execCommand("copy");
    document.body.removeChild(ta);
    showToast("Copied AI response to clipboard!");
  });

  el("clearResultBtn").addEventListener("click", () => {
    lastResultText = "";
    el("aiResultCard").classList.remove("visible");
  });

  el("resetCardBtn").addEventListener("click", () => {
    cardState[activeCardKey] = JSON.parse(
      JSON.stringify(CARDS_SEED[activeCardKey]),
    );
    attachments = [];
    prevDesc = null;
    el("undoDescBtn").style.display = "none";
    el("aiResultCard").classList.remove("visible");
    renderAttachments();
    renderCard();
    showToast("Card reset to default state");
  });

  // Use Cases Tabs
  function setUseCase(key) {
    const d = USE_CASES[key];
    el("ucPrompt").textContent = d.prompt;
    el("ucTip").textContent = d.tip;
    el("ucBenefit").textContent = d.benefit;
    el("ucOutput").textContent = d.output;
  }
  root.querySelectorAll(".uc-tab").forEach((tab) => {
    tab.addEventListener("click", () => {
      root
        .querySelectorAll(".uc-tab")
        .forEach((t) => t.classList.remove("active"));
      tab.classList.add("active");
      setUseCase(tab.dataset.uc);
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

  // Mobile Menu

  // Modals
  function openModal(id) {
    el(id).classList.add("open");
  }
  function closeModal(id) {
    el(id).classList.remove("open");
  }

  ["openInstallHero", "openInstallCta"].forEach((id) => {
    el(id)?.addEventListener("click", () => openModal("installModal"));
  });
  el("closeInstallModal").addEventListener("click", () =>
    closeModal("installModal"),
  );

  el("copyPowerUpUrlBtn").addEventListener("click", () => {
    const ta = document.createElement("textarea");
    ta.value = POWER_UP_URL;
    document.body.appendChild(ta);
    ta.select();
    document.execCommand("copy");
    document.body.removeChild(ta);
    showToast("commentAI Power-Up link copied!");
  });

  function updateKeyBadge() {
    const badge = el("openApiKeyModal");
    if (demoKey) {
      badge.classList.remove("missing");
      el("keyBadgeText").textContent = "Gemini Key: Connected";
    } else {
      badge.classList.add("missing");
      el("keyBadgeText").textContent = "Gemini Key: Not Set";
    }
  }

  ["openApiKeyModal", "openApiKeySpotlight"].forEach((id) => {
    el(id)?.addEventListener("click", () => {
      el("geminiKeyInput").value = demoKey;
      openModal("apiKeyModal");
    });
  });
  el("closeApiKeyModal").addEventListener("click", () =>
    closeModal("apiKeyModal"),
  );

  el("toggleKeyVisBtn").addEventListener("click", () => {
    const inp = el("geminiKeyInput");
    const isPwd = inp.type === "password";
    inp.type = isPwd ? "text" : "password";
    el("toggleKeyVisBtn").textContent = isPwd ? "Hide" : "Show";
  });

  el("saveKeyBtn").addEventListener("click", () => {
    demoKey = el("geminiKeyInput").value.trim();
    updateKeyBadge();
    closeModal("apiKeyModal");
    showToast(
      demoKey ? "Gemini API key saved in demo memory!" : "API key cleared",
    );
  });

  el("clearKeyBtn").addEventListener("click", () => {
    demoKey = "";
    el("geminiKeyInput").value = "";
    updateKeyBadge();
    showToast("Demo Gemini API key cleared");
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

  renderCard();
  updateKeyBadge();

  return () => {
    document.removeEventListener("keydown", onKey);
    winListeners.forEach((args) => window.removeEventListener(...args));
    timers.forEach((id) => {
      window.clearTimeout(id);
      window.clearInterval(id);
    });
  };
}

const CSS = String.raw`.cai {
      --bg-obsidian: #040808;
      --bg-surface: #071112;
      --bg-glass: rgba(8, 20, 22, 0.78);
      --border-teal: rgba(30, 227, 207, 0.15);
      --border-teal-strong: rgba(30, 227, 207, 0.36);
      --teal: #22d3c5;
      --teal-dark: #14b8a6;
      --sky: #38bdf8;
      --sky-deep: #0284c7;
      --blue-btn: #2563eb;
      --blue-btn-hover: #1d4ed8;
      --green: #34d399;
      --amber: #fbbf24;
      --red: #f87171;
      --text-white: #f8fafc;
      --text-light: #cbd5e1;
      --text-slate: #6f8589;
      --text-dim: #4d6266;
      --radius-sm: 8px;
      --radius-md: 12px;
      --radius-lg: 18px;
      --radius-xl: 24px;
      --radius-pill: 9999px;
      --font-sans: -apple-system, BlinkMacSystemFont, "Segoe UI", Inter, Roboto, sans-serif;
      --font-mono: ui-monospace, SFMono-Regular, Menlo, Monaco, Consolas, monospace;
      --transition: 0.2s cubic-bezier(0.22, 1, 0.36, 1);
    }
.cai *, .cai *::before, .cai *::after {
      box-sizing: border-box;
      margin: 0;
      padding: 0;
    }
.cai {
      scroll-behavior: smooth;
      background-color: var(--bg-obsidian);
      color: var(--text-white);
      font-family: var(--font-sans);
      -webkit-font-smoothing: antialiased;
      -moz-osx-font-smoothing: grayscale;
    }
.cai {
      background-color: var(--bg-obsidian);
      color: var(--text-white);
      line-height: 1.58;
      overflow-x: hidden;
      min-height: 100vh;
      position: relative;
    }
.cai .bg-grid {
      position: fixed;
      inset: 0;
      z-index: -2;
      background-image:
        linear-gradient(to right, rgba(30, 227, 207, 0.04) 1px, transparent 1px),
        linear-gradient(to bottom, rgba(30, 227, 207, 0.04) 1px, transparent 1px);
      background-size: 44px 44px;
      mask-image: radial-gradient(ellipse 88% 72% at 50% 18%, #000 35%, transparent 100%);
      -webkit-mask-image: radial-gradient(ellipse 88% 72% at 50% 18%, #000 35%, transparent 100%);
      pointer-events: none;
    }
.cai .bg-glow {
      position: fixed;
      inset: 0;
      z-index: -1;
      background:
        radial-gradient(ellipse 52% 40% at 32% 10%, rgba(30, 227, 207, 0.14), transparent 70%),
        radial-gradient(ellipse 50% 38% at 68% 12%, rgba(56, 189, 248, 0.14), transparent 70%),
        radial-gradient(ellipse 46% 36% at 50% 62%, rgba(30, 227, 207, 0.06), transparent 70%);
      pointer-events: none;
    }
.cai a { color: inherit; text-decoration: none; }
.cai button, .cai input, .cai textarea { font-family: inherit; color: inherit; }
.cai button:focus-visible, .cai a:focus-visible, .cai input:focus-visible, .cai textarea:focus-visible {
      outline: 2px solid var(--sky);
      outline-offset: 2px;
    }
.cai .container {
      width: 100%;
      max-width: 1180px;
      margin: 0 auto;
      padding: 0 20px;
    }
.cai .section {
      padding: 84px 0;
      position: relative;
    }
.cai .glass-card {
      background: var(--bg-glass);
      border: 1px solid var(--border-teal);
      border-radius: var(--radius-lg);
      backdrop-filter: blur(14px);
      -webkit-backdrop-filter: blur(14px);
      transition: transform var(--transition), border-color var(--transition), box-shadow var(--transition);
    }
.cai .glass-card:hover {
      border-color: var(--border-teal-strong);
      transform: translateY(-2px);
      box-shadow: 0 18px 40px -16px rgba(0, 0, 0, 0.78), 0 0 26px -12px rgba(34, 211, 197, 0.22);
    }
.cai .eyebrow {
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
.cai .eyebrow::before {
      content: "";
      width: 20px;
      height: 1.5px;
      background: linear-gradient(90deg, var(--teal), var(--sky));
    }
.cai .section-title {
      font-size: clamp(1.9rem, 3.8vw, 2.75rem);
      font-weight: 800;
      letter-spacing: -0.03em;
      line-height: 1.12;
      margin-bottom: 12px;
    }
.cai .section-title .muted {
      color: var(--text-slate);
    }
.cai .section-sub {
      color: var(--text-light);
      opacity: 0.8;
      font-size: 1.02rem;
      max-width: 680px;
    }
.cai .btn {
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
.cai .btn-primary {
      background: linear-gradient(135deg, #22d3c5 0%, #14b8a6 100%);
      color: #031211;
      box-shadow: 0 0 26px rgba(34, 211, 197, 0.34), inset 0 1px 0 rgba(255, 255, 255, 0.45);
    }
.cai .btn-primary:hover {
      transform: translateY(-2px);
      box-shadow: 0 6px 32px rgba(34, 211, 197, 0.5), inset 0 1px 0 rgba(255, 255, 255, 0.55);
    }
.cai .btn-secondary {
      background: rgba(8, 20, 22, 0.82);
      color: var(--text-white);
      border-color: rgba(30, 227, 207, 0.28);
    }
.cai .btn-secondary:hover {
      background: rgba(30, 227, 207, 0.12);
      border-color: var(--teal);
      transform: translateY(-2px);
    }
.cai .btn-link {
      background: transparent;
      border: none;
      color: var(--text-light);
      font-size: 0.9rem;
      font-weight: 600;
      text-decoration: underline;
      text-underline-offset: 4px;
      text-decoration-color: rgba(56, 189, 248, 0.55);
      cursor: pointer;
      padding: 10px 8px;
      transition: color var(--transition);
    }
.cai .btn-link:hover {
      color: var(--sky);
    }
.cai .btn-sm {
      padding: 8px 16px;
      font-size: 0.82rem;
    }
.cai .btn-ai {
      background: linear-gradient(135deg, #38bdf8 0%, #2563eb 100%);
      color: #ffffff;
      border: none;
      border-radius: 9px;
      padding: 9px 16px;
      font-size: 0.84rem;
      font-weight: 700;
      display: inline-flex;
      align-items: center;
      gap: 7px;
      cursor: pointer;
      box-shadow: 0 4px 18px rgba(37, 99, 235, 0.35);
      transition: transform var(--transition), box-shadow var(--transition), opacity var(--transition);
    }
.cai .btn-ai:hover {
      transform: translateY(-1px);
      box-shadow: 0 6px 24px rgba(56, 189, 248, 0.45);
    }
.cai .btn-ai:disabled {
      opacity: 0.65;
      cursor: wait;
    }
.cai .navbar {
      position: sticky;
      top: 0;
      z-index: 100;
      background: rgba(4, 8, 8, 0.84);
      backdrop-filter: blur(16px);
      -webkit-backdrop-filter: blur(16px);
      border-bottom: 1px solid rgba(30, 227, 207, 0.12);
    }
.cai .nav-inner {
      display: flex;
      align-items: center;
      justify-content: space-between;
      height: 70px;
      gap: 16px;
    }
.cai .nav-brand {
      display: inline-flex;
      align-items: center;
      gap: 10px;
      font-weight: 700;
      font-size: 1rem;
      letter-spacing: -0.02em;
    }
.cai .nav-divider {
      width: 1px;
      height: 20px;
      background: rgba(255, 255, 255, 0.18);
    }
.cai .nav-product {
      display: inline-flex;
      align-items: center;
      gap: 7px;
      font-weight: 700;
      color: #e0f2fe;
    }
.cai .nav-links {
      display: flex;
      align-items: center;
      gap: 26px;
      list-style: none;
    }
.cai .nav-links a {
      font-size: 0.88rem;
      font-weight: 500;
      color: var(--text-slate);
      transition: color var(--transition);
    }
.cai .nav-links a:hover {
      color: var(--text-white);
    }
.cai .nav-cta-desktop .btn {
      padding: 9px 18px;
      font-size: 0.84rem;
    }
.cai .hamburger {
      display: none;
      background: rgba(8, 20, 22, 0.88);
      border: 1px solid var(--border-teal);
      border-radius: 8px;
      width: 40px;
      height: 40px;
      align-items: center;
      justify-content: center;
      cursor: pointer;
    }
.cai .mobile-menu {
      display: none;
      flex-direction: column;
      gap: 6px;
      padding: 14px 20px 20px;
      border-top: 1px solid var(--border-teal);
      background: rgba(4, 8, 8, 0.98);
    }
.cai .mobile-menu.open {
      display: flex;
    }
.cai .mobile-menu a {
      padding: 10px 12px;
      border-radius: 8px;
      color: var(--text-light);
      font-size: 0.95rem;
    }
.cai .mobile-menu a:hover {
      background: rgba(30, 227, 207, 0.09);
      color: var(--teal);
    }
.cai .hero {
      padding: 74px 0 60px;
      text-align: center;
      position: relative;
    }
.cai .float-pill {
      position: absolute;
      padding: 6px 14px;
      border-radius: var(--radius-pill);
      background: rgba(8, 20, 22, 0.8);
      border: 1px solid rgba(30, 227, 207, 0.18);
      font-size: 0.74rem;
      font-weight: 600;
      color: var(--text-slate);
      backdrop-filter: blur(8px);
      pointer-events: none;
    }
.cai .fp-1 { top: 82px; left: 4%; }
.cai .fp-2 { top: 175px; right: 4%; border-color: rgba(56, 189, 248, 0.3); color: #7dd3fc; }
.cai .fp-3 { top: 310px; left: 5%; border-color: rgba(56, 189, 248, 0.25); color: #7dd3fc; }
.cai .fp-4 { top: 340px; right: 5%; }
.cai .hero-eyebrow-pill {
      display: inline-flex;
      align-items: center;
      gap: 8px;
      padding: 6px 15px;
      border-radius: var(--radius-pill);
      background: rgba(8, 20, 22, 0.88);
      border: 1px solid rgba(30, 227, 207, 0.28);
      font-size: 0.78rem;
      font-weight: 600;
      color: var(--text-light);
      margin-bottom: 24px;
    }
.cai .hero-eyebrow-pill .dot {
      width: 7px;
      height: 7px;
      border-radius: 50%;
      background: var(--sky);
      box-shadow: 0 0 10px var(--sky);
    }
.cai .hero-title {
      font-size: clamp(2.45rem, 5.8vw, 4.3rem);
      font-weight: 800;
      letter-spacing: -0.04em;
      line-height: 1.07;
      max-width: 900px;
      margin: 0 auto 22px;
    }
.cai .hero-title .muted {
      color: var(--text-slate);
    }
.cai .hero-title .grad-underline {
      color: var(--text-white);
      position: relative;
      display: inline-block;
    }
.cai .hero-title .grad-underline::after {
      content: "";
      position: absolute;
      left: 0;
      right: 0;
      bottom: -4px;
      height: 4px;
      border-radius: 4px;
      background: linear-gradient(90deg, #22d3c5, #38bdf8);
      box-shadow: 0 0 18px rgba(56, 189, 248, 0.65);
    }
.cai .hero-sub {
      font-size: clamp(1rem, 1.6vw, 1.14rem);
      color: var(--text-light);
      opacity: 0.82;
      max-width: 720px;
      margin: 0 auto 30px;
    }
.cai .hero-actions {
      display: flex;
      align-items: center;
      justify-content: center;
      flex-wrap: wrap;
      gap: 12px;
      margin-bottom: 28px;
    }
.cai .trust-strip {
      display: flex;
      flex-wrap: wrap;
      align-items: center;
      justify-content: center;
      gap: 10px 18px;
      font-size: 0.74rem;
      font-weight: 700;
      letter-spacing: 0.08em;
      text-transform: uppercase;
      color: var(--text-slate);
      margin-bottom: 48px;
    }
.cai .trust-strip .sep {
      color: rgba(34, 211, 197, 0.45);
    }
.cai .hero-preview {
      max-width: 920px;
      margin: 0 auto;
      border-radius: 18px;
      background: rgba(9, 17, 22, 0.92);
      border: 1px solid rgba(56, 189, 248, 0.25);
      padding: 20px;
      text-align: left;
      box-shadow: 0 32px 80px rgba(0, 0, 0, 0.68), 0 0 42px rgba(56, 189, 248, 0.12);
    }
.cai .hp-grid {
      display: grid;
      grid-template-columns: 0.9fr auto 1.25fr;
      gap: 16px;
      align-items: center;
    }
.cai .hp-box {
      background: #0d161d;
      border: 1px solid rgba(255, 255, 255, 0.08);
      border-radius: 12px;
      padding: 16px;
    }
.cai .hp-box.ai-out {
      background: linear-gradient(155deg, rgba(14, 30, 42, 0.95), rgba(8, 24, 26, 0.95));
      border-color: rgba(34, 211, 197, 0.35);
    }
.cai .hp-label {
      font-size: 0.7rem;
      font-weight: 700;
      letter-spacing: 0.09em;
      text-transform: uppercase;
      color: var(--text-slate);
      margin-bottom: 8px;
      display: flex;
      align-items: center;
      gap: 6px;
    }
.cai .hp-box.ai-out .hp-label {
      color: var(--sky);
    }
.cai .hp-arrow {
      width: 38px;
      height: 38px;
      border-radius: 50%;
      background: linear-gradient(135deg, rgba(56, 189, 248, 0.2), rgba(34, 211, 197, 0.2));
      border: 1px solid rgba(56, 189, 248, 0.4);
      display: inline-flex;
      align-items: center;
      justify-content: center;
      color: var(--sky);
      font-weight: 800;
    }
.cai .card-switcher {
      display: flex;
      flex-wrap: wrap;
      gap: 8px;
      margin: 26px 0 18px;
    }
.cai .switch-pill {
      padding: 8px 16px;
      border-radius: var(--radius-pill);
      background: rgba(8, 20, 22, 0.85);
      border: 1px solid var(--border-teal);
      color: var(--text-light);
      font-size: 0.84rem;
      font-weight: 600;
      cursor: pointer;
      transition: all var(--transition);
    }
.cai .switch-pill:hover {
      border-color: var(--sky);
    }
.cai .switch-pill.active {
      background: linear-gradient(135deg, rgba(56, 189, 248, 0.22), rgba(34, 211, 197, 0.2));
      border-color: var(--sky);
      color: #ffffff;
      box-shadow: 0 0 16px rgba(56, 189, 248, 0.22);
    }
.cai .trello-modal {
      border-radius: 18px;
      background: #14191e;
      border: 1px solid rgba(255, 255, 255, 0.1);
      box-shadow: 0 30px 80px rgba(0, 0, 0, 0.72);
      overflow: hidden;
    }
.cai .tm-topbar {
      display: flex;
      align-items: center;
      justify-content: space-between;
      flex-wrap: wrap;
      gap: 12px;
      padding: 16px 22px;
      background: #0f1419;
      border-bottom: 1px solid rgba(255, 255, 255, 0.08);
    }
.cai .tm-title-group {
      display: flex;
      align-items: center;
      flex-wrap: wrap;
      gap: 10px;
    }
.cai .tm-card-title {
      font-size: 1.18rem;
      font-weight: 800;
      color: #f1f5f9;
    }
.cai .tm-list-pill {
      font-size: 0.72rem;
      font-weight: 700;
      padding: 3px 9px;
      border-radius: 6px;
      background: rgba(56, 189, 248, 0.16);
      color: #7dd3fc;
      border: 1px solid rgba(56, 189, 248, 0.3);
    }
.cai .tm-label {
      font-size: 0.7rem;
      font-weight: 700;
      padding: 3px 8px;
      border-radius: 5px;
      color: #041010;
    }
.cai .tm-top-right {
      display: flex;
      align-items: center;
      gap: 12px;
    }
.cai .avatar-stack {
      display: flex;
      align-items: center;
    }
.cai .avatar {
      width: 26px;
      height: 26px;
      border-radius: 50%;
      font-size: 0.66rem;
      font-weight: 800;
      display: inline-flex;
      align-items: center;
      justify-content: center;
      border: 2px solid #0f1419;
      margin-left: -6px;
      color: #ffffff;
    }
.cai .avatar:first-child { margin-left: 0; }
.cai .tm-grid {
      display: grid;
      grid-template-columns: 1.28fr 0.85fr;
    }
.cai .tm-left {
      padding: 22px;
      border-right: 1px solid rgba(255, 255, 255, 0.08);
      display: flex;
      flex-direction: column;
      gap: 20px;
    }
.cai .tm-right {
      padding: 22px;
      background: #10151a;
      display: flex;
      flex-direction: column;
      gap: 14px;
    }
.cai .tm-section-head {
      display: flex;
      align-items: center;
      justify-content: space-between;
      margin-bottom: 8px;
      font-size: 0.84rem;
      font-weight: 700;
      color: #e2e8f0;
    }
.cai .desc-box {
      width: 100%;
      min-height: 78px;
      background: #0b1014;
      border: 1px solid rgba(255, 255, 255, 0.1);
      border-radius: 10px;
      padding: 12px;
      font-size: 0.86rem;
      color: #cbd5e1;
      line-height: 1.55;
      resize: vertical;
      outline: none;
      transition: border-color 0.3s ease, box-shadow 0.3s ease;
    }
.cai .desc-box.flash {
      border-color: var(--teal);
      box-shadow: 0 0 22px rgba(34, 211, 197, 0.35);
    }
.cai .undo-link {
      background: none;
      border: none;
      color: var(--teal);
      font-size: 0.78rem;
      font-weight: 700;
      cursor: pointer;
      text-decoration: underline;
    }
.cai .ai-panel {
      background: linear-gradient(180deg, rgba(12, 24, 34, 0.94), rgba(8, 17, 21, 0.96));
      border: 1px solid rgba(56, 189, 248, 0.28);
      border-radius: 14px;
      padding: 16px;
      display: flex;
      flex-direction: column;
      gap: 12px;
    }
.cai .ai-panel-head {
      display: flex;
      align-items: center;
      justify-content: space-between;
      flex-wrap: wrap;
      gap: 8px;
    }
.cai .key-badge {
      display: inline-flex;
      align-items: center;
      gap: 6px;
      padding: 4px 10px;
      border-radius: var(--radius-pill);
      background: rgba(52, 211, 153, 0.12);
      border: 1px solid rgba(52, 211, 153, 0.36);
      color: #6ee7b7;
      font-size: 0.73rem;
      font-weight: 700;
      cursor: pointer;
      transition: background var(--transition);
    }
.cai .key-badge:hover {
      background: rgba(52, 211, 153, 0.22);
    }
.cai .key-badge.missing {
      background: rgba(251, 191, 36, 0.14);
      border-color: rgba(251, 191, 36, 0.4);
      color: #fde68a;
    }
.cai .quick-actions {
      display: flex;
      flex-wrap: wrap;
      gap: 7px;
    }
.cai .qa-btn {
      padding: 6px 11px;
      border-radius: 8px;
      border: 1px solid rgba(255, 255, 255, 0.12);
      background: rgba(255, 255, 255, 0.04);
      color: #cbd5e1;
      font-size: 0.77rem;
      font-weight: 600;
      cursor: pointer;
      transition: all 0.16s ease;
    }
.cai .qa-btn:hover {
      border-color: var(--sky);
      color: #ffffff;
    }
.cai .qa-btn.active {
      background: rgba(56, 189, 248, 0.18);
      border-color: var(--sky);
      color: #e0f2fe;
    }
.cai .ss-drawer {
      display: none;
      padding: 12px;
      border-radius: 10px;
      background: rgba(4, 10, 14, 0.85);
      border: 1px dashed rgba(56, 189, 248, 0.32);
      gap: 10px;
      flex-direction: column;
    }
.cai .ss-drawer.open {
      display: flex;
    }
.cai .ss-options {
      display: flex;
      flex-wrap: wrap;
      gap: 10px;
      align-items: center;
    }
.cai .ss-sample-btn {
      display: inline-flex;
      align-items: center;
      gap: 8px;
      padding: 6px 10px;
      border-radius: 8px;
      background: rgba(255, 255, 255, 0.04);
      border: 1px solid rgba(255, 255, 255, 0.12);
      font-size: 0.76rem;
      color: #cbd5e1;
      cursor: pointer;
    }
.cai .ss-sample-btn:hover {
      border-color: var(--teal);
      color: #ffffff;
    }
.cai .ss-chips {
      display: flex;
      flex-wrap: wrap;
      gap: 8px;
    }
.cai .ss-chip {
      display: inline-flex;
      align-items: center;
      gap: 7px;
      padding: 4px 8px 4px 4px;
      border-radius: 8px;
      background: rgba(56, 189, 248, 0.12);
      border: 1px solid rgba(56, 189, 248, 0.35);
      font-size: 0.74rem;
      color: #e0f2fe;
    }
.cai .ss-chip img, .cai .ss-chip svg {
      width: 24px;
      height: 18px;
      border-radius: 3px;
      object-fit: cover;
      flex-shrink: 0;
    }
.cai .ss-remove {
      background: none;
      border: none;
      color: #94a3b8;
      cursor: pointer;
      font-size: 0.9rem;
      line-height: 1;
      padding: 0 2px;
    }
.cai .ss-remove:hover { color: #f87171; }
.cai .prompt-area {
      width: 100%;
      min-height: 76px;
      background: #070d12;
      border: 1px solid rgba(56, 189, 248, 0.24);
      border-radius: 10px;
      padding: 11px 13px;
      font-size: 0.86rem;
      color: #f8fafc;
      resize: vertical;
      outline: none;
    }
.cai .prompt-area:focus {
      border-color: var(--sky);
      box-shadow: 0 0 0 3px rgba(56, 189, 248, 0.14);
    }
.cai .ai-shimmer {
      display: none;
      padding: 16px;
      border-radius: 10px;
      background: linear-gradient(90deg, rgba(14, 30, 42, 0.8) 25%, rgba(56, 189, 248, 0.18) 50%, rgba(14, 30, 42, 0.8) 75%);
      background-size: 200% 100%;
      animation: cai-shimmerMove 1.2s linear infinite;
      border: 1px solid rgba(56, 189, 248, 0.28);
      font-size: 0.84rem;
      color: #7dd3fc;
      font-weight: 600;
    }
.cai .ai-shimmer.active { display: block; }
@keyframes cai-shimmerMove {
      0% { background-position: 200% 0; }
      100% { background-position: -200% 0; }
    }
.cai .ai-result-card {
      display: none;
      background: #091318;
      border: 1px solid rgba(34, 211, 197, 0.34);
      border-radius: 12px;
      padding: 14px;
      flex-direction: column;
      gap: 12px;
    }
.cai .ai-result-card.visible { display: flex; }
.cai .ai-result-body {
      font-size: 0.84rem;
      color: #e2e8f0;
      line-height: 1.6;
      white-space: pre-line;
    }
.cai .ai-result-actions {
      display: flex;
      flex-wrap: wrap;
      gap: 8px;
      padding-top: 10px;
      border-top: 1px solid rgba(255, 255, 255, 0.08);
    }
.cai .act-btn {
      padding: 6px 11px;
      border-radius: 7px;
      font-size: 0.76rem;
      font-weight: 700;
      border: 1px solid rgba(255, 255, 255, 0.14);
      background: rgba(255, 255, 255, 0.05);
      color: #e2e8f0;
      cursor: pointer;
      transition: all 0.16s ease;
    }
.cai .act-btn:hover { border-color: var(--teal); color: var(--teal); }
.cai .act-btn.primary {
      background: rgba(34, 211, 197, 0.16);
      border-color: rgba(34, 211, 197, 0.45);
      color: #5eead4;
    }
.cai .comments-feed {
      display: flex;
      flex-direction: column;
      gap: 12px;
      max-height: 520px;
      overflow-y: auto;
      padding-right: 4px;
    }
.cai .comment-item {
      padding: 12px;
      border-radius: 10px;
      background: #171e26;
      border: 1px solid rgba(255, 255, 255, 0.07);
      font-size: 0.82rem;
      transition: border-color 0.3s ease, box-shadow 0.3s ease;
    }
.cai .comment-item.just-added {
      border-color: var(--teal);
      box-shadow: 0 0 18px rgba(34, 211, 197, 0.28);
    }
.cai .comment-head {
      display: flex;
      align-items: center;
      justify-content: space-between;
      margin-bottom: 6px;
    }
.cai .comment-author {
      display: inline-flex;
      align-items: center;
      gap: 7px;
      font-weight: 700;
      color: #f8fafc;
    }
.cai .comment-time {
      font-size: 0.7rem;
      color: var(--text-slate);
    }
.cai .comment-text {
      color: #cbd5e1;
      line-height: 1.55;
      white-space: pre-line;
    }
.cai .demo-bottom-bar {
      margin-top: 18px;
      display: flex;
      align-items: center;
      justify-content: space-between;
      flex-wrap: wrap;
      gap: 12px;
      padding: 14px 20px;
      border-radius: var(--radius-md);
      background: rgba(8, 20, 22, 0.82);
      border: 1px solid var(--border-teal);
      font-size: 0.9rem;
      color: var(--text-light);
    }
.cai .ba-grid {
      display: grid;
      grid-template-columns: 1fr 1fr;
      gap: 20px;
      margin-top: 32px;
    }
.cai .ba-card {
      padding: 26px;
      border-radius: var(--radius-lg);
    }
.cai .ba-card.before {
      background: rgba(24, 14, 16, 0.72);
      border: 1px solid rgba(248, 113, 113, 0.25);
    }
.cai .ba-card.after {
      background: linear-gradient(145deg, rgba(8, 26, 26, 0.85), rgba(10, 24, 38, 0.85));
      border: 1px solid rgba(34, 211, 197, 0.36);
    }
.cai .ba-list {
      list-style: none;
      display: flex;
      flex-direction: column;
      gap: 11px;
      margin-top: 14px;
      font-size: 0.92rem;
      color: var(--text-light);
    }
.cai .bento-grid {
      display: grid;
      grid-template-columns: repeat(3, 1fr);
      gap: 18px;
      margin-top: 36px;
    }
.cai .bento-card {
      padding: 26px;
      display: flex;
      flex-direction: column;
      gap: 12px;
    }
.cai .bento-wide { grid-column: span 2; }
.cai .bento-icon {
      width: 42px;
      height: 42px;
      border-radius: 10px;
      display: inline-flex;
      align-items: center;
      justify-content: center;
      background: rgba(34, 211, 197, 0.12);
      border: 1px solid rgba(34, 211, 197, 0.28);
      color: var(--teal);
    }
.cai .bento-icon.sky {
      background: rgba(56, 189, 248, 0.14);
      border-color: rgba(56, 189, 248, 0.32);
      color: var(--sky);
    }
.cai .bento-card h3 { font-size: 1.15rem; font-weight: 700; }
.cai .bento-card p { font-size: 0.9rem; color: var(--text-light); opacity: 0.82; }
.cai .mini-diff {
      margin-top: auto;
      padding: 12px;
      border-radius: 10px;
      background: rgba(4, 10, 12, 0.78);
      border: 1px solid rgba(255, 255, 255, 0.08);
      font-size: 0.78rem;
      display: grid;
      grid-template-columns: 1fr 1fr;
      gap: 10px;
    }
.cai .security-panel {
      display: grid;
      grid-template-columns: 1.05fr 0.95fr;
      gap: 28px;
      align-items: center;
      padding: 34px;
    }
.cai .steps-grid {
      display: grid;
      grid-template-columns: repeat(5, 1fr);
      gap: 14px;
      margin-top: 34px;
    }
.cai .step-card {
      padding: 20px 18px;
    }
.cai .step-num {
      width: 32px;
      height: 32px;
      border-radius: 50%;
      background: linear-gradient(135deg, #22d3c5, #38bdf8);
      color: #031211;
      font-weight: 800;
      font-size: 0.85rem;
      display: inline-flex;
      align-items: center;
      justify-content: center;
      margin-bottom: 12px;
    }
.cai .step-card h3 { font-size: 0.96rem; font-weight: 700; margin-bottom: 6px; }
.cai .step-card p { font-size: 0.82rem; color: var(--text-light); opacity: 0.8; }
.cai .uc-tabs {
      display: flex;
      flex-wrap: wrap;
      gap: 8px;
      margin: 26px 0 18px;
    }
.cai .uc-tab {
      padding: 9px 16px;
      border-radius: var(--radius-pill);
      background: rgba(8, 20, 22, 0.82);
      border: 1px solid var(--border-teal);
      color: var(--text-light);
      font-size: 0.85rem;
      font-weight: 600;
      cursor: pointer;
      transition: all var(--transition);
    }
.cai .uc-tab.active {
      background: linear-gradient(135deg, #22d3c5, #14b8a6);
      color: #031211;
      border-color: transparent;
    }
.cai .uc-panel {
      padding: 28px;
      display: grid;
      grid-template-columns: 1fr 1.1fr;
      gap: 24px;
      align-items: start;
    }
.cai .uc-output-box {
      padding: 16px;
      border-radius: 12px;
      background: #081217;
      border: 1px solid rgba(56, 189, 248, 0.28);
      font-size: 0.84rem;
      color: #e2e8f0;
      line-height: 1.6;
      white-space: pre-line;
    }
.cai .faq-list {
      max-width: 820px;
      margin: 34px auto 0;
      display: flex;
      flex-direction: column;
      gap: 12px;
    }
.cai .faq-item {
      border-radius: var(--radius-md);
      background: var(--bg-glass);
      border: 1px solid var(--border-teal);
      overflow: hidden;
    }
.cai .faq-q {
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
.cai .faq-chev {
      color: var(--teal);
      transition: transform var(--transition);
      flex-shrink: 0;
    }
.cai .faq-item.open .faq-chev { transform: rotate(180deg); }
.cai .faq-a {
      display: none;
      padding: 0 22px 18px;
      font-size: 0.9rem;
      color: var(--text-light);
      opacity: 0.84;
      line-height: 1.65;
    }
.cai .faq-item.open .faq-a { display: block; }
.cai .cta-banner {
      padding: 58px 32px;
      border-radius: var(--radius-xl);
      text-align: center;
      background:
        radial-gradient(ellipse 70% 80% at 50% 0%, rgba(56, 189, 248, 0.18), transparent 70%),
        linear-gradient(145deg, rgba(8, 22, 24, 0.94), rgba(5, 14, 18, 0.98));
      border: 1px solid rgba(30, 227, 207, 0.34);
      box-shadow: 0 26px 70px rgba(0, 0, 0, 0.65), 0 0 42px rgba(34, 211, 197, 0.14);
    }
.cai .cta-banner h2 {
      font-size: clamp(1.9rem, 3.8vw, 2.8rem);
      font-weight: 800;
      letter-spacing: -0.03em;
      margin-bottom: 12px;
    }
.cai .cta-banner p {
      color: var(--text-light);
      opacity: 0.82;
      max-width: 560px;
      margin: 0 auto 26px;
      font-size: 1.02rem;
    }
.cai .footer {
      border-top: 1px solid rgba(30, 227, 207, 0.14);
      background: #030606;
      padding: 54px 0 32px;
    }
.cai .footer-grid {
      display: grid;
      grid-template-columns: 1.1fr 1.9fr;
      gap: 40px;
      padding-bottom: 30px;
      border-bottom: 1px solid rgba(255, 255, 255, 0.06);
      margin-bottom: 22px;
    }
.cai .suite-label {
      font-size: 0.72rem;
      font-weight: 700;
      letter-spacing: 0.12em;
      text-transform: uppercase;
      color: var(--text-slate);
      margin-bottom: 12px;
    }
.cai .suite-grid {
      display: flex;
      flex-wrap: wrap;
      gap: 8px;
    }
.cai .suite-link {
      padding: 7px 13px;
      border-radius: var(--radius-pill);
      background: rgba(8, 20, 22, 0.82);
      border: 1px solid rgba(30, 227, 207, 0.15);
      font-size: 0.8rem;
      font-weight: 600;
      color: var(--text-light);
      transition: all 0.16s ease;
    }
.cai .suite-link:hover { border-color: var(--teal); color: var(--teal); }
.cai .suite-link.current {
      background: rgba(56, 189, 248, 0.18);
      border-color: var(--sky);
      color: #7dd3fc;
    }
.cai .footer-bottom {
      display: flex;
      justify-content: space-between;
      align-items: center;
      flex-wrap: wrap;
      gap: 12px;
      font-size: 0.8rem;
      color: var(--text-slate);
    }
.cai .modal-backdrop {
      position: fixed;
      inset: 0;
      z-index: 250;
      background: rgba(2, 6, 8, 0.82);
      backdrop-filter: blur(8px);
      display: none;
      align-items: center;
      justify-content: center;
      padding: 20px;
    }
.cai .modal-backdrop.open { display: flex; }
.cai .modal-box {
      width: 100%;
      max-width: 470px;
      background: #081214;
      border: 1px solid var(--border-teal-strong);
      border-radius: var(--radius-lg);
      padding: 26px;
      position: relative;
      box-shadow: 0 30px 80px rgba(0, 0, 0, 0.8);
    }
.cai .modal-close {
      position: absolute;
      top: 16px;
      right: 16px;
      width: 34px;
      height: 34px;
      border-radius: 50%;
      background: rgba(255, 255, 255, 0.05);
      border: 1px solid rgba(255, 255, 255, 0.12);
      color: var(--text-white);
      cursor: pointer;
    }
.cai .install-steps {
      list-style: none;
      display: flex;
      flex-direction: column;
      gap: 14px;
      margin: 20px 0 24px;
    }
.cai .install-steps li {
      display: flex;
      align-items: flex-start;
      gap: 12px;
      font-size: 0.9rem;
      color: var(--text-light);
    }
.cai .step-badge {
      width: 24px;
      height: 24px;
      border-radius: 50%;
      background: rgba(34, 211, 197, 0.18);
      color: var(--teal);
      font-weight: 800;
      font-size: 0.76rem;
      display: inline-flex;
      align-items: center;
      justify-content: center;
      flex-shrink: 0;
    }
.cai .key-input-row {
      display: flex;
      gap: 8px;
      margin: 12px 0;
    }
.cai .key-input {
      flex: 1;
      background: #04090b;
      border: 1px solid rgba(56, 189, 248, 0.3);
      border-radius: 8px;
      padding: 9px 12px;
      font-family: var(--font-mono);
      font-size: 0.84rem;
      color: #f8fafc;
      outline: none;
    }
.cai .toast {
      position: fixed;
      right: 22px;
      bottom: 22px;
      z-index: 320;
      background: #091b1c;
      border: 1px solid var(--teal);
      color: var(--text-white);
      padding: 12px 18px;
      border-radius: 10px;
      font-size: 0.86rem;
      font-weight: 600;
      box-shadow: 0 12px 30px rgba(0, 0, 0, 0.65);
      opacity: 0;
      transform: translateY(12px);
      pointer-events: none;
      transition: all 0.22s ease;
    }
.cai .toast.show { opacity: 1; transform: translateY(0); }
@media (max-width: 1060px) {
.cai .float-pill { display: none; }
.cai .steps-grid { grid-template-columns: repeat(3, 1fr); }
}
@media (max-width: 880px) {
.cai .nav-links, .cai .nav-cta-desktop { display: none; }
.cai .hamburger { display: inline-flex; }
.cai .tm-grid, .cai .security-panel, .cai .uc-panel, .cai .ba-grid, .cai .footer-grid { grid-template-columns: 1fr; }
.cai .tm-left { border-right: none; border-bottom: 1px solid rgba(255, 255, 255, 0.08); }
.cai .bento-grid { grid-template-columns: 1fr; }
.cai .bento-wide { grid-column: span 1; }
.cai .hp-grid { grid-template-columns: 1fr; }
.cai .hp-arrow { transform: rotate(90deg); margin: 0 auto; }
.cai .steps-grid { grid-template-columns: repeat(2, 1fr); }
}
@media (max-width: 560px) {
.cai .section { padding: 62px 0; }
.cai .steps-grid, .cai .mini-diff { grid-template-columns: 1fr; }
.cai .hero-actions .btn { width: 100%; }
.cai .tm-left, .cai .tm-right { padding: 16px; }
}
/* keep the background layers visible inside LandingLayout */
.cai .bg-grid, .cai .bg-glow { z-index: 0; }
.cai main { position: relative; z-index: 1; }
`;
