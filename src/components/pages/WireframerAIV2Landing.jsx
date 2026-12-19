import React, { useCallback, useEffect, useRef, useState } from "react";

const PLUGIN_URL =
  "https://www.figma.com/community/plugin/1607779209963334185/wireframer-ai";

const PROMPT =
  "A SaaS analytics dashboard with a sidebar, KPI cards, a revenue trend chart and a recent customers table";

const MARQUEE_ITEMS = [
  "Dashboards",
  "Landing pages",
  "Checkout flows",
  "Mobile apps",
  "Settings screens",
  "Onboarding",
  "Pricing pages",
  "Admin panels",
];

const STYLE_OPTIONS = [
  { label: "Minimal", value: "" },
  { label: "Corporate", value: "corp" },
  { label: "Playful", value: "play" },
];

const PLATFORM_OPTIONS = [
  { label: "Desktop", value: "" },
  { label: "Mobile", value: "mobile" },
];

const STEPS = [
  {
    title: "Describe the screen",
    text: "Type your idea in plain language and include the parts you need.",
  },
  {
    title: "Choose the settings",
    text: "Pick a style, a platform and how detailed the wireframe should be.",
  },
  {
    title: "Generate and refine",
    text: "The layout lands on your canvas. Edit it like anything else you design.",
  },
];

const STATS = [
  { n: 468, label: "Designers using it" },
  { n: 3, label: "Visual styles" },
  { n: 2, label: "Platforms" },
  { n: 2, label: "Fidelity levels" },
];

const FAQS = [
  {
    q: "Is the result a finished design?",
    a: "No, it is a strong starting point. Wireframes are meant to be reviewed and adjusted, which is why everything arrives as editable Figma layers.",
  },
  {
    q: "Can I choose the style and platform?",
    a: "Yes. Pick Minimal, Corporate or Playful, and Desktop or Mobile, before you generate.",
  },
  {
    q: "What does fidelity change?",
    a: "Low fidelity gives a simple structure to react to. High fidelity produces a more detailed layout.",
  },
  {
    q: "Can I edit what it generates?",
    a: "Yes. Edit directly in Figma, the same as any layer you drew yourself.",
  },
];

const prefersReducedMotion = () =>
  typeof window !== "undefined" &&
  window.matchMedia("(prefers-reduced-motion: reduce)").matches;

/* Counts up once when scrolled into view */
function CountUp({ to }) {
  const ref = useRef(null);
  const [val, setVal] = useState(0);

  useEffect(() => {
    const el = ref.current;
    if (!el) return undefined;
    let raf = 0;
    const io = new IntersectionObserver(
      (entries) => {
        if (!entries[0].isIntersecting) return;
        io.disconnect();
        if (prefersReducedMotion()) {
          setVal(to);
          return;
        }
        const start = performance.now();
        const tick = (t) => {
          const k = Math.min((t - start) / 1100, 1);
          setVal(Math.round(to * (1 - Math.pow(1 - k, 3))));
          if (k < 1) raf = requestAnimationFrame(tick);
        };
        raf = requestAnimationFrame(tick);
      },
      { threshold: 0.6 },
    );
    io.observe(el);
    return () => {
      io.disconnect();
      cancelAnimationFrame(raf);
    };
  }, [to]);

  return <b ref={ref}>{val}</b>;
}

