import React, { useEffect, useRef } from "react";

/* Ported from interactions-clone.html. The markup and demo script are the original ones;
   all CSS is scoped under .icl. Navbar and Footer come from LandingLayout. */
export default function InteractionsCloneLanding() {
  const host = useRef(null);

  useEffect(() => {
    document.title = "Interactions Clone for Figma, by Explified";
    let meta = document.querySelector('meta[name="description"]');
    if (!meta) {
      meta = document.createElement("meta");
      meta.name = "description";
      document.head.appendChild(meta);
    }
    meta.content =
      "Copy prototype interactions from one object and apply them to many frames, components, variants and instances, with a compatibility check first.";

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
    <div className="icl">
      <style>{CSS}</style>
      <div ref={host} />
    </div>
  );
}

const MARKUP = String.raw`<div class="sky" aria-hidden="true"></div>
<main>
<section class="hero">
<div class="wrap"><div class="top"><h1><span>One button is wired.</span><span>Now the other forty are too.</span></h1><div class="under"><p class="lead">Interactions Clone copies prototype interactions from a source object and applies them across frames, components, variants and instances.</p><div class="cta"><a class="btn go" href="https://www.figma.com/community/plugin/1677024299449033121/interactions-clone" target="_blank" rel="noopener noreferrer">Open in Figma</a><a class="btn" href="#try">Try it here</a></div></div></div>

<div class="panel board" id="try"><svg id="wires" aria-hidden="true"></svg>
<div class="src" id="src"><h3>Source</h3><div class="demo"><b class="hov" id="sb">Add to bag</b></div><div class="ix"><button type="button" class="tog" id="i0" aria-pressed="true">While hovering, lift<i></i></button><button type="button" class="tog" id="i1" aria-pressed="true">While pressing, shrink<i></i></button><button type="button" class="tog" id="i2" aria-pressed="false">On click, change to Added<i></i></button></div></div>
<div class="tg"><div class="row"><h3>Targets</h3><button type="button" class="btn sm" id="all">Select all</button></div><div class="tgs" id="tgs"></div><div class="foot2"><p id="msg" role="status"></p><div class="cta"><button type="button" class="btn sm" id="rst">Reset</button><button type="button" class="btn sm go" id="go">Clone interactions</button></div></div></div></div>
<p class="note">Clone, then hover, press and click the targets: they really do respond. This is a browser demo; the plugin copies real prototype interactions in your Figma file.</p></div>
</section>

<section class="sec" id="check">
<div class="wrap duo">
<div class="head"><h2><span>It looks</span><span>before it leaps.</span></h2><p class="lead">You see the source and its detected interactions first. Then each target is checked for compatibility, so a bulk update doesn’t leave surprises behind.</p></div><ul class="panel rep" id="rep"></ul></div>
</section>

<section class="sec" id="maths">
<div class="wrap sum">
<div class="head" style="margin:0"><h2><span>Do the sum</span><span>for your own prototype.</span></h2><div><div class="row"><label class="lab" for="a">Objects to wire</label><output id="a-o"></output></div><input type="range" id="a" min="2" max="120" step="1" data-val="40"/></div><div><div class="row"><label class="lab" for="b">Interactions on each</label><output id="b-o"></output></div><input type="range" id="b" min="1" max="6" step="1" data-val="3"/></div><div><div class="row"><label class="lab" for="c">Seconds to add one by hand</label><output id="c-o"></output></div><input type="range" id="c" min="5" max="40" step="1" data-val="15"/></div></div><div><div class="n" id="tot"></div><p class="lead" id="tots" style="margin-top:14px"></p></div></div>
</section>

<section class="sec" id="how">
<div class="wrap">
<div class="head"><h2>Copy, check, apply</h2></div><ol class="steps"><li><b>1</b><h3>Pick the source</h3><p>Select the object that already works and review its interactions.</p></li><li><b>2</b><h3>Pick the targets</h3><p>Select frames, components, variants or instances to match.</p></li><li><b>3</b><h3>Apply</h3><p>Compatible targets get the interactions in one go.</p></li></ol></div>
</section></main>
<section class="end">
<div class="wrap"><h2><span>Wire it once.</span><span>Clone it everywhere else.</span></h2><p class="lead">Pick a source, pick the targets, get your afternoon back.</p><a class="btn go" href="https://www.figma.com/community/plugin/1677024299449033121/interactions-clone" target="_blank" rel="noopener noreferrer">Open Interactions Clone in Figma</a></div>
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

  const T = [
    ["Buy now", "Instance", 1],
    ["Subscribe", "Component", 1],
    ["Save", "Variant", 1],
    ["Book seat", "Instance", 1],
    ["Join", "Instance", 1],
    ["Checkout", "Frame", 0],
    ["Follow", "Variant", 1],
    ["Reserve", "Frame", 0],
    ["Notify me", "Component", 1],
  ];
  let I = [true, true, false],
    sel = new Set([0, 1, 2, 3, 5]),
    wired = {},
    added = {};
  const ok = (i) => !(I[2] && !T[i][2]);
  $("#tgs").innerHTML = T.map(
    (t, i) =>
      `<button type="button" class="cardt" data-i="${i}"><b>${t[0]}</b><small>${t[1]}</small><em></em></button>`,
  ).join("");
  const C = $$(".cardt");
  function draw() {
    C.forEach((c, i) => {
      const w = wired[i],
        s = sel.has(i),
        bad = s && !w && !ok(i);
      c.setAttribute("aria-pressed", s || !!w);
      c.dataset.bad = bad ? 1 : 0;
      c.dataset.wired = w ? 1 : 0;
      c.classList.toggle("live", !!(w && w[0]));
      $("em", c).textContent = w
        ? "Cloned"
        : bad
          ? "Can’t apply"
          : s
            ? "Ready"
            : "";
      $("b", c).textContent = added[i] ? "Added" : T[i][0];
    });
    const p = [...sel].filter((i) => !wired[i]),
      g = p.filter(ok).length,
      b = p.length - g,
      n = I.filter(Boolean).length,
      W = Object.keys(wired).length;
    $("#go").disabled = !g || !n;
    $("#go").textContent =
      g && n ? `Clone to ${g} target${g > 1 ? "s" : ""}` : "Clone interactions";
    $("#all").textContent =
      p.length + W === T.length ? "Clear selection" : "Select all";
    $("#msg").textContent = !n
      ? "Turn on at least one interaction to copy."
      : b
        ? `${b} plain frame${b > 1 ? "s have" : " has"} no variants to change to, so ${b > 1 ? "they’ll" : "it’ll"} be left alone.`
        : g
          ? `${n} interaction${n > 1 ? "s" : ""}, ${g} compatible target${g > 1 ? "s" : ""}.`
          : W
            ? `${W} target${W > 1 ? "s" : ""} wired. Hover, press and click them.`
            : "Click the objects you want to match.";
    $("#sb").classList.toggle("hov", I[0]);
    wires();
    rep();
  }
  function wires() {
    const s = $("#wires"),
      B = $("#try").getBoundingClientRect(),
      q = $(".demo").getBoundingClientRect(),
      x = q.right - B.left,
      y = q.top + q.height / 2 - B.top;
    if (innerWidth <= 1000) {
      s.innerHTML = "";
      return;
    }
    s.innerHTML =
      C.map((c, i) => {
        const w = wired[i];
        if (!sel.has(i) && !w) return "";
        const r = c.getBoundingClientRect(),
          X = r.left - B.left,
          Y = r.top + r.height / 2 - B.top,
          bad = !w && !ok(i),
          k = (X - x) * 0.5;
        return `<path d="M${x} ${y}C${x + 90} ${y} ${X - 70} ${Y} ${X} ${Y}" fill="none" stroke="${w ? "#4fe0dd" : bad ? "#b9791c" : "#2f6a6c"}" stroke-width="${w ? 2.5 : 2}" ${w ? "" : 'stroke-dasharray="5 6"'} opacity="${i % 3 ? 0.55 : 1}"/><circle cx="${X}" cy="${Y}" r="5" fill="${w ? "#4fe0dd" : bad ? "#b9791c" : "#2f6a6c"}"/>`;
      }).join("") +
      `<circle cx="${x}" cy="${y}" r="8" fill="#fff" stroke="#23b5b8" stroke-width="4"/>`;
  }
  function rep() {
    const a = [...new Set([...sel, ...Object.keys(wired).map(Number)])]
      .sort((x, y) => x - y)
      .slice(0, 6);
    $("#rep").innerHTML = a.length
      ? a
          .map((i) => {
            const g = wired[i] || ok(i);
            return `<li><svg viewBox="0 0 26 26" aria-hidden="true"><circle cx="13" cy="13" r="13" fill="${g ? "#0f7f83" : "#5b3c0c"}"/><path d="${g ? "M7.500 13.500l3.800 3.800 7.200-8" : "M13 7v7M13 18.500v.100"}" stroke="${g ? "#fff" : "#ffb454"}" stroke-width="2.500" fill="none" stroke-linecap="round" stroke-linejoin="round"/></svg><b>${T[i][0]}</b><span>${wired[i] ? "Interactions applied" : g ? `${T[i][1]}, ready` : "Frame, has no variants to change to"}</span></li>`;
          })
          .join("")
      : "<li><i></i><b>Nothing selected yet</b><span>Pick targets in the demo above</span></li>";
  }
  C.forEach((c, i) => {
    c.addEventListener("click", () => {
      if (wired[i]) {
        if (wired[i][2]) added[i] = !added[i];
      } else sel.has(i) ? sel.delete(i) : sel.add(i);
      draw();
    });
    c.addEventListener("pointerdown", () => {
      if (wired[i] && wired[i][1]) c.classList.add("dn");
    });
    ["pointerup", "pointerleave", "pointercancel"].forEach((n) =>
      c.addEventListener(n, () => c.classList.remove("dn")),
    );
  });
  const sb = $("#sb");
  sb.addEventListener("pointerdown", () => {
    if (I[1]) sb.classList.add("dn");
  });
  ["pointerup", "pointerleave", "pointercancel"].forEach((n) =>
    sb.addEventListener(n, () => sb.classList.remove("dn")),
  );
  sb.addEventListener("click", () => {
    if (I[2])
      sb.textContent = sb.textContent === "Added" ? "Add to bag" : "Added";
  });
  [0, 1, 2].forEach((k) =>
    tog("i" + k, (v) => {
      I[k] = v;
      if (k === 2 && !v) sb.textContent = "Add to bag";
      draw();
    }),
  );
  $("#all").onclick = () => {
    const r = T.map((_, i) => i).filter((i) => !wired[i]);
    sel = r.every((i) => sel.has(i)) ? new Set() : new Set(r);
    draw();
  };
  $("#rst").onclick = () => {
    wired = {};
    added = {};
    sel = new Set([0, 1, 2, 3, 5]);
    draw();
  };
  $("#go").onclick = () => {
    const a = [...sel].filter((i) => !wired[i] && ok(i));
    a.forEach((i, j) => {
      sel.delete(i);
      setTimeout(
        () => {
          wired[i] = [...I];
          draw();
        },
        RM.matches ? 0 : j * 110,
      );
    });
  };
  let M = [40, 3, 15];
  const sum = () => {
    const n = M[0] * M[1],
      s = n * M[2],
      m = Math.round(s / 60);
    $("#tot").textContent =
      m < 1 ? s + " sec" : m < 90 ? m + " min" : (s / 3600).toFixed(1) + " hr";
    $("#tots").textContent =
      `That’s what ${n} interactions take one at a time. Cloning them starts from a single wired object.`;
  };
  ["a", "b", "c"].forEach((k, i) =>
    rng(
      k,
      (v) => v,
      (v) => {
        M[i] = v;
        sum();
      },
    ),
  );
  sum();
  window.addEventListener("resize", wires);
  draw();
  fontsReady(wires);
  setTimeout(wires, 300);

  return () => window.removeEventListener("resize", wires);
}

