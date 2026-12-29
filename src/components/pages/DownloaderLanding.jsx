import React, { useEffect, useRef } from "react";

/* Ported from downloader_by_explified_trello_power_up_landing_page.html. The markup and script are the original ones;
   all CSS is scoped under .dwl. Navbar and Footer come from LandingLayout. */
export default function DownloaderLanding() {
  const host = useRef(null);

  useEffect(() => {
    document.title =
      "Downloader by Explified — Bulk Attachment Export for Trello";
    let meta = document.querySelector('meta[name="description"]');
    if (!meta) {
      meta = document.createElement("meta");
      meta.name = "description";
      document.head.appendChild(meta);
    }
    meta.content =
      "Downloader by Explified — Bulk Attachment Export for Trello";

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
    <div className="dwl">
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
          <svg width="18" height="18" viewBox="0 0 24 24" fill="none" aria-hidden="true">
            <rect x="1" y="1" width="22" height="22" rx="5" fill="#040808" stroke="#2dd4bf" stroke-width="1.6" />
            <path d="M12 5V14.5M12 14.5L8.2 10.7M12 14.5L15.8 10.7" stroke="#ffffff" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" />
            <line x1="6.5" y1="18" x2="17.5" y2="18" stroke="#ffffff" stroke-width="2.2" stroke-linecap="round" />
          </svg>
          <span>Trello Power-Up by Explified • 100+ Boards • File Management</span>
        </div>

        <h1 class="hero-title">
          Bulk export every Trello attachment
          <span class="slate-line">— <span class="highlight">in one click.</span></span>
        </h1>

        <p class="hero-subtitle">
          Stop opening card after card to save files one at a time. Downloader reads every attachment across your board and packages exactly what you need into a single, ready-to-use ZIP.
        </p>

        <div class="hero-ctas">
          <a
            href="https://trello.com/power-ups/6a0c6b648a1bf3ff66abaa8c"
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

        
        <div class="hero-stats-strip" aria-label="Power-Up Highlights">
          <div class="hero-stat-pill"><span>100+</span> Active Boards</div>
          <div class="hero-stat-pill"><span>7</span> File Categories</div>
          <div class="hero-stat-pill"><span>Read-Only</span> Privacy</div>
          <div class="hero-stat-pill"><span>Zero</span> 3rd-Party Servers</div>
        </div>

        
        <div class="hero-board-backdrop" aria-label="Trello Downloader Power-Up Preview">
          <div class="hero-bg-columns" aria-hidden="true">
            <div class="hero-bg-col">
              <div class="hero-bg-card"></div>
              <div class="hero-bg-card"></div>
              <div class="hero-bg-card"></div>
            </div>
            <div class="hero-bg-col">
              <div class="hero-bg-card"></div>
              <div class="hero-bg-card"></div>
            </div>
            <div class="hero-bg-col">
              <div class="hero-bg-card"></div>
              <div class="hero-bg-card"></div>
              <div class="hero-bg-card"></div>
            </div>
          </div>

          <div class="hero-modal-overlay">
            <div class="hm-topbar">
              <div style="display:flex;align-items:center;gap:9px;">
                <svg width="20" height="20" viewBox="0 0 24 24" fill="none" aria-hidden="true">
                  <rect x="1" y="1" width="22" height="22" rx="5" fill="#040808" stroke="#2dd4bf" stroke-width="1.6" />
                  <path d="M12 5V14.5M12 14.5L8.2 10.7M12 14.5L15.8 10.7" stroke="#ffffff" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" />
                  <line x1="6.5" y1="18" x2="17.5" y2="18" stroke="#ffffff" stroke-width="2.2" stroke-linecap="round" />
                </svg>
                <span style="font-size:0.88rem;font-weight:700;">Downloader</span>
              </div>
              <span style="font-size:0.72rem;color:#5eead4;font-weight:600;">Read-Only Connected</span>
            </div>

            <div class="hm-body">
              <div class="hm-count-row">
                <div class="hm-count-big">10 attachments <span>(14.6 MB)</span></div>
                <span style="font-size:0.74rem;color:#94a3b8;">Ready to package</span>
              </div>

              <div class="hm-chip-row">
                <span class="hm-chip active">Images (3)</span>
                <span class="hm-chip active">PDFs (2)</span>
                <span class="hm-chip active">Design (1)</span>
                <span class="hm-chip active">Videos (1)</span>
                <span class="hm-chip">Documents (1)</span>
                <span class="hm-chip">Spreadsheets (1)</span>
              </div>

              <div class="hm-chip-row">
                <span class="hm-chip active">All Dates</span>
                <span class="hm-chip">Today</span>
                <span class="hm-chip">Yesterday</span>
                <span class="hm-chip">Past 7 Days</span>
              </div>

              <div class="hm-toggle-row">
                <span>Split into folders by List • Skip duplicate files</span>
                <span class="mini-switch" aria-hidden="true"></span>
              </div>

              <a href="#demo" class="btn btn-primary" style="width:100%;border-radius:11px;padding:11px;">
                ↓ Start Download (ZIP)
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>

    
    <section id="demo">
      <div class="container">
        <div class="eyebrow">Interactive Simulator</div>
        <h2 class="section-title">
          Filter, preview, and package <span class="muted">before you download.</span>
        </h2>
        <p class="section-subtitle">
          Try the live Downloader experience below—filter 10 sample Trello attachments by type, date, list, or member, toggle duplicate skipping, and inspect the live ZIP folder tree.
        </p>

        <div class="demo-shell">
          <div class="demo-header">
            <div class="demo-header-left">
              <svg width="26" height="26" viewBox="0 0 24 24" fill="none" aria-hidden="true">
                <rect x="1" y="1" width="22" height="22" rx="5" fill="#040808" stroke="#2dd4bf" stroke-width="1.6" />
                <path d="M12 5V14.5M12 14.5L8.2 10.7M12 14.5L15.8 10.7" stroke="#ffffff" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" />
                <line x1="6.5" y1="18" x2="17.5" y2="18" stroke="#ffffff" stroke-width="2.2" stroke-linecap="round" />
              </svg>
              <div>
                <div style="font-size:0.95rem;font-weight:700;">Downloader — Q4 Product &amp; Brand Board</div>
                <div style="font-size:0.75rem;color:var(--text-muted);">10 board attachments scanned • 2 duplicates detected</div>
              </div>
            </div>
            <span class="demo-ready-badge">🔒 Read-Only Access</span>
          </div>

          <div class="demo-body">
            
            <div>
              <span class="filter-section-label">1. Filter by File Type</span>
              <div id="typePills" class="pill-row"></div>
            </div>

            
            <div class="filters-bar-2col">
              <div>
                <span class="filter-section-label">2. Filter by Upload Date</span>
                <div id="datePills" class="pill-row"></div>
              </div>

              <div>
                <span class="filter-section-label">3. Advanced Filters (List &amp; Member)</span>
                <div class="adv-selects">
                  <select id="listFilter" class="demo-select" aria-label="Filter by List">
                    <option value="All">All Lists</option>
                    <option value="Design Assets">Design Assets</option>
                    <option value="Client Deliverables">Client Deliverables</option>
                    <option value="Sprint Docs">Sprint Docs</option>
                    <option value="Marketing">Marketing</option>
                  </select>
                  <select id="memberFilter" class="demo-select" aria-label="Filter by Member">
                    <option value="All">All Members</option>
                    <option value="Maya">Maya</option>
                    <option value="Alex">Alex</option>
                    <option value="Sam">Sam</option>
                  </select>
                </div>
              </div>
            </div>

            
            <div class="demo-workspace">
              
              <div class="workspace-panel">
                <div class="panel-top-row">
                  <span class="panel-title">Live File Preview (<span id="matchingCountLabel">0</span> matching)</span>
                  <button type="button" id="toggleSelectAllBtn" class="select-all-btn">Deselect All</button>
                </div>
                <div id="fileList" class="file-list"></div>
              </div>

              
              <div class="workspace-panel">
                <span class="filter-section-label">Folder Structure Inside ZIP</span>
                <div class="segmented-control" role="group" aria-label="ZIP Folder Structure">
                  <button type="button" class="seg-btn active" data-structure="list">By List</button>
                  <button type="button" class="seg-btn" data-structure="card">By Card</button>
                  <button type="button" class="seg-btn" data-structure="flat">Flat ZIP</button>
                </div>

                <div class="toggle-card">
                  <div>
                    <div style="font-size:0.84rem;font-weight:700;color:#f8fafc;">Skip duplicate files</div>
                    <div id="dupSavingsText" style="font-size:0.74rem;color:var(--text-muted);">
                      Excludes identical files automatically
                    </div>
                  </div>
                  <label class="switch-label" aria-label="Skip duplicate files">
                    <input type="checkbox" id="skipDuplicatesToggle" checked />
                    <span class="switch-slider"></span>
                  </label>
                </div>

                <span class="filter-section-label">Live ZIP Folder Tree Preview</span>
                <div id="zipTreePreview" class="zip-tree-box"></div>
              </div>
            </div>

            
            <div class="summary-bar">
              <div class="summary-metrics">
                <div class="summary-main">
                  Ready to export: <span id="selectedCountLabel">0 files</span> • <span id="selectedSizeLabel">0.0 MB</span>
                </div>
                <div id="summarySubLabel" class="summary-sub">
                  Organized by List • Duplicate skipping enabled
                </div>
              </div>

              <button type="button" id="startDownloadBtn" class="btn btn-primary">
                ↓ Start Download (ZIP)
              </button>

              <div id="downloadProgressWrap" class="progress-wrap">
                <div style="display:flex;justify-content:space-between;font-size:0.78rem;color:#5eead4;font-weight:600;">
                  <span id="progressStatusText">Packaging attachments into ZIP...</span>
                  <span id="progressPercentText">0%</span>
                </div>
                <div class="progress-track">
                  <div id="progressFill" class="progress-fill"></div>
                </div>
              </div>
            </div>
          </div>
        </div>

        
        <div class="demo-bottom-cta">
          <span style="font-size: 0.92rem; color: var(--text-muted);">
            Want to bulk export real attachments from your Trello boards in seconds?
          </span>
          <a
            href="https://trello.com/power-ups/6a0c6b648a1bf3ff66abaa8c"
            target="_blank"
            rel="noopener noreferrer"
            class="btn btn-primary btn-sm"
          >
            Install Downloader on Your Board →
          </a>
        </div>
      </div>
    </section>

    
    <section id="features">
      <div class="container">
        <div class="eyebrow">Key Features</div>
        <h2 class="section-title">
          Full control over every export <span class="muted">— before a single byte downloads.</span>
        </h2>

        <div class="bento-grid">
          
          <div class="card bento-card span-7">
            <div>
              <div class="feature-icon" aria-hidden="true">
                <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                  <polygon points="22 3 2 3 10 12.46 10 19 14 21 14 12.46 22 3" />
                </svg>
              </div>
              <h3>Type Filters Across 7 Categories</h3>
              <p>
                Filter your entire Trello board by Images, PDFs, Documents, Videos, ZIP archives, Spreadsheets, or Design files with instant counts.
              </p>
            </div>
            <div class="ext-pills">
              <span class="ext-pill">.PNG / .JPG</span>
              <span class="ext-pill">.PDF</span>
              <span class="ext-pill">.DOCX</span>
              <span class="ext-pill">.MP4</span>
              <span class="ext-pill">.ZIP</span>
              <span class="ext-pill">.XLSX</span>
              <span class="ext-pill">.FIG / .SVG</span>
            </div>
          </div>

          
          <div class="card bento-card span-5">
            <div>
              <div class="feature-icon" aria-hidden="true">
                <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                  <rect x="3" y="4" width="18" height="18" rx="2" />
                  <line x1="16" y1="2" x2="16" y2="6" />
                  <line x1="8" y1="2" x2="8" y2="6" />
                  <line x1="3" y1="10" x2="21" y2="10" />
                </svg>
              </div>
              <h3>Date &amp; Advanced Filters</h3>
              <p>
                Filter by Today, Yesterday, Past 7 Days, or a custom date range—then narrow down further by List, Label, Member, or specific Cards.
              </p>
            </div>
          </div>

          
          <div class="card bento-card span-6">
            <div>
              <div class="feature-icon" aria-hidden="true">
                <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                  <path d="M1 12s4-8 11-8 11 8 11 8-4 8-11 8-11-8-11-8z" />
                  <circle cx="12" cy="12" r="3" />
                </svg>
              </div>
              <h3>Live Preview &amp; Deselect</h3>
              <p>
                Inspect every matched file—filename, source card, and size—before committing. Uncheck anything you don't need and watch the estimated ZIP size recalculate live.
              </p>
            </div>
          </div>

          
          <div class="card bento-card span-6">
            <div>
              <div class="feature-icon" aria-hidden="true">
                <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                  <path d="M22 19a2 2 0 0 1-2 2H4a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h5l2 3h9a2 2 0 0 1 2 2z" />
                </svg>
              </div>
              <h3>Smart Folder Structure</h3>
              <p>
                Keep exported archives clean and structured. Automatically split your ZIP by List, by Card, or keep everything in a single flat folder.
              </p>
            </div>
          </div>

          
          <div class="card bento-card span-5">
            <div>
              <div class="feature-icon" aria-hidden="true">
                <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                  <rect x="9" y="9" width="13" height="13" rx="2" />
                  <path d="M5 15H4a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2h9a2 2 0 0 1 2 2v1" />
                </svg>
              </div>
              <h3>Automatic Duplicate Skipping</h3>
              <p>
                Identical attachments uploaded across multiple cards are detected and excluded automatically so your ZIP stays lean and clutter-free.
              </p>
            </div>
          </div>

          
          <div class="card bento-card span-7">
            <div style="display:flex;align-items:center;justify-content:space-between;gap:20px;flex-wrap:wrap;">
              <div style="max-width:460px;">
                <div class="feature-icon" aria-hidden="true">
                  <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                    <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z" />
                    <polyline points="9 12 11 14 15 10" />
                  </svg>
                </div>
                <h3>Safe by Design — Read-Only Access</h3>
                <p>
                  Downloader only ever asks for read access to your board's attachments. No data leaves Trello except the ZIP delivered directly to you.
                </p>
              </div>
              <a
                href="https://trello.com/power-ups/6a0c6b648a1bf3ff66abaa8c"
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
    </section>

    
    <section id="how-it-works">
      <div class="container">
        <div class="eyebrow">How It Works</div>
        <h2 class="section-title">
          From Trello board to clean ZIP <span class="muted">in 6 steps.</span>
        </h2>
        <p class="section-subtitle">
          Add Downloader from the
          <a
            href="https://trello.com/power-ups/6a0c6b648a1bf3ff66abaa8c"
            target="_blank"
            rel="noopener noreferrer"
            class="inline-link"
          >
            Trello Power-Up Directory
          </a>
          and bulk export your first board in seconds.
        </p>

        <div class="steps-grid">
          <div class="card step-card">
            <div class="step-num">01</div>
            <h3>Add Downloader from the Power-Ups menu</h3>
            <p>Enable Downloader directly on any Trello board from the Power-Ups directory.</p>
          </div>
          <div class="card step-card">
            <div class="step-num">02</div>
            <h3>Authorize read access (one-time)</h3>
            <p>Grant secure, read-only permission once so Downloader can inspect board attachments.</p>
          </div>
          <div class="card step-card">
            <div class="step-num">03</div>
            <h3>Apply Type, Date, or Advanced filters</h3>
            <p>Narrow down attachments by file type, upload date, list, label, member, or card.</p>
          </div>
          <div class="card step-card">
            <div class="step-num">04</div>
            <h3>Preview &amp; deselect what you don't need</h3>
            <p>Review filenames and sizes live, unchecking any files you want to skip.</p>
          </div>
          <div class="card step-card">
            <div class="step-num">05</div>
            <h3>Choose your folder structure</h3>
            <p>Organize your export automatically by list, by card, or as a flat ZIP archive.</p>
          </div>
          <div class="card step-card">
            <div class="step-num">06</div>
            <h3>Hit Start Download and get your ZIP</h3>
            <p>Downloader packages your selected files into a single ready-to-use ZIP immediately.</p>
          </div>
        </div>
      </div>
    </section>

    
    <section id="use-cases">
      <div class="container">
        <div class="eyebrow">Use Cases</div>
        <h2 class="section-title">
          Built for teams with <span class="muted">file-heavy Trello boards.</span>
        </h2>

        <div class="usecase-layout">
          <div class="usecase-tabs" role="tablist" aria-label="Downloader Use Cases">
            <button type="button" class="usecase-tab active" data-uc="design" role="tab" aria-selected="true">
              <span>Design &amp; Creative Agencies</span>
              <span aria-hidden="true">→</span>
            </button>
            <button type="button" class="usecase-tab" data-uc="pm" role="tab" aria-selected="false">
              <span>Project Managers &amp; Ops</span>
              <span aria-hidden="true">→</span>
            </button>
            <button type="button" class="usecase-tab" data-uc="marketing" role="tab" aria-selected="false">
              <span>Marketing &amp; Content Teams</span>
              <span aria-hidden="true">→</span>
            </button>
            <button type="button" class="usecase-tab" data-uc="handoff" role="tab" aria-selected="false">
              <span>Client Handoffs &amp; Audits</span>
              <span aria-hidden="true">→</span>
            </button>
          </div>

          <div class="card usecase-preview" id="usecasePreview"></div>
        </div>
      </div>
    </section>

    
    <section id="security">
      <div class="container">
        <div class="eyebrow">Security &amp; Privacy</div>
        <h2 class="section-title">
          Safe by design. <span class="muted">Read-only by default.</span>
        </h2>

        <div class="security-grid">
          <div>
            <p class="section-subtitle">
              Your Trello files stay yours. Downloader is architected from the ground up for strict privacy and zero external retention.
            </p>
            <ul class="security-points">
              <li>
                <span class="check-circle">✓</span>
                <span><strong style="color:#fff;">Read-Only Trello Access:</strong> Downloader never requests write or delete permissions on your boards or cards.</span>
              </li>
              <li>
                <span class="check-circle">✓</span>
                <span><strong style="color:#fff;">Zero Third-Party Servers:</strong> Nothing is uploaded, cached, or stored on any external server.</span>
              </li>
              <li>
                <span class="check-circle">✓</span>
                <span><strong style="color:#fff;">Direct-to-Browser ZIP Delivery:</strong> Files are packaged and delivered straight to your device as a clean ZIP.</span>
              </li>
            </ul>
          </div>

          <div class="auth-mockup" aria-label="One-Time Read-Only Authorization Preview">
            <div style="display:flex;align-items:center;gap:10px;margin-bottom:14px;">
              <svg width="24" height="24" viewBox="0 0 24 24" fill="none" aria-hidden="true">
                <rect x="1" y="1" width="22" height="22" rx="5" fill="#040808" stroke="#2dd4bf" stroke-width="1.6" />
                <path d="M12 5V14.5M12 14.5L8.2 10.7M12 14.5L15.8 10.7" stroke="#ffffff" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" />
                <line x1="6.5" y1="18" x2="17.5" y2="18" stroke="#ffffff" stroke-width="2.2" stroke-linecap="round" />
              </svg>
              <span style="font-size:0.96rem;font-weight:700;">Authorization</span>
            </div>
            <p style="font-size:0.86rem;color:#cbd5e1;margin-bottom:16px;">
              We need your one-time authorization to read this board's attachments. Only read access is requested. No data is sent to any third-party server.
            </p>
            <div style="display:flex;gap:10px;flex-wrap:wrap;">
              <a
                href="https://trello.com/power-ups/6a0c6b648a1bf3ff66abaa8c"
                target="_blank"
                rel="noopener noreferrer"
                class="btn btn-primary btn-sm"
                style="border-radius:9px;"
              >
                🔒 Authorize Read-Only
              </a>
              <span class="btn btn-secondary btn-sm" style="border-radius:9px;cursor:default;">One-time setup</span>
            </div>
          </div>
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
              <span>Does Downloader store my files on external servers?</span>
              <span class="faq-icon" aria-hidden="true">+</span>
            </button>
            <div class="faq-answer">
              <div class="faq-answer-inner">
                No. Downloader only asks for read-only access to your Trello board's attachments. No data is sent to or stored on any third-party server—only the ZIP delivered directly to you.
              </div>
            </div>
          </div>

          <div class="faq-item">
            <button type="button" class="faq-question" aria-expanded="false">
              <span>Can I export only specific file types like PDFs or images?</span>
              <span class="faq-icon" aria-hidden="true">+</span>
            </button>
            <div class="faq-answer">
              <div class="faq-answer-inner">
                Yes! You can filter by Images, PDFs, Documents, Videos, ZIP files, Spreadsheets, and Design files, and combine those with Date, List, Label, Member, or Card filters.
              </div>
            </div>
          </div>

          <div class="faq-item">
            <button type="button" class="faq-question" aria-expanded="false">
              <span>How does duplicate skipping work?</span>
              <span class="faq-icon" aria-hidden="true">+</span>
            </button>
            <div class="faq-answer">
              <div class="faq-answer-inner">
                When "Skip duplicate files" is enabled, Downloader automatically identifies identical attachments that appear across multiple cards and includes only a single copy in your ZIP.
              </div>
            </div>
          </div>

          <div class="faq-item">
            <button type="button" class="faq-question" aria-expanded="false">
              <span>How are folders organized inside the ZIP?</span>
              <span class="faq-icon" aria-hidden="true">+</span>
            </button>
            <div class="faq-answer">
              <div class="faq-answer-inner">
                You choose before downloading: split attachments into folders by Trello List, by individual Trello Card, or export everything into a single Flat ZIP folder.
              </div>
            </div>
          </div>

          <div class="faq-item">
            <button type="button" class="faq-question" aria-expanded="false">
              <span>Do I need to authorize every time?</span>
              <span class="faq-icon" aria-hidden="true">+</span>
            </button>
            <div class="faq-answer">
              <div class="faq-answer-inner">
                No. Read-only authorization is a quick one-time step. Once connected, you can open Downloader on your board and export attachments anytime in one click.
              </div>
            </div>
          </div>

          <div class="faq-item">
            <button type="button" class="faq-question" aria-expanded="false">
              <span>Is it free to add to my Trello board?</span>
              <span class="faq-icon" aria-hidden="true">+</span>
            </button>
            <div class="faq-answer">
              <div class="faq-answer-inner">
                Yes, you can add Downloader directly to your Trello board from the Trello Power-Up Directory with zero external accounts or complex setup.
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>

    
    <section style="padding-top: 20px;">
      <div class="container">
        <div class="cta-banner">
          <h2>Ready to export your board in seconds?</h2>
          <p>
            Stop saving Trello attachments one card at a time. Filter, preview, and download a clean ZIP in one click.
          </p>
          <div style="display:flex;flex-wrap:wrap;justify-content:center;gap:14px;">
            <a
              href="https://trello.com/power-ups/6a0c6b648a1bf3ff66abaa8c"
              target="_blank"
              rel="noopener noreferrer"
              class="btn btn-primary"
            >
              Add Downloader to Trello <span aria-hidden="true">→</span>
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
        <svg width="38" height="38" viewBox="0 0 24 24" fill="none" aria-hidden="true">
          <rect x="1" y="1" width="22" height="22" rx="5" fill="#040808" stroke="#2dd4bf" stroke-width="1.6" />
          <path d="M12 5V14.5M12 14.5L8.2 10.7M12 14.5L15.8 10.7" stroke="#ffffff" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" />
          <line x1="6.5" y1="18" x2="17.5" y2="18" stroke="#ffffff" stroke-width="2.2" stroke-linecap="round" />
        </svg>
        <div>
          <h3 id="modalTitle" style="font-size:1.15rem;font-weight:700;">Quick Install Guide</h3>
          <p style="font-size:0.82rem;color:var(--text-muted);">Downloader by Explified • Trello Power-Up</p>
        </div>
      </div>

      <ol class="modal-steps">
        <li>
          <span class="modal-step-badge">1</span>
          <span>Open the official Downloader listing in the Trello Power-Up Directory.</span>
        </li>
        <li>
          <span class="modal-step-badge">2</span>
          <span>Click <strong style="color:#fff;">Add Power-Up</strong> and select any Trello board with attachments.</span>
        </li>
        <li>
          <span class="modal-step-badge">3</span>
          <span>Authorize read-only access once, filter your files, and download a clean ZIP.</span>
        </li>
      </ol>

      <div class="modal-actions">
        <a
          href="https://trello.com/power-ups/6a0c6b648a1bf3ff66abaa8c"
          target="_blank"
          rel="noopener noreferrer"
          class="btn btn-primary"
        >
          Open Downloader in Trello Directory →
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

  const POWER_UP_URL = "https://trello.com/power-ups/6a0c6b648a1bf3ff66abaa8c";

  /* ----------------------------------------------------------------------
         1. MOBILE MENU
         ---------------------------------------------------------------------- */
  const toastEl = root.querySelector("#toast");
  let toastTimer;
  function showToast(msg) {
    toastEl.textContent = msg;
    toastEl.classList.add("show");
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => toastEl.classList.remove("show"), 3200);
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
      showToast("Downloader Power-Up link copied to clipboard!");
      setTimeout(() => {
        copyPowerUpBtn.textContent = "Copy Power-Up Link";
      }, 2000);
    } catch (err) {
      showToast("Link: " + POWER_UP_URL);
    }
    document.body.removeChild(temp);
  });

  /* ----------------------------------------------------------------------
         4. INTERACTIVE DOWNLOADER SIMULATOR
         ---------------------------------------------------------------------- */
  const attachments = [
    {
      id: 1,
      name: "hero-banner-final.png",
      type: "Images",
      list: "Design Assets",
      card: "Homepage Redesign",
      member: "Maya",
      date: "Today",
      sizeMB: 1.4,
      duplicateOf: null,
      selected: true,
    },
    {
      id: 2,
      name: "brand-guidelines-v2.pdf",
      type: "PDFs",
      list: "Client Deliverables",
      card: "Brand Handoff",
      member: "Alex",
      date: "Today",
      sizeMB: 2.3,
      duplicateOf: null,
      selected: true,
    },
    {
      id: 3,
      name: "q4-launch-demo.mp4",
      type: "Videos",
      list: "Marketing",
      card: "Product Hunt Teaser",
      member: "Sam",
      date: "Yesterday",
      sizeMB: 4.8,
      duplicateOf: null,
      selected: true,
    },
    {
      id: 4,
      name: "design-system-v3.fig",
      type: "Design",
      list: "Design Assets",
      card: "Component Library",
      member: "Maya",
      date: "Yesterday",
      sizeMB: 1.9,
      duplicateOf: null,
      selected: true,
    },
    {
      id: 5,
      name: "sprint-42-retro.docx",
      type: "Documents",
      list: "Sprint Docs",
      card: "Sprint 42 Notes",
      member: "Alex",
      date: "Past 7 Days",
      sizeMB: 0.4,
      duplicateOf: null,
      selected: true,
    },
    {
      id: 6,
      name: "q4-budget-tracker.xlsx",
      type: "Spreadsheets",
      list: "Sprint Docs",
      card: "Finance Review",
      member: "Sam",
      date: "Past 7 Days",
      sizeMB: 0.6,
      duplicateOf: null,
      selected: true,
    },
    {
      id: 7,
      name: "icon-pack-svg.zip",
      type: "ZIP",
      list: "Design Assets",
      card: "Mobile Icon Set",
      member: "Maya",
      date: "Past 7 Days",
      sizeMB: 0.9,
      duplicateOf: null,
      selected: true,
    },
    {
      id: 8,
      name: "brand-guidelines-v2.pdf",
      type: "PDFs",
      list: "Marketing",
      card: "Press Kit Assets",
      member: "Sam",
      date: "Today",
      sizeMB: 2.3,
      duplicateOf: 2,
      selected: true,
    },
    {
      id: 9,
      name: "hero-banner-final.png",
      type: "Images",
      list: "Client Deliverables",
      card: "Final Approval",
      member: "Maya",
      date: "Older",
      sizeMB: 1.4,
      duplicateOf: 1,
      selected: true,
    },
    {
      id: 10,
      name: "social-card-dark.png",
      type: "Images",
      list: "Marketing",
      card: "Launch Graphics",
      member: "Alex",
      date: "Yesterday",
      sizeMB: 0.8,
      duplicateOf: null,
      selected: true,
    },
  ];

  const fileTypes = [
    "All",
    "Images",
    "PDFs",
    "Documents",
    "Design",
    "Spreadsheets",
    "Videos",
    "ZIP",
  ];
  const dateOptions = ["All Dates", "Today", "Yesterday", "Past 7 Days"];

  let activeType = "All";
  let activeDate = "All Dates";
  let activeList = "All";
  let activeMember = "All";
  let folderStructure = "list";
  let skipDuplicates = true;
  let isDownloading = false;

  const typePillsEl = root.querySelector("#typePills");
  const datePillsEl = root.querySelector("#datePills");
  const listFilterEl = root.querySelector("#listFilter");
  const memberFilterEl = root.querySelector("#memberFilter");
  const fileListEl = root.querySelector("#fileList");
  const matchingCountLabel = root.querySelector("#matchingCountLabel");
  const toggleSelectAllBtn = root.querySelector("#toggleSelectAllBtn");
  const skipDuplicatesToggle = root.querySelector("#skipDuplicatesToggle");
  const dupSavingsText = root.querySelector("#dupSavingsText");
  const zipTreePreview = root.querySelector("#zipTreePreview");
  const selectedCountLabel = root.querySelector("#selectedCountLabel");
  const selectedSizeLabel = root.querySelector("#selectedSizeLabel");
  const summarySubLabel = root.querySelector("#summarySubLabel");
  const startDownloadBtn = root.querySelector("#startDownloadBtn");
  const downloadProgressWrap = root.querySelector("#downloadProgressWrap");
  const progressFill = root.querySelector("#progressFill");
  const progressStatusText = root.querySelector("#progressStatusText");
  const progressPercentText = root.querySelector("#progressPercentText");

  function matchesDate(fileDate, filter) {
    if (filter === "All Dates") return true;
    if (filter === "Today") return fileDate === "Today";
    if (filter === "Yesterday") return fileDate === "Yesterday";
    if (filter === "Past 7 Days")
      return ["Today", "Yesterday", "Past 7 Days"].includes(fileDate);
    return true;
  }

  function getFilteredFiles() {
    return attachments.filter((f) => {
      if (activeType !== "All" && f.type !== activeType) return false;
      if (!matchesDate(f.date, activeDate)) return false;
      if (activeList !== "All" && f.list !== activeList) return false;
      if (activeMember !== "All" && f.member !== activeMember) return false;
      return true;
    });
  }

  function renderFilterPills() {
    typePillsEl.innerHTML = "";
    fileTypes.forEach((type) => {
      const count =
        type === "All"
          ? attachments.length
          : attachments.filter((f) => f.type === type).length;
      const btn = document.createElement("button");
      btn.type = "button";
      btn.className = "filter-pill" + (activeType === type ? " active" : "");
      btn.innerHTML = `<span>${type}</span><span class="pill-count">${count}</span>`;
      btn.addEventListener("click", () => {
        activeType = type;
        renderAll();
      });
      typePillsEl.appendChild(btn);
    });

    datePillsEl.innerHTML = "";
    dateOptions.forEach((d) => {
      const btn = document.createElement("button");
      btn.type = "button";
      btn.className = "filter-pill" + (activeDate === d ? " active" : "");
      btn.textContent = d;
      btn.addEventListener("click", () => {
        activeDate = d;
        renderAll();
      });
      datePillsEl.appendChild(btn);
    });
  }

  function renderFileListAndSummary() {
    const filtered = getFilteredFiles();
    matchingCountLabel.textContent = filtered.length;

    const seenNames = new Set();
    let skippedCount = 0;
    let skippedMB = 0;
    const finalExportFiles = [];

    fileListEl.innerHTML = "";
    if (filtered.length === 0) {
      fileListEl.innerHTML =
        '<div style="padding:18px;text-align:center;font-size:0.84rem;color:#64748b;">No attachments match your current filters.</div>';
    }

    filtered.forEach((file) => {
      const isDupInSet = seenNames.has(file.name);
      seenNames.add(file.name);
      const isAutoSkipped = skipDuplicates && isDupInSet;

      if (isAutoSkipped) {
        skippedCount++;
        skippedMB += file.sizeMB;
      } else if (file.selected) {
        finalExportFiles.push(file);
      }

      const row = document.createElement("div");
      row.className = "file-row" + (isAutoSkipped ? " skipped-dup" : "");
      row.innerHTML = `
            <div class="file-row-left">
              <input type="checkbox" class="file-checkbox" ${file.selected && !isAutoSkipped ? "checked" : ""} ${isAutoSkipped ? "disabled" : ""} aria-label="Select ${file.name}" />
              <span class="type-badge type-${file.type}">${file.type.slice(0, 4)}</span>
              <div class="file-info">
                <div class="file-name">
                  <span>${file.name}</span>
                  ${file.duplicateOf ? '<span class="dup-badge">' + (isAutoSkipped ? "Duplicate Skipped" : "Duplicate") + "</span>" : ""}
                </div>
                <div class="file-meta">
                  <span>${file.list}</span>
                  <span>•</span>
                  <span>${file.card}</span>
                  <span>•</span>
                  <span>${file.date}</span>
                </div>
              </div>
            </div>
            <span class="file-size">${file.sizeMB.toFixed(1)} MB</span>
          `;

      const cb = row.querySelector(".file-checkbox");
      cb.addEventListener("change", () => {
        file.selected = cb.checked;
        renderFileListAndSummary();
      });

      fileListEl.appendChild(row);
    });

    // Update Select All / Deselect All button text
    const selectable = filtered.filter(
      (f) => !(skipDuplicates && f.duplicateOf),
    );
    const allSelected =
      selectable.length > 0 && selectable.every((f) => f.selected);
    toggleSelectAllBtn.textContent = allSelected
      ? "Deselect All"
      : "Select All";

    // Duplicate savings text
    if (skipDuplicates && skippedCount > 0) {
      dupSavingsText.textContent = `Skipping ${skippedCount} duplicate${skippedCount > 1 ? "s" : ""} (saving ${skippedMB.toFixed(1)} MB)`;
    } else if (skipDuplicates) {
      dupSavingsText.textContent = "No duplicates in current filter";
    } else {
      dupSavingsText.textContent = "Duplicate skipping turned off";
    }

    // Update Summary
    const totalMB = finalExportFiles.reduce((acc, f) => acc + f.sizeMB, 0);
    selectedCountLabel.textContent = `${finalExportFiles.length} file${finalExportFiles.length === 1 ? "" : "s"}`;
    selectedSizeLabel.textContent = `${totalMB.toFixed(1)} MB`;
    const structLabel =
      folderStructure === "list"
        ? "By List"
        : folderStructure === "card"
          ? "By Card"
          : "Flat ZIP";
    summarySubLabel.textContent = `Organized ${structLabel} • Duplicate skipping ${skipDuplicates ? "enabled" : "disabled"}`;

    renderZipTree(finalExportFiles);
  }

  function renderZipTree(files) {
    if (!files.length) {
      zipTreePreview.innerHTML =
        '<div style="color:#64748b;">Select at least one file to preview the ZIP structure.</div>';
      return;
    }

    let html = `<div class="tree-root">📦 trello-board-export.zip</div>`;

    if (folderStructure === "flat") {
      files.forEach((f) => {
        html += `<div class="tree-file flat">├── ${f.name}</div>`;
      });
    } else {
      const key = folderStructure === "list" ? "list" : "card";
      const groups = {};
      files.forEach((f) => {
        if (!groups[f[key]]) groups[f[key]] = [];
        groups[f[key]].push(f.name);
      });
      Object.keys(groups).forEach((folderName) => {
        html += `<div class="tree-folder">📁 ${folderName}/</div>`;
        groups[folderName].forEach((fileName) => {
          html += `<div class="tree-file">└── ${fileName}</div>`;
        });
      });
    }
    zipTreePreview.innerHTML = html;
  }

  function renderAll() {
    renderFilterPills();
    renderFileListAndSummary();
  }

  listFilterEl.addEventListener("change", () => {
    activeList = listFilterEl.value;
    renderFileListAndSummary();
  });

  memberFilterEl.addEventListener("change", () => {
    activeMember = memberFilterEl.value;
    renderFileListAndSummary();
  });

  toggleSelectAllBtn.addEventListener("click", () => {
    const filtered = getFilteredFiles();
    const shouldSelect = toggleSelectAllBtn.textContent === "Select All";
    filtered.forEach((f) => {
      f.selected = shouldSelect;
    });
    renderFileListAndSummary();
  });

  root.querySelectorAll(".seg-btn").forEach((btn) => {
    btn.addEventListener("click", () => {
      root
        .querySelectorAll(".seg-btn")
        .forEach((b) => b.classList.remove("active"));
      btn.classList.add("active");
      folderStructure = btn.dataset.structure;
      renderFileListAndSummary();
    });
  });

  skipDuplicatesToggle.addEventListener("change", () => {
    skipDuplicates = skipDuplicatesToggle.checked;
    renderFileListAndSummary();
  });

  // Simulated ZIP Packaging Progress
  startDownloadBtn.addEventListener("click", () => {
    if (isDownloading) return;
    const countText = selectedCountLabel.textContent;
    if (countText.startsWith("0 ")) {
      showToast("Please select at least one attachment to export.");
      return;
    }
    isDownloading = true;
    downloadProgressWrap.classList.add("active");
    progressFill.style.width = "0%";
    progressPercentText.textContent = "0%";
    progressStatusText.textContent = "Packaging attachments into ZIP...";

    let pct = 0;
    const interval = setInterval(() => {
      pct += 20;
      if (pct >= 100) {
        pct = 100;
        clearInterval(interval);
        progressFill.style.width = "100%";
        progressPercentText.textContent = "100%";
        progressStatusText.textContent = "ZIP ready!";
        const structLabel =
          folderStructure === "list"
            ? "By List"
            : folderStructure === "card"
              ? "By Card"
              : "Flat";
        showToast(
          `Packaged trello-board-export.zip (${countText}, ${structLabel})!`,
        );
        setTimeout(() => {
          downloadProgressWrap.classList.remove("active");
          isDownloading = false;
        }, 1400);
      } else {
        progressFill.style.width = pct + "%";
        progressPercentText.textContent = pct + "%";
      }
    }, 160);
  });

  renderAll();

  /* ----------------------------------------------------------------------
         5. USE CASES SWITCHER
         ---------------------------------------------------------------------- */
  const useCases = {
    design: {
      tag: "Design & Creative Agencies",
      title: "Export approved design assets into client-ready folders",
      sample:
        'Filter by List: "Approved" + Type: Images & Design (.PNG, .SVG, .FIG). Organize By Card so every deliverable lands in its own clean folder.',
      desc: "Eliminate hours of clicking through Trello cards at the end of a design sprint.",
    },
    pm: {
      tag: "Project Managers & Ops",
      title: "Archive quarterly PDFs, invoices, and spreadsheets",
      sample:
        "Filter by Type: PDFs & Spreadsheets + Date: Past 7 Days or All Dates. Export By List before archiving or closing a quarterly board.",
      desc: "Keep permanent, structured local backups of every critical project document in one click.",
    },
    marketing: {
      tag: "Marketing & Content Teams",
      title: "Grab all campaign videos and images from the Past 7 Days",
      sample:
        "Filter by Type: Videos & Images + Date: Past 7 Days. Export as a Flat ZIP ready for immediate upload to social schedulers or ad managers.",
      desc: "Collect fresh creative assets across every campaign card in seconds.",
    },
    handoff: {
      tag: "Client Handoffs & Audits",
      title: "One-click clean ZIP with duplicates stripped automatically",
      sample:
        'Enable "Skip duplicate files" + Organize By Card. Deliver a spotless, de-duplicated archive to clients or compliance auditors.',
      desc: "Ensure zero bloated archives or redundant copies ever reach your clients.",
    },
  };

  const usecasePreview = root.querySelector("#usecasePreview");
  const usecaseTabs = root.querySelectorAll(".usecase-tab");

  function renderUseCase(key) {
    const d = useCases[key];
    usecasePreview.innerHTML = `
          <span class="nav-product-badge" style="margin-bottom:14px;">${d.tag}</span>
          <h3 style="font-size:1.3rem;font-weight:700;margin-bottom:6px;">${d.title}</h3>
          <div class="usecase-box">${d.sample}</div>
          <p style="font-size:0.92rem;color:var(--text-muted);line-height:1.65;">${d.desc}</p>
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
  renderUseCase("design");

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
.dwl {
      --bg-obsidian: #040808;
      --bg-card: rgba(13, 31, 31, 0.7);
      --bg-card-solid: #091414;
      --bg-panel: #0b1617;
      --bg-input: #060d0e;
      --border-subtle: rgba(45, 212, 191, 0.14);
      --border-strong: rgba(45, 212, 191, 0.36);
      --accent-teal: #2dd4bf;
      --accent-teal-dark: #14b8a6;
      --accent-glow: rgba(45, 212, 191, 0.34);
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
.dwl *,
.dwl *::before,
.dwl *::after {
      box-sizing: border-box;
      margin: 0;
      padding: 0;
    }
.dwl {
      scroll-behavior: smooth;
      background-color: var(--bg-obsidian);
      color: var(--text-white);
      font-family: var(--font-sans);
      -webkit-font-smoothing: antialiased;
      -moz-osx-font-smoothing: grayscale;
    }
.dwl {
      background-color: var(--bg-obsidian);
      color: var(--text-white);
      line-height: 1.6;
      overflow-x: hidden;
      position: relative;
    }
.dwl .bg-grid-layer {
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
.dwl .bg-glow-top {
      position: fixed;
      top: -190px;
      left: 50%;
      transform: translateX(-50%);
      width: 960px;
      max-width: 125vw;
      height: 540px;
      background: radial-gradient(
        ellipse at center,
        rgba(45, 212, 191, 0.16) 0%,
        rgba(20, 184, 166, 0.06) 44%,
        transparent 72%
      );
      z-index: -1;
      pointer-events: none;
    }
.dwl a { color: inherit; text-decoration: none; }
.dwl button,
.dwl input,
.dwl select { font-family: inherit; color: inherit; }
.dwl .container {
      width: 100%;
      max-width: 1180px;
      margin: 0 auto;
      padding: 0 20px;
    }
.dwl section {
      padding: 88px 0;
      position: relative;
    }
.dwl .btn {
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
.dwl .btn-primary {
      background: linear-gradient(135deg, #2dd4bf 0%, #14b8a6 100%);
      color: #040808;
      box-shadow: 0 0 28px rgba(45, 212, 191, 0.36), inset 0 1px 0 rgba(255, 255, 255, 0.45);
    }
.dwl .btn-primary:hover {
      transform: translateY(-2px);
      box-shadow: 0 8px 36px rgba(45, 212, 191, 0.55), inset 0 1px 0 rgba(255, 255, 255, 0.55);
    }
.dwl .btn-secondary {
      background: rgba(9, 20, 20, 0.85);
      color: var(--text-white);
      border-color: var(--border-strong);
      backdrop-filter: blur(8px);
    }
.dwl .btn-secondary:hover {
      background: rgba(20, 184, 166, 0.12);
      border-color: var(--accent-teal);
      transform: translateY(-2px);
    }
.dwl .btn-ghost {
      background: transparent;
      color: var(--text-muted);
      padding: 10px 16px;
      font-weight: 600;
    }
.dwl .btn-ghost:hover { color: var(--accent-teal); }
.dwl .btn-sm { padding: 9px 18px; font-size: 0.85rem; }
.dwl .card {
      background: linear-gradient(180deg, var(--bg-card) 0%, rgba(7, 17, 17, 0.94) 100%);
      border: 1px solid var(--border-subtle);
      border-radius: var(--radius-lg);
      backdrop-filter: blur(12px);
      -webkit-backdrop-filter: blur(12px);
      transition: border-color var(--transition), transform var(--transition), box-shadow var(--transition);
    }
.dwl .card:hover {
      border-color: var(--border-strong);
      transform: translateY(-2px);
      box-shadow: 0 18px 42px -18px rgba(0, 0, 0, 0.82), 0 0 28px -10px rgba(45, 212, 191, 0.18);
    }
.dwl .eyebrow {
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
.dwl .eyebrow::before {
      content: '';
      width: 24px;
      height: 1.5px;
      background: var(--accent-teal);
    }
.dwl .section-title {
      font-size: clamp(2rem, 4vw, 2.85rem);
      font-weight: 800;
      letter-spacing: -0.03em;
      line-height: 1.12;
      margin-bottom: 14px;
    }
.dwl .section-title .muted { color: var(--text-slate); }
.dwl .section-subtitle {
      color: var(--text-muted);
      font-size: 1.04rem;
      max-width: 660px;
    }
.dwl .hamburger {
      display: none;
      background: rgba(9, 20, 20, 0.9);
      border: 1px solid var(--border-subtle);
      border-radius: 10px;
      width: 42px;
      height: 42px;
      align-items: center;
      justify-content: center;
      cursor: pointer;
    }
.dwl .hero {
      padding: 72px 0 56px;
      text-align: center;
    }
.dwl .hero-badge {
      display: inline-flex;
      align-items: center;
      gap: 10px;
      padding: 7px 16px 7px 9px;
      border-radius: var(--radius-pill);
      background: rgba(9, 20, 20, 0.92);
      border: 1px solid var(--border-strong);
      font-size: 0.78rem;
      font-weight: 700;
      letter-spacing: 0.08em;
      text-transform: uppercase;
      color: #cbd5e1;
      margin-bottom: 28px;
      box-shadow: 0 0 26px rgba(45, 212, 191, 0.14);
    }
.dwl .hero-title {
      font-size: clamp(2.45rem, 5.6vw, 4.35rem);
      font-weight: 800;
      line-height: 1.08;
      letter-spacing: -0.035em;
      max-width: 920px;
      margin: 0 auto 22px;
    }
.dwl .hero-title .slate-line {
      display: block;
      color: var(--text-slate);
      margin-top: 8px;
    }
.dwl .hero-title .highlight {
      color: var(--accent-teal);
      position: relative;
      display: inline-block;
    }
.dwl .hero-title .highlight::after {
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
.dwl .hero-subtitle {
      font-size: clamp(1rem, 1.5vw, 1.15rem);
      color: var(--text-muted);
      max-width: 720px;
      margin: 0 auto 34px;
      line-height: 1.65;
    }
.dwl .hero-ctas {
      display: flex;
      flex-wrap: wrap;
      align-items: center;
      justify-content: center;
      gap: 14px;
      margin-bottom: 36px;
    }
.dwl .hero-stats-strip {
      display: flex;
      flex-wrap: wrap;
      align-items: center;
      justify-content: center;
      gap: 10px 18px;
      margin-bottom: 48px;
    }
.dwl .hero-stat-pill {
      display: inline-flex;
      align-items: center;
      gap: 7px;
      padding: 6px 14px;
      border-radius: var(--radius-pill);
      background: rgba(13, 31, 31, 0.6);
      border: 1px solid rgba(45, 212, 191, 0.16);
      font-size: 0.78rem;
      font-weight: 600;
      color: #cbd5e1;
    }
.dwl .hero-stat-pill span { color: var(--accent-teal); font-weight: 700; }
.dwl .hero-board-backdrop {
      max-width: 980px;
      margin: 0 auto;
      border-radius: 24px;
      border: 1px solid rgba(45, 212, 191, 0.25);
      background:
        radial-gradient(ellipse 80% 70% at 50% 0%, rgba(45, 212, 191, 0.12), transparent 65%),
        linear-gradient(145deg, #171026 0%, #241335 45%, #101e2b 100%);
      padding: 24px;
      position: relative;
      box-shadow: 0 34px 90px -20px rgba(0, 0, 0, 0.88), 0 0 60px -15px rgba(45, 212, 191, 0.16);
      text-align: left;
      overflow: hidden;
    }
.dwl .hero-bg-columns {
      display: grid;
      grid-template-columns: repeat(3, 1fr);
      gap: 14px;
      opacity: 0.28;
      filter: blur(1px);
      pointer-events: none;
    }
.dwl .hero-bg-col {
      background: rgba(10, 14, 20, 0.9);
      border-radius: 12px;
      padding: 12px;
      display: flex;
      flex-direction: column;
      gap: 10px;
      min-height: 310px;
    }
.dwl .hero-bg-card {
      background: #1d222b;
      border-radius: 8px;
      height: 54px;
    }
.dwl .hero-modal-overlay {
      position: relative;
      z-index: 2;
      max-width: 620px;
      margin: -290px auto 0;
      border-radius: 18px;
      background: linear-gradient(180deg, #0b161b 0%, #071014 100%);
      border: 1px solid rgba(45, 212, 191, 0.34);
      box-shadow: 0 28px 70px rgba(0, 0, 0, 0.82), 0 0 40px -10px rgba(45, 212, 191, 0.22);
      overflow: hidden;
    }
.dwl .hm-topbar {
      display: flex;
      align-items: center;
      justify-content: space-between;
      padding: 13px 18px;
      background: rgba(4, 10, 12, 0.85);
      border-bottom: 1px solid rgba(45, 212, 191, 0.14);
    }
.dwl .hm-body {
      padding: 18px 20px 20px;
      display: flex;
      flex-direction: column;
      gap: 14px;
    }
.dwl .hm-count-row {
      display: flex;
      align-items: baseline;
      justify-content: space-between;
      flex-wrap: wrap;
      gap: 8px;
    }
.dwl .hm-count-big {
      font-size: 1.25rem;
      font-weight: 800;
      color: #ffffff;
    }
.dwl .hm-count-big span {
      color: var(--accent-teal);
      font-weight: 700;
      font-size: 1rem;
      margin-left: 6px;
    }
.dwl .hm-chip-row {
      display: flex;
      flex-wrap: wrap;
      gap: 7px;
    }
.dwl .hm-chip {
      font-size: 0.72rem;
      font-weight: 600;
      padding: 5px 10px;
      border-radius: 7px;
      background: rgba(255, 255, 255, 0.05);
      border: 1px solid rgba(255, 255, 255, 0.09);
      color: #cbd5e1;
    }
.dwl .hm-chip.active {
      background: rgba(45, 212, 191, 0.16);
      border-color: rgba(45, 212, 191, 0.45);
      color: #5eead4;
    }
.dwl .hm-toggle-row {
      display: flex;
      align-items: center;
      justify-content: space-between;
      padding: 10px 12px;
      border-radius: 10px;
      background: rgba(255, 255, 255, 0.03);
      border: 1px solid rgba(255, 255, 255, 0.07);
      font-size: 0.8rem;
      color: #cbd5e1;
    }
.dwl .mini-switch {
      width: 34px;
      height: 19px;
      border-radius: 20px;
      background: var(--accent-teal);
      position: relative;
      flex-shrink: 0;
    }
.dwl .mini-switch::after {
      content: '';
      position: absolute;
      right: 2px;
      top: 2px;
      width: 15px;
      height: 15px;
      border-radius: 50%;
      background: #040808;
    }
.dwl .demo-shell {
      margin-top: 34px;
      border-radius: 22px;
      border: 1px solid rgba(45, 212, 191, 0.28);
      background: linear-gradient(180deg, #0a1619 0%, #060e10 100%);
      box-shadow: 0 32px 90px -20px rgba(0, 0, 0, 0.88), 0 0 56px -18px rgba(45, 212, 191, 0.16);
      overflow: hidden;
    }
.dwl .demo-header {
      display: flex;
      align-items: center;
      justify-content: space-between;
      padding: 16px 22px;
      background: rgba(4, 10, 11, 0.9);
      border-bottom: 1px solid rgba(45, 212, 191, 0.14);
      gap: 14px;
      flex-wrap: wrap;
    }
.dwl .demo-header-left {
      display: flex;
      align-items: center;
      gap: 12px;
    }
.dwl .demo-ready-badge {
      display: inline-flex;
      align-items: center;
      gap: 6px;
      padding: 5px 12px;
      border-radius: var(--radius-pill);
      background: rgba(45, 212, 191, 0.12);
      border: 1px solid rgba(45, 212, 191, 0.35);
      color: #5eead4;
      font-size: 0.76rem;
      font-weight: 700;
    }
.dwl .demo-body {
      padding: 22px;
      display: flex;
      flex-direction: column;
      gap: 20px;
    }
.dwl .filter-section-label {
      font-size: 0.72rem;
      font-weight: 700;
      letter-spacing: 0.1em;
      text-transform: uppercase;
      color: var(--text-slate);
      margin-bottom: 9px;
      display: block;
    }
.dwl .pill-row {
      display: flex;
      flex-wrap: wrap;
      gap: 8px;
    }
.dwl .filter-pill {
      display: inline-flex;
      align-items: center;
      gap: 6px;
      padding: 7px 13px;
      border-radius: 9px;
      background: rgba(255, 255, 255, 0.03);
      border: 1px solid rgba(255, 255, 255, 0.09);
      color: #cbd5e1;
      font-size: 0.8rem;
      font-weight: 600;
      cursor: pointer;
      transition: all 0.18s ease;
    }
.dwl .filter-pill:hover {
      border-color: rgba(45, 212, 191, 0.4);
      color: #ffffff;
    }
.dwl .filter-pill.active {
      background: rgba(45, 212, 191, 0.16);
      border-color: var(--accent-teal);
      color: #5eead4;
      box-shadow: 0 0 14px rgba(45, 212, 191, 0.18);
    }
.dwl .pill-count {
      font-size: 0.7rem;
      padding: 1px 6px;
      border-radius: 6px;
      background: rgba(0, 0, 0, 0.35);
      color: #94a3b8;
    }
.dwl .filter-pill.active .pill-count {
      background: rgba(45, 212, 191, 0.25);
      color: #ccfbf1;
    }
.dwl .filters-bar-2col {
      display: grid;
      grid-template-columns: 1.3fr 1fr;
      gap: 18px;
      align-items: start;
    }
.dwl .adv-selects {
      display: grid;
      grid-template-columns: 1fr 1fr;
      gap: 10px;
    }
.dwl .demo-select {
      width: 100%;
      background: var(--bg-input);
      border: 1px solid rgba(45, 212, 191, 0.2);
      border-radius: 9px;
      padding: 9px 12px;
      font-size: 0.84rem;
      color: var(--text-white);
      outline: none;
    }
.dwl .demo-select:focus {
      border-color: var(--accent-teal);
      box-shadow: 0 0 0 3px rgba(45, 212, 191, 0.14);
    }
.dwl .demo-workspace {
      display: grid;
      grid-template-columns: 1.32fr 0.88fr;
      gap: 18px;
      align-items: start;
    }
.dwl .workspace-panel {
      background: rgba(6, 13, 15, 0.88);
      border: 1px solid rgba(45, 212, 191, 0.14);
      border-radius: 16px;
      padding: 16px;
    }
.dwl .panel-top-row {
      display: flex;
      align-items: center;
      justify-content: space-between;
      gap: 10px;
      margin-bottom: 12px;
      flex-wrap: wrap;
    }
.dwl .panel-title {
      font-size: 0.88rem;
      font-weight: 700;
      color: #f8fafc;
    }
.dwl .select-all-btn {
      background: rgba(45, 212, 191, 0.1);
      border: 1px solid rgba(45, 212, 191, 0.28);
      color: #5eead4;
      font-size: 0.74rem;
      font-weight: 600;
      padding: 5px 11px;
      border-radius: 7px;
      cursor: pointer;
    }
.dwl .select-all-btn:hover { background: rgba(45, 212, 191, 0.2); }
.dwl .file-list {
      display: flex;
      flex-direction: column;
      gap: 8px;
      max-height: 360px;
      overflow-y: auto;
      padding-right: 4px;
    }
.dwl .file-row {
      display: flex;
      align-items: center;
      justify-content: space-between;
      gap: 12px;
      padding: 10px 12px;
      border-radius: 11px;
      background: rgba(255, 255, 255, 0.025);
      border: 1px solid rgba(255, 255, 255, 0.06);
      transition: border-color 0.18s ease, opacity 0.18s ease;
    }
.dwl .file-row:hover { border-color: rgba(45, 212, 191, 0.26); }
.dwl .file-row.skipped-dup {
      opacity: 0.42;
      border-style: dashed;
    }
.dwl .file-row-left {
      display: flex;
      align-items: center;
      gap: 10px;
      min-width: 0;
    }
.dwl .file-checkbox {
      width: 17px;
      height: 17px;
      accent-color: var(--accent-teal);
      cursor: pointer;
      flex-shrink: 0;
    }
.dwl .type-badge {
      font-size: 0.66rem;
      font-weight: 800;
      padding: 3px 7px;
      border-radius: 6px;
      text-transform: uppercase;
      flex-shrink: 0;
    }
.dwl .type-Images { background: rgba(45, 212, 191, 0.16); color: #5eead4; }
.dwl .type-PDFs { background: rgba(248, 113, 113, 0.18); color: #fca5a5; }
.dwl .type-Documents { background: rgba(96, 165, 250, 0.18); color: #93c5fd; }
.dwl .type-Design { background: rgba(192, 132, 252, 0.18); color: #d8b4fe; }
.dwl .type-Spreadsheets { background: rgba(52, 211, 153, 0.18); color: #6ee7b7; }
.dwl .type-Videos { background: rgba(251, 191, 36, 0.18); color: #fde68a; }
.dwl .type-ZIP { background: rgba(148, 163, 184, 0.2); color: #e2e8f0; }
.dwl .file-info { min-width: 0; }
.dwl .file-name {
      font-size: 0.85rem;
      font-weight: 600;
      color: #f8fafc;
      white-space: nowrap;
      overflow: hidden;
      text-overflow: ellipsis;
      display: flex;
      align-items: center;
      gap: 6px;
    }
.dwl .dup-badge {
      font-size: 0.64rem;
      font-weight: 700;
      padding: 1px 6px;
      border-radius: 5px;
      background: rgba(251, 191, 36, 0.16);
      border: 1px solid rgba(251, 191, 36, 0.35);
      color: #fde68a;
      flex-shrink: 0;
    }
.dwl .file-meta {
      font-size: 0.72rem;
      color: var(--text-slate);
      margin-top: 2px;
      display: flex;
      flex-wrap: wrap;
      gap: 6px;
    }
.dwl .file-size {
      font-size: 0.78rem;
      font-weight: 700;
      color: #94a3b8;
      font-family: var(--font-mono);
      flex-shrink: 0;
    }
.dwl .segmented-control {
      display: grid;
      grid-template-columns: repeat(3, 1fr);
      gap: 6px;
      background: var(--bg-input);
      border: 1px solid rgba(45, 212, 191, 0.18);
      border-radius: 10px;
      padding: 4px;
      margin-bottom: 14px;
    }
.dwl .seg-btn {
      border: none;
      background: transparent;
      color: var(--text-muted);
      font-size: 0.78rem;
      font-weight: 600;
      padding: 7px 6px;
      border-radius: 7px;
      cursor: pointer;
      transition: all 0.18s ease;
    }
.dwl .seg-btn.active {
      background: rgba(45, 212, 191, 0.18);
      color: #5eead4;
      box-shadow: inset 0 0 0 1px rgba(45, 212, 191, 0.4);
    }
.dwl .toggle-card {
      display: flex;
      align-items: center;
      justify-content: space-between;
      gap: 12px;
      padding: 12px 14px;
      border-radius: 11px;
      background: rgba(255, 255, 255, 0.025);
      border: 1px solid rgba(255, 255, 255, 0.07);
      margin-bottom: 14px;
    }
.dwl .switch-label {
      position: relative;
      display: inline-block;
      width: 42px;
      height: 24px;
      flex-shrink: 0;
    }
.dwl .switch-label input {
      opacity: 0;
      width: 0;
      height: 0;
    }
.dwl .switch-slider {
      position: absolute;
      cursor: pointer;
      inset: 0;
      background: #1e293b;
      border-radius: 24px;
      transition: 0.2s;
    }
.dwl .switch-slider::before {
      content: '';
      position: absolute;
      height: 18px;
      width: 18px;
      left: 3px;
      bottom: 3px;
      background: #ffffff;
      border-radius: 50%;
      transition: 0.2s;
    }
.dwl .switch-label input:checked + .switch-slider {
      background: var(--accent-teal);
    }
.dwl .switch-label input:checked + .switch-slider::before {
      transform: translateX(18px);
      background: #040808;
    }
.dwl .zip-tree-box {
      background: var(--bg-input);
      border: 1px solid rgba(45, 212, 191, 0.16);
      border-radius: 11px;
      padding: 12px 14px;
      font-family: var(--font-mono);
      font-size: 0.75rem;
      line-height: 1.65;
      color: #cbd5e1;
      max-height: 225px;
      overflow-y: auto;
    }
.dwl .tree-root { color: var(--accent-teal); font-weight: 700; }
.dwl .tree-folder { color: #fde68a; padding-left: 12px; }
.dwl .tree-file { color: #94a3b8; padding-left: 26px; white-space: nowrap; overflow: hidden; text-overflow: ellipsis; }
.dwl .tree-file.flat { padding-left: 14px; }
.dwl .summary-bar {
      display: flex;
      align-items: center;
      justify-content: space-between;
      flex-wrap: wrap;
      gap: 14px;
      padding: 16px 20px;
      border-radius: 14px;
      background: rgba(4, 11, 12, 0.92);
      border: 1px solid rgba(45, 212, 191, 0.26);
    }
.dwl .summary-metrics {
      display: flex;
      flex-direction: column;
      gap: 2px;
    }
.dwl .summary-main {
      font-size: 1.05rem;
      font-weight: 800;
      color: #ffffff;
    }
.dwl .summary-main span { color: var(--accent-teal); }
.dwl .summary-sub {
      font-size: 0.78rem;
      color: var(--text-muted);
    }
.dwl .progress-wrap {
      display: none;
      width: 100%;
      margin-top: 6px;
    }
.dwl .progress-wrap.active { display: block; }
.dwl .progress-track {
      width: 100%;
      height: 8px;
      border-radius: 99px;
      background: rgba(255, 255, 255, 0.08);
      overflow: hidden;
      margin-top: 6px;
    }
.dwl .progress-fill {
      height: 100%;
      width: 0%;
      background: linear-gradient(90deg, #14b8a6, #2dd4bf, #5eead4);
      border-radius: 99px;
      transition: width 0.14s linear;
    }
.dwl .demo-bottom-cta {
      margin-top: 20px;
      display: flex;
      align-items: center;
      justify-content: space-between;
      gap: 14px;
      flex-wrap: wrap;
      padding: 16px 22px;
      border-radius: var(--radius-md);
      background: rgba(9, 20, 20, 0.84);
      border: 1px solid var(--border-subtle);
    }
.dwl .bento-grid {
      display: grid;
      grid-template-columns: repeat(12, 1fr);
      gap: 20px;
      margin-top: 40px;
    }
.dwl .bento-card {
      padding: 28px;
      display: flex;
      flex-direction: column;
      justify-content: space-between;
      gap: 16px;
    }
.dwl .span-7 { grid-column: span 7; }
.dwl .span-5 { grid-column: span 5; }
.dwl .span-6 { grid-column: span 6; }
.dwl .span-12 { grid-column: span 12; }
.dwl .feature-icon {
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
.dwl .bento-card h3 {
      font-size: 1.22rem;
      font-weight: 700;
      margin-bottom: 8px;
    }
.dwl .bento-card p {
      font-size: 0.93rem;
      color: var(--text-muted);
      line-height: 1.62;
    }
.dwl .ext-pills {
      display: flex;
      flex-wrap: wrap;
      gap: 7px;
    }
.dwl .ext-pill {
      font-size: 0.72rem;
      font-weight: 700;
      font-family: var(--font-mono);
      padding: 4px 10px;
      border-radius: 7px;
      background: rgba(4, 10, 10, 0.75);
      border: 1px solid rgba(45, 212, 191, 0.2);
      color: #5eead4;
    }
.dwl .steps-grid {
      display: grid;
      grid-template-columns: repeat(3, 1fr);
      gap: 18px;
      margin-top: 40px;
    }
.dwl .step-card { padding: 24px; }
.dwl .step-num {
      font-size: 1.9rem;
      font-weight: 800;
      color: rgba(45, 212, 191, 0.32);
      line-height: 1;
      margin-bottom: 12px;
    }
.dwl .step-card h3 {
      font-size: 1.04rem;
      font-weight: 700;
      margin-bottom: 6px;
    }
.dwl .step-card p { font-size: 0.88rem; color: var(--text-muted); }
.dwl .inline-link {
      color: var(--accent-teal);
      text-decoration: underline;
      text-underline-offset: 3px;
    }
.dwl .usecase-layout {
      display: grid;
      grid-template-columns: 0.95fr 1.05fr;
      gap: 24px;
      margin-top: 36px;
      align-items: start;
    }
.dwl .usecase-tabs {
      display: flex;
      flex-direction: column;
      gap: 10px;
    }
.dwl .usecase-tab {
      text-align: left;
      padding: 16px 20px;
      border-radius: var(--radius-md);
      background: rgba(9, 20, 20, 0.84);
      border: 1px solid var(--border-subtle);
      color: var(--text-muted);
      font-size: 0.95rem;
      font-weight: 600;
      cursor: pointer;
      transition: all var(--transition);
      display: flex;
      align-items: center;
      justify-content: space-between;
      gap: 12px;
    }
.dwl .usecase-tab:hover { border-color: var(--border-strong); color: var(--text-white); }
.dwl .usecase-tab.active {
      background: rgba(45, 212, 191, 0.12);
      border-color: var(--accent-teal);
      color: var(--text-white);
      box-shadow: 0 0 24px -8px rgba(45, 212, 191, 0.35);
    }
.dwl .usecase-preview { padding: 28px; }
.dwl .usecase-box {
      margin: 16px 0;
      padding: 16px 18px;
      border-radius: 12px;
      background: #060d0e;
      border: 1px solid rgba(45, 212, 191, 0.25);
      font-size: 0.9rem;
      color: #e2e8f0;
      line-height: 1.65;
    }
.dwl .security-grid {
      display: grid;
      grid-template-columns: 1.05fr 0.95fr;
      gap: 28px;
      align-items: center;
      margin-top: 32px;
    }
.dwl .security-points {
      list-style: none;
      display: flex;
      flex-direction: column;
      gap: 14px;
      margin-top: 22px;
    }
.dwl .security-points li {
      display: flex;
      align-items: flex-start;
      gap: 12px;
      font-size: 0.94rem;
      color: #cbd5e1;
    }
.dwl .check-circle {
      width: 22px;
      height: 22px;
      border-radius: 50%;
      background: rgba(45, 212, 191, 0.16);
      color: var(--accent-teal);
      display: inline-flex;
      align-items: center;
      justify-content: center;
      font-size: 0.74rem;
      font-weight: 800;
      flex-shrink: 0;
      margin-top: 2px;
    }
.dwl .auth-mockup {
      padding: 26px;
      border-radius: 18px;
      background: linear-gradient(180deg, #0b161c 0%, #071014 100%);
      border: 1px solid rgba(45, 212, 191, 0.3);
      box-shadow: 0 24px 60px rgba(0, 0, 0, 0.75);
    }
.dwl .faq-list {
      max-width: 820px;
      margin: 36px auto 0;
      display: flex;
      flex-direction: column;
      gap: 12px;
    }
.dwl .faq-item {
      border-radius: var(--radius-md);
      background: var(--bg-card-solid);
      border: 1px solid var(--border-subtle);
      overflow: hidden;
      transition: border-color var(--transition);
    }
.dwl .faq-item.open { border-color: var(--border-strong); }
.dwl .faq-question {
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
.dwl .faq-icon {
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
.dwl .faq-item.open .faq-icon { transform: rotate(45deg); }
.dwl .faq-answer {
      max-height: 0;
      overflow: hidden;
      transition: max-height 0.28s ease;
    }
.dwl .faq-answer-inner {
      padding: 0 22px 20px;
      font-size: 0.93rem;
      color: var(--text-muted);
      line-height: 1.65;
    }
.dwl .cta-banner {
      padding: 58px 32px;
      text-align: center;
      border-radius: 26px;
      background:
        radial-gradient(ellipse 70% 80% at 50% 0%, rgba(45, 212, 191, 0.18), transparent 70%),
        linear-gradient(180deg, rgba(11, 26, 26, 0.95) 0%, rgba(6, 13, 13, 0.98) 100%);
      border: 1px solid rgba(45, 212, 191, 0.32);
      box-shadow: 0 24px 70px -20px rgba(0, 0, 0, 0.82), 0 0 50px -15px rgba(45, 212, 191, 0.18);
    }
.dwl .cta-banner h2 {
      font-size: clamp(1.9rem, 4vw, 2.85rem);
      font-weight: 800;
      letter-spacing: -0.03em;
      margin-bottom: 14px;
    }
.dwl .cta-banner p {
      color: var(--text-muted);
      max-width: 580px;
      margin: 0 auto 28px;
      font-size: 1.02rem;
    }
.dwl .modal-backdrop {
      position: fixed;
      inset: 0;
      z-index: 200;
      background: rgba(2, 6, 6, 0.82);
      backdrop-filter: blur(8px);
      display: none;
      align-items: center;
      justify-content: center;
      padding: 20px;
    }
.dwl .modal-backdrop.open { display: flex; }
.dwl .modal-box {
      width: 100%;
      max-width: 460px;
      padding: 28px;
      position: relative;
      box-shadow: 0 30px 80px rgba(0, 0, 0, 0.85), 0 0 40px rgba(45, 212, 191, 0.16);
    }
.dwl .modal-close {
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
.dwl .modal-close:hover { color: var(--text-white); border-color: var(--accent-teal); }
.dwl .modal-steps {
      list-style: none;
      display: flex;
      flex-direction: column;
      gap: 14px;
      margin: 22px 0 24px;
    }
.dwl .modal-steps li {
      display: flex;
      align-items: flex-start;
      gap: 12px;
      font-size: 0.92rem;
      color: #cbd5e1;
    }
.dwl .modal-step-badge {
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
.dwl .modal-actions { display: flex; flex-direction: column; gap: 10px; }
.dwl .toast {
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
      max-width: 380px;
    }
.dwl .toast.show { opacity: 1; transform: translateY(0); }
@media (max-width: 960px) {
.dwl .hamburger { display: inline-flex; }
.dwl .filters-bar-2col,
.dwl .demo-workspace,
.dwl .usecase-layout,
.dwl .security-grid { grid-template-columns: 1fr; }
.dwl .span-7,
.dwl .span-5,
.dwl .span-6,
.dwl .span-12 { grid-column: span 12; }
.dwl .steps-grid { grid-template-columns: repeat(2, 1fr); }
.dwl .hero-bg-columns { display: none; }
.dwl .hero-modal-overlay { margin: 0 auto; }
}
@media (max-width: 600px) {
.dwl section { padding: 64px 0; }
.dwl .steps-grid,
.dwl .adv-selects { grid-template-columns: 1fr; }
.dwl .hero-ctas .btn { width: 100%; }
}
.dwl .bg-grid-layer, .dwl .bg-glow-top { display:none }
html:has(.dwl) { scroll-behavior:smooth }
.dwl { overflow-x:clip }
.dwl .page-stage { position:relative; isolation:isolate; clip-path:inset(0); background:var(--bg-obsidian) }
.dwl .hero { padding-top:144px }
.dwl section[id] { scroll-margin-top:96px }
.dwl .modal-backdrop, .dwl .toast { z-index:10000 }
`;
