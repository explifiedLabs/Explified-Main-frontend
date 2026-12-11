import React, { useState, useEffect, useRef } from "react";

const STATS = [
  {
    num: "1",
    text: "ZIP for the whole board",
  },
  {
    num: "7",
    text: "File-type filters: images, PDFs, docs, video, ZIP, sheets, design",
  },
  {
    num: "0",
    text: "Files sent to third-party servers",
  },
  {
    num: "$0",
    text: "Free — unlimited exports",
  },
];

const BEFORE_ITEMS = [
  "Opening every card to download files individually",
  "No way to grab only PDFs, or only last week’s uploads",
  "Duplicate uploads bloating your archive",
  "Pasting board data into third-party export tools",
];

const AFTER_ITEMS = [
  "Every matching attachment packaged into one ZIP",
  "Type, date and advanced filters before anything downloads",
  "Identical files excluded automatically",
  "Read-only access — the ZIP is the only thing that leaves Trello",
];

const FEATURES = [
  {
    num: "01",
    title: "Type filters",
    desc: "Export only Images, PDFs, Documents, Videos, ZIP files, Spreadsheets or Design files — or any combination.",
    wide: false,
    icon: (
      <svg
        className="dl-ic"
        width="22"
        height="22"
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.8"
        strokeLinecap="round"
        strokeLinejoin="round"
        aria-hidden="true"
      >
        <path d="M12 3l9 5-9 5-9-5z" />
        <path d="M3 13l9 5 9-5" />
        <path d="M3 17l9 5 9-5" />
      </svg>
    ),
  },
  {
    num: "02",
    title: "Date filters",
    desc: "Today, Yesterday, Past 7 Days or a custom date range, so you grab only what’s new since the last handoff.",
    wide: false,
    icon: (
      <svg
        className="dl-ic"
        width="22"
        height="22"
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.8"
        strokeLinecap="round"
        strokeLinejoin="round"
        aria-hidden="true"
      >
        <rect x="3" y="4" width="18" height="17" rx="2" />
        <path d="M3 9h18M8 2v4M16 2v4" />
      </svg>
    ),
  },
  {
    num: "03",
    title: "Advanced filters",
    desc: "Narrow down by list, label, member or specific cards to export one workstream instead of the whole board.",
    wide: false,
    icon: (
      <svg
        className="dl-ic"
        width="22"
        height="22"
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.8"
        strokeLinecap="round"
        strokeLinejoin="round"
        aria-hidden="true"
      >
        <circle cx="12" cy="12" r="9" />
        <circle cx="12" cy="12" r="5" />
        <circle cx="12" cy="12" r="1" />
      </svg>
    ),
  },
  {
    num: "04",
    title: "Live preview, deselect anything",
    desc: "See every matching file — name, source card and size — uncheck what you don’t need and watch the estimated ZIP size update live before you hit Done.",
    wide: true,
    icon: (
      <svg
        className="dl-ic"
        width="22"
        height="22"
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.8"
        strokeLinecap="round"
        strokeLinejoin="round"
        aria-hidden="true"
      >
        <circle cx="11" cy="11" r="7" />
        <path d="M20 20l-3.5-3.5" />
      </svg>
    ),
  },
  {
    num: "05",
    title: "Folder structure your way",
    desc: "Split the ZIP by list, by card, or keep it flat, so the archive mirrors how your board is organised.",
    wide: true,
    icon: (
      <svg
        className="dl-ic"
        width="22"
        height="22"
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.8"
        strokeLinecap="round"
        strokeLinejoin="round"
        aria-hidden="true"
      >
        <path d="M21 8l-9-5-9 5v8l9 5 9-5z" />
        <path d="M3 8l9 5 9-5M12 13v8" />
      </svg>
    ),
  },
  {
    num: "06",
    title: "Duplicate skipping",
    desc: "Identical files uploaded to multiple cards are detected and excluded automatically — no bloated archives.",
    wide: true,
    icon: (
      <svg
        className="dl-ic"
        width="22"
        height="22"
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.8"
        strokeLinecap="round"
        strokeLinejoin="round"
        aria-hidden="true"
      >
        <path d="M21 12a9 9 0 1 1-2.6-6.4" />
        <path d="M21 3v6h-6" />
      </svg>
    ),
  },
  {
    num: "07",
    title: "Read-only, safe by design",
    desc: "Downloader only asks for read access to your board’s attachments. No data leaves Trello except the ZIP delivered to you.",
    wide: true,
    icon: (
      <svg
        className="dl-ic"
        width="22"
        height="22"
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.8"
        strokeLinecap="round"
        strokeLinejoin="round"
        aria-hidden="true"
      >
        <path d="M12 2l8 3v6c0 5.5-3.5 9.5-8 11-4.5-1.5-8-5.5-8-11V5z" />
        <path d="M9 12l2 2 4-4" />
      </svg>
    ),
  },
];

const STEPS = [
  {
    title: "Add & authorize",
    desc: "Add Downloader from the Power-Ups menu on your board and authorize read access once.",
  },
  {
    title: "Filter & preview",
    desc: "Apply Type, Date or Advanced filters, then review the live file list and deselect anything you don’t need.",
  },
  {
    title: "Structure & download",
    desc: "Choose folders by list, by card or flat, hit Start Download and receive your ZIP.",
  },
];

