import React, { useEffect } from "react";

const PLUGIN_URL =
  "https://www.figma.com/community/plugin/1666512652532952362/smartflow?q_id=a5de98d7-ddbe-4e40-ac18-f44ce4fcf3f7";
const SUPPORT_EMAIL = "figma@explified.com";

const Svg = ({ children, join }) => (
  <svg
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="2"
    strokeLinecap="round"
    strokeLinejoin={join ? "round" : undefined}
    aria-hidden="true"
  >
    {children}
  </svg>
);

const FEATURES = [
  {
    title: "Smart Connect",
    text: "Hover, drag and release to connect frames. Choose straight, curved or elbow connectors.",
    green: false,
    icon: (
      <>
        <circle cx="5" cy="19" r="2" />
        <circle cx="19" cy="5" r="2" />
        <path d="M7 19c6 0 4-14 10-14" />
      </>
    ),
  },
  {
    title: "Customize connections",
    text: "Set color, thickness, arrowheads and solid or dashed line styles.",
    green: true,
    icon: <path d="M4 12h16M4 6h10M4 18h13" />,
  },
  {
    title: "Add labels",
    text: "Annotate flows with sticky notes, decision points, step numbers and screen names.",
    green: false,
    icon: <path d="M4 4h16v12H8l-4 4z" />,
  },
  {
    title: "Auto number",
    text: "Number your flow steps with custom styles, direction and starting number.",
    green: true,
    icon: <path d="M4 9h16M4 15h16M9 4v16M15 4v16" />,
  },
];

const LABELS = [
  {
    title: "Sticky label",
    text: "Write a note and place it anywhere on the canvas.",
  },
  {
    title: "Decision label",
    text: "Add decision points and branch paths in one step.",
  },
  {
    title: "Step number",
    text: "Apply a sequence format such as 1, 2, 3 or A, B, C.",
  },
  { title: "Screen name", text: "Show the name of each screen in the flow." },
];

const STEPS = [
  {
    title: "Connect",
    text: "Hover over a frame, drag to the next one and release to create the connection.",
  },
  {
    title: "Label",
    text: "Add sticky notes, decision labels, step numbers and screen names where they help.",
  },
  {
    title: "Generate",
    text: "Pick a layout direction and spacing, then generate an organized flow in one click.",
  },
];

const TAGS = ["Annotation", "Components", "Documentation", "#connector", "#diagram"];

const SPEC = [
  ["Plugin type", "Figma plugin"],
  ["Works in", "Figma, FigJam"],
  ["Publisher", "Explified"],
  ["Version", "1.0.0"],
  ["Last updated", "2 months ago"],
  ["Network access", "Restricted"],
  ["License", "Community Free Resource License"],
];

