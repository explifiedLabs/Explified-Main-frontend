import React, { useEffect, useMemo, useState } from "react";

const PLUGIN_URL =
  "https://www.figma.com/community/plugin/1654187018786598549/avatarflow";

const BASE_THEMES = {
  Reef: ["#0f7f83", "#2563a8", "#5b4bc4", "#0e8f63", "#b4531f"],
  Orchard: ["#b3261e", "#a85a00", "#4d7a1f", "#7a2e6b", "#8a6a00"],
  Dusk: ["#46318f", "#7b2d8b", "#a32a63", "#2c4a9a", "#5a3a7e"],
  Pastel: ["#ffd6c9", "#cfe8ff", "#d9f2c4", "#ecd9ff", "#ffeab0"],
  Ink: ["#1d2b2d", "#33474a", "#4b6164", "#26383a", "#3f5457"],
};
const START_NAMES = [
  "Priya Nair", "Mateo Alvarez", "Hana Sato", "Oluwaseun Ade",
  "Clara Nyström", "Yusuf Demir", "Ingrid Bauer", "Arjun Mehta",
  "Sofia Rossi", "Noah Adler", "Leila Haddad", "Tomás Ferreira",
].join("\n");
const START = { shape: "circle", th: "Reef", grad: true, size: 136 };
const SHAPES = [["circle", "Circle"], ["round", "Rounded"], ["square", "Square"]];
const FEATURES = [
  ["Batch generation", "A whole team at once, not one at a time."],
  ["Three shapes", "Circle, rounded and square."],
  ["Any size", "From a list row to a profile header."],
  ["Themes and gradients", "Ready-made palettes, or a custom color of yours."],
  ["Recent history", "Go back to a set you made earlier."],
  ["One-click insert", "Avatars land in the design you’re working on."],
];
const FONT = '"Inter Variable",Inter,system-ui,sans-serif';

/* ---------- color and name helpers ---------- */
const rgb = (h) => [1, 3, 5].map((i) => parseInt(h.slice(i, i + 2), 16));
const hex = (a) =>
  "#" + a.map((v) => Math.max(0, Math.min(255, Math.round(v))).toString(16).padStart(2, "0")).join("");
const lum = (h) => {
  const c = rgb(h).map((v) => {
    v /= 255;
    return v <= 0.04 ? v / 12.92 : ((v + 0.055) / 1.055) ** 2.4;
  });
  return 0.2126 * c[0] + 0.7152 * c[1] + 0.0722 * c[2];
};
const initials = (n) => {
  const w = n.trim().split(/\s+/);
  return ((w[0] || "?")[0] + (w.length > 1 ? w[w.length - 1][0] : "")).toUpperCase();
};
const hash = (n) => [...n].reduce((a, c) => (a * 31 + c.charCodeAt(0)) >>> 0, 7);

function colorsFor(name, s, themes, i) {
  const t = themes[s.th];
  const a = t[(i ?? hash(name)) % t.length];
  const c = rgb(a);
  const light = lum(a) > 0.35;
  const b = !s.grad
    ? a
    : hex(light ? [c[0] * 0.86, c[1] * 0.84, c[2] * 0.95] : [c[0] * 0.55 + 10, c[1] * 0.5, c[2] * 0.72 + 30]);
  return [a, b, light ? "#1d2433" : "#ffffff"];
}

function Avatar({ name, s, themes, size, i }) {
  const id = React.useId();
  const [a, b, t] = colorsFor(name, s, themes, i);
  const r = s.shape === "circle" ? 50 : s.shape === "round" ? 24 : 0;
  return (
    <svg width={size} height={size} viewBox="0 0 100 100" aria-hidden="true">
      <defs>
        <linearGradient id={id} x1="0" y1="0" x2="1" y2="1">
          <stop stopColor={a} />
          <stop offset="1" stopColor={b} />
        </linearGradient>
      </defs>
      <rect width="100" height="100" rx={r} fill={`url(#${id})`} />
      <text x="50" y="51" textAnchor="middle" dominantBaseline="central" fontFamily="Inter Variable,Inter,sans-serif"
        fontSize="40" fontWeight="650" letterSpacing="-1" fill={t}>
        {initials(name)}
      </text>
    </svg>
  );
}

