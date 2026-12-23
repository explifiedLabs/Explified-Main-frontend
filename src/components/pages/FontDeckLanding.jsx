import React, { useEffect, useMemo, useRef, useState } from "react";
import ICONS from "../../lib/fontAwesomeSample.js";

const PLUGIN_URL =
  "https://www.figma.com/community/plugin/1601625471155331537/font-deck";

/* ------------------------------------------------------------------
   Icon lookup and SVG builder: copied unchanged from the original demo.
   Each icon is [name, label, search words, width, height, path].
------------------------------------------------------------------- */
const I = ICONS;
const by = {};
I.forEach((i) => (by[i[0]] = i));
const pic=(n,h,w,c)=>{const i=by[n];return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${i[3]} ${i[4]}"${h?` height="${h}" width="${w||+(h*i[3]/i[4]).toFixed(2)}"`:''} fill="${c||'currentColor'}" aria-hidden="true"><path d="${i[5]}"/></svg>`};

const SWATCHES = [
  ["#0c7478", "Teal", "#0c9094"],
  ["#12292b", "Ink", "#4b6164"],
  ["#d9480f", "Orange", "#ee6a2b"],
  ["#7c3aed", "Violet", "#8f5bf0"],
];
const RULER_SIZES = [8, 16, 24, 32, 48, 64, 128, 256];
// Where each new icon lands on the page, in turn
const SLOTS = [
  [20, 76],
  [80, 76],
  [50, 84],
  [50, 14],
  [30, 46],
  [70, 50],
  [50, 50],
];
const STEPS = [
  ["Search", "Type a name or a label. The panel filters as you go."],
  ["Set", "Pick any color and a size between 8 and 256 px."],
  [
    "Insert",
    "Click the icon. It lands in your selection, or on the page if nothing’s selected.",
  ],
];

const clamp = (v) => Math.max(0, Math.min(100, v));

/* Same matching rules as the original: name matches rank above keyword matches */
function score(i, q, ws) {
  const nm = i[0].replace(/-/g, " ") + " " + i[1].toLowerCase();
  return !q
    ? 1
    : ws.every((w) => nm.includes(w))
      ? 2
      : ws.every((w) => (" " + i[2].toLowerCase()).includes(" " + w))
        ? 1
        : 0;
}

export default function FontDeckLanding() {
  const [q, setQ] = useState("");
  const [color, setColorState] = useState("#0c7478");
  const [size, setSizeState] = useState(96);
  const [items, setItems] = useState([
    { id: 1, n: "plane", x: 20, y: 24, s: 48, c: "#12292b" },
    { id: 2, n: "sun", x: 80, y: 25, s: 64, c: "#d9480f" },
    { id: 3, n: "mug-hot", x: 50, y: 48, s: 96, c: "#0c7478" },
  ]);
  const [selId, setSelId] = useState(3);
  const [last, setLast] = useState("mug-hot");
  const [say, setSay] = useState("");
  const [copyLabel, setCopyLabel] = useState("Copy SVG");

  const frameRef = useRef(null);
  const gridRef = useRef(null);
  const drag = useRef(null);
  const nextId = useRef(4);
  const slot = useRef(0);

  useEffect(() => {
    document.title = "Font Deck for Figma, by Explified";
    let meta = document.querySelector('meta[name="description"]');
    if (!meta) {
      meta = document.createElement("meta");
      meta.name = "description";
      document.head.appendChild(meta);
    }
    meta.content =
      "Font Deck puts Font Awesome icons in a panel inside Figma. Search by name, set the color and size, and insert the icon into your page or selection.";
    return () => {
      document.title = "Explified";
    };
  }, []);

  // Every icon's inline SVG is built once
  const thumbs = useMemo(() => I.map((i) => pic(i[0])), []);

  const query = q.trim().toLowerCase();
  const visible = useMemo(() => {
    const ws = query.split(/\s+/);
    const hits = [];
    I.forEach((i, k) => {
      const s = score(i, query, ws);
      if (s) hits.push({ i, k, order: query ? (s === 2 ? 0 : 1) : 0 });
    });
    return hits.sort((a, b) => a.order - b.order); // stable: ties keep library order
  }, [query]);

  // Back to the top of the grid when the search changes
  useEffect(() => {
    if (gridRef.current) gridRef.current.scrollTop = 0;
  }, [query]);

  const sel = items.find((x) => x.id === selId) || null;

  const pickIc = (item) => {
    if (item) {
      setSelId(item.id);
      setSizeState(item.s);
      setColorState(item.c);
    } else setSelId(null);
  };

  const add = (n) => {
    const p = SLOTS[slot.current++ % 7];
    const el = { id: nextId.current++, n, x: p[0], y: p[1], s: size, c: color };
    setItems((its) => [...its, el].slice(-12)); // the page holds the newest 12
    setLast(n);
    pickIc(el);
    setSay(by[n][1] + " inserted");
  };

  const setC = (c) => {
    setColorState(c);
    if (selId) setItems((its) => its.map((x) => (x.id === selId ? { ...x, c } : x)));
  };
  const setS = (s) => {
    setSizeState(s);
    if (selId) setItems((its) => its.map((x) => (x.id === selId ? { ...x, s } : x)));
  };

  const mv = (id, dx, dy) =>
    setItems((its) =>
      its.map((x) =>
        x.id === id ? { ...x, x: clamp(x.x + dx), y: clamp(x.y + dy) } : x,
      ),
    );

  const onIconDown = (e, item) => {
    e.preventDefault();
    e.currentTarget.focus({ preventScroll: true });
    pickIc(item);
    e.currentTarget.setPointerCapture(e.pointerId);
    drag.current = {
      id: item.id,
      X: e.clientX,
      Y: e.clientY,
      r: frameRef.current.getBoundingClientRect(),
    };
  };
  const onIconMove = (e, item) => {
    const d = drag.current;
    if (!d || d.id !== item.id) return;
    mv(
      item.id,
      ((e.clientX - d.X) / d.r.width) * 100,
      ((e.clientY - d.Y) / d.r.height) * 100,
    );
    d.X = e.clientX;
    d.Y = e.clientY;
  };
  const onIconUp = () => {
    drag.current = null;
  };
  const onIconKey = (e, item) => {
    const k = {
      ArrowLeft: [-2, 0],
      ArrowRight: [2, 0],
      ArrowUp: [0, -2],
      ArrowDown: [0, 2],
    }[e.key];
    if (k) {
      e.preventDefault();
      mv(item.id, ...k);
    }
    if (e.key === "Delete" || e.key === "Backspace") {
      e.preventDefault();
      setItems((its) => its.filter((x) => x.id !== item.id));
      pickIc(null);
    }
  };

  const clear = () => {
    setItems([]);
    setSelId(null);
    slot.current = 0;
    setSay("Page cleared");
  };

  const copySvg = async () => {
    const t = pic(sel ? sel.n : last, size, 0, color).replace(
      ' aria-hidden="true"',
      "",
    );
    let ok = 1;
    try {
      await navigator.clipboard.writeText(t);
    } catch (e) {
      const a = document.createElement("textarea");
      a.value = t;
      document.body.appendChild(a);
      a.select();
      ok = document.execCommand("copy");
      a.remove();
    }
    setCopyLabel(ok ? "Copied" : "Copy blocked");
    setTimeout(() => setCopyLabel("Copy SVG"), 1600);
  };

  const countText = query
    ? visible.length + (visible.length === 1 ? " match" : " matches")
    : I.length + " icons in this demo";

  const trip=(n,c,t,s,e)=>`<div class="trip"><i style="background:${c}">${pic(n)}</i><div><b>${t}</b><small>${s}</small></div>${pic(e)}</div>`;
const mockHtml=`<header>Saturday in Lisbon<span>${pic('magnifying-glass')}${pic('bell')}</span></header>`+trip('train','#12292b','Train from Porto','Platform 4, 08:09','chevron-right')+trip('mug-hot','#d9480f','Breakfast in Graça','Table for two, 11:45','chevron-right')+trip('camera','#7c3aed','Miradouro walk','3.2 km, mostly uphill','chevron-right')+trip('bed','#0c7478','Check in','Key code sent by email','chevron-right')+`<div class="tabs"><div>${pic('map')}Trip</div><div>${pic('calendar-days')}Days</div><div>${pic('heart')}Saved</div><div>${pic('user')}Profile</div></div>`;

  // Smooth in-page jumps that respect reduced-motion
  const jumpTo = (id) => (e) => {
    const el = document.getElementById(id);
    if (!el) return;
    e.preventDefault();
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    el.scrollIntoView({ behavior: reduce ? "auto" : "smooth", block: "start" });
  };

  return (
    <div className="fd">
      <style>{CSS}</style>
      <div className="sky" aria-hidden="true" />

      <main>
        {/* HERO + LIVE PANEL */}
        <section className="hero">
          <div className="wrap">
            <div className="top">
              <h1>
                <span>Search Font Awesome.</span>
                <span>Click. It’s on the canvas.</span>
              </h1>
              <p className="lead">
                Font Deck puts Font Awesome icons in a panel inside Figma. Find
                one by name, set its color and size, and insert it into your
                page or selection.
              </p>
              <div className="cta">
                <a
                  className="btn go"
                  href={PLUGIN_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  Open in Figma
                </a>
              </div>
            </div>

            <div className="panel deck" id="try">
              <div className="bar">
                <div className="find">
                  <svg
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="2.5"
                    strokeLinecap="round"
                    aria-hidden="true"
                  >
                    <circle cx="10.5" cy="10.5" r="6.5" />
                    <path d="M15.5 15.5 21 21" />
                  </svg>
                  <input
                    className="field"
                    id="q"
                    type="search"
                    autoComplete="off"
                    spellCheck={false}
                    placeholder="Try food or weather"
                    aria-label="Search icons"
                    value={q}
                    onChange={(e) => setQ(e.target.value)}
                  />
                </div>
                <div className="sw" role="group" aria-label="Icon color">
                  {SWATCHES.map(([v, label, shade]) => (
                    <button
                      type="button"
                      key={v}
                      aria-pressed={color === v}
                      aria-label={label}
                      style={{ "--c": shade }}
                      onClick={() => setC(v)}
                    >
                      <i />
                    </button>
                  ))}
                  <input
                    type="color"
                    id="col"
                    aria-label="Any color"
                    value={color}
                    onChange={(e) => setC(e.target.value)}
                  />
                </div>
                <div className="sizer">
                  <div className="row">
                    <label className="lab" htmlFor="sz">
                      Size
                    </label>
                    <output>{size} px</output>
                  </div>
                  <input
                    type="range"
                    id="sz"
                    min="8"
                    max="256"
                    step="8"
                    value={size}
                    onChange={(e) => setS(+e.target.value)}
                  />
                </div>
              </div>

              <div className="main">
                <div className="grid" ref={gridRef} role="group" aria-label="Icons">
                  {visible.map(({ i, k }) => (
                    <button
                      type="button"
                      key={i[0]}
                      title={i[1]}
                      aria-label={"Insert " + i[1]}
                      aria-pressed={last === i[0]}
                      onClick={() => add(i[0])}
                      dangerouslySetInnerHTML={{ __html: thumbs[k] }}
                    />
                  ))}
                  {!visible.length && (
                    <p className="none">
                      No icon in this sample matches “{query}”. Try a simpler
                      word.
                    </p>
                  )}
                </div>
                <div className="art">
                  <div className="frame" ref={frameRef}>
                    {items.map((item) => (
                      <button
                        type="button"
                        key={item.id}
                        className="ic"
                        data-on={selId === item.id ? 1 : 0}
                        data-size={item.s + " px"}
                        aria-label={
                          by[item.n][1] +
                          " on the page. Arrow keys move it, Delete removes it."
                        }
                        style={{ left: item.x + "%", top: item.y + "%" }}
                        onPointerDown={(e) => onIconDown(e, item)}
                        onPointerMove={(e) => onIconMove(e, item)}
                        onPointerUp={onIconUp}
                        onPointerCancel={onIconUp}
                        onFocus={() => pickIc(item)}
                        onKeyDown={(e) => onIconKey(e, item)}
                        dangerouslySetInnerHTML={{
                          __html: pic(item.n, item.s, 0, item.c),
                        }}
                      />
                    ))}
                  </div>
                  <div className="acts">
                    <button type="button" onClick={copySvg}>
                      {copyLabel}
                    </button>
                    <button type="button" onClick={clear}>
                      Clear page
                    </button>
                  </div>
                </div>
              </div>
            </div>
            <div className="under">
              <p>{countText}</p>
              <p>Demo with a sample of the library. Click to insert, drag to move.</p>
            </div>
          </div>
        </section>

        {/* SIZES */}
        <section className="sec" id="size">
          <div className="wrap">
            <div className="head">
              <h2>
                <span>8 px to 256 px.</span>
                <span>Sharp the whole way.</span>
              </h2>
              <p className="lead">
                From a status dot to an empty-state illustration. This row
                follows the last icon you clicked above.
              </p>
            </div>
            <div
              className="ruler"
              tabIndex={0}
              role="region"
              aria-label="The icon at eight sizes"
            >
              {RULER_SIZES.map((s) => (
                <figure key={s}>
                  <span
                    style={{ display: "contents" }}
                    dangerouslySetInnerHTML={{ __html: pic(last, s) }}
                  />
                  <figcaption>{s}</figcaption>
                </figure>
              ))}
            </div>
          </div>
        </section>

        {/* IN USE */}
        <section className="sec" id="use">
          <div className="wrap lay">
            <div className="head">
              <h2>
                <span>One icon style</span>
                <span>across the whole screen.</span>
              </h2>
              <p className="lead">
                Every icon in this layout is in the panel above. Search its name
                and it’s one click from your own design.
              </p>
            </div>
            <div className="mock" dangerouslySetInnerHTML={{ __html: mockHtml }} />
          </div>
        </section>

        {/* STEPS */}
        <section className="sec" id="how">
          <div className="wrap">
            <div className="head">
              <h2>Faster than switching tabs</h2>
            </div>
            <ol className="steps">
              {STEPS.map(([title, text], n) => (
                <li key={title}>
                  <b>{n + 1}</b>
                  <h3>{title}</h3>
                  <p>{text}</p>
                </li>
              ))}
            </ol>
          </div>
        </section>
      </main>

      {/* FINAL CTA */}
      <section className="end">
        <div className="wrap">
          <h2>
            <span>Stop leaving Figma</span>
            <span>to find an icon.</span>
          </h2>
          <p className="lead">
            Search, click, done. The icon is already on your page.
          </p>
          <a
            className="btn go"
            href={PLUGIN_URL}
            target="_blank"
            rel="noopener noreferrer"
          >
            Open Font Deck in Figma
          </a>
        </div>
      </section>
      <p className="credit">
        Icons by{" "}
        <a href="https://fontawesome.com" target="_blank" rel="noopener noreferrer">
          Font Awesome Free
        </a>
        , CC BY 4.0. Font Deck is made by Explified, not by Fonticons.
      </p>

      <div className="sr" role="status" aria-live="polite">
        {say}
      </div>
    </div>
  );
}

/* All rules are scoped under .fd so nothing leaks into other pages.
   The site Navbar/Footer come from LandingLayout, so the page has none of its own. */
const CSS = String.raw`@import url("https://fonts.googleapis.com/css2?family=Inter:wght@100..900&display=swap");
.fd {
  --bg:#010404;
  --panel:#071112;
  --panel2:#0c1a1b;
  --line:#17302f;
  --line2:#2a4c4b;
  --ink:#fff;
  --mute:#a3b3b6;
  --dim:#74838d;
  --teal:#23b5b8;
  --aqua:#4fe0dd;
  --r:20px;
  color-scheme:dark;
}
.fd {
  background:var(--bg);
  color:var(--ink);
  font-family:"Inter Variable",Inter,system-ui,sans-serif;
  font-size:17px;
  line-height:1.6;
  -webkit-font-smoothing:antialiased;
  overflow-x:clip;
  position:relative;
}
:where(.fd) :where(a) {
  color:inherit;
  text-decoration:none;
}
.fd a:hover {
  color:var(--aqua);
}
:where(.fd) :where(button,input) {
  font:inherit;
  color:inherit;
}
:where(.fd) button {
  cursor:pointer;
}
.fd :focus-visible {
  outline:2px solid var(--aqua);
  outline-offset:3px;
}
:where(.fd) :where(h1,h2,h3,p,ul,ol,dl,dd,figure) {
  margin:0;
  padding:0;
}
:where(.fd) :where(ul,ol) {
  list-style:none;
}
.fd .wrap {
  width:100%;
  max-width:1280px;
  margin:0 auto;
  padding:0 40px;
}
.fd .sky {
  position:absolute;
  inset:0 0 auto 0;
  height:980px;
  pointer-events:none;
  background:radial-gradient(620px 520px at 88% 12%,rgba(24,92,94,.55),transparent 70%),radial-gradient(720px 560px at 12% 46%,rgba(18,72,74,.5),transparent 70%);
}
.fd .sky:after {
  content:"";
  position:absolute;
  inset:0;
  background:linear-gradient(rgba(120,220,220,.07) 1px,transparent 1px) 0 0/70px 70px,linear-gradient(90deg,rgba(120,220,220,.07) 1px,transparent 1px) 0 0/70px 70px;
  -webkit-mask-image:linear-gradient(#000,transparent 85%);
  mask-image:linear-gradient(#000,transparent 85%);
}
.fd .btn {
  display:inline-flex;
  align-items:center;
  justify-content:center;
  gap:10px;
  min-height:52px;
  padding:0 30px;
  border-radius:99px;
  border:1px solid var(--line2);
  background:rgba(1,4,4,.5);
  font-size:16px;
  font-weight:600;
  white-space:nowrap;
  transition:background .15s,border-color .15s;
}
.fd .btn:hover {
  border-color:var(--aqua);
  color:#fff;
}
.fd .btn.go,
.fd .btn.go {
  background:var(--teal);
  border-color:var(--teal);
  color:#001314;
  box-shadow:0 0 34px rgba(35,181,184,.38);
}
.fd .btn.go:hover {
  background:var(--aqua);
  border-color:var(--aqua);
  color:#001314;
}
.fd .btn.sm {
  min-height:44px;
  padding:0 20px;
  font-size:15px;
  box-shadow:none;
}
.fd .btn:disabled {
  opacity:.45;
  cursor:not-allowed;
}
.fd h1 {
  font-size:clamp(40px,6vw,82px);
  line-height:1.03;
  letter-spacing:-.045em;
  font-weight:700;
  text-wrap:balance;
}
.fd h1 span {
  display:block;
}
.fd h1 span+span,
.fd h2 span+span {
  color:var(--dim);
}
.fd h2 {
  font-size:clamp(30px,4vw,52px);
  line-height:1.08;
  letter-spacing:-.038em;
  font-weight:700;
  text-wrap:balance;
}
.fd h2 span {
  display:block;
}
:where(.fd) h3 {
  font-size:20px;
  line-height:1.3;
  letter-spacing:-.015em;
  font-weight:650;
}
.fd .lead {
  font-size:clamp(17px,1.5vw,20px);
  line-height:1.55;
  color:var(--mute);
  max-width:58ch;
  text-wrap:pretty;
}
.fd .mute {
  color:var(--mute);
}
.fd .small {
  font-size:14px;
  line-height:1.5;
}
.fd .cta {
  display:flex;
  flex-wrap:wrap;
  gap:14px;
}
.fd .sec {
  position:relative;
  padding:120px 0 0;
}
.fd .head {
  display:grid;
  gap:18px;
  margin-bottom:52px;
}
.fd .panel {
  background:var(--panel);
  border:1px solid var(--line);
  border-radius:var(--r);
}
.fd .seg {
  display:flex;
  flex-wrap:wrap;
  gap:6px;
}
.fd .seg button {
  min-height:44px;
  padding:0 15px;
  border-radius:10px;
  border:1px solid var(--line);
  background:var(--panel2);
  font-size:14px;
  font-weight:550;
  color:var(--mute);
}
.fd .seg button:hover {
  border-color:var(--line2);
  color:#fff;
}
.fd .seg button[aria-pressed=true] {
  background:#0d3536;
  border-color:var(--teal);
  color:#fff;
}
.fd .lab {
  display:block;
  font-size:14px;
  font-weight:600;
  margin-bottom:9px;
}
.fd .row {
  display:flex;
  justify-content:space-between;
  align-items:baseline;
  gap:12px;
}
.fd .row output {
  font-size:14px;
  color:var(--aqua);
  font-variant-numeric:tabular-nums;
}
.fd .field {
  width:100%;
  min-height:52px;
  padding:0 18px;
  border-radius:12px;
  border:1px solid var(--line2);
  background:#030a0b;
  font-size:16px;
}
.fd .field::placeholder {
  color:#7f9094;
}
.fd input[type=range] {
  -webkit-appearance:none;
  appearance:none;
  width:100%;
  height:32px;
  background:none;
  margin:0;
  display:block;
  cursor:pointer;
}
.fd input[type=range]::-webkit-slider-runnable-track {
  height:4px;
  border-radius:4px;
  background:var(--line2);
}
.fd input[type=range]::-moz-range-track {
  height:4px;
  border-radius:4px;
  background:var(--line2);
}
.fd input[type=range]::-webkit-slider-thumb {
  -webkit-appearance:none;
  width:20px;
  height:20px;
  margin-top:-8px;
  border-radius:50%;
  background:var(--aqua);
  border:4px solid #06292a;
}
.fd input[type=range]::-moz-range-thumb {
  width:13px;
  height:13px;
  border-radius:50%;
  background:var(--aqua);
  border:4px solid #06292a;
}
.fd input[type=color] {
  width:44px;
  height:44px;
  padding:0;
  border:1px solid var(--line2);
  border-radius:10px;
  background:none;
  overflow:hidden;
  cursor:pointer;
}
.fd input[type=color]::-webkit-color-swatch-wrapper {
  padding:0;
}
.fd input[type=color]::-webkit-color-swatch {
  border:0;
}
.fd input[type=color]::-moz-color-swatch {
  border:0;
}
.fd .steps {
  display:grid;
  grid-template-columns:repeat(3,minmax(0,1fr));
  border-top:1px solid var(--line2);
}
.fd .steps li {
  padding:28px 36px 0 0;
}
.fd .steps li+li {
  padding-left:36px;
  border-left:1px solid var(--line);
}
.fd .steps b {
  display:block;
  font-size:44px;
  line-height:1;
  letter-spacing:-.04em;
  color:var(--teal);
  margin-bottom:22px;
}
.fd .steps p {
  margin-top:8px;
  color:var(--mute);
  max-width:36ch;
}
.fd .end {
  margin-top:130px;
  border-top:1px solid var(--line);
  background:radial-gradient(760px 380px at 50% 100%,rgba(24,92,94,.6),transparent 72%);
}
.fd .end .wrap {
  padding-top:104px;
  padding-bottom:104px;
  display:grid;
  justify-items:center;
  text-align:center;
  gap:26px;
}
.fd .sr {
  position:absolute;
  width:1px;
  height:1px;
  overflow:hidden;
  clip-path:inset(50%);
  white-space:nowrap;
}
@media (max-width:900px) {
  .fd .wrap {
    padding:0 20px;
  }
  .fd .sec {
    padding-top:88px;
  }
  .fd .head {
    margin-bottom:36px;
  }
  .fd .steps {
    grid-template-columns:minmax(0,1fr);
    border:0;
  }
  .fd .steps li,
  .fd .steps li+li {
    border:0;
    border-top:1px solid var(--line2);
    padding:22px 0 26px;
    display:grid;
    grid-template-columns:56px 1fr;
    column-gap:8px;
  }
  .fd .steps b {
    font-size:36px;
    grid-row:span 2;
  }
}
@media (prefers-reduced-motion:reduce) {
  .fd * {
    transition:none!important;
    animation:none!important;
  }
}
.fd .hero {
  position:relative;
  padding:calc(72px + 72px) 0 0;
}
.fd .hero .top {
  display:grid;
  justify-items:center;
  text-align:center;
  gap:24px;
  margin-bottom:48px;
}
.fd .deck {
  overflow:hidden;
  box-shadow:0 0 100px rgba(20,90,92,.38);
}
.fd .bar {
  display:grid;
  grid-template-columns:minmax(0,1fr) auto 260px;
  gap:24px;
  align-items:center;
  padding:20px 24px;
  border-bottom:1px solid var(--line);
}
.fd .find {
  position:relative;
}
.fd .find svg {
  position:absolute;
  left:20px;
  top:50%;
  width:20px;
  height:20px;
  margin-top:-10px;
  color:var(--aqua);
  pointer-events:none;
}
.fd .find .field {
  padding-left:54px;
  min-height:60px;
  font-size:19px;
  border-radius:14px;
}
.fd .sw {
  display:flex;
  gap:8px;
  align-items:center;
}
.fd .sw button {
  width:44px;
  height:44px;
  border-radius:50%;
  border:0;
  padding:0;
  background:none;
  display:grid;
  place-items:center;
}
.fd .sw button i {
  width:28px;
  height:28px;
  border-radius:50%;
  background:var(--c);
}
.fd .sw button[aria-pressed=true] {
  box-shadow:inset 0 0 0 2px #fff;
}
.fd .sizer label {
  margin:0;
}
.fd .main {
  display:grid;
  grid-template-columns:minmax(0,1.25fr) minmax(0,1fr);
  height:520px;
}
.fd .grid {
  overflow:auto;
  padding:18px;
  display:grid;
  grid-template-columns:repeat(auto-fill,minmax(64px,1fr));
  grid-auto-rows:64px;
  gap:6px;
  align-content:start;
}
.fd .grid button {
  border:1px solid transparent;
  border-radius:12px;
  background:none;
  display:grid;
  place-items:center;
  color:#d3e0e0;
  padding:0;
}
.fd .grid button:hover {
  background:var(--panel2);
  border-color:var(--line2);
  color:#fff;
}
.fd .grid button[aria-pressed=true] {
  background:#0d3536;
  border-color:var(--teal);
  color:var(--aqua);
}
.fd .grid svg {
  height:24px;
  width:32px;
}
.fd .none {
  grid-column:1/-1;
  color:var(--mute);
  padding:10px;
}
.fd .art {
  position:relative;
  border-left:1px solid var(--line);
  background:#1b1f20;
  overflow:hidden;
  touch-action:none;
}
.fd .frame {
  position:absolute;
  inset:44px 30px 78px;
  background:#f4f7f7;
  border-radius:3px;
}
.fd .frame:before {
  content:"Page 1";
  position:absolute;
  top:-28px;
  left:0;
  font-size:13px;
  color:#a9b7b9;
}
.fd .ic {
  position:absolute;
  display:block;
  cursor:grab;
  transform:translate(-50%,-50%);
  line-height:0;
  background:none;
  border:0;
  padding:0;
}
.fd .ic[data-on="1"] {
  outline:2px solid #23b5b8;
  outline-offset:3px;
}
.fd .ic[data-on="1"]:after {
  content:attr(data-size);
  position:absolute;
  left:50%;
  top:calc(100% + 9px);
  transform:translateX(-50%);
  background:#0f7f83;
  color:#fff;
  font-size:12px;
  font-weight:600;
  line-height:1;
  padding:5px 7px;
  border-radius:5px;
  white-space:nowrap;
}
.fd .acts {
  position:absolute;
  left:30px;
  right:30px;
  bottom:18px;
  display:flex;
  gap:8px;
}
.fd .acts button {
  min-height:44px;
  padding:0 14px;
  border-radius:10px;
  border:1px solid #3a4446;
  background:#101415;
  font-size:14px;
  font-weight:550;
}
.fd .acts button:hover {
  border-color:var(--aqua);
}
.fd .under {
  display:flex;
  justify-content:space-between;
  gap:12px 32px;
  flex-wrap:wrap;
  margin-top:18px;
  font-size:15px;
  color:var(--mute);
}
.fd .ruler {
  display:flex;
  align-items:flex-end;
  justify-content:space-between;
  gap:20px;
  color:var(--aqua);
  border-bottom:1px solid var(--line2);
  padding-bottom:26px;
  overflow-x:auto;
}
.fd .ruler figure {
  display:grid;
  justify-items:center;
  gap:20px;
  font-size:14px;
  font-weight:600;
  color:var(--ink);
  flex:none;
}
.fd .ruler svg {
  color:var(--aqua);
  display:block;
}
.fd .lay {
  display:grid;
  grid-template-columns:minmax(0,1fr) minmax(0,1.25fr);
  gap:80px;
  align-items:center;
}
.fd .lay .head {
  margin:0;
}
.fd .mock {
  border-radius:24px;
  background:#eef3f3;
  color:#0c2122;
  padding:26px;
  display:grid;
  gap:12px;
}
.fd .mock header {
  display:flex;
  justify-content:space-between;
  align-items:center;
  font-size:21px;
  font-weight:700;
  letter-spacing:-.02em;
  padding:4px 4px 8px;
}
.fd .mock header span {
  display:flex;
  gap:20px;
  color:#3d5558;
}
.fd .mock svg {
  height:20px;
  width:25px;
  display:block;
}
.fd .trip {
  display:grid;
  grid-template-columns:52px minmax(0,1fr) auto;
  gap:16px;
  align-items:center;
  background:#fff;
  border-radius:14px;
  padding:14px 18px 14px 14px;
}
.fd .trip i {
  width:52px;
  height:52px;
  border-radius:11px;
  display:grid;
  place-items:center;
  color:#fff;
}
.fd .trip b {
  display:block;
  font-weight:650;
  line-height:1.35;
}
.fd .trip small {
  font-size:14px;
  color:#516a6d;
}
.fd .trip>svg {
  color:#7a9194;
}
.fd .tabs {
  display:grid;
  grid-template-columns:repeat(4,1fr);
  padding-top:14px;
  justify-items:center;
  font-size:12px;
  font-weight:600;
  color:#516a6d;
}
.fd .tabs div {
  display:grid;
  justify-items:center;
  gap:6px;
}
.fd .tabs div:first-child {
  color:#0c7478;
}
@media (max-width:1000px) {
  .fd .bar {
    grid-template-columns:minmax(0,1fr) minmax(0,1fr);
    gap:16px 24px;
  }
  .fd .find {
    grid-column:1/-1;
  }
  .fd .lay {
    grid-template-columns:minmax(0,1fr);
    gap:40px;
  }
}
@media (max-width:760px) {
  .fd .hero {
    padding-top:calc(72px + 40px);
  }
  .fd .bar {
    grid-template-columns:minmax(0,1fr);
    padding:16px;
  }
  .fd .main {
    grid-template-columns:minmax(0,1fr);
    grid-template-rows:290px 330px;
    height:auto;
  }
  .fd .grid {
    grid-template-columns:repeat(auto-fill,minmax(54px,1fr));
    grid-auto-rows:54px;
    padding:12px;
  }
  .fd .art {
    border-left:0;
    border-top:1px solid var(--line);
  }
  .fd .mock {
    padding:16px;
  }
}

.fd .sec, .fd .end, .fd .hero { scroll-margin-top: 72px; }
.fd .credit { text-align: center; color: var(--mute); font-size: 14px; padding: 20px 20px 36px; }
.fd .credit a { text-decoration: underline; }
`;
