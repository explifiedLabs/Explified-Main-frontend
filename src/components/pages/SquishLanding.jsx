import React, { useEffect } from "react";

const PLUGIN_URL =
  "https://www.figma.com/community/plugin/1673741628742086335/squish-image-compressor?q_id=a5de98d7-ddbe-4e40-ac18-f44ce4fcf3f7";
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

const TAGS = [
  "Batch processing",
  "Multi format",
  "Resize",
  "#image compression",
  "#image optimization",
];

const QUEUE = [
  { name: "Image 1", meta: "1254 × 1254 · WebP" },
  { name: "Image 2", meta: "1536 × 1024 · WebP" },
];

const STATS = [
  ["Images", "2"],
  ["Original", "1.9 MB"],
  ["Est. comp.", "~44 KB"],
  ["Smaller", "98%"],
];

const FEATURES = [
  {
    title: "Batch compression",
    text: "Compress multiple images at once with global settings.",
    tone: "",
    icon: (
      <>
        <rect x="3" y="3" width="18" height="18" rx="2" />
        <path d="M8 12l3 3 5-6" />
      </>
    ),
  },
  {
    title: "Format and quality",
    text: "Set a format and quality for all images, or override settings for a single image.",
    tone: " orange",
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
    title: "Before and after preview",
    text: "Compare the original and compressed image before you finalize.",
    tone: " green",
    icon: (
      <>
        <path d="M2 12s4-7 10-7 10 7 10 7-4 7-10 7S2 12 2 12z" />
        <circle cx="12" cy="12" r="3" />
      </>
    ),
  },
  {
    title: "Download or insert",
    text: "Download the results as a ZIP, or replace them in your Figma file.",
    tone: "",
    icon: <path d="M12 3v12M7 10l5 5 5-5M5 21h14" />,
  },
];

const FORMATS = [
  { name: "WebP", on: true },
  { name: "PNG" },
  { name: "JPG" },
  { name: "AVIF", note: "Coming soon" },
];

const RESULTS = [
  {
    title: "Live estimates",
    items: [
      "Original size for the queue",
      "Estimated compressed size",
      "Percentage smaller",
    ],
  },
  {
    title: "Compression summary",
    items: [
      "Original and compressed totals",
      "Total savings",
      "Succeeded, skipped and failed counts",
    ],
  },
  {
    title: "Per-image control",
    items: [
      "Override format and quality for one image",
      "Apply the change to that image only",
    ],
  },
];

const STEPS = [
  { title: "Open Squish", text: "Open the plugin from the Figma menu." },
  {
    title: "Add images",
    text: "Add images from Figma, drag and drop, or paste from the clipboard.",
  },
  {
    title: "Set format and quality",
    text: "Choose global settings, then adjust any image that needs something different.",
  },
  { title: "Compress", text: "Start compression for the whole queue." },
  { title: "Review", text: "Check the summary of savings and results." },
  {
    title: "Download or insert",
    text: "Download a ZIP, or insert the compressed images into your Figma file.",
  },
];

const SPEC = [
  ["Plugin type", "Figma plugin"],
  ["Publisher", "Explified"],
  ["Users", "19"],
  ["Formats", "WebP, PNG, JPG (AVIF coming soon)"],
  ["Export", "ZIP download or insert into Figma"],
  ["Network access", "None"],
  ["Last updated", "2 months ago"],
  ["License", "Community Free Resource License"],
];

