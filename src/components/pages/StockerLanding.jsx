import React, { useEffect } from "react";

const PLUGIN_URL =
  "https://www.figma.com/community/plugin/1689328621842945252/stocker?q_id=a5de98d7-ddbe-4e40-ac18-f44ce4fcf3f7";
const SUPPORT_EMAIL = "figma@explified.com";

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

const TAGS = ["#aspect ratio", "#crop", "#image editor", "#stock photos"];
const SUGGESTIONS = ["Flower", "Bloom", "Cat", "Nature", "Coffee"];

const PHOTOS = [
  { cls: "p1 sel", src: "Unsplash", ratio: "16:9" },
  { cls: "p2", src: "Pixabay", ratio: "4:3" },
  { cls: "p3", src: "Unsplash", ratio: "1:1" },
  { cls: "p4", src: "Lorem", ratio: "3:2" },
  { cls: "p5", src: "Unsplash", ratio: "2:3" },
  { cls: "p6", src: "Pixabay", ratio: "9:16" },
];

const FEATURES = [
  {
    title: "In-app search",
    text: "Search curated photo libraries without leaving your canvas.",
    sky: false,
    icon: (
      <>
        <circle cx="11" cy="11" r="7" />
        <path d="M21 21l-4.3-4.3" />
      </>
    ),
  },
  {
    title: "Pre-set crop ratios",
    text: "Crop to 16:9, 4:3, 1:1, 3:2, 2:3 and more before you place the image.",
    sky: true,
    icon: <path d="M6 2v14a2 2 0 0 0 2 2h14M18 22V8a2 2 0 0 0-2-2H2" />,
  },
  {
    title: "One-click insert",
    text: "Insert into your selected frame, shape or canvas in a single click.",
    sky: false,
    icon: <path d="M12 5v14M5 12h14" />,
  },
  {
    title: "Trending tags",
    text: "Browse by trending tags such as Flower, Bloom, Launch and Nature.",
    sky: true,
    icon: <path d="M4 7h16M4 12h10M4 17h7" />,
  },
];

const RATIOS = [
  ["16:9", "Wide"],
  ["4:3", "Standard"],
  ["1:1", "Square"],
  ["3:2", "Photo"],
  ["2:3", "Portrait"],
  ["9:16", "Story"],
];

const STEPS = [
  {
    title: "Search or pick a tag",
    text: "Search the libraries or start from a trending tag, then choose a source.",
  },
  {
    title: "Crop and fit",
    text: "Choose an aspect ratio, adjust the crop box and set the fit mode.",
  },
  {
    title: "Insert",
    text: "Insert into design, or expand and resize on the fly.",
  },
];

const SPEC = [
  ["Plugin type", "Figma plugin"],
  ["Publisher", "Explified"],
  ["Last updated", "17 days ago"],
  ["Network access", "Restricted"],
  ["License", "Community Free Resource License"],
];