export default function SmartFlowLanding() {
  useEffect(() => {
    document.title = "SmartFlow — Explified";
    let meta = document.querySelector('meta[name="description"]');
    if (!meta) {
      meta = document.createElement("meta");
      meta.name = "description";
      document.head.appendChild(meta);
    }
    meta.content =
      "SmartFlow is an all-in-one tool for creating and documenting user flows in Figma. Connect frames, add labels, number steps and generate organized flows.";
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
    <div className="sf">
      <style>{CSS}</style>

      {/* HERO */}
      <div className="hero">
        <div className="wrap hero-grid">
          <div>
            <span className="eyebrow">
              <span className="dot" /> Figma plugin · For Figma &amp; FigJam
            </span>
            <h1>
              Create beautiful <span className="accent">user flows</span> in
              Figma.
            </h1>
            <p className="lede">
              Connect frames, add labels, number steps and generate organized
              flows, all in one place. SmartFlow keeps your canvas clean and
              your flows easy to follow.
            </p>
            <div className="meta">
              <span>♡ 2 likes</span>
              <span>👤 3 users</span>
              <span>Version 1.0.0</span>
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
              <a
                className="btn btn-ghost"
                href="#features"
                onClick={jumpTo("features")}
              >
                See features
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

          {/* Flow diagram preview */}
          <div
            className="preview"
            role="img"
            aria-label="Preview of a user flow organized with SmartFlow"
          >
            <div className="preview-head">
              <b>SmartFlow</b>
              <span>Login flow</span>
            </div>
            <div className="flow-canvas">
              <div className="flow-row">
                <div className="frame step-1">
                  <span className="badge">1</span>
                  <b>Welcome</b>
                  Home screen
                </div>
                <span className="arrow">→</span>
                <div className="frame">
                  <b>Sign Up</b>
                  Create account
                </div>
                <span className="arrow">→</span>
                <div className="decision">
                  <span>
                    Verify
                    <br />
                    Email
                  </span>
                </div>
              </div>
              <div className="flow-row">
                <div className="sticky">Auth check: passwords must match</div>
                <span className="arrow">→</span>
                <div className="frame">
                  <span className="badge">4</span>
                  <b>Dashboard</b>
                  Main view
                </div>
              </div>
            </div>
            <div className="legend">
              <span>Smart Connect · Labels · Auto Number</span>
              <span>Generate Flow</span>
            </div>
          </div>
        </div>
      </div>

      {/* FEATURES */}
      <section id="features" className="flush">
        <div className="wrap">
          <div className="section-head">
            <div className="kicker">Features</div>
            <h2>Everything a clear flow needs.</h2>
            <p>
              SmartFlow is built to make user-flow creation faster, cleaner and
              more reliable, from the first connection to the final organized
              flow.
            </p>
          </div>
          <div className="grid-4">
            {FEATURES.map((f) => (
              <article className="card" key={f.title}>
                <div className={`icon${f.green ? " green" : ""}`}>
                  <Svg>{f.icon}</Svg>
                </div>
                <h3>{f.title}</h3>
                <p>{f.text}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* LABELS */}
      <section id="labels" className="flush">
        <div className="wrap">
          <div className="section-head">
            <div className="kicker">Labels</div>
            <h2>Annotate your flows as you build them.</h2>
            <p>
              Use sticky labels for notes, decision labels for branches like YES
              and NO, step numbers for sequence, and screen names for clear
              documentation.
            </p>
          </div>
          <div className="grid-4">
            {LABELS.map((l) => (
              <div className="card" key={l.title}>
                <h3>{l.title}</h3>
                <p>{l.text}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* WORKFLOW */}
      <section id="workflow" className="flush">
        <div className="wrap">
          <div className="section-head">
            <div className="kicker">How it works</div>
            <h2>From scattered frames to a clear flow.</h2>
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

      {/* DETAILS */}
      <section className="flush">
        <div className="wrap split">
          <div>
            <div className="kicker">Plugin details</div>
            <h2 className="details-title">Reliable, even as you rearrange.</h2>
            <p className="details-text">
              Connections and labels stay linked when frames are moved or
              reordered, and grouping keeps your layers panel tidy. Data
              security information is available on the listing.
            </p>
          </div>
          <div className="spec">
            {SPEC.map(([label, value]) => (
              <div className="spec-row" key={label}>
                <span>{label}</span>
                <span>{value}</span>
              </div>
            ))}
            <div className="spec-row">
              <span>Support</span>
              <span>
                <a href={`mailto:${SUPPORT_EMAIL}`}>{SUPPORT_EMAIL}</a>
              </span>
            </div>
          </div>
        </div>
      </section>

      {/* CTA */}
      <section>
        <div className="wrap">
          <div className="cta">
            <div className="kicker">Get started</div>
            <h2>Turn scattered frames into clear flows.</h2>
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
              <a className="btn btn-ghost" href={`mailto:${SUPPORT_EMAIL}`}>
                Contact support
              </a>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}

/* All rules are scoped under .sf so nothing leaks into other pages.
   The site Navbar/Footer come from LandingLayout, so the page has none of its own. */
const CSS = String.raw`@import url("https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600;700;800&display=swap");
.sf {
  --bg: #0b0d10;
  --bg-elev: #13161b;
  --surface: #1a1e25;
  --border: #262b34;
  --text: #e8ecf1;
  --muted: #9aa3b2;
  --violet: #8b5cf6;
  --violet-dim: rgba(139, 92, 246, 0.16);
  --green: #34d399;
  --green-dim: rgba(52, 211, 153, 0.14);
  --blue: #3b82f6;
  --radius: 14px;
  --max: 1120px;
}
.sf .wrap {
  max-width: var(--max);
  margin: 0 auto;
  padding: 0 24px;
}
.sf .btn {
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
.sf .btn:hover {
  transform: translateY(-1px);
}
.sf .btn-primary {
  background: #2563eb;
  color: #fff;
}
.sf .btn-primary:hover {
  background: #1d4ed8;
}
.sf .btn-ghost {
  background: transparent;
  color: var(--text);
  border-color: var(--border);
}
.sf .btn-ghost:hover {
  border-color: var(--violet);
}
.sf .hero {
  position: relative;
  padding: calc(72px + 56px) 0 72px;
  overflow: hidden;
}
.sf .hero::before {
  content: "";
  position: absolute;
  inset: -20% -10% auto -10%;
  height: 90%;
  background:
      radial-gradient(40% 50% at 15% 20%, rgba(139,92,246,0.22), transparent 70%),
      radial-gradient(40% 50% at 85% 10%, rgba(52,211,153,0.12), transparent 70%);
  pointer-events: none;
}
.sf .hero-grid {
  position: relative;
  display: grid;
  grid-template-columns: 1fr 1.05fr;
  gap: 56px;
  align-items: center;
}
.sf .eyebrow {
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
.sf .eyebrow .dot {
  width: 7px;
  height: 7px;
  border-radius: 50%;
  background: var(--violet);
  box-shadow: 0 0 10px var(--violet);
}
.sf h1 {
  font-size: clamp(42px, 5.6vw, 64px);
  line-height: 1.04;
  letter-spacing: -0.03em;
  font-weight: 800;
}
.sf h1 .accent {
  background: linear-gradient(90deg, var(--violet), var(--green));
  -webkit-background-clip: text;
  background-clip: text;
  color: transparent;
}
.sf .lede {
  margin-top: 22px;
  font-size: 18px;
  color: var(--muted);
  max-width: 520px;
}
.sf .meta {
  margin-top: 22px;
  display: flex;
  flex-wrap: wrap;
  gap: 18px;
  font-size: 14px;
  color: var(--muted);
}
.sf .meta span {
  display: inline-flex;
  align-items: center;
  gap: 6px;
}
.sf .cta-row {
  margin-top: 32px;
  display: flex;
  gap: 12px;
  flex-wrap: wrap;
}
.sf .tags {
  margin-top: 26px;
  display: flex;
  gap: 8px;
  flex-wrap: wrap;
}
.sf .tag {
  font-size: 12px;
  font-weight: 600;
  padding: 6px 10px;
  border-radius: 8px;
  background: var(--surface);
  border: 1px solid var(--border);
  color: var(--muted);
}
.sf .preview {
  border-radius: 18px;
  border: 1px solid var(--border);
  background: var(--bg-elev);
  box-shadow: 0 30px 80px -20px rgba(0,0,0,0.6);
  overflow: hidden;
}
.sf .preview-head {
  display: flex;
  justify-content: space-between;
  align-items: center;
  padding: 12px 16px;
  border-bottom: 1px solid var(--border);
  font-size: 13px;
  color: var(--muted);
}
.sf .preview-head b {
  color: var(--text);
  font-weight: 600;
}
.sf .flow-canvas {
  padding: 24px 20px;
  display: grid;
  gap: 18px;
}
.sf .flow-row {
  display: flex;
  align-items: center;
  gap: 10px;
  flex-wrap: wrap;
}
.sf .frame {
  flex: 1;
  min-width: 92px;
  padding: 12px 10px;
  border-radius: 10px;
  background: var(--surface);
  border: 1px solid var(--border);
  font-size: 12px;
  text-align: center;
  color: var(--muted);
}
.sf .frame b {
  display: block;
  color: var(--text);
  font-size: 13px;
  font-weight: 600;
}
.sf .frame.step-1 {
  border-color: rgba(139,92,246,.5);
}
.sf .arrow {
  color: var(--violet);
  font-weight: 700;
}
.sf .decision {
  width: 74px;
  height: 74px;
  transform: rotate(45deg);
  border-radius: 8px;
  background: rgba(239,68,68,.12);
  border: 1px solid rgba(239,68,68,.5);
  display: grid;
  place-items: center;
  flex: 0 0 auto;
}
.sf .decision span {
  transform: rotate(-45deg);
  font-size: 11px;
  font-weight: 700;
  color: #f87171;
  text-align: center;
}
.sf .sticky {
  padding: 10px 12px;
  border-radius: 6px;
  background: #fde68a;
  color: #422006;
  font-size: 12px;
  font-weight: 600;
  transform: rotate(-2deg);
  max-width: 160px;
}
.sf .badge {
  width: 22px;
  height: 22px;
  border-radius: 50%;
  background: var(--violet);
  color: #fff;
  display: inline-grid;
  place-items: center;
  font-size: 11px;
  font-weight: 700;
  flex: 0 0 auto;
}
.sf .legend {
  display: flex;
  justify-content: space-between;
  gap: 10px;
  flex-wrap: wrap;
  padding: 12px 16px;
  border-top: 1px solid var(--border);
  font-size: 12px;
  color: var(--muted);
}
.sf section {
  padding: 88px 0;
}
.sf .section-head {
  max-width: 640px;
  margin-bottom: 48px;
}
.sf .kicker {
  color: var(--violet);
  font-size: 13px;
  font-weight: 700;
  letter-spacing: .12em;
  text-transform: uppercase;
}
.sf h2 {
  margin-top: 10px;
  font-size: clamp(30px, 3.6vw, 42px);
  letter-spacing: -0.02em;
  line-height: 1.12;
  font-weight: 800;
}
.sf .section-head p {
  margin-top: 14px;
  color: var(--muted);
  font-size: 17px;
}
.sf .grid-3 {
  display: grid;
  grid-template-columns: repeat(3, 1fr);
  gap: 18px;
}
.sf .grid-4 {
  display: grid;
  grid-template-columns: repeat(4, 1fr);
  gap: 18px;
}
.sf .card {
  background: var(--surface);
  border: 1px solid var(--border);
  border-radius: var(--radius);
  padding: 26px;
  transition: border-color .2s ease, transform .2s ease;
}
.sf .card:hover {
  border-color: rgba(139,92,246,.5);
  transform: translateY(-3px);
}
.sf .icon {
  width: 44px;
  height: 44px;
  border-radius: 12px;
  display: grid;
  place-items: center;
  background: var(--violet-dim);
  color: var(--violet);
  margin-bottom: 18px;
}
.sf .icon.green {
  background: var(--green-dim);
  color: var(--green);
}
.sf .icon svg {
  width: 22px;
  height: 22px;
}
.sf .card h3 {
  font-size: 17px;
  font-weight: 700;
  margin-bottom: 8px;
}
.sf .card p {
  color: var(--muted);
  font-size: 14.5px;
}
.sf .steps {
  display: grid;
  grid-template-columns: repeat(3, 1fr);
  gap: 18px;
}
.sf .step .num {
  font-size: 13px;
  font-weight: 700;
  color: var(--green);
  letter-spacing: .08em;
  text-transform: uppercase;
  margin-bottom: 10px;
  display: block;
}
.sf .split {
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 56px;
  align-items: start;
}
.sf .spec {
  border: 1px solid var(--border);
  border-radius: var(--radius);
  background: var(--surface);
  overflow: hidden;
}
.sf .spec-row {
  display: flex;
  justify-content: space-between;
  gap: 16px;
  padding: 16px 22px;
  border-bottom: 1px solid var(--border);
  font-size: 15px;
}
.sf .spec-row:last-child {
  border-bottom: 0;
}
.sf .spec-row span:first-child {
  color: var(--muted);
}
.sf .spec-row span:last-child {
  font-weight: 600;
  text-align: right;
}
.sf .cta {
  position: relative;
  overflow: hidden;
  border: 1px solid var(--border);
  border-radius: 22px;
  padding: 64px 40px;
  text-align: center;
  background: var(--bg-elev);
}
.sf .cta::before {
  content: "";
  position: absolute;
  inset: 0;
  background: radial-gradient(60% 80% at 50% 0%, rgba(139,92,246,.22), transparent 70%);
  pointer-events: none;
}
.sf .cta > * {
  position: relative;
}
.sf .cta p {
  color: var(--muted);
  margin: 14px auto 28px;
  max-width: 520px;
  font-size: 17px;
}
@media (max-width: 960px) {
  .sf .hero-grid,
  .sf .split {
    grid-template-columns: 1fr;
    gap: 40px;
  }
  .sf .grid-3,
  .sf .steps {
    grid-template-columns: repeat(2, 1fr);
  }
  .sf .grid-4 {
    grid-template-columns: repeat(2, 1fr);
  }
}
@media (max-width: 600px) {
  .sf .wrap {
    padding: 0 18px;
  }
  .sf .hero {
    padding: calc(72px + 32px) 0 48px;
  }
  .sf section {
    padding: 64px 0;
  }
  .sf .grid-3,
  .sf .grid-4,
  .sf .steps {
    grid-template-columns: 1fr;
  }
  .sf .cta {
    padding: 44px 22px;
  }
}

.sf {
  position: relative;
  overflow-x: clip;
  font-family: "Inter", system-ui, -apple-system, "Segoe UI", sans-serif;
  background: var(--bg);
  color: var(--text);
  line-height: 1.6;
  -webkit-font-smoothing: antialiased;
}
.sf :focus-visible { outline: 2px solid var(--violet); outline-offset: 3px; border-radius: 8px; }
.sf section.flush { padding-top: 0; }
.sf section { scroll-margin-top: 72px; }
.sf .details-title { margin-top: 10px; margin-bottom: 20px; }
.sf .details-text { color: var(--muted); font-size: 16px; }
.sf .cta h2 { margin-top: 12px; }
.sf .cta-row.center { justify-content: center; }
@media (prefers-reduced-motion: reduce) {
  .sf * { transition: none !important; }
}
`;
