import React, { useEffect, useRef } from "react";

/* Ported from quickshot_by_explified_chrome_extension_landing_page.html. The markup and script are the original ones;
   all CSS is scoped under .qs. Navbar and Footer come from LandingLayout. */
export default function QuickShotLanding() {
  const host = useRef(null);

  useEffect(() => {
    document.title = 'QuickShot By Explified — Capture. Edit. Record. Share — All in One Click.';
    let meta = document.querySelector('meta[name="description"]');
    if (!meta) {
      meta = document.createElement("meta");
      meta.name = "description";
      document.head.appendChild(meta);
    }
    meta.content = 'QuickShot By Explified — Capture. Edit. Record. Share — All in One Click.';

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
    <div className="qs">
      <style>{CSS}</style>
      <div ref={host} />
    </div>
  );
}

const MARKUP = String.raw`<div class="bg-grid" aria-hidden="true"></div>
  <div class="bg-glow" aria-hidden="true"></div>

  <!-- Reusable SVG Definitions (Explified Origami + QuickShot Aperture Swirl) -->
  <svg width="0" height="0" style="position:absolute;" aria-hidden="true">
    <defs>
      <linearGradient id="expTriGrad" x1="0" y1="0" x2="1" y2="1">
        <stop offset="0%" stop-color="#2dd4bf" />
        <stop offset="100%" stop-color="#0f766e" />
      </linearGradient>
      <linearGradient id="qsBgGrad" x1="0" y1="0" x2="1" y2="1">
        <stop offset="0%" stop-color="#2dd4bf" />
        <stop offset="50%" stop-color="#38bdf8" />
        <stop offset="100%" stop-color="#fb7185" />
      </linearGradient>
      <linearGradient id="qsSwirlA" x1="0" y1="0" x2="1" y2="1">
        <stop offset="0%" stop-color="#0ea5e9" />
        <stop offset="100%" stop-color="#1d4ed8" />
      </linearGradient>
      <linearGradient id="qsSwirlB" x1="0" y1="1" x2="1" y2="0">
        <stop offset="0%" stop-color="#fb7185" />
        <stop offset="100%" stop-color="#f43f5e" />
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
          <span>CHROME EXTENSION · TOOLS · V5.0 · 329 KiB</span>
        </div>

        <h1 class="hero-title">
          Capture. Edit. Record.
          <span class="slate"><span class="underline-teal">all in one click.</span></span>
        </h1>

        <p class="hero-sub">
          QuickShot is a fast, lightweight, and powerful screen capture and screen-recording tool that helps you instantly grab, edit, and share anything in your browser.
        </p>

        <div class="hero-actions">
          <a
            href="https://chromewebstore.google.com/detail/quickshot-by-explified/hcldjmlmcjegedjflgohpneaaobmjcee"
            target="_blank"
            rel="noopener noreferrer"
            class="btn btn-primary"
          >
            Add to Chrome <span aria-hidden="true">→</span>
          </a>
          <a href="#demo" class="btn btn-secondary">Try Live Studio</a>
          <button type="button" class="btn-link" id="openInstallHero">Quick Install Guide</button>
        </div>

        <div class="meta-strip">
          <span><strong>v5.0</strong> Latest Release</span>
          <span><strong>329 KiB</strong> Lightweight Size</span>
          <span><strong>6 Feb 2026</strong> Last Updated</span>
          <span><strong>5+</strong> Capture &amp; Edit Modes</span>
        </div>

        <!-- Dark-Mode Chrome Browser Mockup with Authentic QuickShot Popup -->
        <div class="browser-mockup" aria-label="QuickShot Chrome Extension Preview">
          <div class="chrome-bar">
            <div class="chrome-dots" aria-hidden="true"><span></span><span></span><span></span></div>
            <div class="chrome-omnibox">https://app.explified.com/analytics</div>
            <span class="chrome-ext-btn" title="QuickShot By Explified">
              <svg width="16" height="16" viewBox="0 0 40 40" fill="none" aria-hidden="true">
                <rect width="40" height="40" rx="9" fill="url(#qsBgGrad)" />
                <circle cx="20" cy="20" r="11" fill="rgba(4,8,8,0.2)" />
                <path d="M20 9C25 9 29 12 30.2 17C27 15 23 14.8 19.6 17L20 9Z" fill="#2dd4bf" />
                <path d="M31 20C31 25 28 29 23 30.2C25 27 25.2 23 23 19.6L31 20Z" fill="#1d4ed8" />
                <path d="M20 31C15 31 11 28 9.8 23C13 25 17 25.2 20.4 23L20 31Z" fill="#fb7185" />
                <circle cx="20" cy="20" r="4" fill="#ffffff" />
              </svg>
            </span>
          </div>

          <div class="browser-viewport">
            <div class="sample-saas-page">
              <div style="display:flex;justify-content:space-between;align-items:center;">
                <strong style="font-size:0.9rem;">Product Dashboard</strong>
                <span style="font-size:0.72rem;color:var(--teal);">Live Preview</span>
              </div>
              <div style="display:grid;grid-template-columns:repeat(3,1fr);gap:10px;">
                <div style="background:#142429;border-radius:8px;padding:12px;"><div style="font-size:0.65rem;color:#94a3b8;">Uptime</div><strong style="font-size:1.1rem;color:#2dd4bf;">99.9%</strong></div>
                <div style="background:#142429;border-radius:8px;padding:12px;"><div style="font-size:0.65rem;color:#94a3b8;">Latency</div><strong style="font-size:1.1rem;color:#38bdf8;">42ms</strong></div>
                <div style="background:#142429;border-radius:8px;padding:12px;"><div style="font-size:0.65rem;color:#94a3b8;">Build</div><strong style="font-size:1.1rem;color:#f8fafc;">v5.0</strong></div>
              </div>
              <div style="height:108px;border-radius:10px;background:linear-gradient(180deg,rgba(45,212,191,0.16),rgba(14,165,233,0.04));border:1px solid rgba(45,212,191,0.2);padding:14px;display:flex;align-items:flex-end;gap:12px;">
                <div style="flex:1;height:40%;background:#14b8a6;border-radius:4px 4px 0 0;"></div>
                <div style="flex:1;height:62%;background:#2dd4bf;border-radius:4px 4px 0 0;"></div>
                <div style="flex:1;height:52%;background:#38bdf8;border-radius:4px 4px 0 0;"></div>
                <div style="flex:1;height:84%;background:#2dd4bf;border-radius:4px 4px 0 0;"></div>
                <div style="flex:1;height:70%;background:#fb7185;border-radius:4px 4px 0 0;"></div>
              </div>
              <div class="saas-callout">Highlight bug here →</div>
            </div>

            <!-- Authentic QuickShot Popup Mockup -->
            <div class="qs-popup" aria-label="QuickShot Popup Preview">
              <a href="#demo" class="qs-btn-dark" style="text-align:center;">Capture</a>
              <div class="qs-row-2">
                <a href="#demo" class="qs-btn-white" style="text-align:center;">Visible part</a>
                <a href="#demo" class="qs-btn-white" style="text-align:center;">Selected area</a>
              </div>
              <div class="qs-btn-center-wrap">
                <a href="#demo" class="qs-btn-white" style="text-align:center;">Full page</a>
              </div>
              <a href="#demo" class="qs-btn-white" style="text-align:center;">Visible part after delay</a>
              <a href="#demo" class="qs-btn-white" style="text-align:center;">Annotate local</a>
              <a href="#demo" class="qs-btn-dark" style="text-align:center;">Sign in</a>
            </div>
          </div>
        </div>
      </div>
    </section>

    <!-- ======================================================================
         3. INTERACTIVE QUICKSHOT LIVE STUDIO (#demo)
         ====================================================================== -->
    <section class="section" id="demo">
      <div class="container">
        <div class="eyebrow">Interactive Live Studio</div>
        <h2 class="section-title">Test QuickShot <span class="muted">right inside your browser.</span></h2>
        <p class="section-sub">
          Click any button on the authentic QuickShot popup to switch capture modes, trigger a live <strong>3-2-1 delay countdown</strong>, open a real local image file, toggle a pulsing <strong>REC</strong> timer, draw annotations on the HTML5 canvas, and export your PNG.
        </p>

        <div class="studio-grid">
          <!-- Left Column: Interactive QuickShot Popup -->
          <div class="studio-popup-wrap">
            <div class="qs-popup" role="region" aria-label="QuickShot Extension Popup">
              <button type="button" class="qs-btn-dark" id="btnCapture">Capture</button>
              <div class="qs-row-2">
                <button type="button" class="qs-btn-white active-mode" data-mode="visible" id="btnVisible">Visible part</button>
                <button type="button" class="qs-btn-white" data-mode="selected" id="btnSelected">Selected area</button>
              </div>
              <div class="qs-btn-center-wrap">
                <button type="button" class="qs-btn-white" data-mode="full" id="btnFull">Full page</button>
              </div>
              <button type="button" class="qs-btn-white" id="btnDelay">Visible part after delay</button>
              <button type="button" class="qs-btn-white" id="btnLocal">Annotate local</button>
              <input type="file" id="localFileInput" accept="image/*" style="display:none;" />
              <button type="button" class="qs-btn-rec" id="btnRecord">
                <span class="rec-dot"></span>
                <span id="recLabel">Record tab</span>
              </button>
              <button type="button" class="qs-btn-dark" id="btnSignIn">Sign in</button>
            </div>

            <div class="studio-hint-card">
              <strong style="color:var(--teal);">Tip:</strong> Drag directly on the canvas to draw arrows, boxes, highlights, or freehand notes. Click <strong>Download PNG</strong> to export your real annotated image.
            </div>
          </div>

          <!-- Right Column: Working HTML5 Canvas Editor -->
          <div class="canvas-shell">
            <div class="editor-toolbar">
              <div class="tool-group" role="group" aria-label="Annotation Tools">
                <button type="button" class="tool-btn active" data-tool="arrow">↗ Arrow</button>
                <button type="button" class="tool-btn" data-tool="rect">▭ Rect</button>
                <button type="button" class="tool-btn" data-tool="highlight">▬ Highlight</button>
                <button type="button" class="tool-btn" data-tool="draw">✎ Draw</button>
                <button type="button" class="tool-btn" data-tool="text">T Text</button>
              </div>

              <div class="swatch-row" aria-label="Annotation Colors">
                <button type="button" class="swatch-btn active" data-color="#2dd4bf" style="background:#2dd4bf;" aria-label="Teal"></button>
                <button type="button" class="swatch-btn" data-color="#fb7185" style="background:#fb7185;" aria-label="Coral"></button>
                <button type="button" class="swatch-btn" data-color="#fbbf24" style="background:#fbbf24;" aria-label="Amber"></button>
                <button type="button" class="swatch-btn" data-color="#38bdf8" style="background:#38bdf8;" aria-label="Sky"></button>
                <button type="button" class="swatch-btn" data-color="#ffffff" style="background:#ffffff;" aria-label="White"></button>
              </div>

              <div class="tool-group">
                <button type="button" class="tool-btn" id="btnUndo">Undo</button>
                <button type="button" class="tool-btn" id="btnClear">Clear</button>
                <button type="button" class="tool-btn" id="btnResetView">Reset</button>
                <button type="button" class="btn btn-primary btn-xs" id="btnDownloadPng">↓ Download PNG</button>
              </div>
            </div>

            <div class="canvas-stage">
              <canvas id="qsCanvas" width="760" height="440"></canvas>
              <div class="countdown-overlay" id="countdownOverlay">
                <span class="countdown-num mono" id="countdownNum">3</span>
              </div>
              <div class="flash-overlay" id="flashOverlay"></div>
            </div>

            <div class="canvas-status mono">
              <span id="statusMode">Mode: Visible part</span>
              <span id="statusRes">760 × 440 px</span>
              <span id="statusCount">Annotations: 0</span>
            </div>
          </div>
        </div>

        <div class="studio-footer-cta">
          <span>Like how effortless this feels? Install the real 329 KiB extension in Chrome.</span>
          <a
            href="https://chromewebstore.google.com/detail/quickshot-by-explified/hcldjmlmcjegedjflgohpneaaobmjcee"
            target="_blank"
            rel="noopener noreferrer"
            class="btn btn-primary btn-sm"
          >
            Add QuickShot to Chrome →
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
        <h2 class="section-title">One extension <span class="muted">instead of four separate tools.</span></h2>

        <div class="ba-grid">
          <div class="ba-card before">
            <span style="font-size:0.72rem;font-weight:700;letter-spacing:0.1em;text-transform:uppercase;color:#fda4af;">Without QuickShot</span>
            <ul class="ba-list">
              <li>✕ Juggling separate screenshot, scrolling-capture, recorder, and image-editor apps.</li>
              <li>✕ Losing hover menus and dropdowns before you can click Print Screen.</li>
              <li>✕ Downloading heavy desktop suites just to draw an arrow on a local PNG.</li>
            </ul>
          </div>
          <div class="ba-card after">
            <span style="font-size:0.72rem;font-weight:700;letter-spacing:0.1em;text-transform:uppercase;color:var(--teal);">With QuickShot (329 KiB)</span>
            <ul class="ba-list">
              <li>✓ Visible, selected-area, and full-page scrolling capture in one compact popup.</li>
              <li>✓ Built-in delayed capture for tooltips, hover states, and dropdown menus.</li>
              <li>✓ Annotate local images and record tabs without leaving Chrome.</li>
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
        <h2 class="section-title">Everything you need <span class="muted">to grab, edit &amp; share.</span></h2>

        <div class="bento-grid">
          <div class="glass-card bento-card bento-wide">
            <div class="bento-icon">
              <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><rect x="3" y="3" width="18" height="18" rx="2"/><circle cx="8.5" cy="8.5" r="1.5"/><path d="M21 15l-5-5L5 21"/></svg>
            </div>
            <h3>Full-Page Scrolling, Visible &amp; Selected Area Capture</h3>
            <p>Whether you need a crisp viewport grab, a cropped UI snippet, or an entire scrolling webpage, QuickShot captures it cleanly in one click.</p>
            <div class="mini-capture-diagram" aria-hidden="true">
              <div style="padding:8px;border-radius:7px;background:rgba(45,212,191,0.1);border:1px solid rgba(45,212,191,0.28);">Visible Part</div>
              <div style="padding:8px;border-radius:7px;background:rgba(56,189,248,0.1);border:1px dashed rgba(56,189,248,0.45);">Selected Area</div>
              <div style="padding:8px;border-radius:7px;background:rgba(251,113,133,0.1);border:1px solid rgba(251,113,133,0.32);">Full Page Scroll</div>
            </div>
          </div>

          <div class="glass-card bento-card">
            <div class="bento-icon coral">
              <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><circle cx="12" cy="12" r="9"/><circle cx="12" cy="12" r="3.5" fill="currentColor"/></svg>
            </div>
            <h3>Screen Recording for Tabs &amp; Visible Screens</h3>
            <p>Record high-quality browser walkthroughs for tutorials, product demos, and bug reproductions effortlessly.</p>
          </div>

          <div class="glass-card bento-card">
            <div class="bento-icon">
              <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M12 20h9"/><path d="M16.5 3.5a2.1 2.1 0 0 1 3 3L7 19l-4 1 1-4L16.5 3.5z"/></svg>
            </div>
            <h3>Instant Annotation Editor</h3>
            <p>Mark up captures with text, arrows, shapes, highlights, crop, and freehand drawing right after snapping.</p>
          </div>

          <div class="glass-card bento-card">
            <div class="bento-icon coral">
              <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><circle cx="12" cy="12" r="10"/><polyline points="12 6 12 12 16 14"/></svg>
            </div>
            <h3>Delayed Capture Mode</h3>
            <p>Grab fleeting hover states, tooltips, and dropdown menus using a simple timed countdown before capture.</p>
          </div>

          <div class="glass-card bento-card">
            <div class="bento-icon">
              <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"/><polyline points="17 8 12 3 7 8"/><line x1="12" y1="3" x2="12" y2="15"/></svg>
            </div>
            <h3>Annotate Local Images</h3>
            <p>Open existing PNG or JPG files directly inside QuickShot to mark them up without switching to another app.</p>
          </div>

          <div class="glass-card bento-card bento-wide">
            <div class="bento-icon">
              <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><polygon points="13 2 3 14 12 14 11 22 21 10 12 10 13 2"/></svg>
            </div>
            <h3>Featherweight 329 KiB Build</h3>
            <p>Engineered for speed with v5.0 polish and a minimal browser memory footprint — launches instantaneously whenever you click the toolbar icon.</p>
          </div>
        </div>
      </div>
    </section>

    <!-- ======================================================================
         6. HOW IT WORKS
         ====================================================================== -->
    <section class="section" id="how-it-works">
      <div class="container">
        <div class="eyebrow">How It Works</div>
        <h2 class="section-title">From install to annotated PNG <span class="muted">in 4 steps.</span></h2>

        <div class="steps-grid">
          <div class="glass-card step-card">
            <div class="step-num">01</div>
            <h3>Add from Chrome Web Store</h3>
            <p>Install <a href="https://chromewebstore.google.com/detail/quickshot-by-explified/hcldjmlmcjegedjflgohpneaaobmjcee" target="_blank" rel="noopener noreferrer" style="color:var(--teal);text-decoration:underline;">QuickShot By Explified</a> in one click (329 KiB).</p>
          </div>
          <div class="glass-card step-card">
            <div class="step-num">02</div>
            <h3>Click QuickShot in Toolbar</h3>
            <p>Pin the icon to your Chrome toolbar to access every capture mode immediately.</p>
          </div>
          <div class="glass-card step-card">
            <div class="step-num">03</div>
            <h3>Capture, Delay, Upload, or Record</h3>
            <p>Grab visible part, selected area, full page, delayed hover state, local file, or tab video.</p>
          </div>
          <div class="glass-card step-card">
            <div class="step-num">04</div>
            <h3>Annotate &amp; Save in One Click</h3>
            <p>Add arrows, boxes, highlights, or text, then download or share immediately.</p>
          </div>
        </div>
      </div>
    </section>

    <!-- ======================================================================
         7. USE CASES INTERACTIVE TAB SWITCHER
         ====================================================================== -->
    <section class="section" id="use-cases">
      <div class="container">
        <div class="eyebrow">Use Cases</div>
        <h2 class="section-title">Built for fast, visual <span class="muted">browser workflows.</span></h2>

        <div class="uc-tabs" role="tablist" aria-label="Use Cases">
          <button type="button" class="uc-tab active" data-uc="dev">Developers &amp; Bug Reports</button>
          <button type="button" class="uc-tab" data-uc="qa">Product &amp; QA Teams</button>
          <button type="button" class="uc-tab" data-uc="design">Designers &amp; UI Reviews</button>
          <button type="button" class="uc-tab" data-uc="tutorials">Tutorials &amp; Demos</button>
          <button type="button" class="uc-tab" data-uc="research">Research &amp; Local Notes</button>
        </div>

        <div class="glass-card uc-panel">
          <div>
            <h3 id="ucTitle" style="font-size:1.25rem;font-weight:700;margin-bottom:12px;"></h3>
            <ul class="uc-list" id="ucBullets"></ul>
          </div>
          <div style="background:rgba(4,10,10,0.75);border:1px solid var(--border-subtle);border-radius:14px;padding:18px;">
            <div style="font-size:0.72rem;font-weight:700;letter-spacing:0.1em;text-transform:uppercase;color:var(--teal);margin-bottom:8px;">Recommended Mode</div>
            <p id="ucMode" style="font-size:0.94rem;color:var(--text-white);font-weight:700;margin-bottom:6px;"></p>
            <p id="ucNote" style="font-size:0.86rem;color:var(--text-slate);"></p>
          </div>
        </div>
      </div>
    </section>

    <!-- ======================================================================
         8. EXTENSION DETAILS & PRIVACY TRANSPARENCY (#specs)
         ====================================================================== -->
    <section class="section" id="specs">
      <div class="container">
        <div class="eyebrow">Specs &amp; Privacy</div>
        <h2 class="section-title">Verified Chrome Web Store <span class="muted">details &amp; disclosures.</span></h2>

        <div class="specs-grid">
          <div class="glass-card spec-card">
            <h3 style="font-size:1.15rem;font-weight:700;">Extension Specifications</h3>
            <table class="spec-table">
              <tr><th>Version</th><td class="mono">5.0</td></tr>
              <tr><th>Updated</th><td>6 February 2026</td></tr>
              <tr><th>Size</th><td class="mono">329 KiB</td></tr>
              <tr><th>Category</th><td>Chrome Extension · Tools</td></tr>
              <tr><th>Language</th><td>English (United Kingdom)</td></tr>
              <tr><th>Developer</th><td>explified</td></tr>
              <tr><th>Support Email</th><td><a href="mailto:hello@explified.com" style="color:var(--teal);">hello@explified.com</a></td></tr>
            </table>
          </div>

          <div class="glass-card spec-card" style="display:flex;flex-direction:column;justify-content:space-between;gap:16px;">
            <div>
              <h3 style="font-size:1.15rem;font-weight:700;margin-bottom:12px;">Privacy Disclosures</h3>
              <p style="font-size:0.9rem;color:var(--text-light);margin-bottom:12px;">
                On the Chrome Web Store, QuickShot By Explified declares that it may handle:
              </p>
              <ul class="uc-list" style="font-size:0.88rem;margin-bottom:14px;">
                <li>• Personally identifiable information</li>
                <li>• Website content</li>
              </ul>
              <p style="font-size:0.88rem;color:var(--text-slate);padding:12px;border-radius:10px;background:rgba(45,212,191,0.08);border:1px solid rgba(45,212,191,0.2);">
                Explified declares that user data is <strong>not sold to third parties</strong> outside of the approved use cases on the Chrome Web Store.
              </p>
            </div>
            <a
              href="https://chromewebstore.google.com/detail/quickshot-by-explified/hcldjmlmcjegedjflgohpneaaobmjcee"
              target="_blank"
              rel="noopener noreferrer"
              class="btn btn-secondary btn-sm"
              style="align-self:flex-start;"
            >
              Review Full Store Listing →
            </a>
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
          <h2 class="section-title">Frequently asked <span class="muted">questions.</span></h2>
        </div>

        <div class="faq-list">
          <div class="faq-item">
            <button type="button" class="faq-q" aria-expanded="false">
              <span>How do I install QuickShot By Explified?</span>
              <span class="faq-chev">▾</span>
            </button>
            <div class="faq-a">Open the official QuickShot By Explified listing on the Chrome Web Store, click <strong>Add to Chrome</strong>, and pin the icon to your browser toolbar for one-click access.</div>
          </div>
          <div class="faq-item">
            <button type="button" class="faq-q" aria-expanded="false">
              <span>How does delayed capture work for dropdowns and tooltips?</span>
              <span class="faq-chev">▾</span>
            </button>
            <div class="faq-a">Click <strong>Visible part after delay</strong>, then hover over the menu or tooltip you want to capture before the countdown ends. QuickShot automatically snaps the screen with the hover state intact.</div>
          </div>
          <div class="faq-item">
            <button type="button" class="faq-q" aria-expanded="false">
              <span>Can I record browser tabs as well as screenshots?</span>
              <span class="faq-chev">▾</span>
            </button>
            <div class="faq-a">Yes. QuickShot combines screen capture and screen recording so you can record browser tabs or visible screens for demos, tutorials, and bug reports.</div>
          </div>
          <div class="faq-item">
            <button type="button" class="faq-q" aria-expanded="false">
              <span>Can I annotate images already saved on my computer?</span>
              <span class="faq-chev">▾</span>
            </button>
            <div class="faq-a">Yes. Use <strong>Annotate local</strong> in the popup to pick any existing PNG or JPG from your computer and mark it up with arrows, shapes, highlights, or text.</div>
          </div>
          <div class="faq-item">
            <button type="button" class="faq-q" aria-expanded="false">
              <span>How big is the extension and will it slow down Chrome?</span>
              <span class="faq-chev">▾</span>
            </button>
            <div class="faq-a">QuickShot v5.0 is just <strong>329 KiB</strong>, built to stay fast and lightweight in your browser.</div>
          </div>
          <div class="faq-item">
            <button type="button" class="faq-q" aria-expanded="false">
              <span>Where can I review privacy details or contact support?</span>
              <span class="faq-chev">▾</span>
            </button>
            <div class="faq-a">You can review the full privacy disclosure directly on the Chrome Web Store listing, or reach the developer anytime at <a href="mailto:hello@explified.com" style="color:var(--teal);">hello@explified.com</a>.</div>
          </div>
        </div>
      </div>
    </section>

    <!-- ======================================================================
         10. FINAL CTA BANNER
         ====================================================================== -->
    <section class="section">
      <div class="container">
        <div class="cta-banner">
          <h2>Ready to capture smarter in one click?</h2>
          <p>Install QuickShot By Explified (v5.0 · 329 KiB) from the Chrome Web Store and simplify every screenshot, annotation, and recording.</p>
          <div class="hero-actions" style="margin-bottom:0;">
            <a
              href="https://chromewebstore.google.com/detail/quickshot-by-explified/hcldjmlmcjegedjflgohpneaaobmjcee"
              target="_blank"
              rel="noopener noreferrer"
              class="btn btn-primary"
            >
              Add QuickShot to Chrome <span aria-hidden="true">→</span>
            </a>
            <button type="button" class="btn btn-secondary" id="copyUrlCta">Copy Extension Link</button>
          </div>
        </div>
      </div>
    </section>
  </main>

  <!-- ========================================================================
       12. UNIFIED EXPLIFIED FOOTER
       ======================================================================== -->
  

  <!-- ========================================================================
       11. QUICK INSTALL GUIDE MODAL
       ======================================================================== -->
  <div class="modal-backdrop" id="installModal" role="dialog" aria-modal="true" aria-labelledby="installTitle">
    <div class="modal-box">
      <button type="button" class="modal-close" id="closeInstallModal" aria-label="Close Modal">×</button>
      <h3 id="installTitle" style="font-size:1.18rem;font-weight:700;">Quick Install Guide</h3>
      <p style="font-size:0.84rem;color:var(--text-slate);margin-top:3px;">QuickShot By Explified · v5.0 · 329 KiB</p>

      <ol class="install-steps">
        <li><span class="step-badge">1</span><span>Open the official <strong>QuickShot By Explified</strong> listing on the Chrome Web Store.</span></li>
        <li><span class="step-badge">2</span><span>Click <strong>Add to Chrome</strong> and confirm the installation prompt.</span></li>
        <li><span class="step-badge">3</span><span>Pin the QuickShot swirl icon to your toolbar and click it to capture, edit, or record in one click.</span></li>
      </ol>

      <div style="display:flex;flex-direction:column;gap:10px;">
        <a
          href="https://chromewebstore.google.com/detail/quickshot-by-explified/hcldjmlmcjegedjflgohpneaaobmjcee"
          target="_blank"
          rel="noopener noreferrer"
          class="btn btn-primary"
        >
          Open in Chrome Web Store →
        </a>
        <button type="button" class="btn btn-secondary" id="copyUrlModal">Copy Extension URL</button>
      </div>
    </div>
  </div>

  <!-- Sign-In Preview Modal -->
  <div class="modal-backdrop" id="signInModal" role="dialog" aria-modal="true" aria-labelledby="signInTitle">
    <div class="modal-box">
      <button type="button" class="modal-close" id="closeSignInModal" aria-label="Close">×</button>
      <h3 id="signInTitle" style="font-size:1.15rem;font-weight:700;">QuickShot Account (Preview)</h3>
      <p style="font-size:0.86rem;color:var(--text-slate);margin:10px 0 18px;">
        This interactive studio runs entirely in your browser. In the Chrome extension, signing in lets you sync your captures and share links faster.
      </p>
      <button type="button" class="btn btn-primary" id="toggleSignInStateBtn" style="width:100%;">
        Toggle Signed-In Demo State
      </button>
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

      const STORE_URL = "https://chromewebstore.google.com/detail/quickshot-by-explified/hcldjmlmcjegedjflgohpneaaobmjcee";
      const el = (id) => root.querySelector("#" + id);

      function showToast(msg) {
        const t = el("toast");
        t.textContent = msg;
        t.classList.add("show");
        clearTimeout(t._timer);
        t._timer = setTimeout(() => t.classList.remove("show"), 2800);
      }

      function copyStoreUrl() {
        const ta = document.createElement("textarea");
        ta.value = STORE_URL;
        document.body.appendChild(ta);
        ta.select();
        try {
          document.execCommand("copy");
          showToast("QuickShot Chrome Web Store link copied!");
        } catch (err) {
          showToast("Copy failed — please copy from address bar.");
        }
        document.body.removeChild(ta);
      }

      /* ----------------------------------------------------------------------
         HTML5 CANVAS EDITOR (HIGH-DPI + MOUSE/TOUCH ANNOTATIONS)
         ---------------------------------------------------------------------- */
      const canvas = el("qsCanvas");
      const ctx = canvas.getContext("2d");

      let captureMode = "visible"; // 'visible' | 'selected' | 'full' | 'local'
      let activeTool = "arrow";    // 'arrow' | 'rect' | 'highlight' | 'draw' | 'text'
      let activeColor = "#2dd4bf";
      let annotations = [];
      let localImage = null;

      let isDrawing = false;
      let startX = 0;
      let startY = 0;
      let currentStroke = null;
      let signedIn = false;
      let isRecording = false;
      let recSeconds = 0;
      let recTimer = null;

      function updateStatus() {
        const modeLabels = {
          visible: "Visible part",
          selected: "Selected area (crop)",
          full: "Full page scroll",
          local: "Local image"
        };
        el("statusMode").textContent = `Mode: ${modeLabels[captureMode] || captureMode}`;
        el("statusRes").textContent = `${canvas.width} × ${canvas.height} px`;
        el("statusCount").textContent = `Annotations: ${annotations.length}`;
      }

      function drawRoundedRect(x, y, w, h, r) {
        ctx.beginPath();
        ctx.moveTo(x + r, y);
        ctx.lineTo(x + w - r, y);
        ctx.quadraticCurveTo(x + w, y, x + w, y + r);
        ctx.lineTo(x + w, y + h - r);
        ctx.quadraticCurveTo(x + w, y + h, x + w - r, y + h);
        ctx.lineTo(x + r, y + h);
        ctx.quadraticCurveTo(x, y + h, x, y + h - r);
        ctx.lineTo(x, y + r);
        ctx.quadraticCurveTo(x, y, x + r, y);
        ctx.closePath();
      }

      function drawBaseScene() {
        const W = canvas.width;
        const H = canvas.height;
        ctx.clearRect(0, 0, W, H);

        if (captureMode === "local" && localImage) {
          ctx.fillStyle = "#060b0c";
          ctx.fillRect(0, 0, W, H);
          const scale = Math.min(W / localImage.width, H / localImage.height);
          const dw = localImage.width * scale;
          const dh = localImage.height * scale;
          ctx.drawImage(localImage, (W - dw) / 2, (H - dh) / 2, dw, dh);
          return;
        }

        // Crisp dark-mode SaaS webpage mockup
        const bg = ctx.createLinearGradient(0, 0, W, H);
        bg.addColorStop(0, "#0b161b");
        bg.addColorStop(1, "#071012");
        ctx.fillStyle = bg;
        ctx.fillRect(0, 0, W, H);

        // Top nav
        ctx.fillStyle = "#102026";
        ctx.fillRect(0, 0, W, 48);
        ctx.fillStyle = "#2dd4bf";
        ctx.beginPath();
        ctx.arc(28, 24, 9, 0, Math.PI * 2);
        ctx.fill();
        ctx.fillStyle = "#f8fafc";
        ctx.font = "bold 15px -apple-system, BlinkMacSystemFont, sans-serif";
        ctx.fillText("Explified Analytics", 46, 29);

        ctx.fillStyle = "#64748b";
        ctx.font = "600 12px -apple-system, BlinkMacSystemFont, sans-serif";
        ctx.fillText("Overview    Reports    Workflows    Settings", 240, 28);

        // Headline
        ctx.fillStyle = "#f8fafc";
        ctx.font = "bold 22px -apple-system, BlinkMacSystemFont, sans-serif";
        ctx.fillText(captureMode === "full" ? "Full-Page Scrolling Capture View" : "Quarterly Growth Snapshot", 32, 92);

        // KPI Cards
        const kpis = [
          { lbl: "Active Sessions", val: "14,280", col: "#2dd4bf" },
          { lbl: "Conversion Rate", val: "4.8%", col: "#38bdf8" },
          { lbl: "Avg. Response", val: "42 ms", col: "#fb7185" }
        ];
        kpis.forEach((k, i) => {
          const x = 32 + i * 238;
          ctx.fillStyle = "#102226";
          drawRoundedRect(x, 114, 218, 86, 12);
          ctx.fill();
          ctx.strokeStyle = "rgba(45,212,191,0.22)";
          ctx.lineWidth = 1;
          ctx.stroke();

          ctx.fillStyle = "#94a3b8";
          ctx.font = "600 11px -apple-system, BlinkMacSystemFont, sans-serif";
          ctx.fillText(k.lbl.toUpperCase(), x + 16, 140);

          ctx.fillStyle = k.col;
          ctx.font = "bold 28px -apple-system, BlinkMacSystemFont, sans-serif";
          ctx.fillText(k.val, x + 16, 178);
        });

        // Chart panel
        ctx.fillStyle = "#102226";
        drawRoundedRect(32, 222, W - 64, captureMode === "full" ? 130 : 185, 14);
        ctx.fill();
        ctx.strokeStyle = "rgba(255,255,255,0.08)";
        ctx.stroke();

        const bars = [48, 72, 60, 96, 82, 112, 90, 124];
        bars.forEach((bh, i) => {
          const scaleH = captureMode === "full" ? 0.65 : 1;
          const h = bh * scaleH;
          const bx = 66 + i * 80;
          const by = (captureMode === "full" ? 334 : 386) - h;
          ctx.fillStyle = i % 3 === 0 ? "#2dd4bf" : i % 3 === 1 ? "#38bdf8" : "#fb7185";
          drawRoundedRect(bx, by, 44, h, 6);
          ctx.fill();
        });

        // Extra footer rows for Full Page mode
        if (captureMode === "full") {
          ctx.fillStyle = "#13292d";
          drawRoundedRect(32, 368, W - 64, 52, 10);
          ctx.fill();
          ctx.fillStyle = "#cbd5e1";
          ctx.font = "600 13px -apple-system, BlinkMacSystemFont, sans-serif";
          ctx.fillText("Extended Below-the-Fold Section • Activity Log & Export History", 52, 399);
        }

        // Crop overlay for Selected Area mode
        if (captureMode === "selected") {
          ctx.fillStyle = "rgba(4,8,8,0.52)";
          ctx.fillRect(0, 0, W, H);
          ctx.clearRect(256, 104, 248, 108);
          ctx.fillStyle = "#102226";
          drawRoundedRect(270, 114, 218, 86, 12);
          ctx.fill();
          ctx.fillStyle = "#94a3b8";
          ctx.font = "600 11px -apple-system, BlinkMacSystemFont, sans-serif";
          ctx.fillText("CONVERSION RATE", 286, 140);
          ctx.fillStyle = "#38bdf8";
          ctx.font = "bold 28px -apple-system, BlinkMacSystemFont, sans-serif";
          ctx.fillText("4.8%", 286, 178);

          ctx.save();
          ctx.strokeStyle = "#2dd4bf";
          ctx.lineWidth = 2.5;
          ctx.setLineDash([7, 5]);
          ctx.strokeRect(256, 104, 248, 108);
          ctx.restore();
        }
      }

      function drawSingleAnnotation(a) {
        ctx.save();
        ctx.strokeStyle = a.color;
        ctx.fillStyle = a.color;
        ctx.lineCap = "round";
        ctx.lineJoin = "round";

        if (a.type === "rect") {
          ctx.lineWidth = 3;
          ctx.strokeRect(a.x1, a.y1, a.x2 - a.x1, a.y2 - a.y1);
        } else if (a.type === "highlight") {
          ctx.globalAlpha = 0.28;
          ctx.fillRect(a.x1, a.y1, a.x2 - a.x1, a.y2 - a.y1);
        } else if (a.type === "arrow") {
          ctx.lineWidth = 3.2;
          ctx.beginPath();
          ctx.moveTo(a.x1, a.y1);
          ctx.lineTo(a.x2, a.y2);
          ctx.stroke();
          const angle = Math.atan2(a.y2 - a.y1, a.x2 - a.x1);
          const head = 13;
          ctx.beginPath();
          ctx.moveTo(a.x2, a.y2);
          ctx.lineTo(a.x2 - head * Math.cos(angle - Math.PI / 6), a.y2 - head * Math.sin(angle - Math.PI / 6));
          ctx.lineTo(a.x2 - head * Math.cos(angle + Math.PI / 6), a.y2 - head * Math.sin(angle + Math.PI / 6));
          ctx.closePath();
          ctx.fill();
        } else if (a.type === "draw" && a.points && a.points.length > 1) {
          ctx.lineWidth = 3;
          ctx.beginPath();
          ctx.moveTo(a.points[0].x, a.points[0].y);
          for (let i = 1; i < a.points.length; i++) ctx.lineTo(a.points[i].x, a.points[i].y);
          ctx.stroke();
        } else if (a.type === "text") {
          ctx.font = "bold 17px -apple-system, BlinkMacSystemFont, sans-serif";
          ctx.fillText(a.text, a.x1, a.y1);
        }
        ctx.restore();
      }

      function renderCanvas() {
        drawBaseScene();
        annotations.forEach(drawSingleAnnotation);
        if (currentStroke) drawSingleAnnotation(currentStroke);
        updateStatus();
      }

      function getCanvasPoint(e) {
        const rect = canvas.getBoundingClientRect();
        const clientX = e.touches ? e.touches[0].clientX : e.clientX;
        const clientY = e.touches ? e.touches[0].clientY : e.clientY;
        return {
          x: ((clientX - rect.left) / rect.width) * canvas.width,
          y: ((clientY - rect.top) / rect.height) * canvas.height
        };
      }

      function pointerDown(e) {
        const pt = getCanvasPoint(e);
        if (activeTool === "text") {
          const text = window.prompt("Enter annotation text:", "Check this metric");
          if (text && text.trim()) {
            annotations.push({ type: "text", color: activeColor, x1: pt.x, y1: pt.y, text: text.trim() });
            renderCanvas();
          }
          return;
        }
        isDrawing = true;
        startX = pt.x;
        startY = pt.y;
        currentStroke = activeTool === "draw"
          ? { type: "draw", color: activeColor, points: [pt] }
          : { type: activeTool, color: activeColor, x1: pt.x, y1: pt.y, x2: pt.x, y2: pt.y };
        renderCanvas();
      }

      function pointerMove(e) {
        if (!isDrawing || !currentStroke) return;
        e.preventDefault();
        const pt = getCanvasPoint(e);
        if (currentStroke.type === "draw") {
          currentStroke.points.push(pt);
        } else {
          currentStroke.x2 = pt.x;
          currentStroke.y2 = pt.y;
        }
        renderCanvas();
      }

      function pointerUp() {
        if (!isDrawing) return;
        isDrawing = false;
        if (currentStroke) {
          annotations.push(currentStroke);
          currentStroke = null;
          renderCanvas();
        }
      }

      canvas.addEventListener("mousedown", pointerDown);
      canvas.addEventListener("mousemove", pointerMove);
      listen("mouseup", pointerUp);
      canvas.addEventListener("touchstart", pointerDown, { passive: false });
      canvas.addEventListener("touchmove", pointerMove, { passive: false });
      listen("touchend", pointerUp);

      function triggerFlash() {
        const fl = el("flashOverlay");
        fl.classList.add("flash");
        setTimeout(() => fl.classList.remove("flash"), 160);
      }

      function setMode(mode) {
        captureMode = mode;
        root.querySelectorAll("[data-mode]").forEach((b) => {
          b.classList.toggle("active-mode", b.dataset.mode === mode);
        });
        triggerFlash();
        renderCanvas();
      }

      el("btnCapture").addEventListener("click", () => { triggerFlash(); renderCanvas(); showToast("Captured active view!"); });
      el("btnVisible").addEventListener("click", () => setMode("visible"));
      el("btnSelected").addEventListener("click", () => setMode("selected"));
      el("btnFull").addEventListener("click", () => setMode("full"));

      el("btnDelay").addEventListener("click", () => {
        const ov = el("countdownOverlay");
        const num = el("countdownNum");
        let n = 3;
        num.textContent = String(n);
        ov.classList.add("active");
        const iv = setInterval(() => {
          n--;
          if (n > 0) {
            num.textContent = String(n);
          } else {
            clearInterval(iv);
            ov.classList.remove("active");
            setMode("visible");
            showToast("Delayed capture complete!");
          }
        }, 700);
      });

      el("btnLocal").addEventListener("click", () => el("localFileInput").click());
      el("localFileInput").addEventListener("change", (e) => {
        const file = e.target.files[0];
        if (!file) return;
        const reader = new FileReader();
        reader.onload = (ev) => {
          const img = new Image();
          img.onload = () => {
            localImage = img;
            captureMode = "local";
            annotations = [];
            renderCanvas();
            showToast(`Loaded "${file.name}" into editor`);
          };
          img.src = ev.target.result;
        };
        reader.readAsDataURL(file);
        e.target.value = "";
      });

      el("btnRecord").addEventListener("click", () => {
        const btn = el("btnRecord");
        const lbl = el("recLabel");
        if (isRecording) {
          clearInterval(recTimer);
          isRecording = false;
          btn.classList.remove("recording");
          const mm = String(Math.floor(recSeconds / 60)).padStart(2, "0");
          const ss = String(recSeconds % 60).padStart(2, "0");
          lbl.textContent = "Record tab";
          showToast(`Recording saved (${mm}:${ss}) — demo simulation`);
          recSeconds = 0;
        } else {
          isRecording = true;
          recSeconds = 0;
          btn.classList.add("recording");
          lbl.textContent = "REC 00:00";
          recTimer = setInterval(() => {
            recSeconds++;
            const mm = String(Math.floor(recSeconds / 60)).padStart(2, "0");
            const ss = String(recSeconds % 60).padStart(2, "0");
            lbl.textContent = `REC ${mm}:${ss}`;
          }, 1000);
        }
      });

      el("btnSignIn").addEventListener("click", () => el("signInModal").classList.add("open"));
      el("closeSignInModal").addEventListener("click", () => el("signInModal").classList.remove("open"));
      el("toggleSignInStateBtn").addEventListener("click", () => {
        signedIn = !signedIn;
        el("btnSignIn").textContent = signedIn ? "Signed in (Demo)" : "Sign in";
        el("signInModal").classList.remove("open");
        showToast(signedIn ? "Demo account signed in" : "Demo account signed out");
      });

      // Editor Toolbar
      root.querySelectorAll("[data-tool]").forEach((btn) => {
        btn.addEventListener("click", () => {
          root.querySelectorAll("[data-tool]").forEach((b) => b.classList.remove("active"));
          btn.classList.add("active");
          activeTool = btn.dataset.tool;
        });
      });

      root.querySelectorAll("[data-color]").forEach((sw) => {
        sw.addEventListener("click", () => {
          root.querySelectorAll("[data-color]").forEach((s) => s.classList.remove("active"));
          sw.classList.add("active");
          activeColor = sw.dataset.color;
        });
      });

      el("btnUndo").addEventListener("click", () => { annotations.pop(); renderCanvas(); });
      el("btnClear").addEventListener("click", () => { annotations = []; renderCanvas(); });
      el("btnResetView").addEventListener("click", () => { annotations = []; localImage = null; setMode("visible"); });
      el("btnDownloadPng").addEventListener("click", () => {
        const link = document.createElement("a");
        link.download = `quickshot-${captureMode}.png`;
        link.href = canvas.toDataURL("image/png");
        link.click();
        showToast(`Downloaded quickshot-${captureMode}.png!`);
      });

      /* ----------------------------------------------------------------------
         USE CASES SWITCHER
         ---------------------------------------------------------------------- */
      const USE_CASES = {
        dev: {
          title: "Developers & Bug Reports",
          bullets: [
            "Capture exact UI regressions with a red arrow and concise text callout.",
            "Use Delayed Capture to snap broken hover states and dropdown menus.",
            "Record short tab walkthroughs to prove how to reproduce issues."
          ],
          mode: "Selected area + Delayed capture",
          note: "Export annotated PNGs in one click for GitHub issues, Jira, or Trello cards."
        },
        qa: {
          title: "Product & QA Teams",
          bullets: [
            "Verify responsive layouts across full-page scrolling captures.",
            "Highlight exact spacing, text, or color mismatches directly on the frame.",
            "Save clean before/after evidence without switching between desktop apps."
          ],
          mode: "Full page + Highlight tool",
          note: "Keep visual QA feedback unmistakable and fast to review."
        },
        design: {
          title: "Designers & UI Reviews",
          bullets: [
            "Snap live staging pages and annotate typography or alignment tweaks.",
            "Open local PNG/JPG mockups right inside QuickShot to add quick notes.",
            "Use color-coded callouts (Teal, Coral, Amber, Sky, White) for clarity."
          ],
          mode: "Annotate local + Arrow / Rect tools",
          note: "Speed up design critiques directly from Chrome."
        },
        tutorials: {
          title: "Tutorials & Demos",
          bullets: [
            "Record clean browser tab walkthroughs with one click.",
            "Capture step-by-step screenshots to drop into onboarding docs.",
            "Keep your browser fast thanks to the lightweight 329 KiB build."
          ],
          mode: "Record tab + Visible part",
          note: "Ideal for quick product demos, SOPs, and help-center guides."
        },
        research: {
          title: "Research & Local Notes",
          bullets: [
            "Archive full scrolling articles or pricing tables before they change.",
            "Highlight key paragraphs and attach your own margin notes.",
            "Mark up saved local reference images anytime in one place."
          ],
          mode: "Full page + Annotate local",
          note: "Turn scattered screenshots into clear visual notes."
        }
      };

      function setUseCase(key) {
        const d = USE_CASES[key];
        el("ucTitle").textContent = d.title;
        el("ucBullets").innerHTML = d.bullets.map((b) => `<li>• ${b}</li>`).join("");
        el("ucMode").textContent = d.mode;
        el("ucNote").textContent = d.note;
      }

      root.querySelectorAll(".uc-tab").forEach((tab) => {
        tab.addEventListener("click", () => {
          root.querySelectorAll(".uc-tab").forEach((t) => t.classList.remove("active"));
          tab.classList.add("active");
          setUseCase(tab.dataset.uc);
        });
      });
      setUseCase("dev");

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
      el("copyUrlCta").addEventListener("click", copyStoreUrl);
      el("copyUrlModal").addEventListener("click", copyStoreUrl);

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

      renderCanvas();

  return () => {
    document.removeEventListener("keydown", onKey);
    winListeners.forEach((args) => window.removeEventListener(...args));
    timers.forEach((id) => { window.clearTimeout(id); window.clearInterval(id); });
  };
}

const CSS = String.raw`.qs {
      --bg-obsidian: #040808;
      --bg-surface: rgba(11, 24, 23, 0.78);
      --bg-surface-solid: #081212;
      --bg-elevated: rgba(14, 30, 29, 0.92);
      --border-subtle: rgba(45, 212, 191, 0.16);
      --border-strong: rgba(45, 212, 191, 0.4);
      --teal: #2dd4bf;
      --teal-dark: #14b8a6;
      --sky: #38bdf8;
      --coral: #fb7185;
      --amber: #fbbf24;
      --text-white: #f8fafc;
      --text-light: #cbd5e1;
      --text-slate: #94a3b8;
      --text-dim: #64748b;
      --radius-sm: 8px;
      --radius-md: 12px;
      --radius-lg: 18px;
      --radius-xl: 24px;
      --radius-pill: 9999px;
      --font-sans: -apple-system, BlinkMacSystemFont, "Segoe UI", Inter, Roboto, sans-serif;
      --font-mono: ui-monospace, SFMono-Regular, Menlo, Monaco, Consolas, monospace;
      --transition: 0.2s cubic-bezier(0.22, 1, 0.36, 1);
    }
.qs *, .qs *::before, .qs *::after {
      box-sizing: border-box;
      margin: 0;
      padding: 0;
    }
.qs {
      scroll-behavior: smooth;
      background-color: var(--bg-obsidian);
      color: var(--text-white);
      font-family: var(--font-sans);
      -webkit-font-smoothing: antialiased;
      -moz-osx-font-smoothing: grayscale;
    }
.qs {
      background-color: var(--bg-obsidian);
      color: var(--text-white);
      line-height: 1.58;
      overflow-x: hidden;
      min-height: 100vh;
      position: relative;
    }
.qs .bg-grid {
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
.qs .bg-glow {
      position: fixed;
      inset: 0;
      z-index: -1;
      background:
        radial-gradient(ellipse 52% 40% at 24% 12%, rgba(45, 212, 191, 0.16), transparent 70%),
        radial-gradient(ellipse 46% 36% at 76% 14%, rgba(56, 189, 248, 0.12), transparent 70%),
        radial-gradient(ellipse 44% 34% at 62% 38%, rgba(251, 113, 133, 0.08), transparent 72%),
        radial-gradient(ellipse 48% 36% at 50% 72%, rgba(45, 212, 191, 0.07), transparent 72%);
      pointer-events: none;
    }
.qs a { color: inherit; text-decoration: none; }
.qs button, .qs input, .qs select { font-family: inherit; color: inherit; }
.qs button:focus-visible, .qs a:focus-visible, .qs input:focus-visible {
      outline: 2px solid var(--teal);
      outline-offset: 2px;
    }
.qs .mono { font-family: var(--font-mono); }
.qs .container {
      width: 100%;
      max-width: 1200px;
      margin: 0 auto;
      padding: 0 20px;
    }
.qs .section {
      padding: 84px 0;
      position: relative;
    }
.qs .glass-card {
      background: var(--bg-surface);
      border: 1px solid var(--border-subtle);
      border-radius: var(--radius-lg);
      backdrop-filter: blur(14px);
      -webkit-backdrop-filter: blur(14px);
      transition: transform var(--transition), border-color var(--transition), box-shadow var(--transition);
    }
.qs .glass-card:hover {
      border-color: var(--border-strong);
      transform: translateY(-2px);
      box-shadow: 0 18px 40px -18px rgba(0, 0, 0, 0.8), 0 0 28px -12px rgba(45, 212, 191, 0.2);
    }
.qs .eyebrow {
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
.qs .eyebrow::before {
      content: "";
      width: 20px;
      height: 1.5px;
      background: linear-gradient(90deg, var(--teal), var(--sky));
    }
.qs .section-title {
      font-size: clamp(1.9rem, 3.8vw, 2.75rem);
      font-weight: 800;
      letter-spacing: -0.03em;
      line-height: 1.12;
      margin-bottom: 12px;
    }
.qs .section-title .muted {
      color: var(--text-slate);
    }
.qs .section-sub {
      color: var(--text-slate);
      font-size: 1.02rem;
      max-width: 700px;
    }
.qs .btn {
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
.qs .btn-primary {
      background: linear-gradient(135deg, #2dd4bf, #14b8a6);
      color: #031211;
      box-shadow: 0 0 26px rgba(45, 212, 191, 0.36), inset 0 1px 0 rgba(255, 255, 255, 0.45);
    }
.qs .btn-primary:hover {
      transform: translateY(-2px);
      box-shadow: 0 6px 34px rgba(45, 212, 191, 0.54), inset 0 1px 0 rgba(255, 255, 255, 0.55);
    }
.qs .btn-secondary {
      background: rgba(11, 24, 23, 0.85);
      color: var(--text-white);
      border-color: rgba(45, 212, 191, 0.3);
    }
.qs .btn-secondary:hover {
      background: rgba(45, 212, 191, 0.12);
      border-color: var(--teal);
      transform: translateY(-2px);
    }
.qs .btn-link {
      background: transparent;
      border: none;
      color: var(--text-slate);
      font-size: 0.9rem;
      font-weight: 600;
      text-decoration: underline;
      text-underline-offset: 4px;
      text-decoration-color: rgba(45, 212, 191, 0.5);
      cursor: pointer;
      padding: 10px 8px;
      transition: color var(--transition);
    }
.qs .btn-link:hover { color: var(--teal); }
.qs .btn-sm { padding: 8px 16px; font-size: 0.82rem; }
.qs .btn-xs { padding: 6px 11px; font-size: 0.76rem; border-radius: 8px; }
.qs .navbar {
      position: sticky;
      top: 0;
      z-index: 100;
      background: rgba(4, 8, 8, 0.84);
      backdrop-filter: blur(16px);
      -webkit-backdrop-filter: blur(16px);
      border-bottom: 1px solid rgba(45, 212, 191, 0.12);
    }
.qs .nav-inner {
      display: flex;
      align-items: center;
      justify-content: space-between;
      height: 70px;
      gap: 16px;
    }
.qs .nav-brand {
      display: inline-flex;
      align-items: center;
      gap: 10px;
      font-weight: 700;
      font-size: 1rem;
      letter-spacing: -0.02em;
    }
.qs .nav-divider {
      width: 1px;
      height: 20px;
      background: rgba(255, 255, 255, 0.16);
    }
.qs .nav-badge-pill {
      display: inline-flex;
      align-items: center;
      gap: 7px;
      padding: 4px 11px 4px 5px;
      border-radius: var(--radius-pill);
      background: rgba(11, 24, 23, 0.9);
      border: 1px solid rgba(45, 212, 191, 0.28);
      font-size: 0.85rem;
      font-weight: 700;
      color: var(--text-white);
    }
.qs .nav-links {
      display: flex;
      align-items: center;
      gap: 26px;
      list-style: none;
    }
.qs .nav-links a {
      font-size: 0.88rem;
      font-weight: 500;
      color: var(--text-slate);
      transition: color var(--transition);
    }
.qs .nav-links a:hover { color: var(--text-white); }
.qs .nav-cta-desktop .btn {
      padding: 9px 18px;
      font-size: 0.84rem;
    }
.qs .hamburger {
      display: none;
      background: rgba(11, 24, 23, 0.9);
      border: 1px solid var(--border-subtle);
      border-radius: 8px;
      width: 40px;
      height: 40px;
      align-items: center;
      justify-content: center;
      cursor: pointer;
    }
.qs .mobile-menu {
      display: none;
      flex-direction: column;
      gap: 6px;
      padding: 14px 20px 20px;
      border-top: 1px solid var(--border-subtle);
      background: rgba(4, 8, 8, 0.98);
    }
.qs .mobile-menu.open { display: flex; }
.qs .mobile-menu a {
      padding: 10px 12px;
      border-radius: 8px;
      color: var(--text-slate);
      font-size: 0.95rem;
    }
.qs .mobile-menu a:hover {
      background: rgba(45, 212, 191, 0.08);
      color: var(--text-white);
    }
.qs .hero {
      padding: 72px 0 60px;
      text-align: center;
    }
.qs .hero-eyebrow {
      display: inline-flex;
      align-items: center;
      gap: 8px;
      padding: 6px 15px;
      border-radius: var(--radius-pill);
      background: rgba(11, 24, 23, 0.92);
      border: 1px solid rgba(45, 212, 191, 0.3);
      font-size: 0.75rem;
      font-weight: 700;
      letter-spacing: 0.06em;
      color: var(--text-light);
      margin-bottom: 24px;
    }
.qs .hero-eyebrow .dot {
      width: 7px;
      height: 7px;
      border-radius: 50%;
      background: var(--teal);
      box-shadow: 0 0 10px var(--teal);
    }
.qs .hero-title {
      font-size: clamp(2.55rem, 6vw, 4.4rem);
      font-weight: 800;
      letter-spacing: -0.04em;
      line-height: 1.06;
      max-width: 900px;
      margin: 0 auto 20px;
    }
.qs .hero-title .slate {
      display: block;
      color: var(--text-slate);
    }
.qs .underline-teal {
      color: var(--text-white);
      position: relative;
      display: inline-block;
    }
.qs .underline-teal::after {
      content: "";
      position: absolute;
      left: 0;
      right: 0;
      bottom: -4px;
      height: 4px;
      border-radius: 4px;
      background: linear-gradient(90deg, #2dd4bf, #38bdf8, #fb7185);
      box-shadow: 0 0 18px rgba(45, 212, 191, 0.75);
    }
.qs .hero-sub {
      font-size: clamp(1rem, 1.55vw, 1.15rem);
      color: var(--text-slate);
      max-width: 720px;
      margin: 0 auto 30px;
    }
.qs .hero-actions {
      display: flex;
      align-items: center;
      justify-content: center;
      flex-wrap: wrap;
      gap: 12px;
      margin-bottom: 28px;
    }
.qs .meta-strip {
      display: flex;
      flex-wrap: wrap;
      align-items: center;
      justify-content: center;
      gap: 10px 22px;
      font-size: 0.78rem;
      font-weight: 600;
      color: var(--text-slate);
      margin-bottom: 48px;
    }
.qs .meta-strip span strong {
      color: var(--text-white);
    }
.qs .browser-mockup {
      max-width: 980px;
      margin: 0 auto;
      border-radius: 18px;
      border: 1px solid rgba(45, 212, 191, 0.26);
      background: #0b1114;
      box-shadow: 0 34px 90px rgba(0, 0, 0, 0.8), 0 0 48px rgba(45, 212, 191, 0.12);
      overflow: hidden;
      text-align: left;
    }
.qs .chrome-bar {
      display: flex;
      align-items: center;
      gap: 12px;
      padding: 10px 16px;
      background: #141c21;
      border-bottom: 1px solid rgba(255, 255, 255, 0.08);
    }
.qs .chrome-dots { display: flex; gap: 6px; }
.qs .chrome-dots span { width: 10px; height: 10px; border-radius: 50%; }
.qs .chrome-dots span:nth-child(1) { background: #fb7185; }
.qs .chrome-dots span:nth-child(2) { background: #fbbf24; }
.qs .chrome-dots span:nth-child(3) { background: #34d399; }
.qs .chrome-omnibox {
      flex: 1;
      background: #0b1114;
      border: 1px solid rgba(255, 255, 255, 0.08);
      border-radius: 99px;
      padding: 5px 14px;
      font-size: 0.76rem;
      color: var(--text-slate);
      font-family: var(--font-mono);
      overflow: hidden;
      white-space: nowrap;
      text-overflow: ellipsis;
    }
.qs .chrome-ext-btn {
      display: inline-flex;
      align-items: center;
      justify-content: center;
      width: 28px;
      height: 28px;
      border-radius: 7px;
      background: rgba(45, 212, 191, 0.16);
      border: 1px solid rgba(45, 212, 191, 0.45);
      flex-shrink: 0;
    }
.qs .browser-viewport {
      position: relative;
      padding: 24px;
      background: linear-gradient(145deg, #0c161b 0%, #091214 60%, #0f1318 100%);
      display: grid;
      grid-template-columns: 1fr 270px;
      gap: 20px;
      align-items: start;
      min-height: 330px;
    }
.qs .sample-saas-page {
      background: #0f1b20;
      border: 1px solid rgba(255, 255, 255, 0.08);
      border-radius: 14px;
      padding: 18px;
      display: flex;
      flex-direction: column;
      gap: 14px;
      position: relative;
    }
.qs .saas-callout {
      position: absolute;
      top: 52px;
      right: 22px;
      padding: 5px 10px;
      border-radius: 6px;
      background: rgba(251, 113, 133, 0.18);
      border: 1.5px solid #fb7185;
      color: #fecdd3;
      font-size: 0.72rem;
      font-weight: 700;
      box-shadow: 0 8px 20px rgba(0, 0, 0, 0.4);
    }
.qs .qs-popup {
      width: 100%;
      background: linear-gradient(155deg, rgba(168, 179, 172, 0.94) 0%, rgba(142, 152, 150, 0.92) 52%, rgba(114, 131, 136, 0.94) 100%);
      border: 1px solid rgba(255, 255, 255, 0.45);
      border-radius: 14px;
      padding: 14px;
      display: flex;
      flex-direction: column;
      gap: 9px;
      box-shadow: 0 24px 50px rgba(0, 0, 0, 0.65), inset 0 1px 0 rgba(255, 255, 255, 0.55);
      backdrop-filter: blur(12px);
    }
.qs .qs-btn-dark {
      width: 100%;
      border: none;
      border-radius: 8px;
      padding: 10px 14px;
      background: #2f3337;
      color: #f8fafc;
      font-size: 0.84rem;
      font-weight: 700;
      cursor: pointer;
      box-shadow: 0 2px 6px rgba(0, 0, 0, 0.28);
      transition: background 0.15s ease, transform 0.12s ease;
    }
.qs .qs-btn-dark:hover { background: #1f2326; transform: translateY(-1px); }
.qs .qs-row-2 {
      display: grid;
      grid-template-columns: 1fr 1fr;
      gap: 8px;
    }
.qs .qs-btn-white {
      width: 100%;
      border: 1px solid rgba(0, 0, 0, 0.1);
      border-radius: 8px;
      padding: 9px 10px;
      background: #f8fafc;
      color: #1e293b;
      font-size: 0.78rem;
      font-weight: 600;
      cursor: pointer;
      box-shadow: 0 1px 4px rgba(0, 0, 0, 0.16);
      transition: background 0.15s ease, transform 0.12s ease, border-color 0.15s ease;
    }
.qs .qs-btn-white:hover {
      background: #ffffff;
      border-color: rgba(45, 212, 191, 0.7);
      transform: translateY(-1px);
    }
.qs .qs-btn-white.active-mode {
      background: #e6fffb;
      border-color: #0d9488;
      color: #0f766e;
      box-shadow: 0 0 0 2px rgba(45, 212, 191, 0.45);
    }
.qs .qs-btn-center-wrap {
      display: flex;
      justify-content: center;
    }
.qs .qs-btn-center-wrap .qs-btn-white {
      width: 56%;
    }
.qs .qs-btn-rec {
      width: 100%;
      border: 1px solid rgba(251, 113, 133, 0.45);
      border-radius: 8px;
      padding: 9px 12px;
      background: rgba(30, 34, 38, 0.92);
      color: #fecdd3;
      font-size: 0.79rem;
      font-weight: 700;
      display: inline-flex;
      align-items: center;
      justify-content: center;
      gap: 7px;
      cursor: pointer;
      transition: all 0.15s ease;
    }
.qs .qs-btn-rec.recording {
      background: #9f1239;
      border-color: #fb7185;
      color: #ffffff;
    }
.qs .rec-dot {
      width: 8px;
      height: 8px;
      border-radius: 50%;
      background: #fb7185;
    }
.qs .qs-btn-rec.recording .rec-dot {
      background: #ffffff;
      animation: qs-recPulse 1s ease-in-out infinite;
    }
@keyframes qs-recPulse {
      0%, 100% { opacity: 1; }
      50% { opacity: 0.3; }
    }
.qs .studio-grid {
      display: grid;
      grid-template-columns: 295px 1fr;
      gap: 20px;
      margin-top: 28px;
      align-items: start;
    }
.qs .studio-popup-wrap {
      display: flex;
      flex-direction: column;
      gap: 12px;
    }
.qs .studio-hint-card {
      padding: 12px 14px;
      border-radius: 12px;
      background: rgba(11, 24, 23, 0.85);
      border: 1px solid var(--border-subtle);
      font-size: 0.78rem;
      color: var(--text-slate);
    }
.qs .canvas-shell {
      background: #0a1414;
      border: 1px solid rgba(45, 212, 191, 0.25);
      border-radius: 16px;
      overflow: hidden;
      display: flex;
      flex-direction: column;
      box-shadow: 0 24px 60px rgba(0, 0, 0, 0.65);
    }
.qs .editor-toolbar {
      display: flex;
      align-items: center;
      justify-content: space-between;
      flex-wrap: wrap;
      gap: 10px;
      padding: 11px 14px;
      background: #0e1c1c;
      border-bottom: 1px solid rgba(45, 212, 191, 0.16);
    }
.qs .tool-group {
      display: flex;
      align-items: center;
      flex-wrap: wrap;
      gap: 6px;
    }
.qs .tool-btn {
      padding: 6px 10px;
      border-radius: 7px;
      border: 1px solid rgba(255, 255, 255, 0.12);
      background: rgba(255, 255, 255, 0.04);
      color: var(--text-light);
      font-size: 0.76rem;
      font-weight: 600;
      cursor: pointer;
      transition: all 0.15s ease;
    }
.qs .tool-btn:hover { border-color: var(--teal); color: var(--text-white); }
.qs .tool-btn.active {
      background: rgba(45, 212, 191, 0.18);
      border-color: var(--teal);
      color: var(--teal);
    }
.qs .swatch-row {
      display: flex;
      align-items: center;
      gap: 6px;
    }
.qs .swatch-btn {
      width: 22px;
      height: 22px;
      border-radius: 50%;
      border: 2px solid transparent;
      cursor: pointer;
      transition: transform 0.15s ease;
    }
.qs .swatch-btn.active {
      border-color: #ffffff;
      transform: scale(1.16);
    }
.qs .canvas-stage {
      position: relative;
      background: #060b0c;
      display: flex;
      align-items: center;
      justify-content: center;
      padding: 12px;
      overflow: hidden;
    }
.qs #qsCanvas {
      width: 100%;
      max-width: 780px;
      height: auto;
      display: block;
      border-radius: 10px;
      border: 1px solid rgba(255, 255, 255, 0.1);
      cursor: crosshair;
      touch-action: none;
    }
.qs .countdown-overlay {
      position: absolute;
      inset: 0;
      display: none;
      align-items: center;
      justify-content: center;
      background: rgba(4, 8, 8, 0.72);
      z-index: 15;
    }
.qs .countdown-overlay.active { display: flex; }
.qs .countdown-num {
      font-size: 5rem;
      font-weight: 900;
      color: var(--teal);
      text-shadow: 0 0 36px rgba(45, 212, 191, 0.8);
    }
.qs .flash-overlay {
      position: absolute;
      inset: 0;
      background: #ffffff;
      opacity: 0;
      pointer-events: none;
      z-index: 18;
      transition: opacity 0.25s ease;
    }
.qs .flash-overlay.flash { opacity: 0.85; }
.qs .canvas-status {
      display: flex;
      align-items: center;
      justify-content: space-between;
      flex-wrap: wrap;
      gap: 10px;
      padding: 10px 14px;
      background: #0b1616;
      border-top: 1px solid rgba(45, 212, 191, 0.14);
      font-size: 0.76rem;
      color: var(--text-slate);
    }
.qs .studio-footer-cta {
      margin-top: 16px;
      padding: 14px 18px;
      border-radius: var(--radius-md);
      background: var(--bg-surface);
      border: 1px solid var(--border-subtle);
      display: flex;
      align-items: center;
      justify-content: space-between;
      flex-wrap: wrap;
      gap: 12px;
      font-size: 0.9rem;
      color: var(--text-slate);
    }
.qs .ba-grid {
      display: grid;
      grid-template-columns: 1fr 1fr;
      gap: 20px;
      margin-top: 30px;
    }
.qs .ba-card { padding: 26px; border-radius: var(--radius-lg); }
.qs .ba-card.before {
      background: rgba(24, 14, 16, 0.72);
      border: 1px solid rgba(251, 113, 133, 0.25);
    }
.qs .ba-card.after {
      background: linear-gradient(145deg, rgba(11, 24, 23, 0.88), rgba(10, 22, 32, 0.85));
      border: 1px solid rgba(45, 212, 191, 0.36);
    }
.qs .ba-list {
      list-style: none;
      display: flex;
      flex-direction: column;
      gap: 11px;
      margin-top: 14px;
      font-size: 0.92rem;
      color: var(--text-light);
    }
.qs .bento-grid {
      display: grid;
      grid-template-columns: repeat(3, 1fr);
      gap: 18px;
      margin-top: 36px;
    }
.qs .bento-card {
      padding: 24px;
      display: flex;
      flex-direction: column;
      gap: 12px;
    }
.qs .bento-wide { grid-column: span 2; }
.qs .bento-icon {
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
.qs .bento-icon.coral {
      background: rgba(251, 113, 133, 0.12);
      border-color: rgba(251, 113, 133, 0.32);
      color: var(--coral);
    }
.qs .bento-card h3 { font-size: 1.12rem; font-weight: 700; }
.qs .bento-card p { font-size: 0.89rem; color: var(--text-slate); }
.qs .mini-capture-diagram {
      margin-top: auto;
      display: grid;
      grid-template-columns: repeat(3, 1fr);
      gap: 10px;
      padding: 12px;
      border-radius: 10px;
      background: rgba(4, 10, 10, 0.72);
      border: 1px solid rgba(45, 212, 191, 0.14);
      font-size: 0.72rem;
      color: var(--text-light);
      text-align: center;
    }
.qs .steps-grid {
      display: grid;
      grid-template-columns: repeat(4, 1fr);
      gap: 16px;
      margin-top: 34px;
    }
.qs .step-card { padding: 22px; }
.qs .step-num {
      font-size: 1.45rem;
      font-weight: 800;
      font-family: var(--font-mono);
      color: var(--teal);
      margin-bottom: 10px;
    }
.qs .step-card h3 { font-size: 1rem; font-weight: 700; margin-bottom: 6px; }
.qs .step-card p { font-size: 0.86rem; color: var(--text-slate); }
.qs .uc-tabs {
      display: flex;
      flex-wrap: wrap;
      gap: 8px;
      margin: 26px 0 18px;
    }
.qs .uc-tab {
      padding: 9px 16px;
      border-radius: var(--radius-pill);
      background: rgba(11, 24, 23, 0.85);
      border: 1px solid var(--border-subtle);
      color: var(--text-slate);
      font-size: 0.84rem;
      font-weight: 600;
      cursor: pointer;
      transition: all var(--transition);
    }
.qs .uc-tab.active {
      background: linear-gradient(135deg, #2dd4bf, #14b8a6);
      color: #031211;
      border-color: transparent;
    }
.qs .uc-panel {
      padding: 28px;
      display: grid;
      grid-template-columns: 1.1fr 0.9fr;
      gap: 24px;
      align-items: start;
    }
.qs .uc-list {
      list-style: none;
      display: flex;
      flex-direction: column;
      gap: 10px;
      font-size: 0.92rem;
      color: var(--text-light);
    }
.qs .specs-grid {
      display: grid;
      grid-template-columns: 1fr 1fr;
      gap: 20px;
      margin-top: 32px;
    }
.qs .spec-card { padding: 26px; }
.qs .spec-table {
      width: 100%;
      border-collapse: collapse;
      margin-top: 14px;
      font-size: 0.86rem;
    }
.qs .spec-table tr {
      border-bottom: 1px solid rgba(255, 255, 255, 0.06);
    }
.qs .spec-table tr:last-child { border-bottom: none; }
.qs .spec-table th {
      text-align: left;
      padding: 10px 8px 10px 0;
      color: var(--text-slate);
      font-weight: 500;
      width: 44%;
    }
.qs .spec-table td {
      padding: 10px 0;
      color: var(--text-white);
      font-weight: 600;
    }
.qs .faq-list {
      max-width: 820px;
      margin: 34px auto 0;
      display: flex;
      flex-direction: column;
      gap: 12px;
    }
.qs .faq-item {
      border-radius: var(--radius-md);
      background: var(--bg-surface);
      border: 1px solid var(--border-subtle);
      overflow: hidden;
    }
.qs .faq-q {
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
.qs .faq-chev {
      color: var(--teal);
      transition: transform var(--transition);
      flex-shrink: 0;
    }
.qs .faq-item.open .faq-chev { transform: rotate(180deg); }
.qs .faq-a {
      display: none;
      padding: 0 22px 18px;
      font-size: 0.9rem;
      color: var(--text-slate);
      line-height: 1.65;
    }
.qs .faq-item.open .faq-a { display: block; }
.qs .cta-banner {
      padding: 58px 32px;
      border-radius: var(--radius-xl);
      text-align: center;
      background:
        radial-gradient(ellipse 68% 80% at 32% 0%, rgba(45, 212, 191, 0.2), transparent 70%),
        radial-gradient(ellipse 56% 70% at 72% 10%, rgba(251, 113, 133, 0.12), transparent 70%),
        linear-gradient(180deg, rgba(11, 24, 23, 0.94), rgba(5, 12, 12, 0.98));
      border: 1px solid rgba(45, 212, 191, 0.36);
      box-shadow: 0 26px 70px rgba(0, 0, 0, 0.7);
    }
.qs .cta-banner h2 {
      font-size: clamp(1.9rem, 3.8vw, 2.8rem);
      font-weight: 800;
      letter-spacing: -0.03em;
      margin-bottom: 12px;
    }
.qs .cta-banner p {
      color: var(--text-slate);
      max-width: 560px;
      margin: 0 auto 26px;
      font-size: 1.02rem;
    }
.qs .footer {
      border-top: 1px solid rgba(45, 212, 191, 0.14);
      background: #030606;
      padding: 56px 0 32px;
    }
.qs .footer-grid {
      display: grid;
      grid-template-columns: 1.1fr 0.9fr 1.6fr;
      gap: 36px;
      padding-bottom: 30px;
      border-bottom: 1px solid rgba(255, 255, 255, 0.06);
      margin-bottom: 22px;
    }
.qs .footer-col-title {
      font-size: 0.72rem;
      font-weight: 700;
      letter-spacing: 0.12em;
      text-transform: uppercase;
      color: var(--text-dim);
      margin-bottom: 14px;
    }
.qs .footer-subgrid-2 {
      display: grid;
      grid-template-columns: 1fr 1fr;
      gap: 9px 18px;
    }
.qs .footer-link {
      font-size: 0.85rem;
      color: var(--text-slate);
      transition: color var(--transition);
      display: inline-flex;
      align-items: center;
      gap: 6px;
    }
.qs .footer-link:hover { color: var(--teal); }
.qs .footer-link.active { color: var(--teal); font-weight: 700; }
.qs .active-tag {
      font-size: 0.62rem;
      padding: 1px 6px;
      border-radius: var(--radius-pill);
      background: rgba(45, 212, 191, 0.16);
      color: var(--teal);
    }
.qs .footer-bottom {
      display: flex;
      justify-content: space-between;
      align-items: center;
      flex-wrap: wrap;
      gap: 12px;
      font-size: 0.8rem;
      color: var(--text-dim);
    }
.qs .modal-backdrop {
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
.qs .modal-backdrop.open { display: flex; }
.qs .modal-box {
      width: 100%;
      max-width: 470px;
      background: var(--bg-surface-solid);
      border: 1px solid var(--border-strong);
      border-radius: var(--radius-lg);
      padding: 26px;
      position: relative;
      box-shadow: 0 30px 80px rgba(0, 0, 0, 0.85);
    }
.qs .modal-close {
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
.qs .install-steps {
      list-style: none;
      display: flex;
      flex-direction: column;
      gap: 14px;
      margin: 20px 0 24px;
    }
.qs .install-steps li {
      display: flex;
      gap: 12px;
      align-items: flex-start;
      font-size: 0.9rem;
      color: var(--text-light);
    }
.qs .step-badge {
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
.qs .toast {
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
.qs .toast.show { opacity: 1; transform: translateY(0); }
@media (max-width: 960px) {
.qs .nav-links, .qs .nav-cta-desktop { display: none; }
.qs .hamburger { display: inline-flex; }
.qs .browser-viewport, .qs .studio-grid, .qs .specs-grid, .qs .uc-panel, .qs .footer-grid {
        grid-template-columns: 1fr;
      }
.qs .bento-grid { grid-template-columns: repeat(2, 1fr); }
.qs .bento-wide { grid-column: span 2; }
.qs .steps-grid { grid-template-columns: repeat(2, 1fr); }
}
@media (max-width: 640px) {
.qs .section { padding: 62px 0; }
.qs .ba-grid, .qs .bento-grid, .qs .steps-grid, .qs .footer-subgrid-2, .qs .mini-capture-diagram {
        grid-template-columns: 1fr;
      }
.qs .bento-wide { grid-column: span 1; }
.qs .hero-actions .btn { width: 100%; }
}
/* keep the background layers visible inside LandingLayout */
.qs .bg-grid, .qs .bg-glow { z-index: 0; }
.qs main { position: relative; z-index: 1; }
`;
