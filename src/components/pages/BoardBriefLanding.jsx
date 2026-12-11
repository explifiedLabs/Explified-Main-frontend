import React, { useState, useEffect, useRef } from "react";

const STATS = [
  {
    num: "8",
    text: "Live metrics: total, done, in progress, blocked, overdue, due today, unassigned, no due date",
  },
  {
    num: "1-click",
    text: "Insert any stat into your draft",
  },
  {
    num: "Targeted",
    text: "Send to selected members or the whole board",
  },
  {
    num: "$0",
    text: "Free — unlimited briefs",
  },
];

const BEFORE_ITEMS = [
  "Scrolling lists to count what’s overdue or blocked",
  "Updates rewritten by hand in Slack, email and docs",
  "Everyone gets every update, relevant or not",
  "Past updates lost in comment threads",
];

const AFTER_ITEMS = [
  "A live dashboard of overdue, blocked, unassigned and due-today cards",
  "Click a stat to drop it into a formatted markdown draft",
  "Send each brief only to the members who need it",
  "Every brief kept in a searchable Received / Sent inbox",
];

const FEATURES = [
  {
    num: "01",
    title: "Live insights dashboard",
    desc: "Total, Completed, In Progress, Blocked, Overdue, Due Today, Unassigned and No Due Date — loaded automatically from your board.",
    wide: false,
    icon: (
      <svg
        className="bb-ic"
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
        <path d="M4 15a8 8 0 1 1 16 0" />
        <path d="M12 15l4-5" />
        <circle cx="12" cy="15" r="1.5" />
      </svg>
    ),
  },
  {
    num: "02",
    title: "Blocked & overdue detection",
    desc: "Blocked cards are flagged by list name or label; overdue cards are caught the moment they pass their due date.",
    wide: false,
    icon: (
      <svg
        className="bb-ic"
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
    num: "03",
    title: "Click-to-insert stats",
    desc: "Click any stat and it lands in your draft as formatted text — no retyping numbers.",
    wide: false,
    icon: (
      <svg
        className="bb-ic"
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
        <path d="M12 20h9" />
        <path d="M16.5 3.5a2.1 2.1 0 0 1 3 3L8 18l-4 1 1-4z" />
      </svg>
    ),
  },
  {
    num: "04",
    title: "Built-in markdown editor",
    desc: "Write your update with headings, lists and emphasis in a clean markdown editor, then save it as a draft or send it right away.",
    wide: true,
    icon: (
      <svg
        className="bb-ic"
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
        <rect x="4" y="3" width="16" height="18" rx="2" />
        <path d="M8 8h8M8 12h8M8 16h5" />
      </svg>
    ),
  },
  {
    num: "05",
    title: "Send to specific people",
    desc: "Choose exactly which board members receive each brief, so admins, designers and leads only see what’s relevant to them.",
    wide: true,
    icon: (
      <svg
        className="bb-ic"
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
    num: "06",
    title: "Searchable inbox",
    desc: "Every brief you send or receive lands in an inbox split into Received and Sent tabs — nothing gets lost.",
    wide: true,
    icon: (
      <svg
        className="bb-ic"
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
        <rect x="3" y="5" width="18" height="14" rx="2" />
        <path d="M3 7l9 6 9-6" />
      </svg>
    ),
  },
  {
    num: "07",
    title: "Sign in with Trello",
    desc: "Connect your board securely with your Trello account; insights are read straight from the board you’re on.",
    wide: true,
    icon: (
      <svg
        className="bb-ic"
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
    title: "Sign in & open",
    desc: "Sign in with Trello to connect your board and open Board Brief from the board toolbar.",
  },
  {
    title: "Review & insert",
    desc: "Review live insights, then click any stat to insert it into your draft and write the rest in markdown.",
  },
  {
    title: "Save or send",
    desc: "Save as a draft, send to the whole board, or send to selected members only.",
  },
];

const USE_CASES = [
  {
    title: "Daily stand-ups",
    desc: "Replace the meeting with a brief built from live numbers.",
    icon: (
      <svg
        className="bb-ic"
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
    ),
  },
  {
    title: "Stakeholder reporting",
    desc: "Send leads a weekly summary without exposing every card.",
    icon: (
      <svg
        className="bb-ic"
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
    title: "Sprint reviews",
    desc: "Overdue, blocked and unassigned counts in one click.",
    icon: (
      <svg
        className="bb-ic"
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
    title: "Async & remote teams",
    desc: "Written updates in a searchable inbox, on every timezone’s schedule.",
    icon: (
      <svg
        className="bb-ic"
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
        <path d="M3 12h18M12 3a14 14 0 0 1 0 18M12 3a14 14 0 0 0 0 18" />
      </svg>
    ),
  },
];

const PRICING_FEATURES = [
  "Live insights dashboard with 8 board metrics",
  "Blocked detection by list name or label",
  "Click-to-insert stats into drafts",
  "Built-in markdown editor with saved drafts",
  "Send to the board or selected members",
  "Searchable Received / Sent inbox",
];

const FAQ_ITEMS = [
  {
    q: "Is Board Brief free?",
    a: "Yes. Board Brief is a free Trello Power-Up with no limits on members or briefs.",
  },
  {
    q: "Which insights does Board Brief show?",
    a: "Total Cards, Completed, In Progress, Blocked, Overdue, Due Today, Unassigned and No Due Date — all read live from the board.",
  },
  {
    q: "How does it know a card is blocked?",
    a: "Cards are flagged as blocked by list name or by label, so it fits however your team marks blockers.",
  },
  {
    q: "Can I send an update to only some people?",
    a: "Yes. Choose exactly which board members receive each brief.",
  },
  {
    q: "Where do sent briefs go?",
    a: "Into a searchable inbox inside the Power-Up, split into Received and Sent tabs.",
  },
  {
    q: "Does it support markdown?",
    a: "Yes. The built-in editor supports markdown, and inserted stats arrive as formatted text.",
  },
];

const POWERUP_URL = "https://trello.com/power-ups/69cd48d99c33e927bb9672d7";

export default function BoardBriefLanding() {
  const rootRef = useRef(null);
  const [openFaqIndex, setOpenFaqIndex] = useState(0);

  useEffect(() => {
    const container = rootRef.current;
    if (!container) return;

    const reduceMotion =
      typeof window !== "undefined" &&
      window.matchMedia &&
      window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    const revealEls = container.querySelectorAll(".bb-reveal");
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
    <div className="bb-landing" ref={rootRef}>
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600;700&family=Space+Grotesk:wght@500;600;700&display=swap');

        .bb-landing {
          --bb-accent: #23b5b5;
          --bb-accent-600: #1a9797;
          --bb-accent-200: #8fe0e0;
          --bb-accent-glow: rgba(35, 181, 181, 0.38);
          --bb-bg: #070b11;
          --bb-bg-2: #0b1119;
          --bb-bg-3: #101826;
          --bb-card: rgba(255, 255, 255, 0.035);
          --bb-card-solid: #0f1722;
          --bb-line: rgba(255, 255, 255, 0.08);
          --bb-line-strong: rgba(255, 255, 255, 0.22);
          --bb-text: #e9eef4;
          --bb-text-2: #b4c0cc;
          --bb-muted: #8593a3;
          --bb-ok: #3ddc97;
          --bb-warn: #ffb648;
          --bb-danger: #ff6b6b;
          --bb-radius: 18px;
          --bb-radius-sm: 12px;
          --bb-shadow: 0 20px 60px -20px rgba(0, 0, 0, 0.7);
          --bb-font-head: "Space Grotesk", "Inter", system-ui, sans-serif;
          --bb-font-body: "Inter", system-ui, -apple-system, "Segoe UI", sans-serif;

          position: relative;
          font-family: var(--bb-font-body);
          background: var(--bb-bg);
          color: var(--bb-text);
          line-height: 1.6;
          font-size: 16px;
          overflow-x: hidden;
          -webkit-font-smoothing: antialiased;
        }

        .bb-landing *, .bb-landing *::before, .bb-landing *::after {
          box-sizing: border-box;
          margin: 0;
          padding: 0;
        }

        .bb-landing img, .bb-landing svg {
          display: block;
          max-width: 100%;
        }

        .bb-landing a {
          color: inherit;
          text-decoration: none;
        }

        .bb-landing h1, .bb-landing h2, .bb-landing h3, .bb-landing h4 {
          font-family: var(--bb-font-head);
          letter-spacing: -0.02em;
          line-height: 1.1;
        }

        .bb-container {
          width: min(1160px, calc(100% - 40px));
          margin-inline: auto;
          position: relative;
          z-index: 1;
        }

        /* background texture */
        .bb-bg-grid {
          position: absolute;
          inset: 0;
          z-index: 0;
          pointer-events: none;
          background:
            radial-gradient(900px 500px at 15% -10%, var(--bb-accent-glow), transparent 60%),
            radial-gradient(700px 400px at 95% 10%, rgba(35, 181, 181, 0.12), transparent 60%),
            var(--bb-bg);
        }

        .bb-bg-grid::after {
          content: "";
          position: absolute;
          inset: 0;
          background-image:
            linear-gradient(var(--bb-line) 1px, transparent 1px),
            linear-gradient(90deg, var(--bb-line) 1px, transparent 1px);
          background-size: 64px 64px;
          mask-image: radial-gradient(ellipse at top, black 10%, transparent 70%);
          -webkit-mask-image: radial-gradient(ellipse at top, black 10%, transparent 70%);
          opacity: 0.5;
        }

        /* buttons - high specificity */
        .bb-landing .bb-btn {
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

        .bb-landing .bb-btn:active {
          transform: translateY(1px);
        }

        .bb-landing .bb-btn-primary,
        .bb-landing a.bb-btn-primary,
        .bb-landing button.bb-btn-primary {
          background-color: var(--bb-accent);
          color: #03110f;
          border: 1px solid var(--bb-accent);
          box-shadow: 0 12px 30px -12px var(--bb-accent);
        }

        .bb-landing .bb-btn-primary:hover,
        .bb-landing a.bb-btn-primary:hover,
        .bb-landing button.bb-btn-primary:hover {
          background-color: var(--bb-accent-200);
          border-color: var(--bb-accent-200);
          color: #03110f;
          transform: translateY(-2px);
          box-shadow: 0 18px 36px -14px var(--bb-accent);
        }

        .bb-landing .bb-btn-ghost,
        .bb-landing a.bb-btn-ghost,
        .bb-landing button.bb-btn-ghost {
          background-color: var(--bb-card);
          color: var(--bb-text);
          border: 1px solid var(--bb-line-strong);
        }

        .bb-landing .bb-btn-ghost:hover,
        .bb-landing a.bb-btn-ghost:hover,
        .bb-landing button.bb-btn-ghost:hover {
          border-color: var(--bb-accent);
          color: var(--bb-accent);
        }

        .bb-landing .bb-btn .bb-ic {
          width: 18px;
          height: 18px;
        }

        /* hero */
        .bb-hero {
          padding: 72px 0 40px;
          position: relative;
        }

        .bb-hero-grid {
          display: grid;
          grid-template-columns: 1.05fr 0.95fr;
          gap: 48px;
          align-items: center;
        }

        .bb-eyebrow {
          display: inline-flex;
          align-items: center;
          gap: 8px;
          padding: 6px 12px 6px 8px;
          border-radius: 999px;
          border: 1px solid var(--bb-line-strong);
          background: var(--bb-card);
          font-size: 0.8rem;
          color: var(--bb-text-2);
          font-weight: 500;
        }

        .bb-eyebrow .bb-dot {
          width: 8px;
          height: 8px;
          border-radius: 50%;
          background: var(--bb-accent);
          box-shadow: 0 0 0 4px var(--bb-accent-glow);
          animation: bb-pulse 2.2s infinite;
        }

        @keyframes bb-pulse {
          0%, 100% { box-shadow: 0 0 0 3px var(--bb-accent-glow); }
          50% { box-shadow: 0 0 0 7px transparent; }
        }

        .bb-hero h1 {
          font-size: clamp(2.4rem, 5.2vw, 4.3rem);
          font-weight: 700;
          margin: 22px 0 18px;
          letter-spacing: -0.035em;
        }

        .bb-hero h1 .bb-grad {
          background: linear-gradient(90deg, var(--bb-accent), var(--bb-accent-200) 60%, var(--bb-accent));
          -webkit-background-clip: text;
          background-clip: text;
          color: transparent;
        }

        .bb-hero p.bb-lead {
          font-size: 1.12rem;
          color: var(--bb-text-2);
          max-width: 560px;
        }

        .bb-hero-cta {
          display: flex;
          flex-wrap: wrap;
          gap: 12px;
          margin-top: 30px;
        }

        .bb-trust {
          display: flex;
          flex-wrap: wrap;
          gap: 18px;
          margin-top: 26px;
          color: var(--bb-muted);
          font-size: 0.86rem;
        }

        .bb-trust span {
          display: inline-flex;
          align-items: center;
          gap: 7px;
        }

        .bb-trust .bb-ic {
          width: 16px;
          height: 16px;
          color: var(--bb-accent);
        }

        /* mockup frame */
        .bb-mock {
          position: relative;
        }

        .bb-mock .bb-glow {
          position: absolute;
          inset: 10% -5% -10%;
          background: radial-gradient(closest-side, var(--bb-accent-glow), transparent 70%);
          filter: blur(30px);
          z-index: -1;
        }

        .bb-win {
          background: var(--bb-card-solid);
          border: 1px solid var(--bb-line-strong);
          border-radius: var(--bb-radius);
          box-shadow: var(--bb-shadow);
          overflow: hidden;
          animation: bb-float 7s ease-in-out infinite;
        }

        @keyframes bb-float {
          0%, 100% { transform: translateY(0); }
          50% { transform: translateY(-8px); }
        }

        .bb-win-bar {
          display: flex;
          align-items: center;
          gap: 8px;
          padding: 12px 14px;
          border-bottom: 1px solid var(--bb-line);
          font-size: 0.78rem;
          color: var(--bb-muted);
        }

        .bb-win-bar i {
          width: 10px;
          height: 10px;
          border-radius: 50%;
          background: var(--bb-line-strong);
        }

        .bb-win-bar i:nth-child(1) { background: #ff5f57; }
        .bb-win-bar i:nth-child(2) { background: #febc2e; }
        .bb-win-bar i:nth-child(3) { background: #28c840; }

        .bb-win-bar .bb-title {
          margin-left: auto;
          font-family: var(--bb-font-head);
        }

        .bb-win-body {
          padding: 18px;
        }

        .bb-m-row {
          display: flex;
          align-items: center;
          justify-content: space-between;
          gap: 12px;
          padding: 11px 12px;
          border: 1px solid var(--bb-line);
          border-radius: 12px;
          background: var(--bb-card);
          margin-bottom: 10px;
          font-size: 0.86rem;
        }

        .bb-m-row .bb-lbl {
          color: var(--bb-text-2);
        }

        .bb-m-grid {
          display: grid;
          grid-template-columns: 1fr 1fr;
          gap: 10px;
        }

        .bb-m-kpi {
          padding: 12px;
          border: 1px solid var(--bb-line);
          border-radius: 12px;
          background: var(--bb-card);
        }

        .bb-m-kpi small {
          display: block;
          color: var(--bb-muted);
          font-size: 0.72rem;
        }

        .bb-m-kpi strong {
          font-family: var(--bb-font-head);
          font-size: 1.3rem;
          color: var(--bb-text);
        }

        .bb-m-btn {
          display: inline-flex;
          align-items: center;
          gap: 8px;
          padding: 9px 14px;
          border-radius: 10px;
          background: var(--bb-accent);
          color: #03110f;
          font-weight: 700;
          font-size: 0.82rem;
        }

        .bb-m-btn.ghost {
          background: transparent;
          border: 1px solid var(--bb-line-strong);
          color: var(--bb-text);
        }

        .bb-m-field {
          border: 1px solid var(--bb-line-strong);
          border-radius: 10px;
          padding: 10px 12px;
          font-size: 0.84rem;
          color: var(--bb-muted);
          margin-bottom: 10px;
          background: var(--bb-card);
          display: flex;
          justify-content: space-between;
          align-items: center;
        }

        .bb-m-field.focus {
          border-color: var(--bb-accent);
          box-shadow: 0 0 0 3px var(--bb-accent-glow);
          color: var(--bb-text);
        }

        .bb-m-chip {
          display: inline-flex;
          align-items: center;
          gap: 6px;
          padding: 6px 10px;
          border-radius: 999px;
          border: 1px solid var(--bb-line-strong);
          font-size: 0.78rem;
          margin: 4px 4px 0 0;
        }

        .bb-m-chip.on {
          border-color: var(--bb-accent);
          background: var(--bb-accent-glow);
          color: var(--bb-accent);
        }

        .bb-typing::after {
          content: "|";
          animation: bb-blink 1s infinite;
          color: var(--bb-accent);
        }

        @keyframes bb-blink {
          50% { opacity: 0; }
        }

        /* stats */
            .bb-stats {
            display: grid;
            grid-template-columns: repeat(4, minmax(0, 1fr));
            justify-content: center;
            gap: 14px;
            margin: 48px auto 0;
            max-width: 1160px;
            width: 100%;
            }

            .bb-stat {
            padding: 22px;
            border: 1px solid var(--bb-line);
            border-radius: var(--bb-radius);
            background: var(--bb-card);
            position: relative;
            overflow: hidden;
            display: flex;
            flex-direction: column;
            align-items: center;
            text-align: center;
            }

        .bb-stat::before {
          content: "";
          position: absolute;
          inset: 0 auto 0 0;
          width: 3px;
          background: var(--bb-accent);
          opacity: 0.8;
        }

        .bb-stat strong {
          display: block;
          font-family: var(--bb-font-head);
          font-size: 1.9rem;
          letter-spacing: -0.03em;
          line-height: 1.15;
          margin-bottom: 6px;
        }

        .bb-stat span {
          font-size: 0.86rem;
          color: var(--bb-muted);
        }

        /* sections */
        .bb-section {
          padding: 88px 0;
          position: relative;
          z-index: 1;
        }

        .bb-sec-head {
          max-width: 680px;
          margin-bottom: 44px;
        }

        .bb-kicker {
          display: inline-flex;
          align-items: center;
          gap: 10px;
          color: var(--bb-accent);
          font-weight: 600;
          font-size: 0.8rem;
          letter-spacing: 0.14em;
          text-transform: uppercase;
          margin-bottom: 14px;
        }

        .bb-kicker::before {
          content: "";
          width: 22px;
          height: 2px;
          background: var(--bb-accent);
        }

        .bb-landing h2 {
          font-size: clamp(1.9rem, 3.6vw, 2.8rem);
          font-weight: 700;
          margin-bottom: 14px;
        }

        .bb-sec-head p {
          color: var(--bb-text-2);
          font-size: 1.05rem;
        }

        /* problem */
        .bb-problem {
          display: grid;
          grid-template-columns: 1fr 1fr;
          gap: 18px;
        }

        .bb-pcard {
          padding: 28px;
          border-radius: var(--bb-radius);
          border: 1px solid var(--bb-line);
          background: var(--bb-card);
        }

        .bb-pcard.before {
          border-style: dashed;
        }

        .bb-pcard h3 {
          font-size: 1.15rem;
          margin-bottom: 16px;
          display: flex;
          align-items: center;
          gap: 10px;
        }

        .bb-pcard ul {
          list-style: none;
          display: grid;
          gap: 12px;
        }

        .bb-pcard li {
          display: flex;
          gap: 12px;
          color: var(--bb-text-2);
          font-size: 0.95rem;
        }

        .bb-pcard li .bb-ic {
          flex: none;
          width: 18px;
          height: 18px;
          margin-top: 4px;
        }

        .bb-pcard.before li .bb-ic {
          color: var(--bb-danger);
        }

        .bb-pcard.after {
          border-color: var(--bb-accent);
          background: linear-gradient(180deg, var(--bb-accent-glow), transparent 70%);
        }

        .bb-pcard.after li .bb-ic {
          color: var(--bb-accent);
        }

        /* bento features */
        .bb-bento {
          display: grid;
          grid-template-columns: repeat(6, 1fr);
          gap: 16px;
        }

        .bb-feat {
          grid-column: span 2;
          padding: 26px;
          border: 1px solid var(--bb-line);
          border-radius: var(--bb-radius);
          background: var(--bb-card);
          position: relative;
          overflow: hidden;
          transition: transform 0.3s, border-color 0.3s;
        }

        .bb-feat.wide {
          grid-column: span 3;
        }

        .bb-feat:hover {
          transform: translateY(-4px);
          border-color: var(--bb-accent);
        }

        .bb-feat::after {
          content: "";
          position: absolute;
          width: 220px;
          height: 220px;
          right: -80px;
          top: -80px;
          border-radius: 50%;
          background: radial-gradient(closest-side, var(--bb-accent-glow), transparent);
          opacity: 0;
          transition: opacity 0.3s;
        }

        .bb-feat:hover::after {
          opacity: 1;
        }

        .bb-feat .bb-ico {
          width: 46px;
          height: 46px;
          border-radius: 13px;
          display: grid;
          place-items: center;
          background: var(--bb-accent-glow);
          color: var(--bb-accent);
          margin-bottom: 18px;
        }

        .bb-feat h3 {
          font-size: 1.15rem;
          margin-bottom: 8px;
        }

        .bb-feat p {
          color: var(--bb-text-2);
          font-size: 0.95rem;
        }

        .bb-feat .bb-num {
          position: absolute;
          top: 18px;
          right: 20px;
          font-family: var(--bb-font-head);
          font-size: 0.8rem;
          color: var(--bb-muted);
          letter-spacing: 0.1em;
        }

        /* steps */
        .bb-steps {
          display: grid;
          grid-template-columns: repeat(3, 1fr);
          gap: 18px;
          counter-reset: bb-step;
        }

        .bb-step {
          padding: 30px 26px;
          border-radius: var(--bb-radius);
          border: 1px solid var(--bb-line);
          background: var(--bb-card);
          position: relative;
        }

        .bb-step::before {
          counter-increment: bb-step;
          content: "0" counter(bb-step);
          font-family: var(--bb-font-head);
          font-weight: 700;
          font-size: 2.6rem;
          color: var(--bb-accent);
          opacity: 0.9;
          letter-spacing: -0.04em;
          display: block;
          margin-bottom: 14px;
        }

        .bb-step h3 {
          font-size: 1.15rem;
          margin-bottom: 8px;
        }

        .bb-step p {
          color: var(--bb-text-2);
          font-size: 0.95rem;
        }

        /* use cases */
        .bb-cases {
          display: grid;
          grid-template-columns: repeat(4, 1fr);
          gap: 14px;
        }

        .bb-case {
          padding: 22px;
          border-radius: var(--bb-radius-sm);
          border: 1px solid var(--bb-line);
          background: var(--bb-card);
        }

        .bb-case .bb-ic {
          color: var(--bb-accent);
          margin-bottom: 12px;
        }

        .bb-case h4 {
          font-size: 1rem;
          margin-bottom: 6px;
        }

        .bb-case p {
          font-size: 0.88rem;
          color: var(--bb-muted);
        }

        /* pricing */
        .bb-price-wrap {
          display: grid;
          grid-template-columns: 1fr 1fr;
          gap: 22px;
          align-items: center;
        }

        .bb-price {
          padding: 36px;
          border-radius: 24px;
          border: 1px solid var(--bb-accent);
          background: linear-gradient(160deg, var(--bb-accent-glow), var(--bb-card) 60%);
          position: relative;
          overflow: hidden;
        }

        .bb-price .bb-badge {
          position: absolute;
          top: 18px;
          right: 18px;
          background: var(--bb-accent);
          color: #03110f;
          padding: 5px 11px;
          border-radius: 999px;
          font-size: 0.72rem;
          font-weight: 700;
          letter-spacing: 0.06em;
          text-transform: uppercase;
        }

        .bb-price .bb-amount {
          font-family: var(--bb-font-head);
          font-size: 3.6rem;
          font-weight: 700;
          letter-spacing: -0.04em;
          line-height: 1;
        }

        .bb-price .bb-amount small {
          font-size: 1rem;
          color: var(--bb-muted);
          font-weight: 500;
          letter-spacing: 0;
          margin-left: 6px;
        }

        .bb-price ul {
          list-style: none;
          margin: 24px 0 28px;
          display: grid;
          gap: 11px;
        }

        .bb-price li {
          display: flex;
          gap: 10px;
          align-items: flex-start;
          color: var(--bb-text-2);
          font-size: 0.95rem;
        }

        .bb-price li .bb-ic {
          color: var(--bb-accent);
          width: 18px;
          height: 18px;
          flex: none;
          margin-top: 3px;
        }

        .bb-price-side h3 {
          font-size: 1.6rem;
          margin-bottom: 12px;
        }

        .bb-price-side p {
          color: var(--bb-text-2);
          margin-bottom: 14px;
        }

        /* faq */
        .bb-faq {
          display: grid;
          gap: 10px;
          max-width: 820px;
        }

        .bb-faq-item {
          border: 1px solid var(--bb-line);
          border-radius: 14px;
          background: var(--bb-card);
          overflow: hidden;
        }

        .bb-landing .bb-faq-trigger {
          width: 100%;
          text-align: left;
          cursor: pointer;
          padding: 20px 22px;
          font-weight: 600;
          display: flex;
          justify-content: space-between;
          align-items: center;
          gap: 16px;
          font-family: var(--bb-font-head);
          font-size: 1.02rem;
          color: var(--bb-text);
          background: transparent;
          border: 0;
        }

        .bb-faq-trigger .bb-plus {
          width: 26px;
          height: 26px;
          border-radius: 50%;
          border: 1px solid var(--bb-line-strong);
          display: grid;
          place-items: center;
          flex: none;
          transition: transform 0.25s, background 0.25s, color 0.25s, border-color 0.25s;
          color: var(--bb-accent);
        }

        .bb-faq-item.open .bb-faq-trigger .bb-plus {
          transform: rotate(45deg);
          background: var(--bb-accent);
          color: #03110f;
          border-color: var(--bb-accent);
        }

        .bb-faq .bb-ans {
          padding: 0 22px 20px;
          color: var(--bb-text-2);
          font-size: 0.95rem;
        }

        /* CTA band */
        .bb-cta {
          padding: 40px 0 90px;
          position: relative;
          z-index: 1;
        }

        .bb-cta-box {
          position: relative;
          overflow: hidden;
          border-radius: 28px;
          padding: 64px 40px;
          text-align: center;
          border: 1px solid var(--bb-accent);
          background:
            radial-gradient(600px 300px at 50% 120%, var(--bb-accent-glow), transparent 70%),
            var(--bb-card-solid);
        }

        .bb-cta-box h2 {
          margin-bottom: 12px;
        }

        .bb-cta-box p {
          color: var(--bb-text-2);
          max-width: 560px;
          margin: 0 auto 26px;
        }

        .bb-cta-box .bb-orb {
          position: absolute;
          width: 420px;
          height: 420px;
          border-radius: 50%;
          border: 1px solid var(--bb-accent);
          opacity: 0.18;
          left: 50%;
          top: 50%;
          transform: translate(-50%, -50%);
          animation: bb-spin 30s linear infinite;
          pointer-events: none;
        }

        .bb-cta-box .bb-orb.o2 {
          width: 620px;
          height: 620px;
          opacity: 0.1;
          animation-duration: 50s;
        }

        @keyframes bb-spin {
          to { transform: translate(-50%, -50%) rotate(360deg); }
        }

        /* reveal */
        .bb-reveal {
          opacity: 0;
          transform: translateY(22px);
          transition: opacity 0.7s cubic-bezier(0.2, 0.8, 0.2, 1), transform 0.7s cubic-bezier(0.2, 0.8, 0.2, 1);
        }

        .bb-reveal.in {
          opacity: 1;
          transform: none;
        }

        .bb-reveal[data-d="1"] { transition-delay: 0.08s; }
        .bb-reveal[data-d="2"] { transition-delay: 0.16s; }
        .bb-reveal[data-d="3"] { transition-delay: 0.24s; }
        .bb-reveal[data-d="4"] { transition-delay: 0.32s; }

        /* responsive */
        @media (max-width: 980px) {
          .bb-hero-grid { grid-template-columns: 1fr; gap: 36px; }
          .bb-hero { padding-top: 44px; }
          .bb-feat, .bb-feat.wide { grid-column: span 3; }
        }

        @media (max-width: 900px) {
          .bb-stats { grid-template-columns: repeat(2, 1fr); }
          .bb-problem { grid-template-columns: 1fr; }
          .bb-steps { grid-template-columns: 1fr; }
          .bb-cases { grid-template-columns: repeat(2, 1fr); }
          .bb-price-wrap { grid-template-columns: 1fr; }
        }

        @media (max-width: 700px) {
          .bb-section { padding: 64px 0; }
        }

        @media (max-width: 640px) {
          .bb-container { width: calc(100% - 32px); }
          .bb-stats { grid-template-columns: 1fr 1fr; gap: 10px; }
          .bb-stat { padding: 16px; }
          .bb-stat strong { font-size: 1.5rem; }
          .bb-hero h1 { font-size: 2.3rem; }
          .bb-cta-box { padding: 48px 22px; }
          .bb-price { padding: 26px; }
          .bb-price .bb-amount { font-size: 2.8rem; }
          .bb-feat, .bb-feat.wide { grid-column: span 6; }
        }

        @media (max-width: 520px) {
          .bb-cases { grid-template-columns: 1fr; }
        }

        @media (prefers-reduced-motion: reduce) {
          .bb-landing * { animation: none !important; transition: none !important; }
          .bb-reveal { opacity: 1; transform: none; }
        }
      `}</style>

      <div className="bb-bg-grid" aria-hidden="true" />

      <main id="top">
        {/* HERO */}
        <section className="bb-hero">
          <div className="bb-container bb-hero-grid">
            <div>
              <span className="bb-eyebrow">
                <span className="bb-dot" />
                Free Trello Power-Up · Communication &amp; collaboration
              </span>
              <h1>
                Turn raw card data into a{" "}
                <span className="bb-grad">clear team update</span> in seconds
              </h1>
              <p className="bb-lead">
                Board Brief reads your Trello board and gives you a live
                insights dashboard — overdue, blocked, unassigned, due today —
                then lets you click any stat into a markdown draft and send it
                to the whole board or just the people who need it.
              </p>
              <div className="bb-hero-cta">
                <a
                  className="bb-btn bb-btn-primary"
                  href={POWERUP_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  Add Board Brief to Trello
                  <svg
                    className="bb-ic"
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
                <a className="bb-btn bb-btn-ghost" href="#how-it-works">
                  See how it works
                </a>
              </div>
              <div className="bb-trust">
                <span>
                  <svg
                    className="bb-ic"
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
                    className="bb-ic"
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
                  Live board insights
                </span>
                <span>
                  <svg
                    className="bb-ic"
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
                  Searchable sent &amp; received inbox
                </span>
              </div>
            </div>

            <div className="bb-mock" aria-hidden="true">
              <div className="bb-glow" />
              <div className="bb-win">
                <div className="bb-win-bar">
                  <i />
                  <i />
                  <i />
                  <span className="bb-title">Board Brief · Insights</span>
                </div>
                <div className="bb-win-body">
                  <div
                    className="bb-m-grid"
                    style={{
                      gridTemplateColumns: "repeat(4,1fr)",
                      marginBottom: "10px",
                    }}
                  >
                    <div className="bb-m-kpi">
                      <small>Total</small>
                      <strong>84</strong>
                    </div>
                    <div className="bb-m-kpi">
                      <small>Overdue</small>
                      <strong style={{ color: "var(--bb-danger)" }}>7</strong>
                    </div>
                    <div className="bb-m-kpi">
                      <small>Blocked</small>
                      <strong style={{ color: "var(--bb-warn)" }}>3</strong>
                    </div>
                    <div className="bb-m-kpi">
                      <small>Unassigned</small>
                      <strong>5</strong>
                    </div>
                  </div>
                  <div
                    className="bb-m-field focus"
                    style={{
                      flexDirection: "column",
                      alignItems: "stretch",
                      gap: "4px",
                      color: "var(--bb-text)",
                    }}
                  >
                    <span
                      style={{ fontSize: "0.72rem", color: "var(--bb-muted)" }}
                    >
                      Draft · markdown
                    </span>
                    <span>
                      <b>## Sprint 14 update</b>
                    </span>
                    <span>
                      - <b>7 overdue</b> cards need owners by Friday
                    </span>
                    <span>
                      - <b>3 blocked</b> on design review
                      <span className="bb-typing" />
                    </span>
                  </div>
                  <div className="bb-m-row">
                    <span className="bb-lbl">Send to</span>
                    <span>
                      <span className="bb-m-chip on">Leads</span>
                      <span className="bb-m-chip on">Design</span>
                      <span className="bb-m-chip">Everyone</span>
                    </span>
                  </div>
                  <div style={{ display: "flex", gap: "8px" }}>
                    <span className="bb-m-btn">Send brief</span>
                    <span className="bb-m-btn ghost">Save draft</span>
                  </div>
                </div>
              </div>
            </div>
          </div>

          <div className="bb-container bb-stats">
            {STATS.map((st, idx) => (
              <div
                className="bb-stat bb-reveal"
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
        <section className="bb-section" id="why">
          <div className="bb-container">
            <div className="bb-sec-head bb-reveal">
              <span className="bb-kicker">Why Board Brief</span>
              <h2>
                Status updates shouldn&apos;t mean digging through every list
              </h2>
              <p>
                Figuring out what&apos;s overdue, stuck or unowned is manual
                work on most boards. Board Brief surfaces it instantly and turns
                it into an update you can send.
              </p>
            </div>
            <div className="bb-problem">
              <div className="bb-pcard before bb-reveal" data-d="1">
                <h3>
                  <svg
                    className="bb-ic"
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
                  Without Board Brief
                </h3>
                <ul>
                  {BEFORE_ITEMS.map((item) => (
                    <li key={item}>
                      <svg
                        className="bb-ic"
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

              <div className="bb-pcard after bb-reveal" data-d="2">
                <h3>
                  <svg
                    className="bb-ic"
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
                  With Board Brief
                </h3>
                <ul>
                  {AFTER_ITEMS.map((item) => (
                    <li key={item}>
                      <svg
                        className="bb-ic"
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
        <section className="bb-section" id="features">
          <div className="bb-container">
            <div className="bb-sec-head bb-reveal">
              <span className="bb-kicker">Features</span>
              <h2>Insights, editor and delivery in one Power-Up</h2>
              <p>
                Everything between “what&apos;s the status?” and “here&apos;s
                the update” — without leaving the board.
              </p>
            </div>
            <div className="bb-bento">
              {FEATURES.map((feat, idx) => (
                <article
                  className={`bb-feat ${feat.wide ? "wide" : ""} bb-reveal`}
                  data-d={String((idx % 4) + 1)}
                  key={feat.num}
                >
                  <span className="bb-num">{feat.num}</span>
                  <div className="bb-ico">{feat.icon}</div>
                  <h3>{feat.title}</h3>
                  <p>{feat.desc}</p>
                </article>
              ))}
            </div>
          </div>
        </section>

        {/* HOW IT WORKS */}
        <section className="bb-section" id="how-it-works">
          <div className="bb-container">
            <div className="bb-sec-head bb-reveal">
              <span className="bb-kicker">How it works</span>
              <h2>From board to brief in three steps</h2>
              <p>Insights load automatically — you just write and send.</p>
            </div>
            <div className="bb-steps">
              {STEPS.map((st, idx) => (
                <div
                  className="bb-step bb-reveal"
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
        <section className="bb-section" id="use-cases">
          <div className="bb-container">
            <div className="bb-sec-head bb-reveal">
              <span className="bb-kicker">Built for</span>
              <h2>For anyone who owes someone a status update</h2>
              <p>Project managers, team leads, agencies and async teams.</p>
            </div>
            <div className="bb-cases">
              {USE_CASES.map((uc, idx) => (
                <div
                  className="bb-case bb-reveal"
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
        <section className="bb-section" id="pricing">
          <div className="bb-container bb-price-wrap">
            <div className="bb-price bb-reveal">
              <span className="bb-badge">Free forever</span>
              <span className="bb-kicker">Pricing</span>
              <div className="bb-amount">
                $0<small>/ month</small>
              </div>
              <ul>
                {PRICING_FEATURES.map((pf) => (
                  <li key={pf}>
                    <svg
                      className="bb-ic"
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
                className="bb-btn bb-btn-primary"
                href={POWERUP_URL}
                target="_blank"
                rel="noopener noreferrer"
              >
                Add Board Brief to your board
                <svg
                  className="bb-ic"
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
            <div className="bb-price-side bb-reveal" data-d="2">
              <h3>Reporting that costs nothing but a click</h3>
              <p>
                Board Brief is a free Trello Power-Up — no per-member pricing,
                no brief limits.
              </p>
              <p>
                Add it to a board, open it from the toolbar and your first
                insights are already loaded.
              </p>
            </div>
          </div>
        </section>

        {/* FAQ */}
        <section className="bb-section" id="faq">
          <div className="bb-container">
            <div className="bb-sec-head bb-reveal">
              <span className="bb-kicker">FAQ</span>
              <h2>Board Brief questions, answered</h2>
              <p>
                Everything teams ask before adding Board Brief to their Trello
                boards.
              </p>
            </div>
            <div className="bb-faq bb-reveal">
              {FAQ_ITEMS.map((item, idx) => {
                const isOpen = openFaqIndex === idx;
                return (
                  <div
                    className={`bb-faq-item ${isOpen ? "open" : ""}`}
                    key={item.q}
                  >
                    <button
                      type="button"
                      className="bb-faq-trigger"
                      aria-expanded={isOpen}
                      onClick={() => setOpenFaqIndex(isOpen ? -1 : idx)}
                    >
                      <span>{item.q}</span>
                      <span className="bb-plus" aria-hidden="true">
                        <svg
                          className="bb-ic"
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
                    {isOpen && <div className="bb-ans">{item.a}</div>}
                  </div>
                );
              })}
            </div>
          </div>
        </section>

        {/* CTA */}
        <section className="bb-cta">
          <div className="bb-container">
            <div className="bb-cta-box bb-reveal">
              <div className="bb-orb" />
              <div className="bb-orb o2" />
              <h2>Send your next status update in seconds</h2>
              <p>
                Add Board Brief to your Trello board free and turn live card
                data into briefs your team actually reads.
              </p>
              <a
                className="bb-btn bb-btn-primary"
                href={POWERUP_URL}
                target="_blank"
                rel="noopener noreferrer"
              >
                Add Board Brief to Trello — free
                <svg
                  className="bb-ic"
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
