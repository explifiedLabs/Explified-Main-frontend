import React, { useEffect, useRef } from "react";

/* Ported from vidsum_copilot_for_youtube_landing_page.html. The markup and script are the original ones;
   all CSS is scoped under .vs. Navbar and Footer come from LandingLayout. */
export default function VidSumLanding() {
  const host = useRef(null);

  useEffect(() => {
    document.title = 'VidSum Copilot For YouTube: YouTube Summariser — By Explified';
    let meta = document.querySelector('meta[name="description"]');
    if (!meta) {
      meta = document.createElement("meta");
      meta.name = "description";
      document.head.appendChild(meta);
    }
    meta.content = 'VidSum Copilot For YouTube: YouTube Summariser — By Explified';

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
    <div className="vs">
      <style>{CSS}</style>
      <div ref={host} />
    </div>
  );
}

const MARKUP = String.raw`<div class="bg-grid" aria-hidden="true"></div>
  <div class="bg-glow" aria-hidden="true"></div>

  <!-- Reusable SVG Definitions (Explified Origami + VidSum Copilot Crimson Screen & Bot) -->
  <svg width="0" height="0" style="position:absolute;" aria-hidden="true">
    <defs>
      <linearGradient id="expTriGrad" x1="0" y1="0" x2="1" y2="1">
        <stop offset="0%" stop-color="#1ad1c1" />
        <stop offset="100%" stop-color="#0f766e" />
      </linearGradient>
      <linearGradient id="vsCrimsonGrad" x1="0" y1="0" x2="1" y2="1">
        <stop offset="0%" stop-color="#ff2e3b" />
        <stop offset="100%" stop-color="#c81422" />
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
          <span>CHROME EXTENSION · TOOLS · BY EXPLIFIED</span>
        </div>

        <h1 class="hero-title">
          Skip endless scrolling.
          <span class="slate">Get the core of any video <span class="underline-teal">in a click.</span></span>
        </h1>

        <p class="hero-sub">
          Concise, AI-powered summaries of YouTube lectures, podcasts, tutorials, and news clips — right from your browser, for any video with subtitles or transcripts.
        </p>

        <div class="hero-actions">
          <a
            href="https://chromewebstore.google.com/detail/vidsum-copilot-for-youtub/jmdecmahfbajaffljohfdlbdmkbngggj"
            target="_blank"
            rel="noopener noreferrer"
            class="btn btn-primary"
          >
            Add to Chrome <span aria-hidden="true">→</span>
          </a>
          <a href="#demo" class="btn btn-secondary">Try Live Studio</a>
          <button type="button" class="btn-ghost" id="openInstallHero">Quick Install Guide</button>
        </div>

        <!-- Hero Browser Mockup faithful to VidSum Copilot layout -->
        <div class="hero-browser" aria-label="VidSum Copilot Extension Preview">
          <div class="browser-topbar">
            <div class="traffic-dots" aria-hidden="true"><span></span><span></span><span></span></div>
            <div class="browser-url">https://www.youtube.com/watch?v=deadlocks-cpu-scheduling</div>
          </div>

          <div class="hero-app-layout">
            <div class="hero-sidebar">
              <div style="display:flex;align-items:center;gap:8px;padding:2px 6px 10px;border-bottom:1px solid rgba(255,255,255,0.06);margin-bottom:4px;">
                <svg width="20" height="20" viewBox="0 0 36 36" fill="none" aria-hidden="true">
                  <polygon points="3,18 29,3 29,33" fill="url(#expTriGrad)" />
                  <polygon points="3,18 29,18 29,33" fill="#0f766e" />
                </svg>
                <strong style="font-size:0.86rem;">Explified</strong>
              </div>
              <div class="hs-pill active">▶ Summarize</div>
              <div class="hs-pill">◈ Explore</div>
            </div>

            <div class="hero-main">
              <div style="text-align:center;font-size:1.1rem;font-weight:800;letter-spacing:-0.02em;">Summarize YouTube Videos</div>

              <div class="hero-main-grid">
                <div class="yt-thumb-mock">
                  <svg width="46" height="32" viewBox="0 0 46 32" fill="none" aria-hidden="true" style="margin-bottom:8px;">
                    <rect width="46" height="32" rx="8" fill="url(#vsCrimsonGrad)" />
                    <polygon points="19,10 19,22 30,16" fill="#ffffff" />
                  </svg>
                  <div style="font-size:0.8rem;font-weight:700;color:#f1f5f9;">Operating Systems Lecture</div>
                  <div class="mono" style="font-size:0.7rem;color:#94a3b8;margin-top:3px;">CC Available · 45:00</div>
                </div>

                <div class="hero-summary-card">
                  <span class="ratio-badge">45 min video → ~1 min read</span>
                  <ul style="list-style:none;display:flex;flex-direction:column;gap:6px;font-size:0.79rem;color:#cbd5e1;">
                    <li>• Explains the 4 Coffman deadlock conditions cleanly</li>
                    <li>• Compares Banker's Algorithm vs. timeout recovery</li>
                    <li>• Highlights Round Robin quantum trade-offs</li>
                  </ul>
                </div>
              </div>

              <div class="hero-url-bar">
                <span class="hero-url-text">https://www.youtube.com/watch?v=deadlocks-cpu-scheduling</span>
                <a href="#demo" class="btn btn-primary btn-xs" style="border-radius:7px;">Summarize</a>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>

    <!-- ======================================================================
         3. VERIFIED EXTENSION SPEC STRIP
         ====================================================================== -->
    <div class="spec-strip-section">
      <div class="container">
        <div class="spec-strip">
          <div class="spec-strip-item"><strong>v1.0.5</strong><span>Latest Release</span></div>
          <div class="spec-strip-item"><strong>23 Jan 2026</strong><span>Updated</span></div>
          <div class="spec-strip-item"><strong class="mono">93.29 KiB</strong><span>Compact Build</span></div>
          <div class="spec-strip-item"><strong>Brief &amp; Detailed</strong><span>Dual Modes</span></div>
          <div class="spec-strip-item"><strong>Multi-Language</strong><span>Via Subtitles</span></div>
        </div>
      </div>
    </div>

    <!-- ======================================================================
         4. BEFORE VS. AFTER COMPARISON
         ====================================================================== -->
    <section class="section">
      <div class="container">
        <div class="eyebrow">Why VidSum Copilot</div>
        <h2 class="section-title">Learn in minutes, <span class="muted">not an hour of scrubbing.</span></h2>

        <div class="ba-grid">
          <div class="ba-card before">
            <span class="ba-tag">Without VidSum Copilot</span>
            <ul class="ba-list">
              <li>✕ Scrubbing long timelines just to see if a video is worth watching.</li>
              <li>✕ Replaying podcasts repeatedly to find one specific insight.</li>
              <li>✕ Manually copying raw transcripts across tabs to summarize them.</li>
              <li>✕ Pausing every thirty seconds to type out structured notes.</li>
            </ul>
          </div>

          <div class="ba-card after">
            <span class="ba-tag">With VidSum Copilot</span>
            <ul class="ba-list">
              <li>✓ Concise AI summaries delivered in a single click.</li>
              <li>✓ Works on subtitled lectures, podcasts, tutorials, and news clips.</li>
              <li>✓ Toggle between brief overviews or detailed chapter breakdowns.</li>
              <li>✓ Multi-language support based on video subtitle availability.</li>
            </ul>
          </div>
        </div>

        <div class="glass-card chart-card">
          <div style="display:flex;justify-content:space-between;align-items:center;flex-wrap:wrap;gap:8px;margin-bottom:14px;">
            <strong style="font-size:0.96rem;">Time to Core Takeaways</strong>
            <span style="font-size:0.75rem;color:var(--text-slate);">Illustrative comparison for a typical 45-minute lecture</span>
          </div>
          <svg viewBox="0 0 680 124" width="100%" height="124" role="img" aria-label="Horizontal bar chart comparing 45 minute video vs 1-2 min brief overview vs 4-5 min detailed breakdown">
            <text x="0" y="24" fill="#fca5a5" font-size="12" font-weight="600">Watching straight through</text>
            <rect x="200" y="10" width="380" height="18" rx="9" fill="rgba(255,255,255,0.06)" />
            <rect x="200" y="10" width="380" height="18" rx="9" fill="url(#vsCrimsonGrad)" />
            <text x="592" y="24" fill="#fca5a5" font-size="12" font-weight="700" font-family="monospace">~45 min</text>

            <text x="0" y="66" fill="#26e0d0" font-size="12" font-weight="600">Scanning a Brief Overview</text>
            <rect x="200" y="52" width="380" height="18" rx="9" fill="rgba(255,255,255,0.06)" />
            <rect x="200" y="52" width="22" height="18" rx="9" fill="#1ad1c1" />
            <text x="592" y="66" fill="#26e0d0" font-size="12" font-weight="700" font-family="monospace">~1–2 min</text>

            <text x="0" y="108" fill="#cbd5e1" font-size="12" font-weight="600">Reading Detailed Breakdown</text>
            <rect x="200" y="94" width="380" height="18" rx="9" fill="rgba(255,255,255,0.06)" />
            <rect x="200" y="94" width="46" height="18" rx="9" fill="#0f766e" />
            <text x="592" y="108" fill="#cbd5e1" font-size="12" font-weight="700" font-family="monospace">~4–5 min</text>
          </svg>
        </div>
      </div>
    </section>

    <!-- ======================================================================
         5. INTERACTIVE VIDSUM COPILOT LIVE STUDIO (#demo)
         ====================================================================== -->
    <section class="section" id="demo">
      <div class="container">
        <div class="eyebrow">Live Interactive Studio</div>
        <h2 class="section-title">Experience VidSum Copilot <span class="muted">right here.</span></h2>
        <p class="section-sub">
          Switch between sample videos, toggle <strong>Brief Overview</strong> and <strong>Detailed Breakdown</strong>, change languages, click timestamps to jump the scrubber, paste any URL (try typing <code class="mono" style="color:var(--teal);">nocaption</code> to test the fallback), copy notes, or download a real <code class="mono" style="color:var(--teal);">.md</code> file.
        </p>

        <div class="studio-caption">
          <span>●</span>
          <span>Interactive preview with sample video summaries — the live extension reads subtitles or transcripts directly from YouTube.</span>
        </div>

        <div class="studio-window">
          <!-- Left Sidebar -->
          <aside class="st-sidebar" aria-label="Studio Navigation">
            <div>
              <div style="display:flex;align-items:center;gap:8px;padding:0 6px 14px;border-bottom:1px solid rgba(255,255,255,0.06);margin-bottom:12px;">
                <svg width="22" height="22" viewBox="0 0 36 36" fill="none" aria-hidden="true">
                  <polygon points="3,18 29,3 29,33" fill="url(#expTriGrad)" />
                  <polygon points="3,18 29,18 29,33" fill="#0f766e" />
                </svg>
                <strong style="font-size:0.94rem;">Explified</strong>
              </div>
              <button type="button" class="st-nav-btn active" id="navSummarizeBtn" aria-selected="true">▶ Summarize</button>
              <button type="button" class="st-nav-btn" id="navExploreBtn" aria-selected="false">◈ Explore</button>
            </div>
            <div class="st-side-meta">v1.0.5 · 93.29 KiB</div>
          </aside>

          <!-- Main Content -->
          <div class="st-main">
            <!-- Summarize View -->
            <div class="st-summarize-view" id="summarizeView">
              <div class="st-topbar">
                <div>
                  <div style="display:flex;align-items:center;gap:8px;flex-wrap:wrap;margin-bottom:4px;">
                    <span class="vid-type-badge" id="studioTypeBadge">Lecture</span>
                    <span class="mono" style="font-size:0.74rem;color:var(--text-slate);" id="studioDuration">1:14:22</span>
                  </div>
                  <h3 id="studioVideoTitle" style="font-size:1.14rem;font-weight:800;">Operating Systems: Deadlocks &amp; CPU Scheduling</h3>
                </div>

                <div class="st-controls">
                  <div class="mode-seg" role="group" aria-label="Summary Mode">
                    <button type="button" class="mode-btn active" id="modeBriefBtn">Brief Overview</button>
                    <button type="button" class="mode-btn" id="modeDetailedBtn">Detailed Breakdown</button>
                  </div>
                  <select class="lang-select" id="langSelect" aria-label="Summary Language">
                    <option value="en">English (EN)</option>
                    <option value="hi">Hindi (HI)</option>
                    <option value="es">Spanish (ES)</option>
                    <option value="fr">French (FR)</option>
                  </select>
                </div>
              </div>

              <!-- Quick-Switcher Chips -->
              <div class="vid-switcher" id="vidSwitcher"></div>

              <!-- Loading State -->
              <div class="loading-state" id="studioLoading">
                <div class="spinner" aria-hidden="true"></div>
                <strong id="studioLoadingText" style="color:var(--teal-bright);font-size:0.9rem;">Checking video subtitles...</strong>
              </div>

              <!-- Fallback / Validation State -->
              <div class="fallback-state" id="studioFallback"></div>

              <!-- Summary Output Card -->
              <div class="summary-area" id="summaryArea"></div>

              <!-- Bottom URL Input Bar -->
              <div class="url-bar-bottom" style="padding:12px 0 0;background:transparent;border-top:none;">
                <input type="text" class="url-input" id="studioUrlInput" value="https://www.youtube.com/watch?v=os-deadlocks-cpu" aria-label="YouTube Video URL" placeholder="Paste a YouTube video URL..." />
                <button type="button" class="btn btn-primary btn-sm" id="studioSummarizeBtn" style="border-radius:10px;padding:10px 20px;">Summarize</button>
              </div>
            </div>

            <!-- Explore View (2x2 Gallery Grid) -->
            <div class="st-explore-view" id="exploreView">
              <div style="display:flex;justify-content:space-between;align-items:center;flex-wrap:wrap;gap:8px;">
                <div>
                  <h3 style="font-size:1.15rem;font-weight:800;">Explore Sample Formats</h3>
                  <p style="font-size:0.84rem;color:var(--text-slate);">Pick any format to load its interactive summary in the Summarize tab.</p>
                </div>
              </div>
              <div class="explore-grid" id="exploreGrid"></div>
            </div>
          </div>
        </div>
      </div>
    </section>

    <!-- ======================================================================
         6. BENTO FEATURE GRID (#features)
         ====================================================================== -->
    <section class="section" id="features">
      <div class="container">
        <div class="eyebrow">Features</div>
        <h2 class="section-title">Focused tools for <span class="muted">faster video learning.</span></h2>

        <div class="bento-grid">
          <div class="glass-card bento-card bento-wide">
            <div class="bento-icon crimson">
              <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><polygon points="13 2 3 14 12 14 11 22 21 10 12 10 13 2"/></svg>
            </div>
            <h3>Instant Summaries of YouTube Videos</h3>
            <p>Skip endless scrubbing and get clear, structured AI takeaways directly from your browser in a single click.</p>
            <svg viewBox="0 0 420 46" width="100%" height="46" style="margin-top:auto;" aria-hidden="true">
              <rect x="0" y="7" width="84" height="32" rx="8" fill="rgba(239,68,68,0.16)" stroke="#ef4444" stroke-width="1.2" />
              <text x="42" y="27" text-anchor="middle" fill="#fca5a5" font-size="11" font-weight="700">Video</text>
              <path d="M92 23 H155" stroke="#1ad1c1" stroke-width="2" stroke-dasharray="4 3" />
              <circle cx="124" cy="23" r="4" fill="#26e0d0" />
              <rect x="164" y="7" width="96" height="32" rx="8" fill="rgba(26,209,193,0.14)" stroke="#1ad1c1" stroke-width="1.2" />
              <text x="212" y="27" text-anchor="middle" fill="#26e0d0" font-size="11" font-weight="700">AI Summary</text>
              <path d="M268 23 H320" stroke="#1ad1c1" stroke-width="2" />
              <rect x="328" y="7" width="90" height="32" rx="8" fill="rgba(255,255,255,0.05)" stroke="rgba(255,255,255,0.16)" />
              <text x="373" y="27" text-anchor="middle" fill="#e2e8f0" font-size="11" font-weight="700">Notes</text>
            </svg>
          </div>

          <div class="glass-card bento-card">
            <div class="bento-icon">
              <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><line x1="8" y1="6" x2="21" y2="6"/><line x1="8" y1="12" x2="21" y2="12"/><line x1="8" y1="18" x2="21" y2="18"/><line x1="3" y1="6" x2="3.01" y2="6"/><line x1="3" y1="12" x2="3.01" y2="12"/><line x1="3" y1="18" x2="3.01" y2="18"/></svg>
            </div>
            <h3>Brief Overview or Detailed Breakdown</h3>
            <p>Choose quick high-level takeaways or chapter-style deep dives depending on how much time you have.</p>
            <div class="mini-chip-row">
              <span class="mini-chip" style="border-color:var(--teal);color:var(--teal-bright);">Brief Overview</span>
              <span class="mini-chip">Detailed Breakdown</span>
            </div>
          </div>

          <div class="glass-card bento-card">
            <div class="bento-icon crimson">
              <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><rect x="2" y="5" width="20" height="14" rx="2"/><text x="12" y="15" text-anchor="middle" fill="currentColor" font-size="8" font-weight="800" stroke="none">CC</text></svg>
            </div>
            <h3>Works With Subtitles &amp; Transcripts</h3>
            <p>Summarizes any YouTube video that provides subtitles or transcripts — no manual copying needed.</p>
          </div>

          <div class="glass-card bento-card">
            <div class="bento-icon">
              <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><circle cx="12" cy="12" r="10"/><line x1="2" y1="12" x2="22" y2="12"/><path d="M12 2a15.3 15.3 0 0 1 4 10 15.3 15.3 0 0 1-4 10 15.3 15.3 0 0 1-4-10 15.3 15.3 0 0 1 4-10z"/></svg>
            </div>
            <h3>Multi-Language Support</h3>
            <p>Supports multiple languages based on the subtitle tracks available on each YouTube video.</p>
            <div class="mini-chip-row">
              <span class="mini-chip">EN</span><span class="mini-chip">HI</span><span class="mini-chip">ES</span><span class="mini-chip">FR</span>
            </div>
          </div>

          <div class="glass-card bento-card">
            <div class="bento-icon">
              <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><rect x="3" y="3" width="18" height="18" rx="3"/><line x1="9" y1="3" x2="9" y2="21"/></svg>
            </div>
            <h3>Clean, Lightweight Interface</h3>
            <p>A distraction-free dark layout built to stay nimble at just <strong class="mono" style="color:var(--teal);">93.29 KiB</strong>.</p>
          </div>

          <div class="glass-card bento-card" style="grid-column: 1 / -1;">
            <div style="display:flex;align-items:center;justify-content:space-between;flex-wrap:wrap;gap:14px;">
              <div>
                <h3 style="margin-bottom:4px;">Four Everyday Formats</h3>
                <p>Built for students, professionals, and lifelong learners tackling every kind of long-form YouTube content.</p>
              </div>
              <div class="mini-chip-row" style="margin-top:0;">
                <span class="mini-chip">Lectures</span>
                <span class="mini-chip">Podcasts</span>
                <span class="mini-chip">Tutorials</span>
                <span class="mini-chip">News Clips</span>
              </div>
            </div>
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
        <h2 class="section-title">From YouTube URL to takeaways <span class="muted">in 4 steps.</span></h2>

        <div class="steps-grid">
          <div class="glass-card step-card">
            <div class="step-num">01</div>
            <h3>Install from Chrome Web Store</h3>
            <p>Add <a href="https://chromewebstore.google.com/detail/vidsum-copilot-for-youtub/jmdecmahfbajaffljohfdlbdmkbngggj" target="_blank" rel="noopener noreferrer" style="color:var(--teal);text-decoration:underline;">VidSum Copilot</a> in one click (93.29 KiB).</p>
          </div>
          <div class="glass-card step-card">
            <div class="step-num">02</div>
            <h3>Open or paste a YouTube video</h3>
            <p>Choose any video that has subtitles or transcripts available.</p>
          </div>
          <div class="glass-card step-card">
            <div class="step-num">03</div>
            <h3>Pick mode &amp; language</h3>
            <p>Select Brief Overview or Detailed Breakdown in your preferred subtitle language.</p>
          </div>
          <div class="glass-card step-card">
            <div class="step-num">04</div>
            <h3>Read, copy &amp; learn faster</h3>
            <p>Skip endless scrolling and get to the core insights in seconds.</p>
          </div>
        </div>
      </div>
    </section>

    <!-- ======================================================================
         8. USE CASES ROLE SWITCHER (#use-cases)
         ====================================================================== -->
    <section class="section" id="use-cases">
      <div class="container">
        <div class="eyebrow">Use Cases</div>
        <h2 class="section-title">Built for everyone who <span class="muted">learns from video.</span></h2>

        <div class="uc-tabs" role="tablist" aria-label="Role Switcher">
          <button type="button" class="uc-tab active" data-uc="students">Students</button>
          <button type="button" class="uc-tab" data-uc="pros">Professionals</button>
          <button type="button" class="uc-tab" data-uc="devs">Developers &amp; Learners</button>
          <button type="button" class="uc-tab" data-uc="fans">Podcast &amp; News Fans</button>
        </div>

        <div class="glass-card uc-panel">
          <div>
            <h3 id="ucTitle" style="font-size:1.25rem;font-weight:700;margin-bottom:10px;"></h3>
            <p id="ucScenario" style="font-size:0.94rem;color:var(--text-light);line-height:1.65;"></p>
          </div>
          <div style="background:rgba(4,10,10,0.75);border:1px solid var(--border-teal);border-radius:14px;padding:18px;display:flex;flex-direction:column;gap:10px;">
            <div>
              <div style="font-size:0.7rem;font-weight:700;letter-spacing:0.1em;text-transform:uppercase;color:var(--teal);">Recommended Mode</div>
              <strong id="ucMode" style="font-size:0.95rem;"></strong>
            </div>
            <div>
              <div style="font-size:0.7rem;font-weight:700;letter-spacing:0.1em;text-transform:uppercase;color:var(--text-slate);">Practical Tip</div>
              <p id="ucTip" style="font-size:0.84rem;color:var(--text-slate);"></p>
            </div>
          </div>
        </div>
      </div>
    </section>

    <!-- ======================================================================
         9. TECHNICAL SPECS & PRIVACY DISCLOSURES (#specs)
         ====================================================================== -->
    <section class="section" id="specs">
      <div class="container">
        <div class="eyebrow">Specs &amp; Privacy</div>
        <h2 class="section-title">Verified Chrome Web Store <span class="muted">details &amp; disclosures.</span></h2>

        <div class="specs-grid">
          <div class="glass-card spec-card">
            <h3 style="font-size:1.15rem;font-weight:700;">Chrome Web Store Details</h3>
            <table class="spec-table">
              <tr><th>Extension Name</th><td>VidSum Copilot For YouTube: YouTube Summariser</td></tr>
              <tr><th>Developer</th><td>explified</td></tr>
              <tr><th>Version</th><td class="mono">1.0.5</td></tr>
              <tr><th>Latest Update</th><td>23 January 2026</td></tr>
              <tr><th>Package Size</th><td class="mono">93.29 KiB</td></tr>
              <tr><th>Category</th><td>Extension · Tools</td></tr>
              <tr><th>Listing Language</th><td>English</td></tr>
              <tr><th>Contact</th><td><a href="mailto:hello@explified.com" style="color:var(--teal);">hello@explified.com</a></td></tr>
              <tr><th>Store Ratings</th><td>No ratings yet</td></tr>
            </table>
          </div>

          <div class="glass-card spec-card" style="display:flex;flex-direction:column;justify-content:space-between;gap:16px;">
            <div>
              <h3 style="font-size:1.15rem;font-weight:700;margin-bottom:12px;">Privacy Disclosures</h3>
              <p style="font-size:0.88rem;color:var(--text-slate);margin-bottom:10px;">
                Per the official Chrome Web Store listing, VidSum Copilot handles:
              </p>
              <div style="display:flex;flex-wrap:wrap;gap:8px;margin-bottom:14px;">
                <span class="mini-chip" style="border-color:rgba(26,209,193,0.4);color:#ccfbf1;">Personally identifiable information</span>
                <span class="mini-chip" style="border-color:rgba(26,209,193,0.4);color:#ccfbf1;">Website content</span>
              </div>
              <p style="font-size:0.86rem;color:var(--text-light);padding:12px;border-radius:10px;background:rgba(26,209,193,0.08);border:1px solid rgba(26,209,193,0.22);margin-bottom:12px;">
                Developer declaration: Data is <strong>not being sold to third parties, outside of the approved use cases</strong>.
              </p>
              <p style="font-size:0.8rem;color:var(--text-slate);">
                <strong>Note for EU consumers:</strong> Developer has not identified itself as a trader on the Chrome Web Store listing.
              </p>
            </div>
            <a
              href="https://chromewebstore.google.com/detail/vidsum-copilot-for-youtub/jmdecmahfbajaffljohfdlbdmkbngggj"
              target="_blank"
              rel="noopener noreferrer"
              class="btn btn-secondary btn-sm"
              style="align-self:flex-start;"
            >
              View Full Policy on Chrome Web Store →
            </a>
          </div>
        </div>
      </div>
    </section>

    <!-- ======================================================================
         10. FAQ ACCORDION (#faq)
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
              <span>Does VidSum Copilot work on every YouTube video?</span>
              <span class="faq-chev">▾</span>
            </button>
            <div class="faq-a">VidSum Copilot works on any YouTube video that has subtitles or transcripts available.</div>
          </div>
          <div class="faq-item">
            <button type="button" class="faq-q" aria-expanded="false">
              <span>What is the difference between brief overviews and detailed breakdowns?</span>
              <span class="faq-chev">▾</span>
            </button>
            <div class="faq-a"><strong>Brief Overview</strong> gives you a fast key takeaway and concise bullets to scan in under a minute, while <strong>Detailed Breakdown</strong> expands the summary into structured chapter sections with deeper context.</div>
          </div>
          <div class="faq-item">
            <button type="button" class="faq-q" aria-expanded="false">
              <span>Which languages does it support?</span>
              <span class="faq-chev">▾</span>
            </button>
            <div class="faq-a">The Chrome Web Store listing UI is in English, and summaries support multiple languages based on the subtitle tracks available on each YouTube video.</div>
          </div>
          <div class="faq-item">
            <button type="button" class="faq-q" aria-expanded="false">
              <span>How lightweight is the extension?</span>
              <span class="faq-chev">▾</span>
            </button>
            <div class="faq-a">Version 1.0.5 (updated 23 January 2026) is just <strong class="mono">93.29 KiB</strong>, keeping Chrome fast and responsive.</div>
          </div>
          <div class="faq-item">
            <button type="button" class="faq-q" aria-expanded="false">
              <span>What data does the extension handle?</span>
              <span class="faq-chev">▾</span>
            </button>
            <div class="faq-a">According to the Chrome Web Store listing, VidSum Copilot handles <strong>Personally identifiable information</strong> and <strong>Website content</strong>. Explified declares that data is not being sold to third parties, outside of the approved use cases.</div>
          </div>
          <div class="faq-item">
            <button type="button" class="faq-q" aria-expanded="false">
              <span>How can I contact Explified for support or feedback?</span>
              <span class="faq-chev">▾</span>
            </button>
            <div class="faq-a">Reach out directly at <a href="mailto:hello@explified.com" style="color:var(--teal);">hello@explified.com</a> or visit the official <a href="https://chromewebstore.google.com/detail/vidsum-copilot-for-youtub/jmdecmahfbajaffljohfdlbdmkbngggj" target="_blank" rel="noopener noreferrer" style="color:var(--teal);text-decoration:underline;">Chrome Web Store listing</a>.</div>
          </div>
        </div>
      </div>
    </section>

    <!-- ======================================================================
         11. FINAL CTA BANNER
         ====================================================================== -->
    <section class="section">
      <div class="container">
        <div class="cta-banner">
          <h2>Stop scrubbing through hour-long videos.</h2>
          <p>Install VidSum Copilot (v1.0.5 · 93.29 KiB) and get the key takeaways from lectures, podcasts, tutorials, and news clips in a click.</p>
          <div class="hero-actions" style="margin-bottom:0;">
            <a
              href="https://chromewebstore.google.com/detail/vidsum-copilot-for-youtub/jmdecmahfbajaffljohfdlbdmkbngggj"
              target="_blank"
              rel="noopener noreferrer"
              class="btn btn-primary"
            >
              Add to Chrome <span aria-hidden="true">→</span>
            </a>
            <button type="button" class="btn btn-secondary" id="copyStoreLinkCta">Copy Store Link</button>
          </div>
        </div>
      </div>
    </section>
  </main>

  <!-- ========================================================================
       12. UNIFIED EXPLIFIED 15-PRODUCT FOOTER
       ======================================================================== -->
  

  <!-- ========================================================================
       13. QUICK INSTALL GUIDE MODAL
       ======================================================================== -->
  <div class="modal-backdrop" id="installModal" role="dialog" aria-modal="true" aria-labelledby="installTitle">
    <div class="modal-box">
      <button type="button" class="modal-close" id="closeInstallModal" aria-label="Close Modal">×</button>
      <h3 id="installTitle" style="font-size:1.18rem;font-weight:700;">Quick Install Guide</h3>
      <p style="font-size:0.84rem;color:var(--text-slate);margin-top:3px;">VidSum Copilot For YouTube · v1.0.5 · 93.29 KiB</p>

      <ol class="install-steps">
        <li><span class="step-badge">1</span><span>Open the official <strong>VidSum Copilot</strong> listing on the Chrome Web Store.</span></li>
        <li><span class="step-badge">2</span><span>Click <strong>Add to Chrome</strong> and confirm installation.</span></li>
        <li><span class="step-badge">3</span><span>Open any subtitled YouTube video, pick Brief or Detailed mode, and click <strong>Summarize</strong>.</span></li>
      </ol>

      <div style="display:flex;flex-direction:column;gap:10px;">
        <a
          href="https://chromewebstore.google.com/detail/vidsum-copilot-for-youtub/jmdecmahfbajaffljohfdlbdmkbngggj"
          target="_blank"
          rel="noopener noreferrer"
          class="btn btn-primary"
        >
          Open in Chrome Web Store →
        </a>
        <button type="button" class="btn btn-secondary" id="copyStoreLinkModal">Copy Extension Link</button>
      </div>
    </div>
  </div>

  <div class="toast" id="toast" role="status" aria-live="polite"></div>`;

function runPage(root) {
  let onKey;
  const winListeners = [];
  const listen = (...args) => { window.addEventListener(...args); winListeners.push(args); };
  // Track timers so none keep running after leaving the page
  const timers = [];
  const setTimeout = (fn, ms) => { const id = window.setTimeout(fn, ms); timers.push(id); return id; };
  const setInterval = (fn, ms) => { const id = window.setInterval(fn, ms); timers.push(id); return id; };

      const STORE_URL = "https://chromewebstore.google.com/detail/vidsum-copilot-for-youtub/jmdecmahfbajaffljohfdlbdmkbngggj";
      const el = (id) => root.querySelector("#" + id);

      function showToast(msg) {
        const t = el("toast");
        t.textContent = msg;
        t.classList.add("show");
        clearTimeout(t._timer);
        t._timer = setTimeout(() => t.classList.remove("show"), 2600);
      }

      function copyText(text, successMsg) {
        const ta = document.createElement("textarea");
        ta.value = text;
        document.body.appendChild(ta);
        ta.select();
        try {
          document.execCommand("copy");
          showToast(successMsg);
        } catch (err) {
          showToast("Copy failed — please copy manually.");
        }
        document.body.removeChild(ta);
      }

      /* ----------------------------------------------------------------------
         SAMPLE VIDEOS (LOCALIZED EN / HI / ES / FR)
         ---------------------------------------------------------------------- */
      const VIDEOS = [
        {
          id: "lecture",
          type: "Lecture",
          title: "Operating Systems: Deadlocks & CPU Scheduling",
          duration: "1:14:22",
          url: "https://www.youtube.com/watch?v=os-deadlocks-cpu",
          subs: ["EN", "HI", "ES", "FR"],
          accent: "#ef4444",
          bestFor: "Exam Prep & CS Students",
          i18n: {
            en: {
              takeaway: "Key Takeaway: Deadlocks require all four Coffman conditions simultaneously; breaking even one guarantees safe scheduling.",
              bullets: [
                "Mutual exclusion, hold-and-wait, no preemption, and circular wait define deadlock.",
                "Banker's Algorithm checks safe states before allocating scarce resources.",
                "Round Robin balances fairness and response time via tuned time quantum.",
                "Multi-level feedback queues prevent starvation in mixed workloads."
              ],
              chapters: [
                { ts: "00:00", pct: 2, title: "Deadlock Fundamentals", text: "Introduces resource allocation graphs and cycle detection across competing processes." },
                { ts: "14:25", pct: 20, title: "Coffman Conditions", text: "Walks through each of the four necessary conditions and practical prevention rules." },
                { ts: "38:10", pct: 52, title: "Banker's Algorithm", text: "Step-by-step safety matrix example showing how to avoid unsafe allocation states." },
                { ts: "56:40", pct: 76, title: "CPU Scheduling Trade-offs", text: "Compares FCFS, SJF, Round Robin, and MLFQ latency under heavy load." }
              ]
            },
            hi: {
              takeaway: "मुख्य निष्कर्ष: डेडलॉक के लिए चारों कॉफ़मैन शर्तों का एक साथ होना ज़रूरी है; किसी एक को तोड़ने से शेड्यूलिंग सुरक्षित हो जाती है।",
              bullets: [
                "म्यूचुअल एक्सक्लूज़न, होल्ड-एंड-वेट, नो प्रीएम्प्शन और सर्कुलर वेट डेडलॉक तय करते हैं।",
                "बैंकर्स एल्गोरिदम संसाधन देने से पहले सुरक्षित स्थिति (Safe State) जांचता है।",
                "राउंड रॉबिन टाइम क्वांटम से रिस्पॉन्स टाइम और निष्पक्षता का संतुलन बनाता है।",
                "मल्टी-लेवल फीडबैक क्यू स्टार्वेशन रोकने में मदद करता है।"
              ],
              chapters: [
                { ts: "00:00", pct: 2, title: "डेडलॉक की मूल बातें", text: "रिसोर्स एलोकेशन ग्राफ और प्रोसेस साइकिल डिटेक्शन का परिचय।" },
                { ts: "14:25", pct: 20, title: "कॉफ़मैन शर्तें", text: "चारों ज़रूरी शर्तें और उनसे बचाव के व्यावहारिक तरीके।" },
                { ts: "38:10", pct: 52, title: "बैंकर्स एल्गोरिदम", text: "सुरक्षित बनाम असुरक्षित स्थिति का उदाहरण सहित विश्लेषण।" },
                { ts: "56:40", pct: 76, title: "CPU शेड्यूलिंग तुलना", text: "FCFS, SJF, Round Robin और MLFQ की परफॉर्मेंस तुलना।" }
              ]
            },
            es: {
              takeaway: "Idea clave: Los interbloqueos requieren las cuatro condiciones de Coffman a la vez; romper una garantiza una planificación segura.",
              bullets: [
                "Exclusión mutua, retención y espera, no expropiación y espera circular definen el deadlock.",
                "El algoritmo del banquero verifica estados seguros antes de asignar recursos.",
                "Round Robin equilibra equidad y tiempo de respuesta mediante el quantum.",
                "Las colas multinivel con retroalimentación evitan la inanición de procesos."
              ],
              chapters: [
                { ts: "00:00", pct: 2, title: "Fundamentos de Deadlock", text: "Grafos de asignación de recursos y detección de ciclos." },
                { ts: "14:25", pct: 20, title: "Condiciones de Coffman", text: "Las cuatro condiciones necesarias y cómo prevenir cada una." },
                { ts: "38:10", pct: 52, title: "Algoritmo del Banquero", text: "Ejemplo paso a paso para evitar asignaciones inseguras." },
                { ts: "56:40", pct: 76, title: "Planificación de CPU", text: "Comparativa de FCFS, SJF, Round Robin y MLFQ." }
              ]
            },
            fr: {
              takeaway: "À retenir : Un interblocage exige les quatre conditions de Coffman simultanément ; en briser une seule sécurise l'ordonnancement.",
              bullets: [
                "Exclusion mutuelle, détention-attente, non-réquisition et attente circulaire causent le deadlock.",
                "L'algorithme du banquier valide un état sûr avant d'allouer des ressources.",
                "Round Robin équilibre équité et temps de réponse via le quantum.",
                "Les files multiniveaux à rétroaction évitent la famine."
              ],
              chapters: [
                { ts: "00:00", pct: 2, title: "Bases de l'interblocage", text: "Graphes d'allocation de ressources et détection de cycles." },
                { ts: "14:25", pct: 20, title: "Conditions de Coffman", text: "Analyse des quatre conditions nécessaires et préventions." },
                { ts: "38:10", pct: 52, title: "Algorithme du banquier", text: "Vérification pas à pas des états sûrs." },
                { ts: "56:40", pct: 76, title: "Ordonnancement CPU", text: "Comparaison entre FCFS, SJF, Round Robin et MLFQ." }
              ]
            }
          }
        },
        {
          id: "podcast",
          type: "Podcast",
          title: "Shipping Lean SaaS Tools & Finding First Users",
          duration: "52:10",
          url: "https://www.youtube.com/watch?v=lean-saas-podcast",
          subs: ["EN", "ES", "FR"],
          accent: "#1ad1c1",
          bestFor: "Founders & Indie Makers",
          i18n: {
            en: {
              takeaway: "Key Takeaway: Ship a focused v1 in days, distribute inside existing marketplaces, and talk to your first 20 users directly.",
              bullets: [
                "Tiny single-purpose tools win faster adoption than bloated suites.",
                "Chrome Web Store and Trello Power-Up directories drive organic discovery.",
                "Iterate on real user support emails instead of speculative roadmaps.",
                "Keep onboarding frictionless — show value inside the first 30 seconds."
              ],
              chapters: [
                { ts: "00:00", pct: 2, title: "Picking a Micro-Problem", text: "Why solving one repeated browser annoyance beats building generic platforms." },
                { ts: "12:15", pct: 24, title: "Shipping v1 Fast", text: "Cutting scope ruthlessly to validate demand with real installs." },
                { ts: "29:40", pct: 57, title: "Marketplace Distribution", text: "Optimizing screenshots, titles, and keywords for Chrome Web Store search." },
                { ts: "41:05", pct: 79, title: "First 20 Power Users", text: "Turning feedback emails into weekly release cycles." }
              ]
            },
            hi: {
              takeaway: "मुख्य निष्कर्ष: कुछ ही दिनों में फोकस्ड v1 लॉन्च करें और मार्केटप्लेस के ज़रिए शुरुआती 20 यूज़र्स से सीधे बात करें।",
              bullets: [
                "छोटे और फोकस्ड टूल्स को जल्दी अपनाया जाता है।",
                "मार्केटप्लेस लिस्टिंग से ऑर्गेनिक डिस्कवरी बढ़ती है।",
                "यूज़र ईमेल फीडबैक के आधार पर तेज़ी से सुधार करें।",
                "ऑनबोर्डिंग को पहले 30 सेकंड में आसान रखें।"
              ],
              chapters: [
                { ts: "00:00", pct: 2, title: "माइक्रो-प्रॉब्लम चुनना", text: "ब्राउज़र की एक आम समस्या को हल करने के फायदे।" },
                { ts: "12:15", pct: 24, title: "तेज़ी से v1 लॉन्च", text: "कम स्कोप के साथ असली यूज़र्स तक पहुँचना।" },
                { ts: "29:40", pct: 57, title: "मार्केटप्लेस ग्रोथ", text: "सही टाइटल और स्क्रीनशॉट से ऑर्गेनिक इंस्टॉल बढ़ाना।" },
                { ts: "41:05", pct: 79, title: "पहले 20 यूज़र्स", text: "सपोर्ट फीडबैक से साप्ताहिक अपडेट निकालना।" }
              ]
            },
            es: {
              takeaway: "Idea clave: Lanza una v1 enfocada en días, distribuye en marketplaces y escucha directamente a tus primeros 20 usuarios.",
              bullets: [
                "Las herramientas simples y enfocadas se adoptan mucho más rápido.",
                "Los directorios generan descubrimiento orgánico constante.",
                "Itera a partir de correos reales de soporte, no suposiciones.",
                "Muestra valor real en los primeros 30 segundos."
              ],
              chapters: [
                { ts: "00:00", pct: 2, title: "Elegir un micro-problema", text: "Resolver una molestia diaria en el navegador." },
                { ts: "12:15", pct: 24, title: "Lanzar rápido la v1", text: "Recortar alcance para validar con instalaciones reales." },
                { ts: "29:40", pct: 57, title: "Distribución orgánica", text: "Optimizar títulos y capturas en Chrome Web Store." },
                { ts: "41:05", pct: 79, title: "Primeros 20 usuarios", text: "Convertir feedback en ciclos semanales de mejora." }
              ]
            },
            fr: {
              takeaway: "À retenir : Livrez une v1 ciblée en quelques jours et échangez directement avec vos 20 premiers utilisateurs.",
              bullets: [
                "Les petits outils spécialisés sont adoptés plus rapidement.",
                "Les marketplaces apportent une découverte organique régulière.",
                "Itérez grâce aux vrais retours clients.",
                "Offrez de la valeur dès les 30 premières secondes."
              ],
              chapters: [
                { ts: "00:00", pct: 2, title: "Choisir un micro-problème", text: "Cibler un irritant concret du quotidien." },
                { ts: "12:15", pct: 24, title: "Livrer la v1 vite", text: "Réduire le périmètre pour valider rapidement." },
                { ts: "29:40", pct: 57, title: "Distribution sur stores", text: "Optimiser fiches, titres et visuels." },
                { ts: "41:05", pct: 79, title: "Les 20 premiers utilisateurs", text: "Transformer le feedback en livraisons hebdomadaires." }
              ]
            }
          }
        },
        {
          id: "tutorial",
          type: "Tutorial",
          title: "CSS Grid & Container Queries Crash Course",
          duration: "28:45",
          url: "https://www.youtube.com/watch?v=css-grid-container",
          subs: ["EN", "HI", "ES", "FR"],
          accent: "#38bdf8",
          bestFor: "Frontend Developers",
          i18n: {
            en: {
              takeaway: "Key Takeaway: Pair CSS Grid for page layout with Container Queries for truly reusable, self-adapting UI components.",
              bullets: [
                "Use repeat(auto-fit, minmax(260px, 1fr)) for responsive card grids.",
                "Declare container-type: inline-size on parent wrappers.",
                "Swap media queries for @container inside bento cards and sidebars.",
                "Keep spacing fluid with gap and clamp() typography."
              ],
              chapters: [
                { ts: "00:00", pct: 2, title: "Grid Track Basics", text: "Fractions, minmax(), and implicit vs. explicit columns." },
                { ts: "07:50", pct: 28, title: "Asymmetrical Bento Grids", text: "Spanning featured cards cleanly across desktop and tablet." },
                { ts: "16:20", pct: 57, title: "Container Queries Intro", text: "Styling components based on parent width instead of viewport." },
                { ts: "23:10", pct: 81, title: "Fluid Typography & Polish", text: "Combining clamp() with accessible focus-visible rings." }
              ]
            },
            hi: {
              takeaway: "मुख्य निष्कर्ष: पेज लेआउट के लिए CSS Grid और रीयूज़ेबल कॉम्पोनेंट्स के लिए Container Queries का उपयोग करें।",
              bullets: [
                "रिस्पॉन्सिव कार्ड ग्रिड के लिए repeat(auto-fit, minmax()) अपनाएं।",
                "पैरेंट रैपर पर container-type: inline-size सेट करें।",
                "साइडबार और बेंटो कार्ड में @container का इस्तेमाल करें।",
                "gap और clamp() से स्मूथ स्पेसिंग और फ़ॉन्ट रखें।"
              ],
              chapters: [
                { ts: "00:00", pct: 2, title: "ग्रिड बेसिक्स", text: "फ्रैक्शन यूनिट और minmax() का सही उपयोग।" },
                { ts: "07:50", pct: 28, title: "बेंटो ग्रिड लेआउट", text: "डेस्कटॉप और टैबलेट के लिए साफ कार्ड स्पैन।" },
                { ts: "16:20", pct: 57, title: "कंटेनर क्वेरीज़", text: "व्यूपोर्ट की जगह पैरेंट की चौड़ाई के आधार पर स्टाइलिंग।" },
                { ts: "23:10", pct: 81, title: "फ्लूइड टाइपोग्राफी", text: "clamp() के साथ सुलभ और स्पष्ट डिज़ाइन।" }
              ]
            },
            es: {
              takeaway: "Idea clave: Combina CSS Grid para el diseño global con Container Queries para componentes realmente reutilizables.",
              bullets: [
                "Usa repeat(auto-fit, minmax(260px, 1fr)) para cuadrículas responsivas.",
                "Define container-type: inline-size en el contenedor padre.",
                "Reemplaza media queries por @container dentro de tarjetas.",
                "Mantén el espaciado fluido usando gap y clamp()."
              ],
              chapters: [
                { ts: "00:00", pct: 2, title: "Bases de Grid", text: "Unidades fr, minmax() y columnas implícitas." },
                { ts: "07:50", pct: 28, title: "Diseño Bento", text: "Cómo destacar tarjetas anchas en escritorio." },
                { ts: "16:20", pct: 57, title: "Container Queries", text: "Estilos basados en el padre en lugar del viewport." },
                { ts: "23:10", pct: 81, title: "Tipografía fluida", text: "Uso práctico de clamp() y focus-visible." }
              ]
            },
            fr: {
              takeaway: "À retenir : Associez CSS Grid pour la page et Container Queries pour des composants véritablement adaptatifs.",
              bullets: [
                "Utilisez repeat(auto-fit, minmax(260px, 1fr)) pour vos grilles.",
                "Ajoutez container-type: inline-size au conteneur parent.",
                "Privilégiez @container dans les cartes et barres latérales.",
                "Gardez une typographie fluide avec clamp()."
              ],
              chapters: [
                { ts: "00:00", pct: 2, title: "Bases de Grid", text: "Unités fr, minmax() et colonnes." },
                { ts: "07:50", pct: 28, title: "Grilles Bento", text: "Cartes asymétriques propres sur grand écran." },
                { ts: "16:20", pct: 57, title: "Container Queries", text: "Adaptation selon la taille du parent." },
                { ts: "23:10", pct: 81, title: "Typographie fluide", text: "Combinaison clamp() et accessibilité clavier." }
              ]
            }
          }
        },
        {
          id: "news",
          type: "News Clip",
          title: "Weekly AI & Developer Tools Roundup",
          duration: "11:18",
          url: "https://www.youtube.com/watch?v=weekly-ai-dev-roundup",
          subs: ["EN", "HI", "ES", "FR"],
          accent: "#fbbf24",
          bestFor: "Busy Professionals",
          i18n: {
            en: {
              takeaway: "Key Takeaway: Lightweight, embedded browser tools that reduce tab-switching lead developer productivity releases this week.",
              bullets: [
                "Browser-native AI copilots cut context switching during code reviews.",
                "Sub-100 KiB extensions remain the top choice for speed-focused teams.",
                "Transcript-based video summarization saves hours on weekly briefings.",
                "Privacy-first disclosures are increasingly emphasized in store listings."
              ],
              chapters: [
                { ts: "00:00", pct: 4, title: "Top Headlines", text: "Quick overview of the biggest developer tool launches this week." },
                { ts: "03:12", pct: 29, title: "Lightweight Extensions", text: "Why small package sizes win on Chrome memory efficiency." },
                { ts: "06:40", pct: 60, title: "AI in Workflows", text: "Embedded assistants replacing separate prompt tabs." },
                { ts: "09:15", pct: 83, title: "Privacy Disclosures", text: "What users look for before installing browser extensions." }
              ]
            },
            hi: {
              takeaway: "मुख्य निष्कर्ष: टैब-स्विचिंग कम करने वाले हल्के ब्राउज़र टूल्स इस हफ्ते सबसे आगे रहे।",
              bullets: [
                "इन-ब्राउज़र AI कोपायलट कोड रिव्यू में समय बचाते हैं।",
                "100 KiB से छोटे एक्सटेंशन तेज़ गति के लिए पसंद किए जा रहे हैं।",
                "ट्रांसक्रिप्ट आधारित सारांश साप्ताहिक अपडेट तेज़ी से पढ़ने में मदद करते हैं।",
                "प्राइवेसी डिस्क्लोज़र अब इंस्टॉल से पहले सबसे ज़्यादा देखे जाते हैं।"
              ],
              chapters: [
                { ts: "00:00", pct: 4, title: "मुख्य सुर्ख़ियाँ", text: "इस हफ्ते के प्रमुख डेवलपर टूल्स का संक्षिप्त परिचय।" },
                { ts: "03:12", pct: 29, title: "हल्के एक्सटेंशन", text: "Chrome मेमोरी के लिए छोटे पैकेज साइज के फायदे।" },
                { ts: "06:40", pct: 60, title: "वर्कफ़्लो में AI", text: "अलग टैब के बजाय सीधे पेज पर मदद।" },
                { ts: "09:15", pct: 83, title: "प्राइवेसी पारदर्शिता", text: "एक्सटेंशन इंस्टॉल करने से पहले डेटा सुरक्षा जांच।" }
              ]
            },
            es: {
              takeaway: "Idea clave: Las herramientas ligeras dentro del navegador lideran los lanzamientos de productividad esta semana.",
              bullets: [
                "Los copilotos integrados evitan cambiar de pestaña constantemente.",
                "Las extensiones menores a 100 KiB destacan por su velocidad.",
                "Los resúmenes de video basados en subtítulos ahorran horas.",
                "Las declaraciones claras de privacidad generan mayor confianza."
              ],
              chapters: [
                { ts: "00:00", pct: 4, title: "Titulares principales", text: "Resumen rápido de lanzamientos clave." },
                { ts: "03:12", pct: 29, title: "Extensiones ligeras", text: "Ventajas de un tamaño compacto en Chrome." },
                { ts: "06:40", pct: 60, title: "IA en el flujo diario", text: "Asistentes integrados frente a pestañas separadas." },
                { ts: "09:15", pct: 83, title: "Privacidad", text: "Qué revisan los usuarios antes de instalar." }
              ]
            },
            fr: {
              takeaway: "À retenir : Les outils navigateur légers réduisant le changement d'onglets dominent les sorties de la semaine.",
              bullets: [
                "Les copilotes intégrés réduisent la perte de contexte.",
                "Les extensions sous 100 KiB restent les plus rapides.",
                "Le résumé vidéo par sous-titres fait gagner un temps précieux.",
                "La transparence sur la confidentialité rassure les utilisateurs."
              ],
              chapters: [
                { ts: "00:00", pct: 4, title: "À la une", text: "Tour d'horizon des outils développeurs de la semaine." },
                { ts: "03:12", pct: 29, title: "Extensions légères", text: "Pourquoi la compacité compte sur Chrome." },
                { ts: "06:40", pct: 60, title: "IA intégrée", text: "Moins d'onglets ouverts, plus de concentration." },
                { ts: "09:15", pct: 83, title: "Confidentialité", text: "Ce que vérifient les équipes avant d'installer." }
              ]
            }
          }
        }
      ];

      let activeVideoId = "lecture";
      let activeMode = "brief"; // 'brief' | 'detailed'
      let activeLang = "en";
      let scrubPct = 0;
      let scrubTime = "00:00";

      function getCurrentVideo() {
        return VIDEOS.find((v) => v.id === activeVideoId) || VIDEOS[0];
      }

      function renderVideoChips() {
        el("vidSwitcher").innerHTML = VIDEOS.map((v) => `
          <button type="button" class="vid-chip ${v.id === activeVideoId ? "active" : ""}" data-vid="${v.id}">
            ${v.type} · ${v.duration}
          </button>
        `).join("");

        el("vidSwitcher").querySelectorAll(".vid-chip").forEach((btn) => {
          btn.addEventListener("click", () => {
            activeVideoId = btn.dataset.vid;
            scrubPct = 0;
            scrubTime = "00:00";
            const v = getCurrentVideo();
            el("studioUrlInput").value = v.url;
            el("studioFallback").classList.remove("active");
            el("summaryArea").style.display = "flex";
            renderVideoChips();
            renderSummary();
          });
        });
      }

      function renderSummary() {
        const v = getCurrentVideo();
        const loc = v.i18n[activeLang] || v.i18n.en;

        el("studioTypeBadge").textContent = v.type;
        el("studioDuration").textContent = v.duration;
        el("studioVideoTitle").textContent = v.title;

        let innerHtml = `<div class="key-callout">${loc.takeaway}</div>`;

        if (activeMode === "brief") {
          innerHtml += `
            <ul class="sum-bullets">
              ${loc.bullets.map((b) => `<li><span style="color:var(--teal);font-weight:800;">•</span><span>${b}</span></li>`).join("")}
            </ul>
            <div style="display:flex;gap:8px;flex-wrap:wrap;">
              <span class="mini-chip" style="border-color:rgba(26,209,193,0.4);color:var(--teal-bright);">Best for: ${v.bestFor}</span>
              <span class="mini-chip">Subtitles: ${v.subs.join(" · ")}</span>
            </div>
          `;
        } else {
          innerHtml += `
            <div class="scrubber-wrap" aria-label="Simulated Playback Scrubber">
              <span id="scrubCur">${scrubTime}</span>
              <div class="scrubber-track"><div class="scrubber-fill" id="scrubFill" style="width:${scrubPct}%;"></div></div>
              <span>${v.duration}</span>
            </div>
            <div class="chapter-list">
              ${loc.chapters.map((ch) => `
                <div class="chapter-item">
                  <button type="button" class="ts-btn" data-ts="${ch.ts}" data-pct="${ch.pct}">▶ ${ch.ts}</button>
                  <strong style="font-size:0.88rem;color:#f8fafc;">${ch.title}</strong>
                  <p style="font-size:0.82rem;color:var(--text-slate);">${ch.text}</p>
                </div>
              `).join("")}
            </div>
          `;
        }

        innerHtml += `
          <div class="util-bar">
            <div style="display:flex;gap:8px;flex-wrap:wrap;">
              <button type="button" class="btn btn-secondary btn-xs" id="copySumBtn">Copy Summary</button>
              <button type="button" class="btn btn-secondary btn-xs" id="dlMdBtn">Download Notes (.md)</button>
            </div>
            <span style="font-size:0.72rem;color:var(--text-dim);">CC Required: reads subtitles/transcripts</span>
          </div>
        `;

        const area = el("summaryArea");
        area.innerHTML = innerHtml;

        area.querySelectorAll(".ts-btn").forEach((btn) => {
          btn.addEventListener("click", () => {
            scrubPct = Number(btn.dataset.pct);
            scrubTime = btn.dataset.ts;
            const fill = el("scrubFill");
            const cur = el("scrubCur");
            if (fill) fill.style.width = `${scrubPct}%`;
            if (cur) cur.textContent = scrubTime;
            showToast(`Preview jumped to ${scrubTime}`);
          });
        });

        el("copySumBtn").addEventListener("click", () => {
          const plain = buildPlainSummary(v, loc);
          copyText(plain, "Summary copied to clipboard!");
        });

        el("dlMdBtn").addEventListener("click", () => {
          const md = buildMarkdownSummary(v, loc);
          const blob = new Blob([md], { type: "text/markdown" });
          const a = document.createElement("a");
          a.href = URL.createObjectURL(blob);
          a.download = `vidsum-${v.id}-${activeLang}.md`;
          a.click();
          URL.revokeObjectURL(a.href);
          showToast(`Downloaded vidsum-${v.id}-${activeLang}.md!`);
        });
      }

      function buildPlainSummary(v, loc) {
        if (activeMode === "brief") {
          return `${v.title} (${v.duration})\n${loc.takeaway}\n\n` + loc.bullets.map((b) => `- ${b}`).join("\n");
        }
        return `${v.title} (${v.duration})\n${loc.takeaway}\n\n` + loc.chapters.map((c) => `[${c.ts}] ${c.title}\n${c.text}`).join("\n\n");
      }

      function buildMarkdownSummary(v, loc) {
        return `# ${v.title}\n\n- **Type:** ${v.type}\n- **Duration:** ${v.duration}\n- **Language:** ${activeLang.toUpperCase()}\n- **Mode:** ${activeMode === "brief" ? "Brief Overview" : "Detailed Breakdown"}\n\n> ${loc.takeaway}\n\n` +
          (activeMode === "brief"
            ? loc.bullets.map((b) => `- ${b}`).join("\n")
            : loc.chapters.map((c) => `### ${c.ts} — ${c.title}\n${c.text}`).join("\n\n"));
      }

      function renderExploreGrid() {
        el("exploreGrid").innerHTML = VIDEOS.map((v) => `
          <div class="explore-card">
            <div class="explore-thumb" style="background:linear-gradient(135deg, rgba(10,20,20,0.9), rgba(239,68,68,0.12));border-bottom:1px solid rgba(255,255,255,0.06);">
              <svg width="48" height="34" viewBox="0 0 46 32" fill="none" aria-hidden="true">
                <rect width="46" height="32" rx="8" fill="${v.accent}" opacity="0.88" />
                <polygon points="19,10 19,22 30,16" fill="#040808" />
              </svg>
              <span class="dur-pill">${v.duration}</span>
            </div>
            <div class="explore-body">
              <div style="display:flex;justify-content:space-between;align-items:center;gap:6px;">
                <span class="vid-type-badge">${v.type}</span>
                <span style="font-size:0.68rem;color:var(--text-slate);font-family:var(--font-mono);">CC: ${v.subs.join("/")}</span>
              </div>
              <strong style="font-size:0.9rem;line-height:1.35;">${v.title}</strong>
              <button type="button" class="btn btn-secondary btn-xs explore-load-btn" data-load-vid="${v.id}" style="margin-top:auto;">
                Summarize This →
              </button>
            </div>
          </div>
        `).join("");

        el("exploreGrid").querySelectorAll(".explore-load-btn").forEach((btn) => {
          btn.addEventListener("click", () => {
            activeVideoId = btn.dataset.loadVid;
            scrubPct = 0;
            scrubTime = "00:00";
            el("studioUrlInput").value = getCurrentVideo().url;
            setStudioTab("summarize");
            renderVideoChips();
            renderSummary();
            showToast(`Loaded "${getCurrentVideo().title}"`);
          });
        });
      }

      function setStudioTab(tab) {
        const isSum = tab === "summarize";
        el("navSummarizeBtn").classList.toggle("active", isSum);
        el("navSummarizeBtn").setAttribute("aria-selected", String(isSum));
        el("navExploreBtn").classList.toggle("active", !isSum);
        el("navExploreBtn").setAttribute("aria-selected", String(!isSum));
        el("summarizeView").style.display = isSum ? "flex" : "none";
        el("exploreView").classList.toggle("active", !isSum);
      }

      el("navSummarizeBtn").addEventListener("click", () => setStudioTab("summarize"));
      el("navExploreBtn").addEventListener("click", () => setStudioTab("explore"));

      el("modeBriefBtn").addEventListener("click", () => {
        activeMode = "brief";
        el("modeBriefBtn").classList.add("active");
        el("modeDetailedBtn").classList.remove("active");
        renderSummary();
      });

      el("modeDetailedBtn").addEventListener("click", () => {
        activeMode = "detailed";
        el("modeDetailedBtn").classList.add("active");
        el("modeBriefBtn").classList.remove("active");
        renderSummary();
      });

      el("langSelect").addEventListener("change", (e) => {
        activeLang = e.target.value;
        renderSummary();
        showToast(`Switched preview language to ${activeLang.toUpperCase()}`);
      });

      // Simulated Summarize Button with Loading + Validation / nocaption fallback
      el("studioSummarizeBtn").addEventListener("click", () => {
        const raw = el("studioUrlInput").value.trim();
        const fb = el("studioFallback");
        const area = el("summaryArea");
        const load = el("studioLoading");

        if (!raw) {
          area.style.display = "none";
          load.classList.remove("active");
          fb.classList.add("active");
          fb.innerHTML = "<strong>Please enter a YouTube URL first.</strong><p style='margin-top:4px;'>Paste any YouTube link that includes subtitles or transcripts, or pick one of the sample chips above.</p>";
          return;
        }

        if (raw.toLowerCase().includes("nocaption")) {
          area.style.display = "none";
          load.classList.remove("active");
          fb.classList.add("active");
          fb.innerHTML = "<strong>No subtitles or transcript detected.</strong><p style='margin-top:4px;'>VidSum Copilot works on any YouTube video with subtitles or transcripts available. Try another video URL or click a sample video above.</p>";
          return;
        }

        fb.classList.remove("active");
        area.style.display = "none";
        load.classList.add("active");
        el("studioLoadingText").textContent = "Checking video subtitles...";

        setTimeout(() => {
          el("studioLoadingText").textContent = "Synthesizing takeaways...";
        }, 550);

        setTimeout(() => {
          load.classList.remove("active");
          area.style.display = "flex";
          renderSummary();
          showToast("Summary generated!");
        }, 1150);
      });

      /* ----------------------------------------------------------------------
         USE CASES ROLE SWITCHER
         ---------------------------------------------------------------------- */
      const USE_CASES = {
        students: {
          title: "Students reviewing long lectures",
          scenario: "Turn a 75-minute recorded lecture into structured chapter notes before an exam without pausing every thirty seconds.",
          mode: "Detailed Breakdown",
          tip: "Switch to your preferred subtitle language if the lecture includes multilingual captions."
        },
        pros: {
          title: "Professionals catching up fast",
          scenario: "Skim conference keynotes, quarterly briefings, and industry talks during a quick coffee break.",
          mode: "Brief Overview",
          tip: "Click Copy Summary to drop the 4 key takeaways straight into your team notes."
        },
        devs: {
          title: "Developers & lifelong learners",
          scenario: "Evaluate whether a 30-minute coding crash course covers the exact topic you need before diving in.",
          mode: "Detailed Breakdown",
          tip: "Use Download Notes (.md) to save structured summaries straight to your local vault."
        },
        fans: {
          title: "Podcast & news clip fans",
          scenario: "Stay on top of weekly roundups and hour-long interviews in a fraction of the time.",
          mode: "Brief Overview",
          tip: "Keep Explore handy to jump across formats with zero friction."
        }
      };

      function setUseCase(key) {
        const d = USE_CASES[key];
        el("ucTitle").textContent = d.title;
        el("ucScenario").textContent = d.scenario;
        el("ucMode").textContent = d.mode;
        el("ucTip").textContent = d.tip;
      }

      root.querySelectorAll(".uc-tab").forEach((tab) => {
        tab.addEventListener("click", () => {
          root.querySelectorAll(".uc-tab").forEach((t) => t.classList.remove("active"));
          tab.classList.add("active");
          setUseCase(tab.dataset.uc);
        });
      });
      setUseCase("students");

      /* ----------------------------------------------------------------------
         FAQ, NAVBAR, MODALS & COPY
         ---------------------------------------------------------------------- */
      root.querySelectorAll(".faq-q").forEach((q) => {
        q.addEventListener("click", () => {
          const item = q.parentElement;
          const open = item.classList.toggle("open");
          q.setAttribute("aria-expanded", String(open));
        });
      });

      el("openInstallHero").addEventListener("click", () => el("installModal").classList.add("open"));
      el("closeInstallModal").addEventListener("click", () => el("installModal").classList.remove("open"));
      el("copyStoreLinkCta").addEventListener("click", () => copyText(STORE_URL, "VidSum Copilot store link copied!"));
      el("copyStoreLinkModal").addEventListener("click", () => copyText(STORE_URL, "VidSum Copilot store link copied!"));

      root.querySelectorAll(".modal-backdrop").forEach((bd) => {
        bd.addEventListener("click", (e) => {
          if (e.target === bd) bd.classList.remove("open");
        });
      });

      document.addEventListener("keydown", onKey = (e) => {
        if (e.key === "Escape") {
          root.querySelectorAll(".modal-backdrop.open").forEach((m) => m.classList.remove("open"));
        }
      });

      renderVideoChips();
      renderSummary();
      renderExploreGrid();

  return () => {
    document.removeEventListener("keydown", onKey);
    winListeners.forEach((args) => window.removeEventListener(...args));
    timers.forEach((id) => { window.clearTimeout(id); window.clearInterval(id); });
  };
}

const CSS = String.raw`.vs {
      --bg-obsidian: #040808;
      --bg-surface: rgba(10, 20, 20, 0.78);
      --bg-surface-solid: #081212;
      --bg-elevated: rgba(13, 27, 27, 0.92);
      --bg-input: #050b0c;
      --border-teal: rgba(26, 209, 193, 0.16);
      --border-teal-strong: rgba(26, 209, 193, 0.4);
      --border-crimson: rgba(239, 68, 68, 0.28);
      --teal: #1ad1c1;
      --teal-bright: #26e0d0;
      --teal-dark: #0f766e;
      --crimson: #ef4444;
      --crimson-deep: #c81422;
      --text-white: #f8fafc;
      --text-light: #e2e8f0;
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
.vs *, .vs *::before, .vs *::after {
      box-sizing: border-box;
      margin: 0;
      padding: 0;
    }
.vs {
      scroll-behavior: smooth;
      background-color: var(--bg-obsidian);
      color: var(--text-white);
      font-family: var(--font-sans);
      -webkit-font-smoothing: antialiased;
      -moz-osx-font-smoothing: grayscale;
    }
.vs {
      background-color: var(--bg-obsidian);
      color: var(--text-white);
      line-height: 1.6;
      overflow-x: hidden;
      min-height: 100vh;
      position: relative;
    }
.vs .bg-grid {
      position: fixed;
      inset: 0;
      z-index: -2;
      background-image:
        linear-gradient(to right, rgba(26, 209, 193, 0.045) 1px, transparent 1px),
        linear-gradient(to bottom, rgba(26, 209, 193, 0.045) 1px, transparent 1px);
      background-size: 44px 44px;
      mask-image: radial-gradient(ellipse 90% 75% at 50% 18%, #000 35%, transparent 100%);
      -webkit-mask-image: radial-gradient(ellipse 90% 75% at 50% 18%, #000 35%, transparent 100%);
      pointer-events: none;
    }
.vs .bg-glow {
      position: fixed;
      inset: 0;
      z-index: -1;
      background:
        radial-gradient(ellipse 54% 40% at 50% 4%, rgba(26, 209, 193, 0.16), transparent 68%),
        radial-gradient(ellipse 40% 34% at 84% 18%, rgba(239, 68, 68, 0.12), transparent 68%),
        radial-gradient(ellipse 46% 36% at 16% 64%, rgba(26, 209, 193, 0.07), transparent 72%);
      pointer-events: none;
    }
.vs a { color: inherit; text-decoration: none; }
.vs button, .vs input, .vs select { font-family: inherit; color: inherit; }
.vs button:focus-visible, .vs a:focus-visible, .vs input:focus-visible, .vs select:focus-visible {
      outline: 2px solid var(--teal);
      outline-offset: 2px;
    }
.vs .mono { font-family: var(--font-mono); }
.vs .container {
      width: 100%;
      max-width: 1200px;
      margin: 0 auto;
      padding: 0 20px;
    }
.vs .section {
      padding: 84px 0;
      position: relative;
    }
.vs .glass-card {
      background: var(--bg-surface);
      border: 1px solid var(--border-teal);
      border-radius: var(--radius-lg);
      backdrop-filter: blur(14px);
      -webkit-backdrop-filter: blur(14px);
      transition: transform var(--transition), border-color var(--transition), box-shadow var(--transition);
    }
.vs .glass-card:hover {
      border-color: var(--border-teal-strong);
      transform: translateY(-2px);
      box-shadow: 0 18px 40px -18px rgba(0, 0, 0, 0.8), 0 0 28px -12px rgba(26, 209, 193, 0.22);
    }
.vs .eyebrow {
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
.vs .eyebrow::before {
      content: "";
      width: 20px;
      height: 1.5px;
      background: linear-gradient(90deg, var(--teal), var(--crimson));
    }
.vs .section-title {
      font-size: clamp(1.9rem, 3.8vw, 2.75rem);
      font-weight: 800;
      letter-spacing: -0.03em;
      line-height: 1.12;
      margin-bottom: 12px;
      color: var(--text-white);
    }
.vs .section-title .muted { color: var(--text-slate); }
.vs .section-sub {
      color: var(--text-slate);
      font-size: 1.02rem;
      max-width: 700px;
    }
.vs .btn {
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
.vs .btn-primary {
      background: linear-gradient(135deg, var(--teal), var(--teal-bright));
      color: #031211;
      box-shadow: 0 0 26px rgba(26, 209, 193, 0.36), inset 0 1px 0 rgba(255, 255, 255, 0.45);
    }
.vs .btn-primary:hover {
      transform: translateY(-2px);
      box-shadow: 0 6px 34px rgba(26, 209, 193, 0.54), inset 0 1px 0 rgba(255, 255, 255, 0.55);
    }
.vs .btn-secondary {
      background: rgba(10, 20, 20, 0.85);
      color: var(--text-white);
      border-color: rgba(26, 209, 193, 0.3);
    }
.vs .btn-secondary:hover {
      background: rgba(26, 209, 193, 0.12);
      border-color: var(--teal);
      transform: translateY(-2px);
    }
.vs .btn-ghost {
      background: transparent;
      border: none;
      color: var(--text-slate);
      font-size: 0.9rem;
      font-weight: 600;
      text-decoration: underline;
      text-underline-offset: 4px;
      text-decoration-color: rgba(26, 209, 193, 0.5);
      cursor: pointer;
      padding: 10px 8px;
      transition: color var(--transition);
    }
.vs .btn-ghost:hover { color: var(--teal); }
.vs .btn-sm { padding: 8px 16px; font-size: 0.82rem; }
.vs .btn-xs { padding: 6px 12px; font-size: 0.76rem; border-radius: 8px; }
.vs .navbar {
      position: sticky;
      top: 0;
      z-index: 100;
      background: rgba(4, 8, 8, 0.85);
      backdrop-filter: blur(16px);
      -webkit-backdrop-filter: blur(16px);
      border-bottom: 1px solid rgba(26, 209, 193, 0.12);
    }
.vs .nav-inner {
      display: flex;
      align-items: center;
      justify-content: space-between;
      height: 70px;
      gap: 16px;
    }
.vs .nav-brand {
      display: inline-flex;
      align-items: center;
      gap: 10px;
      font-weight: 700;
      font-size: 1rem;
      letter-spacing: -0.02em;
    }
.vs .nav-divider {
      width: 1px;
      height: 20px;
      background: rgba(255, 255, 255, 0.16);
    }
.vs .nav-product {
      display: inline-flex;
      align-items: center;
      gap: 8px;
      font-weight: 700;
      font-size: 0.92rem;
      color: var(--text-white);
    }
.vs .nav-links {
      display: flex;
      align-items: center;
      gap: 24px;
      list-style: none;
    }
.vs .nav-links a {
      font-size: 0.87rem;
      font-weight: 500;
      color: var(--text-slate);
      transition: color var(--transition);
    }
.vs .nav-links a:hover { color: var(--text-white); }
.vs .nav-cta-desktop .btn {
      padding: 9px 18px;
      font-size: 0.84rem;
    }
.vs .hamburger {
      display: none;
      background: rgba(10, 20, 20, 0.9);
      border: 1px solid var(--border-teal);
      border-radius: 8px;
      width: 40px;
      height: 40px;
      align-items: center;
      justify-content: center;
      cursor: pointer;
    }
.vs .mobile-menu {
      display: none;
      flex-direction: column;
      gap: 6px;
      padding: 14px 20px 20px;
      border-top: 1px solid var(--border-teal);
      background: rgba(4, 8, 8, 0.98);
    }
.vs .mobile-menu.open { display: flex; }
.vs .mobile-menu a {
      padding: 10px 12px;
      border-radius: 8px;
      color: var(--text-slate);
      font-size: 0.95rem;
    }
.vs .mobile-menu a:hover {
      background: rgba(26, 209, 193, 0.08);
      color: var(--text-white);
    }
.vs .hero {
      padding: 72px 0 48px;
      text-align: center;
    }
.vs .hero-eyebrow {
      display: inline-flex;
      align-items: center;
      gap: 8px;
      padding: 6px 15px;
      border-radius: var(--radius-pill);
      background: rgba(10, 20, 20, 0.92);
      border: 1px solid rgba(26, 209, 193, 0.3);
      font-size: 0.74rem;
      font-weight: 700;
      letter-spacing: 0.08em;
      text-transform: uppercase;
      color: var(--text-light);
      margin-bottom: 24px;
    }
.vs .hero-eyebrow .dot {
      width: 7px;
      height: 7px;
      border-radius: 50%;
      background: var(--crimson);
      box-shadow: 0 0 10px var(--crimson);
    }
.vs .hero-title {
      font-size: clamp(2.5rem, 5.8vw, 4.35rem);
      font-weight: 800;
      letter-spacing: -0.04em;
      line-height: 1.07;
      max-width: 920px;
      margin: 0 auto 20px;
    }
.vs .hero-title .slate {
      display: block;
      color: var(--text-slate);
      margin-top: 4px;
    }
.vs .underline-teal {
      color: var(--text-white);
      position: relative;
      display: inline-block;
    }
.vs .underline-teal::after {
      content: "";
      position: absolute;
      left: 0;
      right: 0;
      bottom: -4px;
      height: 4px;
      border-radius: 4px;
      background: linear-gradient(90deg, var(--teal), var(--teal-bright));
      box-shadow: 0 0 18px rgba(26, 209, 193, 0.85);
    }
.vs .hero-sub {
      font-size: clamp(1rem, 1.55vw, 1.14rem);
      color: var(--text-slate);
      max-width: 730px;
      margin: 0 auto 30px;
    }
.vs .hero-actions {
      display: flex;
      align-items: center;
      justify-content: center;
      flex-wrap: wrap;
      gap: 12px;
      margin-bottom: 48px;
    }
.vs .hero-browser {
      max-width: 980px;
      margin: 0 auto;
      border-radius: 18px;
      border: 1px solid rgba(26, 209, 193, 0.28);
      background: #070d0e;
      box-shadow: 0 34px 90px rgba(0, 0, 0, 0.82), 0 0 48px rgba(26, 209, 193, 0.12);
      overflow: hidden;
      text-align: left;
    }
.vs .browser-topbar {
      display: flex;
      align-items: center;
      gap: 12px;
      padding: 10px 16px;
      background: #0d1617;
      border-bottom: 1px solid rgba(255, 255, 255, 0.07);
    }
.vs .traffic-dots { display: flex; gap: 6px; }
.vs .traffic-dots span { width: 10px; height: 10px; border-radius: 50%; }
.vs .traffic-dots span:nth-child(1) { background: #ef4444; }
.vs .traffic-dots span:nth-child(2) { background: #f59e0b; }
.vs .traffic-dots span:nth-child(3) { background: #10b981; }
.vs .browser-url {
      flex: 1;
      background: #040909;
      border: 1px solid rgba(255, 255, 255, 0.08);
      border-radius: 99px;
      padding: 4px 14px;
      font-size: 0.74rem;
      color: var(--text-slate);
      font-family: var(--font-mono);
      overflow: hidden;
      white-space: nowrap;
      text-overflow: ellipsis;
    }
.vs .hero-app-layout {
      display: grid;
      grid-template-columns: 170px 1fr;
      min-height: 330px;
    }
.vs .hero-sidebar {
      background: #060b0c;
      border-right: 1px solid rgba(26, 209, 193, 0.12);
      padding: 16px 12px;
      display: flex;
      flex-direction: column;
      gap: 10px;
    }
.vs .hs-pill {
      padding: 8px 12px;
      border-radius: 8px;
      font-size: 0.8rem;
      font-weight: 700;
      display: flex;
      align-items: center;
      gap: 8px;
      color: var(--text-slate);
    }
.vs .hs-pill.active {
      background: linear-gradient(135deg, var(--teal), var(--teal-bright));
      color: #031211;
    }
.vs .hero-main {
      padding: 22px;
      display: flex;
      flex-direction: column;
      justify-content: space-between;
      gap: 18px;
      background: radial-gradient(ellipse 70% 60% at 80% 10%, rgba(239, 68, 68, 0.08), transparent 65%), #070e0f;
    }
.vs .hero-main-grid {
      display: grid;
      grid-template-columns: 1fr 1.15fr;
      gap: 16px;
      align-items: center;
    }
.vs .yt-thumb-mock {
      border-radius: 12px;
      background: linear-gradient(135deg, #1b0e12 0%, #0d161b 100%);
      border: 1px solid rgba(239, 68, 68, 0.3);
      padding: 28px 16px;
      text-align: center;
      position: relative;
    }
.vs .hero-summary-card {
      background: rgba(10, 22, 22, 0.9);
      border: 1px solid rgba(26, 209, 193, 0.28);
      border-radius: 12px;
      padding: 15px;
      display: flex;
      flex-direction: column;
      gap: 9px;
    }
.vs .ratio-badge {
      display: inline-flex;
      align-items: center;
      gap: 6px;
      align-self: flex-start;
      padding: 3px 9px;
      border-radius: var(--radius-pill);
      background: rgba(26, 209, 193, 0.14);
      border: 1px solid rgba(26, 209, 193, 0.35);
      color: var(--teal-bright);
      font-size: 0.7rem;
      font-weight: 700;
      font-family: var(--font-mono);
    }
.vs .hero-url-bar {
      display: flex;
      gap: 8px;
      align-items: center;
      background: #040909;
      border: 1px solid rgba(26, 209, 193, 0.22);
      border-radius: 10px;
      padding: 6px 6px 6px 12px;
    }
.vs .hero-url-text {
      flex: 1;
      font-family: var(--font-mono);
      font-size: 0.75rem;
      color: var(--text-slate);
      white-space: nowrap;
      overflow: hidden;
      text-overflow: ellipsis;
    }
.vs .spec-strip-section {
      padding: 20px 0 40px;
    }
.vs .spec-strip {
      display: grid;
      grid-template-columns: repeat(5, 1fr);
      gap: 12px;
      padding: 16px 20px;
      border-radius: var(--radius-lg);
      background: var(--bg-surface);
      border: 1px solid var(--border-teal);
      text-align: center;
    }
.vs .spec-strip-item {
      display: flex;
      flex-direction: column;
      gap: 2px;
      position: relative;
    }
.vs .spec-strip-item strong {
      font-size: 0.94rem;
      color: var(--text-white);
      font-weight: 700;
    }
.vs .spec-strip-item span {
      font-size: 0.74rem;
      color: var(--text-slate);
    }
.vs .ba-grid {
      display: grid;
      grid-template-columns: 1fr 1fr;
      gap: 20px;
      margin-top: 32px;
    }
.vs .ba-card {
      padding: 26px;
      border-radius: var(--radius-lg);
    }
.vs .ba-card.before {
      background: rgba(24, 12, 14, 0.72);
      border: 1px solid var(--border-crimson);
    }
.vs .ba-card.after {
      background: linear-gradient(145deg, rgba(10, 24, 23, 0.88), rgba(8, 20, 22, 0.85));
      border: 1px solid var(--border-teal-strong);
    }
.vs .ba-tag {
      display: inline-block;
      font-size: 0.72rem;
      font-weight: 700;
      letter-spacing: 0.1em;
      text-transform: uppercase;
      padding: 4px 10px;
      border-radius: var(--radius-pill);
      margin-bottom: 14px;
    }
.vs .ba-card.before .ba-tag { background: rgba(239, 68, 68, 0.16); color: #fca5a5; }
.vs .ba-card.after .ba-tag { background: rgba(26, 209, 193, 0.16); color: var(--teal-bright); }
.vs .ba-list {
      list-style: none;
      display: flex;
      flex-direction: column;
      gap: 11px;
      font-size: 0.92rem;
      color: var(--text-light);
    }
.vs .chart-card {
      margin-top: 22px;
      padding: 24px 26px;
    }
.vs .studio-caption {
      display: inline-flex;
      align-items: center;
      gap: 8px;
      padding: 6px 14px;
      border-radius: var(--radius-pill);
      background: rgba(26, 209, 193, 0.08);
      border: 1px solid rgba(26, 209, 193, 0.25);
      color: var(--teal-bright);
      font-size: 0.78rem;
      font-weight: 600;
      margin: 22px 0 16px;
    }
.vs .studio-window {
      border-radius: 20px;
      border: 1px solid rgba(26, 209, 193, 0.28);
      background: #060c0d;
      box-shadow: 0 34px 90px rgba(0, 0, 0, 0.85), 0 0 46px rgba(26, 209, 193, 0.12);
      overflow: hidden;
      display: grid;
      grid-template-columns: 196px 1fr;
      min-height: 540px;
    }
.vs .st-sidebar {
      background: #04090a;
      border-right: 1px solid rgba(26, 209, 193, 0.14);
      padding: 18px 14px;
      display: flex;
      flex-direction: column;
      justify-content: space-between;
      gap: 16px;
    }
.vs .st-nav-btn {
      width: 100%;
      display: flex;
      align-items: center;
      gap: 9px;
      padding: 10px 12px;
      border-radius: 10px;
      border: 1px solid transparent;
      background: transparent;
      color: var(--text-slate);
      font-size: 0.86rem;
      font-weight: 700;
      cursor: pointer;
      transition: all var(--transition);
      text-align: left;
      margin-bottom: 6px;
    }
.vs .st-nav-btn:hover { background: rgba(255, 255, 255, 0.04); color: var(--text-white); }
.vs .st-nav-btn.active {
      background: linear-gradient(135deg, var(--teal), var(--teal-bright));
      color: #031211;
      box-shadow: 0 0 20px rgba(26, 209, 193, 0.28);
    }
.vs .st-side-meta {
      padding: 10px 12px;
      border-radius: 10px;
      background: rgba(255, 255, 255, 0.03);
      border: 1px solid rgba(255, 255, 255, 0.07);
      font-size: 0.72rem;
      color: var(--text-dim);
      font-family: var(--font-mono);
    }
.vs .st-main {
      display: flex;
      flex-direction: column;
      min-width: 0;
    }
.vs .st-summarize-view {
      display: flex;
      flex-direction: column;
      flex: 1;
      padding: 20px 22px;
      gap: 16px;
    }
.vs .st-topbar {
      display: flex;
      align-items: flex-start;
      justify-content: space-between;
      flex-wrap: wrap;
      gap: 12px;
      padding-bottom: 14px;
      border-bottom: 1px solid rgba(255, 255, 255, 0.08);
    }
.vs .vid-type-badge {
      display: inline-flex;
      align-items: center;
      gap: 6px;
      padding: 3px 10px;
      border-radius: var(--radius-pill);
      font-size: 0.7rem;
      font-weight: 700;
      text-transform: uppercase;
      letter-spacing: 0.06em;
      background: rgba(239, 68, 68, 0.16);
      border: 1px solid rgba(239, 68, 68, 0.36);
      color: #fca5a5;
    }
.vs .st-controls {
      display: flex;
      align-items: center;
      flex-wrap: wrap;
      gap: 8px;
    }
.vs .mode-seg {
      display: inline-flex;
      padding: 3px;
      border-radius: 9px;
      background: #040808;
      border: 1px solid rgba(26, 209, 193, 0.22);
      gap: 3px;
    }
.vs .mode-btn {
      border: none;
      background: transparent;
      color: var(--text-slate);
      font-size: 0.78rem;
      font-weight: 700;
      padding: 6px 12px;
      border-radius: 7px;
      cursor: pointer;
      transition: all var(--transition);
    }
.vs .mode-btn.active {
      background: rgba(26, 209, 193, 0.2);
      color: var(--teal-bright);
    }
.vs .lang-select {
      background: #040808;
      border: 1px solid rgba(26, 209, 193, 0.26);
      border-radius: 8px;
      padding: 7px 10px;
      font-size: 0.78rem;
      font-weight: 600;
      color: var(--text-white);
      outline: none;
      cursor: pointer;
    }
.vs .vid-switcher {
      display: flex;
      flex-wrap: wrap;
      gap: 7px;
    }
.vs .vid-chip {
      padding: 6px 12px;
      border-radius: var(--radius-pill);
      border: 1px solid rgba(255, 255, 255, 0.1);
      background: rgba(255, 255, 255, 0.03);
      color: var(--text-slate);
      font-size: 0.76rem;
      font-weight: 600;
      cursor: pointer;
      transition: all 0.16s ease;
    }
.vs .vid-chip:hover { border-color: var(--teal); color: var(--text-white); }
.vs .vid-chip.active {
      background: rgba(26, 209, 193, 0.16);
      border-color: var(--teal);
      color: var(--teal-bright);
    }
.vs .summary-area {
      flex: 1;
      background: rgba(10, 20, 20, 0.75);
      border: 1px solid rgba(26, 209, 193, 0.18);
      border-radius: 14px;
      padding: 18px;
      display: flex;
      flex-direction: column;
      gap: 14px;
    }
.vs .key-callout {
      padding: 12px 15px;
      border-radius: 10px;
      background: rgba(26, 209, 193, 0.1);
      border-left: 3px solid var(--teal);
      font-size: 0.88rem;
      color: #e6fffc;
      line-height: 1.55;
    }
.vs .sum-bullets {
      list-style: none;
      display: flex;
      flex-direction: column;
      gap: 10px;
      font-size: 0.88rem;
      color: var(--text-light);
    }
.vs .sum-bullets li {
      display: flex;
      align-items: flex-start;
      gap: 9px;
    }
.vs .chapter-list {
      display: flex;
      flex-direction: column;
      gap: 10px;
    }
.vs .chapter-item {
      padding: 12px 14px;
      border-radius: 10px;
      background: rgba(4, 10, 10, 0.72);
      border: 1px solid rgba(255, 255, 255, 0.07);
      display: flex;
      flex-direction: column;
      gap: 5px;
    }
.vs .ts-btn {
      align-self: flex-start;
      border: 1px solid rgba(239, 68, 68, 0.4);
      background: rgba(239, 68, 68, 0.14);
      color: #fca5a5;
      font-family: var(--font-mono);
      font-size: 0.72rem;
      font-weight: 700;
      padding: 2px 8px;
      border-radius: 6px;
      cursor: pointer;
      transition: all 0.15s ease;
    }
.vs .ts-btn:hover { background: rgba(239, 68, 68, 0.28); color: #ffffff; }
.vs .scrubber-wrap {
      padding: 10px 12px;
      border-radius: 9px;
      background: #04090a;
      border: 1px solid rgba(255, 255, 255, 0.08);
      display: flex;
      align-items: center;
      gap: 10px;
      font-size: 0.72rem;
      font-family: var(--font-mono);
      color: var(--text-slate);
    }
.vs .scrubber-track {
      flex: 1;
      height: 5px;
      border-radius: 99px;
      background: rgba(255, 255, 255, 0.12);
      position: relative;
      overflow: hidden;
    }
.vs .scrubber-fill {
      height: 100%;
      width: 0%;
      background: linear-gradient(90deg, var(--crimson), var(--teal));
      border-radius: 99px;
      transition: width 0.3s ease;
    }
.vs .util-bar {
      display: flex;
      align-items: center;
      justify-content: space-between;
      flex-wrap: wrap;
      gap: 10px;
      padding-top: 10px;
      border-top: 1px solid rgba(255, 255, 255, 0.07);
    }
.vs .loading-state {
      display: none;
      padding: 40px 20px;
      text-align: center;
      flex-direction: column;
      align-items: center;
      gap: 12px;
    }
.vs .loading-state.active { display: flex; }
.vs .spinner {
      width: 34px;
      height: 34px;
      border-radius: 50%;
      border: 3px solid rgba(26, 209, 193, 0.2);
      border-top-color: var(--teal);
      animation: vs-spin 0.8s linear infinite;
    }
@keyframes vs-spin { to { transform: rotate(360deg); } }
.vs .fallback-state {
      display: none;
      padding: 20px;
      border-radius: 12px;
      background: rgba(239, 68, 68, 0.1);
      border: 1px solid rgba(239, 68, 68, 0.38);
      color: #fecaca;
      font-size: 0.86rem;
    }
.vs .fallback-state.active { display: block; }
.vs .url-bar-bottom {
      display: flex;
      gap: 10px;
      align-items: center;
      padding: 12px 22px 18px;
      background: #04090a;
      border-top: 1px solid rgba(26, 209, 193, 0.14);
    }
.vs .url-input {
      flex: 1;
      background: #0a1415;
      border: 1px solid rgba(26, 209, 193, 0.24);
      border-radius: 10px;
      padding: 10px 14px;
      font-family: var(--font-mono);
      font-size: 0.8rem;
      color: var(--text-white);
      outline: none;
      min-width: 0;
    }
.vs .url-input:focus { border-color: var(--teal); }
.vs .st-explore-view {
      display: none;
      padding: 22px;
      flex: 1;
    }
.vs .st-explore-view.active { display: block; }
.vs .explore-grid {
      display: grid;
      grid-template-columns: 1fr 1fr;
      gap: 16px;
      margin-top: 14px;
    }
.vs .explore-card {
      background: rgba(10, 20, 20, 0.85);
      border: 1px solid var(--border-teal);
      border-radius: 14px;
      overflow: hidden;
      display: flex;
      flex-direction: column;
      transition: transform var(--transition), border-color var(--transition);
    }
.vs .explore-card:hover {
      transform: translateY(-2px);
      border-color: var(--teal);
    }
.vs .explore-thumb {
      height: 112px;
      position: relative;
      display: flex;
      align-items: center;
      justify-content: center;
      background: #0b1416;
    }
.vs .dur-pill {
      position: absolute;
      right: 8px;
      bottom: 8px;
      padding: 2px 7px;
      border-radius: 5px;
      background: rgba(0, 0, 0, 0.78);
      font-family: var(--font-mono);
      font-size: 0.7rem;
      font-weight: 700;
      color: #f8fafc;
    }
.vs .explore-body {
      padding: 14px;
      display: flex;
      flex-direction: column;
      gap: 10px;
      flex: 1;
    }
.vs .bento-grid {
      display: grid;
      grid-template-columns: repeat(3, 1fr);
      gap: 18px;
      margin-top: 36px;
    }
.vs .bento-card {
      padding: 24px;
      display: flex;
      flex-direction: column;
      gap: 12px;
    }
.vs .bento-wide { grid-column: span 2; }
.vs .bento-icon {
      width: 42px;
      height: 42px;
      border-radius: 10px;
      display: inline-flex;
      align-items: center;
      justify-content: center;
      background: rgba(26, 209, 193, 0.12);
      border: 1px solid rgba(26, 209, 193, 0.28);
      color: var(--teal);
    }
.vs .bento-icon.crimson {
      background: rgba(239, 68, 68, 0.14);
      border-color: rgba(239, 68, 68, 0.32);
      color: #fca5a5;
    }
.vs .bento-card h3 { font-size: 1.12rem; font-weight: 700; }
.vs .bento-card p { font-size: 0.89rem; color: var(--text-slate); }
.vs .mini-chip-row {
      display: flex;
      flex-wrap: wrap;
      gap: 7px;
      margin-top: auto;
    }
.vs .mini-chip {
      font-size: 0.72rem;
      font-weight: 700;
      padding: 4px 10px;
      border-radius: var(--radius-pill);
      background: rgba(255, 255, 255, 0.04);
      border: 1px solid rgba(26, 209, 193, 0.22);
      color: #cbd5e1;
    }
.vs .steps-grid {
      display: grid;
      grid-template-columns: repeat(4, 1fr);
      gap: 16px;
      margin-top: 34px;
    }
.vs .step-card { padding: 22px; }
.vs .step-num {
      font-size: 1.45rem;
      font-weight: 800;
      font-family: var(--font-mono);
      color: var(--teal);
      margin-bottom: 10px;
    }
.vs .step-card h3 { font-size: 1rem; font-weight: 700; margin-bottom: 6px; }
.vs .step-card p { font-size: 0.86rem; color: var(--text-slate); }
.vs .uc-tabs {
      display: flex;
      flex-wrap: wrap;
      gap: 8px;
      margin: 26px 0 18px;
    }
.vs .uc-tab {
      padding: 9px 16px;
      border-radius: var(--radius-pill);
      background: rgba(10, 20, 20, 0.85);
      border: 1px solid var(--border-teal);
      color: var(--text-slate);
      font-size: 0.84rem;
      font-weight: 600;
      cursor: pointer;
      transition: all var(--transition);
    }
.vs .uc-tab.active {
      background: linear-gradient(135deg, var(--teal), var(--teal-bright));
      color: #031211;
      border-color: transparent;
    }
.vs .uc-panel {
      padding: 28px;
      display: grid;
      grid-template-columns: 1.15fr 0.85fr;
      gap: 24px;
      align-items: start;
    }
.vs .specs-grid {
      display: grid;
      grid-template-columns: 1fr 1fr;
      gap: 20px;
      margin-top: 32px;
    }
.vs .spec-card { padding: 26px; }
.vs .spec-table {
      width: 100%;
      border-collapse: collapse;
      margin-top: 14px;
      font-size: 0.86rem;
    }
.vs .spec-table tr { border-bottom: 1px solid rgba(255, 255, 255, 0.06); }
.vs .spec-table tr:last-child { border-bottom: none; }
.vs .spec-table th {
      text-align: left;
      padding: 10px 8px 10px 0;
      color: var(--text-slate);
      font-weight: 500;
      width: 42%;
    }
.vs .spec-table td {
      padding: 10px 0;
      color: var(--text-white);
      font-weight: 600;
    }
.vs .faq-list {
      max-width: 820px;
      margin: 34px auto 0;
      display: flex;
      flex-direction: column;
      gap: 12px;
    }
.vs .faq-item {
      border-radius: var(--radius-md);
      background: var(--bg-surface);
      border: 1px solid var(--border-teal);
      overflow: hidden;
    }
.vs .faq-q {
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
.vs .faq-chev {
      color: var(--teal);
      transition: transform var(--transition);
      flex-shrink: 0;
    }
.vs .faq-item.open .faq-chev { transform: rotate(180deg); }
.vs .faq-a {
      display: none;
      padding: 0 22px 18px;
      font-size: 0.9rem;
      color: var(--text-slate);
      line-height: 1.65;
    }
.vs .faq-item.open .faq-a { display: block; }
.vs .cta-banner {
      padding: 58px 32px;
      border-radius: var(--radius-xl);
      text-align: center;
      background:
        radial-gradient(ellipse 68% 80% at 32% 0%, rgba(26, 209, 193, 0.2), transparent 70%),
        radial-gradient(ellipse 56% 70% at 78% 12%, rgba(239, 68, 68, 0.14), transparent 70%),
        linear-gradient(180deg, rgba(10, 20, 20, 0.95), rgba(5, 11, 11, 0.98));
      border: 1px solid rgba(26, 209, 193, 0.36);
      box-shadow: 0 26px 70px rgba(0, 0, 0, 0.72);
    }
.vs .cta-banner h2 {
      font-size: clamp(1.9rem, 3.8vw, 2.8rem);
      font-weight: 800;
      letter-spacing: -0.03em;
      margin-bottom: 12px;
    }
.vs .cta-banner p {
      color: var(--text-slate);
      max-width: 560px;
      margin: 0 auto 26px;
      font-size: 1.02rem;
    }
.vs .footer {
      border-top: 1px solid rgba(26, 209, 193, 0.14);
      background: #030606;
      padding: 56px 0 32px;
    }
.vs .footer-grid {
      display: grid;
      grid-template-columns: 1.15fr 0.95fr 0.95fr 0.95fr;
      gap: 30px;
      padding-bottom: 30px;
      border-bottom: 1px solid rgba(255, 255, 255, 0.06);
      margin-bottom: 22px;
    }
.vs .footer-col-title {
      font-size: 0.72rem;
      font-weight: 700;
      letter-spacing: 0.12em;
      text-transform: uppercase;
      color: var(--text-dim);
      margin-bottom: 14px;
    }
.vs .footer-link-list {
      display: flex;
      flex-direction: column;
      gap: 9px;
    }
.vs .footer-link {
      font-size: 0.85rem;
      color: var(--text-slate);
      transition: color var(--transition);
      display: inline-flex;
      align-items: center;
      gap: 6px;
    }
.vs .footer-link:hover { color: var(--teal); }
.vs .footer-link.viewing { color: var(--teal-bright); font-weight: 700; }
.vs .viewing-badge {
      font-size: 0.62rem;
      padding: 1px 6px;
      border-radius: var(--radius-pill);
      background: rgba(26, 209, 193, 0.18);
      color: var(--teal-bright);
    }
.vs .footer-bottom {
      display: flex;
      justify-content: space-between;
      align-items: center;
      flex-wrap: wrap;
      gap: 12px;
      font-size: 0.8rem;
      color: var(--text-dim);
    }
.vs .modal-backdrop {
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
.vs .modal-backdrop.open { display: flex; }
.vs .modal-box {
      width: 100%;
      max-width: 470px;
      background: var(--bg-surface-solid);
      border: 1px solid var(--border-teal-strong);
      border-radius: var(--radius-lg);
      padding: 26px;
      position: relative;
      box-shadow: 0 30px 80px rgba(0, 0, 0, 0.85);
    }
.vs .modal-close {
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
    }
.vs .install-steps {
      list-style: none;
      display: flex;
      flex-direction: column;
      gap: 14px;
      margin: 20px 0 24px;
    }
.vs .install-steps li {
      display: flex;
      gap: 12px;
      align-items: flex-start;
      font-size: 0.9rem;
      color: var(--text-light);
    }
.vs .step-badge {
      width: 24px;
      height: 24px;
      border-radius: 50%;
      background: rgba(26, 209, 193, 0.18);
      color: var(--teal);
      font-weight: 800;
      font-size: 0.76rem;
      display: inline-flex;
      align-items: center;
      justify-content: center;
      flex-shrink: 0;
    }
.vs .toast {
      position: fixed;
      right: 20px;
      bottom: 20px;
      z-index: 350;
      background: #0a1f1e;
      border: 1px solid var(--teal);
      color: var(--text-white);
      padding: 12px 18px;
      border-radius: 10px;
      font-size: 0.86rem;
      font-weight: 600;
      box-shadow: 0 12px 30px rgba(0, 0, 0, 0.7);
      opacity: 0;
      transform: translateY(10px);
      pointer-events: none;
      transition: all 0.22s ease;
    }
.vs .toast.show { opacity: 1; transform: translateY(0); }
@media (max-width: 980px) {
.vs .nav-links, .vs .nav-cta-desktop { display: none; }
.vs .hamburger { display: inline-flex; }
.vs .spec-strip { grid-template-columns: repeat(3, 1fr); }
.vs .hero-app-layout, .vs .studio-window { grid-template-columns: 1fr; }
.vs .hero-sidebar, .vs .st-sidebar {
        border-right: none;
        border-bottom: 1px solid rgba(26, 209, 193, 0.14);
        flex-direction: row;
        align-items: center;
        flex-wrap: wrap;
      }
.vs .hero-main-grid, .vs .ba-grid, .vs .uc-panel, .vs .specs-grid { grid-template-columns: 1fr; }
.vs .bento-grid { grid-template-columns: repeat(2, 1fr); }
.vs .bento-wide { grid-column: span 2; }
.vs .steps-grid { grid-template-columns: repeat(2, 1fr); }
.vs .footer-grid { grid-template-columns: 1fr 1fr; }
}
@media (max-width: 640px) {
.vs .section { padding: 62px 0; }
.vs .spec-strip, .vs .explore-grid, .vs .bento-grid, .vs .steps-grid, .vs .footer-grid {
        grid-template-columns: 1fr;
      }
.vs .bento-wide { grid-column: span 1; }
.vs .hero-actions .btn { width: 100%; }
.vs .url-bar-bottom { flex-direction: column; align-items: stretch; }
.vs .st-summarize-view { padding: 14px; }
}
/* keep the background layers visible inside LandingLayout */
.vs .bg-grid, .vs .bg-glow { z-index: 0; }
.vs main { position: relative; z-index: 1; }
`;
