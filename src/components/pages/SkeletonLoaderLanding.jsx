import React, { useEffect } from "react";

const PLUGIN_URL =
  "https://www.figma.com/community/plugin/1686784438412251555/skeleton-loader?q_id=a5de98d7-ddbe-4e40-ac18-f44ce4fcf3f7";

const Svg = ({ children, cap, join }) => (
  <svg
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="2"
    strokeLinecap={cap ? "round" : undefined}
    strokeLinejoin={join ? "round" : undefined}
    aria-hidden="true"
  >
    {children}
  </svg>
);

const TAGS = ["Multiple themes", "Fully customizable", "Works in Figma", "Lightweight"];

const FEATURES = [
  {
    title: "Multiple themes",
    text: "Choose Light, Dark or Device to match the screen you are placeholding.",
    teal: false,
    join: true,
    icon: <path d="M12 3l1.8 4.6L18 9l-4.2 1.4L12 15l-1.8-4.6L6 9l4.2-1.4z" />,
  },
  {
    title: "Fully customizable",
    text: "Set the skeleton's look, then pick an animation: None, Shimmer or Pulse.",
    teal: true,
    cap: true,
    icon: (
      <>
        <path d="M4 6h10M18 6h2M4 12h4M12 12h8M4 18h12M18 18h2" />
        <circle cx="16" cy="6" r="2" />
        <circle cx="10" cy="12" r="2" />
        <circle cx="16" cy="18" r="2" />
      </>
    ),
  },
  {
    title: "Works in Figma",
    text: "Everything happens on your canvas, with no need to switch tools.",
    teal: false,
    cap: true,
    icon: (
      <>
        <rect x="3" y="4" width="18" height="12" rx="2" />
        <path d="M8 20h8M12 16v4" />
      </>
    ),
  },
  {
    title: "Fast and lightweight",
    text: "Quick to run and easy to apply across a whole screen.",
    teal: true,
    join: true,
    icon: <path d="M13 3L5 14h6l-1 7 8-11h-6z" />,
  },
];

const STEPS = [
  {
    title: "Select your screen",
    text: "Select a frame. Skeleton Loader detects the screen and finds its elements.",
  },
  {
    title: "Choose what becomes a skeleton",
    text: "Mark each element as Skeleton, keep it as Original or Ignore it. Use “Set all to Skeleton” for a quick start.",
  },
  {
    title: "Customize and review",
    text: "Use Customize Skeleton with live preview to pick a theme and animation, then continue to review.",
  },
];

const CLASSES = [
  {
    kind: "skel",
    tag: "Skeleton",
    title: "Converted to a placeholder",
    text: "Text and content blocks become loading placeholders.",
  },
  {
    kind: "orig",
    tag: "Original",
    title: "Kept as it is",
    text: "Elements that should stay visible remain in the design.",
  },
  {
    kind: "ign",
    tag: "Ignore",
    title: "Left out",
    text: "Elements you do not need are excluded from the skeleton.",
  },
];

const CUSTOMIZE = [
  {
    title: "Themes",
    text: "Light, Dark and Device, previewed live before you apply them.",
    teal: false,
    icon: (
      <>
        <circle cx="12" cy="12" r="4" />
        <path d="M12 2v2M12 20v2M4.9 4.9l1.4 1.4M17.7 17.7l1.4 1.4M2 12h2M20 12h2M4.9 19.1l1.4-1.4M17.7 6.3l1.4-1.4" />
      </>
    ),
  },
  {
    title: "Animation",
    text: "Choose None, Shimmer or Pulse, depending on how calm or lively the loading state should feel.",
    teal: true,
    icon: <path d="M3 12h4l3-7 4 14 3-7h4" />,
  },
  {
    title: "Layout",
    text: "Each skeleton keeps the size of the screen it comes from, such as 1200 × 560 for a hero section.",
    teal: false,
    icon: (
      <>
        <rect x="3" y="3" width="18" height="18" rx="3" />
        <path d="M3 9h18M9 21V9" />
      </>
    ),
  },
];

