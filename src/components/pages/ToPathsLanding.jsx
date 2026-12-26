import React, { useEffect, useRef } from "react";

/* Ported from to-paths.html. The markup and demo script are the original ones;
   all CSS is scoped under .tpa. Navbar and Footer come from LandingLayout. */
export default function ToPathsLanding() {
  const host = useRef(null);

  useEffect(() => {
    document.title = "To Paths for Figma, by Explified";
    let meta = document.querySelector('meta[name="description"]');
    if (!meta) {
      meta = document.createElement("meta");
      meta.name = "description";
      document.head.appendChild(meta);
    }
    meta.content =
      "Place and distribute objects along any vector path in Figma, with control over spacing, rotation, direction and flip.";

    // A fresh node per mount, so React StrictMode never binds events twice
    const root = document.createElement("div");
    root.innerHTML = MARKUP;
    host.current.appendChild(root);
    const stop = runDemo(root);

    return () => {
      stop();
      root.remove();
      document.title = "Explified";
    };
  }, []);

  return (
    <div className="tpa">
      <style>{CSS}</style>
      <div ref={host} />
    </div>
  );
}

const MARKUP = String.raw`<div class="sky" aria-hidden="true"></div>
<main>
<section class="hero">
<div class="wrap"><div class="top split"><h1><span>Any object.</span><span>Any path. Evenly spaced.</span></h1><div><p class="lead">To Paths places and distributes your objects along a vector path, so you never nudge twenty copies into a curve by hand.</p><div class="cta"><a class="btn go" href="https://www.figma.com/community/plugin/1664317792710765235/to-paths" target="_blank" rel="noopener noreferrer">Open in Figma</a><a class="btn" href="#try">Try it here</a></div></div></div>

<div class="panel work" id="try"><div class="stage"><svg id="sv" viewBox="0 0 880 640" role="img" aria-label="Objects arranged along an editable path"></svg></div>
<div class="side"><div><span class="lab">Path</span><div class="seg" id="pt" role="group" aria-label="Path"><button type="button" data-v="wave" aria-pressed="true">Wave</button><button type="button" data-v="arc" aria-pressed="false">Arc</button><button type="button" data-v="circle" aria-pressed="false">Circle</button><button type="button" data-v="spiral" aria-pressed="false">Spiral</button></div></div><div><span class="lab">Object</span><div class="obj" id="obj" role="group" aria-label="Object"></div></div><div class="cols2"><div><div class="row"><label class="lab" for="cnt">Count</label><output id="cnt-o"></output></div><input type="range" id="cnt" min="2" max="60" step="1" data-val="22"/></div><div><div class="row"><label class="lab" for="siz">Size</label><output id="siz-o"></output></div><input type="range" id="siz" min="14" max="90" step="2" data-val="46"/></div><div><div class="row"><label class="lab" for="st">Start</label><output id="st-o"></output></div><input type="range" id="st" min="0" max="100" step="1" data-val="0"/></div><div><div class="row"><label class="lab" for="en">End</label><output id="en-o"></output></div><input type="range" id="en" min="0" max="100" step="1" data-val="100"/></div></div><div><div class="row"><label class="lab" for="rot">Extra rotation</label><output id="rot-o"></output></div><input type="range" id="rot" min="-180" max="180" step="5" data-val="0"/></div><div><button type="button" class="tog" id="fol" aria-pressed="true">Follow the path<i></i></button><button type="button" class="tog" id="rev" aria-pressed="false">Reverse direction<i></i></button><button type="button" class="tog" id="flp" aria-pressed="false">Flip objects<i></i></button></div><button type="button" class="btn sm go" id="dl">Download SVG</button></div></div>
<p class="note">Drag the white handles to bend the wave or arc. This demo runs in your browser; the plugin works with the vector paths and layers in your Figma file.</p></div>
</section>

<section class="sec" id="compare">
<div class="wrap">
<div class="head"><h2><span>Same path, same arrows.</span><span>Four settings.</span></h2></div><div class="tri" id="tri"></div></div>
</section>

<section class="sec" id="uses">
<div class="wrap">
<div class="head"><h2>Things that are tedious by hand</h2></div><div class="big" id="big"></div></div>
</section>

<section class="sec" id="how">
<div class="wrap">
<div class="head"><h2>From one object to a line of them</h2></div><ol class="steps"><li><b>1</b><h3>Select</h3><p>Pick a vector path and the objects to place on it.</p></li><li><b>2</b><h3>Adjust</h3><p>Set the spacing, rotation, direction and flip with a live preview.</p></li><li><b>3</b><h3>Apply</h3><p>The objects land on the path, evenly distributed.</p></li></ol></div>
</section></main>
<section class="end">
<div class="wrap"><h2><span>Draw the line.</span><span>Let everything else follow it.</span></h2><p class="lead">Select a path, select your objects, line them up.</p><a class="btn go" href="https://www.figma.com/community/plugin/1664317792710765235/to-paths" target="_blank" rel="noopener noreferrer">Open To Paths in Figma</a></div>
</section><div id="say" class="sr" role="status" aria-live="polite"></div>`;