const CSS = String.raw`@import url("https://fonts.googleapis.com/css2?family=Inter:wght@100..900&display=swap");
.icl { --bg:#010404;--panel:#071112;--panel2:#0c1a1b;--line:#17302f;--line2:#2a4c4b;--ink:#fff;--mute:#a3b3b6;--dim:#74838d;--teal:#23b5b8;--aqua:#4fe0dd;--r:20px;color-scheme:dark }
.icl * { box-sizing:border-box }
.icl { background:var(--bg);color:var(--ink);font-family:"Inter Variable",Inter,system-ui,sans-serif;font-size:17px;line-height:1.6;-webkit-font-smoothing:antialiased;overflow-x:clip;position:relative }
:where(.icl) :where(a) { color:inherit;text-decoration:none }
.icl a:hover { color:var(--aqua) }
:where(.icl) :where(button,input) { font:inherit;color:inherit }
:where(.icl) button { cursor:pointer }
.icl :focus-visible { outline:2px solid var(--aqua);outline-offset:3px }
:where(.icl) :where(h1,h2,h3,p,ul,ol,dl,dd,figure) { margin:0;padding:0 }
:where(.icl) :where(ul,ol) { list-style:none }
.icl .wrap { width:100%;max-width:1280px;margin:0 auto;padding:0 40px }
.icl .sky { position:absolute;inset:0 0 auto 0;height:980px;pointer-events:none;background:radial-gradient(620px 520px at 88% 12%,rgba(24,92,94,.55),transparent 70%),radial-gradient(720px 560px at 12% 46%,rgba(18,72,74,.5),transparent 70%) }
.icl .sky:after { content:"";position:absolute;inset:0;background:linear-gradient(rgba(120,220,220,.07) 1px,transparent 1px) 0 0/70px 70px,linear-gradient(90deg,rgba(120,220,220,.07) 1px,transparent 1px) 0 0/70px 70px;-webkit-mask-image:linear-gradient(#000,transparent 85%);mask-image:linear-gradient(#000,transparent 85%) }
.icl .btn { display:inline-flex;align-items:center;justify-content:center;gap:10px;min-height:52px;padding:0 30px;border-radius:99px;border:1px solid var(--line2);background:rgba(1,4,4,.5);font-size:16px;font-weight:600;white-space:nowrap;transition:background .15s,border-color .15s }
.icl .btn:hover { border-color:var(--aqua);color:#fff }
.icl .btn.go { background:var(--teal);border-color:var(--teal);color:#001314;box-shadow:0 0 34px rgba(35,181,184,.38) }
.icl .btn.go:hover { background:var(--aqua);border-color:var(--aqua);color:#001314 }
.icl .btn.sm { min-height:44px;padding:0 20px;font-size:15px;box-shadow:none }
.icl .btn:disabled { opacity:.45;cursor:not-allowed }
.icl h1 { font-size:clamp(40px,6vw,82px);line-height:1.03;letter-spacing:-.045em;font-weight:700;text-wrap:balance }
.icl h1 span { display:block }
.icl h1 span+span,
.icl h2 span+span { color:var(--dim) }
.icl h2 { font-size:clamp(30px,4vw,52px);line-height:1.08;letter-spacing:-.038em;font-weight:700;text-wrap:balance }
.icl h2 span { display:block }
:where(.icl) h3 { font-size:20px;line-height:1.3;letter-spacing:-.015em;font-weight:650 }
.icl .lead { font-size:clamp(17px,1.5vw,20px);line-height:1.55;color:var(--mute);max-width:58ch;text-wrap:pretty }
.icl .mute { color:var(--mute) }
.icl .small { font-size:14px;line-height:1.5 }
.icl .cta { display:flex;flex-wrap:wrap;gap:14px }
.icl .sec { position:relative;padding:120px 0 0 }
.icl .head { display:grid;gap:18px;margin-bottom:52px }
.icl .panel { background:var(--panel);border:1px solid var(--line);border-radius:var(--r) }
.icl .seg { display:flex;flex-wrap:wrap;gap:6px }
.icl .seg button { min-height:44px;padding:0 15px;border-radius:10px;border:1px solid var(--line);background:var(--panel2);font-size:14px;font-weight:550;color:var(--mute) }
.icl .seg button:hover { border-color:var(--line2);color:#fff }
.icl .seg button[aria-pressed=true] { background:#0d3536;border-color:var(--teal);color:#fff }
.icl .lab { display:block;font-size:14px;font-weight:600;margin-bottom:9px }
.icl .row { display:flex;justify-content:space-between;align-items:baseline;gap:12px }
.icl .row output { font-size:14px;color:var(--aqua);font-variant-numeric:tabular-nums }
.icl .field { width:100%;min-height:52px;padding:0 18px;border-radius:12px;border:1px solid var(--line2);background:#030a0b;font-size:16px }
.icl .field::placeholder { color:#7f9094 }
.icl input[type=range] { -webkit-appearance:none;appearance:none;width:100%;height:32px;background:none;margin:0;display:block;cursor:pointer }
.icl input[type=range]::-webkit-slider-runnable-track { height:4px;border-radius:4px;background:var(--line2) }
.icl input[type=range]::-moz-range-track { height:4px;border-radius:4px;background:var(--line2) }
.icl input[type=range]::-webkit-slider-thumb { -webkit-appearance:none;width:20px;height:20px;margin-top:-8px;border-radius:50%;background:var(--aqua);border:4px solid #06292a }
.icl input[type=range]::-moz-range-thumb { width:13px;height:13px;border-radius:50%;background:var(--aqua);border:4px solid #06292a }
.icl input[type=color] { width:44px;height:44px;padding:0;border:1px solid var(--line2);border-radius:10px;background:none;overflow:hidden;cursor:pointer }
.icl input[type=color]::-webkit-color-swatch-wrapper { padding:0 }
.icl input[type=color]::-webkit-color-swatch { border:0 }
.icl input[type=color]::-moz-color-swatch { border:0 }
.icl .steps { display:grid;grid-template-columns:repeat(3,minmax(0,1fr));border-top:1px solid var(--line2) }
.icl .steps li { padding:28px 36px 0 0 }
.icl .steps li+li { padding-left:36px;border-left:1px solid var(--line) }
.icl .steps b { display:block;font-size:44px;line-height:1;letter-spacing:-.04em;color:var(--teal);margin-bottom:22px }
.icl .steps p { margin-top:8px;color:var(--mute);max-width:36ch }
.icl .end { margin-top:130px;border-top:1px solid var(--line);background:radial-gradient(760px 380px at 50% 100%,rgba(24,92,94,.6),transparent 72%) }
.icl .end .wrap { padding-top:104px;padding-bottom:104px;display:grid;justify-items:center;text-align:center;gap:26px }
.icl .sr { position:absolute;width:1px;height:1px;overflow:hidden;clip-path:inset(50%);white-space:nowrap }
@media (max-width:900px) {
.icl .wrap { padding:0 20px }
.icl .sec { padding-top:88px }
.icl .head { margin-bottom:36px }
.icl .steps { grid-template-columns:minmax(0,1fr);border:0 }
.icl .steps li,
.icl .steps li+li { border:0;border-top:1px solid var(--line2);padding:22px 0 26px;display:grid;grid-template-columns:56px 1fr;column-gap:8px }
.icl .steps b { font-size:36px;grid-row:span 2 }
}
@media (prefers-reduced-motion:reduce) {
.icl * { transition:none!important;animation:none!important }
}
.icl .hero { position:relative;padding:68px 0 0 }
.icl .top { display:grid;gap:26px;margin-bottom:48px }
.icl .top.split { grid-template-columns:minmax(0,1.5fr) minmax(0,1fr);gap:56px;align-items:end }
.icl .top.split .lead { margin-bottom:26px }
.icl .top.mid { justify-items:center;text-align:center }
.icl .top.mid .cta { justify-content:center }
.icl .top .under { display:flex;flex-wrap:wrap;gap:24px 60px;align-items:center;justify-content:space-between }
.icl .work { display:grid;grid-template-columns:minmax(0,1fr) 324px;overflow:hidden;box-shadow:0 0 100px rgba(20,90,92,.38) }
.icl .work.flip { grid-template-columns:324px minmax(0,1fr) }
.icl .stage { min-width:0;position:relative;background:#0b1213 }
.icl .side { padding:24px;display:grid;gap:22px;align-content:start;min-width:0 }
.icl .work>.side+.stage,
.icl .work>.stage+.side { border-left:1px solid var(--line) }
.icl .side .seg button { padding:0 12px }
.icl .side .btn { padding:0 14px }
.icl .acts { display:grid;gap:8px }
.icl .acts.two { grid-template-columns:repeat(2,minmax(0,1fr)) }
.icl .note { margin-top:18px;color:var(--mute);font-size:15px;max-width:84ch }
.icl .tog { display:flex;justify-content:space-between;align-items:center;gap:14px;width:100%;min-height:44px;padding:0;border:0;background:none;font-size:14px;font-weight:600;text-align:left }
.icl .tog i { flex:none;width:44px;height:26px;border-radius:99px;background:#1d3334;border:1px solid var(--line2);position:relative }
.icl .tog i:after { content:"";position:absolute;left:3px;top:3px;width:18px;height:18px;border-radius:50%;background:#8fa3a6;transition:transform .15s }
.icl .tog[aria-pressed=true] i { background:var(--teal);border-color:var(--teal) }
.icl .tog[aria-pressed=true] i:after { transform:translateX(18px);background:#001314 }
.icl .pick { display:flex;align-items:center;justify-content:center;min-height:48px;padding:0 14px;border-radius:12px;border:1px dashed var(--line2);font-size:14px;font-weight:600;cursor:pointer;text-align:center }
.icl .pick:hover { border-color:var(--aqua) }
.icl .pick:focus-within { outline:2px solid var(--aqua);outline-offset:3px }
.icl .cols2 { display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:14px }
.icl .clr { display:flex;align-items:center;gap:10px;font-size:14px;font-weight:600 }
.icl .duo { display:grid;grid-template-columns:minmax(0,1fr) minmax(0,1.25fr);gap:80px;align-items:center }
.icl .duo .head { margin:0 }
.icl .list { border-top:1px solid var(--line2) }
.icl .list>* { padding:22px 0;border-bottom:1px solid var(--line) }
.icl .list p,
.icl .list dd { color:var(--mute);margin-top:6px;max-width:58ch }
.icl .list dt { font-size:20px;font-weight:650;letter-spacing:-.015em }
.icl .feat { display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:44px 48px }
.icl .feat p { color:var(--mute);margin-top:8px }
.icl .code { margin:0;padding:22px;overflow:auto;font:13.500px/1.65 ui-monospace,SFMono-Regular,Menlo,Consolas,monospace;color:#cfe3e3;background:#030a0b;white-space:pre;tab-size:2 }
@media (max-width:1000px) {
.icl .work,
.icl .work.flip,
.icl .duo,
.icl .top.split { grid-template-columns:minmax(0,1fr) }
.icl .duo { gap:40px }
.icl .top.split { gap:26px }
.icl .work>.side+.stage,
.icl .work>.stage+.side { border-left:0;border-top:1px solid var(--line) }
.icl .feat { grid-template-columns:repeat(2,minmax(0,1fr)) }
}
@media (max-width:900px) {
.icl .hero { padding-top:40px }
}
@media (max-width:620px) {
.icl .feat { grid-template-columns:minmax(0,1fr);gap:28px }
.icl .side { padding:20px 18px }
}
.icl .board { display:grid;grid-template-columns:330px minmax(0,1fr);gap:130px;padding:36px;position:relative;box-shadow:0 0 100px rgba(20,90,92,.38);background:#0b1415 }
.icl .board>svg { position:absolute;inset:0;width:100%;height:100%;pointer-events:none;overflow:visible }
.icl .src { align-self:center;display:grid;gap:22px;position:relative }
.icl .src h3,
.icl .tg h3 { font-size:16px }
.icl .demo { height:110px;display:grid;place-items:center;background:#122122;border-radius:16px;border:2px solid var(--teal) }
.icl .demo b,
.icl .cardt b { display:inline-flex;align-items:center;justify-content:center;font-weight:650;transition:transform .18s,background .18s,box-shadow .18s }
.icl .demo b { min-height:52px;padding:0 28px;border-radius:12px;background:#0f7f83;color:#fff;cursor:pointer }
.icl .ix { display:grid;gap:4px }
.icl .tg { position:relative;display:grid;gap:18px;align-content:start }
.icl .tgs { display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:16px }
.icl .cardt { position:relative;height:148px;border-radius:16px;border:2px solid var(--line);background:#101c1d;padding:0;display:grid;place-items:center;font-size:14px }
.icl .cardt b { min-height:42px;padding:0 18px;border-radius:10px;background:#324548;color:#fff;pointer-events:none }
.icl .cardt small { position:absolute;left:14px;bottom:10px;font-size:13px;color:var(--mute);font-weight:500 }
.icl .cardt em { position:absolute;right:12px;top:9px;font-style:normal;font-size:13px;font-weight:600;color:var(--aqua) }
.icl .cardt[aria-pressed=true] { border-color:var(--teal) }
.icl .cardt[data-bad="1"] { border-color:#b9791c }
.icl .cardt[data-bad="1"] em { color:#ffb454 }
.icl .cardt[data-wired="1"] b { background:#0f7f83 }
.icl .live:hover b.k,
.icl .cardt.live:hover b,
.icl .demo b.hov:hover { background:#17a5a9;transform:translateY(-3px);box-shadow:0 10px 20px rgba(35,181,184,.35) }
.icl .cardt.dn b,
.icl .demo b.dn { transform:scale(.93)!important;background:#0a5c5f!important }
.icl .foot2 { display:flex;gap:14px;align-items:center;justify-content:space-between;flex-wrap:wrap;min-height:52px }
.icl .foot2 p { max-width:40ch;font-size:15px;color:var(--mute) }
.icl .rep { overflow:hidden }
.icl .rep li { display:grid;grid-template-columns:34px minmax(0,1fr) minmax(0,1.2fr);gap:18px;padding:18px 26px;border-top:1px solid var(--line);align-items:center;font-size:16px }
.icl .rep li:first-child { border:0 }
.icl .rep span { color:var(--mute) }
.icl .rep svg { width:26px;height:26px }
.icl .sum { display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:60px;align-items:center }
.icl .sum .n { font-size:clamp(56px,8vw,112px);font-weight:750;letter-spacing:-.05em;line-height:1;font-variant-numeric:tabular-nums }
@media (max-width:1000px) {
.icl .board { grid-template-columns:minmax(0,1fr);gap:36px;padding:20px 16px }
.icl .board>svg { display:none }
.icl .tgs { grid-template-columns:repeat(2,minmax(0,1fr)) }
.icl .sum { grid-template-columns:minmax(0,1fr);gap:36px }
.icl .rep li { grid-template-columns:30px minmax(0,1fr);padding:16px 18px }
.icl .rep span { grid-column:2 }
}
.icl .hero { padding-top:144px }
.icl #try, .icl .sec { scroll-margin-top:96px }
@media (max-width:900px) { .icl .hero { padding-top:112px } }
`;
