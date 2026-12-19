import React, { useEffect } from "react";

const PLUGIN_URL =
  "https://www.figma.com/community/plugin/1664317792710765235/to-paths?q_id=8cd0c613-f042-4d79-9e0e-4e5275ffa0d3";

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
    title: "Each object, its own path",
    text: "Convert each object into its own path.",
    blue: false,
    icon: <rect x="3" y="3" width="18" height="18" rx="2" strokeDasharray="3 3" />,
  },
  {
    title: "Maintain spacing",
    text: "Copies keep the original spacing and size between objects.",
    blue: true,
    join: true,
    icon: (
      <>
        <path d="M12 3l9 5-9 5-9-5z" />
        <path d="M3 13l9 5 9-5" />
      </>
    ),
  },
  {
    title: "Position, rotation and alignment",
    text: "Keep rotation and align objects to the path direction.",
    blue: false,
    icon: (
      <>
        <path d="M20 12a8 8 0 1 1-2.3-5.7" />
        <path d="M20 4v4h-4" />
      </>
    ),
  },
  {
    title: "Live preview on canvas",
    text: "See the result on your canvas as you adjust the settings.",
    blue: true,
    icon: (
      <>
        <path d="M2 12s4-7 10-7 10 7 10 7-4 7-10 7S2 12 2 12z" />
        <circle cx="12" cy="12" r="3" />
      </>
    ),
  },
];

const OPTIONS = [
  {
    title: "Conversion",
    items: [
      "Convert to individual paths",
      "Keep as group",
      "Lock the selection while you adjust",
    ],
  },
  {
    title: "Size and spacing",
    items: [
      "Maintain spacing between objects",
      "Maintain object size",
      "Keep object rotation",
    ],
  },
  {
    title: "Direction and placement",
    items: [
      "Align to path direction",
      "Rotate with path, with a rotation offset",
      "Offset the start point along the path",
      "Flip objects across the path",
    ],
  },
];

const STEPS = [
  {
    title: "Select the path and objects",
    text: "Choose the path, then the objects you want to convert.",
  },
  {
    title: "Set the conversion options",
    text: "Pick individual paths or a group, then adjust the advanced options.",
  },
  {
    title: "Convert",
    text: "Watch the live preview on canvas, then click Convert.",
  },
];

const SPEC = [
  ["Plugin type", "Figma plugin"],
  ["Publisher", "Explified"],
  ["Users", "33"],
  ["Category", "Design tools"],
];