const USE_CASES = [
  {
    title: "Client handoffs",
    desc: "Export all deliverables from a project board in one structured ZIP.",
    icon: (
      <svg
        className="dl-ic"
        width="22"
        height="22"
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.8"
        strokeLinecap="round"
        strokeLinejoin="round"
        aria-hidden="true"
      >
        <circle cx="9" cy="8" r="3.5" />
        <path d="M2 20a7 7 0 0 1 14 0" />
        <circle cx="17" cy="9" r="2.5" />
        <path d="M22 20a5 5 0 0 0-6-4.9" />
      </svg>
    ),
  },
  {
    title: "Board archiving",
    desc: "Back up attachments before closing or deleting a board.",
    icon: (
      <svg
        className="dl-ic"
        width="22"
        height="22"
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.8"
        strokeLinecap="round"
        strokeLinejoin="round"
        aria-hidden="true"
      >
        <ellipse cx="12" cy="5" rx="8" ry="3" />
        <path d="M4 5v14c0 1.7 3.6 3 8 3s8-1.3 8-3V5" />
        <path d="M4 12c0 1.7 3.6 3 8 3s8-1.3 8-3" />
      </svg>
    ),
  },
  {
    title: "Design & creative teams",
    desc: "Pull only design files or images for review and production.",
    icon: (
      <svg
        className="dl-ic"
        width="22"
        height="22"
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.8"
        strokeLinecap="round"
        strokeLinejoin="round"
        aria-hidden="true"
      >
        <path d="M12 3a9 9 0 0 0 0 18c1.5 0 2-1 2-2a2 2 0 0 1 2-2h2a3 3 0 0 0 3-3 9 9 0 0 0-9-11z" />
        <circle cx="7.5" cy="11.5" r="1" />
        <circle cx="10.5" cy="7.5" r="1" />
        <circle cx="15.5" cy="7.5" r="1" />
      </svg>
    ),
  },
  {
    title: "Compliance & records",
    desc: "Collect PDFs and documents by date range for audits.",
    icon: (
      <svg
        className="dl-ic"
        width="22"
        height="22"
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.8"
        strokeLinecap="round"
        strokeLinejoin="round"
        aria-hidden="true"
      >
        <path d="M12 2l8 3v6c0 5.5-3.5 9.5-8 11-4.5-1.5-8-5.5-8-11V5z" />
        <path d="M9 12l2 2 4-4" />
      </svg>
    ),
  },
];

const PRICING_FEATURES = [
  "Bulk export of all board attachments to ZIP",
  "Type, date and advanced (list / label / member / card) filters",
  "Live preview with per-file deselect",
  "Folder structure by list, by card or flat",
  "Automatic duplicate skipping",
  "Read-only access, no third-party servers",
];

const FAQ_ITEMS = [
  {
    q: "Is Downloader free?",
    a: "Yes. Downloader is a free Trello Power-Up with no limits on the number of files or exports.",
  },
  {
    q: "What access does Downloader need?",
    a: "Only read access to your board’s attachments. It never writes to your board, and no data leaves Trello except the ZIP delivered to you.",
  },
  {
    q: "Which file types can I filter by?",
    a: "Images, PDFs, Documents, Videos, ZIP files, Spreadsheets and Design files — individually or combined.",
  },
  {
    q: "Can I export only part of a board?",
    a: "Yes. Advanced filters let you narrow the export by list, label, member or specific cards, and date filters cover Today, Yesterday, Past 7 Days or a custom range.",
  },
  {
    q: "How are duplicates handled?",
    a: "Identical files are detected and excluded automatically, so your ZIP contains each unique file once.",
  },
  {
    q: "Can I choose how the ZIP is organised?",
    a: "Yes. Split the export into folders by list or by card, or keep it flat.",
  },
];

const POWERUP_URL = "https://trello.com/power-ups/6a0c6b648a1bf3ff66abaa8c";

