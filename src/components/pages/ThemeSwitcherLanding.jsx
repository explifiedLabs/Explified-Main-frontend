import React, { useEffect } from "react";

const PLUGIN_URL =
  "https://www.figma.com/community/plugin/1677327628248560643/theme-switcher?q_id=a5de98d7-ddbe-4e40-ac18-f44ce4fcf3f7";

const Svg = ({ children }) => (
  <svg
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="2"
    strokeLinecap="round"
    aria-hidden="true"
  >
    {children}
  </svg>
);

const TAGS = ["Light ⇄ Dark", "Custom themes", "Side by side", "Intensity"];

const LIGHT_DOTS = ["#4f46e5", "#60a5fa", "#22c55e", "#f97316", "#e11d48"];
const DARK_DOTS = ["#1e293b", "#3b82f6", "#22c55e", "#f97316", "#e11d48"];

const FEATURES = [
  {
    title: "Light ⇄ Dark",
    text: "Switch a frame between light and dark themes instantly.",
    tone: "",
    icon: (
      <>
        <circle cx="12" cy="12" r="4" />
        <path d="M12 2v2M12 20v2M4.9 4.9l1.4 1.4M17.7 17.7l1.4 1.4M2 12h2M20 12h2" />
      </>
    ),
  },
  {
    title: "Side by side",
    text: "Compare the original and the new theme next to each other, or switch between before and after.",
    tone: " blue",
    icon: (
      <>
        <rect x="3" y="4" width="8" height="16" rx="2" />
        <rect x="13" y="4" width="8" height="16" rx="2" />
      </>
    ),
  },
  {
    title: "Adjust intensity",
    text: "Fine-tune how strongly the theme changes the frame.",
    tone: " amber",
    icon: (
      <>
        <path d="M4 6h16M4 12h16M4 18h16" />
        <circle cx="9" cy="6" r="2" fill="currentColor" />
        <circle cx="15" cy="12" r="2" fill="currentColor" />
        <circle cx="8" cy="18" r="2" fill="currentColor" />
      </>
    ),
  },
  {
    title: "Works on frames",
    text: "Apply themes to the frames you select, so the rest of your file stays untouched.",
    tone: "",
    icon: <rect x="3" y="3" width="18" height="18" rx="2" strokeDasharray="3 3" />,
  },
];

const THEMES = [
  {
    title: "Light theme",
    items: [
      "Bright surfaces and dark text",
      "Good for daytime and print-style layouts",
    ],
  },
  {
    title: "Dark theme",
    items: ["Dark surfaces and light text", "Good for low-light interfaces"],
  },
  {
    title: "Custom themes",
    items: ["Define your own colors", "Apply the same theme across frames"],
  },
];

const STEPS = [
  {
    title: "Select a frame",
    text: "Select the frame you want to theme in your Figma file.",
  },
  {
    title: "Choose a mode",
    text: "Switch between Light and Dark, or choose a custom theme.",
  },
  {
    title: "Preview and adjust",
    text: "Compare the result side by side and set the intensity.",
  },
  {
    title: "Apply",
    text: "Apply the theme to the selected frame when it looks right.",
  },
];

const SPEC = [
  ["Plugin type", "Figma plugin"],
  ["Publisher", "Explified"],
  ["Users", "18"],
  ["Theme modes", "Light, Dark, Custom"],
  ["Preview views", "Side by side, Before / After"],
  ["Intensity", "Adjustable"],
];