export default function WireframerAIV2Landing() {
  const [typed, setTyped] = useState("");
  const [built, setBuilt] = useState(false);
  const [styleV, setStyleV] = useState("");
  const [platV, setPlatV] = useState("");

  const stageRef = useRef(null);
  const typeTimer = useRef(null);
  const buildTimer = useRef(null);
  const rafRef = useRef(0);

  useEffect(() => {
    document.title =
      "Wireframer AI for Figma | Turn ideas into wireframes in seconds";
    let meta = document.querySelector('meta[name="description"]');
    if (!meta) {
      meta = document.createElement("meta");
      meta.name = "description";
      document.head.appendChild(meta);
    }
    meta.content =
      "Describe a screen, get a complete wireframe on your Figma canvas. Choose style, platform and fidelity, then edit like any other design.";
    return () => {
      document.title = "Explified";
    };
  }, []);

  // Re-trigger the build-in animation: drop the "in" state, then restore it
  const build = useCallback(() => {
    setBuilt(false);
    cancelAnimationFrame(rafRef.current);
    rafRef.current = requestAnimationFrame(() => {
      rafRef.current = requestAnimationFrame(() => setBuilt(true));
    });
  }, []);

  const run = useCallback(() => {
    clearInterval(typeTimer.current);
    clearTimeout(buildTimer.current);
    setTyped("");
    if (prefersReducedMotion()) {
      setTyped(PROMPT);
      setBuilt(true);
      return;
    }
    setBuilt(false);
    let i = 0;
    typeTimer.current = setInterval(() => {
      i += 1;
      setTyped(PROMPT.slice(0, i));
      if (i >= PROMPT.length) {
        clearInterval(typeTimer.current);
        buildTimer.current = setTimeout(build, 500);
      }
    }, 22);
  }, [build]);

  // Start the hero demo once it is visible
  useEffect(() => {
    const stage = stageRef.current;
    if (!stage) return undefined;
    const io = new IntersectionObserver(
      (entries) => {
        if (entries[0].isIntersecting) {
          io.disconnect();
          run();
        }
      },
      { threshold: 0.3 },
    );
    io.observe(stage);
    return () => {
      io.disconnect();
      clearInterval(typeTimer.current);
      clearTimeout(buildTimer.current);
      cancelAnimationFrame(rafRef.current);
    };
  }, [run]);

  const onGenerate = () => {
    clearInterval(typeTimer.current);
    clearTimeout(buildTimer.current);
    setTyped(PROMPT);
    build();
  };

  const pickStyle = (value) => {
    setStyleV(value);
    setBuilt(true);
  };
  const pickPlatform = (value) => {
    setPlatV(value);
    setBuilt(true);
  };

  const spotlight = (e) => {
    const t = e.currentTarget;
    const r = t.getBoundingClientRect();
    t.style.setProperty("--mx", `${e.clientX - r.left}px`);
    t.style.setProperty("--my", `${e.clientY - r.top}px`);
  };

  // Smooth in-page jumps that respect reduced-motion
  const jumpTo = (id) => (e) => {
    const el = document.getElementById(id);
    if (!el) return;
    e.preventDefault();
    el.scrollIntoView({
      behavior: prefersReducedMotion() ? "auto" : "smooth",
      block: "start",
    });
  };

  const appClass = ["app", built ? "in" : "", styleV, platV]
    .filter(Boolean)
    .join(" ");

  return (
    <div className="wf">
      <style>{CSS}</style>

      <div className="bg" aria-hidden="true">
        <div className="orb o1" />
        <div className="orb o2" />
      </div>

      {/* HERO */}
      <section className="hero">
        <p className="badge">
          <b>New</b>AI-powered plugin by Explified
        </p>
        <h1>
          Turn ideas into
          <br />
          <span className="grad">wireframes in seconds.</span>
        </h1>
        <p className="lead">
          Describe the screen you have in mind. Wireframer AI builds the
          complete layout on your Figma canvas, ready to edit like any other
          design.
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
          <li>468 users</li>
          <li>Desktop and mobile</li>
          <li>Editable Figma layers</li>
        </ul>

        <div className="stage" ref={stageRef} aria-label="Live demo of Wireframer AI">
          <div className="bar">
            <i />
            <i />
            <i />
            <span>Figma — Wireframer AI</span>
          </div>
          <div className="work">
            <div className="panel">
              <h4>Wireframer AI</h4>
              <div>
                <div className="lbl">Your idea</div>
                <div className="field">{typed}</div>
              </div>
              <div>
                <div className="lbl">Visual style</div>
                <div className="chips" role="group" aria-label="Visual style">
                  {STYLE_OPTIONS.map((o) => (
                    <button
                      key={o.label}
                      type="button"
                      className={`chip${styleV === o.value ? " on" : ""}`}
                      aria-pressed={styleV === o.value}
                      onClick={() => pickStyle(o.value)}
                    >
                      {o.label}
                    </button>
                  ))}
                </div>
              </div>
              <div>
                <div className="lbl">Platform</div>
                <div className="chips" role="group" aria-label="Platform">
                  {PLATFORM_OPTIONS.map((o) => (
                    <button
                      key={o.label}
                      type="button"
                      className={`chip${platV === o.value ? " on" : ""}`}
                      aria-pressed={platV === o.value}
                      onClick={() => pickPlatform(o.value)}
                    >
                      {o.label}
                    </button>
                  ))}
                </div>
              </div>
              <button type="button" className="btn gen" onClick={onGenerate}>
                ✦ Generate wireframe
              </button>
            </div>

            <div className="canvas">
              <span className="float f1">From prompt</span>
              <span className="float f2">To complete UI</span>
              <div className={appClass}>
                <div className="top">
                  <i />
                  <i />
                </div>
                <div className="side">
                  <i />
                  <i />
                  <i />
                  <i />
                  <i />
                </div>
                <div className="main">
                  <div className="kpis">
                    {[0, 1, 2].map((k) => (
                      <div key={k}>
                        <i />
                        <b />
                      </div>
                    ))}
                  </div>
                  <div className="chart">
                    <svg
                      viewBox="0 0 400 84"
                      preserveAspectRatio="none"
                      aria-hidden="true"
                    >
                      <path d="M0 70 C40 62 60 40 100 48 S160 66 200 40 S270 18 320 26 S380 8 400 6" />
                    </svg>
                  </div>
                  <div className="rows">
                    {[0, 1, 2].map((k) => (
                      <div key={k}>
                        <em />
                        <i />
                        <s />
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* MARQUEE */}
      <div className="marq" aria-hidden="true">
        <div className="track">
          {MARQUEE_ITEMS.concat(MARQUEE_ITEMS).map((t, i) => (
            <span key={`${t}-${i}`}>{t}</span>
          ))}
        </div>
      </div>

      {/* FEATURES */}
      <section className="section" id="features">
        <div className="head">
          <h2>
            From one sentence
            <br />
            <span className="dim">to a full layout.</span>
          </h2>
        </div>
        <div className="bento">
          <article className="tile s4" onPointerMove={spotlight}>
            <h3>Describe it. Get a complete UI.</h3>
            <p>
              Write what the screen needs: the sections, the content, the goal.
              The AI returns a full layout, not a blank frame with a single box
              in it.
            </p>
            <div className="promptbox">
              Settings for CRM, with profile card and notification toggles
            </div>
          </article>
          <article className="tile s2" onPointerMove={spotlight}>
            <h3>Pick a look</h3>
            <p>From restrained to playful, set the style before you generate.</p>
            <div className="mini">
              <span className="on">Minimal</span>
              <span>Corporate</span>
              <span>Playful</span>
            </div>
          </article>
          <article className="tile s2" onPointerMove={spotlight}>
            <h3>Desktop or mobile</h3>
            <p>Design for the right screen from the first draft.</p>
            <div className="mini">
              <span className="on">Desktop</span>
              <span>Mobile</span>
            </div>
          </article>
          <article className="tile s2" onPointerMove={spotlight}>
            <h3>Low or high fidelity</h3>
            <p>Quick structure to react to, or a layout closer to finished.</p>
            <div className="mini">
              <span>Low</span>
              <span className="on">High</span>
            </div>
          </article>
          <article className="tile s2" onPointerMove={spotlight}>
            <h3>Edit directly in Figma</h3>
            <p>Output is regular layers. Move, rename, restyle.</p>
            <div className="layers">
              <div>
                <b />
                Dashboard
              </div>
              <div>
                <b />
                KPI cards
              </div>
              <div>
                <b />
                Revenue chart
              </div>
            </div>
          </article>
        </div>
      </section>

      {/* STEPS */}
      <section className="section steps" id="how">
        <div className="head">
          <h2>Three steps. No setup.</h2>
        </div>
        <ol>
          {STEPS.map((s, i) => (
            <li key={s.title}>
              <span className="n">{i + 1}</span>
              <h3>{s.title}</h3>
              <p>{s.text}</p>
            </li>
          ))}
        </ol>
      </section>

      {/* STATS */}
      <section className="section">
        <div className="stats">
          {STATS.map((s) => (
            <div className="stat" key={s.label}>
              <CountUp to={s.n} />
              <span>{s.label}</span>
            </div>
          ))}
        </div>
      </section>

      {/* FAQ */}
      <section className="section" id="faq">
        <div className="head">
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
      <section className="final" id="install">
        <div className="cta-card">
          <h2>
            Your next screen is
            <br />
            <span className="grad">one prompt away.</span>
          </h2>
          <a
            className="btn btn-lg"
            href={PLUGIN_URL}
            target="_blank"
            rel="noopener noreferrer"
          >
            Open in Figma
          </a>
          <p className="made-by">A plugin by Explified.</p>
        </div>
      </section>
    </div>
  );
}

/* All rules are scoped under .wf so nothing leaks into other pages.
   The site Navbar/Footer come from LandingLayout, so the page has none of its own. */
const CSS = String.raw`@import url("https://fonts.googleapis.com/css2?family=Bricolage+Grotesque:opsz,wght@12..96,500;12..96,700;12..96,800&family=DM+Sans:wght@400;500;700&display=swap");
.wf {
  --bg:#050e0f;
  --surface:#0b1a1c;
  --line:#1a3437;
  --text:#eaf6f5;
  --muted:#8fa9a8;
  --dim:#4d696c;
  --teal:#2dd4bf;
  --teal2:#0e8f86;
  --head:"Bricolage Grotesque","Segoe UI",system-ui,sans-serif;
  --body:"DM Sans","Segoe UI",system-ui,sans-serif;
}
.wf ul,
.wf ol {
  list-style:none;
}
.wf :focus-visible {
  outline:2px solid var(--teal);
  outline-offset:3px;
  border-radius:8px;
}
.wf h1,
.wf h2,
.wf h3 {
  font-family:var(--head);
  line-height:1.04;
  letter-spacing:-.025em;
}
.wf h1 {
  font-size:clamp(2.8rem,7.4vw,6rem);
  font-weight:800;
}
.wf h2 {
  font-size:clamp(2rem,4.6vw,3.5rem);
  font-weight:800;
}
.wf h3 {
  font-size:1.3rem;
  font-weight:700;
  letter-spacing:-.01em;
}
.wf .grad {
  background:linear-gradient(100deg,#fff 0%,var(--teal) 55%,#7ef0e0 100%);
  -webkit-background-clip:text;
  background-clip:text;
  color:transparent;
}
.wf .dim {
  color:var(--dim);
}
.wf .lead {
  color:var(--muted);
  font-size:1.15rem;
  max-width:56ch;
}
.wf .bg {
  position:fixed;
  inset:0;
  z-index:-1;
  pointer-events:none;
}
.wf .bg::before {
  content:"";
  position:absolute;
  inset:0;
  background-image:linear-gradient(rgba(45,212,191,.07) 1px,transparent 1px),linear-gradient(90deg,rgba(45,212,191,.07) 1px,transparent 1px);
  background-size:56px 56px;
  -webkit-mask-image:radial-gradient(ellipse 70% 60% at 50% 20%,#000 30%,transparent 80%);
  mask-image:radial-gradient(ellipse 70% 60% at 50% 20%,#000 30%,transparent 80%);
}
.wf .orb {
  position:absolute;
  border-radius:50%;
  filter:blur(110px);
  opacity:.5;
}
.wf .o1 {
  width:520px;
  height:520px;
  background:#0e8f86;
  top:-160px;
  left:-120px;
}
.wf .o2 {
  width:460px;
  height:460px;
  background:#2dd4bf;
  top:140px;
  right:-160px;
  opacity:.22;
}
.wf .btn {
  display:inline-flex;
  align-items:center;
  gap:.55rem;
  justify-content:center;
  padding:.9rem 1.7rem;
  border-radius:999px;
  border:1px solid transparent;
  background:linear-gradient(180deg,#3ee6d1,#1fb9a6);
  color:#03201d;
  font-weight:700;
  font-size:1rem;
  cursor:pointer;
  font-family:inherit;
  box-shadow:0 0 0 1px rgba(255,255,255,.25) inset,0 10px 40px rgba(45,212,191,.35);
  transition:transform .15s,box-shadow .15s;
}
.wf .btn:hover {
  transform:translateY(-2px);
  box-shadow:0 0 0 1px rgba(255,255,255,.3) inset,0 14px 54px rgba(45,212,191,.5);
}
.wf .btn-ghost {
  background:rgba(11,26,28,.6);
  color:var(--text);
  border-color:var(--line);
  box-shadow:none;
  backdrop-filter:blur(8px);
}
.wf .btn-ghost:hover {
  border-color:var(--teal);
  box-shadow:none;
}
.wf .btn-lg {
  padding:1.1rem 2.3rem;
  font-size:1.12rem;
}
.wf .hero {
  text-align:center;
  max-width:1240px;
  margin:0 auto;
  padding:calc(72px + clamp(2.5rem,6vw,5rem)) clamp(1.1rem,4vw,3rem) 0;
  display:grid;
  justify-items:center;
}
.wf .badge {
  display:inline-flex;
  align-items:center;
  gap:.6rem;
  padding:.4rem 1rem .4rem .5rem;
  border:1px solid var(--line);
  border-radius:999px;
  color:var(--muted);
  font-size:.88rem;
  margin-bottom:1.6rem;
  background:rgba(11,26,28,.7);
}
.wf .badge b {
  background:var(--teal);
  color:#03201d;
  border-radius:999px;
  padding:.05rem .6rem;
  font-size:.78rem;
}
.wf .hero .lead {
  margin:1.6rem auto 2.1rem;
}
.wf .cta-row {
  display:flex;
  flex-wrap:wrap;
  gap:.8rem;
  justify-content:center;
}
.wf .proof {
  display:flex;
  flex-wrap:wrap;
  justify-content:center;
  gap:.5rem 2.2rem;
  margin-top:2rem;
  color:var(--muted);
  font-size:.92rem;
}
.wf .proof li::before {
  content:"";
  display:inline-block;
  width:7px;
  height:7px;
  border-radius:50%;
  background:var(--teal);
  box-shadow:0 0 10px var(--teal);
  margin-right:.55rem;
}
.wf .stage {
  position:relative;
  width:100%;
  max-width:1120px;
  margin:4.5rem auto 0;
  padding:14px;
  border-radius:28px;
  border:1px solid var(--line);
  background:linear-gradient(180deg,rgba(18,40,43,.9),rgba(8,20,22,.9));
  box-shadow:0 60px 140px rgba(0,0,0,.65),0 0 120px rgba(45,212,191,.12);
}
.wf .stage::before {
  content:"";
  position:absolute;
  inset:-1px;
  border-radius:29px;
  padding:1px;
  background:linear-gradient(140deg,rgba(45,212,191,.7),transparent 35%,transparent 65%,rgba(45,212,191,.4));
  -webkit-mask:linear-gradient(#000 0 0) content-box,linear-gradient(#000 0 0);
  -webkit-mask-composite:xor;
  mask-composite:exclude;
  pointer-events:none;
}
.wf .bar {
  display:flex;
  align-items:center;
  gap:.5rem;
  padding:.3rem .6rem .8rem;
  color:var(--dim);
  font-size:.82rem;
}
.wf .bar i {
  width:11px;
  height:11px;
  border-radius:50%;
  background:#173134;
}
.wf .bar span {
  margin-left:.6rem;
}
.wf .work {
  display:grid;
  grid-template-columns:320px 1fr;
  gap:12px;
  text-align:left;
}
.wf .panel {
  border:1px solid var(--line);
  border-radius:18px;
  background:#07161a;
  padding:1.1rem;
  display:flex;
  flex-direction:column;
  gap:.85rem;
}
.wf .panel h4 {
  font-family:var(--head);
  font-size:1rem;
  display:flex;
  align-items:center;
  gap:.5rem;
}
.wf .panel h4::before {
  content:"";
  width:18px;
  height:18px;
  border-radius:5px;
  background:linear-gradient(135deg,var(--teal),var(--teal2));
}
.wf .field {
  border:1px solid var(--line);
  border-radius:12px;
  background:var(--bg);
  padding:.75rem .85rem;
  font-size:.88rem;
  color:#b9d3d1;
  min-height:112px;
}
.wf .field::after {
  content:"";
  display:inline-block;
  width:2px;
  height:1em;
  background:var(--teal);
  margin-left:2px;
  vertical-align:-2px;
  animation:wf-blink 1s steps(2) infinite;
}
@keyframes wf-blink {
  to { visibility:hidden; }
}
.wf .lbl {
  font-size:.78rem;
  color:var(--dim);
  margin-bottom:.35rem;
}
.wf .chips {
  display:flex;
  flex-wrap:wrap;
  gap:.35rem;
}
.wf .chip {
  font:inherit;
  font-size:.8rem;
  color:var(--muted);
  background:transparent;
  cursor:pointer;
  border:1px solid var(--line);
  border-radius:999px;
  padding:.22rem .75rem;
  transition:all .15s;
}
.wf .chip:hover {
  border-color:var(--teal);
  color:var(--text);
}
.wf .chip.on {
  background:var(--teal);
  border-color:var(--teal);
  color:#03201d;
  font-weight:700;
}
.wf .gen {
  margin-top:auto;
  width:100%;
}
.wf .canvas {
  position:relative;
  border-radius:18px;
  border:1px solid var(--line);
  background:repeating-conic-gradient(#08181a 0 25%,#0a1d1f 0 50%) 0 0/24px 24px;
  display:grid;
  place-items:center;
  padding:1.4rem;
  min-height:440px;
  overflow:hidden;
}
.wf .float {
  position:absolute;
  font-family:var(--head);
  font-weight:700;
  font-size:.82rem;
  padding:.3rem .8rem;
  border-radius:10px;
  border:1px solid var(--teal);
  color:var(--teal);
  background:rgba(5,14,15,.85);
  z-index:2;
}
.wf .f1 {
  top:14px;
  left:16px;
}
.wf .f2 {
  bottom:14px;
  right:16px;
}
.wf .app {
  width:100%;
  max-width:640px;
  background:#eef6f6;
  border-radius:14px;
  padding:12px;
  display:grid;
  grid-template-columns:110px 1fr;
  grid-template-rows:auto 1fr;
  gap:10px;
  box-shadow:0 30px 80px rgba(0,0,0,.55);
  transition:max-width .4s,border-radius .3s;
  --r:8px;
  --b:#d3e3e3;
  --ac:#14b8a6;
}
.wf .app.corp {
  --r:3px;
  --b:#c9d6dd;
  --ac:#2f6f8f;
}
.wf .app.play {
  --r:18px;
  --b:#d7ecd9;
  --ac:#f08a5d;
}
.wf .app.mobile {
  max-width:250px;
  grid-template-columns:1fr;
}
.wf .app.mobile .side {
  display:none;
}
.wf .app>* {
  opacity:0;
  transform:translateY(10px);
}
.wf .app.in>* {
  opacity:1;
  transform:none;
  transition:opacity .45s,transform .45s;
}
.wf .app.in>:nth-child(2) {
  transition-delay:.15s;
}
.wf .app.in>:nth-child(3) {
  transition-delay:.3s;
}
.wf .top {
  grid-column:1/-1;
  display:flex;
  align-items:center;
  justify-content:space-between;
  height:30px;
}
.wf .top i {
  display:block;
  height:12px;
  border-radius:99px;
  background:var(--b);
}
.wf .top i:first-child {
  width:90px;
}
.wf .top i:last-child {
  width:26px;
  height:26px;
  border-radius:50%;
  background:var(--ac);
}
.wf .side {
  background:#fff;
  border-radius:var(--r);
  padding:10px;
  display:grid;
  gap:8px;
  align-content:start;
}
.wf .side i {
  display:block;
  height:12px;
  border-radius:99px;
  background:var(--b);
}
.wf .side i:first-child {
  background:var(--ac);
  width:70%;
}
.wf .main {
  display:grid;
  gap:10px;
  align-content:start;
}
.wf .kpis {
  display:grid;
  grid-template-columns:repeat(3,1fr);
  gap:8px;
}
.wf .kpis div {
  background:#fff;
  border-radius:var(--r);
  padding:9px;
}
.wf .kpis i {
  display:block;
  height:8px;
  width:55%;
  border-radius:99px;
  background:var(--b);
}
.wf .kpis b {
  display:block;
  height:15px;
  width:80%;
  border-radius:6px;
  background:#bcd3d3;
  margin-top:8px;
}
.wf .app.mobile .kpis {
  grid-template-columns:1fr 1fr;
}
.wf .app.mobile .kpis div:nth-child(3) {
  display:none;
}
.wf .chart {
  background:#fff;
  border-radius:var(--r);
  padding:10px;
}
.wf .chart svg {
  display:block;
  width:100%;
  height:84px;
}
.wf .chart path {
  fill:none;
  stroke:var(--ac);
  stroke-width:3;
  stroke-linecap:round;
  stroke-dasharray:420;
  stroke-dashoffset:420;
}
.wf .app.in .chart path {
  stroke-dashoffset:0;
  transition:stroke-dashoffset 1.2s .6s ease;
}
.wf .rows {
  background:#fff;
  border-radius:var(--r);
  padding:8px 10px;
  display:grid;
  gap:7px;
}
.wf .rows div {
  display:flex;
  align-items:center;
  gap:8px;
}
.wf .rows em {
  width:16px;
  height:16px;
  border-radius:50%;
  background:var(--b);
}
.wf .rows i {
  flex:1;
  height:9px;
  border-radius:99px;
  background:var(--b);
}
.wf .rows s {
  width:34px;
  height:9px;
  border-radius:99px;
  background:var(--ac);
  opacity:.7;
}
.wf .app.mobile .rows div:nth-child(n/**/+3) {
  display:none;
}
.wf .marq {
  margin-top:5rem;
  border-block:1px solid var(--line);
  overflow:hidden;
  padding:1.1rem 0;
  -webkit-mask-image:linear-gradient(90deg,transparent,#000 12%,#000 88%,transparent);
  mask-image:linear-gradient(90deg,transparent,#000 12%,#000 88%,transparent);
}
.wf .track {
  display:flex;
  gap:3rem;
  width:max-content;
  animation:wf-slide 32s linear infinite;
  font-family:var(--head);
  font-weight:700;
  font-size:1.5rem;
  color:var(--dim);
}
.wf .track span::after {
  content:"✦";
  color:var(--teal);
  margin-left:3rem;
  font-size:1rem;
}
@keyframes wf-slide {
  to { transform:translateX(-50%); }
}
.wf .section {
  max-width:1180px;
  margin:0 auto;
  padding:clamp(4rem,9vw,7.5rem) clamp(1.1rem,4vw,3rem) 0;
}
.wf .head {
  margin-bottom:3rem;
  max-width:720px;
}
.wf .bento {
  display:grid;
  grid-template-columns:repeat(6,1fr);
  gap:14px;
}
.wf .tile {
  position:relative;
  overflow:hidden;
  border:1px solid var(--line);
  border-radius:22px;
  padding:1.8rem;
  background:var(--surface);
  display:flex;
  flex-direction:column;
  gap:.7rem;
  min-height:250px;
}
.wf .tile::before {
  content:"";
  position:absolute;
  inset:0;
  background:radial-gradient(360px circle at var(--mx,50%) var(--my,0%),rgba(45,212,191,.16),transparent 60%);
  opacity:0;
  transition:opacity .25s;
  pointer-events:none;
}
.wf .tile:hover::before {
  opacity:1;
}
.wf .tile:hover {
  border-color:rgba(45,212,191,.45);
}
.wf .tile p {
  color:var(--muted);
  font-size:.98rem;
  max-width:44ch;
}
.wf .s3 {
  grid-column:span 3;
}
.wf .s2 {
  grid-column:span 2;
}
.wf .s4 {
  grid-column:span 4;
}
.wf .mini {
  margin-top:auto;
  display:flex;
  flex-wrap:wrap;
  gap:.45rem;
}
.wf .mini span {
  font-size:.84rem;
  color:var(--muted);
  border:1px solid var(--line);
  border-radius:999px;
  padding:.28rem .8rem;
}
.wf .mini .on {
  border-color:var(--teal);
  color:var(--teal);
  background:rgba(45,212,191,.08);
}
.wf .promptbox {
  margin-top:auto;
  border:1px solid var(--line);
  border-radius:14px;
  padding:.9rem 1rem;
  background:var(--bg);
  color:#b9d3d1;
  font-size:.92rem;
}
.wf .promptbox::before {
  content:"✦ ";
  color:var(--teal);
}
.wf .layers {
  margin-top:auto;
  display:grid;
  gap:6px;
  font-size:.84rem;
  color:var(--muted);
}
.wf .layers div {
  display:flex;
  align-items:center;
  gap:.6rem;
  padding:.4rem .7rem;
  border-radius:9px;
  background:rgba(255,255,255,.03);
}
.wf .layers div:nth-child(2) {
  margin-left:1.2rem;
  background:rgba(45,212,191,.1);
  color:var(--text);
}
.wf .layers div:nth-child(3) {
  margin-left:2.4rem;
}
.wf .layers b {
  width:10px;
  height:10px;
  border:1.5px solid var(--teal);
  border-radius:3px;
}
.wf .steps ol {
  display:grid;
  grid-template-columns:repeat(3,1fr);
  gap:2rem;
  position:relative;
}
.wf .steps ol::before {
  content:"";
  position:absolute;
  top:22px;
  left:8%;
  right:8%;
  height:1px;
  background:linear-gradient(90deg,var(--teal),var(--line),var(--teal));
  opacity:.6;
}
.wf .steps li {
  position:relative;
  padding-top:0;
}
.wf .n {
  display:grid;
  place-items:center;
  width:46px;
  height:46px;
  border-radius:50%;
  background:var(--bg);
  border:1px solid var(--teal);
  color:var(--teal);
  font-family:var(--head);
  font-weight:800;
  box-shadow:0 0 24px rgba(45,212,191,.3);
  position:relative;
}
.wf .steps h3 {
  margin:1.2rem 0 .4rem;
}
.wf .steps p {
  color:var(--muted);
}
.wf .stats {
  display:grid;
  grid-template-columns:repeat(4,1fr);
  border:1px solid var(--line);
  border-radius:24px;
  background:linear-gradient(180deg,rgba(18,40,43,.6),rgba(8,20,22,.6));
  overflow:hidden;
}
.wf .stat {
  padding:2.2rem 1.6rem;
  border-right:1px solid var(--line);
}
.wf .stat:last-child {
  border:0;
}
.wf .stat b {
  display:block;
  font-family:var(--head);
  font-size:clamp(2.4rem,5vw,3.6rem);
  font-weight:800;
  line-height:1;
}
.wf .stat span {
  color:var(--muted);
  font-size:.95rem;
}
.wf .faq-list {
  max-width:860px;
  border-top:1px solid var(--line);
}
.wf details {
  border-bottom:1px solid var(--line);
  padding:1.25rem 0;
}
.wf summary {
  cursor:pointer;
  list-style:none;
  display:flex;
  justify-content:space-between;
  align-items:center;
  gap:1rem;
  font-family:var(--head);
  font-weight:700;
  font-size:1.2rem;
}
.wf summary::-webkit-details-marker {
  display:none;
}
.wf summary::after {
  content:"+";
  color:var(--teal);
  font-size:1.6rem;
  transition:transform .2s;
}
.wf details[open] summary::after {
  transform:rotate(45deg);
}
.wf details p {
  color:var(--muted);
  margin-top:.7rem;
  max-width:64ch;
}
.wf .final {
  margin:clamp(4rem,9vw,7.5rem) auto 0;
  max-width:1180px;
  padding:0 clamp(1.1rem,4vw,3rem);
}
.wf .cta-card {
  position:relative;
  overflow:hidden;
  text-align:center;
  border-radius:32px;
  border:1px solid rgba(45,212,191,.4);
  padding:clamp(3rem,7vw,5.5rem) 1.5rem;
  display:grid;
  justify-items:center;
  gap:2rem;
  background:radial-gradient(600px 300px at 50% 120%,rgba(45,212,191,.35),transparent 70%),linear-gradient(180deg,#0c2124,#07161a);
}
@media (max-width:960px) {
  .wf .work {
    grid-template-columns:1fr;
  }
  .wf .bento {
    grid-template-columns:1fr 1fr;
  }
  .wf .s3,
  .wf .s2,
  .wf .s4 {
    grid-column:span 2;
  }
  .wf .steps ol {
    grid-template-columns:1fr;
  }
  .wf .steps ol::before {
    display:none;
  }
  .wf .stats {
    grid-template-columns:1fr 1fr;
  }
  .wf .stat:nth-child(2) {
    border-right:0;
  }
  .wf .stat:nth-child(-n/**/+2) {
    border-bottom:1px solid var(--line);
  }
}
@media (max-width:640px) {
  .wf .bento {
    grid-template-columns:1fr;
  }
  .wf .s3,
  .wf .s2,
  .wf .s4 {
    grid-column:auto;
  }
  .wf .canvas {
    min-height:380px;
    padding:1rem;
  }
  .wf .app {
    grid-template-columns:70px 1fr;
  }
}
@media (prefers-reduced-motion:reduce) {
  .wf .track,
  .wf .field::after {
    animation:none;
  }
  .wf .app>*,
  .wf .app.in>* {
    transition:none;
  }
  .wf .chart path {
    stroke-dashoffset:0;
  }
}

.wf {
  position: relative;
  overflow-x: clip;
  color: var(--text);
  font-family: var(--body);
  line-height: 1.6;
  -webkit-font-smoothing: antialiased;
}
.wf a { color: inherit; text-decoration: none; }
.wf .section, .wf .final { scroll-margin-top: 72px; }
.wf .made-by { color: var(--muted); font-size: .92rem; }
`;