export default function DownloaderLanding() {
  const rootRef = useRef(null);
  const [openFaqIndex, setOpenFaqIndex] = useState(0);

  useEffect(() => {
    const container = rootRef.current;
    if (!container) return;

    const reduceMotion =
      typeof window !== "undefined" &&
      window.matchMedia &&
      window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    const revealEls = container.querySelectorAll(".dl-reveal");
    if (reduceMotion) {
      revealEls.forEach((el) => el.classList.add("in"));
      return;
    }

    const io = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("in");
            io.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.12 },
    );

    revealEls.forEach((el) => io.observe(el));
    return () => io.disconnect();
  }, []);

  return (
    <div className="dl-landing" ref={rootRef}>
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600;700&family=Space+Grotesk:wght@500;600;700&display=swap');

        .dl-landing {
          --dl-accent: #23b5b5;
          --dl-accent-600: #1a9797;
          --dl-accent-200: #8fe0e0;
          --dl-accent-glow: rgba(35, 181, 181, 0.38);
          --dl-bg: #070b11;
          --dl-bg-2: #0b1119;
          --dl-bg-3: #101826;
          --dl-card: rgba(255, 255, 255, 0.035);
          --dl-card-solid: #0f1722;
          --dl-line: rgba(255, 255, 255, 0.08);
          --dl-line-strong: rgba(255, 255, 255, 0.22);
          --dl-text: #e9eef4;
          --dl-text-2: #b4c0cc;
          --dl-muted: #8593a3;
          --dl-ok: #3ddc97;
          --dl-warn: #ffb648;
          --dl-danger: #ff6b6b;
          --dl-radius: 18px;
          --dl-radius-sm: 12px;
          --dl-shadow: 0 20px 60px -20px rgba(0, 0, 0, 0.7);
          --dl-font-head: "Space Grotesk", "Inter", system-ui, sans-serif;
          --dl-font-body: "Inter", system-ui, -apple-system, "Segoe UI", sans-serif;

          position: relative;
          font-family: var(--dl-font-body);
          background: var(--dl-bg);
          color: var(--dl-text);
          line-height: 1.6;
          font-size: 16px;
          overflow-x: hidden;
          -webkit-font-smoothing: antialiased;
        }

        .dl-landing *, .dl-landing *::before, .dl-landing *::after {
          box-sizing: border-box;
          margin: 0;
          padding: 0;
        }

        .dl-landing img, .dl-landing svg {
          display: block;
          max-width: 100%;
        }

        .dl-landing a {
          color: inherit;
          text-decoration: none;
        }

        .dl-landing h1, .dl-landing h2, .dl-landing h3, .dl-landing h4 {
          font-family: var(--dl-font-head);
          letter-spacing: -0.02em;
          line-height: 1.1;
        }

        .dl-container {
          width: min(1160px, calc(100% - 40px));
          margin-inline: auto;
          position: relative;
          z-index: 1;
        }

        /* background texture */
        .dl-bg-grid {
          position: absolute;
          inset: 0;
          z-index: 0;
          pointer-events: none;
          background:
            radial-gradient(900px 500px at 15% -10%, var(--dl-accent-glow), transparent 60%),
            radial-gradient(700px 400px at 95% 10%, rgba(35, 181, 181, 0.12), transparent 60%),
            var(--dl-bg);
        }

        .dl-bg-grid::after {
          content: "";
          position: absolute;
          inset: 0;
          background-image:
            linear-gradient(var(--dl-line) 1px, transparent 1px),
            linear-gradient(90deg, var(--dl-line) 1px, transparent 1px);
          background-size: 64px 64px;
          mask-image: radial-gradient(ellipse at top, black 10%, transparent 70%);
          -webkit-mask-image: radial-gradient(ellipse at top, black 10%, transparent 70%);
          opacity: 0.5;
        }

        /* buttons - high specificity */
        .dl-landing .dl-btn {
          display: inline-flex;
          align-items: center;
          gap: 10px;
          padding: 13px 22px;
          border-radius: 999px;
          font-weight: 600;
          font-size: 0.95rem;
          cursor: pointer;
          transition: transform 0.2s, box-shadow 0.2s, background 0.2s, border-color 0.2s;
          white-space: nowrap;
        }

        .dl-landing .dl-btn:active {
          transform: translateY(1px);
        }

        .dl-landing .dl-btn-primary,
        .dl-landing a.dl-btn-primary,
        .dl-landing button.dl-btn-primary {
          background-color: var(--dl-accent);
          color: #03110f;
          border: 1px solid var(--dl-accent);
          box-shadow: 0 12px 30px -12px var(--dl-accent);
        }

        .dl-landing .dl-btn-primary:hover,
        .dl-landing a.dl-btn-primary:hover,
        .dl-landing button.dl-btn-primary:hover {
          background-color: var(--dl-accent-200);
          border-color: var(--dl-accent-200);
          color: #03110f;
          transform: translateY(-2px);
          box-shadow: 0 18px 36px -14px var(--dl-accent);
        }

        .dl-landing .dl-btn-ghost,
        .dl-landing a.dl-btn-ghost,
        .dl-landing button.dl-btn-ghost {
          background-color: var(--dl-card);
          color: var(--dl-text);
          border: 1px solid var(--dl-line-strong);
        }

        .dl-landing .dl-btn-ghost:hover,
        .dl-landing a.dl-btn-ghost:hover,
        .dl-landing button.dl-btn-ghost:hover {
          border-color: var(--dl-accent);
          color: var(--dl-accent);
        }

        .dl-landing .dl-btn .dl-ic {
          width: 18px;
          height: 18px;
        }

        /* hero */
        .dl-hero {
          padding: 72px 0 40px;
          position: relative;
        }

        .dl-hero-grid {
          display: grid;
          grid-template-columns: 1.05fr 0.95fr;
          gap: 48px;
          align-items: center;
        }

        .dl-eyebrow {
          display: inline-flex;
          align-items: center;
          gap: 8px;
          padding: 6px 12px 6px 8px;
          border-radius: 999px;
          border: 1px solid var(--dl-line-strong);
          background: var(--dl-card);
          font-size: 0.8rem;
          color: var(--dl-text-2);
          font-weight: 500;
        }

        .dl-eyebrow .dl-dot {
          width: 8px;
          height: 8px;
          border-radius: 50%;
          background: var(--dl-accent);
          box-shadow: 0 0 0 4px var(--dl-accent-glow);
          animation: dl-pulse 2.2s infinite;
        }

        @keyframes dl-pulse {
          0%, 100% { box-shadow: 0 0 0 3px var(--dl-accent-glow); }
          50% { box-shadow: 0 0 0 7px transparent; }
        }

        .dl-hero h1 {
          font-size: clamp(2.4rem, 5.2vw, 4.3rem);
          font-weight: 700;
          margin: 22px 0 18px;
          letter-spacing: -0.035em;
        }

        .dl-hero h1 .dl-grad {
          background: linear-gradient(90deg, var(--dl-accent), var(--dl-accent-200) 60%, var(--dl-accent));
          -webkit-background-clip: text;
          background-clip: text;
          color: transparent;
        }

        .dl-hero p.dl-lead {
          font-size: 1.12rem;
          color: var(--dl-text-2);
          max-width: 560px;
        }

        .dl-hero-cta {
          display: flex;
          flex-wrap: wrap;
          gap: 12px;
          margin-top: 30px;
        }

        .dl-trust {
          display: flex;
          flex-wrap: wrap;
          gap: 18px;
          margin-top: 26px;
          color: var(--dl-muted);
          font-size: 0.86rem;
        }

        .dl-trust span {
          display: inline-flex;
          align-items: center;
          gap: 7px;
        }

        .dl-trust .dl-ic {
          width: 16px;
          height: 16px;
          color: var(--dl-accent);
        }

        /* mockup frame */
        .dl-mock {
          position: relative;
        }

        .dl-mock .dl-glow {
          position: absolute;
          inset: 10% -5% -10%;
          background: radial-gradient(closest-side, var(--dl-accent-glow), transparent 70%);
          filter: blur(30px);
          z-index: -1;
        }

        .dl-win {
          background: var(--dl-card-solid);
          border: 1px solid var(--dl-line-strong);
          border-radius: var(--dl-radius);
          box-shadow: var(--dl-shadow);
          overflow: hidden;
          animation: dl-float 7s ease-in-out infinite;
        }

        @keyframes dl-float {
          0%, 100% { transform: translateY(0); }
          50% { transform: translateY(-8px); }
        }

        .dl-win-bar {
          display: flex;
          align-items: center;
          gap: 8px;
          padding: 12px 14px;
          border-bottom: 1px solid var(--dl-line);
          font-size: 0.78rem;
          color: var(--dl-muted);
        }

        .dl-win-bar i {
          width: 10px;
          height: 10px;
          border-radius: 50%;
          background: var(--dl-line-strong);
        }

        .dl-win-bar i:nth-child(1) { background: #ff5f57; }
        .dl-win-bar i:nth-child(2) { background: #febc2e; }
        .dl-win-bar i:nth-child(3) { background: #28c840; }

        .dl-win-bar .dl-title {
          margin-left: auto;
          font-family: var(--dl-font-head);
        }

        .dl-win-body {
          padding: 18px;
        }

        .dl-m-row {
          display: flex;
          align-items: center;
          justify-content: space-between;
          gap: 12px;
          padding: 11px 12px;
          border: 1px solid var(--dl-line);
          border-radius: 12px;
          background: var(--dl-card);
          margin-bottom: 10px;
          font-size: 0.86rem;
        }

        .dl-m-row .dl-lbl {
          color: var(--dl-text-2);
        }

        .dl-m-pill {
          padding: 4px 10px;
          border-radius: 999px;
          font-size: 0.72rem;
          font-weight: 600;
          letter-spacing: 0.02em;
        }

        .dl-m-pill.ok {
          background: rgba(61, 220, 151, 0.15);
          color: var(--dl-ok);
        }

        .dl-m-pill.warn {
          background: rgba(255, 182, 72, 0.16);
          color: var(--dl-warn);
        }

        .dl-m-pill.acc {
          background: var(--dl-accent-glow);
          color: var(--dl-accent);
        }

        .dl-m-grid {
          display: grid;
          grid-template-columns: 1fr 1fr;
          gap: 10px;
        }

        .dl-m-kpi {
          padding: 12px;
          border: 1px solid var(--dl-line);
          border-radius: 12px;
          background: var(--dl-card);
        }

        .dl-m-kpi small {
          display: block;
          color: var(--dl-muted);
          font-size: 0.72rem;
        }

        .dl-m-kpi strong {
          font-family: var(--dl-font-head);
          font-size: 1.3rem;
          color: var(--dl-text);
        }

        .dl-m-kpi .dl-up {
          color: var(--dl-ok);
          font-size: 0.72rem;
          font-weight: 600;
        }

        .dl-m-btn {
          display: inline-flex;
          align-items: center;
          gap: 8px;
          padding: 9px 14px;
          border-radius: 10px;
          background: var(--dl-accent);
          color: #03110f;
          font-weight: 700;
          font-size: 0.82rem;
        }

        .dl-m-chip {
          display: inline-flex;
          align-items: center;
          gap: 6px;
          padding: 6px 10px;
          border-radius: 999px;
          border: 1px solid var(--dl-line-strong);
          font-size: 0.78rem;
          margin: 4px 4px 0 0;
        }

        .dl-m-chip.on {
          border-color: var(--dl-accent);
          background: var(--dl-accent-glow);
          color: var(--dl-accent);
        }

        .dl-m-strike {
          text-decoration: line-through;
          color: var(--dl-muted);
        }

        /* stats - centered */
        .dl-stats {
          display: grid;
          grid-template-columns: repeat(4, minmax(0, 1fr));
          justify-content: center;
          gap: 14px;
          margin: 48px auto 0;
          max-width: 1160px;
          width: 100%;
        }

        .dl-stat {
          padding: 22px;
          border: 1px solid var(--dl-line);
          border-radius: var(--dl-radius);
          background: var(--dl-card);
          position: relative;
          overflow: hidden;
          display: flex;
          flex-direction: column;
          align-items: center;
          text-align: center;
        }

        .dl-stat::before {
          content: "";
          position: absolute;
          inset: 0 auto 0 0;
          width: 3px;
          background: var(--dl-accent);
          opacity: 0.8;
        }

        .dl-stat strong {
          display: block;
          font-family: var(--dl-font-head);
          font-size: 1.9rem;
          letter-spacing: -0.03em;
          line-height: 1.15;
          margin-bottom: 6px;
        }

        .dl-stat span {
          font-size: 0.86rem;
          color: var(--dl-muted);
        }

        /* sections */
        .dl-section {
          padding: 88px 0;
          position: relative;
          z-index: 1;
        }

        .dl-sec-head {
          max-width: 680px;
          margin-bottom: 44px;
        }

        .dl-kicker {
          display: inline-flex;
          align-items: center;
          gap: 10px;
          color: var(--dl-accent);
          font-weight: 600;
          font-size: 0.8rem;
          letter-spacing: 0.14em;
          text-transform: uppercase;
          margin-bottom: 14px;
        }

        .dl-kicker::before {
          content: "";
          width: 22px;
          height: 2px;
          background: var(--dl-accent);
        }

        .dl-landing h2 {
          font-size: clamp(1.9rem, 3.6vw, 2.8rem);
          font-weight: 700;
          margin-bottom: 14px;
        }

        .dl-sec-head p {
          color: var(--dl-text-2);
          font-size: 1.05rem;
        }

        /* problem */
        .dl-problem {
          display: grid;
          grid-template-columns: 1fr 1fr;
          gap: 18px;
        }

        .dl-pcard {
          padding: 28px;
          border-radius: var(--dl-radius);
          border: 1px solid var(--dl-line);
          background: var(--dl-card);
        }

        .dl-pcard.before {
          border-style: dashed;
        }

        .dl-pcard h3 {
          font-size: 1.15rem;
          margin-bottom: 16px;
          display: flex;
          align-items: center;
          gap: 10px;
        }

        .dl-pcard ul {
          list-style: none;
          display: grid;
          gap: 12px;
        }

        .dl-pcard li {
          display: flex;
          gap: 12px;
          color: var(--dl-text-2);
          font-size: 0.95rem;
        }

        .dl-pcard li .dl-ic {
          flex: none;
          width: 18px;
          height: 18px;
          margin-top: 4px;
        }

        .dl-pcard.before li .dl-ic {
          color: var(--dl-danger);
        }

        .dl-pcard.after {
          border-color: var(--dl-accent);
          background: linear-gradient(180deg, var(--dl-accent-glow), transparent 70%);
        }

        .dl-pcard.after li .dl-ic {
          color: var(--dl-accent);
        }

        /* bento features */
        .dl-bento {
          display: grid;
          grid-template-columns: repeat(6, 1fr);
          gap: 16px;
        }

        .dl-feat {
          grid-column: span 2;
          padding: 26px;
          border: 1px solid var(--dl-line);
          border-radius: var(--dl-radius);
          background: var(--dl-card);
          position: relative;
          overflow: hidden;
          transition: transform 0.3s, border-color 0.3s;
        }

        .dl-feat.wide {
          grid-column: span 3;
        }

        .dl-feat:hover {
          transform: translateY(-4px);
          border-color: var(--dl-accent);
        }

        .dl-feat::after {
          content: "";
          position: absolute;
          width: 220px;
          height: 220px;
          right: -80px;
          top: -80px;
          border-radius: 50%;
          background: radial-gradient(closest-side, var(--dl-accent-glow), transparent);
          opacity: 0;
          transition: opacity 0.3s;
        }

        .dl-feat:hover::after {
          opacity: 1;
        }

        .dl-feat .dl-ico {
          width: 46px;
          height: 46px;
          border-radius: 13px;
          display: grid;
          place-items: center;
          background: var(--dl-accent-glow);
          color: var(--dl-accent);
          margin-bottom: 18px;
        }

        .dl-feat h3 {
          font-size: 1.15rem;
          margin-bottom: 8px;
        }

        .dl-feat p {
          color: var(--dl-text-2);
          font-size: 0.95rem;
        }

        .dl-feat .dl-num {
          position: absolute;
          top: 18px;
          right: 20px;
          font-family: var(--dl-font-head);
          font-size: 0.8rem;
          color: var(--dl-muted);
          letter-spacing: 0.1em;
        }

        /* steps */
        .dl-steps {
          display: grid;
          grid-template-columns: repeat(3, 1fr);
          gap: 18px;
          counter-reset: dl-step;
        }

        .dl-step {
          padding: 30px 26px;
          border-radius: var(--dl-radius);
          border: 1px solid var(--dl-line);
          background: var(--dl-card);
          position: relative;
        }

        .dl-step::before {
          counter-increment: dl-step;
          content: "0" counter(dl-step);
          font-family: var(--dl-font-head);
          font-weight: 700;
          font-size: 2.6rem;
          color: var(--dl-accent);
          opacity: 0.9;
          letter-spacing: -0.04em;
          display: block;
          margin-bottom: 14px;
        }

        .dl-step h3 {
          font-size: 1.15rem;
          margin-bottom: 8px;
        }

        .dl-step p {
          color: var(--dl-text-2);
          font-size: 0.95rem;
        }

        /* use cases */
        .dl-cases {
          display: grid;
          grid-template-columns: repeat(4, 1fr);
          gap: 14px;
        }

        .dl-case {
          padding: 22px;
          border-radius: var(--dl-radius-sm);
          border: 1px solid var(--dl-line);
          background: var(--dl-card);
        }

        .dl-case .dl-ic {
          color: var(--dl-accent);
          margin-bottom: 12px;
        }

        .dl-case h4 {
          font-size: 1rem;
          margin-bottom: 6px;
        }

        .dl-case p {
          font-size: 0.88rem;
          color: var(--dl-muted);
        }

        /* pricing */
        .dl-price-wrap {
          display: grid;
          grid-template-columns: 1fr 1fr;
          gap: 22px;
          align-items: center;
        }

        .dl-price {
          padding: 36px;
          border-radius: 24px;
          border: 1px solid var(--dl-accent);
          background: linear-gradient(160deg, var(--dl-accent-glow), var(--dl-card) 60%);
          position: relative;
          overflow: hidden;
        }

        .dl-price .dl-badge {
          position: absolute;
          top: 18px;
          right: 18px;
          background: var(--dl-accent);
          color: #03110f;
          padding: 5px 11px;
          border-radius: 999px;
          font-size: 0.72rem;
          font-weight: 700;
          letter-spacing: 0.06em;
          text-transform: uppercase;
        }

        .dl-price .dl-amount {
          font-family: var(--dl-font-head);
          font-size: 3.6rem;
          font-weight: 700;
          letter-spacing: -0.04em;
          line-height: 1;
        }

        .dl-price .dl-amount small {
          font-size: 1rem;
          color: var(--dl-muted);
          font-weight: 500;
          letter-spacing: 0;
          margin-left: 6px;
        }

        .dl-price ul {
          list-style: none;
          margin: 24px 0 28px;
          display: grid;
          gap: 11px;
        }

        .dl-price li {
          display: flex;
          gap: 10px;
          align-items: flex-start;
          color: var(--dl-text-2);
          font-size: 0.95rem;
        }

        .dl-price li .dl-ic {
          color: var(--dl-accent);
          width: 18px;
          height: 18px;
          flex: none;
          margin-top: 3px;
        }

        .dl-price-side h3 {
          font-size: 1.6rem;
          margin-bottom: 12px;
        }

        .dl-price-side p {
          color: var(--dl-text-2);
          margin-bottom: 14px;
        }

        /* faq */
        .dl-faq {
          display: grid;
          gap: 10px;
          max-width: 820px;
        }

        .dl-faq-item {
          border: 1px solid var(--dl-line);
          border-radius: 14px;
          background: var(--dl-card);
          overflow: hidden;
        }

        .dl-landing .dl-faq-trigger {
          width: 100%;
          text-align: left;
          cursor: pointer;
          padding: 20px 22px;
          font-weight: 600;
          display: flex;
          justify-content: space-between;
          align-items: center;
          gap: 16px;
          font-family: var(--dl-font-head);
          font-size: 1.02rem;
          color: var(--dl-text);
          background: transparent;
          border: 0;
        }

        .dl-faq-trigger .dl-plus {
          width: 26px;
          height: 26px;
          border-radius: 50%;
          border: 1px solid var(--dl-line-strong);
          display: grid;
          place-items: center;
          flex: none;
          transition: transform 0.25s, background 0.25s, color 0.25s, border-color 0.25s;
          color: var(--dl-accent);
        }

        .dl-faq-item.open .dl-faq-trigger .dl-plus {
          transform: rotate(45deg);
          background: var(--dl-accent);
          color: #03110f;
          border-color: var(--dl-accent);
        }

        .dl-faq .dl-ans {
          padding: 0 22px 20px;
          color: var(--dl-text-2);
          font-size: 0.95rem;
        }

        /* CTA band */
        .dl-cta {
          padding: 40px 0 90px;
          position: relative;
          z-index: 1;
        }

        .dl-cta-box {
          position: relative;
          overflow: hidden;
          border-radius: 28px;
          padding: 64px 40px;
          text-align: center;
          border: 1px solid var(--dl-accent);
          background:
            radial-gradient(600px 300px at 50% 120%, var(--dl-accent-glow), transparent 70%),
            var(--dl-card-solid);
        }

        .dl-cta-box h2 {
          margin-bottom: 12px;
        }

        .dl-cta-box p {
          color: var(--dl-text-2);
          max-width: 560px;
          margin: 0 auto 26px;
        }

        .dl-cta-box .dl-orb {
          position: absolute;
          width: 420px;
          height: 420px;
          border-radius: 50%;
          border: 1px solid var(--dl-accent);
          opacity: 0.18;
          left: 50%;
          top: 50%;
          transform: translate(-50%, -50%);
          animation: dl-spin 30s linear infinite;
          pointer-events: none;
        }

        .dl-cta-box .dl-orb.o2 {
          width: 620px;
          height: 620px;
          opacity: 0.1;
          animation-duration: 50s;
        }

        @keyframes dl-spin {
          to { transform: translate(-50%, -50%) rotate(360deg); }
        }

        /* reveal */
        .dl-reveal {
          opacity: 0;
          transform: translateY(22px);
          transition: opacity 0.7s cubic-bezier(0.2, 0.8, 0.2, 1), transform 0.7s cubic-bezier(0.2, 0.8, 0.2, 1);
        }

        .dl-reveal.in {
          opacity: 1;
          transform: none;
        }

        .dl-reveal[data-d="1"] { transition-delay: 0.08s; }
        .dl-reveal[data-d="2"] { transition-delay: 0.16s; }
        .dl-reveal[data-d="3"] { transition-delay: 0.24s; }
        .dl-reveal[data-d="4"] { transition-delay: 0.32s; }

        /* responsive */
        @media (max-width: 980px) {
          .dl-hero-grid { grid-template-columns: 1fr; gap: 36px; }
          .dl-hero { padding-top: 44px; }
          .dl-feat, .dl-feat.wide { grid-column: span 3; }
        }

        @media (max-width: 900px) {
          .dl-stats { grid-template-columns: repeat(2, 1fr); }
          .dl-problem { grid-template-columns: 1fr; }
          .dl-steps { grid-template-columns: 1fr; }
          .dl-cases { grid-template-columns: repeat(2, 1fr); }
          .dl-price-wrap { grid-template-columns: 1fr; }
        }

        @media (max-width: 700px) {
          .dl-section { padding: 64px 0; }
        }

        @media (max-width: 640px) {
          .dl-container { width: calc(100% - 32px); }
          .dl-stats { grid-template-columns: 1fr 1fr; gap: 10px; }
          .dl-stat { padding: 16px; }
          .dl-stat strong { font-size: 1.5rem; }
          .dl-hero h1 { font-size: 2.3rem; }
          .dl-cta-box { padding: 48px 22px; }
          .dl-price { padding: 26px; }
          .dl-price .dl-amount { font-size: 2.8rem; }
          .dl-feat, .dl-feat.wide { grid-column: span 6; }
        }

        @media (max-width: 520px) {
          .dl-cases { grid-template-columns: 1fr; }
        }

        @media (prefers-reduced-motion: reduce) {
          .dl-landing * { animation: none !important; transition: none !important; }
          .dl-reveal { opacity: 1; transform: none; }
        }
      `}</style>

      <div className="dl-bg-grid" aria-hidden="true" />

      <main id="top">
        {/* HERO */}
        <section className="dl-hero">
          <div className="dl-container dl-hero-grid">
            <div>
              <span className="dl-eyebrow">
                <span className="dl-dot" />
                Free Trello Power-Up · File management
              </span>
              <h1>
                Download <span className="dl-grad">every attachment</span> on
                your board in one ZIP
              </h1>
              <p className="dl-lead">
                Stop opening card after card to save files one at a time.
                Downloader reads every attachment across your Trello board, lets
                you filter and preview exactly what you need, and packages it
                into a single ready-to-use ZIP — with read-only access and
                nothing sent to third-party servers.
              </p>
              <div className="dl-hero-cta">
                <a
                  className="dl-btn dl-btn-primary"
                  href={POWERUP_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  Add Downloader to Trello
                  <svg
                    className="dl-ic"
                    width="22"
                    height="22"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="1.8"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    aria-hidden="true"
                  >
                    <path d="M13 2L4 14h7l-1 8 9-12h-7z" />
                  </svg>
                </a>
                <a className="dl-btn dl-btn-ghost" href="#how-it-works">
                  See how it works
                </a>
              </div>
              <div className="dl-trust">
                <span>
                  <svg
                    className="dl-ic"
                    width="22"
                    height="22"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="1.8"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    aria-hidden="true"
                  >
                    <path d="M20 6L9 17l-5-5" />
                  </svg>
                  100% free Power-Up
                </span>
                <span>
                  <svg
                    className="dl-ic"
                    width="22"
                    height="22"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="1.8"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    aria-hidden="true"
                  >
                    <path d="M20 6L9 17l-5-5" />
                  </svg>
                  Read-only board access
                </span>
                <span>
                  <svg
                    className="dl-ic"
                    width="22"
                    height="22"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="1.8"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    aria-hidden="true"
                  >
                    <path d="M20 6L9 17l-5-5" />
                  </svg>
                  100+ teams already use it
                </span>
              </div>
            </div>

            <div className="dl-mock" aria-hidden="true">
              <div className="dl-glow" />
              <div className="dl-win">
                <div className="dl-win-bar">
                  <i />
                  <i />
                  <i />
                  <span className="dl-title">Downloader · Export</span>
                </div>
                <div className="dl-win-body">
                  <div style={{ marginBottom: "10px" }}>
                    <span className="dl-m-chip on">🖼 Images</span>
                    <span className="dl-m-chip on">📄 PDFs</span>
                    <span className="dl-m-chip">📊 Spreadsheets</span>
                    <span className="dl-m-chip">🎬 Videos</span>
                    <span className="dl-m-chip on">🎨 Design</span>
                  </div>
                  <div className="dl-m-row">
                    <span className="dl-lbl">Date range</span>
                    <span>Past 7 days</span>
                    <span className="dl-m-pill acc">Filter</span>
                  </div>
                  <div className="dl-m-row">
                    <span>
                      <b>brand-guide-v3.pdf</b> · Design review
                    </span>
                    <span>2.4 MB</span>
                    <span className="dl-m-pill ok">✓</span>
                  </div>
                  <div className="dl-m-row">
                    <span>
                      <b>hero-final.png</b> · Homepage
                    </span>
                    <span>1.1 MB</span>
                    <span className="dl-m-pill ok">✓</span>
                  </div>
                  <div className="dl-m-row">
                    <span className="dl-m-strike">
                      hero-final.png · Homepage (copy)
                    </span>
                    <span className="dl-m-pill warn">Duplicate skipped</span>
                  </div>
                  <div className="dl-m-grid">
                    <div className="dl-m-kpi">
                      <small>Selected</small>
                      <strong>42 files</strong>
                      <span className="dl-up">est. 118 MB</span>
                    </div>
                    <div className="dl-m-kpi">
                      <small>Folders</small>
                      <strong>By list</strong>
                      <span className="dl-up">6 lists</span>
                    </div>
                  </div>
                  <div style={{ marginTop: "12px" }}>
                    <span
                      className="dl-m-btn"
                      style={{ width: "100%", justifyContent: "center" }}
                    >
                      ⬇ Start Download
                    </span>
                  </div>
                </div>
              </div>
            </div>
          </div>

          <div className="dl-container dl-stats">
            {STATS.map((st, idx) => (
              <div
                className="dl-stat dl-reveal"
                data-d={String(idx + 1)}
                key={st.num}
              >
                <strong>{st.num}</strong>
                <span>{st.text}</span>
              </div>
            ))}
          </div>
        </section>

        {/* PROBLEM / SOLUTION */}
        <section className="dl-section" id="why">
          <div className="dl-container">
            <div className="dl-sec-head dl-reveal">
              <span className="dl-kicker">Why Downloader</span>
              <h2>Saving attachments one card at a time doesn&apos;t scale</h2>
              <p>
                Handing off a project, archiving a board or collecting
                deliverables shouldn&apos;t mean clicking into dozens of cards.
                Downloader turns that into a single filtered export.
              </p>
            </div>
            <div className="dl-problem">
              <div className="dl-pcard before dl-reveal" data-d="1">
                <h3>
                  <svg
                    className="dl-ic"
                    width="22"
                    height="22"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="1.8"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    aria-hidden="true"
                  >
                    <circle cx="12" cy="12" r="9" />
                    <path d="M12 7v5l3 2" />
                  </svg>
                  Without Downloader
                </h3>
                <ul>
                  {BEFORE_ITEMS.map((item) => (
                    <li key={item}>
                      <svg
                        className="dl-ic"
                        width="22"
                        height="22"
                        viewBox="0 0 24 24"
                        fill="none"
                        stroke="currentColor"
                        strokeWidth="1.8"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        aria-hidden="true"
                      >
                        <circle cx="12" cy="12" r="9" />
                        <circle cx="12" cy="12" r="5" />
                        <circle cx="12" cy="12" r="1" />
                      </svg>
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="dl-pcard after dl-reveal" data-d="2">
                <h3>
                  <svg
                    className="dl-ic"
                    width="22"
                    height="22"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="1.8"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    aria-hidden="true"
                  >
                    <path d="M12 3l1.8 5.2L19 10l-5.2 1.8L12 17l-1.8-5.2L5 10l5.2-1.8z" />
                    <path d="M19 17l.8 2.2L22 20l-2.2.8L19 23l-.8-2.2L16 20l2.2-.8z" />
                    <path d="M4 2l.6 1.6L6.2 4.2l-1.6.6L4 6.4l-.6-1.6L1.8 4.2l1.6-.6z" />
                  </svg>
                  With Downloader
                </h3>
                <ul>
                  {AFTER_ITEMS.map((item) => (
                    <li key={item}>
                      <svg
                        className="dl-ic"
                        width="22"
                        height="22"
                        viewBox="0 0 24 24"
                        fill="none"
                        stroke="currentColor"
                        strokeWidth="1.8"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        aria-hidden="true"
                      >
                        <path d="M20 6L9 17l-5-5" />
                      </svg>
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </div>
        </section>

        {/* FEATURES */}
        <section className="dl-section" id="features">
          <div className="dl-container">
            <div className="dl-sec-head dl-reveal">
              <span className="dl-kicker">Features</span>
              <h2>
                Full control over what gets exported — before a single file
                downloads
              </h2>
              <p>
                Filter, preview, deselect and structure your export exactly the
                way the next person needs it.
              </p>
            </div>
            <div className="dl-bento">
              {FEATURES.map((feat, idx) => (
                <article
                  className={`dl-feat ${feat.wide ? "wide" : ""} dl-reveal`}
                  data-d={String((idx % 4) + 1)}
                  key={feat.num}
                >
                  <span className="dl-num">{feat.num}</span>
                  <div className="dl-ico">{feat.icon}</div>
                  <h3>{feat.title}</h3>
                  <p>{feat.desc}</p>
                </article>
              ))}
            </div>
          </div>
        </section>

        {/* HOW IT WORKS */}
        <section className="dl-section" id="how-it-works">
          <div className="dl-container">
            <div className="dl-sec-head dl-reveal">
              <span className="dl-kicker">How it works</span>
              <h2>From board to ZIP in six clicks</h2>
              <p>One-time authorization, then export as often as you like.</p>
            </div>
            <div className="dl-steps">
              {STEPS.map((st, idx) => (
                <div
                  className="dl-step dl-reveal"
                  data-d={String(idx + 1)}
                  key={st.title}
                >
                  <h3>{st.title}</h3>
                  <p>{st.desc}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* USE CASES */}
        <section className="dl-section" id="use-cases">
          <div className="dl-container">
            <div className="dl-sec-head dl-reveal">
              <span className="dl-kicker">Built for</span>
              <h2>For every team that needs the files, not the cards</h2>
              <p>
                Agencies, designers, ops and anyone archiving a finished
                project.
              </p>
            </div>
            <div className="dl-cases">
              {USE_CASES.map((uc, idx) => (
                <div
                  className="dl-case dl-reveal"
                  data-d={String(idx + 1)}
                  key={uc.title}
                >
                  {uc.icon}
                  <h4>{uc.title}</h4>
                  <p>{uc.desc}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* PRICING */}
        <section className="dl-section" id="pricing">
          <div className="dl-container dl-price-wrap">
            <div className="dl-price dl-reveal">
              <span className="dl-badge">Free forever</span>
              <span className="dl-kicker">Pricing</span>
              <div className="dl-amount">
                $0<small>/ month</small>
              </div>
              <ul>
                {PRICING_FEATURES.map((pf) => (
                  <li key={pf}>
                    <svg
                      className="dl-ic"
                      width="22"
                      height="22"
                      viewBox="0 0 24 24"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="1.8"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      aria-hidden="true"
                    >
                      <path d="M20 6L9 17l-5-5" />
                    </svg>
                    <span>{pf}</span>
                  </li>
                ))}
              </ul>
              <a
                className="dl-btn dl-btn-primary"
                href={POWERUP_URL}
                target="_blank"
                rel="noopener noreferrer"
              >
                Add Downloader to your board
                <svg
                  className="dl-ic"
                  width="22"
                  height="22"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="1.8"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  aria-hidden="true"
                >
                  <path d="M13 2L4 14h7l-1 8 9-12h-7z" />
                </svg>
              </a>
            </div>
            <div className="dl-price-side dl-reveal" data-d="2">
              <h3>Bulk export, zero cost</h3>
              <p>
                Downloader is a free Trello Power-Up — no file caps, no export
                limits and no premium tier.
              </p>
              <p>
                Add it to a board and export your first ZIP in under a minute.
              </p>
            </div>
          </div>
        </section>

        {/* FAQ */}
        <section className="dl-section" id="faq">
          <div className="dl-container">
            <div className="dl-sec-head dl-reveal">
              <span className="dl-kicker">FAQ</span>
              <h2>Downloader questions, answered</h2>
              <p>
                Everything teams ask before adding Downloader to their Trello
                boards.
              </p>
            </div>
            <div className="dl-faq dl-reveal">
              {FAQ_ITEMS.map((item, idx) => {
                const isOpen = openFaqIndex === idx;
                return (
                  <div
                    className={`dl-faq-item ${isOpen ? "open" : ""}`}
                    key={item.q}
                  >
                    <button
                      type="button"
                      className="dl-faq-trigger"
                      aria-expanded={isOpen}
                      onClick={() => setOpenFaqIndex(isOpen ? -1 : idx)}
                    >
                      <span>{item.q}</span>
                      <span className="dl-plus" aria-hidden="true">
                        <svg
                          className="dl-ic"
                          width="14"
                          height="14"
                          viewBox="0 0 24 24"
                          fill="none"
                          stroke="currentColor"
                          strokeWidth="1.8"
                          strokeLinecap="round"
                          strokeLinejoin="round"
                        >
                          <path d="M12 5v14M5 12h14" />
                        </svg>
                      </span>
                    </button>
                    {isOpen && <div className="dl-ans">{item.a}</div>}
                  </div>
                );
              })}
            </div>
          </div>
        </section>

        {/* CTA */}
        <section className="dl-cta">
          <div className="dl-container">
            <div className="dl-cta-box dl-reveal">
              <div className="dl-orb" />
              <div className="dl-orb o2" />
              <h2>Get every file off your board in one go</h2>
              <p>
                Add Downloader to your Trello board free and export filtered,
                de-duplicated attachments as a single ZIP.
              </p>
              <a
                className="dl-btn dl-btn-primary"
                href={POWERUP_URL}
                target="_blank"
                rel="noopener noreferrer"
              >
                Add Downloader to Trello — free
                <svg
                  className="dl-ic"
                  width="22"
                  height="22"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="1.8"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  aria-hidden="true"
                >
                  <path d="M13 2L4 14h7l-1 8 9-12h-7z" />
                </svg>
              </a>
            </div>
          </div>
        </section>
      </main>
    </div>
  );
}