export default function SquishLanding() {
  useEffect(() => {
    document.title = "Squish – Image Compressor — Explified";
    let meta = document.querySelector('meta[name="description"]');
    if (!meta) {
      meta = document.createElement("meta");
      meta.name = "description";
      document.head.appendChild(meta);
    }
    meta.content =
      "Squish is an easy-to-use image compressor for Figma. Compress multiple images at once, choose format and quality, preview before and after, then insert or download. All compression runs locally.";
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
    <div className="sq">
      <style>{CSS}</style>

      {/* HERO */}
      <div className="hero">
        <div className="wrap hero-grid">
          <div>
            <span className="eyebrow">
              <span className="dot" /> Figma plugin · Format &amp; resize
            </span>
            <h1>
              Compress images, <span className="accent">save space.</span>
            </h1>
            <p className="lede">
              Squish is an easy-to-use image compressor for Figma. Compress
              multiple images at once, choose the format and quality, preview
              before and after, then insert or download the results.
            </p>
            <div className="meta">
              <span>♡ 1 like</span>
              <span>👤 19 users</span>
              <span>All compression runs locally</span>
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

          {/* Queue panel preview */}
          <div
            className="preview"
            role="img"
            aria-label="Preview of the Squish image queue with format and quality settings"
          >
            <div className="preview-head">
              <b>Squish – Image Compressor</b>
              <span>Image Queue · 2 items</span>
            </div>
            <div className="preview-body">
              <div className="row2">
                <div className="field">
                  <small>Format</small>
                  WebP
                </div>
                <div className="field">
                  <small>Quality</small>
                  60%
                  <div className="track">
                    <i />
                    <b />
                  </div>
                </div>
              </div>
              {QUEUE.map((q) => (
                <div className="queue-item" key={q.name}>
                  <div>
                    {q.name}
                    <small>{q.meta}</small>
                  </div>
                  <div>
                    <span className="save">~98% smaller</span>
                  </div>
                </div>
              ))}
              <div className="stats4">
                {STATS.map(([label, value]) => (
                  <div key={label}>
                    <span>{label}</span>
                    <b>{value}</b>
                  </div>
                ))}
              </div>
              <div className="go">Compress 2 Images →</div>
              <div className="local">
                All compression is done locally. Your images never leave your
                device.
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
            <h2>Compress, compare and export in one panel.</h2>
            <p>
              Add images from your Figma selection, drag and drop files, or
              paste from the clipboard. Squish organizes them in a queue for
              batch compression.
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

      {/* FORMATS */}
      <section id="formats" className="flush">
        <div className="wrap">
          <div className="section-head">
            <div className="kicker">Formats</div>
            <h2>Pick the right format for each job.</h2>
            <p>
              Choose a format for the whole queue, or change it for one image
              when you need something different.
            </p>
          </div>
          <div className="formats">
            {FORMATS.map((f) => (
              <div className={`fmt${f.on ? " on" : ""}`} key={f.name}>
                {f.name}
                {f.note && <small>{f.note}</small>}
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* RESULTS */}
      <section className="flush">
        <div className="wrap">
          <div className="section-head">
            <div className="kicker">Results</div>
            <h2>See the savings before you process.</h2>
            <p>
              Live size estimates show the original size, the estimated
              compressed size and the percentage saved. After compression, you
              get a summary of what succeeded, was skipped or failed.
            </p>
          </div>
          <div className="grid-3">
            {RESULTS.map((r) => (
              <article className="card" key={r.title}>
                <h3>{r.title}</h3>
                <ul>
                  {r.items.map((item) => (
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
            <h2>From queue to compressed file in six steps.</h2>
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
            <h2 className="details-title">Your images stay on your device.</h2>
            <p className="details-text">
              Squish works without a network connection. All compression runs
              locally, so your images never leave your device.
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
            <h2>Make your Figma files lighter.</h2>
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

/* All rules are scoped under .sq so nothing leaks into other pages.
   The site Navbar/Footer come from LandingLayout, so the page has none of its own. */
const CSS = String.raw`@import url("https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600;700;800&display=swap");
.sq {
  --bg: #0b0d10;
  --bg-elev: #13161b;
  --surface: #1a1e25;
  --border: #262b34;
  --text: #e8ecf1;
  --muted: #9aa3b2;
  --blue: #60a5fa;
  --blue-solid: #4f46e5;
  --blue-dim: rgba(96, 165, 250, 0.16);
  --orange: #fb923c;
  --orange-dim: rgba(251, 146, 60, 0.15);
  --green: #34d399;
  --green-dim: rgba(52, 211, 153, 0.14);
  --radius: 14px;
  --max: 1120px;
}
.sq .wrap {
  max-width: var(--max);
  margin: 0 auto;
  padding: 0 24px;
}
.sq .btn {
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
.sq .btn:hover {
  transform: translateY(-1px);
}
.sq .btn-primary {
  background: #2563eb;
  color: #fff;
}
.sq .btn-primary:hover {
  background: #1d4ed8;
}
.sq .btn-ghost {
  background: transparent;
  color: var(--text);
  border-color: var(--border);
}
.sq .btn-ghost:hover {
  border-color: var(--blue);
}
.sq .hero {
  position: relative;
  padding: calc(72px + 56px) 0 72px;
  overflow: hidden;
}
.sq .hero::before {
  content: "";
  position: absolute;
  inset: -20% -10% auto -10%;
  height: 90%;
  background:
      radial-gradient(40% 50% at 15% 20%, rgba(96,165,250,0.18), transparent 70%),
      radial-gradient(40% 50% at 85% 10%, rgba(251,146,60,0.14), transparent 70%);
  pointer-events: none;
}
.sq .hero-grid {
  position: relative;
  display: grid;
  grid-template-columns: 1fr 1.05fr;
  gap: 56px;
  align-items: center;
}
.sq .eyebrow {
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
.sq .eyebrow .dot {
  width: 7px;
  height: 7px;
  border-radius: 50%;
  background: var(--blue);
  box-shadow: 0 0 10px var(--blue);
}
.sq h1 {
  font-size: clamp(42px, 5.6vw, 64px);
  line-height: 1.04;
  letter-spacing: -0.03em;
  font-weight: 800;
}
.sq h1 .accent {
  background: linear-gradient(90deg, var(--blue), var(--orange));
  -webkit-background-clip: text;
  background-clip: text;
  color: transparent;
}
.sq .lede {
  margin-top: 22px;
  font-size: 18px;
  color: var(--muted);
  max-width: 520px;
}
.sq .meta {
  margin-top: 22px;
  display: flex;
  flex-wrap: wrap;
  gap: 18px;
  font-size: 14px;
  color: var(--muted);
}
.sq .meta span {
  display: inline-flex;
  align-items: center;
  gap: 6px;
}
.sq .cta-row {
  margin-top: 32px;
  display: flex;
  gap: 12px;
  flex-wrap: wrap;
}
.sq .tags {
  margin-top: 26px;
  display: flex;
  gap: 8px;
  flex-wrap: wrap;
}
.sq .tag {
  font-size: 12px;
  font-weight: 600;
  padding: 6px 10px;
  border-radius: 8px;
  background: var(--surface);
  border: 1px solid var(--border);
  color: var(--muted);
}
.sq .preview {
  border-radius: 18px;
  border: 1px solid var(--border);
  background: var(--bg-elev);
  box-shadow: 0 30px 80px -20px rgba(0,0,0,0.6);
  overflow: hidden;
}
.sq .preview-head {
  display: flex;
  justify-content: space-between;
  align-items: center;
  padding: 12px 16px;
  border-bottom: 1px solid var(--border);
  font-size: 13px;
  color: var(--muted);
}
.sq .preview-head b {
  color: var(--text);
  font-weight: 600;
}
.sq .preview-body {
  padding: 16px;
  display: grid;
  gap: 14px;
}
.sq .row2 {
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 10px;
}
.sq .field {
  padding: 10px 12px;
  border-radius: 10px;
  background: var(--surface);
  border: 1px solid var(--border);
  font-size: 13px;
}
.sq .field small {
  display: block;
  color: var(--muted);
  font-size: 11px;
}
.sq .track {
  height: 4px;
  border-radius: 4px;
  background: var(--border);
  position: relative;
  margin-top: 8px;
}
.sq .track i {
  position: absolute;
  left: 0;
  top: 0;
  bottom: 0;
  width: 60%;
  border-radius: 4px;
  background: linear-gradient(90deg, var(--blue), var(--orange));
}
.sq .track b {
  position: absolute;
  left: 60%;
  top: 50%;
  width: 12px;
  height: 12px;
  border-radius: 50%;
  background: #fff;
  transform: translate(-50%,-50%);
  box-shadow: 0 0 0 3px rgba(96,165,250,.35);
}
.sq .queue-item {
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
.sq .queue-item small {
  display: block;
  color: var(--muted);
  font-size: 11px;
}
.sq .queue-item .save {
  color: var(--green);
  font-weight: 700;
  font-size: 13px;
}
.sq .stats4 {
  display: grid;
  grid-template-columns: repeat(4, 1fr);
  gap: 8px;
}
.sq .stats4 div {
  padding: 10px;
  border-radius: 10px;
  background: var(--surface);
  border: 1px solid var(--border);
  text-align: center;
}
.sq .stats4 span {
  display: block;
  font-size: 11px;
  color: var(--muted);
}
.sq .stats4 b {
  font-size: 16px;
  font-weight: 800;
}
.sq .go {
  padding: 11px;
  border-radius: 8px;
  background: var(--blue-solid);
  color: #fff;
  font-weight: 600;
  font-size: 13px;
  text-align: center;
}
.sq .local {
  font-size: 12px;
  padding: 10px 12px;
  border-radius: 8px;
  background: var(--green-dim);
  color: var(--green);
}
.sq section {
  padding: 88px 0;
}
.sq .section-head {
  max-width: 640px;
  margin-bottom: 48px;
}
.sq .kicker {
  color: var(--blue);
  font-size: 13px;
  font-weight: 700;
  letter-spacing: .12em;
  text-transform: uppercase;
}
.sq h2 {
  margin-top: 10px;
  font-size: clamp(30px, 3.6vw, 42px);
  letter-spacing: -0.02em;
  line-height: 1.12;
  font-weight: 800;
}
.sq .section-head p {
  margin-top: 14px;
  color: var(--muted);
  font-size: 17px;
}
.sq .grid-4 {
  display: grid;
  grid-template-columns: repeat(4, 1fr);
  gap: 18px;
}
.sq .grid-3 {
  display: grid;
  grid-template-columns: repeat(3, 1fr);
  gap: 18px;
}
.sq .card {
  background: var(--surface);
  border: 1px solid var(--border);
  border-radius: var(--radius);
  padding: 26px;
  transition: border-color .2s ease, transform .2s ease;
}
.sq .card:hover {
  border-color: rgba(96,165,250,.5);
  transform: translateY(-3px);
}
.sq .icon {
  width: 44px;
  height: 44px;
  border-radius: 12px;
  display: grid;
  place-items: center;
  background: var(--blue-dim);
  color: var(--blue);
  margin-bottom: 18px;
}
.sq .icon.orange {
  background: var(--orange-dim);
  color: var(--orange);
}
.sq .icon.green {
  background: var(--green-dim);
  color: var(--green);
}
.sq .icon svg {
  width: 22px;
  height: 22px;
}
.sq .card h3 {
  font-size: 17px;
  font-weight: 700;
  margin-bottom: 8px;
}
.sq .card p {
  color: var(--muted);
  font-size: 14.5px;
}
.sq .card ul {
  list-style: none;
  color: var(--muted);
  font-size: 14.5px;
  display: grid;
  gap: 8px;
}
.sq .card li::before {
  content: "● ";
  color: var(--blue);
  font-size: 9px;
}
.sq .formats {
  display: flex;
  gap: 10px;
  flex-wrap: wrap;
}
.sq .fmt {
  padding: 14px 20px;
  border-radius: 12px;
  background: var(--surface);
  border: 1px solid var(--border);
  font-weight: 700;
  font-size: 15px;
}
.sq .fmt small {
  display: block;
  font-size: 11px;
  font-weight: 500;
  color: var(--muted);
}
.sq .fmt.on {
  border-color: rgba(96,165,250,.6);
  color: var(--blue);
}
.sq .steps {
  display: grid;
  grid-template-columns: repeat(4, 1fr);
  gap: 18px;
}
.sq .step .num {
  font-size: 13px;
  font-weight: 700;
  color: var(--orange);
  letter-spacing: .08em;
  text-transform: uppercase;
  margin-bottom: 10px;
  display: block;
}
.sq .split {
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 56px;
  align-items: start;
}
.sq .spec {
  border: 1px solid var(--border);
  border-radius: var(--radius);
  background: var(--surface);
  overflow: hidden;
}
.sq .spec-row {
  display: flex;
  justify-content: space-between;
  gap: 16px;
  padding: 16px 22px;
  border-bottom: 1px solid var(--border);
  font-size: 15px;
}
.sq .spec-row:last-child {
  border-bottom: 0;
}
.sq .spec-row span:first-child {
  color: var(--muted);
}
.sq .spec-row span:last-child {
  font-weight: 600;
  text-align: right;
}
.sq .cta {
  position: relative;
  overflow: hidden;
  border: 1px solid var(--border);
  border-radius: 22px;
  padding: 64px 40px;
  text-align: center;
  background: var(--bg-elev);
}
.sq .cta::before {
  content: "";
  position: absolute;
  inset: 0;
  background: radial-gradient(60% 80% at 50% 0%, rgba(96,165,250,.2), transparent 70%);
  pointer-events: none;
}
.sq .cta > * {
  position: relative;
}
.sq .cta p {
  color: var(--muted);
  margin: 14px auto 28px;
  max-width: 520px;
  font-size: 17px;
}
@media (max-width: 960px) {
  .sq .hero-grid,
  .sq .split {
    grid-template-columns: 1fr;
    gap: 40px;
  }
  .sq .grid-4,
  .sq .steps {
    grid-template-columns: repeat(2, 1fr);
  }
  .sq .grid-3 {
    grid-template-columns: repeat(2, 1fr);
  }
}
@media (max-width: 600px) {
  .sq .wrap {
    padding: 0 18px;
  }
  .sq .hero {
    padding: calc(72px + 32px) 0 48px;
  }
  .sq section {
    padding: 64px 0;
  }
  .sq .grid-4,
  .sq .grid-3,
  .sq .steps,
  .sq .row2 {
    grid-template-columns: 1fr;
  }
  .sq .stats4 {
    grid-template-columns: repeat(2, 1fr);
  }
  .sq .cta {
    padding: 44px 22px;
  }
}

.sq {
  position: relative;
  overflow-x: clip;
  font-family: "Inter", system-ui, -apple-system, "Segoe UI", sans-serif;
  background: var(--bg);
  color: var(--text);
  line-height: 1.6;
  -webkit-font-smoothing: antialiased;
}
.sq :focus-visible { outline: 2px solid var(--blue); outline-offset: 3px; border-radius: 8px; }
.sq section.flush { padding-top: 0; }
.sq section { scroll-margin-top: 72px; }
.sq .details-title { margin-top: 10px; margin-bottom: 20px; }
.sq .details-text { color: var(--muted); font-size: 16px; }
.sq .cta h2 { margin-top: 12px; }
.sq .cta-row.center { justify-content: center; }
@media (prefers-reduced-motion: reduce) {
  .sq * { transition: none !important; }
}
`;