const SPEC = [
  ["Plugin type", "Figma plugin"],
  ["Publisher", "Explified"],
  ["Category", "Libraries · Wireframes"],
  ["Users", "11"],
  ["Themes", "Light, Dark, Device"],
  ["Animations", "None, Shimmer, Pulse"],
];

export default function SkeletonLoaderLanding() {
  useEffect(() => {
    document.title = "Skeleton Loader — Explified";
    let meta = document.querySelector('meta[name="description"]');
    if (!meta) {
      meta = document.createElement("meta");
      meta.name = "description";
      document.head.appendChild(meta);
    }
    meta.content =
      "Skeleton Loader adds realistic loading placeholders to your Figma screens. Detect elements, convert them to skeletons, and customize themes and animations.";
    return () => {
      document.title = "Explified";
    };
  }, []);

  // Smooth in-page jumps that respect reduced-motion
  const jumpTo = (id) => (e) => {
    const el = document.getElementById(id);
    if (!el) return;
    e.preventDefault();
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    el.scrollIntoView({ behavior: reduce ? "auto" : "smooth", block: "start" });
  };

  return (
    <div className="sk">
      <style>{CSS}</style>

      {/* HERO */}
      <div className="hero">
        <div className="wrap hero-grid">
          <div>
            <span className="eyebrow">
              <span className="dot" /> Figma plugin · Wireframes
            </span>
            <h1>
              Beautiful loading <span className="accent">placeholders</span> for
              your designs.
            </h1>
            <p className="lede">
              Quickly add realistic skeleton screens and make your UI feel
              faster, smoother and more professional. Skeleton Loader turns your
              existing screens into loading states in a few clicks.
            </p>
            <div className="meta">
              <span>♡ 1 like</span>
              <span>👤 11 users</span>
            </div>
            <div className="cta-row">
              <a
                className="btn btn-primary"
                href={PLUGIN_URL}
                target="_blank"
                rel="noopener noreferrer"
              >
                Open in Figma
              </a>
              <a className="btn btn-ghost" href="#how" onClick={jumpTo("how")}>
                See how it works
              </a>
            </div>
            <div className="tags">
              {TAGS.map((t) => (
                <span className="tag" key={t}>
                  {t}
                </span>
              ))}
            </div>
          </div>

          {/* Before / after preview */}
          <div
            className="preview"
            role="img"
            aria-label="Preview comparing a finished hero section with its skeleton loading version"
          >
            <div className="preview-head">
              <b>Hero 06</b>
              <span>1200 × 560</span>
            </div>
            <div className="compare">
              <div className="screen">
                <span className="lbl">Original</span>
                <span
                  style={{ fontSize: "10px", color: "#6366f1", fontWeight: 700 }}
                >
                  NEW · SECTION BUILDER 2.0
                </span>
                <h4>
                  Build fast.
                  <br />
                  Design better.
                </h4>
                <p>Create stunning websites in minutes.</p>
                <div className="btns">
                  <span className="p">Get Started</span>
                  <span>Learn more</span>
                </div>
              </div>
              <div className="screen">
                <span className="lbl">Skeleton</span>
                <div className="bar thin" style={{ width: "30%" }} />
                <div className="bar block" />
                <div className="bar" style={{ width: "70%" }} />
                <div className="btns">
                  <span className="p" style={{ background: "#cbd5e1" }}>
                    &nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;
                  </span>
                  <span style={{ background: "#e5e7eb" }}>
                    &nbsp;&nbsp;&nbsp;&nbsp;
                  </span>
                </div>
              </div>
            </div>
            <div className="footer-bar">
              <span>Shimmer animation</span>
              <span>
                <span className="chip on">Light</span>{" "}
                <span className="chip">Dark</span>{" "}
                <span className="chip">Device</span>
              </span>
            </div>
          </div>
        </div>
      </div>

      {/* FEATURES */}
      <section id="features" className="flush">
        <div className="wrap">
          <div className="section-head">
            <div className="kicker">Features</div>
            <h2>Fast, smooth and fully customizable.</h2>
            <p>
              Add skeleton screens that look like your product, without building
              each placeholder by hand.
            </p>
          </div>
          <div className="grid-4">
            {FEATURES.map((f) => (
              <article className="card" key={f.title}>
                <div className={`icon${f.teal ? " teal" : ""}`}>
                  <Svg cap={f.cap} join={f.join}>
                    {f.icon}
                  </Svg>
                </div>
                <h3>{f.title}</h3>
                <p>{f.text}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* HOW IT WORKS */}
      <section id="how" className="flush">
        <div className="wrap">
          <div className="section-head">
            <div className="kicker">How it works</div>
            <h2>From screen to skeleton in three steps.</h2>
          </div>
          <div className="steps">
            {STEPS.map((s, i) => (
              <div className="card step" key={s.title}>
                <span className="num">Step {i + 1}</span>
                <h3>{s.title}</h3>
                <p>{s.text}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ELEMENT CLASSIFICATION */}
      <section className="flush">
        <div className="wrap">
          <div className="section-head">
            <div className="kicker">Element control</div>
            <h2>Decide what each element becomes.</h2>
            <p>
              Every detected element can be set to one of three states, so
              headings, actions and images can each be handled differently.
            </p>
          </div>
          <div className="classes">
            {CLASSES.map((c) => (
              <div className={`card class-card ${c.kind}`} key={c.tag}>
                <span className="tag-line">{c.tag}</span>
                <h3>{c.title}</h3>
                <p>{c.text}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CUSTOMIZE */}
      <section id="customize" className="flush">
        <div className="wrap">
          <div className="section-head">
            <div className="kicker">Customize</div>
            <h2>Theme and motion, your way.</h2>
          </div>
          <div className="grid-3">
            {CUSTOMIZE.map((c) => (
              <article className="card" key={c.title}>
                <div className={`icon${c.teal ? " teal" : ""}`}>
                  <Svg cap>{c.icon}</Svg>
                </div>
                <h3>{c.title}</h3>
                <p>{c.text}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* DETAILS */}
      <section className="flush">
        <div className="wrap split">
          <div>
            <div className="kicker">Plugin details</div>
            <h2 className="details-title">
              Built for wireframes and real screens.
            </h2>
            <p className="details-text">
              Use Skeleton Loader to show how a screen will load, from early
              wireframes to production-ready designs.
            </p>
          </div>
          <div className="spec">
            {SPEC.map(([label, value]) => (
              <div className="spec-row" key={label}>
                <span>{label}</span>
                <span>{value}</span>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section>
        <div className="wrap">
          <div className="cta">
            <div className="kicker">Get started</div>
            <h2>Make your loading states feel faster.</h2>
            <p>
              Free to install from the Figma Community. Built and maintained by
              Explified.
            </p>
            <div className="cta-row center">
              <a
                className="btn btn-primary"
                href={PLUGIN_URL}
                target="_blank"
                rel="noopener noreferrer"
              >
                Open in Figma
              </a>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}

/* All rules are scoped under .sk so nothing leaks into other pages.
   The site Navbar/Footer come from LandingLayout, so the page has none of its own. */
const CSS = String.raw`@import url("https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600;700;800&display=swap");
.sk {
  --bg: #0b0d10;
  --bg-elev: #13161b;
  --surface: #1a1e25;
  --border: #262b34;
  --text: #e8ecf1;
  --muted: #9aa3b2;
  --indigo: #818cf8;
  --indigo-solid: #6366f1;
  --indigo-dim: rgba(129, 140, 248, 0.16);
  --teal: #2dd4bf;
  --teal-dim: rgba(45, 212, 191, 0.14);
  --radius: 14px;
  --max: 1120px;
}
.sk .wrap {
  max-width: var(--max);
  margin: 0 auto;
  padding: 0 24px;
}
.sk .btn {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  gap: 8px;
  padding: 14px 22px;
  border-radius: 10px;
  font-weight: 600;
  font-size: 15px;
  text-decoration: none;
  cursor: pointer;
  border: 1px solid transparent;
  transition: transform .15s ease, background .2s ease, border-color .2s ease;
}
.sk .btn:hover {
  transform: translateY(-1px);
}
.sk .btn-primary {
  background: #2563eb;
  color: #fff;
}
.sk .btn-primary:hover {
  background: #1d4ed8;
}
.sk .btn-ghost {
  background: transparent;
  color: var(--text);
  border-color: var(--border);
}
.sk .btn-ghost:hover {
  border-color: var(--indigo);
}
.sk .hero {
  position: relative;
  padding: calc(72px + 56px) 0 72px;
  overflow: hidden;
}
.sk .hero::before {
  content: "";
  position: absolute;
  inset: -20% -10% auto -10%;
  height: 90%;
  background:
      radial-gradient(40% 50% at 15% 20%, rgba(99,102,241,0.22), transparent 70%),
      radial-gradient(40% 50% at 85% 10%, rgba(45,212,191,0.12), transparent 70%);
  pointer-events: none;
}
.sk .hero-grid {
  position: relative;
  display: grid;
  grid-template-columns: 1fr 1.05fr;
  gap: 56px;
  align-items: center;
}
.sk .eyebrow {
  display: inline-flex;
  align-items: center;
  gap: 8px;
  padding: 6px 12px;
  border-radius: 999px;
  border: 1px solid var(--border);
  background: var(--bg-elev);
  font-size: 13px;
  color: var(--muted);
  margin-bottom: 22px;
}
.sk .eyebrow .dot {
  width: 7px;
  height: 7px;
  border-radius: 50%;
  background: var(--indigo);
  box-shadow: 0 0 10px var(--indigo);
}
.sk h1 {
  font-size: clamp(42px, 5.6vw, 64px);
  line-height: 1.04;
  letter-spacing: -0.03em;
  font-weight: 800;
}
.sk h1 .accent {
  background: linear-gradient(90deg, var(--indigo), var(--teal));
  -webkit-background-clip: text;
  background-clip: text;
  color: transparent;
}
.sk .lede {
  margin-top: 22px;
  font-size: 18px;
  color: var(--muted);
  max-width: 520px;
}
.sk .meta {
  margin-top: 22px;
  display: flex;
  flex-wrap: wrap;
  gap: 18px;
  font-size: 14px;
  color: var(--muted);
}
.sk .meta span {
  display: inline-flex;
  align-items: center;
  gap: 6px;
}
.sk .cta-row {
  margin-top: 32px;
  display: flex;
  gap: 12px;
  flex-wrap: wrap;
}
.sk .tags {
  margin-top: 26px;
  display: flex;
  gap: 8px;
  flex-wrap: wrap;
}
.sk .tag {
  font-size: 12px;
  font-weight: 600;
  padding: 6px 10px;
  border-radius: 8px;
  background: var(--surface);
  border: 1px solid var(--border);
  color: var(--muted);
}
.sk .preview {
  border-radius: 18px;
  border: 1px solid var(--border);
  background: var(--bg-elev);
  box-shadow: 0 30px 80px -20px rgba(0,0,0,0.6);
  overflow: hidden;
}
.sk .preview-head {
  display: flex;
  justify-content: space-between;
  align-items: center;
  padding: 12px 16px;
  border-bottom: 1px solid var(--border);
  font-size: 13px;
  color: var(--muted);
}
.sk .preview-head b {
  color: var(--text);
  font-weight: 600;
}
.sk .compare {
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 14px;
  padding: 16px;
}
.sk .screen {
  border-radius: 12px;
  border: 1px solid var(--border);
  background: #ffffff;
  padding: 18px;
  min-height: 200px;
  display: grid;
  align-content: center;
  justify-items: center;
  gap: 10px;
}
.sk .screen .lbl {
  font-size: 11px;
  color: #64748b;
  align-self: start;
}
.sk .screen h4 {
  font-size: 15px;
  color: #0f172a;
  font-weight: 800;
}
.sk .screen p {
  font-size: 11px;
  color: #64748b;
}
.sk .btns {
  display: flex;
  gap: 6px;
  margin-top: 6px;
}
.sk .btns span {
  font-size: 10px;
  padding: 5px 9px;
  border-radius: 6px;
  background: #e2e8f0;
  color: #334155;
}
.sk .btns span.p {
  background: #6366f1;
  color: #fff;
}
.sk .bar {
  height: 10px;
  border-radius: 6px;
  background: #e5e7eb;
  width: 80%;
  position: relative;
  overflow: hidden;
}
.sk .bar.thin {
  height: 6px;
  width: 50%;
}
.sk .bar.block {
  height: 46px;
  width: 90%;
  border-radius: 8px;
}
.sk .bar::after {
  content: "";
  position: absolute;
  inset: 0;
  background: linear-gradient(90deg, transparent, rgba(255,255,255,.7), transparent);
  transform: translateX(-100%);
  animation: sk-shimmer 1.8s infinite;
}
@keyframes sk-shimmer {
  to { transform: translateX(100%); }
}
.sk .footer-bar {
  display: flex;
  justify-content: space-between;
  align-items: center;
  gap: 10px;
  flex-wrap: wrap;
  padding: 12px 16px;
  border-top: 1px solid var(--border);
  font-size: 12px;
  color: var(--muted);
}
.sk .footer-bar .chip {
  padding: 5px 10px;
  border-radius: 999px;
  border: 1px solid var(--border);
  font-weight: 600;
}
.sk .footer-bar .chip.on {
  background: var(--indigo-dim);
  color: var(--indigo);
  border-color: rgba(129,140,248,.45);
}
.sk section {
  padding: 88px 0;
}
.sk .section-head {
  max-width: 640px;
  margin-bottom: 48px;
}
.sk .kicker {
  color: var(--indigo);
  font-size: 13px;
  font-weight: 700;
  letter-spacing: .12em;
  text-transform: uppercase;
}
.sk h2 {
  margin-top: 10px;
  font-size: clamp(30px, 3.6vw, 42px);
  letter-spacing: -0.02em;
  line-height: 1.12;
  font-weight: 800;
}
.sk .section-head p {
  margin-top: 14px;
  color: var(--muted);
  font-size: 17px;
}
.sk .grid-4 {
  display: grid;
  grid-template-columns: repeat(4, 1fr);
  gap: 18px;
}
.sk .grid-3 {
  display: grid;
  grid-template-columns: repeat(3, 1fr);
  gap: 18px;
}
.sk .card {
  background: var(--surface);
  border: 1px solid var(--border);
  border-radius: var(--radius);
  padding: 26px;
  transition: border-color .2s ease, transform .2s ease;
}
.sk .card:hover {
  border-color: rgba(129,140,248,.5);
  transform: translateY(-3px);
}
.sk .icon {
  width: 44px;
  height: 44px;
  border-radius: 12px;
  display: grid;
  place-items: center;
  background: var(--indigo-dim);
  color: var(--indigo);
  margin-bottom: 18px;
}
.sk .icon.teal {
  background: var(--teal-dim);
  color: var(--teal);
}
.sk .icon svg {
  width: 22px;
  height: 22px;
}
.sk .card h3 {
  font-size: 17px;
  font-weight: 700;
  margin-bottom: 8px;
}
.sk .card p {
  color: var(--muted);
  font-size: 14.5px;
}
.sk .classes {
  display: grid;
  grid-template-columns: repeat(3, 1fr);
  gap: 18px;
}
.sk .class-card .tag-line {
  display: inline-block;
  font-size: 12px;
  font-weight: 700;
  padding: 4px 9px;
  border-radius: 6px;
  margin-bottom: 14px;
}
.sk .class-card.skel .tag-line {
  background: var(--indigo-dim);
  color: var(--indigo);
}
.sk .class-card.orig .tag-line {
  background: var(--teal-dim);
  color: var(--teal);
}
.sk .class-card.ign .tag-line {
  background: rgba(248,113,113,.14);
  color: #f87171;
}
.sk .steps {
  display: grid;
  grid-template-columns: repeat(3, 1fr);
  gap: 18px;
}
.sk .step .num {
  font-size: 13px;
  font-weight: 700;
  color: var(--teal);
  letter-spacing: .08em;
  text-transform: uppercase;
  margin-bottom: 10px;
  display: block;
}
.sk .split {
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 56px;
  align-items: start;
}
.sk .spec {
  border: 1px solid var(--border);
  border-radius: var(--radius);
  background: var(--surface);
  overflow: hidden;
}
.sk .spec-row {
  display: flex;
  justify-content: space-between;
  gap: 16px;
  padding: 16px 22px;
  border-bottom: 1px solid var(--border);
  font-size: 15px;
}
.sk .spec-row:last-child {
  border-bottom: 0;
}
.sk .spec-row span:first-child {
  color: var(--muted);
}
.sk .spec-row span:last-child {
  font-weight: 600;
  text-align: right;
}
.sk .cta {
  position: relative;
  overflow: hidden;
  border: 1px solid var(--border);
  border-radius: 22px;
  padding: 64px 40px;
  text-align: center;
  background: var(--bg-elev);
}
.sk .cta::before {
  content: "";
  position: absolute;
  inset: 0;
  background: radial-gradient(60% 80% at 50% 0%, rgba(99,102,241,.22), transparent 70%);
  pointer-events: none;
}
.sk .cta > * {
  position: relative;
}
.sk .cta p {
  color: var(--muted);
  margin: 14px auto 28px;
  max-width: 520px;
  font-size: 17px;
}
@media (max-width: 960px) {
  .sk .hero-grid,
  .sk .split {
    grid-template-columns: 1fr;
    gap: 40px;
  }
  .sk .grid-4,
  .sk .classes {
    grid-template-columns: repeat(2, 1fr);
  }
  .sk .grid-3,
  .sk .steps {
    grid-template-columns: repeat(2, 1fr);
  }
}
@media (max-width: 600px) {
  .sk .wrap {
    padding: 0 18px;
  }
  .sk .hero {
    padding: calc(72px + 32px) 0 48px;
  }
  .sk section {
    padding: 64px 0;
  }
  .sk .grid-4,
  .sk .grid-3,
  .sk .classes,
  .sk .steps,
  .sk .compare {
    grid-template-columns: 1fr;
  }
  .sk .cta {
    padding: 44px 22px;
  }
}
@media (prefers-reduced-motion: reduce) {
  .sk .bar::after {
    animation: none;
  }
}

.sk {
  position: relative;
  overflow-x: clip;
  font-family: "Inter", system-ui, -apple-system, "Segoe UI", sans-serif;
  background: var(--bg);
  color: var(--text);
  line-height: 1.6;
  -webkit-font-smoothing: antialiased;
}
.sk :focus-visible { outline: 2px solid var(--indigo); outline-offset: 3px; border-radius: 8px; }
.sk section.flush { padding-top: 0; }
.sk section { scroll-margin-top: 72px; }
.sk .details-title { margin-top: 10px; margin-bottom: 20px; }
.sk .details-text { color: var(--muted); font-size: 16px; }
.sk .cta h2 { margin-top: 12px; }
.sk .cta-row.center { justify-content: center; }
@media (prefers-reduced-motion: reduce) {
  .sk * { transition: none !important; }
}
`;
