import React, { useEffect, useRef } from "react";

/* Ported from docify_web_by_explified_chrome_extension_landing_page.html. The markup and script are the original ones;
   all CSS is scoped under .dcf. Navbar and Footer come from LandingLayout. */
export default function DocifyWebLanding() {
  const host = useRef(null);

  useEffect(() => {
    document.title = 'Docify Web by Explified — Turn Any Webpage Into a Searchable PDF';
    let meta = document.querySelector('meta[name="description"]');
    if (!meta) {
      meta = document.createElement("meta");
      meta.name = "description";
      document.head.appendChild(meta);
    }
    meta.content = 'Docify Web by Explified — Turn Any Webpage Into a Searchable PDF';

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
    <div className="dcf">
      <style>{CSS}</style>
      <div ref={host} />
    </div>
  );
}

const MARKUP = String.raw`<div class="bg-grid" aria-hidden="true"></div>
  <div class="bg-glow" aria-hidden="true"></div>

  <!-- Reusable SVG Defs -->
  <svg width="0" height="0" style="position:absolute;" aria-hidden="true">
    <defs>
      <linearGradient id="expTriGrad" x1="0" y1="0" x2="1" y2="1">
        <stop offset="0%" stop-color="#2dd4bf" />
        <stop offset="100%" stop-color="#0f766e" />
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
        <div class="hero-badge">
          <span class="dot"></span>
          <span>Chrome Extension • v1.0.0 • 79.83 KiB</span>
        </div>

        <h1 class="hero-title">
          <span class="slate">Turn any webpage into a</span><br />
          permanent, <span class="underline-teal">searchable PDF.</span>
        </h1>

        <p class="hero-sub">
          Capture entire pages, clip exact sections, strip clutter into Reader Mode, or convert links in the background — keeping text selectable, links clickable, and files tiny.
        </p>

        <div class="hero-actions">
          <a
            href="https://chromewebstore.google.com/detail/docify-web/kefahljcnjlfjammghcilkbabdmjllok"
            target="_blank"
            rel="noopener noreferrer"
            class="btn btn-primary"
          >
            Add to Chrome — Free <span aria-hidden="true">→</span>
          </a>
          <a href="#demo" class="btn btn-secondary">Try Interactive Demo</a>
          <button type="button" class="btn-ghost" id="openInstallHero">Quick Install Guide</button>
        </div>

        <!-- Hero Visual Mockup -->
        <div class="hero-stage" aria-label="Docify Web v1.0.0 Browser Preview">
          <div class="browser-bar">
            <div class="b-dots" aria-hidden="true"><span></span><span></span><span></span></div>
            <div class="b-url">https://encyclopedia.example.org/wiki/Ocean_Bioluminescence</div>
          </div>

          <div class="hero-stage-body">
            <div class="hero-article-mock">
              <div style="font-size:0.72rem;color:var(--teal);font-weight:700;margin-bottom:4px;">Encyclopedia Article</div>
              <h3>Ocean Bioluminescence</h3>
              <p>Bioluminescence is the production and emission of light by living organisms across deep-sea marine ecosystems, enabling communication, camouflage, and predation.</p>
              <div style="padding:10px 12px;border-radius:8px;background:rgba(45,212,191,0.08);border:1px solid rgba(45,212,191,0.2);font-size:0.78rem;color:#ccfbf1;">
                ✓ Vector PDF preserves selectable text, active hyperlinks &amp; Ctrl+F search.
              </div>
            </div>

            <!-- Static Replica of Docify Web v1.0.0 Popup -->
            <div class="docify-popup">
              <div class="dp-header">
                <div class="dp-header-title">Docify Web</div>
                <div class="dp-header-sub">Capture &amp; Convert Web Pages</div>
              </div>
              <div class="dp-body">
                <a href="#demo" class="dp-btn">
                  <span>Capture Entire Page</span>
                  <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"/><polyline points="14 2 14 8 20 8"/></svg>
                </a>
                <a href="#demo" class="dp-btn">
                  <span>Select Page Section</span>
                  <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><circle cx="12" cy="12" r="9"/><line x1="12" y1="3" x2="12" y2="7"/><line x1="12" y1="17" x2="12" y2="21"/><line x1="3" y1="12" x2="7" y2="12"/><line x1="17" y1="12" x2="21" y2="12"/></svg>
                </a>
                <a href="#demo" class="dp-btn">
                  <span>Reader Mode PDF</span>
                  <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M2 3h6a4 4 0 0 1 4 4v14a3 3 0 0 0-3-3H2z"/><path d="M22 3h-6a4 4 0 0 0-4 4v14a3 3 0 0 1 3-3h7z"/></svg>
                </a>
                <a href="#demo" class="dp-btn-outline">
                  <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2"><path d="M10 13a5 5 0 0 0 7.54.54l3-3a5 5 0 0 0-7.07-7.07l-1.72 1.71"/><path d="M14 11a5 5 0 0 0-7.54-.54l-3 3a5 5 0 0 0 7.07 7.07l1.71-1.71"/></svg>
                  <span>LINK TO PDF</span>
                </a>
                <div class="dp-footer">v1.0.0</div>
              </div>
            </div>
          </div>
        </div>

        <div class="trust-strip">
          <span>79.83 KiB Footprint</span>
          <span class="sep">|</span>
          <span>Updated 1 Feb 2026</span>
          <span class="sep">|</span>
          <span>Selectable Text &amp; Active Links</span>
          <span class="sep">|</span>
          <span>No Data Sold to Third Parties</span>
        </div>
      </div>
    </section>

    <!-- ======================================================================
         3. INTERACTIVE DOCIFY WEB LIVE STUDIO (#demo)
         ====================================================================== -->
    <section class="section" id="demo">
      <div class="container">
        <div class="eyebrow">Interactive Live Studio</div>
        <h2 class="section-title">Test all 4 capture modes <span class="muted">right in your browser.</span></h2>
        <p class="section-sub">
          Click any action in the interactive <strong>Docify Web v1.0.0</strong> popup on the left to capture the entire sample page, pick an exact section, strip clutter into Reader Mode, or convert a URL in the background.
        </p>

        <div class="studio-grid">
          <!-- Left Column: Interactive Docify Web v1.0.0 Popup -->
          <div class="docify-popup" role="region" aria-label="Interactive Docify Web Popup">
            <div class="dp-header">
              <div class="dp-header-title">Docify Web</div>
              <div class="dp-header-sub">Capture &amp; Convert Web Pages</div>
            </div>
            <div class="dp-body">
              <button type="button" class="dp-btn" id="btnEntirePage">
                <span>Capture Entire Page</span>
                <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"/><polyline points="14 2 14 8 20 8"/></svg>
              </button>

              <button type="button" class="dp-btn" id="btnSelectSection">
                <span>Select Page Section</span>
                <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><circle cx="12" cy="12" r="9"/><line x1="12" y1="3" x2="12" y2="7"/><line x1="12" y1="17" x2="12" y2="21"/><line x1="3" y1="12" x2="7" y2="12"/><line x1="17" y1="12" x2="21" y2="12"/></svg>
              </button>

              <button type="button" class="dp-btn" id="btnReaderMode">
                <span>Reader Mode PDF</span>
                <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M2 3h6a4 4 0 0 1 4 4v14a3 3 0 0 0-3-3H2z"/><path d="M22 3h-6a4 4 0 0 0-4 4v14a3 3 0 0 1 3-3h7z"/></svg>
              </button>

              <button type="button" class="dp-btn-outline" id="btnLinkToPdfToggle">
                <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2"><path d="M10 13a5 5 0 0 0 7.54.54l3-3a5 5 0 0 0-7.07-7.07l-1.72 1.71"/><path d="M14 11a5 5 0 0 0-7.54-.54l-3 3a5 5 0 0 0 7.07 7.07l1.71-1.71"/></svg>
                <span>LINK TO PDF</span>
              </button>

              <!-- Inline Link to PDF Drawer -->
              <div class="link-pdf-drawer" id="linkPdfDrawer">
                <input type="text" class="link-input" id="linkUrlInput" value="https://encyclopedia.example.org/wiki/Ocean_Bioluminescence" aria-label="Target URL" />
                <div class="preset-btn-list">
                  <button type="button" class="preset-link-btn" data-preset="ocean">Ocean Bioluminescence (Encyclopedia)</button>
                  <button type="button" class="preset-link-btn" data-preset="sourdough">Sourdough Hydration Guide (Recipe)</button>
                  <button type="button" class="preset-link-btn" data-preset="offline">Offline-First Web Apps (Tech Guide)</button>
                </div>
                <button type="button" class="btn btn-primary btn-xs" id="convertLinkBtn" style="width:100%;">Convert URL to PDF</button>
                <div style="font-size:0.66rem;color:var(--text-dim);line-height:1.35;">
                  Note: May take a few extra seconds to load the target page in the background.
                </div>
              </div>

              <!-- PDF Theme Toggle -->
              <div class="dp-theme-row">
                <span>PDF Theme</span>
                <div class="dp-theme-pills" role="group" aria-label="PDF Theme">
                  <button type="button" class="dp-theme-pill active" data-pdf-theme="light">Auto</button>
                  <button type="button" class="dp-theme-pill" data-pdf-theme="light">Light</button>
                  <button type="button" class="dp-theme-pill" data-pdf-theme="dark">Dark</button>
                </div>
              </div>

              <div class="dp-footer">v1.0.0</div>
            </div>
          </div>

          <!-- Right Column: Browser & PDF Viewer Stage -->
          <div class="stage-shell">
            <div class="stage-tabs-bar">
              <div class="stage-tabs" role="tablist">
                <button type="button" class="stage-tab active" id="tabSource">Source Webpage</button>
                <button type="button" class="stage-tab" id="tabPdf">Generated PDF Preview</button>
              </div>
              <span class="mode-badge" id="activeModeBadge">Source View</span>
            </div>

            <div class="select-banner" id="selectBanner">
              Selection Mode Active — Click any dashed block below to capture just that section.
            </div>

            <!-- Source Webpage View -->
            <div class="source-web-view" id="sourceWebView">
              <div class="promo-strip">✨ Promotional Banner — Clutter stripped automatically in Reader Mode PDF</div>

              <div class="source-layout">
                <aside class="source-sidebar">
                  <strong style="color:var(--text-white);font-size:0.78rem;">Contents</strong>
                  <span>• Overview</span>
                  <span>• Chemical Basis</span>
                  <span>• Key Facts</span>
                  <span>• References</span>
                </aside>

                <div class="source-main">
                  <div class="capturable-block" data-section="article">
                    <h3 style="font-size:1.25rem;font-weight:800;margin-bottom:8px;">Ocean Bioluminescence</h3>
                    <p style="font-size:0.86rem;color:#cbd5e1;margin-bottom:10px;">
                      Bioluminescence is the production and emission of light by a living organism. In the deep ocean, more than 75% of pelagic species rely on chemical luminescence powered by <a href="https://example.org/luciferin" class="source-link" data-link="https://example.org/luciferin">luciferin oxidation</a> catalyzed by the enzyme luciferase.
                    </p>
                    <svg viewBox="0 0 420 96" width="100%" height="96" style="border-radius:8px;background:#071316;border:1px solid rgba(45,212,191,0.2);" aria-label="Deep Sea Spectrum Diagram">
                      <defs>
                        <linearGradient id="bioWave" x1="0" y1="0" x2="1" y2="0">
                          <stop offset="0%" stop-color="#0f766e" />
                          <stop offset="50%" stop-color="#2dd4bf" />
                          <stop offset="100%" stop-color="#38bdf8" />
                        </linearGradient>
                      </defs>
                      <path d="M0 64 Q105 22 210 56 T420 44 L420 96 L0 96 Z" fill="url(#bioWave)" opacity="0.28" />
                      <circle cx="95" cy="46" r="5" fill="#2dd4bf" />
                      <circle cx="210" cy="54" r="7" fill="#67e8f9" />
                      <circle cx="325" cy="40" r="4" fill="#2dd4bf" />
                      <text x="16" y="24" fill="#94a3b8" font-size="10" font-weight="700">BLUE-GREEN SPECTRUM (470–490 nm)</text>
                    </svg>
                  </div>

                  <div class="capturable-block" data-section="table">
                    <strong style="font-size:0.88rem;color:var(--text-white);">Quick Reference Summary</strong>
                    <table class="info-table">
                      <tr><th>Dominant Wavelength</th><td>Blue-green (470–490 nm)</td></tr>
                      <tr><th>Primary Zone</th><td>Mesopelagic &amp; Bathypelagic (200–4,000 m)</td></tr>
                      <tr><th>Key Functions</th><td>Defense, foraging, mating signals</td></tr>
                    </table>
                  </div>

                  <div class="capturable-block" data-section="refs">
                    <strong style="font-size:0.88rem;color:var(--text-white);">References &amp; Further Reading</strong>
                    <p style="font-size:0.8rem;color:#94a3b8;margin-top:6px;">
                      1. Haddock, S. et al. — <a href="https://example.org/marine-light" class="source-link" data-link="https://example.org/marine-light">Bioluminescence in the Sea</a>.<br />
                      2. NOAA Ocean Exploration — <a href="https://example.org/noaa-deep" class="source-link" data-link="https://example.org/noaa-deep">Deep-Sea Light Production</a>.
                    </p>
                  </div>
                </div>
              </div>

              <div class="cookie-toast">
                <span>🍪 Cookie Consent Notice — Removed cleanly in Reader Mode PDF.</span>
                <span style="color:var(--teal);font-weight:700;">Dismiss</span>
              </div>
            </div>

            <!-- Background Link-to-PDF Loading State -->
            <div class="bg-loading-box" id="bgLoadingBox">
              <div class="spinner" aria-hidden="true"></div>
              <strong style="font-size:1rem;color:var(--text-white);">Loading target page in the background...</strong>
              <p style="font-size:0.84rem;color:var(--text-slate);max-width:420px;">
                Fetching layout, preserving active hyperlinks, and formatting vector text for offline reading.
              </p>
            </div>

            <!-- Generated PDF Preview View -->
            <div class="pdf-view" id="pdfView">
              <div class="pdf-toolbar">
                <div class="pdf-search-wrap" aria-label="Search inside PDF">
                  <span style="font-size:0.74rem;color:var(--text-slate);">Ctrl+F</span>
                  <input type="text" class="pdf-search-input" id="pdfSearchInput" placeholder="Find word..." aria-label="Find word in PDF" />
                  <span class="search-count" id="searchCount">0 / 0</span>
                  <button type="button" class="search-nav-btn" id="searchPrevBtn" aria-label="Previous match">↑</button>
                  <button type="button" class="search-nav-btn" id="searchNextBtn" aria-label="Next match">↓</button>
                </div>

                <span class="size-pill" id="sizeComparePill">Vector PDF • ~142 KB vs PNG ~3.6 MB</span>

                <div style="display:flex;gap:6px;flex-wrap:wrap;">
                  <button type="button" class="btn btn-secondary btn-xs" id="printPdfBtn">Print / Save as PDF</button>
                  <button type="button" class="btn btn-primary btn-xs" id="downloadCopyBtn">Download Copy</button>
                </div>
              </div>

              <div class="pdf-stage">
                <article class="pdf-paper" id="pdfPaper"></article>
              </div>
            </div>
          </div>
        </div>

        <div class="demo-cta-bar">
          <span>Ready to archive real web pages?</span>
          <a
            href="https://chromewebstore.google.com/detail/docify-web/kefahljcnjlfjammghcilkbabdmjllok"
            target="_blank"
            rel="noopener noreferrer"
            style="color:var(--teal);font-weight:700;"
          >
            Add Docify Web to Chrome →
          </a>
        </div>
      </div>
    </section>

    <!-- ======================================================================
         4. PDF VS SCREENSHOT COMPARISON (#comparison)
         ====================================================================== -->
    <section class="section" id="comparison">
      <div class="container">
        <div class="eyebrow">PDF vs. Screenshot</div>
        <h2 class="section-title">Why a real PDF <span class="muted">beats a static PNG every time.</span></h2>

        <div class="comp-grid">
          <div class="comp-card static">
            <span style="font-size:0.72rem;font-weight:700;letter-spacing:0.1em;text-transform:uppercase;color:#fca5a5;">Static Screenshot (PNG / JPG)</span>
            <ul class="comp-list">
              <li>✕ Text is flattened into pixels — cannot copy, paste, or highlight.</li>
              <li>✕ All hyperlinks are dead and unclickable.</li>
              <li>✕ Impossible to search with Ctrl+F across long articles.</li>
              <li>✕ Bloated multi-megabyte image files that blur when zoomed.</li>
            </ul>
          </div>

          <div class="comp-card vector">
            <span style="font-size:0.72rem;font-weight:700;letter-spacing:0.1em;text-transform:uppercase;color:var(--teal);">Docify Web Vector PDF</span>
            <ul class="comp-list">
              <li>✓ <strong>Selectable Text</strong> — copy, paste, and highlight directly.</li>
              <li>✓ <strong>Active Links</strong> — clickable hyperlinks preserved for reference.</li>
              <li>✓ <strong>Searchable (Ctrl+F)</strong> — find words immediately inside saved files.</li>
              <li>✓ <strong>Offline Access</strong> — read on flights or anywhere without internet.</li>
              <li>✓ <strong>Small File Size</strong> — typically lighter and easier to share than tall full-page PNGs.</li>
            </ul>
          </div>
        </div>

        <div class="glass-card size-chart-card">
          <div style="display:flex;justify-content:space-between;align-items:center;flex-wrap:wrap;gap:8px;">
            <strong style="font-size:0.98rem;">Relative File Size Comparison</strong>
            <span style="font-size:0.74rem;color:var(--text-slate);">Illustrative comparison for a long-form article</span>
          </div>
          <div class="bar-row">
            <span style="color:#fca5a5;font-weight:600;">Full-Page PNG Screenshot</span>
            <div class="bar-track"><div class="bar-fill-png"></div></div>
            <span class="mono" style="text-align:right;color:#fca5a5;font-weight:700;">~3.6 MB</span>
          </div>
          <div class="bar-row">
            <span style="color:var(--teal);font-weight:600;">Docify Web Vector PDF</span>
            <div class="bar-track"><div class="bar-fill-pdf"></div></div>
            <span class="mono" style="text-align:right;color:var(--teal);font-weight:700;">~142 KB</span>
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
        <h2 class="section-title">Built for clean, permanent <span class="muted">web archiving.</span></h2>

        <div class="bento-grid">
          <div class="glass-card bento-card bento-wide">
            <div class="bento-icon">
              <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"/><polyline points="14 2 14 8 20 8"/></svg>
            </div>
            <h3>Capture Entire Page</h3>
            <p>Convert full scroll-length webpages into crisp, paginated PDFs with selectable text, tables, and active hyperlinks preserved.</p>
          </div>

          <div class="glass-card bento-card">
            <div class="bento-icon">
              <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><circle cx="12" cy="12" r="9"/><line x1="12" y1="3" x2="12" y2="7"/><line x1="12" y1="17" x2="12" y2="21"/><line x1="3" y1="12" x2="7" y2="12"/><line x1="17" y1="12" x2="21" y2="12"/></svg>
            </div>
            <h3>Select Page Section</h3>
            <p>Click-to-clip only the paragraph, table, receipt, or recipe you actually want to keep.</p>
          </div>

          <div class="glass-card bento-card">
            <div class="bento-icon">
              <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M2 3h6a4 4 0 0 1 4 4v14a3 3 0 0 0-3-3H2z"/><path d="M22 3h-6a4 4 0 0 0-4 4v14a3 3 0 0 1 3-3h7z"/></svg>
            </div>
            <h3>Reader Mode PDF</h3>
            <p>Strip banners, sidebars, navbars, and clutter into clean, distraction-free article prose.</p>
          </div>

          <div class="glass-card bento-card">
            <div class="bento-icon">
              <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M10 13a5 5 0 0 0 7.54.54l3-3a5 5 0 0 0-7.07-7.07l-1.72 1.71"/><path d="M14 11a5 5 0 0 0-7.54-.54l-3 3a5 5 0 0 0 7.07 7.07l1.71-1.71"/></svg>
            </div>
            <h3>Link to PDF (Background Render)</h3>
            <p>Paste any URL to generate a PDF without leaving your tab. May take a few extra seconds to load the target page in the background.</p>
          </div>

          <div class="glass-card bento-card">
            <div class="bento-icon">
              <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M19 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h11l5 5v11a2 2 0 0 1-2 2z"/><polyline points="17 21 17 13 7 13 7 21"/></svg>
            </div>
            <h3>Permanent Archiving</h3>
            <p>Turn volatile URLs into permanent local files impervious to link rot, redesigns, or deleted posts.</p>
          </div>

          <div class="glass-card bento-card bento-wide">
            <div class="bento-icon">
              <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><polygon points="13 2 3 14 12 14 11 22 21 10 12 10 13 2"/></svg>
            </div>
            <h3>Featherlight 79.83 KiB Build</h3>
            <p>Installs in seconds with minimal browser overhead and opens instantaneously whenever you need to save a webpage.</p>
          </div>
        </div>
      </div>
    </section>

    <!-- ======================================================================
         6. HOW IT WORKS (#how-it-works)
         ====================================================================== -->
    <section class="section" id="how-it-works">
      <div class="container">
        <div class="eyebrow">How It Works</div>
        <h2 class="section-title">From webpage to PDF <span class="muted">in 4 simple steps.</span></h2>

        <div class="steps-grid">
          <div class="glass-card step-card">
            <div class="step-num">01</div>
            <h3>Install &amp; Pin</h3>
            <p>Install from the Chrome Web Store and pin Docify Web to your browser toolbar.</p>
          </div>
          <div class="glass-card step-card">
            <div class="step-num">02</div>
            <h3>Open Any Page</h3>
            <p>Visit an article, recipe, receipt, or doc — or grab a link to convert directly.</p>
          </div>
          <div class="glass-card step-card">
            <div class="step-num">03</div>
            <h3>Choose Your Mode</h3>
            <p>Pick Entire Page, Select Section, Reader Mode PDF, or Link to PDF.</p>
          </div>
          <div class="glass-card step-card">
            <div class="step-num">04</div>
            <h3>Save &amp; Read Offline</h3>
            <p>Download, search (Ctrl+F), highlight text, and read offline forever.</p>
          </div>
        </div>
      </div>
    </section>

    <!-- ======================================================================
         7. USE CASES SWITCHER
         ====================================================================== -->
    <section class="section" id="use-cases">
      <div class="container">
        <div class="eyebrow">Use Cases</div>
        <h2 class="section-title">Made for anyone who <span class="muted">saves the web for later.</span></h2>

        <div class="uc-tabs" role="tablist" aria-label="Use Cases">
          <button type="button" class="uc-tab active" data-uc="researchers">Researchers</button>
          <button type="button" class="uc-tab" data-uc="students">Students</button>
          <button type="button" class="uc-tab" data-uc="devs">Developers &amp; PMs</button>
          <button type="button" class="uc-tab" data-uc="recipes">Home &amp; Recipes</button>
          <button type="button" class="uc-tab" data-uc="pros">Professionals</button>
        </div>

        <div class="glass-card uc-panel">
          <div>
            <h3 id="ucTitle" style="font-size:1.25rem;font-weight:700;margin-bottom:12px;"></h3>
            <ul class="uc-list" id="ucBullets"></ul>
          </div>
          <div style="background:rgba(4,10,10,0.75);border:1px solid var(--border-subtle);border-radius:14px;padding:18px;">
            <div style="font-size:0.72rem;font-weight:700;letter-spacing:0.1em;text-transform:uppercase;color:var(--teal);margin-bottom:8px;">Recommended Mode</div>
            <p id="ucMode" style="font-size:0.95rem;color:var(--text-white);font-weight:700;margin-bottom:6px;"></p>
            <p id="ucNote" style="font-size:0.85rem;color:var(--text-slate);"></p>
          </div>
        </div>
      </div>
    </section>

    <!-- ======================================================================
         8. PRIVACY DISCLOSURES & TECHNICAL SPECS (#privacy)
         ====================================================================== -->
    <section class="section" id="privacy">
      <div class="container">
        <div class="eyebrow">Privacy &amp; Specs</div>
        <h2 class="section-title">Verified Chrome Web Store <span class="muted">metadata &amp; disclosures.</span></h2>

        <div class="specs-grid">
          <div class="glass-card spec-card">
            <h3 style="font-size:1.15rem;font-weight:700;">Technical Specifications</h3>
            <table class="spec-table">
              <tr><th>Version</th><td class="mono">1.0.0</td></tr>
              <tr><th>Last Updated</th><td>February 1, 2026</td></tr>
              <tr><th>Size</th><td class="mono">79.83 KiB</td></tr>
              <tr><th>Language</th><td>English</td></tr>
              <tr><th>Category</th><td>Extension / Tools</td></tr>
              <tr><th>Publisher</th><td>explified</td></tr>
              <tr><th>Support</th><td><a href="mailto:hello@explified.com" style="color:var(--teal);">hello@explified.com</a></td></tr>
            </table>
          </div>

          <div class="glass-card spec-card" style="display:flex;flex-direction:column;justify-content:space-between;gap:16px;">
            <div>
              <h3 style="font-size:1.15rem;font-weight:700;margin-bottom:10px;">Privacy Disclosure</h3>
              <p style="font-size:0.9rem;color:var(--text-light);margin-bottom:10px;">
                Exact Chrome Web Store declaration — Docify Web handles:
              </p>
              <ul class="uc-list" style="font-size:0.88rem;margin-bottom:14px;">
                <li>• Personally identifiable information</li>
                <li>• Website content</li>
              </ul>
              <p style="font-size:0.86rem;color:var(--text-light);padding:12px;border-radius:10px;background:rgba(45,212,191,0.08);border:1px solid rgba(45,212,191,0.22);margin-bottom:10px;">
                Developer declares data is <strong>not being sold to third parties</strong>, outside of approved use cases.
              </p>
              <p style="font-size:0.82rem;color:var(--text-slate);">
                Webpage content access is required so Docify Web can read the page you choose to capture and render it into a clean, searchable PDF.
              </p>
            </div>
            <a
              href="https://chromewebstore.google.com/detail/docify-web/kefahljcnjlfjammghcilkbabdmjllok"
              target="_blank"
              rel="noopener noreferrer"
              class="btn btn-secondary btn-sm"
              style="align-self:flex-start;"
            >
              View Store Listing →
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
              <span>How is a Docify Web PDF different from a full-page screenshot?</span>
              <span class="faq-chev">▾</span>
            </button>
            <div class="faq-a">A screenshot flattens everything into pixels. Docify Web creates a searchable PDF where text stays selectable, hyperlinks remain clickable, and file sizes are typically much lighter and easier to share.</div>
          </div>
          <div class="faq-item">
            <button type="button" class="faq-q" aria-expanded="false">
              <span>Why does "Link to PDF" take a few extra seconds?</span>
              <span class="faq-chev">▾</span>
            </button>
            <div class="faq-a">Link to PDF loads the target webpage in the background so it can render layout, text, and links accurately before generating your downloadable PDF file.</div>
          </div>
          <div class="faq-item">
            <button type="button" class="faq-q" aria-expanded="false">
              <span>Can I save just a recipe or specific table without menus and ads?</span>
              <span class="faq-chev">▾</span>
            </button>
            <div class="faq-a">Yes. Use <strong>Select Page Section</strong> to clip only the exact table or recipe block, or use <strong>Reader Mode PDF</strong> to automatically strip sidebars, banners, and clutter.</div>
          </div>
          <div class="faq-item">
            <button type="button" class="faq-q" aria-expanded="false">
              <span>Does Docify Web work offline after I save a page?</span>
              <span class="faq-chev">▾</span>
            </button>
            <div class="faq-a">Yes. Once saved locally as a PDF, you can open, search (Ctrl+F), and read your archived page anywhere—on flights, trains, or without an internet connection.</div>
          </div>
          <div class="faq-item">
            <button type="button" class="faq-q" aria-expanded="false">
              <span>Why does the extension request access to website content?</span>
              <span class="faq-chev">▾</span>
            </button>
            <div class="faq-a">Access to website content is necessary to read the active page (or the section you click) and convert its text, tables, and hyperlinks into a PDF. Data is not sold to third parties.</div>
          </div>
          <div class="faq-item">
            <button type="button" class="faq-q" aria-expanded="false">
              <span>Why does Chrome briefly show a debugging banner during full-page capture?</span>
              <span class="faq-chev">▾</span>
            </button>
            <div class="faq-a">Chrome automatically displays that notice when an extension uses the browser's built-in high-fidelity PDF rendering pipeline to capture an entire scrollable page cleanly.</div>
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
          <h2>Stop losing pages to broken links.</h2>
          <p>Install Docify Web (v1.0.0 · 79.83 KiB) and save any webpage as a clean, searchable PDF for offline reading and sharing.</p>
          <div class="hero-actions" style="margin-bottom:0;">
            <a
              href="https://chromewebstore.google.com/detail/docify-web/kefahljcnjlfjammghcilkbabdmjllok"
              target="_blank"
              rel="noopener noreferrer"
              class="btn btn-primary"
            >
              Add Docify Web to Chrome <span aria-hidden="true">→</span>
            </a>
            <button type="button" class="btn btn-secondary" id="copyStoreLinkCta">Copy Store Link</button>
          </div>
        </div>
      </div>
    </section>
  </main>

  <!-- ========================================================================
       11. UNIFIED EXPLIFIED ECOSYSTEM FOOTER (14 PRODUCTS)
       ======================================================================== -->
  

  <!-- ========================================================================
       12. QUICK INSTALL GUIDE MODAL
       ======================================================================== -->
  <div class="modal-backdrop" id="installModal" role="dialog" aria-modal="true" aria-labelledby="installTitle">
    <div class="modal-box">
      <button type="button" class="modal-close" id="closeInstallModal" aria-label="Close">×</button>
      <h3 id="installTitle" style="font-size:1.18rem;font-weight:700;">Quick Install Guide</h3>
      <p style="font-size:0.84rem;color:var(--text-slate);margin-top:3px;">Docify Web by Explified · v1.0.0 · 79.83 KiB</p>

      <ol class="install-steps">
        <li><span class="step-badge">1</span><span>Open the official <strong>Docify Web</strong> listing and click <strong>Add to Chrome</strong>.</span></li>
        <li><span class="step-badge">2</span><span>Pin the Docify Web document icon to your Chrome toolbar.</span></li>
        <li><span class="step-badge">3</span><span>Open any webpage and choose Entire Page, Select Section, Reader Mode, or Link to PDF.</span></li>
      </ol>

      <div style="display:flex;flex-direction:column;gap:10px;">
        <a
          href="https://chromewebstore.google.com/detail/docify-web/kefahljcnjlfjammghcilkbabdmjllok"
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

      const STORE_URL = "https://chromewebstore.google.com/detail/docify-web/kefahljcnjlfjammghcilkbabdmjllok";
      const el = (id) => root.querySelector("#" + id);

      function showToast(msg) {
        const t = el("toast");
        t.textContent = msg;
        t.classList.add("show");
        clearTimeout(t._timer);
        t._timer = setTimeout(() => t.classList.remove("show"), 2800);
      }

      function copyLink() {
        const ta = document.createElement("textarea");
        ta.value = STORE_URL;
        document.body.appendChild(ta);
        ta.select();
        try {
          document.execCommand("copy");
          showToast("Docify Web Chrome Web Store link copied!");
        } catch (err) {
          showToast("Please copy the URL from the store link.");
        }
        document.body.removeChild(ta);
      }

      /* ----------------------------------------------------------------------
         SAMPLE PAGES FOR LINK TO PDF & CAPTURE MODES
         ---------------------------------------------------------------------- */
      const PAGES = {
        ocean: {
          url: "https://encyclopedia.example.org/wiki/Ocean_Bioluminescence",
          title: "Ocean Bioluminescence",
          size: "Vector PDF • ~142 KB vs PNG ~3.6 MB",
          fullHtml: `
            <p>Bioluminescence is the production and emission of light by a living organism. In the deep ocean, more than 75% of pelagic species rely on chemical luminescence powered by <a href="https://example.org/luciferin" data-link="https://example.org/luciferin">luciferin oxidation</a> catalyzed by the enzyme luciferase.</p>
            <table>
              <tr><th>Dominant Wavelength</th><td>Blue-green (470–490 nm)</td></tr>
              <tr><th>Primary Zone</th><td>Mesopelagic &amp; Bathypelagic (200–4,000 m)</td></tr>
              <tr><th>Key Functions</th><td>Defense, foraging, mating signals</td></tr>
            </table>
            <p><strong>References:</strong> 1. <a href="https://example.org/marine-light" data-link="https://example.org/marine-light">Bioluminescence in the Sea</a> (Haddock et al.) · 2. <a href="https://example.org/noaa-deep" data-link="https://example.org/noaa-deep">NOAA Deep-Sea Light Production</a>.</p>
          `,
          readerHtml: `
            <p>Bioluminescence is the production and emission of light by a living organism. In the deep ocean, more than 75% of pelagic species rely on chemical luminescence powered by <a href="https://example.org/luciferin" data-link="https://example.org/luciferin">luciferin oxidation</a> catalyzed by the enzyme luciferase.</p>
            <p>Because blue-green wavelengths (470–490 nm) travel farthest through seawater, nearly all deep-sea organisms emit light inside this narrow optical window for defense, foraging, and signaling.</p>
          `,
          sections: {
            article: `<p>Bioluminescence is the production and emission of light by a living organism. In the deep ocean, more than 75% of pelagic species rely on chemical luminescence powered by <a href="https://example.org/luciferin" data-link="https://example.org/luciferin">luciferin oxidation</a> catalyzed by the enzyme luciferase.</p>`,
            table: `<table><tr><th>Dominant Wavelength</th><td>Blue-green (470–490 nm)</td></tr><tr><th>Primary Zone</th><td>Mesopelagic &amp; Bathypelagic (200–4,000 m)</td></tr><tr><th>Key Functions</th><td>Defense, foraging, mating signals</td></tr></table>`,
            refs: `<p><strong>References:</strong> 1. <a href="https://example.org/marine-light" data-link="https://example.org/marine-light">Bioluminescence in the Sea</a> · 2. <a href="https://example.org/noaa-deep" data-link="https://example.org/noaa-deep">NOAA Deep-Sea Light Production</a>.</p>`
          }
        },
        sourdough: {
          url: "https://kitchen.example.org/sourdough-hydration-guide",
          title: "Sourdough Hydration Guide",
          size: "Vector PDF • ~96 KB vs PNG ~2.9 MB",
          fullHtml: `
            <p>Hydration refers to the ratio of water to flour by weight in sourdough bread baking. Most artisan loaves fall between 68% and 78% hydration for a balanced crumb and crisp crust.</p>
            <table>
              <tr><th>Hydration Level</th><td>Recommended For</td></tr>
              <tr><th>65–68%</th><td>Beginners, easy shaping &amp; sandwich loaves</td></tr>
              <tr><th>72–75%</th><td>Classic country boules &amp; open crumb</td></tr>
              <tr><th>80%+</th><td>Ciabatta &amp; experienced high-protein flour baking</td></tr>
            </table>
            <p>See full timing notes at <a href="https://example.org/bulk-ferment" data-link="https://example.org/bulk-ferment">Bulk Fermentation Chart</a>.</p>
          `
        },
        offline: {
          url: "https://dev.example.org/offline-first-web-apps",
          title: "Offline-First Web Apps",
          size: "Vector PDF • ~118 KB vs PNG ~3.1 MB",
          fullHtml: `
            <p>Offline-first architecture ensures users can read, search, and work without interruption when connectivity drops. Combining local storage with resilient caching removes latency and eliminates blank screens.</p>
            <p>Recommended reading: <a href="https://example.org/service-workers" data-link="https://example.org/service-workers">Service Worker Caching Patterns</a> and <a href="https://example.org/indexeddb" data-link="https://example.org/indexeddb">IndexedDB Best Practices</a>.</p>
          `
        }
      };

      let pdfTheme = "light";
      let currentRawPdfHtml = "";
      let currentPdfTitle = "Ocean Bioluminescence";
      let currentPdfUrl = PAGES.ocean.url;
      let currentPdfModeLabel = "Capture Entire Page";
      let searchMatches = [];
      let activeMatchIdx = -1;

      function setStageTab(which) {
        el("tabSource").classList.toggle("active", which === "source");
        el("tabPdf").classList.toggle("active", which === "pdf");
        el("sourceWebView").style.display = which === "source" ? "block" : "none";
        el("pdfView").classList.toggle("active", which === "pdf");
        el("bgLoadingBox").classList.remove("active");
      }

      function renderPdfDocument(title, url, bodyHtml, modeLabel, sizeText) {
        currentPdfTitle = title;
        currentPdfUrl = url;
        currentRawPdfHtml = bodyHtml;
        currentPdfModeLabel = modeLabel;

        el("activeModeBadge").textContent = modeLabel;
        el("sizeComparePill").textContent = sizeText || "Vector PDF • ~142 KB vs PNG ~3.6 MB";
        el("sourceWebView").classList.remove("select-mode");
        el("selectBanner").classList.remove("active");

        const paper = el("pdfPaper");
        paper.classList.toggle("dark-paper", pdfTheme === "dark");
        paper.innerHTML = `
          <div class="pdf-paper-header">
            <span>Docify Web • ${modeLabel}</span>
            <span>${url}</span>
          </div>
          <h3>${title}</h3>
          <div id="pdfContentArea">${bodyHtml}</div>
          <div class="pdf-paper-footer">
            <span>Generated by Docify Web v1.0.0</span>
            <span>Page 1 of 1</span>
          </div>
        `;

        // Intercept hyperlinks inside PDF for demo toast
        paper.querySelectorAll("a[data-link]").forEach((a) => {
          a.addEventListener("click", (e) => {
            e.preventDefault();
            showToast(`Active link preserved: ${a.dataset.link}`);
          });
        });

        setStageTab("pdf");
        applyPdfSearch();
      }

      // Intercept hyperlinks inside Source View too
      root.querySelectorAll(".source-link").forEach((a) => {
        a.addEventListener("click", (e) => {
          e.preventDefault();
          showToast(`Source hyperlink: ${a.dataset.link}`);
        });
      });

      // Capture Entire Page
      el("btnEntirePage").addEventListener("click", () => {
        renderPdfDocument(PAGES.ocean.title, PAGES.ocean.url, PAGES.ocean.fullHtml, "Capture Entire Page", PAGES.ocean.size);
        showToast("Captured entire webpage as searchable PDF!");
      });

      // Select Page Section Mode
      el("btnSelectSection").addEventListener("click", () => {
        setStageTab("source");
        el("sourceWebView").classList.add("select-mode");
        el("selectBanner").classList.add("active");
        el("activeModeBadge").textContent = "Select Section Mode";
        showToast("Hover & click any section block on the webpage.");
      });

      root.querySelectorAll(".capturable-block").forEach((blk) => {
        blk.addEventListener("click", () => {
          if (!el("sourceWebView").classList.contains("select-mode")) return;
          const key = blk.dataset.section;
          const labels = { article: "Article Section", table: "Summary Table", refs: "References Block" };
          renderPdfDocument(
            `${PAGES.ocean.title} — ${labels[key]}`,
            PAGES.ocean.url,
            PAGES.ocean.sections[key],
            "Selected Section PDF",
            "Vector PDF • ~58 KB vs PNG ~1.4 MB"
          );
          showToast(`Captured "${labels[key]}" as PDF!`);
        });
      });

      // Reader Mode PDF
      el("btnReaderMode").addEventListener("click", () => {
        renderPdfDocument(
          PAGES.ocean.title,
          PAGES.ocean.url,
          PAGES.ocean.readerHtml,
          "Reader Mode PDF",
          "Vector PDF • ~84 KB vs PNG ~3.6 MB"
        );
        showToast("Clutter stripped — rendered Reader Mode PDF!");
      });

      // Link to PDF Drawer
      el("btnLinkToPdfToggle").addEventListener("click", () => {
        el("linkPdfDrawer").classList.toggle("open");
      });

      root.querySelectorAll("[data-preset]").forEach((btn) => {
        btn.addEventListener("click", () => {
          const p = PAGES[btn.dataset.preset];
          el("linkUrlInput").value = p.url;
          el("linkUrlInput").dataset.presetKey = btn.dataset.preset;
        });
      });

      el("convertLinkBtn").addEventListener("click", () => {
        const key = el("linkUrlInput").dataset.presetKey || "ocean";
        const p = PAGES[key] || PAGES.ocean;
        const customUrl = el("linkUrlInput").value.trim() || p.url;

        el("sourceWebView").style.display = "none";
        el("pdfView").classList.remove("active");
        el("bgLoadingBox").classList.add("active");
        el("activeModeBadge").textContent = "Loading...";

        setTimeout(() => {
          renderPdfDocument(p.title, customUrl, p.fullHtml, "Link to PDF", p.size);
          showToast(`Converted ${p.title} in the background!`);
        }, 1600);
      });

      // PDF Theme Toggle
      root.querySelectorAll("[data-pdf-theme]").forEach((btn) => {
        btn.addEventListener("click", () => {
          root.querySelectorAll("[data-pdf-theme]").forEach((b) => b.classList.remove("active"));
          btn.classList.add("active");
          pdfTheme = btn.dataset.pdfTheme;
          el("pdfPaper").classList.toggle("dark-paper", pdfTheme === "dark");
        });
      });

      el("tabSource").addEventListener("click", () => setStageTab("source"));
      el("tabPdf").addEventListener("click", () => {
        if (!currentRawPdfHtml) {
          renderPdfDocument(PAGES.ocean.title, PAGES.ocean.url, PAGES.ocean.fullHtml, "Capture Entire Page", PAGES.ocean.size);
        } else {
          setStageTab("pdf");
        }
      });

      // Live Ctrl+F Search inside PDF Preview
      function applyPdfSearch() {
        const area = el("pdfContentArea");
        if (!area) return;
        const q = el("pdfSearchInput").value.trim();
        area.innerHTML = currentRawPdfHtml;

        // Re-bind link click handlers after resetting HTML
        area.querySelectorAll("a[data-link]").forEach((a) => {
          a.addEventListener("click", (e) => {
            e.preventDefault();
            showToast(`Active link preserved: ${a.dataset.link}`);
          });
        });

        searchMatches = [];
        activeMatchIdx = -1;

        if (!q) {
          el("searchCount").textContent = "0 / 0";
          return;
        }

        const safe = q.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
        const re = new RegExp(`(${safe})`, "gi");
        const walker = document.createTreeWalker(area, NodeFilter.SHOW_TEXT, null);
        const nodes = [];
        let node;
        while ((node = walker.nextNode())) nodes.push(node);

        nodes.forEach((tn) => {
          if (re.test(tn.nodeValue)) {
            const span = document.createElement("span");
            span.innerHTML = tn.nodeValue.replace(re, "<mark>$1</mark>");
            tn.parentNode.replaceChild(span, tn);
          }
        });

        searchMatches = Array.from(area.querySelectorAll("mark"));
        if (searchMatches.length > 0) {
          activeMatchIdx = 0;
          highlightCurrentMatch();
        } else {
          el("searchCount").textContent = "0 / 0";
        }
      }

      function highlightCurrentMatch() {
        searchMatches.forEach((m, i) => m.classList.toggle("current-match", i === activeMatchIdx));
        el("searchCount").textContent = `${activeMatchIdx + 1} / ${searchMatches.length}`;
        searchMatches[activeMatchIdx].scrollIntoView({ behavior: "smooth", block: "center" });
      }

      el("pdfSearchInput").addEventListener("input", applyPdfSearch);
      el("searchNextBtn").addEventListener("click", () => {
        if (!searchMatches.length) return;
        activeMatchIdx = (activeMatchIdx + 1) % searchMatches.length;
        highlightCurrentMatch();
      });
      el("searchPrevBtn").addEventListener("click", () => {
        if (!searchMatches.length) return;
        activeMatchIdx = (activeMatchIdx - 1 + searchMatches.length) % searchMatches.length;
        highlightCurrentMatch();
      });

      // Print / Save as PDF & Download Printable Copy
      el("printPdfBtn").addEventListener("click", () => window.print());

      el("downloadCopyBtn").addEventListener("click", () => {
        const html = `<!DOCTYPE html><html lang="en"><head><meta charset="UTF-8"><title>${currentPdfTitle} — Docify Web PDF Copy</title><style>body{font-family:-apple-system,BlinkMacSystemFont,Segoe UI,sans-serif;max-width:740px;margin:40px auto;padding:0 20px;color:#0f172a;line-height:1.65}h1{margin-bottom:8px}a{color:#0f766e}table{width:100%;border-collapse:collapse;margin:16px 0}th,td{border:1px solid #cbd5e1;padding:8px 10px;text-align:left}th{background:#f1f5f9}.meta{font-size:12px;color:#64748b;border-bottom:2px solid #14b8a6;padding-bottom:10px;margin-bottom:20px}</style></head><body><div class="meta">Docify Web v1.0.0 • ${currentPdfModeLabel} • Source: ${currentPdfUrl}</div><h1>${currentPdfTitle}</h1>${currentRawPdfHtml}</body></html>`;
        const blob = new Blob([html], { type: "text/html" });
        const a = document.createElement("a");
        a.href = URL.createObjectURL(blob);
        a.download = `docify-${currentPdfTitle.toLowerCase().replace(/[^a-z0-9]+/g, "-")}.html`;
        a.click();
        URL.revokeObjectURL(a.href);
        showToast("Downloaded printable HTML copy!");
      });

      /* ----------------------------------------------------------------------
         USE CASES SWITCHER
         ---------------------------------------------------------------------- */
      const USE_CASES = {
        researchers: {
          title: "Archive academic articles & references forever",
          bullets: [
            "Keep full text selectable for quoting and citations.",
            "Preserve active reference hyperlinks inside every PDF.",
            "Build a searchable local library impervious to link rot."
          ],
          mode: "Capture Entire Page",
          note: "Preserves complete context, summary tables, and bibliography links."
        },
        students: {
          title: "Save study guides & read offline anywhere",
          bullets: [
            "Strip distracting banners and sidebars for clean study sheets.",
            "Find key definitions instantly with Ctrl+F during exam prep.",
            "Read saved PDFs on commutes or flights without Wi-Fi."
          ],
          mode: "Reader Mode PDF",
          note: "Lightweight PDFs formatted for clean reading and printing."
        },
        devs: {
          title: "Clip technical docs, API tables & changelogs",
          bullets: [
            "Capture only the exact table or migration guide you need.",
            "Convert linked documentation pages in the background.",
            "Keep code terms and URLs clickable for teammates."
          ],
          mode: "Select Page Section / Link to PDF",
          note: "Fast, zero-bloat archives ready to attach to tickets or docs."
        },
        recipes: {
          title: "Save recipes & guides without endless ads",
          bullets: [
            "Remove cookie popups, promos, and scrolling clutter in one click.",
            "Keep ingredient tables crisp and printable for the kitchen.",
            "Store tiny PDF files neatly in your personal folder."
          ],
          mode: "Reader Mode PDF",
          note: "Clean text-first layout that prints neatly onto a single page."
        },
        pros: {
          title: "Keep invoices, receipts & web records permanent",
          bullets: [
            "Save clean proof of purchase or policy pages with exact URLs.",
            "Share lightweight PDFs by email or Slack instead of huge PNGs.",
            "Install effortlessly with a featherlight 79.83 KiB build."
          ],
          mode: "Capture Entire Page",
          note: "Professional, searchable archives organized for work and audits."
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
      setUseCase("researchers");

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
      el("copyStoreLinkCta").addEventListener("click", copyLink);
      el("copyStoreLinkModal").addEventListener("click", copyLink);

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

  return () => {
    document.removeEventListener("keydown", onKey);
    winListeners.forEach((args) => window.removeEventListener(...args));
    timers.forEach((id) => { window.clearTimeout(id); window.clearInterval(id); });
  };
}

const CSS = String.raw`.dcf {
      --bg-obsidian: #040808;
      --bg-surface: rgba(10, 20, 19, 0.78);
      --bg-surface-solid: #081211;
      --bg-elevated: rgba(13, 27, 26, 0.92);
      --border-subtle: rgba(45, 212, 191, 0.14);
      --border-strong: rgba(45, 212, 191, 0.36);
      --teal: #2dd4bf;
      --teal-mid: #14b8a6;
      --teal-deep: #0f766e;
      --emerald: #10b981;
      --cyan: #67e8f9;
      --text-white: #f8fafc;
      --text-light: #e2e8f0;
      --text-slate: #94a3b8;
      --text-dim: #64748b;
      --radius-sm: 8px;
      --radius-md: 12px;
      --radius-lg: 18px;
      --radius-xl: 24px;
      --radius-pill: 9999px;
      --font-sans: -apple-system, BlinkMacSystemFont, "Segoe UI", Inter, Roboto, "Helvetica Neue", Arial, sans-serif;
      --font-mono: ui-monospace, SFMono-Regular, Menlo, Monaco, Consolas, monospace;
      --transition: 0.2s cubic-bezier(0.22, 1, 0.36, 1);
    }
.dcf *, .dcf *::before, .dcf *::after {
      box-sizing: border-box;
      margin: 0;
      padding: 0;
    }
.dcf {
      scroll-behavior: smooth;
      background-color: var(--bg-obsidian);
      color: var(--text-white);
      font-family: var(--font-sans);
      -webkit-font-smoothing: antialiased;
      -moz-osx-font-smoothing: grayscale;
    }
.dcf {
      background-color: var(--bg-obsidian);
      color: var(--text-white);
      line-height: 1.6;
      overflow-x: hidden;
      min-height: 100vh;
      position: relative;
    }
.dcf .bg-grid {
      position: fixed;
      inset: 0;
      z-index: -2;
      background-image:
        linear-gradient(to right, rgba(45, 212, 191, 0.045) 1px, transparent 1px),
        linear-gradient(to bottom, rgba(45, 212, 191, 0.045) 1px, transparent 1px);
      background-size: 44px 44px;
      mask-image: radial-gradient(ellipse 90% 75% at 50% 18%, #000 35%, transparent 100%);
      -webkit-mask-image: radial-gradient(ellipse 90% 75% at 50% 18%, #000 35%, transparent 100%);
      pointer-events: none;
    }
.dcf .bg-glow {
      position: fixed;
      inset: 0;
      z-index: -1;
      background:
        radial-gradient(ellipse 52% 40% at 24% 12%, rgba(20, 184, 166, 0.16), transparent 70%),
        radial-gradient(ellipse 46% 36% at 76% 14%, rgba(45, 212, 191, 0.12), transparent 70%),
        radial-gradient(ellipse 48% 36% at 50% 62%, rgba(16, 185, 129, 0.07), transparent 72%);
      pointer-events: none;
    }
.dcf a { color: inherit; text-decoration: none; }
.dcf button, .dcf input, .dcf select { font-family: inherit; color: inherit; }
.dcf button:focus-visible, .dcf a:focus-visible, .dcf input:focus-visible {
      outline: 2px solid var(--teal);
      outline-offset: 2px;
    }
.dcf .mono { font-family: var(--font-mono); }
.dcf .container {
      width: 100%;
      max-width: 1200px;
      margin: 0 auto;
      padding: 0 20px;
    }
.dcf .section {
      padding: 84px 0;
      position: relative;
    }
.dcf .glass-card {
      background: var(--bg-surface);
      border: 1px solid var(--border-subtle);
      border-radius: var(--radius-lg);
      backdrop-filter: blur(14px);
      -webkit-backdrop-filter: blur(14px);
      transition: transform var(--transition), border-color var(--transition), box-shadow var(--transition);
    }
.dcf .glass-card:hover {
      border-color: var(--border-strong);
      transform: translateY(-2px);
      box-shadow: 0 18px 40px -18px rgba(0, 0, 0, 0.8), 0 0 28px -12px rgba(45, 212, 191, 0.22);
    }
.dcf .eyebrow {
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
.dcf .eyebrow::before {
      content: "";
      width: 20px;
      height: 1.5px;
      background: linear-gradient(90deg, var(--teal), var(--teal-deep));
    }
.dcf .section-title {
      font-size: clamp(1.9rem, 3.8vw, 2.75rem);
      font-weight: 800;
      letter-spacing: -0.03em;
      line-height: 1.12;
      margin-bottom: 12px;
      color: var(--text-white);
    }
.dcf .section-title .muted {
      color: var(--text-slate);
    }
.dcf .section-sub {
      color: var(--text-slate);
      font-size: 1.02rem;
      max-width: 700px;
    }
.dcf .btn {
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
.dcf .btn-primary {
      background: linear-gradient(135deg, #2dd4bf, #14b8a6);
      color: #031412;
      box-shadow: 0 0 26px rgba(45, 212, 191, 0.36), inset 0 1px 0 rgba(255, 255, 255, 0.45);
    }
.dcf .btn-primary:hover {
      transform: translateY(-2px);
      box-shadow: 0 6px 34px rgba(45, 212, 191, 0.54), inset 0 1px 0 rgba(255, 255, 255, 0.55);
    }
.dcf .btn-secondary {
      background: rgba(10, 20, 19, 0.85);
      color: var(--text-white);
      border-color: rgba(45, 212, 191, 0.3);
    }
.dcf .btn-secondary:hover {
      background: rgba(45, 212, 191, 0.12);
      border-color: var(--teal);
      transform: translateY(-2px);
    }
.dcf .btn-ghost {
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
.dcf .btn-ghost:hover { color: var(--teal); }
.dcf .btn-sm { padding: 8px 16px; font-size: 0.82rem; }
.dcf .btn-xs { padding: 6px 11px; font-size: 0.76rem; border-radius: 8px; }
.dcf .navbar {
      position: sticky;
      top: 0;
      z-index: 100;
      background: rgba(4, 8, 8, 0.85);
      backdrop-filter: blur(16px);
      -webkit-backdrop-filter: blur(16px);
      border-bottom: 1px solid rgba(45, 212, 191, 0.12);
    }
.dcf .nav-inner {
      display: flex;
      align-items: center;
      justify-content: space-between;
      height: 70px;
      gap: 16px;
    }
.dcf .nav-brand {
      display: inline-flex;
      align-items: center;
      gap: 10px;
      font-weight: 700;
      font-size: 1rem;
      letter-spacing: -0.02em;
    }
.dcf .nav-divider {
      width: 1px;
      height: 20px;
      background: rgba(255, 255, 255, 0.16);
    }
.dcf .nav-product-pill {
      display: inline-flex;
      align-items: center;
      gap: 8px;
      padding: 4px 12px 4px 6px;
      border-radius: var(--radius-pill);
      background: rgba(10, 20, 19, 0.92);
      border: 1px solid rgba(45, 212, 191, 0.28);
      font-size: 0.85rem;
      font-weight: 700;
      color: var(--text-white);
    }
.dcf .nav-links {
      display: flex;
      align-items: center;
      gap: 22px;
      list-style: none;
    }
.dcf .nav-links a {
      font-size: 0.86rem;
      font-weight: 500;
      color: var(--text-slate);
      transition: color var(--transition);
    }
.dcf .nav-links a:hover { color: var(--text-white); }
.dcf .nav-cta-desktop .btn {
      padding: 9px 18px;
      font-size: 0.84rem;
    }
.dcf .hamburger {
      display: none;
      background: rgba(10, 20, 19, 0.9);
      border: 1px solid var(--border-subtle);
      border-radius: 8px;
      width: 40px;
      height: 40px;
      align-items: center;
      justify-content: center;
      cursor: pointer;
    }
.dcf .mobile-menu {
      display: none;
      flex-direction: column;
      gap: 6px;
      padding: 14px 20px 20px;
      border-top: 1px solid var(--border-subtle);
      background: rgba(4, 8, 8, 0.98);
    }
.dcf .mobile-menu.open { display: flex; }
.dcf .mobile-menu a {
      padding: 10px 12px;
      border-radius: 8px;
      color: var(--text-slate);
      font-size: 0.95rem;
    }
.dcf .mobile-menu a:hover {
      background: rgba(45, 212, 191, 0.08);
      color: var(--text-white);
    }
.dcf .hero {
      padding: 72px 0 56px;
      text-align: center;
    }
.dcf .hero-badge {
      display: inline-flex;
      align-items: center;
      gap: 8px;
      padding: 6px 15px;
      border-radius: var(--radius-pill);
      background: rgba(10, 20, 19, 0.92);
      border: 1px solid rgba(45, 212, 191, 0.3);
      font-size: 0.76rem;
      font-weight: 700;
      letter-spacing: 0.05em;
      color: var(--text-light);
      margin-bottom: 24px;
    }
.dcf .hero-badge .dot {
      width: 7px;
      height: 7px;
      border-radius: 50%;
      background: var(--teal);
      box-shadow: 0 0 10px var(--teal);
    }
.dcf .hero-title {
      font-size: clamp(2.45rem, 5.6vw, 4.3rem);
      font-weight: 800;
      letter-spacing: -0.04em;
      line-height: 1.07;
      max-width: 920px;
      margin: 0 auto 20px;
    }
.dcf .hero-title .slate { color: var(--text-slate); }
.dcf .underline-teal {
      color: var(--text-white);
      position: relative;
      display: inline-block;
    }
.dcf .underline-teal::after {
      content: "";
      position: absolute;
      left: 0;
      right: 0;
      bottom: -4px;
      height: 4px;
      border-radius: 4px;
      background: linear-gradient(90deg, #2dd4bf, #14b8a6);
      box-shadow: 0 0 18px rgba(45, 212, 191, 0.8);
    }
.dcf .hero-sub {
      font-size: clamp(1rem, 1.55vw, 1.14rem);
      color: var(--text-slate);
      max-width: 720px;
      margin: 0 auto 30px;
    }
.dcf .hero-actions {
      display: flex;
      align-items: center;
      justify-content: center;
      flex-wrap: wrap;
      gap: 12px;
      margin-bottom: 46px;
    }
.dcf .hero-stage {
      max-width: 980px;
      margin: 0 auto 28px;
      position: relative;
      border-radius: 18px;
      border: 1px solid rgba(45, 212, 191, 0.28);
      background: #091213;
      box-shadow: 0 34px 90px rgba(0, 0, 0, 0.8), 0 0 48px rgba(20, 184, 166, 0.14);
      overflow: hidden;
      text-align: left;
    }
.dcf .browser-bar {
      display: flex;
      align-items: center;
      gap: 12px;
      padding: 10px 16px;
      background: #0f1b1d;
      border-bottom: 1px solid rgba(255, 255, 255, 0.07);
    }
.dcf .b-dots { display: flex; gap: 6px; }
.dcf .b-dots span { width: 10px; height: 10px; border-radius: 50%; }
.dcf .b-dots span:nth-child(1) { background: #f87171; }
.dcf .b-dots span:nth-child(2) { background: #fbbf24; }
.dcf .b-dots span:nth-child(3) { background: #34d399; }
.dcf .b-url {
      flex: 1;
      background: #060e0f;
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
.dcf .hero-stage-body {
      padding: 24px;
      display: grid;
      grid-template-columns: 1fr 276px;
      gap: 20px;
      align-items: start;
      background: linear-gradient(145deg, #0b1617 0%, #071011 100%);
    }
.dcf .hero-article-mock {
      background: #0d1a1c;
      border: 1px solid rgba(255, 255, 255, 0.08);
      border-radius: 14px;
      padding: 20px;
    }
.dcf .hero-article-mock h3 {
      font-size: 1.25rem;
      font-weight: 800;
      margin-bottom: 6px;
    }
.dcf .hero-article-mock p {
      font-size: 0.85rem;
      color: var(--text-slate);
      margin-bottom: 12px;
    }
.dcf .docify-popup {
      width: 100%;
      border-radius: 14px;
      overflow: hidden;
      background: #0b1516;
      border: 1px solid rgba(45, 212, 191, 0.35);
      box-shadow: 0 22px 48px rgba(0, 0, 0, 0.72);
    }
.dcf .dp-header {
      padding: 16px 16px 14px;
      background: linear-gradient(135deg, #0f766e 0%, #14b8a6 100%);
      color: #f8fafc;
      text-align: center;
    }
.dcf .dp-header-title {
      font-size: 1.15rem;
      font-weight: 800;
      letter-spacing: -0.02em;
      line-height: 1.2;
    }
.dcf .dp-header-sub {
      font-size: 0.74rem;
      color: #ccfbf1;
      opacity: 0.92;
      margin-top: 2px;
    }
.dcf .dp-body {
      padding: 13px;
      display: flex;
      flex-direction: column;
      gap: 8px;
    }
.dcf .dp-btn {
      width: 100%;
      display: flex;
      align-items: center;
      justify-content: space-between;
      gap: 8px;
      padding: 10px 12px;
      border-radius: 8px;
      border: 1px solid rgba(255, 255, 255, 0.08);
      background: #142224;
      color: #f8fafc;
      font-size: 0.8rem;
      font-weight: 600;
      cursor: pointer;
      transition: background var(--transition), border-color var(--transition), transform 0.12s ease;
    }
.dcf .dp-btn:hover {
      background: #1a2d30;
      border-color: rgba(45, 212, 191, 0.45);
      transform: translateY(-1px);
    }
.dcf .dp-btn.active {
      background: rgba(20, 184, 166, 0.2);
      border-color: var(--teal);
      color: #ccfbf1;
    }
.dcf .dp-btn-outline {
      width: 100%;
      display: flex;
      align-items: center;
      justify-content: center;
      gap: 8px;
      padding: 9px 12px;
      border-radius: 8px;
      border: 1.5px solid var(--teal-mid);
      background: rgba(20, 184, 166, 0.08);
      color: var(--teal);
      font-size: 0.78rem;
      font-weight: 800;
      letter-spacing: 0.06em;
      cursor: pointer;
      transition: all var(--transition);
    }
.dcf .dp-btn-outline:hover {
      background: rgba(20, 184, 166, 0.2);
      color: #ccfbf1;
    }
.dcf .dp-theme-row {
      margin-top: 4px;
      padding-top: 10px;
      border-top: 1px solid rgba(255, 255, 255, 0.08);
      display: flex;
      align-items: center;
      justify-content: space-between;
      gap: 8px;
      font-size: 0.72rem;
      color: var(--text-slate);
    }
.dcf .dp-theme-pills {
      display: inline-flex;
      gap: 4px;
    }
.dcf .dp-theme-pill {
      padding: 3px 8px;
      border-radius: 6px;
      border: 1px solid rgba(255, 255, 255, 0.12);
      background: transparent;
      color: var(--text-slate);
      font-size: 0.68rem;
      font-weight: 600;
      cursor: pointer;
    }
.dcf .dp-theme-pill.active {
      background: rgba(45, 212, 191, 0.18);
      border-color: var(--teal);
      color: var(--teal);
    }
.dcf .dp-footer {
      text-align: center;
      font-size: 0.68rem;
      font-family: var(--font-mono);
      color: var(--text-dim);
      padding-top: 4px;
    }
.dcf .trust-strip {
      display: flex;
      flex-wrap: wrap;
      align-items: center;
      justify-content: center;
      gap: 10px 18px;
      font-size: 0.78rem;
      font-weight: 600;
      color: var(--text-slate);
    }
.dcf .trust-strip .sep {
      color: rgba(45, 212, 191, 0.45);
    }
.dcf .studio-grid {
      display: grid;
      grid-template-columns: 300px 1fr;
      gap: 20px;
      margin-top: 28px;
      align-items: start;
    }
.dcf .link-pdf-drawer {
      display: none;
      margin-top: 6px;
      padding: 11px;
      border-radius: 10px;
      background: #071011;
      border: 1px solid rgba(45, 212, 191, 0.25);
      flex-direction: column;
      gap: 8px;
    }
.dcf .link-pdf-drawer.open { display: flex; }
.dcf .link-input {
      width: 100%;
      padding: 8px 10px;
      border-radius: 7px;
      border: 1px solid rgba(45, 212, 191, 0.24);
      background: #040808;
      color: var(--text-white);
      font-size: 0.76rem;
      font-family: var(--font-mono);
      outline: none;
    }
.dcf .preset-btn-list {
      display: flex;
      flex-direction: column;
      gap: 5px;
    }
.dcf .preset-link-btn {
      text-align: left;
      padding: 6px 8px;
      border-radius: 6px;
      border: 1px solid rgba(255, 255, 255, 0.08);
      background: rgba(255, 255, 255, 0.03);
      color: var(--text-light);
      font-size: 0.72rem;
      cursor: pointer;
      transition: border-color 0.15s ease, color 0.15s ease;
    }
.dcf .preset-link-btn:hover {
      border-color: var(--teal);
      color: var(--teal);
    }
.dcf .stage-shell {
      border-radius: 18px;
      border: 1px solid rgba(45, 212, 191, 0.24);
      background: #091314;
      overflow: hidden;
      box-shadow: 0 26px 64px rgba(0, 0, 0, 0.65);
    }
.dcf .stage-tabs-bar {
      display: flex;
      align-items: center;
      justify-content: space-between;
      flex-wrap: wrap;
      gap: 10px;
      padding: 10px 14px;
      background: #0d1a1c;
      border-bottom: 1px solid rgba(45, 212, 191, 0.16);
    }
.dcf .stage-tabs {
      display: inline-flex;
      gap: 6px;
      background: #050c0c;
      padding: 3px;
      border-radius: 9px;
      border: 1px solid rgba(255, 255, 255, 0.08);
    }
.dcf .stage-tab {
      border: none;
      background: transparent;
      color: var(--text-slate);
      font-size: 0.8rem;
      font-weight: 700;
      padding: 6px 13px;
      border-radius: 7px;
      cursor: pointer;
      transition: all var(--transition);
    }
.dcf .stage-tab.active {
      background: rgba(45, 212, 191, 0.18);
      color: var(--teal);
    }
.dcf .mode-badge {
      font-size: 0.72rem;
      font-weight: 700;
      padding: 4px 10px;
      border-radius: var(--radius-pill);
      background: rgba(20, 184, 166, 0.14);
      border: 1px solid rgba(45, 212, 191, 0.35);
      color: #5eead4;
    }
.dcf .select-banner {
      display: none;
      padding: 10px 16px;
      background: rgba(20, 184, 166, 0.18);
      border-bottom: 1px solid rgba(45, 212, 191, 0.4);
      color: #ccfbf1;
      font-size: 0.82rem;
      font-weight: 700;
      text-align: center;
    }
.dcf .select-banner.active { display: block; }
.dcf .source-web-view {
      padding: 16px;
      background: #0a1416;
    }
.dcf .promo-strip {
      padding: 8px 12px;
      border-radius: 8px;
      background: rgba(251, 191, 36, 0.12);
      border: 1px solid rgba(251, 191, 36, 0.32);
      color: #fde68a;
      font-size: 0.75rem;
      font-weight: 600;
      text-align: center;
      margin-bottom: 12px;
    }
.dcf .source-layout {
      display: grid;
      grid-template-columns: 140px 1fr;
      gap: 16px;
    }
.dcf .source-sidebar {
      background: rgba(255, 255, 255, 0.03);
      border: 1px solid rgba(255, 255, 255, 0.07);
      border-radius: 10px;
      padding: 12px;
      font-size: 0.75rem;
      color: var(--text-slate);
      display: flex;
      flex-direction: column;
      gap: 7px;
    }
.dcf .source-main {
      display: flex;
      flex-direction: column;
      gap: 14px;
    }
.dcf .capturable-block {
      position: relative;
      padding: 14px;
      border-radius: 10px;
      background: #0e1d20;
      border: 1px solid rgba(255, 255, 255, 0.07);
      transition: border-color 0.15s ease, background 0.15s ease;
    }
.dcf .select-mode .capturable-block {
      cursor: crosshair;
    }
.dcf .select-mode .capturable-block:hover {
      border: 2px dashed var(--teal);
      background: rgba(45, 212, 191, 0.08);
    }
.dcf .select-mode .capturable-block:hover::after {
      content: "Click to capture section";
      position: absolute;
      top: -11px;
      right: 12px;
      padding: 2px 9px;
      border-radius: 99px;
      background: var(--teal);
      color: #031412;
      font-size: 0.68rem;
      font-weight: 800;
    }
.dcf .source-link {
      color: var(--teal);
      text-decoration: underline;
      text-underline-offset: 2px;
      cursor: pointer;
    }
.dcf .info-table {
      width: 100%;
      border-collapse: collapse;
      font-size: 0.8rem;
      margin-top: 6px;
    }
.dcf .info-table th, .dcf .info-table td {
      padding: 7px 10px;
      border-bottom: 1px solid rgba(255, 255, 255, 0.08);
      text-align: left;
    }
.dcf .info-table th { color: var(--text-slate); font-weight: 600; width: 38%; }
.dcf .cookie-toast {
      margin-top: 12px;
      padding: 9px 12px;
      border-radius: 8px;
      background: rgba(15, 23, 42, 0.9);
      border: 1px solid rgba(148, 163, 184, 0.25);
      display: flex;
      align-items: center;
      justify-content: space-between;
      font-size: 0.72rem;
      color: var(--text-slate);
    }
.dcf .bg-loading-box {
      display: none;
      padding: 64px 24px;
      text-align: center;
      flex-direction: column;
      align-items: center;
      gap: 14px;
    }
.dcf .bg-loading-box.active { display: flex; }
.dcf .spinner {
      width: 38px;
      height: 38px;
      border-radius: 50%;
      border: 3px solid rgba(45, 212, 191, 0.2);
      border-top-color: var(--teal);
      animation: dcf-spin 0.85s linear infinite;
    }
@keyframes dcf-spin { to { transform: rotate(360deg); } }
.dcf .pdf-view { display: none; flex-direction: column; }
.dcf .pdf-view.active { display: flex; }
.dcf .pdf-toolbar {
      display: flex;
      align-items: center;
      justify-content: space-between;
      flex-wrap: wrap;
      gap: 10px;
      padding: 10px 14px;
      background: #0e1c1c;
      border-bottom: 1px solid rgba(45, 212, 191, 0.16);
    }
.dcf .pdf-search-wrap {
      display: inline-flex;
      align-items: center;
      gap: 6px;
      background: #050c0c;
      border: 1px solid rgba(45, 212, 191, 0.24);
      border-radius: 8px;
      padding: 4px 8px;
    }
.dcf .pdf-search-input {
      background: transparent;
      border: none;
      outline: none;
      color: var(--text-white);
      font-size: 0.78rem;
      width: 120px;
    }
.dcf .search-count {
      font-size: 0.72rem;
      font-family: var(--font-mono);
      color: var(--teal);
      min-width: 36px;
      text-align: center;
    }
.dcf .search-nav-btn {
      background: rgba(255, 255, 255, 0.06);
      border: none;
      color: var(--text-light);
      width: 22px;
      height: 22px;
      border-radius: 4px;
      cursor: pointer;
      font-size: 0.72rem;
    }
.dcf .search-nav-btn:hover { background: rgba(45, 212, 191, 0.2); color: var(--teal); }
.dcf .size-pill {
      font-size: 0.72rem;
      font-weight: 700;
      font-family: var(--font-mono);
      padding: 4px 9px;
      border-radius: 99px;
      background: rgba(16, 185, 129, 0.14);
      border: 1px solid rgba(16, 185, 129, 0.35);
      color: #6ee7b7;
    }
.dcf .pdf-stage {
      padding: 20px;
      background: #060b0c;
      display: flex;
      justify-content: center;
    }
.dcf .pdf-paper {
      width: 100%;
      max-width: 680px;
      border-radius: 8px;
      padding: 28px 32px;
      background: #ffffff;
      color: #0f172a;
      box-shadow: 0 18px 46px rgba(0, 0, 0, 0.55);
      transition: background 0.25s ease, color 0.25s ease;
    }
.dcf .pdf-paper.dark-paper {
      background: #0f172a;
      color: #e2e8f0;
      border: 1px solid rgba(45, 212, 191, 0.22);
    }
.dcf .pdf-paper-header {
      display: flex;
      justify-content: space-between;
      align-items: center;
      padding-bottom: 12px;
      border-bottom: 2px solid #14b8a6;
      margin-bottom: 16px;
      font-size: 0.74rem;
      color: #64748b;
    }
.dcf .pdf-paper.dark-paper .pdf-paper-header { color: #94a3b8; }
.dcf .pdf-paper h3 {
      font-size: 1.45rem;
      font-weight: 800;
      margin-bottom: 10px;
      line-height: 1.25;
    }
.dcf .pdf-paper p {
      font-size: 0.9rem;
      line-height: 1.65;
      margin-bottom: 12px;
    }
.dcf .pdf-paper a {
      color: #0f766e;
      text-decoration: underline;
      cursor: pointer;
    }
.dcf .pdf-paper.dark-paper a { color: #2dd4bf; }
.dcf .pdf-paper table {
      width: 100%;
      border-collapse: collapse;
      font-size: 0.82rem;
      margin: 14px 0;
    }
.dcf .pdf-paper th, .dcf .pdf-paper td {
      padding: 8px 10px;
      border: 1px solid #cbd5e1;
      text-align: left;
    }
.dcf .pdf-paper.dark-paper th, .dcf .pdf-paper.dark-paper td {
      border-color: rgba(148, 163, 184, 0.28);
    }
.dcf .pdf-paper th {
      background: #f1f5f9;
      font-weight: 700;
    }
.dcf .pdf-paper.dark-paper th {
      background: #1e293b;
    }
.dcf .pdf-paper mark {
      background: #fde047;
      color: #0f172a;
      border-radius: 2px;
      padding: 0 2px;
    }
.dcf .pdf-paper mark.current-match {
      background: #f97316;
      color: #ffffff;
    }
.dcf .pdf-paper-footer {
      margin-top: 20px;
      padding-top: 10px;
      border-top: 1px solid #e2e8f0;
      display: flex;
      justify-content: space-between;
      font-size: 0.72rem;
      color: #64748b;
    }
.dcf .pdf-paper.dark-paper .pdf-paper-footer {
      border-top-color: rgba(148, 163, 184, 0.2);
      color: #94a3b8;
    }
.dcf .demo-cta-bar {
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
.dcf .comp-grid {
      display: grid;
      grid-template-columns: 1fr 1fr;
      gap: 20px;
      margin-top: 32px;
    }
.dcf .comp-card { padding: 26px; border-radius: var(--radius-lg); }
.dcf .comp-card.static {
      background: rgba(20, 14, 16, 0.72);
      border: 1px solid rgba(248, 113, 113, 0.24);
    }
.dcf .comp-card.vector {
      background: linear-gradient(145deg, rgba(10, 24, 23, 0.88), rgba(9, 20, 24, 0.86));
      border: 1px solid rgba(45, 212, 191, 0.36);
    }
.dcf .comp-list {
      list-style: none;
      display: flex;
      flex-direction: column;
      gap: 12px;
      margin-top: 14px;
      font-size: 0.92rem;
      color: var(--text-light);
    }
.dcf .size-chart-card {
      margin-top: 22px;
      padding: 24px 26px;
    }
.dcf .bar-row {
      display: grid;
      grid-template-columns: 190px 1fr 90px;
      gap: 14px;
      align-items: center;
      margin-top: 14px;
      font-size: 0.84rem;
    }
.dcf .bar-track {
      height: 14px;
      border-radius: 99px;
      background: rgba(255, 255, 255, 0.06);
      overflow: hidden;
    }
.dcf .bar-fill-png {
      height: 100%;
      width: 92%;
      border-radius: 99px;
      background: linear-gradient(90deg, #f87171, #fb7185);
    }
.dcf .bar-fill-pdf {
      height: 100%;
      width: 11%;
      border-radius: 99px;
      background: linear-gradient(90deg, #14b8a6, #2dd4bf);
    }
.dcf .bento-grid {
      display: grid;
      grid-template-columns: repeat(3, 1fr);
      gap: 18px;
      margin-top: 36px;
    }
.dcf .bento-card {
      padding: 24px;
      display: flex;
      flex-direction: column;
      gap: 12px;
    }
.dcf .bento-wide { grid-column: span 2; }
.dcf .bento-icon {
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
.dcf .bento-card h3 { font-size: 1.12rem; font-weight: 700; }
.dcf .bento-card p { font-size: 0.89rem; color: var(--text-slate); }
.dcf .steps-grid {
      display: grid;
      grid-template-columns: repeat(4, 1fr);
      gap: 16px;
      margin-top: 34px;
    }
.dcf .step-card { padding: 22px; }
.dcf .step-num {
      font-size: 1.45rem;
      font-weight: 800;
      font-family: var(--font-mono);
      color: var(--teal);
      margin-bottom: 10px;
    }
.dcf .step-card h3 { font-size: 1rem; font-weight: 700; margin-bottom: 6px; }
.dcf .step-card p { font-size: 0.86rem; color: var(--text-slate); }
.dcf .uc-tabs {
      display: flex;
      flex-wrap: wrap;
      gap: 8px;
      margin: 26px 0 18px;
    }
.dcf .uc-tab {
      padding: 9px 16px;
      border-radius: var(--radius-pill);
      background: rgba(10, 20, 19, 0.85);
      border: 1px solid var(--border-subtle);
      color: var(--text-slate);
      font-size: 0.84rem;
      font-weight: 600;
      cursor: pointer;
      transition: all var(--transition);
    }
.dcf .uc-tab.active {
      background: linear-gradient(135deg, #2dd4bf, #14b8a6);
      color: #031412;
      border-color: transparent;
    }
.dcf .uc-panel {
      padding: 28px;
      display: grid;
      grid-template-columns: 1.1fr 0.9fr;
      gap: 24px;
      align-items: start;
    }
.dcf .uc-list {
      list-style: none;
      display: flex;
      flex-direction: column;
      gap: 10px;
      font-size: 0.92rem;
      color: var(--text-light);
    }
.dcf .specs-grid {
      display: grid;
      grid-template-columns: 1fr 1fr;
      gap: 20px;
      margin-top: 32px;
    }
.dcf .spec-card { padding: 26px; }
.dcf .spec-table {
      width: 100%;
      border-collapse: collapse;
      margin-top: 14px;
      font-size: 0.86rem;
    }
.dcf .spec-table tr { border-bottom: 1px solid rgba(255, 255, 255, 0.06); }
.dcf .spec-table tr:last-child { border-bottom: none; }
.dcf .spec-table th {
      text-align: left;
      padding: 10px 8px 10px 0;
      color: var(--text-slate);
      font-weight: 500;
      width: 44%;
    }
.dcf .spec-table td {
      padding: 10px 0;
      color: var(--text-white);
      font-weight: 600;
    }
.dcf .faq-list {
      max-width: 820px;
      margin: 34px auto 0;
      display: flex;
      flex-direction: column;
      gap: 12px;
    }
.dcf .faq-item {
      border-radius: var(--radius-md);
      background: var(--bg-surface);
      border: 1px solid var(--border-subtle);
      overflow: hidden;
    }
.dcf .faq-q {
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
.dcf .faq-chev {
      color: var(--teal);
      transition: transform var(--transition);
      flex-shrink: 0;
    }
.dcf .faq-item.open .faq-chev { transform: rotate(180deg); }
.dcf .faq-a {
      display: none;
      padding: 0 22px 18px;
      font-size: 0.9rem;
      color: var(--text-slate);
      line-height: 1.65;
    }
.dcf .faq-item.open .faq-a { display: block; }
.dcf .cta-banner {
      padding: 58px 32px;
      border-radius: var(--radius-xl);
      text-align: center;
      background:
        radial-gradient(ellipse 68% 80% at 50% 0%, rgba(45, 212, 191, 0.2), transparent 70%),
        linear-gradient(180deg, rgba(10, 22, 21, 0.95), rgba(5, 11, 11, 0.98));
      border: 1px solid rgba(45, 212, 191, 0.36);
      box-shadow: 0 26px 70px rgba(0, 0, 0, 0.7);
    }
.dcf .cta-banner h2 {
      font-size: clamp(1.9rem, 3.8vw, 2.8rem);
      font-weight: 800;
      letter-spacing: -0.03em;
      margin-bottom: 12px;
    }
.dcf .cta-banner p {
      color: var(--text-slate);
      max-width: 560px;
      margin: 0 auto 26px;
      font-size: 1.02rem;
    }
.dcf .footer {
      border-top: 1px solid rgba(45, 212, 191, 0.14);
      background: #030606;
      padding: 56px 0 32px;
    }
.dcf .footer-grid {
      display: grid;
      grid-template-columns: 1.1fr 0.9fr 1.6fr;
      gap: 36px;
      padding-bottom: 30px;
      border-bottom: 1px solid rgba(255, 255, 255, 0.06);
      margin-bottom: 22px;
    }
.dcf .footer-col-title {
      font-size: 0.72rem;
      font-weight: 700;
      letter-spacing: 0.12em;
      text-transform: uppercase;
      color: var(--text-dim);
      margin-bottom: 14px;
    }
.dcf .footer-subgrid-2 {
      display: grid;
      grid-template-columns: 1fr 1fr;
      gap: 9px 18px;
    }
.dcf .footer-link {
      font-size: 0.85rem;
      color: var(--text-slate);
      transition: color var(--transition);
      display: inline-flex;
      align-items: center;
      gap: 6px;
    }
.dcf .footer-link:hover { color: var(--teal); }
.dcf .footer-link.current { color: var(--teal); font-weight: 700; }
.dcf .current-tag {
      font-size: 0.62rem;
      padding: 1px 6px;
      border-radius: var(--radius-pill);
      background: rgba(45, 212, 191, 0.16);
      color: var(--teal);
    }
.dcf .footer-bottom {
      display: flex;
      justify-content: space-between;
      align-items: center;
      flex-wrap: wrap;
      gap: 12px;
      font-size: 0.8rem;
      color: var(--text-dim);
    }
.dcf .modal-backdrop {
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
.dcf .modal-backdrop.open { display: flex; }
.dcf .modal-box {
      width: 100%;
      max-width: 470px;
      background: var(--bg-surface-solid);
      border: 1px solid var(--border-strong);
      border-radius: var(--radius-lg);
      padding: 26px;
      position: relative;
      box-shadow: 0 30px 80px rgba(0, 0, 0, 0.85);
    }
.dcf .modal-close {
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
.dcf .install-steps {
      list-style: none;
      display: flex;
      flex-direction: column;
      gap: 14px;
      margin: 20px 0 24px;
    }
.dcf .install-steps li {
      display: flex;
      gap: 12px;
      align-items: flex-start;
      font-size: 0.9rem;
      color: var(--text-light);
    }
.dcf .step-badge {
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
.dcf .toast {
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
.dcf .toast.show { opacity: 1; transform: translateY(0); }
@media (max-width: 960px) {
.dcf .nav-links, .dcf .nav-cta-desktop { display: none; }
.dcf .hamburger { display: inline-flex; }
.dcf .hero-stage-body, .dcf .studio-grid, .dcf .comp-grid, .dcf .specs-grid, .dcf .uc-panel, .dcf .footer-grid {
        grid-template-columns: 1fr;
      }
.dcf .bento-grid { grid-template-columns: repeat(2, 1fr); }
.dcf .bento-wide { grid-column: span 2; }
.dcf .steps-grid { grid-template-columns: repeat(2, 1fr); }
}
@media (max-width: 640px) {
.dcf .section { padding: 62px 0; }
.dcf .source-layout, .dcf .bento-grid, .dcf .steps-grid, .dcf .footer-subgrid-2, .dcf .bar-row {
        grid-template-columns: 1fr;
      }
.dcf .bento-wide { grid-column: span 1; }
.dcf .hero-actions .btn { width: 100%; }
.dcf .pdf-paper { padding: 18px; }
}
@media print {
.dcf #demo .eyebrow, .dcf #demo .section-title, .dcf #demo .section-sub, .dcf #demo .studio-popup-wrap, .dcf #demo .stage-tabs-bar, .dcf #demo .select-banner, .dcf #demo .source-web-view, .dcf #demo .bg-loading-box, .dcf #demo .pdf-toolbar, .dcf #demo .demo-cta-bar {
        display: none !important;
      }
.dcf, .dcf {
        background: #ffffff !important;
        color: #0f172a !important;
      }
.dcf .section, .dcf .container, .dcf .studio-grid, .dcf .stage-shell, .dcf .pdf-stage {
        padding: 0 !important;
        margin: 0 !important;
        border: none !important;
        box-shadow: none !important;
        background: #ffffff !important;
        display: block !important;
      }
.dcf .pdf-view { display: block !important; }
.dcf .pdf-paper {
        max-width: 100% !important;
        box-shadow: none !important;
        border: none !important;
        background: #ffffff !important;
        color: #0f172a !important;
      }
body *:not(:has(#pdfPaper)):not(#pdfPaper):not(#pdfPaper *) { display: none !important; }
body :has(#pdfPaper) { position: static !important; overflow: visible !important; min-height: 0 !important; height: auto !important; margin: 0 !important; padding: 0 !important; }
}

/* keep the background layers visible inside LandingLayout */
.dcf .bg-grid, .dcf .bg-glow { z-index: 0; }
.dcf main { position: relative; z-index: 1; }
`;
