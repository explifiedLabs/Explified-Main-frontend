import React, { useState, useEffect, useRef } from "react";

const STATS = [
  {
    num: "Only you",
    text: "Can see your notes on a shared board",
  },
  {
    num: "1-click",
    text: "Copy to clipboard",
  },
  {
    num: "Optional",
    text: "Push a note to card comments",
  },
  {
    num: "$0",
    text: "Free — unlimited notes",
  },
];

const BEFORE_ITEMS = [
  "Personal reminders cluttering card comments",
  "Sensitive details kept in a separate app or sticky note",
  "Drafts shared before they’re ready",
  "Notes lost between the card and your notebook",
];

const AFTER_ITEMS = [
  "A private note on any card that only you can see",
  "Sensitive or temporary info stored right where the work is",
  "Draft privately, then share to comments when ready",
  "Notes saved in Trello’s member-specific storage, always one click away",
];

const FEATURES = [
  {
    num: "01",
    title: "Private notes per card",
    desc: "Add personal notes to any card that only you can see — perfect for internal thoughts, reminders or sensitive data.",
    wide: false,
    icon: (
      <svg
        className="sn-ic"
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
  {
    num: "02",
    title: "Edit mode for clean UX",
    desc: "Read notes in a distraction-free layout and switch to edit mode only when you need it. No clutter.",
    wide: false,
    icon: (
      <svg
        className="sn-ic"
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
    num: "03",
    title: "One-click copy",
    desc: "Copy a note to your clipboard with a single click for use anywhere else.",
    wide: false,
    icon: (
      <svg
        className="sn-ic"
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
        <path d="M10 14a4 4 0 0 0 5.7 0l3-3a4 4 0 0 0-5.7-5.7l-1.5 1.5" />
        <path d="M14 10a4 4 0 0 0-5.7 0l-3 3a4 4 0 0 0 5.7 5.7l1.5-1.5" />
      </svg>
    ),
  },
  {
    num: "04",
    title: "Optional share to comments",
    desc: "Need to make a note public? Push it directly into the card’s comment section when — and only when — you choose to.",
    wide: true,
    icon: (
      <svg
        className="sn-ic"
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
    num: "05",
    title: "Secure authentication & storage",
    desc: "Connect your Trello account securely. Notes are stored privately using Trello’s member-specific storage, so they stay tied to you, not the board.",
    wide: true,
    icon: (
      <svg
        className="sn-ic"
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
    num: "06",
    title: "Theme-adaptive UI",
    desc: "Automatically matches Trello’s light and dark modes for a seamless, native experience.",
    wide: true,
    icon: (
      <svg
        className="sn-ic"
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
        <rect x="2" y="7" width="20" height="10" rx="5" />
        <circle cx="16" cy="12" r="3" />
      </svg>
    ),
  },
  {
    num: "07",
    title: "Works on every card",
    desc: "Open any Trello card, find the Secure Notes section and start writing — no setup per board.",
    wide: true,
    icon: (
      <svg
        className="sn-ic"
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
    ),
  },
];

const STEPS = [
  {
    title: "Open a card",
    desc: "Open any Trello card and find the Secure Notes section.",
  },
  {
    title: "Click Edit & write",
    desc: "Switch to edit mode, add your private note and save.",
  },
  {
    title: "Access anytime",
    desc: "Come back to it whenever you like — copy it, or share it to comments if you decide to.",
  },
];

const USE_CASES = [
  {
    title: "Shared boards",
    desc: "Personal reminders on cards the whole team can see.",
    icon: (
      <svg
        className="sn-ic"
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
    title: "Drafting ideas",
    desc: "Write it privately first, share to comments when it’s ready.",
    icon: (
      <svg
        className="sn-ic"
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
    title: "Sensitive information",
    desc: "Keep temporary or confidential details off public comments.",
    icon: (
      <svg
        className="sn-ic"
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
  {
    title: "Tidy cards",
    desc: "Keep your own context without adding noise for everyone else.",
    icon: (
      <svg
        className="sn-ic"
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
];

const PRICING_FEATURES = [
  "Private notes on any card, visible only to you",
  "Clean view mode and dedicated edit mode",
  "One-click copy to clipboard",
  "Optional share to card comments",
  "Secure Trello authentication & member-specific storage",
  "Automatic light / dark theme support",
];

const FAQ_ITEMS = [
  {
    q: "Is Secure Notes free?",
    a: "Yes. Secure Notes is a free Trello Power-Up with no limits on notes or cards.",
  },
  {
    q: "Who can see my notes?",
    a: "Only you. Notes are stored using Trello’s member-specific storage, so other board members can’t see them.",
  },
  {
    q: "Can I share a note with the team?",
    a: "Yes, optionally. You can push a note directly to the card’s comment section whenever you choose.",
  },
  {
    q: "Does it work in dark mode?",
    a: "Yes. The interface automatically adapts to Trello’s light and dark themes.",
  },
  {
    q: "Do I need an account or setup?",
    a: "You connect your Trello account securely once; after that, the Secure Notes section appears on every card.",
  },
  {
    q: "Can I copy a note elsewhere?",
    a: "Yes. One-click copy puts the note on your clipboard for use in any other app.",
  },
];

const POWERUP_URL = "https://trello.com/power-ups/69de3fb048393f36756a1ffb";

export default function SecureNotesLanding() {
  const rootRef = useRef(null);
  const [openFaqIndex, setOpenFaqIndex] = useState(0);

  useEffect(() => {
    const container = rootRef.current;
    if (!container) return;

    const reduceMotion =
      typeof window !== "undefined" &&
      window.matchMedia &&
      window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    const revealEls = container.querySelectorAll(".sn-reveal");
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
    <div className="sn-landing" ref={rootRef}>
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600;700&family=Space+Grotesk:wght@500;600;700&display=swap');

        .sn-landing {
          --sn-accent: #23b5b5;
          --sn-accent-600: #1a9797;
          --sn-accent-200: #8fe0e0;
          --sn-accent-glow: rgba(35, 181, 181, 0.38);
          --sn-bg: #070b11;
          --sn-bg-2: #0b1119;
          --sn-bg-3: #101826;
          --sn-card: rgba(255, 255, 255, 0.035);
          --sn-card-solid: #0f1722;
          --sn-line: rgba(255, 255, 255, 0.08);
          --sn-line-strong: rgba(255, 255, 255, 0.22);
          --sn-text: #e9eef4;
          --sn-text-2: #b4c0cc;
          --sn-muted: #8593a3;
          --sn-ok: #3ddc97;
          --sn-warn: #ffb648;
          --sn-danger: #ff6b6b;
          --sn-radius: 18px;
          --sn-radius-sm: 12px;
          --sn-shadow: 0 20px 60px -20px rgba(0, 0, 0, 0.7);
          --sn-font-head: "Space Grotesk", "Inter", system-ui, sans-serif;
          --sn-font-body: "Inter", system-ui, -apple-system, "Segoe UI", sans-serif;

          position: relative;
          font-family: var(--sn-font-body);
          background: var(--sn-bg);
          color: var(--sn-text);
          line-height: 1.6;
          font-size: 16px;
          overflow-x: hidden;
          -webkit-font-smoothing: antialiased;
        }

        .sn-landing *, .sn-landing *::before, .sn-landing *::after {
          box-sizing: border-box;
          margin: 0;
          padding: 0;
        }

        .sn-landing img, .sn-landing svg {
          display: block;
          max-width: 100%;
        }

        .sn-landing a {
          color: inherit;
          text-decoration: none;
        }

        .sn-landing h1, .sn-landing h2, .sn-landing h3, .sn-landing h4 {
          font-family: var(--sn-font-head);
          letter-spacing: -0.02em;
          line-height: 1.1;
        }

        .sn-container {
          width: min(1160px, calc(100% - 40px));
          margin-inline: auto;
          position: relative;
          z-index: 1;
        }

        /* background texture */
        .sn-bg-grid {
          position: absolute;
          inset: 0;
          z-index: 0;
          pointer-events: none;
          background:
            radial-gradient(900px 500px at 15% -10%, var(--sn-accent-glow), transparent 60%),
            radial-gradient(700px 400px at 95% 10%, rgba(35, 181, 181, 0.12), transparent 60%),
            var(--sn-bg);
        }

        .sn-bg-grid::after {
          content: "";
          position: absolute;
          inset: 0;
          background-image:
            linear-gradient(var(--sn-line) 1px, transparent 1px),
            linear-gradient(90deg, var(--sn-line) 1px, transparent 1px);
          background-size: 64px 64px;
          mask-image: radial-gradient(ellipse at top, black 10%, transparent 70%);
          -webkit-mask-image: radial-gradient(ellipse at top, black 10%, transparent 70%);
          opacity: 0.5;
        }

        /* buttons - high specificity */
        .sn-landing .sn-btn {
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

        .sn-landing .sn-btn:active {
          transform: translateY(1px);
        }

        .sn-landing .sn-btn-primary,
        .sn-landing a.sn-btn-primary,
        .sn-landing button.sn-btn-primary {
          background-color: var(--sn-accent);
          color: #03110f;
          border: 1px solid var(--sn-accent);
          box-shadow: 0 12px 30px -12px var(--sn-accent);
        }

        .sn-landing .sn-btn-primary:hover,
        .sn-landing a.sn-btn-primary:hover,
        .sn-landing button.sn-btn-primary:hover {
          background-color: var(--sn-accent-200);
          border-color: var(--sn-accent-200);
          color: #03110f;
          transform: translateY(-2px);
          box-shadow: 0 18px 36px -14px var(--sn-accent);
        }

        .sn-landing .sn-btn-ghost,
        .sn-landing a.sn-btn-ghost,
        .sn-landing button.sn-btn-ghost {
          background-color: var(--sn-card);
          color: var(--sn-text);
          border: 1px solid var(--sn-line-strong);
        }

        .sn-landing .sn-btn-ghost:hover,
        .sn-landing a.sn-btn-ghost:hover,
        .sn-landing button.sn-btn-ghost:hover {
          border-color: var(--sn-accent);
          color: var(--sn-accent);
        }

        .sn-landing .sn-btn .sn-ic {
          width: 18px;
          height: 18px;
        }

        /* hero */
        .sn-hero {
          padding: 72px 0 40px;
          position: relative;
        }

        .sn-hero-grid {
          display: grid;
          grid-template-columns: 1.05fr 0.95fr;
          gap: 48px;
          align-items: center;
        }

        .sn-eyebrow {
          display: inline-flex;
          align-items: center;
          gap: 8px;
          padding: 6px 12px 6px 8px;
          border-radius: 999px;
          border: 1px solid var(--sn-line-strong);
          background: var(--sn-card);
          font-size: 0.8rem;
          color: var(--sn-text-2);
          font-weight: 500;
        }

        .sn-eyebrow .sn-dot {
          width: 8px;
          height: 8px;
          border-radius: 50%;
          background: var(--sn-accent);
          box-shadow: 0 0 0 4px var(--sn-accent-glow);
          animation: sn-pulse 2.2s infinite;
        }

        @keyframes sn-pulse {
          0%, 100% { box-shadow: 0 0 0 3px var(--sn-accent-glow); }
          50% { box-shadow: 0 0 0 7px transparent; }
        }

        .sn-hero h1 {
          font-size: clamp(2.4rem, 5.2vw, 4.3rem);
          font-weight: 700;
          margin: 22px 0 18px;
          letter-spacing: -0.035em;
        }

        .sn-hero h1 .sn-grad {
          background: linear-gradient(90deg, var(--sn-accent), var(--sn-accent-200) 60%, var(--sn-accent));
          -webkit-background-clip: text;
          background-clip: text;
          color: transparent;
        }

        .sn-hero p.sn-lead {
          font-size: 1.12rem;
          color: var(--sn-text-2);
          max-width: 560px;
        }

        .sn-hero-cta {
          display: flex;
          flex-wrap: wrap;
          gap: 12px;
          margin-top: 30px;
        }

        .sn-trust {
          display: flex;
          flex-wrap: wrap;
          gap: 18px;
          margin-top: 26px;
          color: var(--sn-muted);
          font-size: 0.86rem;
        }

        .sn-trust span {
          display: inline-flex;
          align-items: center;
          gap: 7px;
        }

        .sn-trust .sn-ic {
          width: 16px;
          height: 16px;
          color: var(--sn-accent);
        }

        /* mockup frame */
        .sn-mock {
          position: relative;
        }

        .sn-mock .sn-glow {
          position: absolute;
          inset: 10% -5% -10%;
          background: radial-gradient(closest-side, var(--sn-accent-glow), transparent 70%);
          filter: blur(30px);
          z-index: -1;
        }

        .sn-win {
          background: var(--sn-card-solid);
          border: 1px solid var(--sn-line-strong);
          border-radius: var(--sn-radius);
          box-shadow: var(--sn-shadow);
          overflow: hidden;
          animation: sn-float 7s ease-in-out infinite;
        }

        @keyframes sn-float {
          0%, 100% { transform: translateY(0); }
          50% { transform: translateY(-8px); }
        }

        .sn-win-bar {
          display: flex;
          align-items: center;
          gap: 8px;
          padding: 12px 14px;
          border-bottom: 1px solid var(--sn-line);
          font-size: 0.78rem;
          color: var(--sn-muted);
        }

        .sn-win-bar i {
          width: 10px;
          height: 10px;
          border-radius: 50%;
          background: var(--sn-line-strong);
        }

        .sn-win-bar i:nth-child(1) { background: #ff5f57; }
        .sn-win-bar i:nth-child(2) { background: #febc2e; }
        .sn-win-bar i:nth-child(3) { background: #28c840; }

        .sn-win-bar .sn-title {
          margin-left: auto;
          font-family: var(--sn-font-head);
        }

        .sn-win-body {
          padding: 18px;
        }

        .sn-m-row {
          display: flex;
          align-items: center;
          justify-content: space-between;
          gap: 12px;
          padding: 11px 12px;
          border: 1px solid var(--sn-line);
          border-radius: 12px;
          background: var(--sn-card);
          margin-bottom: 10px;
          font-size: 0.86rem;
        }

        .sn-m-row .sn-lbl {
          color: var(--sn-text-2);
        }

        .sn-m-pill {
          padding: 4px 10px;
          border-radius: 999px;
          font-size: 0.72rem;
          font-weight: 600;
          letter-spacing: 0.02em;
        }

        .sn-m-pill.acc {
          background: var(--sn-accent-glow);
          color: var(--sn-accent);
        }

        .sn-m-btn {
          display: inline-flex;
          align-items: center;
          gap: 8px;
          padding: 9px 14px;
          border-radius: 10px;
          background: var(--sn-accent);
          color: #03110f;
          font-weight: 700;
          font-size: 0.82rem;
        }

        .sn-m-btn.ghost {
          background: transparent;
          border: 1px solid var(--sn-line-strong);
          color: var(--sn-text);
        }

        .sn-m-toast {
          display: flex;
          gap: 12px;
          align-items: flex-start;
          padding: 12px;
          border-radius: 14px;
          background: var(--sn-bg-3);
          border: 1px solid var(--sn-line-strong);
          box-shadow: var(--sn-shadow);
          animation: sn-slidein 0.8s 1s cubic-bezier(0.2, 0.8, 0.2, 1) both;
        }

        @keyframes sn-slidein {
          from { opacity: 0; transform: translateY(16px); }
          to { opacity: 1; transform: none; }
        }

        .sn-m-toast .sn-app {
          width: 36px;
          height: 36px;
          border-radius: 9px;
          background: linear-gradient(135deg, var(--sn-accent), var(--sn-accent-600));
          display: grid;
          place-items: center;
          color: #03110f;
          font-weight: 800;
          font-size: 0.8rem;
          flex: none;
        }

        .sn-m-toast strong {
          display: block;
          font-size: 0.84rem;
        }

        .sn-m-toast span {
          font-size: 0.78rem;
          color: var(--sn-text-2);
        }

        .sn-m-field {
          border: 1px solid var(--sn-line-strong);
          border-radius: 10px;
          padding: 10px 12px;
          font-size: 0.84rem;
          color: var(--sn-muted);
          margin-bottom: 10px;
          background: var(--sn-card);
          display: flex;
          justify-content: space-between;
          align-items: center;
        }

        .sn-m-field.focus {
          border-color: var(--sn-accent);
          box-shadow: 0 0 0 3px var(--sn-accent-glow);
          color: var(--sn-text);
        }

        .sn-typing::after {
          content: "|";
          animation: sn-blink 1s infinite;
          color: var(--sn-accent);
        }

        @keyframes sn-blink {
          50% { opacity: 0; }
        }

        /* stats - centered */
        .sn-stats {
          display: grid;
          grid-template-columns: repeat(4, minmax(0, 1fr));
          justify-content: center;
          gap: 14px;
          margin: 48px auto 0;
          max-width: 1160px;
          width: 100%;
        }

        .sn-stat {
          padding: 22px;
          border: 1px solid var(--sn-line);
          border-radius: var(--sn-radius);
          background: var(--sn-card);
          position: relative;
          overflow: hidden;
          display: flex;
          flex-direction: column;
          align-items: center;
          text-align: center;
        }

        .sn-stat::before {
          content: "";
          position: absolute;
          inset: 0 auto 0 0;
          width: 3px;
          background: var(--sn-accent);
          opacity: 0.8;
        }

        .sn-stat strong {
          display: block;
          font-family: var(--sn-font-head);
          font-size: 1.9rem;
          letter-spacing: -0.03em;
          line-height: 1.15;
          margin-bottom: 6px;
        }

        .sn-stat span {
          font-size: 0.86rem;
          color: var(--sn-muted);
        }

        /* sections */
        .sn-section {
          padding: 88px 0;
          position: relative;
          z-index: 1;
        }

        .sn-sec-head {
          max-width: 680px;
          margin-bottom: 44px;
        }

        .sn-kicker {
          display: inline-flex;
          align-items: center;
          gap: 10px;
          color: var(--sn-accent);
          font-weight: 600;
          font-size: 0.8rem;
          letter-spacing: 0.14em;
          text-transform: uppercase;
          margin-bottom: 14px;
        }

        .sn-kicker::before {
          content: "";
          width: 22px;
          height: 2px;
          background: var(--sn-accent);
        }

        .sn-landing h2 {
          font-size: clamp(1.9rem, 3.6vw, 2.8rem);
          font-weight: 700;
          margin-bottom: 14px;
        }

        .sn-sec-head p {
          color: var(--sn-text-2);
          font-size: 1.05rem;
        }

        /* problem */
        .sn-problem {
          display: grid;
          grid-template-columns: 1fr 1fr;
          gap: 18px;
        }

        .sn-pcard {
          padding: 28px;
          border-radius: var(--sn-radius);
          border: 1px solid var(--sn-line);
          background: var(--sn-card);
        }

        .sn-pcard.before {
          border-style: dashed;
        }

        .sn-pcard h3 {
          font-size: 1.15rem;
          margin-bottom: 16px;
          display: flex;
          align-items: center;
          gap: 10px;
        }

        .sn-pcard ul {
          list-style: none;
          display: grid;
          gap: 12px;
        }

        .sn-pcard li {
          display: flex;
          gap: 12px;
          color: var(--sn-text-2);
          font-size: 0.95rem;
        }

        .sn-pcard li .sn-ic {
          flex: none;
          width: 18px;
          height: 18px;
          margin-top: 4px;
        }

        .sn-pcard.before li .sn-ic {
          color: var(--sn-danger);
        }

        .sn-pcard.after {
          border-color: var(--sn-accent);
          background: linear-gradient(180deg, var(--sn-accent-glow), transparent 70%);
        }

        .sn-pcard.after li .sn-ic {
          color: var(--sn-accent);
        }

        /* bento features */
        .sn-bento {
          display: grid;
          grid-template-columns: repeat(6, 1fr);
          gap: 16px;
        }

        .sn-feat {
          grid-column: span 2;
          padding: 26px;
          border: 1px solid var(--sn-line);
          border-radius: var(--sn-radius);
          background: var(--sn-card);
          position: relative;
          overflow: hidden;
          transition: transform 0.3s, border-color 0.3s;
        }

        .sn-feat.wide {
          grid-column: span 3;
        }

        .sn-feat:hover {
          transform: translateY(-4px);
          border-color: var(--sn-accent);
        }

        .sn-feat::after {
          content: "";
          position: absolute;
          width: 220px;
          height: 220px;
          right: -80px;
          top: -80px;
          border-radius: 50%;
          background: radial-gradient(closest-side, var(--sn-accent-glow), transparent);
          opacity: 0;
          transition: opacity 0.3s;
        }

        .sn-feat:hover::after {
          opacity: 1;
        }

        .sn-feat .sn-ico {
          width: 46px;
          height: 46px;
          border-radius: 13px;
          display: grid;
          place-items: center;
          background: var(--sn-accent-glow);
          color: var(--sn-accent);
          margin-bottom: 18px;
        }

        .sn-feat h3 {
          font-size: 1.15rem;
          margin-bottom: 8px;
        }

        .sn-feat p {
          color: var(--sn-text-2);
          font-size: 0.95rem;
        }

        .sn-feat .sn-num {
          position: absolute;
          top: 18px;
          right: 20px;
          font-family: var(--sn-font-head);
          font-size: 0.8rem;
          color: var(--sn-muted);
          letter-spacing: 0.1em;
        }

        /* steps */
        .sn-steps {
          display: grid;
          grid-template-columns: repeat(3, 1fr);
          gap: 18px;
          counter-reset: sn-step;
        }

        .sn-step {
          padding: 30px 26px;
          border-radius: var(--sn-radius);
          border: 1px solid var(--sn-line);
          background: var(--sn-card);
          position: relative;
        }

        .sn-step::before {
          counter-increment: sn-step;
          content: "0" counter(sn-step);
          font-family: var(--sn-font-head);
          font-weight: 700;
          font-size: 2.6rem;
          color: var(--sn-accent);
          opacity: 0.9;
          letter-spacing: -0.04em;
          display: block;
          margin-bottom: 14px;
        }

        .sn-step h3 {
          font-size: 1.15rem;
          margin-bottom: 8px;
        }

        .sn-step p {
          color: var(--sn-text-2);
          font-size: 0.95rem;
        }

        /* use cases */
        .sn-cases {
          display: grid;
          grid-template-columns: repeat(4, 1fr);
          gap: 14px;
        }

        .sn-case {
          padding: 22px;
          border-radius: var(--sn-radius-sm);
          border: 1px solid var(--sn-line);
          background: var(--sn-card);
        }

        .sn-case .sn-ic {
          color: var(--sn-accent);
          margin-bottom: 12px;
        }

        .sn-case h4 {
          font-size: 1rem;
          margin-bottom: 6px;
        }

        .sn-case p {
          font-size: 0.88rem;
          color: var(--sn-muted);
        }

        /* pricing */
        .sn-price-wrap {
          display: grid;
          grid-template-columns: 1fr 1fr;
          gap: 22px;
          align-items: center;
        }

        .sn-price {
          padding: 36px;
          border-radius: 24px;
          border: 1px solid var(--sn-accent);
          background: linear-gradient(160deg, var(--sn-accent-glow), var(--sn-card) 60%);
          position: relative;
          overflow: hidden;
        }

        .sn-price .sn-badge {
          position: absolute;
          top: 18px;
          right: 18px;
          background: var(--sn-accent);
          color: #03110f;
          padding: 5px 11px;
          border-radius: 999px;
          font-size: 0.72rem;
          font-weight: 700;
          letter-spacing: 0.06em;
          text-transform: uppercase;
        }

        .sn-price .sn-amount {
          font-family: var(--sn-font-head);
          font-size: 3.6rem;
          font-weight: 700;
          letter-spacing: -0.04em;
          line-height: 1;
        }

        .sn-price .sn-amount small {
          font-size: 1rem;
          color: var(--sn-muted);
          font-weight: 500;
          letter-spacing: 0;
          margin-left: 6px;
        }

        .sn-price ul {
          list-style: none;
          margin: 24px 0 28px;
          display: grid;
          gap: 11px;
        }

        .sn-price li {
          display: flex;
          gap: 10px;
          align-items: flex-start;
          color: var(--sn-text-2);
          font-size: 0.95rem;
        }

        .sn-price li .sn-ic {
          color: var(--sn-accent);
          width: 18px;
          height: 18px;
          flex: none;
          margin-top: 3px;
        }

        .sn-price-side h3 {
          font-size: 1.6rem;
          margin-bottom: 12px;
        }

        .sn-price-side p {
          color: var(--sn-text-2);
          margin-bottom: 14px;
        }

        /* faq */
        .sn-faq {
          display: grid;
          gap: 10px;
          max-width: 820px;
        }

        .sn-faq-item {
          border: 1px solid var(--sn-line);
          border-radius: 14px;
          background: var(--sn-card);
          overflow: hidden;
        }

        .sn-landing .sn-faq-trigger {
          width: 100%;
          text-align: left;
          cursor: pointer;
          padding: 20px 22px;
          font-weight: 600;
          display: flex;
          justify-content: space-between;
          align-items: center;
          gap: 16px;
          font-family: var(--sn-font-head);
          font-size: 1.02rem;
          color: var(--sn-text);
          background: transparent;
          border: 0;
        }

        .sn-faq-trigger .sn-plus {
          width: 26px;
          height: 26px;
          border-radius: 50%;
          border: 1px solid var(--sn-line-strong);
          display: grid;
          place-items: center;
          flex: none;
          transition: transform 0.25s, background 0.25s, color 0.25s, border-color 0.25s;
          color: var(--sn-accent);
        }

        .sn-faq-item.open .sn-faq-trigger .sn-plus {
          transform: rotate(45deg);
          background: var(--sn-accent);
          color: #03110f;
          border-color: var(--sn-accent);
        }

        .sn-faq .sn-ans {
          padding: 0 22px 20px;
          color: var(--sn-text-2);
          font-size: 0.95rem;
        }

        /* CTA band */
        .sn-cta {
          padding: 40px 0 90px;
          position: relative;
          z-index: 1;
        }

        .sn-cta-box {
          position: relative;
          overflow: hidden;
          border-radius: 28px;
          padding: 64px 40px;
          text-align: center;
          border: 1px solid var(--sn-accent);
          background:
            radial-gradient(600px 300px at 50% 120%, var(--sn-accent-glow), transparent 70%),
            var(--sn-card-solid);
        }

        .sn-cta-box h2 {
          margin-bottom: 12px;
        }

        .sn-cta-box p {
          color: var(--sn-text-2);
          max-width: 560px;
          margin: 0 auto 26px;
        }

        .sn-cta-box .sn-orb {
          position: absolute;
          width: 420px;
          height: 420px;
          border-radius: 50%;
          border: 1px solid var(--sn-accent);
          opacity: 0.18;
          left: 50%;
          top: 50%;
          transform: translate(-50%, -50%);
          animation: sn-spin 30s linear infinite;
          pointer-events: none;
        }

        .sn-cta-box .sn-orb.o2 {
          width: 620px;
          height: 620px;
          opacity: 0.1;
          animation-duration: 50s;
        }

        @keyframes sn-spin {
          to { transform: translate(-50%, -50%) rotate(360deg); }
        }

        /* reveal */
        .sn-reveal {
          opacity: 0;
          transform: translateY(22px);
          transition: opacity 0.7s cubic-bezier(0.2, 0.8, 0.2, 1), transform 0.7s cubic-bezier(0.2, 0.8, 0.2, 1);
        }

        .sn-reveal.in {
          opacity: 1;
          transform: none;
        }

        .sn-reveal[data-d="1"] { transition-delay: 0.08s; }
        .sn-reveal[data-d="2"] { transition-delay: 0.16s; }
        .sn-reveal[data-d="3"] { transition-delay: 0.24s; }
        .sn-reveal[data-d="4"] { transition-delay: 0.32s; }

        /* responsive */
        @media (max-width: 980px) {
          .sn-hero-grid { grid-template-columns: 1fr; gap: 36px; }
          .sn-hero { padding-top: 44px; }
          .sn-feat, .sn-feat.wide { grid-column: span 3; }
        }

        @media (max-width: 900px) {
          .sn-stats { grid-template-columns: repeat(2, 1fr); }
          .sn-problem { grid-template-columns: 1fr; }
          .sn-steps { grid-template-columns: 1fr; }
          .sn-cases { grid-template-columns: repeat(2, 1fr); }
          .sn-price-wrap { grid-template-columns: 1fr; }
        }

        @media (max-width: 700px) {
          .sn-section { padding: 64px 0; }
        }

        @media (max-width: 640px) {
          .sn-container { width: calc(100% - 32px); }
          .sn-stats { grid-template-columns: 1fr 1fr; gap: 10px; }
          .sn-stat { padding: 16px; }
          .sn-stat strong { font-size: 1.5rem; }
          .sn-hero h1 { font-size: 2.3rem; }
          .sn-cta-box { padding: 48px 22px; }
          .sn-price { padding: 26px; }
          .sn-price .sn-amount { font-size: 2.8rem; }
          .sn-feat, .sn-feat.wide { grid-column: span 6; }
        }

        @media (max-width: 520px) {
          .sn-cases { grid-template-columns: 1fr; }
        }

        @media (prefers-reduced-motion: reduce) {
          .sn-landing * { animation: none !important; transition: none !important; }
          .sn-reveal { opacity: 1; transform: none; }
        }
      `}</style>

      <div className="sn-bg-grid" aria-hidden="true" />

      <main id="top">
        {/* HERO */}
        <section className="sn-hero">
          <div className="sn-container sn-hero-grid">
            <div>
              <span className="sn-eyebrow">
                <span className="sn-dot" />
                Free Trello Power-Up · Board utilities
              </span>
              <h1>
                Private, encrypted notes{" "}
                <span className="sn-grad">inside every Trello card</span>
              </h1>
              <p className="sn-lead">
                Secure Notes adds a personal notes section to any card that only
                you can see. Track ideas, draft replies or store sensitive
                details without cluttering comments — stored privately in
                Trello&apos;s member-specific storage, with a clean edit mode
                and one-click copy.
              </p>
              <div className="sn-hero-cta">
                <a
                  className="sn-btn sn-btn-primary"
                  href={POWERUP_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  Add Secure Notes to Trello
                  <svg
                    className="sn-ic"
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
                <a className="sn-btn sn-btn-ghost" href="#how-it-works">
                  See how it works
                </a>
              </div>
              <div className="sn-trust">
                <span>
                  <svg
                    className="sn-ic"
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
                    className="sn-ic"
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
                  Visible only to you
                </span>
                <span>
                  <svg
                    className="sn-ic"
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
                  Adapts to Trello light &amp; dark
                </span>
              </div>
            </div>

            <div className="sn-mock" aria-hidden="true">
              <div className="sn-glow" />
              <div className="sn-win">
                <div className="sn-win-bar">
                  <i />
                  <i />
                  <i />
                  <span className="sn-title">Secure Notes · Card</span>
                </div>
                <div className="sn-win-body">
                  <div className="sn-m-row">
                    <span className="sn-lbl">Card</span>
                    <span>
                      <b>Q4 vendor negotiation</b>
                    </span>
                    <span className="sn-m-pill acc">🔒 Private</span>
                  </div>
                  <div
                    className="sn-m-field focus"
                    style={{
                      flexDirection: "column",
                      alignItems: "stretch",
                      gap: "6px",
                      color: "var(--sn-text)",
                      minHeight: "110px",
                    }}
                  >
                    <span
                      style={{ fontSize: "0.72rem", color: "var(--sn-muted)" }}
                    >
                      Secure note · only you can see this
                    </span>
                    <span>
                      Walk-away price is $42k. Mention the March renewal before
                      discounts.
                    </span>
                    <span>
                      Contact: priya (prefers email)
                      <span className="sn-typing" />
                    </span>
                  </div>
                  <div
                    style={{ display: "flex", gap: "8px", flexWrap: "wrap" }}
                  >
                    <span className="sn-m-btn">Save</span>
                    <span className="sn-m-btn ghost">⧉ Copy</span>
                    <span className="sn-m-btn ghost">Share to comments</span>
                  </div>
                  <div className="sn-m-toast" style={{ marginTop: "12px" }}>
                    <span className="sn-app">🔒</span>
                    <div>
                      <strong>Stored privately</strong>
                      <span>
                        Trello member-specific storage · not visible to other
                        board members
                      </span>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>

          <div className="sn-container sn-stats">
            {STATS.map((st, idx) => (
              <div
                className="sn-stat sn-reveal"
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
        <section className="sn-section" id="why">
          <div className="sn-container">
            <div className="sn-sec-head sn-reveal">
              <span className="sn-kicker">Why Secure Notes</span>
              <h2>Not everything belongs in a public comment</h2>
              <p>
                Shared boards are great for collaboration and terrible for
                private thoughts. Secure Notes gives you a space on every card
                that stays yours.
              </p>
            </div>
            <div className="sn-problem">
              <div className="sn-pcard before sn-reveal" data-d="1">
                <h3>
                  <svg
                    className="sn-ic"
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
                  Without Secure Notes
                </h3>
                <ul>
                  {BEFORE_ITEMS.map((item) => (
                    <li key={item}>
                      <svg
                        className="sn-ic"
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

              <div className="sn-pcard after sn-reveal" data-d="2">
                <h3>
                  <svg
                    className="sn-ic"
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
                  With Secure Notes
                </h3>
                <ul>
                  {AFTER_ITEMS.map((item) => (
                    <li key={item}>
                      <svg
                        className="sn-ic"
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
        <section className="sn-section" id="features">
          <div className="sn-container">
            <div className="sn-sec-head sn-reveal">
              <span className="sn-kicker">Features</span>
              <h2>Simple, private and native to Trello</h2>
              <p>
                A notes section that feels built-in — without the visibility of
                comments.
              </p>
            </div>
            <div className="sn-bento">
              {FEATURES.map((feat, idx) => (
                <article
                  className={`sn-feat ${feat.wide ? "wide" : ""} sn-reveal`}
                  data-d={String((idx % 4) + 1)}
                  key={feat.num}
                >
                  <span className="sn-num">{feat.num}</span>
                  <div className="sn-ico">{feat.icon}</div>
                  <h3>{feat.title}</h3>
                  <p>{feat.desc}</p>
                </article>
              ))}
            </div>
          </div>
        </section>

        {/* HOW IT WORKS */}
        <section className="sn-section" id="how-it-works">
          <div className="sn-container">
            <div className="sn-sec-head sn-reveal">
              <span className="sn-kicker">How it works</span>
              <h2>A private note in four clicks</h2>
              <p>No configuration, no separate app.</p>
            </div>
            <div className="sn-steps">
              {STEPS.map((st, idx) => (
                <div
                  className="sn-step sn-reveal"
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
        <section className="sn-section" id="use-cases">
          <div className="sn-container">
            <div className="sn-sec-head sn-reveal">
              <span className="sn-kicker">Built for</span>
              <h2>For the notes you&apos;d rather keep to yourself</h2>
              <p>
                Managers, sales, freelancers and anyone working on shared
                boards.
              </p>
            </div>
            <div className="sn-cases">
              {USE_CASES.map((uc, idx) => (
                <div
                  className="sn-case sn-reveal"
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
        <section className="sn-section" id="pricing">
          <div className="sn-container sn-price-wrap">
            <div className="sn-price sn-reveal">
              <span className="sn-badge">Free forever</span>
              <span className="sn-kicker">Pricing</span>
              <div className="sn-amount">
                $0<small>/ month</small>
              </div>
              <ul>
                {PRICING_FEATURES.map((pf) => (
                  <li key={pf}>
                    <svg
                      className="sn-ic"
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
                className="sn-btn sn-btn-primary"
                href={POWERUP_URL}
                target="_blank"
                rel="noopener noreferrer"
              >
                Add Secure Notes to your board
                <svg
                  className="sn-ic"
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
            <div className="sn-price-side sn-reveal" data-d="2">
              <h3>Privacy on every card, free</h3>
              <p>
                Secure Notes is a free Trello Power-Up — no note limits, no
                premium tier.
              </p>
              <p>
                Add it to a board and write your first private note in seconds.
              </p>
            </div>
          </div>
        </section>

        {/* FAQ */}
        <section className="sn-section" id="faq">
          <div className="sn-container">
            <div className="sn-sec-head sn-reveal">
              <span className="sn-kicker">FAQ</span>
              <h2>Secure Notes questions, answered</h2>
              <p>
                Everything teams ask before adding Secure Notes to their Trello
                boards.
              </p>
            </div>
            <div className="sn-faq sn-reveal">
              {FAQ_ITEMS.map((item, idx) => {
                const isOpen = openFaqIndex === idx;
                return (
                  <div
                    className={`sn-faq-item ${isOpen ? "open" : ""}`}
                    key={item.q}
                  >
                    <button
                      type="button"
                      className="sn-faq-trigger"
                      aria-expanded={isOpen}
                      onClick={() => setOpenFaqIndex(isOpen ? -1 : idx)}
                    >
                      <span>{item.q}</span>
                      <span className="sn-plus" aria-hidden="true">
                        <svg
                          className="sn-ic"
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
                    {isOpen && <div className="sn-ans">{item.a}</div>}
                  </div>
                );
              })}
            </div>
          </div>
        </section>

        {/* CTA */}
        <section className="sn-cta">
          <div className="sn-container">
            <div className="sn-cta-box sn-reveal">
              <div className="sn-orb" />
              <div className="sn-orb o2" />
              <h2>Keep your notes yours</h2>
              <p>
                Add Secure Notes to your Trello board free and get a private,
                encrypted notes section on every card.
              </p>
              <a
                className="sn-btn sn-btn-primary"
                href={POWERUP_URL}
                target="_blank"
                rel="noopener noreferrer"
              >
                Add Secure Notes to Trello — free
                <svg
                  className="sn-ic"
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
