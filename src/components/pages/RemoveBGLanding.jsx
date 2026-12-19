import React, { useEffect, useState } from "react";

// Replace with the RemoveBG Figma Community plugin URL when it is published.
const PLUGIN_URL =
  "https://www.figma.com/community/plugin/1643987146382893434/zerobg-background-remover-and-ai-image-editor";

const RATIOS = [
  { value: "1/1", label: "1:1 Square" },
  { value: "4/5", label: "4:5 Portrait" },
  { value: "16/9", label: "16:9 Landscape" },
  { value: "9/16", label: "9:16 Story" },
  { value: "3/4", label: "3:4 Portrait" },
];

const USE_CASES = [
  "Product shots",
  "Team pages",
  "Ad creatives",
  "Thumbnails",
  "Mockups",
  "Marketplace listings",
];

const STEPS = [
  {
    title: "Select your image",
    text: "Pick any image layer or fill on your canvas.",
  },
  {
    title: "Run RemoveBG",
    text: "Open the plugin from Resources and hit remove. The AI does the tracing.",
  },
  {
    title: "Refine and place",
    text: "Crop, rotate or flip if needed, then drop the cutout back into your design.",
  },
];

const FORMATS = [
  { name: "PNG", note: "Transparent, lossless" },
  { name: "JPG", note: "Small, universal" },
  { name: "WebP", note: "Fast on the web" },
];

const FAQS = [
  {
    q: "Do I need an account outside Figma?",
    a: "No. Install the plugin from Figma Community and run it from any file.",
  },
  {
    q: "What kinds of images work best?",
    a: "Portraits, products and objects with a clear subject give the cleanest edges. Busy scenes may need a quick touch-up after removal.",
  },
  {
    q: "Does it reduce image quality?",
    a: "No. Results keep their original resolution.",
  },
  { q: "Which formats can I export?", a: "PNG, JPG and WebP." },
  {
    q: "Is my work kept private?",
    a: "Yes. RemoveBG is built to keep your images yours.",
  },
];

const LogoMark = ({ size = 26 }) => (
  <svg width={size} height={size} viewBox="0 0 26 26" aria-hidden="true">
    <path d="M2 13 22 3l-5 10 5 10z" fill="#2dd4bf" />
    <path d="M2 13 17 13 22 23z" fill="#0e8f86" />
  </svg>
);

