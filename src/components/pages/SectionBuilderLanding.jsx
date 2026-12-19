import React, { useEffect, useState } from "react";

const PLUGIN_URL =
  "https://www.figma.com/community/plugin/1676638454469380666/section-builder?q_id=8cd0c613-f042-4d79-9e0e-4e5275ffa0d3";
const SUPPORT_EMAIL = "figma@explified.com";

const Svg = ({ children }) => (
  <svg
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="2"
    strokeLinecap="round"
    strokeLinejoin="round"
    aria-hidden="true"
  >
    {children}
  </svg>
);

const FEATURES = [
  {
    title: "Ready-to-use sections",
    text: "Heroes, features, pricing and more, ready to drop in.",
    teal: false,
    icon: <path d="M13 3L5 14h6l-1 7 8-11h-6z" />,
  },
  {
    title: "Preview before you insert",
    text: "See each section with a preview and a short description.",
    teal: true,
    icon: (
      <>
        <path d="M2 12s4-7 10-7 10 7 10 7-4 7-10 7S2 12 2 12z" />
        <circle cx="12" cy="12" r="3" />
      </>
    ),
  },
  {
    title: "Organized and categorized",
    text: "Browse by category, style or search.",
    teal: false,
    icon: (
      <>
        <path d="M12 3l9 5-9 5-9-5z" />
        <path d="M3 13l9 5 9-5" />
      </>
    ),
  },
  {
    title: "Insert in one click",
    text: "Add a section to your design and keep working.",
    teal: true,
    icon: <path d="M4 4l16 8-7 2-2 7z" />,
  },
];

const CATEGORIES = [
  ["Hero", 9],
  ["Features", 5],
  ["Pricing", 3],
  ["CTA", 3],
  ["Testimonials", 2],
  ["FAQ", 2],
  ["Contact", 2],
  ["Footer", 1],
  ["Navbar", 1],
  ["Team", 1],
  ["Gallery", 1],
  ["Blog", 1],
  ["Login / Signup", 1],
];

const STYLES = ["Classic", "Modern", "Minimal", "Bold", "Corporate", "Creative"];

const STEPS = [
  {
    title: "Browse or search",
    text: "Filter by category or style, or search for a section.",
  },
  {
    title: "Preview",
    text: "Check the layout and its features in the preview panel.",
  },
  { title: "Insert", text: "Click Insert Section to add it to your design." },
  {
    title: "Customize",
    text: "Edit the inserted section to fit your brand and content.",
  },
];

const SPEC = [
  ["Plugin type", "Figma plugin"],
  ["Works in", "Figma"],
  ["Publisher", "Explified"],
  ["Sections", "33"],
  ["Network access", "None"],
  ["Last updated", "2 months ago"],
  ["License", "Community Free Resource License"],
];

const PREVIEW_FILTERS = ["All", "Classic", "Modern", "Minimal", "Bold"];

const PREVIEW_CARDS = [
  { name: "Hero 06", style: "Modern" },
  { name: "Hero 07", style: "Classic" },
  { name: "Hero 09", style: "Bold", dark: true },
  { name: "Pricing 03", style: "Minimal" },
  { name: "FAQ 03", style: "Modern" },
  { name: "CTA 04", style: "Modern" },
];