/* ---------- PNG and ZIP export ---------- */
function pngBlob(name, s, themes, i) {
  const z = s.size * 4;
  const canvas = document.createElement("canvas");
  canvas.width = canvas.height = z;
  const x = canvas.getContext("2d");
  const [a, b, t] = colorsFor(name, s, themes, i);
  const g = x.createLinearGradient(0, 0, z, z);
  g.addColorStop(0, a);
  g.addColorStop(1, b);
  x.fillStyle = g;
  x.beginPath();
  if (s.shape === "circle") x.arc(z / 2, z / 2, z / 2, 0, 7);
  else if (s.shape === "round" && x.roundRect) x.roundRect(0, 0, z, z, z * 0.24);
  else x.rect(0, 0, z, z);
  x.fill();
  x.fillStyle = t;
  x.font = `650 ${z * 0.4}px ${FONT}`;
  x.textAlign = "center";
  x.textBaseline = "middle";
  x.fillText(initials(name), z / 2, z * 0.515);
  return new Promise((resolve) => canvas.toBlob(resolve, "image/png"));
}

function save(blob, filename) {
  const a = document.createElement("a");
  a.href = URL.createObjectURL(blob);
  a.download = filename;
  document.body.appendChild(a);
  a.click();
  a.remove();
  setTimeout(() => URL.revokeObjectURL(a.href), 4000);
}

const slug = (n) =>
  n.trim().toLowerCase().normalize("NFD").replace(/[\u0300-\u036f]/g, "").replace(/[^a-z0-9]+/g, "-") || "avatar";

/* ZIP writer, copied unchanged from the original demo */
const enc=s=>new TextEncoder().encode(s),cat=a=>{const o=new Uint8Array(a.reduce((n,x)=>n+x.length,0));let p=0;a.forEach(x=>{o.set(x,p);p+=x.length});return o};
const crcT=Array.from({length:256},(_,n)=>{for(let k=0;k<8;k++)n=n&1?0xEDB88320^(n>>>1):n>>>1;return n>>>0}),crc=b=>{let c=~0;for(const x of b)c=crcT[(c^x)&255]^(c>>>8);return ~c>>>0};
function zip(fs){const L=[],C=[];let o=0;for(const [name,d] of fs){const nm=enc(name),c=crc(d),h=(sig,cen)=>{const v=new DataView(new ArrayBuffer(cen?46:30));v.setUint32(0,sig,true);let p=4;if(cen){v.setUint16(p,20,true);p+=2}v.setUint16(p,20,true);v.setUint16(p+2,0x800,true);v.setUint16(p+8,33,true);v.setUint32(p+10,c,true);v.setUint32(p+14,d.length,true);v.setUint32(p+18,d.length,true);v.setUint16(p+22,nm.length,true);if(cen)v.setUint32(42,o,true);return new Uint8Array(v.buffer)};
C.push(h(0x02014b50,1),nm);L.push(h(0x04034b50),nm,d);o+=30+nm.length+d.length}
const cd=cat(C),e=new DataView(new ArrayBuffer(22));e.setUint32(0,0x06054b50,true);e.setUint16(8,fs.length,true);e.setUint16(10,fs.length,true);e.setUint32(12,cd.length,true);e.setUint32(16,o,true);return new Blob([...L,cd,new Uint8Array(e.buffer)],{type:'application/zip'})}