export default function RemoveBGLanding() {
  const [pos, setPos] = useState(50);
  const [ratio, setRatio] = useState("1/1");

  useEffect(() => {
    document.title =
      "RemoveBG for Figma | Remove backgrounds without leaving your canvas";
    let meta = document.querySelector('meta[name="description"]');
    if (!meta) {
      meta = document.createElement("meta");
      meta.name = "description";
      document.head.appendChild(meta);
    }
    meta.content =
      "RemoveBG is an AI background remover and image editor built for Figma. Remove, crop and export in seconds, privately.";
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
    <div className="rbg">
      <style>{CSS}</style>

      {/* HERO */}
      <section className="hero">
        <div className="hero-copy">
          <p className="badge">
            <span className="dot" />
            Figma plugin by Explified
          </p>
          <h1>
            Remove backgrounds
            <br />
            <span className="dim">without leaving Figma.</span>
          </h1>
          <p className="lead">
            Select an image, run the plugin, get a clean cutout. No tracing
            paths, no round trips to another editor, no quality loss.
          </p>
          <div className="cta-row">
            <a
              className="btn"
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
          <ul className="proof">
            <li>
              <strong>3.8k</strong> designers using it
            </li>
            <li>
              <strong>PNG, JPG, WebP</strong> export
            </li>
            <li>
              <strong>Private</strong> by design
            </li>
          </ul>
        </div>

        <div className="compare" style={{ "--p": `${pos}%` }}>
          {/* AFTER (base layer): transparent checkerboard */}
          <svg
            className="layer"
            viewBox="0 0 480 520"
            preserveAspectRatio="xMidYMid slice"
            role="img"
            aria-label="Portrait with background removed"
          >
            <defs>
              <pattern
                id="rbg-chk"
                width="24"
                height="24"
                patternUnits="userSpaceOnUse"
              >
                <rect width="24" height="24" fill="#16282a" />
                <rect width="12" height="12" fill="#1d3436" />
                <rect x="12" y="12" width="12" height="12" fill="#1d3436" />
              </pattern>
              <g id="rbg-person">
                <path
                  d="M70 520c8-110 60-150 170-150s162 40 170 150z"
                  fill="#e9eef0"
                />
                <path d="M205 370l35 62 35-62z" fill="#c9a089" />
                <rect
                  x="218"
                  y="330"
                  width="44"
                  height="52"
                  rx="16"
                  fill="#c9a089"
                />
                <ellipse cx="240" cy="270" rx="58" ry="70" fill="#d6ad94" />
                <path
                  d="M176 268c-8-80 40-118 92-108 52 10 62 70 46 130-6-40-22-60-52-66-34-6-70 2-86 44z"
                  fill="#2a1a16"
                />
                <path
                  d="M176 262c-24 40-20 120 8 150-24-40-20-110-8-150zM304 262c26 44 22 120-8 152 28-36 30-112 8-152z"
                  fill="#2a1a16"
                />
              </g>
            </defs>
            <rect width="480" height="520" fill="url(#rbg-chk)" />
            <use href="#rbg-person" />
          </svg>

          {/* BEFORE (top layer, clipped) */}
          <svg
            className="layer before"
            viewBox="0 0 480 520"
            preserveAspectRatio="xMidYMid slice"
            aria-hidden="true"
          >
            <defs>
              <linearGradient id="rbg-sky" x1="0" y1="0" x2="0" y2="1">
                <stop offset="0" stopColor="#3b2a6b" />
                <stop offset=".45" stopColor="#e0617a" />
                <stop offset=".75" stopColor="#f7a65a" />
                <stop offset="1" stopColor="#2b5c7a" />
              </linearGradient>
            </defs>
            <rect width="480" height="520" fill="url(#rbg-sky)" />
            <circle cx="380" cy="230" r="46" fill="#ffd59a" opacity=".85" />
            <path
              d="M0 360l90-120 70 80 80-140 110 150 60-60 70 90v160H0z"
              fill="#1d3b57"
            />
            <path
              d="M0 420l120-70 100 60 120-80 140 90v100H0z"
              fill="#12293f"
            />
            <use href="#rbg-person" />
          </svg>

          <span className="tag tag-l">Before</span>
          <span className="tag tag-r">After</span>
          <div className="handle" aria-hidden="true">
            <span />
          </div>
          <input
            type="range"
            min="0"
            max="100"
            value={pos}
            onChange={(e) => setPos(Number(e.target.value))}
            aria-label="Drag to compare before and after"
          />
        </div>
      </section>

      {/* USE CASES */}
      <section className="logos" aria-label="Where designers use it">
        <p>Cutouts for the work you already do in Figma</p>
        <ul>
          {USE_CASES.map((item) => (
            <li key={item}>{item}</li>
          ))}
        </ul>
      </section>

      {/* FEATURES */}
      <section className="section" id="features">
        <div className="section-head">
          <h2>
            Everything a cutout needs.
            <br />
            <span className="dim">Nothing that slows you down.</span>
          </h2>
        </div>

        <div className="bento">
          <article className="tile t-wide">
            <h3>One click, clean edges</h3>
            <p>
              AI detects the subject and removes the background in seconds,
              hair and soft edges included. You stay on the frame you were
              working on.
            </p>
            <div className="meter" aria-hidden="true">
              <span />
            </div>
            <small>Typical run: a few seconds</small>
          </article>

          <article className="tile">
            <h3>Private by default</h3>
            <p>
              Your images are for your project only. Nothing to sign up for,
              nothing to share.
            </p>
          </article>

          <article className="tile t-tall" id="crop">
            <h3>Crop to any ratio</h3>
            <p>Resize right after the cutout, or set a custom size.</p>
            <div className="ratios" role="group" aria-label="Aspect ratio presets">
              {RATIOS.map((r) => (
                <button
                  key={r.value}
                  type="button"
                  className={`chip${ratio === r.value ? " is-on" : ""}`}
                  aria-pressed={ratio === r.value}
                  onClick={() => setRatio(r.value)}
                >
                  {r.label}
                </button>
              ))}
            </div>
            <div className="frame-wrap">
              <div className="frame" style={{ aspectRatio: ratio }}>
                <span>{ratio.replace("/", ":")}</span>
              </div>
            </div>
          </article>

          <article className="tile">
            <h3>No quality loss</h3>
            <p>
              Full-resolution results, so the cutout holds up on a billboard or
              a favicon.
            </p>
          </article>

          <article className="tile t-wide">
            <h3>Batch ready</h3>
            <p>
              Select several images and process them in one pass. Rotate, flip
              and reset without leaving the plugin.
            </p>
            <div className="stack" aria-hidden="true">
              <i />
              <i />
              <i />
              <i />
              <i />
            </div>
          </article>
        </div>
      </section>

      {/* STEPS */}
      <section className="section steps" id="how">
        <div className="section-head">
          <h2>Three steps, all inside Figma.</h2>
        </div>
        <ol>
          {STEPS.map((step, i) => (
            <li key={step.title}>
              <span className="n">{i + 1}</span>
              <div>
                <h3>{step.title}</h3>
                <p>{step.text}</p>
              </div>
            </li>
          ))}
        </ol>
      </section>

      {/* EXPORT */}
      <section className="section" id="export">
        <div className="export-card">
          <div>
            <h2>Export the way your project needs it.</h2>
            <p className="lead">
              Transparent PNG for layering, JPG for lightweight delivery, WebP
              for the web. Same quality, your pick.
            </p>
          </div>
          <div className="formats">
            {FORMATS.map((f) => (
              <div key={f.name}>
                <b>{f.name}</b>
                <span>{f.note}</span>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* FAQ */}
      <section className="section" id="faq">
        <div className="section-head">
          <h2>Questions designers ask</h2>
        </div>
        <div className="faq-list">
          {FAQS.map((item, i) => (
            <details key={item.q} open={i === 0}>
              <summary>{item.q}</summary>
              <p>{item.a}</p>
            </details>
          ))}
        </div>
      </section>

      {/* FINAL CTA */}
      <section className="final">
        <h2>
          Your next cutout is
          <br />
          <span className="dim">a few seconds away.</span>
        </h2>
        <a
          className="btn btn-lg"
          href={PLUGIN_URL}
          target="_blank"
          rel="noopener noreferrer"
        >
          Open in Figma
        </a>
        <p className="made-by">
          <LogoMark size={20} />
          <span>A plugin by Explified.</span>
        </p>
      </section>
    </div>
  );
}

/* All rules are scoped under .rbg so nothing leaks into other pages.
   The site Navbar/Footer come from LandingLayout, so the page has none of its own. */
const CSS = `
@import url("https://fonts.googleapis.com/css2?family=Bricolage+Grotesque:opsz,wght@12..96,500;12..96,700;12..96,800&family=DM+Sans:wght@400;500;700&display=swap");

.rbg {
  --bg: #061112;
  --surface: #0c1d1f;
  --surface-2: #112628;
  --line: #1c3639;
  --text: #e9f5f4;
  --muted: #8ba5a4;
  --dim: #4f6a6e;
  --teal: #2dd4bf;
  --teal-deep: #0e8f86;
  --radius: 18px;
  --head: "Bricolage Grotesque", "Segoe UI", system-ui, sans-serif;
  --body: "DM Sans", "Segoe UI", system-ui, sans-serif;

  position: relative;
  overflow-x: clip;
  background:
    radial-gradient(900px 500px at 15% -5%, rgba(45, 212, 191, .10), transparent 60%),
    radial-gradient(700px 400px at 95% 20%, rgba(14, 143, 134, .10), transparent 60%),
    var(--bg);
  color: var(--text);
  font-family: var(--body);
  line-height: 1.6;
  -webkit-font-smoothing: antialiased;
}
.rbg :focus-visible { outline: 2px solid var(--teal); outline-offset: 3px; border-radius: 8px; }

.rbg h1, .rbg h2, .rbg h3 { font-family: var(--head); line-height: 1.05; letter-spacing: -.02em; }
.rbg h1 { font-size: clamp(2.6rem, 6vw, 4.6rem); font-weight: 800; }
.rbg h2 { font-size: clamp(2rem, 4.2vw, 3.2rem); font-weight: 800; }
.rbg h3 { font-size: 1.25rem; font-weight: 700; letter-spacing: -.01em; }
.rbg .dim { color: var(--dim); }
.rbg .lead { color: var(--muted); font-size: 1.1rem; max-width: 52ch; }

/* Buttons */
.rbg .btn {
  display: inline-flex; align-items: center; justify-content: center;
  padding: .85rem 1.5rem; border-radius: 999px; border: 1px solid transparent;
  background: var(--teal); color: #03201d; font-weight: 700; font-size: 1rem;
  box-shadow: 0 0 32px rgba(45, 212, 191, .28);
  transition: transform .15s ease, box-shadow .15s ease;
}
.rbg .btn:hover { transform: translateY(-2px); box-shadow: 0 0 44px rgba(45, 212, 191, .42); }
.rbg .btn-ghost { background: transparent; color: var(--text); border-color: var(--line); box-shadow: none; }
.rbg .btn-ghost:hover { border-color: var(--teal); box-shadow: none; }
.rbg .btn-lg { padding: 1.05rem 2.1rem; font-size: 1.1rem; }

/* Hero (top padding clears the fixed 72px site Navbar) */
.rbg .hero {
  display: grid; grid-template-columns: 1.05fr .95fr; gap: clamp(2rem, 5vw, 4.5rem); align-items: center;
  max-width: 1240px; margin: 0 auto;
  padding: calc(72px + clamp(2rem, 5vw, 4rem)) clamp(1.1rem, 4vw, 3rem) clamp(3rem, 7vw, 6rem);
}
.rbg .badge {
  display: inline-flex; align-items: center; gap: .55rem;
  padding: .35rem .9rem; border: 1px solid var(--line); border-radius: 999px;
  color: var(--muted); font-size: .88rem; margin-bottom: 1.4rem; background: rgba(12, 29, 31, .6);
}
.rbg .dot { width: 7px; height: 7px; border-radius: 50%; background: var(--teal); box-shadow: 0 0 10px var(--teal); }
.rbg .hero .lead { margin: 1.5rem 0 2rem; }
.rbg .cta-row { display: flex; flex-wrap: wrap; gap: .8rem; }
.rbg .proof { display: flex; flex-wrap: wrap; gap: .6rem 2rem; margin-top: 2.4rem; color: var(--muted); font-size: .92rem; list-style: none; padding: 0; }
.rbg .proof strong { color: var(--text); font-weight: 700; }

/* Before/after slider */
.rbg .compare {
  position: relative; aspect-ratio: 480 / 520; width: 100%; max-width: 520px; justify-self: end;
  border-radius: 24px; overflow: hidden; border: 1px solid var(--line);
  box-shadow: 0 30px 80px rgba(0, 0, 0, .5), 0 0 0 8px rgba(45, 212, 191, .04);
  touch-action: pan-y;
}
.rbg .layer { position: absolute; inset: 0; width: 100%; height: 100%; display: block; }
.rbg .layer.before { clip-path: inset(0 calc(100% - var(--p)) 0 0); }
.rbg .handle {
  position: absolute; top: 0; bottom: 0; left: var(--p); width: 2px; background: var(--teal);
  transform: translateX(-1px); pointer-events: none;
}
.rbg .handle span {
  position: absolute; top: 50%; left: 50%; width: 44px; height: 44px; transform: translate(-50%, -50%);
  border-radius: 50%; background: var(--teal); box-shadow: 0 0 0 6px rgba(45, 212, 191, .25);
}
.rbg .handle span::before, .rbg .handle span::after {
  content: ""; position: absolute; top: 50%; width: 8px; height: 8px; border: solid #03201d; border-width: 0 0 2px 2px;
}
.rbg .handle span::before { left: 11px; transform: translateY(-50%) rotate(45deg); }
.rbg .handle span::after { right: 11px; transform: translateY(-50%) rotate(-135deg); }
.rbg .compare input {
  position: absolute; inset: 0; width: 100%; height: 100%; opacity: 0; cursor: ew-resize; margin: 0;
}
.rbg .compare:focus-within { box-shadow: 0 0 0 3px var(--teal), 0 30px 80px rgba(0, 0, 0, .5); }
.rbg .tag {
  position: absolute; top: 14px; padding: .2rem .7rem; border-radius: 8px; font-size: .78rem; font-weight: 700;
  background: rgba(3, 12, 13, .85); color: var(--text); pointer-events: none;
}
.rbg .tag-l { left: 14px; }
.rbg .tag-r { right: 14px; }

/* Use-case strip */
.rbg .logos { max-width: 1240px; margin: 0 auto; padding: 1rem clamp(1.1rem, 4vw, 3rem) 2rem; text-align: center; }
.rbg .logos p { color: var(--dim); font-size: .92rem; margin-bottom: 1rem; }
.rbg .logos ul { display: flex; flex-wrap: wrap; justify-content: center; gap: .6rem 2.2rem; color: var(--muted); font-family: var(--head); font-weight: 700; font-size: 1.15rem; list-style: none; padding: 0; }
.rbg .logos li { opacity: .75; }

/* Sections */
.rbg .section { max-width: 1240px; margin: 0 auto; padding: clamp(3.5rem, 8vw, 6.5rem) clamp(1.1rem, 4vw, 3rem); scroll-margin-top: 72px; }
.rbg .section-head { margin-bottom: 2.8rem; max-width: 760px; }

/* Bento features */
.rbg .bento { display: grid; grid-template-columns: repeat(3, 1fr); gap: 1rem; }
.rbg .tile {
  background: linear-gradient(180deg, var(--surface), rgba(12, 29, 31, .55));
  border: 1px solid var(--line); border-radius: var(--radius); padding: 1.7rem;
  display: flex; flex-direction: column; gap: .7rem;
}
.rbg .tile p { color: var(--muted); font-size: .98rem; }
.rbg .t-wide { grid-column: span 2; }
.rbg .t-tall { grid-row: span 2; }
.rbg .tile:first-child { background: radial-gradient(420px 220px at 100% 100%, rgba(45, 212, 191, .16), transparent 70%), var(--surface); }
.rbg .meter { height: 8px; border-radius: 99px; background: var(--surface-2); overflow: hidden; margin-top: auto; }
.rbg .meter span { display: block; width: 72%; height: 100%; border-radius: inherit; background: linear-gradient(90deg, var(--teal-deep), var(--teal)); animation: rbg-fill 2.4s ease-in-out infinite alternate; }
@keyframes rbg-fill { from { width: 18%; } to { width: 96%; } }
.rbg .tile small { color: var(--dim); }

.rbg .ratios { display: flex; flex-wrap: wrap; gap: .45rem; margin-top: .6rem; }
.rbg .chip {
  font: inherit; font-size: .84rem; color: var(--muted); background: transparent; cursor: pointer;
  border: 1px solid var(--line); border-radius: 999px; padding: .3rem .8rem; transition: all .15s ease;
}
.rbg .chip:hover { border-color: var(--teal); color: var(--text); }
.rbg .chip.is-on { background: var(--teal); border-color: var(--teal); color: #03201d; font-weight: 700; }
.rbg .frame-wrap { flex: 1; display: grid; place-items: center; min-height: 190px; margin-top: .8rem; }
.rbg .frame {
  height: 170px; max-width: 100%; aspect-ratio: 1 / 1; display: grid; place-items: center;
  border: 1.5px dashed var(--teal); border-radius: 10px; color: var(--teal); font-weight: 700;
  background: repeating-conic-gradient(#16282a 0 25%, #1d3436 0 50%) 0 0 / 20px 20px;
  transition: aspect-ratio .25s ease;
}
.rbg .frame span { background: var(--bg); padding: .1rem .6rem; border-radius: 8px; }

.rbg .stack { display: flex; margin-top: auto; padding-top: .8rem; }
.rbg .stack i {
  width: 54px; height: 54px; border-radius: 12px; border: 2px solid var(--surface); margin-right: -14px;
  background: repeating-conic-gradient(#16282a 0 25%, #234246 0 50%) 0 0 / 14px 14px;
  box-shadow: 0 0 0 1px var(--line);
}
.rbg .stack i:nth-child(odd) { transform: translateY(-6px); }

/* Steps */
.rbg .steps ol { display: grid; grid-template-columns: repeat(3, 1fr); gap: 2.4rem; list-style: none; padding: 0; }
.rbg .steps li { display: flex; gap: 1.1rem; align-items: flex-start; }
.rbg .steps li p { color: var(--muted); margin-top: .4rem; }
.rbg .n {
  flex: none; width: 44px; height: 44px; border-radius: 50%; display: grid; place-items: center;
  border: 1px solid var(--teal); color: var(--teal); font-family: var(--head); font-weight: 800;
  background: rgba(45, 212, 191, .08);
}

/* Export */
.rbg .export-card {
  display: grid; grid-template-columns: 1.2fr 1fr; gap: 2.5rem; align-items: center;
  padding: clamp(1.8rem, 4vw, 3.2rem); border-radius: 28px; border: 1px solid var(--line);
  background:
    radial-gradient(500px 260px at 0% 0%, rgba(45, 212, 191, .14), transparent 70%),
    var(--surface);
}
.rbg .export-card .lead { margin-top: 1rem; }
.rbg .formats { display: grid; gap: .7rem; }
.rbg .formats div {
  display: flex; justify-content: space-between; align-items: center; gap: 1rem;
  padding: 1rem 1.3rem; border: 1px solid var(--line); border-radius: 14px; background: rgba(6, 17, 18, .55);
}
.rbg .formats b { font-family: var(--head); font-size: 1.3rem; color: var(--teal); }
.rbg .formats span { color: var(--muted); font-size: .92rem; }

/* FAQ */
.rbg .faq-list { max-width: 820px; border-top: 1px solid var(--line); }
.rbg details { border-bottom: 1px solid var(--line); padding: 1.15rem 0; }
.rbg summary {
  cursor: pointer; list-style: none; display: flex; justify-content: space-between; align-items: center; gap: 1rem;
  font-family: var(--head); font-weight: 700; font-size: 1.15rem;
}
.rbg summary::-webkit-details-marker { display: none; }
.rbg summary::after { content: "+"; color: var(--teal); font-size: 1.5rem; transition: transform .2s ease; }
.rbg details[open] summary::after { transform: rotate(45deg); }
.rbg details p { color: var(--muted); margin-top: .7rem; max-width: 62ch; }

/* Final CTA */
.rbg .final {
  text-align: center; padding: clamp(4rem, 9vw, 7rem) 1.2rem; display: grid; justify-items: center; gap: 2.2rem;
  background: radial-gradient(600px 300px at 50% 100%, rgba(45, 212, 191, .16), transparent 70%);
}
.rbg .made-by { display: inline-flex; align-items: center; gap: .55rem; color: var(--muted); font-size: .92rem; }

/* Responsive */
@media (max-width: 960px) {
  .rbg .hero { grid-template-columns: 1fr; }
  .rbg .compare { justify-self: center; }
  .rbg .bento { grid-template-columns: 1fr 1fr; }
  .rbg .t-wide { grid-column: span 2; }
  .rbg .t-tall { grid-row: auto; grid-column: span 2; }
  .rbg .steps ol { grid-template-columns: 1fr; }
  .rbg .export-card { grid-template-columns: 1fr; }
}
@media (max-width: 640px) {
  .rbg .bento { grid-template-columns: 1fr; }
  .rbg .t-wide, .rbg .t-tall { grid-column: auto; }
  .rbg .proof { gap: .4rem 1.4rem; }
}
@media (prefers-reduced-motion: reduce) {
  .rbg .meter span { animation: none; width: 72%; }
  .rbg .btn, .rbg .frame { transition: none; }
}
`;