export default function SectionBuilderLanding() {
  const [filter, setFilter] = useState("All");

  useEffect(() => {
    document.title = "Section Builder — Explified";
    let meta = document.querySelector('meta[name="description"]');
    if (!meta) {
      meta = document.createElement("meta");
      meta.name = "description";
      document.head.appendChild(meta);
    }
    meta.content =
      "Section Builder is a curated library of ready-to-use website sections for Figma. Browse heroes, features, pricing, testimonials, FAQs and CTAs, preview them, and insert them in one click.";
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

  const visibleCards = PREVIEW_CARDS.filter(
    (c) => filter === "All" || c.style === filter,
  );

  return (
    <div className="sb">
      <style>{CSS}</style>

      {/* HERO */}
      <div className="hero">
        <div className="wrap hero-grid">
          <div>
            <span className="eyebrow">
              <span className="dot" /> Figma plugin · Design templates
            </span>
            <h1>
              Beautiful sections. <span className="accent">One click away.</span>
            </h1>
            <p className="lede">
              Browse a curated library of professionally designed sections and
              insert them into your designs instantly. Start from ready-made
              heroes, pricing, FAQs and more, instead of a blank canvas.
            </p>
            <div className="meta">
              <span>👤 1 user</span>
              <span>33 sections</span>
              <span>Works in Figma</span>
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
              <span className="tag">#template</span>
            </div>
          </div>

          {/* Library preview: the style chips filter the thumbnails */}
          <div
            className="preview"
            role="group"
            aria-label="Preview of the Section Builder library with section thumbnails and filters"
          >
            <div className="preview-head">
              <b>Section Builder</b>
              <span>33 sections total</span>
            </div>
            <div className="search">
              🔍&nbsp; Search sections (e.g. hero, pricing, features)
            </div>
            <div className="chips">
              {PREVIEW_FILTERS.map((name) => (
                <button
                  key={name}
                  type="button"
                  className={`chip${filter === name ? " on" : ""}`}
                  aria-pressed={filter === name}
                  onClick={() => setFilter(name)}
                >
                  {name}
                </button>
              ))}
            </div>
            <div className="sections">
              {visibleCards.map((card) => (
                <div
                  key={card.name}
                  className={`section-card${card.dark ? " dark" : ""}`}
                >
                  <div className="thumb">
                    <span className="new">NEW</span>
                  </div>
                  <div className="meta2">
                    <b>{card.name}</b>
                    {card.style}
                  </div>
                </div>
              ))}
            </div>
            <div className="preview-foot">
              <span>Preview before you insert.</span>
              <span className="go">Insert Section</span>
            </div>
          </div>
        </div>
      </div>

      {/* FEATURES */}
      <section id="features" className="flush">
        <div className="wrap">
          <div className="section-head">
            <div className="kicker">Features</div>
            <h2>Ready-to-use sections, built to be edited.</h2>
            <p>
              Pick a section, preview it, and insert it. Every section is fully
              editable, with auto layout and organized layers.
            </p>
          </div>
          <div className="grid-4">
            {FEATURES.map((f) => (
              <article className="card" key={f.title}>
                <div className={`icon${f.teal ? " teal" : ""}`}>
                  <Svg>{f.icon}</Svg>
                </div>
                <h3>{f.title}</h3>
                <p>{f.text}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* LIBRARY */}
      <section id="library" className="flush">
        <div className="wrap">
          <div className="section-head">
            <div className="kicker">Library</div>
            <h2>Sections for every part of a page.</h2>
            <p>
              Thirty-three sections across thirteen categories, from the top of
              the page to the footer.
            </p>
          </div>
          <div className="cats">
            {CATEGORIES.map(([name, count]) => (
              <span className="cat" key={name}>
                {name} <small>{count}</small>
              </span>
            ))}
          </div>
        </div>
      </section>

      {/* STYLES */}
      <section className="flush">
        <div className="wrap">
          <div className="section-head">
            <div className="kicker">Styles</div>
            <h2>Find the look that fits your brand.</h2>
            <p>Filter by style to match the feel of your project.</p>
          </div>
          <div className="styles">
            {STYLES.map((s) => (
              <span className="style-pill" key={s}>
                {s}
              </span>
            ))}
          </div>
        </div>
      </section>

      {/* WORKFLOW */}
      <section id="workflow" className="flush">
        <div className="wrap">
          <div className="section-head">
            <div className="kicker">How it works</div>
            <h2>Browse, preview, insert, customize.</h2>
          </div>
          <div className="steps">
            {STEPS.map((step, i) => (
              <div className="card step" key={step.title}>
                <span className="num">Step {i + 1}</span>
                <h3>{step.title}</h3>
                <p>{step.text}</p>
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
            <h2 className="details-title">
              Start from sections, not a blank canvas.
            </h2>
            <p className="details-text">
              Mix and match sections across designs, then customize them to fit
              your brand. Data security information is available on the
              listing.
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
            <h2>Build complete pages faster.</h2>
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

/* All rules are scoped under .sb so nothing leaks into other pages.
   The site Navbar/Footer come from LandingLayout, so the page has none of its own. */
const CSS = `
@import url("https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600;700;800&display=swap");

.sb {
  --bg: #0b0d10;
  --bg-elev: #13161b;
  --surface: #1a1e25;
  --border: #262b34;
  --text: #e8ecf1;
  --muted: #9aa3b2;
  --indigo: #818cf8;
  --indigo-solid: #4f46e5;
  --indigo-dim: rgba(129, 140, 248, 0.16);
  --teal: #2dd4bf;
  --teal-dim: rgba(45, 212, 191, 0.14);
  --radius: 14px;
  --max: 1120px;

  position: relative;
  overflow-x: clip;
  font-family: "Inter", system-ui, -apple-system, "Segoe UI", sans-serif;
  background: var(--bg);
  color: var(--text);
  line-height: 1.6;
  -webkit-font-smoothing: antialiased;
}
.sb :focus-visible { outline: 2px solid var(--indigo); outline-offset: 3px; border-radius: 8px; }
.sb .wrap { max-width: var(--max); margin: 0 auto; padding: 0 24px; }

/* Buttons */
.sb .btn {
  display: inline-flex; align-items: center; justify-content: center; gap: 8px;
  padding: 14px 22px; border-radius: 10px;
  font-weight: 600; font-size: 15px; text-decoration: none; cursor: pointer;
  border: 1px solid transparent;
  transition: transform .15s ease, background .2s ease, border-color .2s ease;
}
.sb .btn:hover { transform: translateY(-1px); }
.sb .btn-primary { background: #2563eb; color: #fff; }
.sb .btn-primary:hover { background: #1d4ed8; }
.sb .btn-ghost { background: transparent; color: var(--text); border-color: var(--border); }
.sb .btn-ghost:hover { border-color: var(--indigo); }

/* Hero (top padding clears the fixed 72px site Navbar) */
.sb .hero { position: relative; padding: calc(72px + 56px) 0 72px; overflow: hidden; }
.sb .hero::before {
  content: ""; position: absolute; inset: -20% -10% auto -10%; height: 90%;
  background:
    radial-gradient(40% 50% at 15% 20%, rgba(79,70,229,0.24), transparent 70%),
    radial-gradient(40% 50% at 85% 10%, rgba(45,212,191,0.12), transparent 70%);
  pointer-events: none;
}
.sb .hero-grid { position: relative; display: grid; grid-template-columns: 1fr 1.05fr; gap: 56px; align-items: center; }
.sb .eyebrow {
  display: inline-flex; align-items: center; gap: 8px;
  padding: 6px 12px; border-radius: 999px;
  border: 1px solid var(--border); background: var(--bg-elev);
  font-size: 13px; color: var(--muted); margin-bottom: 22px;
}
.sb .eyebrow .dot { width: 7px; height: 7px; border-radius: 50%; background: var(--indigo); box-shadow: 0 0 10px var(--indigo); }
.sb h1 { font-size: clamp(42px, 5.6vw, 64px); line-height: 1.04; letter-spacing: -0.03em; font-weight: 800; }
.sb h1 .accent {
  background: linear-gradient(90deg, var(--indigo), var(--teal));
  -webkit-background-clip: text; background-clip: text; color: transparent;
}
.sb .lede { margin-top: 22px; font-size: 18px; color: var(--muted); max-width: 520px; }
.sb .meta { margin-top: 22px; display: flex; flex-wrap: wrap; gap: 18px; font-size: 14px; color: var(--muted); }
.sb .meta span { display: inline-flex; align-items: center; gap: 6px; }
.sb .cta-row { margin-top: 32px; display: flex; gap: 12px; flex-wrap: wrap; }
.sb .cta-row.center { justify-content: center; }
.sb .tags { margin-top: 26px; display: flex; gap: 8px; flex-wrap: wrap; }
.sb .tag {
  font-size: 12px; font-weight: 600; padding: 6px 10px; border-radius: 8px;
  background: var(--surface); border: 1px solid var(--border); color: var(--muted);
}

/* Hero preview: library */
.sb .preview {
  border-radius: 18px; border: 1px solid var(--border);
  background: var(--bg-elev);
  box-shadow: 0 30px 80px -20px rgba(0,0,0,0.6);
  overflow: hidden;
}
.sb .preview-head {
  display: flex; justify-content: space-between; align-items: center;
  padding: 12px 16px; border-bottom: 1px solid var(--border);
  font-size: 13px; color: var(--muted);
}
.sb .preview-head b { color: var(--text); font-weight: 600; }
.sb .search {
  margin: 14px 16px 10px; padding: 10px 12px; border-radius: 10px;
  background: var(--surface); border: 1px solid var(--border); font-size: 13px; color: var(--muted);
}
.sb .chips { display: flex; gap: 6px; flex-wrap: wrap; padding: 0 16px 12px; }
.sb .chip {
  font: inherit; font-size: 12px; font-weight: 600; padding: 5px 10px; border-radius: 999px;
  border: 1px solid var(--border); color: var(--muted); background: transparent; cursor: pointer;
  transition: color .15s ease, border-color .15s ease, background .15s ease;
}
.sb .chip:hover { border-color: rgba(129,140,248,.5); color: var(--text); }
.sb .chip.on { background: var(--indigo-dim); color: var(--indigo); border-color: rgba(129,140,248,.5); }
.sb .sections { display: grid; grid-template-columns: repeat(3, 1fr); gap: 8px; padding: 0 16px 16px; align-content: start; min-height: 168px; }
.sb .section-card {
  border-radius: 10px; background: var(--surface); border: 1px solid var(--border); overflow: hidden;
}
.sb .section-card .thumb { height: 60px; background: linear-gradient(160deg, #eef2ff, #e0e7ff); position: relative; }
.sb .section-card.dark .thumb { background: linear-gradient(160deg, #1e1b4b, #0f172a); }
.sb .section-card .meta2 { padding: 6px 8px; font-size: 11px; color: var(--muted); display: flex; justify-content: space-between; }
.sb .section-card .meta2 b { color: var(--text); font-weight: 600; }
.sb .new {
  position: absolute; left: 6px; top: 6px; font-size: 9px; font-weight: 700; padding: 2px 5px; border-radius: 4px;
  background: var(--indigo-solid); color: #fff;
}
.sb .preview-foot {
  display: flex; justify-content: space-between; align-items: center; gap: 10px;
  padding: 12px 16px; border-top: 1px solid var(--border); font-size: 12px; color: var(--muted);
}
.sb .preview-foot .go { padding: 8px 12px; border-radius: 8px; background: var(--indigo-solid); color: #fff; font-weight: 600; }

/* Sections */
.sb section { padding: 88px 0; scroll-margin-top: 72px; }
.sb section.flush { padding-top: 0; }
.sb .section-head { max-width: 640px; margin-bottom: 48px; }
.sb .kicker { color: var(--indigo); font-size: 13px; font-weight: 700; letter-spacing: .12em; text-transform: uppercase; }
.sb h2 { margin-top: 10px; font-size: clamp(30px, 3.6vw, 42px); letter-spacing: -0.02em; line-height: 1.12; font-weight: 800; }
.sb .section-head p { margin-top: 14px; color: var(--muted); font-size: 17px; }

.sb .grid-4 { display: grid; grid-template-columns: repeat(4, 1fr); gap: 18px; }
.sb .card {
  background: var(--surface); border: 1px solid var(--border);
  border-radius: var(--radius); padding: 26px;
  transition: border-color .2s ease, transform .2s ease;
}
.sb .card:hover { border-color: rgba(129,140,248,.5); transform: translateY(-3px); }
.sb .icon {
  width: 44px; height: 44px; border-radius: 12px;
  display: grid; place-items: center;
  background: var(--indigo-dim); color: var(--indigo); margin-bottom: 18px;
}
.sb .icon.teal { background: var(--teal-dim); color: var(--teal); }
.sb .icon svg { width: 22px; height: 22px; }
.sb .card h3 { font-size: 17px; font-weight: 700; margin-bottom: 8px; }
.sb .card p { color: var(--muted); font-size: 14.5px; }

/* Category chips */
.sb .cats { display: flex; gap: 10px; flex-wrap: wrap; }
.sb .cat {
  display: flex; align-items: center; gap: 8px; padding: 10px 14px; border-radius: 12px;
  background: var(--surface); border: 1px solid var(--border); font-size: 14px; font-weight: 600;
}
.sb .cat small { color: var(--muted); font-weight: 500; font-size: 12px; }

/* Styles */
.sb .styles { display: flex; gap: 10px; flex-wrap: wrap; }
.sb .style-pill {
  padding: 10px 16px; border-radius: 999px; background: var(--surface); border: 1px solid var(--border);
  font-size: 14px; font-weight: 600;
}

/* Steps */
.sb .steps { display: grid; grid-template-columns: repeat(4, 1fr); gap: 18px; }
.sb .step .num { font-size: 13px; font-weight: 700; color: var(--teal); letter-spacing: .08em; text-transform: uppercase; margin-bottom: 10px; display: block; }

/* Details */
.sb .split { display: grid; grid-template-columns: 1fr 1fr; gap: 56px; align-items: start; }
.sb .details-title { margin-top: 10px; margin-bottom: 20px; }
.sb .details-text { color: var(--muted); font-size: 16px; }
.sb .spec { border: 1px solid var(--border); border-radius: var(--radius); background: var(--surface); overflow: hidden; }
.sb .spec-row {
  display: flex; justify-content: space-between; gap: 16px;
  padding: 16px 22px; border-bottom: 1px solid var(--border); font-size: 15px;
}
.sb .spec-row:last-child { border-bottom: 0; }
.sb .spec-row span:first-child { color: var(--muted); }
.sb .spec-row span:last-child { font-weight: 600; text-align: right; }

/* CTA */
.sb .cta {
  position: relative; overflow: hidden;
  border: 1px solid var(--border); border-radius: 22px;
  padding: 64px 40px; text-align: center; background: var(--bg-elev);
}
.sb .cta::before {
  content: ""; position: absolute; inset: 0;
  background: radial-gradient(60% 80% at 50% 0%, rgba(79,70,229,.24), transparent 70%);
  pointer-events: none;
}
.sb .cta > * { position: relative; }
.sb .cta h2 { margin-top: 12px; }
.sb .cta p { color: var(--muted); margin: 14px auto 28px; max-width: 520px; font-size: 17px; }
.sb .cta .cta-row { margin-top: 0; }

/* Responsive */
@media (max-width: 960px) {
  .sb .hero-grid, .sb .split { grid-template-columns: 1fr; gap: 40px; }
  .sb .grid-4, .sb .steps { grid-template-columns: repeat(2, 1fr); }
}
@media (max-width: 600px) {
  .sb .wrap { padding: 0 18px; }
  .sb .hero { padding: calc(72px + 32px) 0 48px; }
  .sb section { padding: 64px 0; }
  .sb .grid-4, .sb .steps, .sb .sections { grid-template-columns: 1fr; }
  .sb .cta { padding: 44px 22px; }
}
@media (prefers-reduced-motion: reduce) {
  .sb * { transition: none !important; }
}
`;