export default function AvatarFlowLanding() {
  const [text, setText] = useState(START_NAMES);
  const [s, setS] = useState(START);
  const [themes, setThemes] = useState(BASE_THEMES);
  const [custom, setCustom] = useState("#7c3aed");
  const [recent, setRecent] = useState([{ name: "Priya Nair", s: START }]);
  const [say, setSay] = useState("");

  const names = useMemo(
    () => text.split("\n").map((n) => n.trim()).filter(Boolean).slice(0, 40),
    [text],
  );
  const at = (i) => names[i % names.length] || "A B";
  const set = (patch) => setS((old) => ({ ...old, ...patch }));
  const remember = () =>
    setRecent((r) => [{ name: at(0), s: { ...s } }, ...r].slice(0, 6));

  useEffect(() => {
    document.title = "AvatarFlow for Figma, by Explified";
    let meta = document.querySelector('meta[name="description"]');
    if (!meta) {
      meta = document.createElement("meta");
      meta.name = "description";
      document.head.appendChild(meta);
    }
    meta.content =
      "Generate initials avatars in batches: shapes, sizes, color themes, gradients and one-click insert.";
    return () => {
      document.title = "Explified";
    };
  }, []);

  const useCustom = () => {
    const c = rgb(custom);
    setThemes((t) => ({ ...t, Custom: [1, 0.82, 0.66, 0.9, 0.74].map((k) => hex(c.map((v) => v * k))) }));
    set({ th: "Custom" });
  };

  const downloadOne = async (name, i) => {
    save(await pngBlob(name, s, themes, i), slug(name) + ".png");
    setSay(name + " downloaded");
    remember();
  };

  const downloadAll = async () => {
    const files = [];
    const used = {};
    for (const [i, name] of names.entries()) {
      let f = slug(name);
      used[f] = (used[f] || 0) + 1;
      if (used[f] > 1) f += "-" + used[f];
      const blob = await pngBlob(name, s, themes, i);
      files.push([f + ".png", new Uint8Array(await blob.arrayBuffer())]);
    }
    save(zip(files), "avatars.zip");
    setSay(names.length + " avatars downloaded");
    remember();
  };

  const av = (i, size, settings = s) => (
    <Avatar name={at(i)} s={settings} themes={themes} size={size} i={names.length ? i % names.length : i} />
  );
  const openInFigma = (label, cls = "btn go") => (
    <a className={cls} href={PLUGIN_URL} target="_blank" rel="noopener noreferrer">
      {label}
    </a>
  );

  return (
    <div className="av">
      <style>{CSS}</style>
      <div className="sky" aria-hidden="true" />

      <main>
        {/* HERO + LIVE DEMO */}
        <section className="hero">
          <div className="wrap">
            <div className="top mid">
              <h1>
                <span>Twelve names.</span>
                <span>Twelve avatars, one click.</span>
              </h1>
              <p className="lead">
                AvatarFlow makes clean initials avatars for profiles, dashboards
                and wireframes, and inserts them straight into your design.
              </p>
              <div className="cta">
                {openInFigma("Open in Figma")}
                <a className="btn" href="#try">Try it here</a>
              </div>
            </div>

            <div className="panel work flip" id="try">
              <div className="side">
                <div>
                  <label className="lab" htmlFor="av-names">Names, one per line</label>
                  <textarea id="av-names" spellCheck={false} value={text} onChange={(e) => setText(e.target.value)} />
                </div>
                <div>
                  <span className="lab">Shape</span>
                  <div className="seg" role="group" aria-label="Shape">
                    {SHAPES.map(([v, label]) => (
                      <button key={v} type="button" aria-pressed={s.shape === v} onClick={() => set({ shape: v })}>
                        {label}
                      </button>
                    ))}
                  </div>
                </div>
                <div>
                  <span className="lab">Color theme</span>
                  <div className="ths" role="group" aria-label="Color theme">
                    {Object.entries(themes).map(([k, v]) => (
                      <button key={k} type="button" title={k} aria-label={k} aria-pressed={k === s.th} onClick={() => set({ th: k })}>
                        {v.slice(0, 4).map((c, n) => <i key={n} style={{ background: c }} />)}
                      </button>
                    ))}
                  </div>
                </div>
                <button type="button" className="tog" aria-pressed={s.grad} onClick={() => set({ grad: !s.grad })}>
                  Gradients<i />
                </button>
                <div className="cols2">
                  <label className="clr">
                    <input type="color" value={custom} onChange={(e) => setCustom(e.target.value)} />
                    Custom
                  </label>
                  <button type="button" className="btn sm" onClick={useCustom}>Use it</button>
                </div>
                <div>
                  <div className="row">
                    <label className="lab" htmlFor="av-size">Size</label>
                    <output htmlFor="av-size">{s.size} px</output>
                  </div>
                  <input id="av-size" type="range" min="32" max="160" step="4" value={s.size}
                    onChange={(e) => set({ size: +e.target.value })} />
                </div>
                <button type="button" className="btn sm go" disabled={!names.length} onClick={downloadAll}>
                  Download all as PNG
                </button>
                <div>
                  <span className="lab">Recent</span>
                  <div className="rec">
                    {recent.map((r, n) => (
                      <button key={n} type="button" aria-label={`Restore set ${n + 1}`} onClick={() => setS({ ...r.s })}>
                        <Avatar name={r.name} s={r.s} themes={themes} size={36} i={0} />
                      </button>
                    ))}
                  </div>
                </div>
              </div>

              <div className="stage wall">
                {names.length ? (
                  names.map((name, i) => (
                    <button key={i} type="button" title={name} aria-label={`Download ${name}`} onClick={() => downloadOne(name, i)}>
                      <Avatar name={name} s={s} themes={themes} size={s.size} i={i} />
                    </button>
                  ))
                ) : (
                  <p className="mute">Type a name to begin.</p>
                )}
              </div>
            </div>
            <p className="note">
              Click an avatar to download just that one. This demo runs in your
              browser; the plugin inserts avatars into your Figma file.
            </p>
          </div>
        </section>

        {/* IN CONTEXT */}
        <section className="sec" id="use">
          <div className="wrap">
            <div className="head">
              <h2>
                <span>Mockups look lived in</span>
                <span>when people have faces. Or initials.</span>
              </h2>
              <p className="lead">These use the names, shape and theme you set above.</p>
            </div>
            <div className="ctx">
              <div>
                <h3>Team</h3>
                {["Owner", "Editor", "Editor", "Viewer"].map((role, i) => (
                  <div className="pr" key={i}>
                    {av(i, 44)}
                    <span>{at(i)}<small>{role}</small></span>
                  </div>
                ))}
              </div>
              <div>
                <h3>Comments</h3>
                {["Can we try the shorter headline here?", "Done. I also tightened the spacing under it."].map((m, j) => (
                  <div className="msg" key={j}>
                    {av(j + 4, 40)}
                    <div className="bub">{m}</div>
                  </div>
                ))}
              </div>
              <div>
                <h3>Friday workshop</h3>
                <p className="when">14:00 in the big room. Bring one bad idea.</p>
                <div className="stk" style={{ "--q": s.shape === "circle" ? "50%" : s.shape === "round" ? "24%" : "0" }}>
                  {[6, 7, 8, 9, 10].map((i) => <React.Fragment key={i}>{av(i, 54)}</React.Fragment>)}
                </div>
                <p className="going">5 people are going</p>
              </div>
            </div>
          </div>
        </section>

        {/* THEMES */}
        <section className="sec" id="themes">
          <div className="wrap duo">
            <div className="head">
              <h2>
                <span>Pick a theme.</span>
                <span>Or bring your own color.</span>
              </h2>
              <p className="lead">
                Each person keeps the same color for as long as the theme does,
                so a name is easy to spot across screens.
              </p>
            </div>
            <div className="band">
              {Object.keys(themes).map((th) => (
                <div key={th}>
                  <h3>{th}</h3>
                  {[0, 1, 2, 3, 4, 5].map((i) => (
                    <Avatar key={i} name={at(i)} s={{ ...s, th }} themes={themes} size={62} i={i} />
                  ))}
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* FEATURES */}
        <section className="sec" id="features">
          <div className="wrap">
            <div className="head"><h2>Small plugin, short list</h2></div>
            <div className="feat">
              {FEATURES.map(([title, body]) => (
                <div key={title}>
                  <h3>{title}</h3>
                  <p>{body}</p>
                </div>
              ))}
            </div>
          </div>
        </section>
      </main>

      {/* FINAL CTA */}
      <section className="end">
        <div className="wrap">
          <h2>
            <span>Stop pasting gray circles</span>
            <span>into user lists.</span>
          </h2>
          <p className="lead">Paste the names. AvatarFlow does the rest.</p>
          {openInFigma("Open AvatarFlow in Figma")}
        </div>
      </section>

      <div className="sr" role="status" aria-live="polite">{say}</div>
    </div>
  );
}

/* All rules are scoped under .av so nothing leaks into other pages.
   The site Navbar/Footer come from LandingLayout, so the page has none of its own. */
const CSS = String.raw`@import url("https://fonts.googleapis.com/css2?family=Inter:wght@100..900&display=swap");
.av { --bg:#010404;--panel:#071112;--panel2:#0c1a1b;--line:#17302f;--line2:#2a4c4b;--ink:#fff;--mute:#a3b3b6;--dim:#74838d;--teal:#23b5b8;--aqua:#4fe0dd;--r:20px;color-scheme:dark }
.av * { box-sizing:border-box }
.av { background:var(--bg);color:var(--ink);font-family:"Inter Variable",Inter,system-ui,sans-serif;font-size:17px;line-height:1.6;-webkit-font-smoothing:antialiased;overflow-x:clip;position:relative }
:where(.av) :where(a) { color:inherit;text-decoration:none }
.av a:hover { color:var(--aqua) }
:where(.av) :where(button,input) { font:inherit;color:inherit }
:where(.av) button { cursor:pointer }
.av :focus-visible { outline:2px solid var(--aqua);outline-offset:3px }
:where(.av) :where(h1,h2,h3,p,ul,ol,dl,dd,figure) { margin:0;padding:0 }
:where(.av) :where(ul,ol) { list-style:none }
.av .wrap { width:100%;max-width:1280px;margin:0 auto;padding:0 40px }
.av .sky { position:absolute;inset:0 0 auto 0;height:980px;pointer-events:none;background:radial-gradient(620px 520px at 88% 12%,rgba(24,92,94,.55),transparent 70%),radial-gradient(720px 560px at 12% 46%,rgba(18,72,74,.5),transparent 70%) }
.av .sky:after { content:"";position:absolute;inset:0;background:linear-gradient(rgba(120,220,220,.07) 1px,transparent 1px) 0 0/70px 70px,linear-gradient(90deg,rgba(120,220,220,.07) 1px,transparent 1px) 0 0/70px 70px;-webkit-mask-image:linear-gradient(#000,transparent 85%);mask-image:linear-gradient(#000,transparent 85%) }
.av .btn { display:inline-flex;align-items:center;justify-content:center;gap:10px;min-height:52px;padding:0 30px;border-radius:99px;border:1px solid var(--line2);background:rgba(1,4,4,.5);font-size:16px;font-weight:600;white-space:nowrap;transition:background .15s,border-color .15s }
.av .btn:hover { border-color:var(--aqua);color:#fff }
.av .btn.go { background:var(--teal);border-color:var(--teal);color:#001314;box-shadow:0 0 34px rgba(35,181,184,.38) }
.av .btn.go:hover { background:var(--aqua);border-color:var(--aqua);color:#001314 }
.av .btn.sm { min-height:44px;padding:0 20px;font-size:15px;box-shadow:none }
.av .btn:disabled { opacity:.45;cursor:not-allowed }
.av h1 { font-size:clamp(40px,6vw,82px);line-height:1.03;letter-spacing:-.045em;font-weight:700;text-wrap:balance }
.av h1 span { display:block }
.av h1 span+span,
.av h2 span+span { color:var(--dim) }
.av h2 { font-size:clamp(30px,4vw,52px);line-height:1.08;letter-spacing:-.038em;font-weight:700;text-wrap:balance }
.av h2 span { display:block }
:where(.av) h3 { font-size:20px;line-height:1.3;letter-spacing:-.015em;font-weight:650 }
.av .lead { font-size:clamp(17px,1.5vw,20px);line-height:1.55;color:var(--mute);max-width:58ch;text-wrap:pretty }
.av .mute { color:var(--mute) }
.av .small { font-size:14px;line-height:1.5 }
.av .cta { display:flex;flex-wrap:wrap;gap:14px }
.av .sec { position:relative;padding:120px 0 0 }
.av .head { display:grid;gap:18px;margin-bottom:52px }
.av .panel { background:var(--panel);border:1px solid var(--line);border-radius:var(--r) }
.av .seg { display:flex;flex-wrap:wrap;gap:6px }
.av .seg button { min-height:44px;padding:0 15px;border-radius:10px;border:1px solid var(--line);background:var(--panel2);font-size:14px;font-weight:550;color:var(--mute) }
.av .seg button:hover { border-color:var(--line2);color:#fff }
.av .seg button[aria-pressed=true] { background:#0d3536;border-color:var(--teal);color:#fff }
.av .lab { display:block;font-size:14px;font-weight:600;margin-bottom:9px }
.av .row { display:flex;justify-content:space-between;align-items:baseline;gap:12px }
.av .row output { font-size:14px;color:var(--aqua);font-variant-numeric:tabular-nums }
.av .field { width:100%;min-height:52px;padding:0 18px;border-radius:12px;border:1px solid var(--line2);background:#030a0b;font-size:16px }
.av .field::placeholder { color:#7f9094 }
.av input[type=range] { -webkit-appearance:none;appearance:none;width:100%;height:32px;background:none;margin:0;display:block;cursor:pointer }
.av input[type=range]::-webkit-slider-runnable-track { height:4px;border-radius:4px;background:var(--line2) }
.av input[type=range]::-moz-range-track { height:4px;border-radius:4px;background:var(--line2) }
.av input[type=range]::-webkit-slider-thumb { -webkit-appearance:none;width:20px;height:20px;margin-top:-8px;border-radius:50%;background:var(--aqua);border:4px solid #06292a }
.av input[type=range]::-moz-range-thumb { width:13px;height:13px;border-radius:50%;background:var(--aqua);border:4px solid #06292a }
.av input[type=color] { width:44px;height:44px;padding:0;border:1px solid var(--line2);border-radius:10px;background:none;overflow:hidden;cursor:pointer }
.av input[type=color]::-webkit-color-swatch-wrapper { padding:0 }
.av input[type=color]::-webkit-color-swatch { border:0 }
.av input[type=color]::-moz-color-swatch { border:0 }
.av .steps { display:grid;grid-template-columns:repeat(3,minmax(0,1fr));border-top:1px solid var(--line2) }
.av .steps li { padding:28px 36px 0 0 }
.av .steps li+li { padding-left:36px;border-left:1px solid var(--line) }
.av .steps b { display:block;font-size:44px;line-height:1;letter-spacing:-.04em;color:var(--teal);margin-bottom:22px }
.av .steps p { margin-top:8px;color:var(--mute);max-width:36ch }
.av .end { margin-top:130px;border-top:1px solid var(--line);background:radial-gradient(760px 380px at 50% 100%,rgba(24,92,94,.6),transparent 72%) }
.av .end .wrap { padding-top:104px;padding-bottom:104px;display:grid;justify-items:center;text-align:center;gap:26px }
.av .sr { position:absolute;width:1px;height:1px;overflow:hidden;clip-path:inset(50%);white-space:nowrap }
@media (max-width:900px) {
.av .wrap { padding:0 20px }
.av .sec { padding-top:88px }
.av .head { margin-bottom:36px }
.av .steps { grid-template-columns:minmax(0,1fr);border:0 }
.av .steps li,
.av .steps li+li { border:0;border-top:1px solid var(--line2);padding:22px 0 26px;display:grid;grid-template-columns:56px 1fr;column-gap:8px }
.av .steps b { font-size:36px;grid-row:span 2 }
}
@media (prefers-reduced-motion:reduce) {
.av * { transition:none!important;animation:none!important }
}
.av .hero { position:relative;padding:68px 0 0 }
.av .top { display:grid;gap:26px;margin-bottom:48px }
.av .top.split { grid-template-columns:minmax(0,1.5fr) minmax(0,1fr);gap:56px;align-items:end }
.av .top.split .lead { margin-bottom:26px }
.av .top.mid { justify-items:center;text-align:center }
.av .top.mid .cta { justify-content:center }
.av .top .under { display:flex;flex-wrap:wrap;gap:24px 60px;align-items:center;justify-content:space-between }
.av .work { display:grid;grid-template-columns:minmax(0,1fr) 324px;overflow:hidden;box-shadow:0 0 100px rgba(20,90,92,.38) }
.av .work.flip { grid-template-columns:324px minmax(0,1fr) }
.av .stage { min-width:0;position:relative;background:#0b1213 }
.av .side { padding:24px;display:grid;gap:22px;align-content:start;min-width:0 }
.av .work>.side+.stage,
.av .work>.stage+.side { border-left:1px solid var(--line) }
.av .side .seg button { padding:0 12px }
.av .side .btn { padding:0 14px }
.av .acts { display:grid;gap:8px }
.av .acts.two { grid-template-columns:repeat(2,minmax(0,1fr)) }
.av .note { margin-top:18px;color:var(--mute);font-size:15px;max-width:84ch }
.av .tog { display:flex;justify-content:space-between;align-items:center;gap:14px;width:100%;min-height:44px;padding:0;border:0;background:none;font-size:14px;font-weight:600;text-align:left }
.av .tog i { flex:none;width:44px;height:26px;border-radius:99px;background:#1d3334;border:1px solid var(--line2);position:relative }
.av .tog i:after { content:"";position:absolute;left:3px;top:3px;width:18px;height:18px;border-radius:50%;background:#8fa3a6;transition:transform .15s }
.av .tog[aria-pressed=true] i { background:var(--teal);border-color:var(--teal) }
.av .tog[aria-pressed=true] i:after { transform:translateX(18px);background:#001314 }
.av .pick { display:flex;align-items:center;justify-content:center;min-height:48px;padding:0 14px;border-radius:12px;border:1px dashed var(--line2);font-size:14px;font-weight:600;cursor:pointer;text-align:center }
.av .pick:hover { border-color:var(--aqua) }
.av .pick:focus-within { outline:2px solid var(--aqua);outline-offset:3px }
.av .cols2 { display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:14px }
.av .clr { display:flex;align-items:center;gap:10px;font-size:14px;font-weight:600 }
.av .duo { display:grid;grid-template-columns:minmax(0,1fr) minmax(0,1.25fr);gap:80px;align-items:center }
.av .duo .head { margin:0 }
.av .list { border-top:1px solid var(--line2) }
.av .list>* { padding:22px 0;border-bottom:1px solid var(--line) }
.av .list p,
.av .list dd { color:var(--mute);margin-top:6px;max-width:58ch }
.av .list dt { font-size:20px;font-weight:650;letter-spacing:-.015em }
.av .feat { display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:44px 48px }
.av .feat p { color:var(--mute);margin-top:8px }
.av .code { margin:0;padding:22px;overflow:auto;font:13.500px/1.65 ui-monospace,SFMono-Regular,Menlo,Consolas,monospace;color:#cfe3e3;background:#030a0b;white-space:pre;tab-size:2 }
@media (max-width:1000px) {
.av .work,
.av .work.flip,
.av .duo,
.av .top.split { grid-template-columns:minmax(0,1fr) }
.av .duo { gap:40px }
.av .top.split { gap:26px }
.av .work>.side+.stage,
.av .work>.stage+.side { border-left:0;border-top:1px solid var(--line) }
.av .feat { grid-template-columns:repeat(2,minmax(0,1fr)) }
}
@media (max-width:900px) {
.av .hero { padding-top:40px }
}
@media (max-width:620px) {
.av .feat { grid-template-columns:minmax(0,1fr);gap:28px }
.av .side { padding:20px 18px }
}
.av .wall { padding:34px;display:flex;flex-wrap:wrap;gap:18px;align-content:center;justify-content:center;min-height:560px }
.av .wall button { padding:0;border:0;background:none;line-height:0;border-radius:12px }
.av .wall button:hover { transform:scale(1.06) }
.av textarea { width:100%;min-height:172px;padding:14px 16px;border-radius:12px;border:1px solid var(--line2);background:#030a0b;font:inherit;font-size:15px;line-height:1.6;color:#fff;resize:vertical;display:block }
.av .ths { display:grid;grid-template-columns:repeat(5,minmax(0,1fr));gap:6px }
.av .ths button { height:44px;border-radius:10px;border:1px solid var(--line);padding:0;overflow:hidden;display:flex }
.av .ths button i { flex:1;height:100% }
.av .ths button[aria-pressed=true] { outline:2px solid #fff;outline-offset:2px }
.av .rec { display:flex;gap:6px;min-height:36px;flex-wrap:wrap }
.av .rec svg { width:36px;height:36px }
.av .ctx { display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:22px;align-items:stretch }
.av .ctx>div { background:#f1f5f5;color:#12292b;border-radius:20px;padding:26px;min-width:0 }
.av .ctx h3 { font-size:18px;margin-bottom:16px }
.av .ctx svg { flex:none;display:block }
.av .pr { display:flex;gap:14px;align-items:center;padding:10px 0;border-top:1px solid #d9e2e2;font-size:15px;font-weight:600;line-height:1.35 }
.av .pr small { display:block;font-weight:400;font-size:14px;color:#51686b }
.av .stk { display:flex;padding-left:12px }
.av .stk svg { margin-left:-12px;box-shadow:0 0 0 3px #f1f5f5;border-radius:var(--q) }
.av .bub { background:#fff;border-radius:4px 16px 16px 16px;padding:12px 16px;font-size:15px;line-height:1.5 }
.av .msg { display:flex;gap:12px;margin-bottom:14px }
.av .band { display:grid;gap:14px }
.av .band div { display:flex;align-items:center;gap:14px;flex-wrap:wrap }
.av .band h3 { width:130px }
.av .band svg { width:62px;height:62px }
@media (max-width:620px) {
.av .wall svg { max-width:19vw;height:auto }
}
@media (max-width:1000px) {
.av .ctx { grid-template-columns:minmax(0,1fr) }
.av .wall { min-height:0;padding:24px 14px;gap:12px }
.av .band svg { width:44px;height:44px }
.av .band h3 { width:100% }
.av .band div { gap:8px }
}
.av .hero { padding-top: 144px }
.av .when { font-size:15px; color:#51686b; margin-bottom:22px }
.av .going { font-size:15px; font-weight:600; margin-top:16px }
.av .rec button { padding:0; border:0; background:none; line-height:0 }
.av #try, .av .sec { scroll-margin-top:96px }
@media (max-width:900px) { .av .hero { padding-top:112px } }
`;