export default function ThemeSwitcherLanding() {
  useEffect(() => {
    document.title = "Theme Switcher — Explified";
    let meta = document.querySelector('meta[name="description"]');
    if (!meta) {
      meta = document.createElement("meta");
      meta.name = "description";
      document.head.appendChild(meta);
    }
    meta.content =
      "Theme Switcher creates Light, Dark and custom themes for your Figma frames. Preview side by side, adjust intensity and apply in a few clicks.";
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
    <div className="ts">
      <style>{CSS}</style>

      {/* HERO */}
      <div className="hero">
        <div className="wrap hero-grid">
          <div>
            <span className="eyebrow">
              <span className="dot" /> Figma plugin · Design tools
            </span>
            <h1>
              Design in light. <span className="accent">Switch to dark.</span>
            </h1>
            <p className="lede">
              Instantly create Light, Dark and custom themes for your Figma
              frames. Preview, compare and apply themes in a few clicks.
            </p>
            <div className="meta">
              <span>👤 18 users</span>
              <span>Works on frames</span>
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

          {/* Theme panel preview */}
          <div
            className="preview"
            role="img"
            aria-label="Preview of the Theme Switcher panel with light and dark previews side by side"
          >
            <div className="preview-head">
              <b>Theme Switcher</b>
              <span>Preview</span>
            </div>
            <div className="preview-body">
              <div className="source">
                <div>
                  1 frame selected
                  <small>Figma frame source</small>
                </div>
                <a href="#features" onClick={jumpTo("features")}>
                  Change
                </a>
              </div>
              <div>
                <div className="label-sm">1. Choose mode</div>
                <div className="modes">
                  <span className="mode on">Light ⇄ Dark</span>
                </div>
              </div>
              <div>
                <div className="label-sm">2. Preview</div>
                <div className="compare">
                  <div className="theme light">
                    <div className="title">Light Theme</div>
                    <div className="dots">
                      {LIGHT_DOTS.map((c) => (
                        <i key={c} style={{ background: c }} />
                      ))}
                    </div>
                    <div className="mock" />
                    <div className="btns">
                      <span>Button</span>
                      <span>Button</span>
                    </div>
                  </div>
                  <div className="theme dark">
                    <div className="title">Dark Theme</div>
                    <div className="dots">
                      {DARK_DOTS.map((c) => (
                        <i key={c} style={{ background: c }} />
                      ))}
                    </div>
                    <div className="mock" />
                    <div className="btns">
                      <span>Button</span>
                      <span>Button</span>
                    </div>
                  </div>
                </div>
              </div>
              <div>
                <div className="label-sm">3. Intensity</div>
                <div className="intensity">
                  <div className="track">
                    <i />
                    <b />
                  </div>
                  <span className="val">80%</span>
                </div>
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
            <h2>Themes you can see before you apply them.</h2>
            <p>
              Theme Switcher is built for designers who want to test a theme on
              real frames, without rebuilding them by hand.
            </p>
          </div>
          <div className="grid-4">
            {FEATURES.map((f) => (
              <article className="card" key={f.title}>
                <div className={`icon${f.tone}`}>
                  <Svg>{f.icon}</Svg>
                </div>
                <h3>{f.title}</h3>
                <p>{f.text}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* THEMES */}
      <section id="themes" className="flush">
        <div className="wrap">
          <div className="section-head">
            <div className="kicker">Themes</div>
            <h2>Light, dark, or your own.</h2>
            <p>
              Start from a Light or Dark theme, or create a custom theme that
              matches your brand, then apply it to a frame.
            </p>
          </div>
          <div className="grid-3">
            {THEMES.map((t) => (
              <article className="card" key={t.title}>
                <h3>{t.title}</h3>
                <ul className="plain-list">
                  {t.items.map((item) => (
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
            <h2>Pick, preview, adjust, apply.</h2>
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
            <h2 className="details-title">Fast, seamless and designer-friendly.</h2>
            <p className="details-text">
              Theme Switcher is built for Figma, so you can test themes on your
              own frames without leaving the canvas.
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
            <h2>Try your next theme in seconds.</h2>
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

/* All rules are scoped under .ts so nothing leaks into other pages.
   The site Navbar/Footer come from LandingLayout, so the page has none of its own. */
const CSS = String.raw`@import url("https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600;700;800&display=swap");
.ts {
  --bg: #0b0d10;
  --bg-elev: #13161b;
  --surface: #1a1e25;
  --border: #262b34;
  --text: #e8ecf1;
  --muted: #9aa3b2;
  --violet: #a78bfa;
  --violet-solid: #7c3aed;
  --violet-dim: rgba(167, 139, 250, 0.16);
  --blue: #60a5fa;
  --blue-dim: rgba(96, 165, 250, 0.14);
  --amber: #fbbf24;
  --amber-dim: rgba(251, 191, 36, 0.14);
  --radius: 14px;
  --max: 1120px;
}
.ts .wrap {
  max-width: var(--max);
  margin: 0 auto;
  padding: 0 24px;
}
.ts .btn {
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
.ts .btn:hover {
  transform: translateY(-1px);
}
.ts .btn-primary {
  background: #2563eb;
  color: #fff;
}
.ts .btn-primary:hover {
  background: #1d4ed8;
}
.ts .btn-ghost {
  background: transparent;
  color: var(--text);
  border-color: var(--border);
}
.ts .btn-ghost:hover {
  border-color: var(--violet);
}
.ts .hero {
  position: relative;
  padding: calc(72px + 56px) 0 72px;
  overflow: hidden;
}
.ts .hero::before {
  content: "";
  position: absolute;
  inset: -20% -10% auto -10%;
  height: 90%;
  background:
      radial-gradient(40% 50% at 15% 20%, rgba(124,58,237,0.26), transparent 70%),
      radial-gradient(40% 50% at 85% 10%, rgba(96,165,250,0.14), transparent 70%);
  pointer-events: none;
}
.ts .hero-grid {
  position: relative;
  display: grid;
  grid-template-columns: 1fr 1.05fr;
  gap: 56px;
  align-items: center;
}
.ts .eyebrow {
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
.ts .eyebrow .dot {
  width: 7px;
  height: 7px;
  border-radius: 50%;
  background: var(--violet);
  box-shadow: 0 0 10px var(--violet);
}
.ts h1 {
  font-size: clamp(42px, 5.6vw, 64px);
  line-height: 1.04;
  letter-spacing: -0.03em;
  font-weight: 800;
}
.ts h1 .accent {
  background: linear-gradient(90deg, #c4b5fd, var(--blue));
  -webkit-background-clip: text;
  background-clip: text;
  color: transparent;
}
.ts .lede {
  margin-top: 22px;
  font-size: 18px;
  color: var(--muted);
  max-width: 520px;
}
.ts .meta {
  margin-top: 22px;
  display: flex;
  flex-wrap: wrap;
  gap: 18px;
  font-size: 14px;
  color: var(--muted);
}
.ts .meta span {
  display: inline-flex;
  align-items: center;
  gap: 6px;
}
.ts .cta-row {
  margin-top: 32px;
  display: flex;
  gap: 12px;
  flex-wrap: wrap;
}
.ts .tags {
  margin-top: 26px;
  display: flex;
  gap: 8px;
  flex-wrap: wrap;
}
.ts .tag {
  font-size: 12px;
  font-weight: 600;
  padding: 6px 10px;
  border-radius: 8px;
  background: var(--surface);
  border: 1px solid var(--border);
  color: var(--muted);
}
.ts .preview {
  border-radius: 18px;
  border: 1px solid var(--border);
  background: var(--bg-elev);
  box-shadow: 0 30px 80px -20px rgba(0,0,0,0.6);
  overflow: hidden;
}
.ts .preview-head {
  display: flex;
  justify-content: space-between;
  align-items: center;
  padding: 12px 16px;
  border-bottom: 1px solid var(--border);
  font-size: 13px;
  color: var(--muted);
}
.ts .preview-head b {
  color: var(--text);
  font-weight: 600;
}
.ts .preview-body {
  padding: 16px;
  display: grid;
  gap: 14px;
}
.ts .source {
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
.ts .source small {
  display: block;
  color: var(--muted);
  font-size: 11px;
}
.ts .source a {
  color: var(--violet);
  font-size: 12px;
  font-weight: 600;
  text-decoration: none;
}
.ts .label-sm {
  font-size: 12px;
  font-weight: 700;
  color: var(--text);
  margin-bottom: 6px;
}
.ts .modes {
  display: flex;
  gap: 8px;
}
.ts .mode {
  font-size: 12px;
  font-weight: 600;
  padding: 7px 12px;
  border-radius: 8px;
  background: var(--surface);
  border: 1px solid var(--border);
  color: var(--muted);
}
.ts .mode.on {
  background: var(--violet-dim);
  color: var(--violet);
  border-color: rgba(167,139,250,.5);
}
.ts .compare {
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 10px;
}
.ts .theme {
  border-radius: 12px;
  padding: 12px;
  border: 1px solid var(--border);
}
.ts .theme.light {
  background: #ffffff;
  color: #0f172a;
}
.ts .theme.dark {
  background: #0f172a;
  color: #e2e8f0;
  border-color: #1e293b;
}
.ts .theme .title {
  font-size: 12px;
  font-weight: 700;
  margin-bottom: 8px;
}
.ts .dots {
  display: flex;
  gap: 4px;
  margin-bottom: 10px;
}
.ts .dots i {
  width: 12px;
  height: 12px;
  border-radius: 50%;
  display: block;
}
.ts .theme .mock {
  height: 34px;
  border-radius: 8px;
  margin-bottom: 8px;
}
.ts .theme.light .mock {
  background: #e5e7eb;
}
.ts .theme.dark .mock {
  background: #1e293b;
}
.ts .theme .btns {
  display: flex;
  gap: 6px;
}
.ts .theme .btns span {
  font-size: 10px;
  padding: 5px 8px;
  border-radius: 6px;
  font-weight: 600;
}
.ts .theme.light .btns span:first-child {
  background: #4f46e5;
  color: #fff;
}
.ts .theme.light .btns span:last-child {
  background: #fff;
  color: #334155;
  border: 1px solid #cbd5e1;
}
.ts .theme.dark .btns span:first-child {
  background: #3b82f6;
  color: #fff;
}
.ts .theme.dark .btns span:last-child {
  background: #0f172a;
  color: #cbd5e1;
  border: 1px solid #334155;
}
.ts .intensity {
  display: flex;
  align-items: center;
  gap: 12px;
  font-size: 12px;
  color: var(--muted);
}
.ts .track {
  flex: 1;
  height: 4px;
  border-radius: 4px;
  background: var(--border);
  position: relative;
}
.ts .track i {
  position: absolute;
  left: 0;
  top: 0;
  bottom: 0;
  width: 80%;
  border-radius: 4px;
  background: linear-gradient(90deg, var(--violet-solid), var(--blue));
}
.ts .track b {
  position: absolute;
  left: 80%;
  top: 50%;
  width: 12px;
  height: 12px;
  border-radius: 50%;
  background: #fff;
  transform: translate(-50%,-50%);
  box-shadow: 0 0 0 3px rgba(167,139,250,.35);
}
.ts .intensity .val {
  color: var(--text);
  font-weight: 700;
}
.ts section {
  padding: 88px 0;
}
.ts .section-head {
  max-width: 640px;
  margin-bottom: 48px;
}
.ts .kicker {
  color: var(--violet);
  font-size: 13px;
  font-weight: 700;
  letter-spacing: .12em;
  text-transform: uppercase;
}
.ts h2 {
  margin-top: 10px;
  font-size: clamp(30px, 3.6vw, 42px);
  letter-spacing: -0.02em;
  line-height: 1.12;
  font-weight: 800;
}
.ts .section-head p {
  margin-top: 14px;
  color: var(--muted);
  font-size: 17px;
}
.ts .grid-4 {
  display: grid;
  grid-template-columns: repeat(4, 1fr);
  gap: 18px;
}
.ts .grid-3 {
  display: grid;
  grid-template-columns: repeat(3, 1fr);
  gap: 18px;
}
.ts .card {
  background: var(--surface);
  border: 1px solid var(--border);
  border-radius: var(--radius);
  padding: 26px;
  transition: border-color .2s ease, transform .2s ease;
}
.ts .card:hover {
  border-color: rgba(167,139,250,.5);
  transform: translateY(-3px);
}
.ts .icon {
  width: 44px;
  height: 44px;
  border-radius: 12px;
  display: grid;
  place-items: center;
  background: var(--violet-dim);
  color: var(--violet);
  margin-bottom: 18px;
}
.ts .icon.blue {
  background: var(--blue-dim);
  color: var(--blue);
}
.ts .icon.amber {
  background: var(--amber-dim);
  color: var(--amber);
}
.ts .icon svg {
  width: 22px;
  height: 22px;
}
.ts .card h3 {
  font-size: 17px;
  font-weight: 700;
  margin-bottom: 8px;
}
.ts .card p {
  color: var(--muted);
  font-size: 14.5px;
}
.ts .steps {
  display: grid;
  grid-template-columns: repeat(4, 1fr);
  gap: 18px;
}
.ts .step .num {
  font-size: 13px;
  font-weight: 700;
  color: var(--blue);
  letter-spacing: .08em;
  text-transform: uppercase;
  margin-bottom: 10px;
  display: block;
}
.ts .split {
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 56px;
  align-items: start;
}
.ts .spec {
  border: 1px solid var(--border);
  border-radius: var(--radius);
  background: var(--surface);
  overflow: hidden;
}
.ts .spec-row {
  display: flex;
  justify-content: space-between;
  gap: 16px;
  padding: 16px 22px;
  border-bottom: 1px solid var(--border);
  font-size: 15px;
}
.ts .spec-row:last-child {
  border-bottom: 0;
}
.ts .spec-row span:first-child {
  color: var(--muted);
}
.ts .spec-row span:last-child {
  font-weight: 600;
  text-align: right;
}
.ts .cta {
  position: relative;
  overflow: hidden;
  border: 1px solid var(--border);
  border-radius: 22px;
  padding: 64px 40px;
  text-align: center;
  background: var(--bg-elev);
}
.ts .cta::before {
  content: "";
  position: absolute;
  inset: 0;
  background: radial-gradient(60% 80% at 50% 0%, rgba(124,58,237,.24), transparent 70%);
  pointer-events: none;
}
.ts .cta > * {
  position: relative;
}
.ts .cta p {
  color: var(--muted);
  margin: 14px auto 28px;
  max-width: 520px;
  font-size: 17px;
}
@media (max-width: 960px) {
  .ts .hero-grid,
  .ts .split {
    grid-template-columns: 1fr;
    gap: 40px;
  }
  .ts .grid-4,
  .ts .steps {
    grid-template-columns: repeat(2, 1fr);
  }
  .ts .grid-3 {
    grid-template-columns: repeat(2, 1fr);
  }
}
@media (max-width: 600px) {
  .ts .wrap {
    padding: 0 18px;
  }
  .ts .hero {
    padding: calc(72px + 32px) 0 48px;
  }
  .ts section {
    padding: 64px 0;
  }
  .ts .grid-4,
  .ts .grid-3,
  .ts .steps,
  .ts .compare {
    grid-template-columns: 1fr;
  }
  .ts .cta {
    padding: 44px 22px;
  }
}

.ts {
  position: relative;
  overflow-x: clip;
  font-family: "Inter", system-ui, -apple-system, "Segoe UI", sans-serif;
  background: var(--bg);
  color: var(--text);
  line-height: 1.6;
  -webkit-font-smoothing: antialiased;
}
.ts :focus-visible { outline: 2px solid var(--violet); outline-offset: 3px; border-radius: 8px; }
.ts section.flush { padding-top: 0; }
.ts section { scroll-margin-top: 72px; }
.ts .details-title { margin-top: 10px; margin-bottom: 20px; }
.ts .details-text { color: var(--muted); font-size: 16px; }
.ts .cta h2 { margin-top: 12px; }
.ts .cta-row.center { justify-content: center; }
@media (prefers-reduced-motion: reduce) {
  .ts * { transition: none !important; }
}
.ts .plain-list { list-style: none; color: var(--muted); font-size: 14.5px; display: grid; gap: 8px; }
`;
