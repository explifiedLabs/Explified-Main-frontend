import React, { useEffect, useRef } from "react";

/* Ported from secure_notes_by_explified_trello_power_up_landing_page.html. The markup and script are the original ones;
   all CSS is scoped under .snt. Navbar and Footer come from LandingLayout. */
export default function SecureNotesLanding() {
  const host = useRef(null);

  useEffect(() => {
    document.title =
      "Secure Notes by Explified — Private Notes for Every Trello Card";
    let meta = document.querySelector('meta[name="description"]');
    if (!meta) {
      meta = document.createElement("meta");
      meta.name = "description";
      document.head.appendChild(meta);
    }
    meta.content =
      "Secure Notes by Explified — Private Notes for Every Trello Card";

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
    <div className="snt">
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
          <svg width="20" height="20" viewBox="0 0 64 64" fill="none" aria-hidden="true">
            <path d="M32 3L8 13V30C8 46.5 18.4 58.6 32 62C45.6 58.6 56 46.5 56 30V13L32 3Z" fill="#0f2957" />
            <path d="M32 7.5L12 15.8V30C12 43.8 20.6 53.9 32 57.2C43.4 53.9 52 43.8 52 30V15.8L32 7.5Z" fill="#ffffff" />
            <path d="M32 11.5L16 18.2V30C16 41.3 22.8 49.8 32 52.8V11.5Z" fill="#0ea5e9" />
            <path d="M32 11.5V52.8C41.2 49.8 48 41.3 48 30V18.2L32 11.5Z" fill="#2563eb" />
            <path d="M23 32L29.5 38.5L42 25" stroke="#ffffff" stroke-width="5" stroke-linecap="round" stroke-linejoin="round" />
          </svg>
          <span>Trello Power-Up • Made by Explified • Member-Private Storage</span>
        </div>

        <h1 class="hero-title">
          Private, <span class="highlight">encrypted</span> notes
          <span class="slate">for every Trello card.</span>
        </h1>

        <p class="hero-subtitle">
          Track ideas, draft thoughts, and store sensitive info right inside your Trello cards. Secure Notes keeps your content visible only to you—without cluttering team comments.
        </p>

        <div class="hero-ctas">
          <a
            href="https://trello.com/power-ups/69de3fb048393f36756a1ffb"
            target="_blank"
            rel="noopener noreferrer"
            class="btn btn-primary"
          >
            Add Power-Up to Trello <span aria-hidden="true">→</span>
          </a>
          <a href="#demo" class="btn btn-secondary">
            Try Live Card Demo
          </a>
          <button type="button" class="btn btn-ghost open-install-modal">
            Quick Install Guide
          </button>
        </div>

        <div class="trust-strip" aria-label="Power-Up Categories">
          <span>Board Utilities</span>
          <span class="trust-dot" aria-hidden="true"></span>
          <span>Communication &amp; Collaboration</span>
          <span class="trust-dot" aria-hidden="true"></span>
          <span>Trello Member-Specific Storage</span>
          <span class="trust-dot" aria-hidden="true"></span>
          <span>Light &amp; Dark Mode</span>
        </div>

        
        <div class="hero-preview-wrap">
          <div class="hero-card-mock">
            <div class="hero-mock-bar">
              <div style="display:flex;align-items:center;gap:12px;">
                <div class="window-dots" aria-hidden="true">
                  <span></span><span></span><span></span>
                </div>
                <span style="font-size:0.84rem;font-weight:600;color:#cbd5e1;">Trello Card • Product Roadmap</span>
              </div>
              <span class="auth-pill">✓ Authenticated</span>
            </div>

            <div class="hero-mock-body">
              <div class="hero-mock-card-title">
                <h3>Q4 Launch — Landing Page</h3>
                <span class="private-indicator">
                  <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4">
                    <rect x="3" y="11" width="18" height="11" rx="2" />
                    <path d="M7 11V7a5 5 0 0 1 10 0v4" />
                  </svg>
                  Visible only to you
                </span>
              </div>

              <div class="hero-mock-secure-box">
                <div class="hero-mock-secure-head">
                  <span class="hero-mock-secure-title">
                    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="#60a5fa" stroke-width="2.2">
                      <rect x="3" y="11" width="18" height="11" rx="2" />
                      <path d="M7 11V7a5 5 0 0 1 10 0v4" />
                    </svg>
                    Secure Notes
                  </span>
                  <span style="font-size:0.74rem;color:#64748b;">Member-private storage</span>
                </div>
                <p class="hero-mock-note-text">
                  Draft talking points before stakeholder review: highlight 38% faster onboarding, verify enterprise pricing tier with Alex, and keep staging API key here temporarily.
                </p>
                <div class="hero-mock-actions">
                  <div style="display:flex;gap:8px;">
                    <span class="mini-btn mini-btn-green">Edit</span>
                    <span class="mini-btn mini-btn-blue">Copy</span>
                    <span class="mini-btn mini-btn-blue" style="background:#0284c7;">Share</span>
                  </div>
                  <span style="font-size:0.75rem;color:#94a3b8;">Only you can see this private note</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>

    
    <section id="demo">
      <div class="container">
        <div class="eyebrow">Live Card Demo</div>
        <h2 class="section-title">
          Experience Secure Notes <span class="muted">Inside a Trello Card</span>
        </h2>
        <p class="section-subtitle">
          Toggle between Trello Dark and Light modes, switch perspectives to verify privacy, edit your private note, copy it in one click, or share it straight to Comments.
        </p>

        
        <div class="demo-controls-bar">
          <div class="toggle-group" role="group" aria-label="Trello Theme Switcher">
            <button type="button" id="btnDarkMode" class="toggle-pill active">🌙 Trello Dark Mode</button>
            <button type="button" id="btnLightMode" class="toggle-pill">☀️ Trello Light Mode</button>
          </div>

          <div class="toggle-group" role="group" aria-label="Viewer Perspective Switcher">
            <button type="button" id="btnViewAuthor" class="toggle-pill active-blue">👤 Viewing as: You (Author)</button>
            <button type="button" id="btnViewTeammate" class="toggle-pill">👥 Viewing as: Teammate</button>
          </div>
        </div>

        
        <div id="trelloModal" class="trello-modal">
          <div class="tm-header">
            <div style="display:flex;align-items:center;gap:10px;">
              <span class="tm-list-tag">In Progress</span>
              <span style="font-size:0.82rem;color:var(--tm-muted);">in list Product Launch</span>
            </div>
            <span class="auth-pill" style="font-size:0.72rem;padding:4px 10px;">✓ Authenticated</span>
          </div>

          <div class="tm-split">
            
            <div class="tm-left">
              <div>
                <h3 class="tm-card-title">Q4 Launch — Landing Page</h3>
              </div>

              <div class="tm-action-pills">
                <span class="tm-pill">+ Add</span>
                <span class="tm-pill">Labels</span>
                <span class="tm-pill">Dates</span>
                <span class="tm-pill">Checklist</span>
                <span class="tm-pill">Members</span>
              </div>

              <div>
                <div class="tm-section-label">
                  <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                    <line x1="4" y1="6" x2="20" y2="6" />
                    <line x1="4" y1="12" x2="20" y2="12" />
                    <line x1="4" y1="18" x2="14" y2="18" />
                  </svg>
                  Description
                </div>
                <div class="tm-desc-box">
                  Finalize hero copy, interactive demo section, and QA checklist before Friday release.
                </div>
              </div>

              
              <div>
                <div class="tm-section-label">
                  <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="#3b82f6" stroke-width="2.2">
                    <rect x="3" y="11" width="18" height="11" rx="2" />
                    <path d="M7 11V7a5 5 0 0 1 10 0v4" />
                  </svg>
                  Secure Notes
                </div>

                <div class="sn-box">
                  
                  <div id="snAuthorView">
                    
                    <div id="snReadMode">
                      <div id="snReadText" class="sn-read-text"></div>
                      <div class="sn-btn-row">
                        <button type="button" id="snEditBtn" class="sn-btn sn-btn-save">Edit</button>
                      </div>
                      <div class="sn-privacy-foot">
                        <span>🔒</span>
                        <span>Only you can see this private note</span>
                      </div>
                    </div>

                    
                    <div id="snEditMode" style="display: none;">
                      <textarea id="snTextarea" class="sn-textarea" aria-label="Private Secure Note"></textarea>
                      <div class="sn-btn-row">
                        <button type="button" id="snSaveBtn" class="sn-btn sn-btn-save">Save</button>
                        <button type="button" id="snCopyBtn" class="sn-btn sn-btn-copy">Copy</button>
                        <button type="button" id="snShareBtn" class="sn-btn sn-btn-share">Share</button>
                        <button type="button" id="snCancelBtn" class="sn-btn sn-btn-cancel">Cancel</button>
                      </div>
                      <div class="sn-privacy-foot">
                        <span>🔒</span>
                        <span>Stored in Trello's member-specific private storage</span>
                      </div>
                    </div>
                  </div>

                  
                  <div id="snTeammateView" class="sn-locked-view" style="display: none;">
                    <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="#60a5fa" stroke-width="2">
                      <rect x="3" y="11" width="18" height="11" rx="2" />
                      <path d="M7 11V7a5 5 0 0 1 10 0v4" />
                    </svg>
                    <h4>Private to Each Trello Member</h4>
                    <p>
                      Teammates cannot see your Secure Notes. Each member has their own private, encrypted note space on this card.
                    </p>
                  </div>
                </div>
              </div>
            </div>

            
            <div class="tm-right">
              <div class="tm-section-label" style="margin-bottom: 4px;">
                <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                  <path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z" />
                </svg>
                Comments and activity
              </div>

              <div id="commentList" class="comment-list">
                <div class="comment-item">
                  <div class="comment-head">
                    <span class="comment-author"><span class="c-avatar">EX</span> Explified</span>
                    <span class="comment-time">10 minutes ago</span>
                  </div>
                  <div class="comment-body">Moved this card to In Progress for final QA review.</div>
                </div>
              </div>
            </div>
          </div>
        </div>

        
        <div class="demo-bottom-cta">
          <span style="font-size: 0.92rem; color: var(--text-slate);">
            Ready to keep private notes right inside your own Trello boards?
          </span>
          <a
            href="https://trello.com/power-ups/69de3fb048393f36756a1ffb"
            target="_blank"
            rel="noopener noreferrer"
            class="btn btn-primary btn-sm"
          >
            Install Secure Notes on Your Board →
          </a>
        </div>
      </div>
    </section>

    
    <section id="features">
      <div class="container">
        <div class="eyebrow">Key Features</div>
        <h2 class="section-title">
          Private by default. <span class="muted">Native to Trello.</span>
        </h2>
        <p class="section-subtitle">
          Everything you need to capture sensitive thoughts, drafts, and reminders inside Trello without ever leaking them to shared comments.
        </p>

        <div class="bento-grid">
          
          <div class="card bento-card span-4">
            <div>
              <div class="feature-icon blue" aria-hidden="true">
                <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                  <rect x="3" y="11" width="18" height="11" rx="2" />
                  <path d="M7 11V7a5 5 0 0 1 10 0v4" />
                </svg>
              </div>
              <h3>Private Notes per Card</h3>
              <p>
                Add personal notes to any card that only you can see. Perfect for internal thoughts, reminders, or sensitive data.
              </p>
            </div>
          </div>

          
          <div class="card bento-card span-4">
            <div>
              <div class="feature-icon" aria-hidden="true">
                <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                  <path d="M12 20h9" />
                  <path d="M16.5 3.5a2.121 2.121 0 0 1 3 3L7 19l-4 1 1-4L16.5 3.5z" />
                </svg>
              </div>
              <h3>Edit Mode for Clean UX</h3>
              <p>
                View notes in a clean, distraction-free layout. Switch to edit mode only when needed—no clutter.
              </p>
            </div>
          </div>

          
          <div class="card bento-card span-4">
            <div>
              <div class="feature-icon" aria-hidden="true">
                <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                  <rect x="9" y="9" width="13" height="13" rx="2" />
                  <path d="M5 15H4a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2h9a2 2 0 0 1 2 2v1" />
                </svg>
              </div>
              <h3>One-Click Copy</h3>
              <p>
                Quickly copy your notes to clipboard with a single click for use anywhere else.
              </p>
            </div>
          </div>

          
          <div class="card bento-card span-6">
            <div>
              <div class="feature-icon blue" aria-hidden="true">
                <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                  <path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z" />
                </svg>
              </div>
              <h3>Optional Share to Comments</h3>
              <p>
                Need to share something? Push your note directly to the card's comment section when required—giving you full control over what stays private and what goes public.
              </p>
            </div>
            <div style="display:flex;align-items:center;gap:10px;flex-wrap:wrap;">
              <span class="mini-btn mini-btn-blue" style="background:#0284c7;">Share to Comments →</span>
              <span style="font-size:0.8rem;color:var(--text-dim);">Instant publish when you're ready</span>
            </div>
          </div>

          
          <div class="card bento-card span-6">
            <div>
              <div class="feature-icon" aria-hidden="true">
                <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                  <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z" />
                  <polyline points="9 12 11 14 15 10" />
                </svg>
              </div>
              <h3>Secure Authentication</h3>
              <p>
                Connect your Trello account securely. Notes are stored privately using Trello's member-specific storage.
              </p>
            </div>
            <div class="auth-mini-box">
              <span class="auth-pill">✓ Authenticated</span>
              <span style="font-size:0.82rem;color:#cbd5e1;">Your Trello account is connected. Secure Notes is ready.</span>
            </div>
          </div>

          
          <div class="card bento-card span-12" style="grid-column: span 12;">
            <div style="display:grid;grid-template-columns:repeat(auto-fit, minmax(260px, 1fr));gap:24px;align-items:center;">
              <div>
                <div class="feature-icon blue" aria-hidden="true">
                  <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                    <circle cx="12" cy="12" r="5" />
                    <path d="M12 1v2M12 21v2M4.22 4.22l1.42 1.42M18.36 18.36l1.42 1.42M1 12h2M21 12h2M4.22 19.78l1.42-1.42M18.36 5.64l1.42-1.42" />
                  </svg>
                </div>
                <h3>Theme Adaptive UI</h3>
                <p>
                  Automatically adapts to Trello's light and dark modes for a seamless native experience—no harsh contrast or mismatched panels.
                </p>
              </div>

              <div class="theme-split-mini" aria-label="Light and Dark Theme Preview">
                <div class="theme-split-dark">
                  <div style="color:#60a5fa;margin-bottom:6px;">🌙 Dark Mode</div>
                  <div style="font-size:0.72rem;color:#94a3b8;">Matches Trello dark cards effortlessly.</div>
                </div>
                <div class="theme-split-light">
                  <div style="color:#2563eb;margin-bottom:6px;">☀️ Light Mode</div>
                  <div style="font-size:0.72rem;color:#5e6c84;">Crisp white native Trello card styling.</div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>

    
    <section id="how-it-works">
      <div class="container">
        <div class="eyebrow">How It Works</div>
        <h2 class="section-title">
          Private notes in <span class="muted">4 effortless steps.</span>
        </h2>
        <p class="section-subtitle">
          Enable Secure Notes from the
          <a
            href="https://trello.com/power-ups/69de3fb048393f36756a1ffb"
            target="_blank"
            rel="noopener noreferrer"
            class="inline-link"
          >
            Trello Power-Up Directory
          </a>
          and start writing in seconds.
        </p>

        <div class="steps-grid">
          <div class="card step-card">
            <div class="step-num">01</div>
            <h3>Open any Trello card</h3>
            <p>Jump into any existing or new card on your shared or personal Trello board.</p>
          </div>

          <div class="card step-card">
            <div class="step-num">02</div>
            <h3>Find the Secure Notes section</h3>
            <p>Locate the clean, native Secure Notes panel directly beneath the card description.</p>
          </div>

          <div class="card step-card">
            <div class="step-num">03</div>
            <h3>Click Edit to add your private note</h3>
            <p>Switch into Edit Mode to jot down reminders, drafts, or sensitive details.</p>
          </div>

          <div class="card step-card">
            <div class="step-num">04</div>
            <h3>Save and access it anytime</h3>
            <p>Your note is saved privately—visible only to you, with 1-click Copy or Share.</p>
          </div>
        </div>
      </div>
    </section>

    
    <section id="use-cases">
      <div class="container">
        <div class="eyebrow">Use Cases</div>
        <h2 class="section-title">
          Designed for how you <span class="muted">actually work.</span>
        </h2>

        <div class="usecase-layout">
          <div class="usecase-tabs" role="tablist" aria-label="Secure Notes Use Cases">
            <button type="button" class="usecase-tab active" data-uc="reminders" role="tab" aria-selected="true">
              <span>1. Personal reminders on shared boards</span>
              <span aria-hidden="true">→</span>
            </button>
            <button type="button" class="usecase-tab" data-uc="drafts" role="tab" aria-selected="false">
              <span>2. Drafting ideas before sharing</span>
              <span aria-hidden="true">→</span>
            </button>
            <button type="button" class="usecase-tab" data-uc="sensitive" role="tab" aria-selected="false">
              <span>3. Storing sensitive or temporary information</span>
              <span aria-hidden="true">→</span>
            </button>
            <button type="button" class="usecase-tab" data-uc="clutter" role="tab" aria-selected="false">
              <span>4. Keeping notes without cluttering card comments</span>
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
              <span>Can other board members or admins see my Secure Notes?</span>
              <span class="faq-icon" aria-hidden="true">+</span>
            </button>
            <div class="faq-answer">
              <div class="faq-answer-inner">
                No. Secure Notes are strictly private to your Trello account. Even board admins and other card members cannot view your private notes unless you explicitly click "Share" to post a copy to comments.
              </div>
            </div>
          </div>

          <div class="faq-item">
            <button type="button" class="faq-question" aria-expanded="false">
              <span>Where are my notes stored?</span>
              <span class="faq-icon" aria-hidden="true">+</span>
            </button>
            <div class="faq-answer">
              <div class="faq-answer-inner">
                Your notes are stored privately using Trello's member-specific storage via secure Trello authentication, keeping your data tied directly to your authenticated Trello account.
              </div>
            </div>
          </div>

          <div class="faq-item">
            <button type="button" class="faq-question" aria-expanded="false">
              <span>What happens when I click "Share"?</span>
              <span class="faq-icon" aria-hidden="true">+</span>
            </button>
            <div class="faq-answer">
              <div class="faq-answer-inner">
                Clicking "Share" pushes your current note text directly into the Trello card's public Comments &amp; Activity feed so your teammates can read and collaborate on it—while keeping your original note ready for future edits.
              </div>
            </div>
          </div>

          <div class="faq-item">
            <button type="button" class="faq-question" aria-expanded="false">
              <span>Does it work with Trello Light and Dark themes?</span>
              <span class="faq-icon" aria-hidden="true">+</span>
            </button>
            <div class="faq-answer">
              <div class="faq-answer-inner">
                Yes! Secure Notes features a Theme Adaptive UI that automatically detects and matches Trello's Light Mode and Dark Mode for a seamless native experience.
              </div>
            </div>
          </div>

          <div class="faq-item">
            <button type="button" class="faq-question" aria-expanded="false">
              <span>How do I disconnect or remove the Power-Up?</span>
              <span class="faq-icon" aria-hidden="true">+</span>
            </button>
            <div class="faq-answer">
              <div class="faq-answer-inner">
                You can disconnect your Trello account anytime from the Secure Notes authentication popup by clicking "Disconnect", or disable the Power-Up from your Trello board's Power-Ups menu.
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>

    
    <section style="padding-top: 20px;">
      <div class="container">
        <div class="cta-banner">
          <h2>Keep your private thoughts inside Trello.</h2>
          <p>
            Add encrypted, member-private notes to every Trello card without cluttering team comments. Made by Explified.
          </p>
          <div style="display:flex;flex-wrap:wrap;justify-content:center;gap:14px;">
            <a
              href="https://trello.com/power-ups/69de3fb048393f36756a1ffb"
              target="_blank"
              rel="noopener noreferrer"
              class="btn btn-primary"
            >
              Add Secure Notes to Trello <span aria-hidden="true">→</span>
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
        <svg width="42" height="42" viewBox="0 0 64 64" fill="none" aria-hidden="true">
          <path d="M32 3L8 13V30C8 46.5 18.4 58.6 32 62C45.6 58.6 56 46.5 56 30V13L32 3Z" fill="#0f2957" />
          <path d="M32 7.5L12 15.8V30C12 43.8 20.6 53.9 32 57.2C43.4 53.9 52 43.8 52 30V15.8L32 7.5Z" fill="#ffffff" />
          <path d="M32 11.5L16 18.2V30C16 41.3 22.8 49.8 32 52.8V11.5Z" fill="#0ea5e9" />
          <path d="M32 11.5V52.8C41.2 49.8 48 41.3 48 30V18.2L32 11.5Z" fill="#2563eb" />
          <path d="M23 32L29.5 38.5L42 25" stroke="#ffffff" stroke-width="5" stroke-linecap="round" stroke-linejoin="round" />
        </svg>
        <div>
          <h3 id="modalTitle" style="font-size:1.15rem;font-weight:700;">Quick Install Guide</h3>
          <p style="font-size:0.82rem;color:var(--text-slate);">Secure Notes by Explified • Trello Power-Up</p>
        </div>
      </div>

      <ol class="modal-steps">
        <li>
          <span class="modal-step-badge">1</span>
          <span>Open the official Secure Notes listing in the Trello Power-Up Directory.</span>
        </li>
        <li>
          <span class="modal-step-badge">2</span>
          <span>Click <strong style="color:#fff;">Add Power-Up</strong> and select any Trello board you want to protect.</span>
        </li>
        <li>
          <span class="modal-step-badge">3</span>
          <span>Open any card, connect your Trello account once, and start writing private notes.</span>
        </li>
      </ol>

      <div class="modal-actions">
        <a
          href="https://trello.com/power-ups/69de3fb048393f36756a1ffb"
          target="_blank"
          rel="noopener noreferrer"
          class="btn btn-primary"
        >
          Open Secure Notes in Trello Directory →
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

  const POWER_UP_URL = "https://trello.com/power-ups/69de3fb048393f36756a1ffb";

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

  function copyToClipboard(text, successMsg) {
    const temp = document.createElement("textarea");
    temp.value = text;
    temp.style.position = "fixed";
    temp.style.opacity = "0";
    document.body.appendChild(temp);
    temp.select();
    try {
      document.execCommand("copy");
      showToast(successMsg);
    } catch (err) {
      showToast("Copy failed — please copy manually.");
    }
    document.body.removeChild(temp);
  }

  root.querySelector("#privacyBtn")?.addEventListener("click", () => {
    showToast(
      "Privacy: Notes are stored privately in Trello member-specific storage.",
    );
  });
  root.querySelector("#supportBtn")?.addEventListener("click", () => {
    showToast("Support: support@explified.com");
  });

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
    copyToClipboard(POWER_UP_URL, "Secure Notes Power-Up link copied!");
    copyPowerUpBtn.textContent = "Copied!";
    setTimeout(() => {
      copyPowerUpBtn.textContent = "Copy Power-Up Link";
    }, 2000);
  });

  /* ----------------------------------------------------------------------
         4. INTERACTIVE SECURE NOTES PLAYGROUND
         ---------------------------------------------------------------------- */
  const trelloModal = root.querySelector("#trelloModal");
  const btnDarkMode = root.querySelector("#btnDarkMode");
  const btnLightMode = root.querySelector("#btnLightMode");
  const btnViewAuthor = root.querySelector("#btnViewAuthor");
  const btnViewTeammate = root.querySelector("#btnViewTeammate");

  const snAuthorView = root.querySelector("#snAuthorView");
  const snTeammateView = root.querySelector("#snTeammateView");
  const snReadMode = root.querySelector("#snReadMode");
  const snEditMode = root.querySelector("#snEditMode");
  const snReadText = root.querySelector("#snReadText");
  const snTextarea = root.querySelector("#snTextarea");
  const commentList = root.querySelector("#commentList");

  let savedNote =
    "Private reminder before Friday review:\n• Double-check pricing copy with Alex\n• Keep staging credentials out of public comments\n• Share final checklist once QA signs off";

  function syncReadView() {
    snReadText.textContent = savedNote;
    snTextarea.value = savedNote;
  }
  syncReadView();

  // Theme Switcher
  btnDarkMode.addEventListener("click", () => {
    trelloModal.classList.remove("light-theme");
    btnDarkMode.classList.add("active");
    btnLightMode.classList.remove("active");
  });
  btnLightMode.addEventListener("click", () => {
    trelloModal.classList.add("light-theme");
    btnLightMode.classList.add("active");
    btnDarkMode.classList.remove("active");
  });

  // Perspective Switcher
  btnViewAuthor.addEventListener("click", () => {
    snAuthorView.style.display = "block";
    snTeammateView.style.display = "none";
    btnViewAuthor.classList.add("active-blue");
    btnViewTeammate.classList.remove("active-blue");
  });
  btnViewTeammate.addEventListener("click", () => {
    snAuthorView.style.display = "none";
    snTeammateView.style.display = "block";
    btnViewTeammate.classList.add("active-blue");
    btnViewAuthor.classList.remove("active-blue");
  });

  // Read / Edit Mode Controls
  root.querySelector("#snEditBtn").addEventListener("click", () => {
    snTextarea.value = savedNote;
    snReadMode.style.display = "none";
    snEditMode.style.display = "block";
    snTextarea.focus();
  });

  root.querySelector("#snCancelBtn").addEventListener("click", () => {
    snEditMode.style.display = "none";
    snReadMode.style.display = "block";
  });

  root.querySelector("#snSaveBtn").addEventListener("click", () => {
    const val = snTextarea.value.trim();
    savedNote = val || 'Click "Edit" to add a private note...';
    syncReadView();
    snEditMode.style.display = "none";
    snReadMode.style.display = "block";
    showToast("Private note saved securely!");
  });

  root.querySelector("#snCopyBtn").addEventListener("click", () => {
    copyToClipboard(snTextarea.value, "Private note copied to clipboard!");
  });

  root.querySelector("#snShareBtn").addEventListener("click", () => {
    const text = snTextarea.value.trim();
    if (!text) {
      showToast("Write a note before sharing to comments.");
      return;
    }
    const item = document.createElement("div");
    item.className = "comment-item just-shared";
    const now = new Date();
    const timeStr = now.toLocaleTimeString([], {
      hour: "2-digit",
      minute: "2-digit",
    });
    item.innerHTML = `
          <div class="comment-head">
            <span class="comment-author"><span class="c-avatar">YO</span> You</span>
            <span class="comment-time">Just now • ${timeStr}</span>
          </div>
          <div class="comment-body"></div>
        `;
    item.querySelector(".comment-body").textContent = text;
    commentList.prepend(item);
    showToast("Shared note directly to card comments!");
    setTimeout(() => item.classList.remove("just-shared"), 1800);
  });

  /* ----------------------------------------------------------------------
         5. USE CASES INTERACTIVE SWITCHER
         ---------------------------------------------------------------------- */
  const useCases = {
    reminders: {
      tag: "Personal Reminders",
      title: "Personal reminders on shared boards",
      note: "“Follow up with Sarah about the enterprise discount before Thursday’s standup—don’t forget to bring Q3 usage numbers.”",
      why: "Keep your own action items attached directly to the relevant Trello card without spamming teammates with notifications.",
    },
    drafts: {
      tag: "Drafting Ideas",
      title: "Drafting ideas before sharing",
      note: "“Rough release announcement draft: Introducing Secure Notes—private, encrypted notes right inside Trello. Polish tone before posting to Comments.”",
      why: "Iterate on rough thoughts privately in Edit Mode, then click Share the moment your draft is ready for the team.",
    },
    sensitive: {
      tag: "Sensitive Info",
      title: "Storing sensitive or temporary information",
      note: "“Staging test account email + temporary review link for QA verification. Remove after Friday deployment.”",
      why: "Keep temporary credentials, internal numbers, or confidential context visible only to your authenticated Trello account.",
    },
    clutter: {
      tag: "Clean Collaboration",
      title: "Keeping notes without cluttering card comments",
      note: "“Scratchpad: Edge cases to test on iOS Safari, keyboard focus trap check, and dark-mode contrast audit.”",
      why: "Preserve a clean, signal-rich Comments & Activity feed for your team while keeping your personal scratchpad one click away.",
    },
  };

  const usecasePreview = root.querySelector("#usecasePreview");
  const usecaseTabs = root.querySelectorAll(".usecase-tab");

  function renderUseCase(key) {
    const data = useCases[key];
    usecasePreview.innerHTML = `
          <span class="private-indicator" style="margin-bottom:14px;">🔒 ${data.tag}</span>
          <h3 style="font-size:1.3rem;font-weight:700;margin-bottom:6px;">${data.title}</h3>
          <div class="usecase-note-box">${data.note}</div>
          <p style="font-size:0.92rem;color:var(--text-slate);line-height:1.65;">${data.why}</p>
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

  renderUseCase("reminders");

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
.snt {
      --bg-obsidian: #040808;
      --bg-card: #091313;
      --bg-card-glass: rgba(13, 30, 30, 0.65);
      --border-subtle: rgba(45, 212, 191, 0.14);
      --border-strong: rgba(45, 212, 191, 0.36);
      --accent-teal: #2dd4bf;
      --accent-teal-dark: #14b8a6;
      --accent-blue: #3b82f6;
      --accent-blue-dark: #2563eb;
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
.snt *,
.snt *::before,
.snt *::after {
      box-sizing: border-box;
      margin: 0;
      padding: 0;
    }
.snt {
      scroll-behavior: smooth;
      background-color: var(--bg-obsidian);
      color: var(--text-white);
      font-family: var(--font-sans);
      -webkit-font-smoothing: antialiased;
      -moz-osx-font-smoothing: grayscale;
    }
.snt {
      background-color: var(--bg-obsidian);
      color: var(--text-white);
      line-height: 1.6;
      overflow-x: hidden;
      position: relative;
    }
.snt .bg-grid-layer {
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
.snt .bg-glow-top {
      position: fixed;
      top: -190px;
      left: 50%;
      transform: translateX(-50%);
      width: 960px;
      max-width: 125vw;
      height: 540px;
      background:
        radial-gradient(ellipse at 45% 40%, rgba(45, 212, 191, 0.14) 0%, rgba(20, 184, 166, 0.05) 42%, transparent 72%),
        radial-gradient(ellipse at 65% 50%, rgba(59, 130, 246, 0.09) 0%, transparent 65%);
      z-index: -1;
      pointer-events: none;
    }
.snt a {
      color: inherit;
      text-decoration: none;
    }
.snt button,
.snt input,
.snt textarea {
      font-family: inherit;
      color: inherit;
    }
.snt .container {
      width: 100%;
      max-width: 1180px;
      margin: 0 auto;
      padding: 0 20px;
    }
.snt section {
      padding: 88px 0;
      position: relative;
    }
.snt .btn {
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
.snt .btn-primary {
      background: linear-gradient(135deg, #2dd4bf 0%, #14b8a6 100%);
      color: #031312;
      box-shadow: 0 0 26px rgba(45, 212, 191, 0.34), inset 0 1px 0 rgba(255, 255, 255, 0.42);
    }
.snt .btn-primary:hover {
      transform: translateY(-2px);
      box-shadow: 0 8px 34px rgba(45, 212, 191, 0.52), inset 0 1px 0 rgba(255, 255, 255, 0.55);
    }
.snt .btn-secondary {
      background: rgba(9, 19, 19, 0.85);
      color: var(--text-white);
      border-color: var(--border-strong);
      backdrop-filter: blur(8px);
    }
.snt .btn-secondary:hover {
      background: rgba(20, 184, 166, 0.12);
      border-color: var(--accent-teal);
      transform: translateY(-2px);
    }
.snt .btn-ghost {
      background: transparent;
      color: var(--text-slate);
      padding: 10px 16px;
    }
.snt .btn-ghost:hover {
      color: var(--accent-teal);
    }
.snt .btn-sm {
      padding: 9px 18px;
      font-size: 0.86rem;
    }
.snt .card {
      background: linear-gradient(180deg, var(--bg-card-glass) 0%, rgba(9, 19, 19, 0.95) 100%);
      border: 1px solid var(--border-subtle);
      border-radius: var(--radius-lg);
      backdrop-filter: blur(12px);
      transition: border-color var(--transition), transform var(--transition), box-shadow var(--transition);
    }
.snt .card:hover {
      border-color: var(--border-strong);
      transform: translateY(-2px);
      box-shadow: 0 18px 42px -18px rgba(0, 0, 0, 0.8), 0 0 28px -10px rgba(45, 212, 191, 0.16);
    }
.snt .eyebrow {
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
.snt .eyebrow::before {
      content: '';
      width: 24px;
      height: 1.5px;
      background: var(--accent-teal);
    }
.snt .section-title {
      font-size: clamp(2rem, 4vw, 2.85rem);
      font-weight: 800;
      letter-spacing: -0.03em;
      line-height: 1.12;
      margin-bottom: 14px;
    }
.snt .section-title .muted {
      color: var(--text-slate);
    }
.snt .section-subtitle {
      color: var(--text-slate);
      font-size: 1.04rem;
      max-width: 650px;
    }
.snt .hamburger {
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
.snt .hero {
      padding: 72px 0 56px;
      text-align: center;
    }
.snt .hero-badge {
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
.snt .hero-title {
      font-size: clamp(2.55rem, 5.8vw, 4.4rem);
      font-weight: 800;
      line-height: 1.08;
      letter-spacing: -0.035em;
      max-width: 900px;
      margin: 0 auto 22px;
    }
.snt .hero-title .highlight {
      color: var(--text-white);
      position: relative;
      display: inline-block;
    }
.snt .hero-title .highlight::after {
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
.snt .hero-title .slate {
      color: var(--text-slate);
      display: block;
      margin-top: 8px;
    }
.snt .hero-subtitle {
      font-size: clamp(1rem, 1.5vw, 1.15rem);
      color: var(--text-slate);
      max-width: 700px;
      margin: 0 auto 34px;
      line-height: 1.65;
    }
.snt .hero-ctas {
      display: flex;
      flex-wrap: wrap;
      align-items: center;
      justify-content: center;
      gap: 14px;
      margin-bottom: 34px;
    }
.snt .trust-strip {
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
      margin-bottom: 48px;
    }
.snt .trust-dot {
      width: 4px;
      height: 4px;
      border-radius: 50%;
      background: rgba(45, 212, 191, 0.45);
    }
.snt .hero-preview-wrap {
      position: relative;
      max-width: 780px;
      margin: 0 auto;
      text-align: left;
    }
.snt .hero-card-mock {
      border-radius: 22px;
      border: 1px solid rgba(45, 212, 191, 0.25);
      background: linear-gradient(160deg, #161b22 0%, #0f141a 100%);
      box-shadow: 0 32px 90px -20px rgba(0, 0, 0, 0.88), 0 0 60px -16px rgba(59, 130, 246, 0.2);
      overflow: hidden;
    }
.snt .hero-mock-bar {
      display: flex;
      align-items: center;
      justify-content: space-between;
      padding: 13px 20px;
      background: rgba(255, 255, 255, 0.03);
      border-bottom: 1px solid rgba(255, 255, 255, 0.07);
      gap: 12px;
      flex-wrap: wrap;
    }
.snt .window-dots {
      display: flex;
      gap: 6px;
    }
.snt .window-dots span {
      width: 10px;
      height: 10px;
      border-radius: 50%;
    }
.snt .window-dots span:nth-child(1) { background: #ef4444; }
.snt .window-dots span:nth-child(2) { background: #f59e0b; }
.snt .window-dots span:nth-child(3) { background: #22c55e; }
.snt .auth-pill {
      display: inline-flex;
      align-items: center;
      gap: 6px;
      padding: 5px 12px;
      border-radius: var(--radius-pill);
      background: rgba(16, 185, 129, 0.14);
      border: 1px solid rgba(16, 185, 129, 0.45);
      color: #6ee7b7;
      font-size: 0.76rem;
      font-weight: 700;
    }
.snt .hero-mock-body {
      padding: 24px;
      display: flex;
      flex-direction: column;
      gap: 18px;
    }
.snt .hero-mock-card-title {
      display: flex;
      align-items: center;
      justify-content: space-between;
      gap: 12px;
      flex-wrap: wrap;
    }
.snt .hero-mock-card-title h3 {
      font-size: 1.15rem;
      font-weight: 700;
      color: #f8fafc;
    }
.snt .private-indicator {
      display: inline-flex;
      align-items: center;
      gap: 6px;
      font-size: 0.76rem;
      font-weight: 600;
      color: #93c5fd;
      background: rgba(37, 99, 235, 0.15);
      border: 1px solid rgba(59, 130, 246, 0.35);
      padding: 4px 11px;
      border-radius: var(--radius-pill);
    }
.snt .hero-mock-secure-box {
      background: #1c2128;
      border: 1px solid rgba(59, 130, 246, 0.32);
      border-radius: 14px;
      padding: 16px 18px;
      box-shadow: inset 0 1px 0 rgba(255, 255, 255, 0.04);
    }
.snt .hero-mock-secure-head {
      display: flex;
      align-items: center;
      justify-content: space-between;
      margin-bottom: 10px;
    }
.snt .hero-mock-secure-title {
      display: inline-flex;
      align-items: center;
      gap: 8px;
      font-size: 0.88rem;
      font-weight: 700;
      color: #f1f5f9;
    }
.snt .hero-mock-note-text {
      font-size: 0.9rem;
      color: #cbd5e1;
      line-height: 1.6;
      margin-bottom: 14px;
    }
.snt .hero-mock-actions {
      display: flex;
      align-items: center;
      justify-content: space-between;
      flex-wrap: wrap;
      gap: 10px;
    }
.snt .mini-btn {
      padding: 6px 13px;
      border-radius: 6px;
      font-size: 0.78rem;
      font-weight: 600;
      border: none;
    }
.snt .mini-btn-green { background: #16a34a; color: #ffffff; }
.snt .mini-btn-blue { background: #2563eb; color: #ffffff; }
.snt .demo-controls-bar {
      display: flex;
      flex-wrap: wrap;
      align-items: center;
      justify-content: space-between;
      gap: 14px;
      margin: 34px 0 22px;
      padding: 14px 18px;
      border-radius: var(--radius-md);
      background: rgba(9, 19, 19, 0.88);
      border: 1px solid var(--border-subtle);
    }
.snt .toggle-group {
      display: inline-flex;
      background: rgba(4, 8, 8, 0.9);
      border: 1px solid rgba(45, 212, 191, 0.2);
      border-radius: var(--radius-pill);
      padding: 4px;
      gap: 4px;
    }
.snt .toggle-pill {
      border: none;
      background: transparent;
      color: var(--text-slate);
      font-size: 0.83rem;
      font-weight: 600;
      padding: 8px 15px;
      border-radius: var(--radius-pill);
      cursor: pointer;
      transition: all var(--transition);
    }
.snt .toggle-pill.active {
      background: linear-gradient(135deg, #2dd4bf, #14b8a6);
      color: #031312;
      box-shadow: 0 0 16px rgba(45, 212, 191, 0.35);
    }
.snt .toggle-pill.active-blue {
      background: linear-gradient(135deg, #3b82f6, #2563eb);
      color: #ffffff;
      box-shadow: 0 0 16px rgba(59, 130, 246, 0.35);
    }
.snt .trello-modal {
      --tm-bg: #22272b;
      --tm-surface: #1d2125;
      --tm-input: #161a1d;
      --tm-border: rgba(255, 255, 255, 0.1);
      --tm-text: #b6c2cf;
      --tm-heading: #f1f5f9;
      --tm-muted: #8c9bab;
      --tm-pill-bg: #2c333a;

      background: var(--tm-bg);
      color: var(--tm-text);
      border: 1px solid var(--tm-border);
      border-radius: 18px;
      overflow: hidden;
      box-shadow: 0 28px 80px -20px rgba(0, 0, 0, 0.82);
      transition: background 0.25s ease, color 0.25s ease, border-color 0.25s ease;
    }
.snt .trello-modal.light-theme {
      --tm-bg: #f1f2f4;
      --tm-surface: #ffffff;
      --tm-input: #ffffff;
      --tm-border: #d0d7de;
      --tm-text: #172b4d;
      --tm-heading: #172b4d;
      --tm-muted: #5e6c84;
      --tm-pill-bg: #e4e6ea;
    }
.snt .tm-header {
      padding: 18px 24px;
      border-bottom: 1px solid var(--tm-border);
      display: flex;
      align-items: center;
      justify-content: space-between;
      gap: 12px;
      flex-wrap: wrap;
    }
.snt .tm-list-tag {
      font-size: 0.74rem;
      font-weight: 700;
      padding: 3px 9px;
      border-radius: 6px;
      background: var(--tm-pill-bg);
      color: var(--tm-heading);
    }
.snt .tm-split {
      display: grid;
      grid-template-columns: 1.25fr 0.85fr;
    }
.snt .tm-left {
      padding: 24px;
      border-right: 1px solid var(--tm-border);
      display: flex;
      flex-direction: column;
      gap: 20px;
    }
.snt .tm-right {
      padding: 24px;
      background: var(--tm-surface);
      display: flex;
      flex-direction: column;
      gap: 14px;
    }
.snt .tm-card-title {
      font-size: 1.3rem;
      font-weight: 800;
      color: var(--tm-heading);
      letter-spacing: -0.02em;
    }
.snt .tm-action-pills {
      display: flex;
      flex-wrap: wrap;
      gap: 8px;
    }
.snt .tm-pill {
      font-size: 0.78rem;
      font-weight: 600;
      padding: 6px 12px;
      border-radius: 6px;
      background: var(--tm-pill-bg);
      color: var(--tm-heading);
    }
.snt .tm-section-label {
      display: flex;
      align-items: center;
      gap: 8px;
      font-size: 0.88rem;
      font-weight: 700;
      color: var(--tm-heading);
      margin-bottom: 8px;
    }
.snt .tm-desc-box {
      padding: 12px 14px;
      border-radius: 8px;
      background: var(--tm-input);
      border: 1px solid var(--tm-border);
      font-size: 0.88rem;
      color: var(--tm-muted);
    }
.snt .sn-box {
      padding: 16px;
      border-radius: 12px;
      background: var(--tm-surface);
      border: 1px solid rgba(59, 130, 246, 0.35);
    }
.snt .sn-read-text {
      font-size: 0.92rem;
      line-height: 1.65;
      color: var(--tm-heading);
      white-space: pre-wrap;
      margin-bottom: 14px;
    }
.snt .sn-textarea {
      width: 100%;
      min-height: 112px;
      padding: 12px;
      border-radius: 8px;
      background: var(--tm-input);
      border: 1px solid var(--tm-border);
      color: var(--tm-heading);
      font-size: 0.9rem;
      line-height: 1.55;
      resize: vertical;
      outline: none;
      margin-bottom: 12px;
    }
.snt .sn-textarea:focus {
      border-color: var(--accent-blue);
      box-shadow: 0 0 0 3px rgba(59, 130, 246, 0.18);
    }
.snt .sn-btn-row {
      display: flex;
      flex-wrap: wrap;
      align-items: center;
      gap: 8px;
    }
.snt .sn-btn {
      padding: 7px 14px;
      border-radius: 6px;
      font-size: 0.82rem;
      font-weight: 600;
      border: none;
      cursor: pointer;
      transition: opacity 0.18s ease, transform 0.18s ease;
    }
.snt .sn-btn:hover {
      opacity: 0.92;
      transform: translateY(-1px);
    }
.snt .sn-btn-save { background: #16a34a; color: #ffffff; }
.snt .sn-btn-copy { background: #2563eb; color: #ffffff; }
.snt .sn-btn-share { background: #0284c7; color: #ffffff; }
.snt .sn-btn-cancel {
      background: var(--tm-pill-bg);
      color: var(--tm-heading);
    }
.snt .sn-privacy-foot {
      margin-top: 10px;
      font-size: 0.76rem;
      color: var(--tm-muted);
      display: flex;
      align-items: center;
      gap: 6px;
    }
.snt .sn-locked-view {
      padding: 22px 16px;
      text-align: center;
      border-radius: 10px;
      background: var(--tm-input);
      border: 1px dashed var(--tm-border);
    }
.snt .sn-locked-view h4 {
      font-size: 0.94rem;
      font-weight: 700;
      color: var(--tm-heading);
      margin: 8px 0 4px;
    }
.snt .sn-locked-view p {
      font-size: 0.82rem;
      color: var(--tm-muted);
    }
.snt .comment-list {
      display: flex;
      flex-direction: column;
      gap: 12px;
      max-height: 360px;
      overflow-y: auto;
    }
.snt .comment-item {
      padding: 12px 14px;
      border-radius: 10px;
      background: var(--tm-bg);
      border: 1px solid var(--tm-border);
      transition: border-color 0.3s ease, box-shadow 0.3s ease;
    }
.snt .comment-item.just-shared {
      border-color: var(--accent-teal);
      box-shadow: 0 0 18px rgba(45, 212, 191, 0.28);
    }
.snt .comment-head {
      display: flex;
      align-items: center;
      justify-content: space-between;
      gap: 8px;
      margin-bottom: 6px;
      font-size: 0.78rem;
    }
.snt .comment-author {
      font-weight: 700;
      color: var(--tm-heading);
      display: inline-flex;
      align-items: center;
      gap: 7px;
    }
.snt .c-avatar {
      width: 22px;
      height: 22px;
      border-radius: 50%;
      background: linear-gradient(135deg, #3b82f6, #1d4ed8);
      color: #ffffff;
      font-size: 0.65rem;
      font-weight: 800;
      display: inline-flex;
      align-items: center;
      justify-content: center;
    }
.snt .comment-time {
      color: var(--tm-muted);
      font-size: 0.72rem;
    }
.snt .comment-body {
      font-size: 0.85rem;
      color: var(--tm-text);
      white-space: pre-wrap;
    }
.snt .demo-bottom-cta {
      margin-top: 22px;
      display: flex;
      align-items: center;
      justify-content: space-between;
      gap: 14px;
      flex-wrap: wrap;
      padding: 16px 22px;
      border-radius: var(--radius-md);
      background: rgba(9, 19, 19, 0.82);
      border: 1px solid var(--border-subtle);
    }
.snt .bento-grid {
      display: grid;
      grid-template-columns: repeat(12, 1fr);
      gap: 20px;
      margin-top: 40px;
    }
.snt .bento-card {
      padding: 28px;
      display: flex;
      flex-direction: column;
      justify-content: space-between;
      gap: 18px;
    }
.snt .span-4 { grid-column: span 4; }
.snt .span-6 { grid-column: span 6; }
.snt .feature-icon {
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
.snt .feature-icon.blue {
      background: rgba(59, 130, 246, 0.12);
      border-color: rgba(59, 130, 246, 0.3);
      color: #60a5fa;
    }
.snt .bento-card h3 {
      font-size: 1.2rem;
      font-weight: 700;
      margin-bottom: 8px;
      color: var(--text-white);
    }
.snt .bento-card p {
      font-size: 0.93rem;
      color: var(--text-slate);
      line-height: 1.6;
    }
.snt .auth-mini-box {
      padding: 16px;
      border-radius: 12px;
      background: #0d151b;
      border: 1px solid rgba(16, 185, 129, 0.28);
      display: flex;
      flex-direction: column;
      align-items: flex-start;
      gap: 8px;
    }
.snt .theme-split-mini {
      display: grid;
      grid-template-columns: 1fr 1fr;
      border-radius: 12px;
      overflow: hidden;
      border: 1px solid rgba(255, 255, 255, 0.12);
      font-size: 0.76rem;
      font-weight: 600;
    }
.snt .theme-split-dark {
      background: #1d2125;
      color: #e2e8f0;
      padding: 14px;
    }
.snt .theme-split-light {
      background: #f1f2f4;
      color: #172b4d;
      padding: 14px;
    }
.snt .steps-grid {
      display: grid;
      grid-template-columns: repeat(4, 1fr);
      gap: 18px;
      margin-top: 40px;
    }
.snt .step-card {
      padding: 24px;
    }
.snt .step-num {
      font-size: 2rem;
      font-weight: 800;
      color: rgba(45, 212, 191, 0.3);
      line-height: 1;
      margin-bottom: 14px;
    }
.snt .step-card h3 {
      font-size: 1.05rem;
      font-weight: 700;
      margin-bottom: 8px;
    }
.snt .step-card p {
      font-size: 0.88rem;
      color: var(--text-slate);
    }
.snt .inline-link {
      color: var(--accent-teal);
      text-decoration: underline;
      text-underline-offset: 3px;
    }
.snt .usecase-layout {
      display: grid;
      grid-template-columns: 0.95fr 1.05fr;
      gap: 24px;
      margin-top: 36px;
      align-items: start;
    }
.snt .usecase-tabs {
      display: flex;
      flex-direction: column;
      gap: 10px;
    }
.snt .usecase-tab {
      text-align: left;
      padding: 16px 20px;
      border-radius: var(--radius-md);
      background: rgba(9, 19, 19, 0.82);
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
.snt .usecase-tab:hover {
      border-color: var(--border-strong);
      color: var(--text-white);
    }
.snt .usecase-tab.active {
      background: rgba(45, 212, 191, 0.12);
      border-color: var(--accent-teal);
      color: var(--text-white);
      box-shadow: 0 0 24px -8px rgba(45, 212, 191, 0.35);
    }
.snt .usecase-preview {
      padding: 28px;
    }
.snt .usecase-note-box {
      margin: 18px 0;
      padding: 16px 18px;
      border-radius: 12px;
      background: #10181d;
      border: 1px solid rgba(59, 130, 246, 0.32);
      font-size: 0.92rem;
      color: #e2e8f0;
      line-height: 1.65;
    }
.snt .faq-list {
      max-width: 820px;
      margin: 36px auto 0;
      display: flex;
      flex-direction: column;
      gap: 12px;
    }
.snt .faq-item {
      border-radius: var(--radius-md);
      background: var(--bg-card);
      border: 1px solid var(--border-subtle);
      overflow: hidden;
      transition: border-color var(--transition);
    }
.snt .faq-item.open {
      border-color: var(--border-strong);
    }
.snt .faq-question {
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
.snt .faq-icon {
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
.snt .faq-item.open .faq-icon {
      transform: rotate(45deg);
    }
.snt .faq-answer {
      max-height: 0;
      overflow: hidden;
      transition: max-height 0.28s ease;
    }
.snt .faq-answer-inner {
      padding: 0 22px 20px;
      font-size: 0.93rem;
      color: var(--text-slate);
      line-height: 1.65;
    }
.snt .cta-banner {
      padding: 58px 32px;
      text-align: center;
      border-radius: 26px;
      background:
        radial-gradient(ellipse 70% 80% at 50% 0%, rgba(45, 212, 191, 0.18), transparent 70%),
        linear-gradient(180deg, rgba(11, 24, 24, 0.95) 0%, rgba(6, 13, 13, 0.98) 100%);
      border: 1px solid rgba(45, 212, 191, 0.3);
      box-shadow: 0 24px 70px -20px rgba(0, 0, 0, 0.82), 0 0 50px -15px rgba(45, 212, 191, 0.18);
    }
.snt .cta-banner h2 {
      font-size: clamp(1.9rem, 4vw, 2.85rem);
      font-weight: 800;
      letter-spacing: -0.03em;
      margin-bottom: 14px;
    }
.snt .cta-banner p {
      color: var(--text-slate);
      max-width: 580px;
      margin: 0 auto 28px;
      font-size: 1.02rem;
    }
.snt .modal-backdrop {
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
.snt .modal-backdrop.open {
      display: flex;
    }
.snt .modal-box {
      width: 100%;
      max-width: 460px;
      padding: 28px;
      position: relative;
      box-shadow: 0 30px 80px rgba(0, 0, 0, 0.85), 0 0 40px rgba(45, 212, 191, 0.16);
    }
.snt .modal-close {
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
.snt .modal-close:hover {
      color: var(--text-white);
      border-color: var(--accent-teal);
    }
.snt .modal-steps {
      list-style: none;
      display: flex;
      flex-direction: column;
      gap: 14px;
      margin: 22px 0 24px;
    }
.snt .modal-steps li {
      display: flex;
      align-items: flex-start;
      gap: 12px;
      font-size: 0.92rem;
      color: #cbd5e1;
    }
.snt .modal-step-badge {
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
.snt .modal-actions {
      display: flex;
      flex-direction: column;
      gap: 10px;
    }
.snt .toast {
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
.snt .toast.show {
      opacity: 1;
      transform: translateY(0);
    }
@media (max-width: 960px) {
.snt .hamburger { display: inline-flex; }
.snt .tm-split,
.snt .usecase-layout { grid-template-columns: 1fr; }
.snt .tm-left { border-right: none; border-bottom: 1px solid var(--tm-border); }
.snt .span-4,
.snt .span-6 { grid-column: span 12; }
.snt .steps-grid { grid-template-columns: repeat(2, 1fr); }
}
@media (max-width: 600px) {
.snt section { padding: 64px 0; }
.snt .steps-grid { grid-template-columns: 1fr; }
.snt .hero-ctas .btn { width: 100%; }
.snt .toggle-group { width: 100%; justify-content: center; }
.snt .toggle-pill { flex: 1; text-align: center; padding: 8px 10px; font-size: 0.78rem; }
}
.snt .bg-grid-layer, .snt .bg-glow-top { display:none }
html:has(.snt) { scroll-behavior:smooth }
.snt { overflow-x:clip }
.snt .page-stage { position:relative; isolation:isolate; clip-path:inset(0); background:var(--bg-obsidian) }
.snt .hero { padding-top:144px }
.snt section[id] { scroll-margin-top:96px }
.snt .modal-backdrop, .snt .toast { z-index:10000 }
`;