/* The original page script, limited to elements inside root */
function runDemo(root) {
  const $ = (s, r) => (r || root).querySelector(s),
    $$ = (s, r) => [...(r || root).querySelectorAll(s)];
  $$("[data-val]").forEach((e) => {
    e.value = e.dataset.val;
  });
  function save(blob, name) {
    const a = document.createElement("a");
    a.href = URL.createObjectURL(blob);
    a.download = name;
    document.body.appendChild(a);
    a.click();
    a.remove();
    setTimeout(() => URL.revokeObjectURL(a.href), 4000);
  }
  function seg(id, cb) {
    const bs = $$("#" + id + " button");
    bs.forEach((b) =>
      b.addEventListener("click", () => {
        bs.forEach((x) => x.setAttribute("aria-pressed", x === b));
        cb(b.dataset.v, b);
      }),
    );
    return (v) =>
      bs.forEach((x) => x.setAttribute("aria-pressed", x.dataset.v === v));
  }
  const say = (t) => {
    const e = $("#say");
    if (e) e.textContent = t;
  };
  const RM = matchMedia("(prefers-reduced-motion: reduce)"),
    ESC = (s) =>
      String(s).replace(
        /[&<>"]/g,
        (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" })[c],
      );
  function rng(id, fmt, cb) {
    const e = $("#" + id),
      o = $("#" + id + "-o"),
      f = () => {
        if (o) o.textContent = fmt(+e.value);
      };
    e.addEventListener("input", () => {
      f();
      cb(+e.value);
    });
    f();
    return (v) => {
      e.value = v;
      f();
    };
  }
  function tog(id, cb) {
    const b = $("#" + id);
    b.addEventListener("click", () => {
      const v = b.getAttribute("aria-pressed") !== "true";
      b.setAttribute("aria-pressed", v);
      cb(v);
    });
    return (v) => b.setAttribute("aria-pressed", !!v);
  }
  async function copy(t, b, done) {
    let ok = true;
    try {
      await navigator.clipboard.writeText(t);
    } catch (e) {
      const a = document.createElement("textarea");
      a.value = t;
      a.style.position = "fixed";
      document.body.appendChild(a);
      a.select();
      ok = document.execCommand("copy");
      a.remove();
    }
    if (b) {
      const o = b.dataset.o || (b.dataset.o = b.textContent);
      b.textContent = ok ? done || "Copied" : "Copy blocked";
      clearTimeout(b._t);
      b._t = setTimeout(() => (b.textContent = o), 1500);
    }
    say(ok ? "Copied" : "Copy blocked");
  }
  const mkc = (w, h) => {
    const c = document.createElement("canvas");
    c.width = w;
    c.height = h;
    return c;
  };
  const FONT = '"Inter Variable",Inter,system-ui,sans-serif';
  const saveSvg = (s, n) => {
    save(new Blob([s], { type: "image/svg+xml" }), n);
    say("SVG downloaded");
  };
  const blobOf = (c, t, q) =>
    new Promise((r) => c.toBlob(r, t || "image/png", q));
  const bytes = async (b) => new Uint8Array(await b.arrayBuffer());
  const fontsReady = (cb) => {
    if (document.fonts && document.fonts.load)
      Promise.all(
        [400, 600, 700, 800].map((w) =>
          document.fonts.load(w + ' 40px "Inter Variable"').catch(() => {}),
        ),
      ).then(cb);
  };

  const O = {
    arrow: '<path d="M-34-16H4v-18L38 0 4 34V16h-38z" fill="#4fe0dd"/>',
    leaf: '<path d="M-38 6C-22-34 18-34 38-6 18 30-18 30-38 6z" fill="#5cc48a"/><path d="M-38 6C-12 0 12-4 30-7" stroke="#14532d" stroke-width="4" fill="none"/>',
    dot: '<circle r="30" fill="#f2a63b"/>',
    star: '<path d="M0-38l11 26 28 2-21 19 6 28L0 22l-24 15 6-28-21-19 28-2z" fill="#ffd166"/>',
    bird: '<path d="M-36-6c14-14 28-8 36 6C8-14 24-20 38-10 24-8 12 2 4 18-6 4-20-4-36-6z" fill="#ff8fa3"/>',
    pill: '<rect x="-34" y="-14" width="68" height="28" rx="14" fill="#8f7bff"/><circle cx="20" r="8" fill="#fff"/>',
  };
  let S = {
      pt: "wave",
      o: "arrow",
      cnt: 22,
      siz: 46,
      st: 0,
      en: 100,
      rot: 0,
      fol: true,
      rev: false,
      flp: false,
    },
    H = {
      wave: [
        [60, 420],
        [260, 60],
        [430, 600],
        [640, 60],
        [820, 330],
      ],
      arc: [
        [90, 520],
        [440, -60],
        [790, 520],
      ],
    };
  const f = (v) => +v.toFixed(2);
  function pathOf() {
    if (S.pt === "wave") {
      const h = H.wave,
        m = [(h[1][0] + h[2][0]) / 2, (h[1][1] + h[2][1]) / 2],
        n = [(h[2][0] + h[3][0]) / 2, (h[2][1] + h[3][1]) / 2];
      return `M${h[0]}Q${h[1]} ${m}Q${h[2]} ${n}Q${h[3]} ${h[4]}`;
    }
    if (S.pt === "arc") return `M${H.arc[0]}Q${H.arc[1]} ${H.arc[2]}`;
    if (S.pt === "circle") return "M440 100a220 220 0 1 1-.01 0z";
    let d = "";
    for (let i = 0; i <= 160; i++) {
      const a = (i / 160) * Math.PI * 5.2,
        r = 34 + i * 1.52;
      d +=
        (i ? "L" : "M") +
        f(440 + Math.cos(a) * r) +
        " " +
        f(320 + Math.sin(a) * r);
    }
    return d;
  }
  const meas = document.createElementNS("http://www.w3.org/2000/svg", "path");
  function along(d, s, o) {
    meas.setAttribute("d", d);
    const L = meas.getTotalLength(),
      closed = /z\s*$/.test(d) && s.en - s.st >= 100,
      a = Math.min(s.st, s.en) / 100,
      b = Math.max(s.st, s.en) / 100,
      n = s.cnt;
    let r = "";
    for (let i = 0; i < n; i++) {
      let t = a + (b - a) * (n > 1 ? i / (closed ? n : n - 1) : 0);
      if (s.rev) t = a + b - t;
      const p = meas.getPointAtLength(L * t),
        q = meas.getPointAtLength(Math.min(L, L * t + 0.8)),
        w = meas.getPointAtLength(Math.max(0, L * t - 0.8));
      let g = s.fol ? (Math.atan2(q.y - w.y, q.x - w.x) * 180) / Math.PI : 0;
      if (s.rev && s.fol) g += 180;
      const k = s.siz / 80;
      r += `<g transform="translate(${f(p.x)} ${f(p.y)}) rotate(${f(g + s.rot)}) scale(${f(k)} ${f(s.flp ? -k : k)})">${o}</g>`;
    }
    return r;
  }
  function draw() {
    const d = pathOf(),
      h = H[S.pt] || [];
    let g = "";
    if (h.length) {
      g =
        `<path d="M${h.join("L")}" fill="none" stroke="#4b6164" stroke-dasharray="4 5"/>` +
        h
          .map(
            (p, i) =>
              `<g class="h" data-i="${i}"><circle cx="${p[0]}" cy="${Math.max(12, Math.min(628, p[1]))}" r="24" fill="transparent"/><circle cx="${p[0]}" cy="${Math.max(12, Math.min(628, p[1]))}" r="8" fill="#fff" stroke="#0f7f83" stroke-width="3"/></g>`,
          )
          .join("");
    }
    $("#sv").innerHTML =
      `<path d="${d}" fill="none" stroke="#2f6a6c" stroke-width="2"/>${along(d, S, O[S.o])}${g}`;
  }
  const sv = $("#sv");
  let dr = null;
  const at = (e) => {
    const p = sv.createSVGPoint();
    p.x = e.clientX;
    p.y = e.clientY;
    const q = p.matrixTransform(sv.getScreenCTM().inverse());
    return [Math.max(10, Math.min(870, q.x)), Math.max(10, Math.min(630, q.y))];
  };
  sv.addEventListener("pointerdown", (e) => {
    const h = e.target.closest(".h");
    if (!h) return;
    dr = +h.dataset.i;
    sv.setPointerCapture(e.pointerId);
    e.preventDefault();
  });
  sv.addEventListener("pointermove", (e) => {
    if (dr === null) return;
    H[S.pt][dr] = at(e).map(Math.round);
    draw();
  });
  ["pointerup", "pointercancel"].forEach((n) =>
    sv.addEventListener(n, () => {
      dr = null;
    }),
  );
  $("#obj").innerHTML = Object.keys(O)
    .map(
      (k) =>
        `<button type="button" aria-label="${k}" aria-pressed="${k === S.o}"><svg viewBox="-44 -44 88 88" aria-hidden="true">${O[k]}</svg></button>`,
    )
    .join("");
  $$("#obj button").forEach(
    (b, i) =>
      (b.onclick = () => {
        S.o = Object.keys(O)[i];
        $$("#obj button").forEach((x) =>
          x.setAttribute("aria-pressed", x === b),
        );
        draw();
      }),
  );
  const q = (k) => (v) => {
    S[k] = v;
    draw();
  };
  seg("pt", q("pt"));
  rng("cnt", (v) => v, q("cnt"));
  rng("siz", (v) => v + " px", q("siz"));
  rng("st", (v) => v + "%", q("st"));
  rng("en", (v) => v + "%", q("en"));
  rng("rot", (v) => v + "°", q("rot"));
  ["fol", "rev", "flp"].forEach((k) => tog(k, q(k)));
  $("#dl").onclick = () =>
    saveSvg(
      `<svg xmlns="http://www.w3.org/2000/svg" width="880" height="640" viewBox="0 0 880 640">${along(pathOf(), S, O[S.o])}</svg>`,
      "on-path.svg",
    );
  const B = {
      cnt: 8,
      siz: 34,
      st: 0,
      en: 100,
      rot: 0,
      fol: true,
      rev: false,
      flp: false,
    },
    C = "M36 150Q90 10 150 100T264 50";
  $("#tri").innerHTML = [
    ["Follow on", "Each arrow turns with the curve.", {}],
    ["Follow off", "Every arrow keeps its angle.", { fol: false }],
    ["Reversed", "Same places, heading the other way.", { rev: true }],
    ["Turned 90°", "Rotation adds to the path’s own angle.", { rot: 90 }],
  ]
    .map(
      (x) =>
        `<div><svg viewBox="0 0 300 190" aria-hidden="true"><path d="${C}" fill="none" stroke="#2f6a6c" stroke-width="1.500"/>${along(C, { ...B, ...x[2] }, O.arrow)}</svg><h3>${x[0]}</h3><p>${x[1]}</p></div>`,
    )
    .join("");
  const ring = (r, cx = 200, cy = 150) =>
      `M${cx} ${cy - r}a${r} ${r} 0 1 1-.01 0z`,
    tick = '<rect x="-2.500" y="-40" width="5" height="80" fill="#12292b"/>',
    seat =
      '<rect x="-26" y="-22" width="52" height="40" rx="10" fill="#e4572e"/><rect x="-30" y="12" width="60" height="12" rx="6" fill="#8f2a12"/>';
  $("#big").innerHTML = [
    [
      "Dials and gauges",
      `<rect width="400" height="300" fill="#eef4f3"/><circle cx="200" cy="150" r="116" fill="#fff"/>${along(ring(100), { ...B, cnt: 60, siz: 12 }, tick)}${along(ring(96), { ...B, cnt: 12, siz: 24 }, tick)}<path d="M200 150V82M200 150l46 26" stroke="#0f7f83" stroke-width="7" stroke-linecap="round"/><circle cx="200" cy="150" r="9" fill="#0f7f83"/>`,
    ],
    [
      "Seating plans",
      `<rect width="400" height="300" fill="#fff1dd"/><rect x="130" y="246" width="140" height="34" rx="8" fill="#4a1030"/>${[90, 130, 170, 210].map((r, i) => along(`M${200 - r} 262A${r} ${r} 0 0 1 ${200 + r} 262`, { ...B, cnt: 7 + i * 3, siz: 22, st: 9, en: 91 }, seat)).join("")}`,
    ],
    [
      "Wreaths and borders",
      `<rect width="400" height="300" fill="#12382b"/>${along(ring(98), { ...B, cnt: 26, siz: 46, rot: -32 }, O.leaf)}${along(ring(86), { ...B, cnt: 22, siz: 34, rot: 34 }, O.leaf.replace("#5cc48a", "#a5d67a"))}<text x="200" y="164" text-anchor="middle" font-size="42" font-weight="750" letter-spacing="-1.500" fill="#fff">Nora</text>`,
    ],
  ]
    .map(
      (x) =>
        `<div><svg viewBox="0 0 400 300" aria-hidden="true">${x[1]}</svg><h3>${x[0]}</h3></div>`,
    )
    .join("");
  draw();

  return () => {};
}

const CSS = String.raw`@import url("https://fonts.googleapis.com/css2?family=Inter:wght@100..900&display=swap");
.tpa { --bg:#010404;--panel:#071112;--panel2:#0c1a1b;--line:#17302f;--line2:#2a4c4b;--ink:#fff;--mute:#a3b3b6;--dim:#74838d;--teal:#23b5b8;--aqua:#4fe0dd;--r:20px;color-scheme:dark }
.tpa * { box-sizing:border-box }
.tpa { background:var(--bg);color:var(--ink);font-family:"Inter Variable",Inter,system-ui,sans-serif;font-size:17px;line-height:1.6;-webkit-font-smoothing:antialiased;overflow-x:clip;position:relative }
:where(.tpa) :where(a) { color:inherit;text-decoration:none }
.tpa a:hover { color:var(--aqua) }
:where(.tpa) :where(button,input) { font:inherit;color:inherit }
:where(.tpa) button { cursor:pointer }
.tpa :focus-visible { outline:2px solid var(--aqua);outline-offset:3px }
:where(.tpa) :where(h1,h2,h3,p,ul,ol,dl,dd,figure) { margin:0;padding:0 }
:where(.tpa) :where(ul,ol) { list-style:none }
.tpa .wrap { width:100%;max-width:1280px;margin:0 auto;padding:0 40px }
.tpa .sky { position:absolute;inset:0 0 auto 0;height:980px;pointer-events:none;background:radial-gradient(620px 520px at 88% 12%,rgba(24,92,94,.55),transparent 70%),radial-gradient(720px 560px at 12% 46%,rgba(18,72,74,.5),transparent 70%) }
.tpa .sky:after { content:"";position:absolute;inset:0;background:linear-gradient(rgba(120,220,220,.07) 1px,transparent 1px) 0 0/70px 70px,linear-gradient(90deg,rgba(120,220,220,.07) 1px,transparent 1px) 0 0/70px 70px;-webkit-mask-image:linear-gradient(#000,transparent 85%);mask-image:linear-gradient(#000,transparent 85%) }
.tpa .btn { display:inline-flex;align-items:center;justify-content:center;gap:10px;min-height:52px;padding:0 30px;border-radius:99px;border:1px solid var(--line2);background:rgba(1,4,4,.5);font-size:16px;font-weight:600;white-space:nowrap;transition:background .15s,border-color .15s }
.tpa .btn:hover { border-color:var(--aqua);color:#fff }
.tpa .btn.go { background:var(--teal);border-color:var(--teal);color:#001314;box-shadow:0 0 34px rgba(35,181,184,.38) }
.tpa .btn.go:hover { background:var(--aqua);border-color:var(--aqua);color:#001314 }
.tpa .btn.sm { min-height:44px;padding:0 20px;font-size:15px;box-shadow:none }
.tpa .btn:disabled { opacity:.45;cursor:not-allowed }
.tpa h1 { font-size:clamp(40px,6vw,82px);line-height:1.03;letter-spacing:-.045em;font-weight:700;text-wrap:balance }
.tpa h1 span { display:block }
.tpa h1 span+span,
.tpa h2 span+span { color:var(--dim) }
.tpa h2 { font-size:clamp(30px,4vw,52px);line-height:1.08;letter-spacing:-.038em;font-weight:700;text-wrap:balance }
.tpa h2 span { display:block }
:where(.tpa) h3 { font-size:20px;line-height:1.3;letter-spacing:-.015em;font-weight:650 }
.tpa .lead { font-size:clamp(17px,1.5vw,20px);line-height:1.55;color:var(--mute);max-width:58ch;text-wrap:pretty }
.tpa .mute { color:var(--mute) }
.tpa .small { font-size:14px;line-height:1.5 }
.tpa .cta { display:flex;flex-wrap:wrap;gap:14px }
.tpa .sec { position:relative;padding:120px 0 0 }
.tpa .head { display:grid;gap:18px;margin-bottom:52px }
.tpa .panel { background:var(--panel);border:1px solid var(--line);border-radius:var(--r) }
.tpa .seg { display:flex;flex-wrap:wrap;gap:6px }
.tpa .seg button { min-height:44px;padding:0 15px;border-radius:10px;border:1px solid var(--line);background:var(--panel2);font-size:14px;font-weight:550;color:var(--mute) }
.tpa .seg button:hover { border-color:var(--line2);color:#fff }
.tpa .seg button[aria-pressed=true] { background:#0d3536;border-color:var(--teal);color:#fff }
.tpa .lab { display:block;font-size:14px;font-weight:600;margin-bottom:9px }
.tpa .row { display:flex;justify-content:space-between;align-items:baseline;gap:12px }
.tpa .row output { font-size:14px;color:var(--aqua);font-variant-numeric:tabular-nums }
.tpa .field { width:100%;min-height:52px;padding:0 18px;border-radius:12px;border:1px solid var(--line2);background:#030a0b;font-size:16px }
.tpa .field::placeholder { color:#7f9094 }
.tpa input[type=range] { -webkit-appearance:none;appearance:none;width:100%;height:32px;background:none;margin:0;display:block;cursor:pointer }
.tpa input[type=range]::-webkit-slider-runnable-track { height:4px;border-radius:4px;background:var(--line2) }
.tpa input[type=range]::-moz-range-track { height:4px;border-radius:4px;background:var(--line2) }
.tpa input[type=range]::-webkit-slider-thumb { -webkit-appearance:none;width:20px;height:20px;margin-top:-8px;border-radius:50%;background:var(--aqua);border:4px solid #06292a }
.tpa input[type=range]::-moz-range-thumb { width:13px;height:13px;border-radius:50%;background:var(--aqua);border:4px solid #06292a }
.tpa input[type=color] { width:44px;height:44px;padding:0;border:1px solid var(--line2);border-radius:10px;background:none;overflow:hidden;cursor:pointer }
.tpa input[type=color]::-webkit-color-swatch-wrapper { padding:0 }
.tpa input[type=color]::-webkit-color-swatch { border:0 }
.tpa input[type=color]::-moz-color-swatch { border:0 }
.tpa .steps { display:grid;grid-template-columns:repeat(3,minmax(0,1fr));border-top:1px solid var(--line2) }
.tpa .steps li { padding:28px 36px 0 0 }
.tpa .steps li+li { padding-left:36px;border-left:1px solid var(--line) }
.tpa .steps b { display:block;font-size:44px;line-height:1;letter-spacing:-.04em;color:var(--teal);margin-bottom:22px }
.tpa .steps p { margin-top:8px;color:var(--mute);max-width:36ch }
.tpa .end { margin-top:130px;border-top:1px solid var(--line);background:radial-gradient(760px 380px at 50% 100%,rgba(24,92,94,.6),transparent 72%) }
.tpa .end .wrap { padding-top:104px;padding-bottom:104px;display:grid;justify-items:center;text-align:center;gap:26px }
.tpa .sr { position:absolute;width:1px;height:1px;overflow:hidden;clip-path:inset(50%);white-space:nowrap }
@media (max-width:900px) {
.tpa .wrap { padding:0 20px }
.tpa .sec { padding-top:88px }
.tpa .head { margin-bottom:36px }
.tpa .steps { grid-template-columns:minmax(0,1fr);border:0 }
.tpa .steps li,
.tpa .steps li+li { border:0;border-top:1px solid var(--line2);padding:22px 0 26px;display:grid;grid-template-columns:56px 1fr;column-gap:8px }
.tpa .steps b { font-size:36px;grid-row:span 2 }
}
@media (prefers-reduced-motion:reduce) {
.tpa * { transition:none!important;animation:none!important }
}
.tpa .hero { position:relative;padding:68px 0 0 }
.tpa .top { display:grid;gap:26px;margin-bottom:48px }
.tpa .top.split { grid-template-columns:minmax(0,1.5fr) minmax(0,1fr);gap:56px;align-items:end }
.tpa .top.split .lead { margin-bottom:26px }
.tpa .top.mid { justify-items:center;text-align:center }
.tpa .top.mid .cta { justify-content:center }
.tpa .top .under { display:flex;flex-wrap:wrap;gap:24px 60px;align-items:center;justify-content:space-between }
.tpa .work { display:grid;grid-template-columns:minmax(0,1fr) 324px;overflow:hidden;box-shadow:0 0 100px rgba(20,90,92,.38) }
.tpa .work.flip { grid-template-columns:324px minmax(0,1fr) }
.tpa .stage { min-width:0;position:relative;background:#0b1213 }
.tpa .side { padding:24px;display:grid;gap:22px;align-content:start;min-width:0 }
.tpa .work>.side+.stage,
.tpa .work>.stage+.side { border-left:1px solid var(--line) }
.tpa .side .seg button { padding:0 12px }
.tpa .side .btn { padding:0 14px }
.tpa .acts { display:grid;gap:8px }
.tpa .acts.two { grid-template-columns:repeat(2,minmax(0,1fr)) }
.tpa .note { margin-top:18px;color:var(--mute);font-size:15px;max-width:84ch }
.tpa .tog { display:flex;justify-content:space-between;align-items:center;gap:14px;width:100%;min-height:44px;padding:0;border:0;background:none;font-size:14px;font-weight:600;text-align:left }
.tpa .tog i { flex:none;width:44px;height:26px;border-radius:99px;background:#1d3334;border:1px solid var(--line2);position:relative }
.tpa .tog i:after { content:"";position:absolute;left:3px;top:3px;width:18px;height:18px;border-radius:50%;background:#8fa3a6;transition:transform .15s }
.tpa .tog[aria-pressed=true] i { background:var(--teal);border-color:var(--teal) }
.tpa .tog[aria-pressed=true] i:after { transform:translateX(18px);background:#001314 }
.tpa .pick { display:flex;align-items:center;justify-content:center;min-height:48px;padding:0 14px;border-radius:12px;border:1px dashed var(--line2);font-size:14px;font-weight:600;cursor:pointer;text-align:center }
.tpa .pick:hover { border-color:var(--aqua) }
.tpa .pick:focus-within { outline:2px solid var(--aqua);outline-offset:3px }
.tpa .cols2 { display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:14px }
.tpa .clr { display:flex;align-items:center;gap:10px;font-size:14px;font-weight:600 }
.tpa .duo { display:grid;grid-template-columns:minmax(0,1fr) minmax(0,1.25fr);gap:80px;align-items:center }
.tpa .duo .head { margin:0 }
.tpa .list { border-top:1px solid var(--line2) }
.tpa .list>* { padding:22px 0;border-bottom:1px solid var(--line) }
.tpa .list p,
.tpa .list dd { color:var(--mute);margin-top:6px;max-width:58ch }
.tpa .list dt { font-size:20px;font-weight:650;letter-spacing:-.015em }
.tpa .feat { display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:44px 48px }
.tpa .feat p { color:var(--mute);margin-top:8px }
.tpa .code { margin:0;padding:22px;overflow:auto;font:13.500px/1.65 ui-monospace,SFMono-Regular,Menlo,Consolas,monospace;color:#cfe3e3;background:#030a0b;white-space:pre;tab-size:2 }
@media (max-width:1000px) {
.tpa .work,
.tpa .work.flip,
.tpa .duo,
.tpa .top.split { grid-template-columns:minmax(0,1fr) }
.tpa .duo { gap:40px }
.tpa .top.split { gap:26px }
.tpa .work>.side+.stage,
.tpa .work>.stage+.side { border-left:0;border-top:1px solid var(--line) }
.tpa .feat { grid-template-columns:repeat(2,minmax(0,1fr)) }
}
@media (max-width:900px) {
.tpa .hero { padding-top:40px }
}
@media (max-width:620px) {
.tpa .feat { grid-template-columns:minmax(0,1fr);gap:28px }
.tpa .side { padding:20px 18px }
}
.tpa .stage { min-height:640px;background:#0a1213;background-image:radial-gradient(#1f3536 1.300px,transparent 1.300px);background-size:26px 26px;overflow:hidden }
.tpa .stage svg { position:absolute;inset:0;width:100%;height:100%;display:block;touch-action:none }
.tpa .stage .h { cursor:grab }
.tpa .obj { display:grid;grid-template-columns:repeat(6,minmax(0,1fr));gap:6px }
.tpa .obj button { height:46px;padding:0;border-radius:10px;border:1px solid var(--line);background:var(--panel2);display:grid;place-items:center }
.tpa .obj button[aria-pressed=true] { background:#0d3536;border-color:var(--teal) }
.tpa .obj svg { width:28px;height:28px }
.tpa .tri { display:grid;grid-template-columns:repeat(4,minmax(0,1fr));gap:22px }
.tpa .tri svg { width:100%;height:auto;display:block;background:var(--panel);border:1px solid var(--line);border-radius:16px }
.tpa .tri h3 { margin-top:16px }
.tpa .tri p { color:var(--mute);margin-top:4px;font-size:16px }
.tpa .big { display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:24px }
.tpa .big svg { width:100%;height:auto;display:block;border-radius:18px }
.tpa .big h3 { margin-top:18px }
@media (max-width:1000px) {
.tpa .stage { min-height:0;aspect-ratio:88/64 }
.tpa .tri { grid-template-columns:repeat(2,minmax(0,1fr)) }
.tpa .big { grid-template-columns:minmax(0,1fr) }
}
.tpa .hero { padding-top:144px }
.tpa #try, .tpa .sec { scroll-margin-top:96px }
@media (max-width:900px) { .tpa .hero { padding-top:112px } }
`;