export default function ToPathsLanding() {
  useEffect(() => {
    document.title = "To Paths — Explified";
    let meta = document.querySelector('meta[name="description"]');
    if (!meta) {
      meta = document.createElement("meta");
      meta.name = "description";
      document.head.appendChild(meta);
    }
    meta.content =
      "To Paths converts objects from a single path into individual paths in Figma, keeping spacing, size and rotation, with a live preview on the canvas.";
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
    <div className="tp">
      <style>{CSS}</style>

      {/* HERO */}
      <div className="hero">
        <div className="wrap hero-grid">
          <div>
            <span className="eyebrow">
              <span className="dot" /> Figma plugin · Design tools
            </span>
            <h1>
              Convert objects from a single path{" "}
              <span className="accent">to individual paths.</span>
            </h1>
            <p className="lede">
              To Paths turns the objects along one path into separate paths,
              keeping their spacing, size and rotation. Preview the result live
              on your canvas before you convert.
            </p>
            <div className="meta">
              <span>♡ 2 likes</span>
              <span>👤 33 users</span>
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
          </div>

          {/* Convert panel preview */}
          <div
            className="preview"
            role="img"
            aria-label="Preview of the To Paths panel with path and object selection and conversion options"
          >
            <div className="preview-head">
              <b>To Paths</b>
              <span>Live on canvas</span>
            </div>
            <div className="preview-body">
              <div className="label-sm">1. Select</div>
              <div className="item">
                <div>
                  Vector 1<small>Path</small>
                </div>
                <span className="ok" />
              </div>
              <div className="item">
                <div>
                  Polygon 1<small>Object</small>
                </div>
                <span className="ok" />
              </div>
              <div className="live">
                Live on canvas · You can start adjusting settings.
              </div>
              <div className="label-sm">2. Conversion options</div>
              <div className="radio on">
                <i />
                <div>
                  Convert to individual paths
                  <small>Each object becomes a separate path</small>
                </div>
              </div>
              <div className="radio">
                <i />
                <div>
                  Keep as group
                  <small>Convert and keep in a group</small>
                </div>
              </div>
              <div className="toggle-row">
                <span>Maintain spacing</span>
                <span className="toggle" />
              </div>
              <div className="toggle-row">
                <span>Flip across path</span>
                <span className="toggle off" />
              </div>
              <div className="btns">
                <span className="reset">Reset</span>
                <span className="convert">Convert</span>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* FEATURES */}
      <section id="features" className="flush">
        <div className="wrap">
          <div className="section-head">
            <div className="kicker">Features</div>
            <h2>Spacing, size and rotation, kept intact.</h2>
            <p>
              Convert a whole set of objects along a path in one step, with
              control over how each one is placed.
            </p>
          </div>
          <div className="grid-4">
            {FEATURES.map((f) => (
              <article className="card" key={f.title}>
                <div className={`icon${f.blue ? " blue" : ""}`}>
                  <Svg join={f.join}>{f.icon}</Svg>
                </div>
                <h3>{f.title}</h3>
                <p>{f.text}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* OPTIONS */}
      <section id="options" className="flush">
        <div className="wrap">
          <div className="section-head">
            <div className="kicker">Options</div>
            <h2>Fine-tune the placement.</h2>
            <p>
              Choose how objects are converted, then adjust how they sit on the
              path.
            </p>
          </div>
          <div className="grid-3">
            {OPTIONS.map((o) => (
              <article className="card" key={o.title}>
                <h3>{o.title}</h3>
                <ul>
                  {o.items.map((item) => (
                    <li key={item}>{item}</li>
                  ))}
                </ul>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* WORKFLOW */}
      <section id="workflow" className="flush">
        <div className="wrap">
          <div className="section-head">
            <div className="kicker">How it works</div>
            <h2>Select, choose, convert.</h2>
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
            <h2 className="details-title">Built for precise layouts.</h2>
            <p className="details-text">
              Use To Paths when you need objects to follow a curve, such as
              icons along a line or elements spaced around a shape.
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
            <h2>Put your objects on the path.</h2>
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

/* All rules are scoped under .tp so nothing leaks into other pages.
   The site Navbar/Footer come from LandingLayout, so the page has none of its own. */
const CSS = String.raw`@import url("https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600;700;800&display=swap");
.tp {
  --bg: #0b0d10;
  --bg-elev: #13161b;
  --surface: #1a1e25;
  --border: #262b34;
  --text: #e8ecf1;
  --muted: #9aa3b2;
  --green: #4ade80;
  --green-solid: #16a34a;
  --green-dim: rgba(74, 222, 128, 0.14);
  --blue: #60a5fa;
  --blue-dim: rgba(96, 165, 250, 0.14);
  --radius: 14px;
  --max: 1120px;
}
.tp .wrap {
  max-width: var(--max);
  margin: 0 auto;
  padding: 0 24px;
}
.tp .btn {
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
.tp .btn:hover {
  transform: translateY(-1px);
}
.tp .btn-primary {
  background: #2563eb;
  color: #fff;
}
.tp .btn-primary:hover {
  background: #1d4ed8;
}
.tp .btn-ghost {
  background: transparent;
  color: var(--text);
  border-color: var(--border);
}
.tp .btn-ghost:hover {
  border-color: var(--green);
}
.tp .hero {
  position: relative;
  padding: calc(72px + 56px) 0 72px;
  overflow: hidden;
}
.tp .hero::before {
  content: "";
  position: absolute;
  inset: -20% -10% auto -10%;
  height: 90%;
  background:
      radial-gradient(40% 50% at 15% 20%, rgba(22,163,74,0.20), transparent 70%),
      radial-gradient(40% 50% at 85% 10%, rgba(96,165,250,0.14), transparent 70%);
  pointer-events: none;
}
.tp .hero-grid {
  position: relative;
  display: grid;
  grid-template-columns: 1fr 1.05fr;
  gap: 56px;
  align-items: center;
}
.tp .eyebrow {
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
.tp .eyebrow .dot {
  width: 7px;
  height: 7px;
  border-radius: 50%;
  background: var(--green);
  box-shadow: 0 0 10px var(--green);
}
.tp h1 {
  font-size: clamp(42px, 5.6vw, 64px);
  line-height: 1.04;
  letter-spacing: -0.03em;
  font-weight: 800;
}
.tp h1 .accent {
  background: linear-gradient(90deg, var(--green), var(--blue));
  -webkit-background-clip: text;
  background-clip: text;
  color: transparent;
}
.tp .lede {
  margin-top: 22px;
  font-size: 18px;
  color: var(--muted);
  max-width: 520px;
}
.tp .meta {
  margin-top: 22px;
  display: flex;
  flex-wrap: wrap;
  gap: 18px;
  font-size: 14px;
  color: var(--muted);
}
.tp .meta span {
  display: inline-flex;
  align-items: center;
  gap: 6px;
}
.tp .cta-row {
  margin-top: 32px;
  display: flex;
  gap: 12px;
  flex-wrap: wrap;
}
.tp .preview {
  border-radius: 18px;
  border: 1px solid var(--border);
  background: var(--bg-elev);
  box-shadow: 0 30px 80px -20px rgba(0,0,0,0.6);
  overflow: hidden;
}
.tp .preview-head {
  display: flex;
  justify-content: space-between;
  align-items: center;
  padding: 12px 16px;
  border-bottom: 1px solid var(--border);
  font-size: 13px;
  color: var(--muted);
}
.tp .preview-head b {
  color: var(--text);
  font-weight: 600;
}
.tp .preview-body {
  padding: 16px;
  display: grid;
  gap: 12px;
}
.tp .label-sm {
  font-size: 11px;
  font-weight: 700;
  letter-spacing: .08em;
  text-transform: uppercase;
  color: var(--muted);
}
.tp .item {
  display: flex;
  justify-content: space-between;
  align-items: center;
  gap: 10px;
  padding: 10px 12px;
  border-radius: 10px;
  background: var(--surface);
  border: 1px solid var(--border);
  font-size: 13px;
}
.tp .item small {
  display: block;
  color: var(--muted);
  font-size: 11px;
}
.tp .item .ok {
  width: 18px;
  height: 18px;
  border-radius: 50%;
  background: var(--green-solid);
}
.tp .radio {
  display: flex;
  gap: 10px;
  align-items: center;
  padding: 10px 12px;
  border-radius: 10px;
  background: var(--surface);
  border: 1px solid var(--border);
  font-size: 13px;
}
.tp .radio i {
  width: 14px;
  height: 14px;
  border-radius: 50%;
  border: 2px solid var(--muted);
  display: inline-block;
}
.tp .radio.on {
  border-color: rgba(74,222,128,.5);
}
.tp .radio.on i {
  border-color: var(--green);
  background: radial-gradient(circle, var(--green) 45%, transparent 50%);
}
.tp .radio small {
  display: block;
  color: var(--muted);
  font-size: 11px;
}
.tp .toggle-row {
  display: flex;
  justify-content: space-between;
  align-items: center;
  font-size: 13px;
}
.tp .toggle {
  width: 36px;
  height: 20px;
  border-radius: 999px;
  background: var(--green-solid);
  position: relative;
}
.tp .toggle::after {
  content: "";
  position: absolute;
  right: 3px;
  top: 3px;
  width: 14px;
  height: 14px;
  border-radius: 50%;
  background: #fff;
}
.tp .toggle.off {
  background: var(--border);
}
.tp .toggle.off::after {
  right: auto;
  left: 3px;
}
.tp .btns {
  display: flex;
  gap: 8px;
  margin-top: 4px;
}
.tp .btns span {
  flex: 1;
  text-align: center;
  padding: 10px;
  border-radius: 8px;
  font-size: 13px;
  font-weight: 600;
}
.tp .btns .reset {
  background: var(--surface);
  border: 1px solid var(--border);
  color: var(--muted);
}
.tp .btns .convert {
  background: #111827;
  color: #fff;
}
.tp .live {
  padding: 10px 12px;
  border-radius: 10px;
  background: var(--green-dim);
  color: var(--green);
  font-size: 12px;
}
.tp section {
  padding: 88px 0;
}
.tp .section-head {
  max-width: 640px;
  margin-bottom: 48px;
}
.tp .kicker {
  color: var(--green);
  font-size: 13px;
  font-weight: 700;
  letter-spacing: .12em;
  text-transform: uppercase;
}
.tp h2 {
  margin-top: 10px;
  font-size: clamp(30px, 3.6vw, 42px);
  letter-spacing: -0.02em;
  line-height: 1.12;
  font-weight: 800;
}
.tp .section-head p {
  margin-top: 14px;
  color: var(--muted);
  font-size: 17px;
}
.tp .grid-4 {
  display: grid;
  grid-template-columns: repeat(4, 1fr);
  gap: 18px;
}
.tp .grid-3 {
  display: grid;
  grid-template-columns: repeat(3, 1fr);
  gap: 18px;
}
.tp .card {
  background: var(--surface);
  border: 1px solid var(--border);
  border-radius: var(--radius);
  padding: 26px;
  transition: border-color .2s ease, transform .2s ease;
}
.tp .card:hover {
  border-color: rgba(74,222,128,.45);
  transform: translateY(-3px);
}
.tp .icon {
  width: 44px;
  height: 44px;
  border-radius: 12px;
  display: grid;
  place-items: center;
  background: var(--green-dim);
  color: var(--green);
  margin-bottom: 18px;
}
.tp .icon.blue {
  background: var(--blue-dim);
  color: var(--blue);
}
.tp .icon svg {
  width: 22px;
  height: 22px;
}
.tp .card h3 {
  font-size: 17px;
  font-weight: 700;
  margin-bottom: 8px;
}
.tp .card p {
  color: var(--muted);
  font-size: 14.5px;
}
.tp .card ul {
  list-style: none;
  color: var(--muted);
  font-size: 14.5px;
  display: grid;
  gap: 8px;
}
.tp .card li::before {
  content: "✓ ";
  color: var(--green);
  font-weight: 700;
}
.tp .steps {
  display: grid;
  grid-template-columns: repeat(3, 1fr);
  gap: 18px;
}
.tp .step .num {
  font-size: 13px;
  font-weight: 700;
  color: var(--blue);
  letter-spacing: .08em;
  text-transform: uppercase;
  margin-bottom: 10px;
  display: block;
}
.tp .split {
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 56px;
  align-items: start;
}
.tp .spec {
  border: 1px solid var(--border);
  border-radius: var(--radius);
  background: var(--surface);
  overflow: hidden;
}
.tp .spec-row {
  display: flex;
  justify-content: space-between;
  gap: 16px;
  padding: 16px 22px;
  border-bottom: 1px solid var(--border);
  font-size: 15px;
}
.tp .spec-row:last-child {
  border-bottom: 0;
}
.tp .spec-row span:first-child {
  color: var(--muted);
}
.tp .spec-row span:last-child {
  font-weight: 600;
  text-align: right;
}
.tp .cta {
  position: relative;
  overflow: hidden;
  border: 1px solid var(--border);
  border-radius: 22px;
  padding: 64px 40px;
  text-align: center;
  background: var(--bg-elev);
}
.tp .cta::before {
  content: "";
  position: absolute;
  inset: 0;
  background: radial-gradient(60% 80% at 50% 0%, rgba(22,163,74,.2), transparent 70%);
  pointer-events: none;
}
.tp .cta > * {
  position: relative;
}
.tp .cta p {
  color: var(--muted);
  margin: 14px auto 28px;
  max-width: 520px;
  font-size: 17px;
}
@media (max-width: 960px) {
  .tp .hero-grid,
  .tp .split {
    grid-template-columns: 1fr;
    gap: 40px;
  }
  .tp .grid-4 {
    grid-template-columns: repeat(2, 1fr);
  }
  .tp .grid-3,
  .tp .steps {
    grid-template-columns: repeat(2, 1fr);
  }
}
@media (max-width: 600px) {
  .tp .wrap {
    padding: 0 18px;
  }
  .tp .hero {
    padding: calc(72px + 32px) 0 48px;
  }
  .tp section {
    padding: 64px 0;
  }
  .tp .grid-4,
  .tp .grid-3,
  .tp .steps {
    grid-template-columns: 1fr;
  }
  .tp .cta {
    padding: 44px 22px;
  }
}

.tp {
  position: relative;
  overflow-x: clip;
  font-family: "Inter", system-ui, -apple-system, "Segoe UI", sans-serif;
  background: var(--bg);
  color: var(--text);
  line-height: 1.6;
  -webkit-font-smoothing: antialiased;
}
.tp :focus-visible { outline: 2px solid var(--green); outline-offset: 3px; border-radius: 8px; }
.tp section.flush { padding-top: 0; }
.tp section { scroll-margin-top: 72px; }
.tp .details-title { margin-top: 10px; margin-bottom: 20px; }
.tp .details-text { color: var(--muted); font-size: 16px; }
.tp .cta h2 { margin-top: 12px; }
.tp .cta-row.center { justify-content: center; }
@media (prefers-reduced-motion: reduce) {
  .tp * { transition: none !important; }
}
`;