export default function StockerLanding() {
  useEffect(() => {
    document.title = "Stocker — Explified";
    let meta = document.querySelector('meta[name="description"]');
    if (!meta) {
      meta = document.createElement("meta");
      meta.name = "description";
      document.head.appendChild(meta);
    }
    meta.content =
      "Stocker is an image workflow assistant for Figma. Search stock photos, crop to standard aspect ratios, and insert them into your design without leaving the canvas.";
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
    <div className="st">
      <style>{CSS}</style>

      {/* HERO */}
      <div className="hero">
        <div className="wrap hero-grid">
          <div>
            <span className="eyebrow">
              <span className="dot" /> Figma plugin · Stock images
            </span>
            <h1>
              Stock photos, <span className="accent">placed perfectly.</span>
            </h1>
            <p className="lede">
              Stocker is the image workflow assistant for Figma. Search stock
              libraries, crop to industry-standard ratios, and insert images
              into your design without leaving the canvas.
            </p>
            <div className="meta">
              <span>♡ 2 likes</span>
              <span>👤 7 users</span>
              <span>Updated 17 days ago</span>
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

          {/* Stocker panel preview */}
          <div
            className="preview"
            role="img"
            aria-label="Preview of the Stocker panel with stock photo results"
          >
            <div className="preview-head">
              <b>Stocker</b>
              <span>Search &amp; edit images</span>
            </div>
            <div className="search">🔍&nbsp; Search photos…</div>
            <div className="chips">
              {SUGGESTIONS.map((s, i) => (
                <span className={`chip${i === 0 ? " on" : ""}`} key={s}>
                  {s}
                </span>
              ))}
            </div>
            <div className="photos gap-top">
              {PHOTOS.map((p) => (
                <div className={`photo ${p.cls}`} key={p.cls}>
                  <span className="src">{p.src}</span>
                  <span className="ratio">{p.ratio}</span>
                </div>
              ))}
            </div>
            <div className="insert-bar">
              <span>
                <b>1 image selected</b> · Tap to crop first
              </span>
              <span className="btns">
                <span className="b">Crop</span>
                <span className="b go">Insert into design</span>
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
            <h2>Everything from search to insert, in one panel.</h2>
            <p>
              Stocker keeps you in Figma. No more switching browser tabs,
              downloading bulky files, or resizing by hand.
            </p>
          </div>
          <div className="grid-4">
            {FEATURES.map((f) => (
              <article className="card" key={f.title}>
                <div className={`icon${f.sky ? " sky" : ""}`}>
                  <Svg>{f.icon}</Svg>
                </div>
                <h3>{f.title}</h3>
                <p>{f.text}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* CROP RATIOS */}
      <section id="crop" className="flush">
        <div className="wrap">
          <div className="section-head">
            <div className="kicker">Crop ratios</div>
            <h2>Industry-standard ratios, one click away.</h2>
            <p>
              Pick a ratio, then drag the crop box. Fit, stretch or center the
              image to suit your layout.
            </p>
          </div>
          <div className="ratios">
            {RATIOS.map(([ratio, label]) => (
              <div className="ratio-chip" key={ratio}>
                <b>{ratio}</b>
                <span>{label}</span>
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
            <h2>From search to design in three steps.</h2>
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
            <h2 className="details-title">Built for UI and UX designers.</h2>
            <p className="details-text">
              Stocker is designed to feel like a natural part of Figma, with
              fast loading, lightweight placement and dark-mode support.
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
            <h2>Stop downloading and resizing by hand.</h2>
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

/* All rules are scoped under .st so nothing leaks into other pages.
   The site Navbar/Footer come from LandingLayout, so the page has none of its own. */
const CSS = String.raw`@import url("https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600;700;800&display=swap");
.st {
  --bg: #0b0d10;
  --bg-elev: #13161b;
  --surface: #1a1e25;
  --border: #262b34;
  --text: #e8ecf1;
  --muted: #9aa3b2;
  --amber: #f59e0b;
  --amber-dim: rgba(245, 158, 11, 0.15);
  --sky: #38bdf8;
  --sky-dim: rgba(56, 189, 248, 0.14);
  --teal: #2dd4bf;
  --radius: 14px;
  --max: 1120px;
}
.st .wrap {
  max-width: var(--max);
  margin: 0 auto;
  padding: 0 24px;
}
.st .btn {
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
.st .btn:hover {
  transform: translateY(-1px);
}
.st .btn-primary {
  background: #2563eb;
  color: #fff;
}
.st .btn-primary:hover {
  background: #1d4ed8;
}
.st .btn-ghost {
  background: transparent;
  color: var(--text);
  border-color: var(--border);
}
.st .btn-ghost:hover {
  border-color: var(--amber);
}
.st .hero {
  position: relative;
  padding: calc(72px + 56px) 0 72px;
  overflow: hidden;
}
.st .hero::before {
  content: "";
  position: absolute;
  inset: -20% -10% auto -10%;
  height: 90%;
  background:
      radial-gradient(40% 50% at 15% 20%, rgba(245,158,11,0.16), transparent 70%),
      radial-gradient(40% 50% at 85% 10%, rgba(56,189,248,0.14), transparent 70%);
  pointer-events: none;
}
.st .hero-grid {
  position: relative;
  display: grid;
  grid-template-columns: 1fr 1.05fr;
  gap: 56px;
  align-items: center;
}
.st .eyebrow {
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
.st .eyebrow .dot {
  width: 7px;
  height: 7px;
  border-radius: 50%;
  background: var(--amber);
  box-shadow: 0 0 10px var(--amber);
}
.st h1 {
  font-size: clamp(42px, 5.6vw, 64px);
  line-height: 1.04;
  letter-spacing: -0.03em;
  font-weight: 800;
}
.st h1 .accent {
  background: linear-gradient(90deg, var(--amber), var(--sky));
  -webkit-background-clip: text;
  background-clip: text;
  color: transparent;
}
.st .lede {
  margin-top: 22px;
  font-size: 18px;
  color: var(--muted);
  max-width: 520px;
}
.st .meta {
  margin-top: 22px;
  display: flex;
  flex-wrap: wrap;
  gap: 18px;
  font-size: 14px;
  color: var(--muted);
}
.st .meta span {
  display: inline-flex;
  align-items: center;
  gap: 6px;
}
.st .cta-row {
  margin-top: 32px;
  display: flex;
  gap: 12px;
  flex-wrap: wrap;
}
.st .tags {
  margin-top: 26px;
  display: flex;
  gap: 8px;
  flex-wrap: wrap;
}
.st .tag {
  font-size: 12px;
  font-weight: 600;
  padding: 6px 10px;
  border-radius: 8px;
  background: var(--surface);
  border: 1px solid var(--border);
  color: var(--muted);
}
.st .preview {
  border-radius: 18px;
  border: 1px solid var(--border);
  background: var(--bg-elev);
  box-shadow: 0 30px 80px -20px rgba(0,0,0,0.6);
  overflow: hidden;
}
.st .preview-head {
  display: flex;
  justify-content: space-between;
  align-items: center;
  padding: 12px 16px;
  border-bottom: 1px solid var(--border);
  font-size: 13px;
  color: var(--muted);
}
.st .preview-head b {
  color: var(--text);
  font-weight: 600;
}
.st .search {
  margin: 16px;
  padding: 10px 14px;
  border-radius: 10px;
  background: var(--surface);
  border: 1px solid var(--border);
  font-size: 14px;
  color: var(--muted);
}
.st .chips {
  display: flex;
  gap: 6px;
  flex-wrap: wrap;
  padding: 0 16px;
}
.st .chip {
  font-size: 12px;
  font-weight: 600;
  padding: 5px 10px;
  border-radius: 999px;
  border: 1px solid var(--border);
  color: var(--muted);
}
.st .chip.on {
  background: var(--amber-dim);
  color: var(--amber);
  border-color: rgba(245,158,11,.45);
}
.st .photos {
  display: grid;
  grid-template-columns: repeat(3, 1fr);
  gap: 10px;
  padding: 16px;
}
.st .photo {
  aspect-ratio: 4 / 3;
  border-radius: 10px;
  position: relative;
  overflow: hidden;
  border: 1px solid var(--border);
}
.st .photo.p1 {
  background: linear-gradient(160deg, #f59e0b 0%, #7c2d12 100%);
}
.st .photo.p2 {
  background: linear-gradient(160deg, #38bdf8 0%, #1e3a8a 100%);
}
.st .photo.p3 {
  background: linear-gradient(160deg, #2dd4bf 0%, #134e4a 100%);
}
.st .photo.p4 {
  background: linear-gradient(160deg, #a78bfa 0%, #3b0764 100%);
}
.st .photo.p5 {
  background: linear-gradient(160deg, #fb7185 0%, #4c0519 100%);
}
.st .photo.p6 {
  background: linear-gradient(160deg, #94a3b8 0%, #1e293b 100%);
}
.st .photo.sel {
  outline: 2px solid var(--sky);
  outline-offset: 2px;
}
.st .photo .src {
  position: absolute;
  left: 6px;
  top: 6px;
  font-size: 10px;
  font-weight: 700;
  letter-spacing: .04em;
  text-transform: uppercase;
  padding: 3px 6px;
  border-radius: 5px;
  background: rgba(0,0,0,.55);
  color: #fff;
}
.st .photo .ratio {
  position: absolute;
  right: 6px;
  bottom: 6px;
  font-size: 10px;
  font-weight: 600;
  padding: 3px 6px;
  border-radius: 5px;
  background: rgba(0,0,0,.55);
  color: #fff;
}
.st .insert-bar {
  display: flex;
  justify-content: space-between;
  align-items: center;
  gap: 10px;
  padding: 12px 16px;
  border-top: 1px solid var(--border);
  font-size: 13px;
  color: var(--muted);
  flex-wrap: wrap;
}
.st .insert-bar b {
  color: var(--text);
  font-weight: 600;
}
.st .insert-bar .btns {
  display: flex;
  gap: 6px;
}
.st .insert-bar .b {
  padding: 7px 10px;
  border-radius: 8px;
  border: 1px solid var(--border);
  font-size: 12px;
  color: var(--muted);
}
.st .insert-bar .b.go {
  background: #2563eb;
  color: #fff;
  border-color: transparent;
  font-weight: 600;
}
.st section {
  padding: 88px 0;
}
.st .section-head {
  max-width: 640px;
  margin-bottom: 48px;
}
.st .kicker {
  color: var(--amber);
  font-size: 13px;
  font-weight: 700;
  letter-spacing: .12em;
  text-transform: uppercase;
}
.st h2 {
  margin-top: 10px;
  font-size: clamp(30px, 3.6vw, 42px);
  letter-spacing: -0.02em;
  line-height: 1.12;
  font-weight: 800;
}
.st .section-head p {
  margin-top: 14px;
  color: var(--muted);
  font-size: 17px;
}
.st .grid-4 {
  display: grid;
  grid-template-columns: repeat(4, 1fr);
  gap: 18px;
}
.st .grid-3 {
  display: grid;
  grid-template-columns: repeat(3, 1fr);
  gap: 18px;
}
.st .card {
  background: var(--surface);
  border: 1px solid var(--border);
  border-radius: var(--radius);
  padding: 26px;
  transition: border-color .2s ease, transform .2s ease;
}
.st .card:hover {
  border-color: rgba(245,158,11,.45);
  transform: translateY(-3px);
}
.st .icon {
  width: 44px;
  height: 44px;
  border-radius: 12px;
  display: grid;
  place-items: center;
  background: var(--amber-dim);
  color: var(--amber);
  margin-bottom: 18px;
}
.st .icon.sky {
  background: var(--sky-dim);
  color: var(--sky);
}
.st .icon svg {
  width: 22px;
  height: 22px;
}
.st .card h3 {
  font-size: 17px;
  font-weight: 700;
  margin-bottom: 8px;
}
.st .card p {
  color: var(--muted);
  font-size: 14.5px;
}
.st .ratios {
  display: flex;
  gap: 10px;
  flex-wrap: wrap;
}
.st .ratio-chip {
  padding: 14px 18px;
  border-radius: 12px;
  min-width: 110px;
  background: var(--surface);
  border: 1px solid var(--border);
  text-align: center;
}
.st .ratio-chip b {
  display: block;
  font-size: 16px;
}
.st .ratio-chip span {
  font-size: 12px;
  color: var(--muted);
}
.st .steps {
  display: grid;
  grid-template-columns: repeat(3, 1fr);
  gap: 18px;
}
.st .step .num {
  font-size: 13px;
  font-weight: 700;
  color: var(--sky);
  letter-spacing: .08em;
  text-transform: uppercase;
  margin-bottom: 10px;
  display: block;
}
.st .split {
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 56px;
  align-items: start;
}
.st .spec {
  border: 1px solid var(--border);
  border-radius: var(--radius);
  background: var(--surface);
  overflow: hidden;
}
.st .spec-row {
  display: flex;
  justify-content: space-between;
  gap: 16px;
  padding: 16px 22px;
  border-bottom: 1px solid var(--border);
  font-size: 15px;
}
.st .spec-row:last-child {
  border-bottom: 0;
}
.st .spec-row span:first-child {
  color: var(--muted);
}
.st .spec-row span:last-child {
  font-weight: 600;
  text-align: right;
}
.st .cta {
  position: relative;
  overflow: hidden;
  border: 1px solid var(--border);
  border-radius: 22px;
  padding: 64px 40px;
  text-align: center;
  background: var(--bg-elev);
}
.st .cta::before {
  content: "";
  position: absolute;
  inset: 0;
  background: radial-gradient(60% 80% at 50% 0%, rgba(245,158,11,.2), transparent 70%);
  pointer-events: none;
}
.st .cta > * {
  position: relative;
}
.st .cta p {
  color: var(--muted);
  margin: 14px auto 28px;
  max-width: 520px;
  font-size: 17px;
}
@media (max-width: 960px) {
  .st .hero-grid,
  .st .split {
    grid-template-columns: 1fr;
    gap: 40px;
  }
  .st .grid-3,
  .st .steps {
    grid-template-columns: repeat(2, 1fr);
  }
  .st .grid-4 {
    grid-template-columns: repeat(2, 1fr);
  }
}
@media (max-width: 600px) {
  .st .wrap {
    padding: 0 18px;
  }
  .st .hero {
    padding: calc(72px + 32px) 0 48px;
  }
  .st section {
    padding: 64px 0;
  }
  .st .grid-3,
  .st .grid-4,
  .st .steps {
    grid-template-columns: 1fr;
  }
  .st .cta {
    padding: 44px 22px;
  }
  .st .photos {
    grid-template-columns: repeat(2, 1fr);
  }
}

.st {
  position: relative;
  overflow-x: clip;
  font-family: "Inter", system-ui, -apple-system, "Segoe UI", sans-serif;
  background: var(--bg);
  color: var(--text);
  line-height: 1.6;
  -webkit-font-smoothing: antialiased;
}
.st :focus-visible { outline: 2px solid var(--amber); outline-offset: 3px; border-radius: 8px; }
.st section.flush { padding-top: 0; }
.st section { scroll-margin-top: 72px; }
.st .details-title { margin-top: 10px; margin-bottom: 20px; }
.st .details-text { color: var(--muted); font-size: 16px; }
.st .cta h2 { margin-top: 12px; }
.st .cta-row.center { justify-content: center; }
@media (prefers-reduced-motion: reduce) {
  .st * { transition: none !important; }
}
.st .photos.gap-top { margin-top: 16px; }
`;
