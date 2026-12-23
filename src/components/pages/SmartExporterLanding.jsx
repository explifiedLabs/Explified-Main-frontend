import React, { useEffect, useMemo, useState } from "react";

const PLUGIN_URL =
  "https://www.figma.com/community/plugin/1599471822387841869/smart-exporter";

/* ------------------------------------------------------------------
   Export engine: copied unchanged from the original demo page.
   Builds real PNG/JPG/SVG/PDF files and packs them into a .zip.
------------------------------------------------------------------- */
function save(blob,name){const a=document.createElement('a');a.href=URL.createObjectURL(blob);a.download=name;document.body.appendChild(a);a.click();a.remove();setTimeout(()=>URL.revokeObjectURL(a.href),4000)}
const A=[
{n:'Button / Primary',w:120,h:48,s:'<rect width="120" height="48" rx="24" fill="#0f7f83"/><path d="M36 24h44M70 14l11 10-11 10" fill="none" stroke="#fff" stroke-width="5" stroke-linecap="round" stroke-linejoin="round"/>'},
{n:'Icon / Search',w:24,h:24,s:'<circle cx="10.500" cy="10.500" r="6.500" fill="none" stroke="#10292b" stroke-width="2.400"/><path d="M15.500 15.500 21 21" stroke="#10292b" stroke-width="2.400" stroke-linecap="round"/>'},
{n:'Badge / New',w:64,h:64,s:'<path d="M32 2l8 7 10-2 3 10 9 6-4 9 4 9-9 6-3 10-10-2-8 7-8-7-10 2-3-10-9-6 4-9-4-9 9-6 3-10 10 2z" fill="#f2a63b"/><path d="M21 33l8 8 15-17" fill="none" stroke="#3b2200" stroke-width="5.500" stroke-linecap="round" stroke-linejoin="round"/>'},
{n:'Onboarding Hero',w:160,h:160,s:'<rect width="160" height="160" rx="16" fill="#123c5a"/><circle cx="112" cy="50" r="22" fill="#f6c667"/><path d="M0 118l44-46 38 38 22-20 56 52v2a16 16 0 0 1-16 16H16a16 16 0 0 1-16-16z" fill="#2f8f8f"/><path d="M0 136l30-22 48 30 34-18 48 24a16 16 0 0 1-16 10H16a16 16 0 0 1-16-16z" fill="#0d5557"/>'}];
const P={web:[['@1x',1],['@2x',2],['@3x',3]],ios:[['@1x',1],['@2x',2],['@3x',3]],android:[['mdpi',1],['hdpi',1.5],['xhdpi',2],['xxhdpi',3],['xxxhdpi',4]]};
const svg=a=>`<svg xmlns="http://www.w3.org/2000/svg" width="${a.w}" height="${a.h}" viewBox="0 0 ${a.w} ${a.h}">${a.s}</svg>`;
const raster=(a,w,h,type)=>new Promise((ok,no)=>{const im=new Image();im.onload=()=>{const c=document.createElement('canvas');c.width=w;c.height=h;const x=c.getContext('2d');if(type==='image/jpeg'){x.fillStyle='#fff';x.fillRect(0,0,w,h)}x.drawImage(im,0,0,w,h);c.toBlob(async b=>b?ok(new Uint8Array(await b.arrayBuffer())):no(),type,.92)};im.onerror=no;im.src='data:image/svg+xml,'+encodeURIComponent(svg(a).replace(/width="\d+" height="\d+"/,`width="${w}" height="${h}"`))});
const enc=s=>new TextEncoder().encode(s),cat=a=>{const o=new Uint8Array(a.reduce((n,x)=>n+x.length,0));let p=0;a.forEach(x=>{o.set(x,p);p+=x.length});return o};
async function pdf(a){const W=a.w*4,H=a.h*4,j=await raster(a,W,H,'image/jpeg'),parts=[],off=[];let n=0;const put=b=>{b=typeof b==='string'?enc(b):b;parts.push(b);n+=b.length},obj=(i,b)=>{off[i]=n;put(i+' 0 obj\n'+b+'\nendobj\n')};
 put('%PDF-1.4\n');obj(1,'<</Type/Catalog/Pages 2 0 R>>');obj(2,'<</Type/Pages/Kids[3 0 R]/Count 1>>');obj(3,`<</Type/Page/Parent 2 0 R/MediaBox[0 0 ${a.w} ${a.h}]/Resources<</XObject<</I 4 0 R>> >>/Contents 5 0 R>>`);
 off[4]=n;put(`4 0 obj\n<</Type/XObject/Subtype/Image/Width ${W}/Height ${H}/ColorSpace/DeviceRGB/BitsPerComponent 8/Filter/DCTDecode/Length ${j.length}>>\nstream\n`);put(j);put('\nendstream\nendobj\n');
 const s=`q ${a.w} 0 0 ${a.h} 0 0 cm /I Do Q`;obj(5,`<</Length ${s.length}>>\nstream\n${s}\nendstream`);const x=n;put('xref\n0 6\n0000000000 65535 f \n'+[1,2,3,4,5].map(i=>String(off[i]).padStart(10,'0')+' 00000 n \n').join('')+`trailer\n<</Size 6/Root 1 0 R>>\nstartxref\n${x}\n%%EOF`);return cat(parts)}
const crcT=Array.from({length:256},(_,n)=>{for(let k=0;k<8;k++)n=n&1?0xEDB88320^(n>>>1):n>>>1;return n>>>0}),crc=b=>{let c=~0;for(const x of b)c=crcT[(c^x)&255]^(c>>>8);return ~c>>>0};
function zip(fs){const L=[],C=[];let o=0;for(const [name,d] of fs){const nm=enc(name),c=crc(d),h=(sig,cen)=>{const v=new DataView(new ArrayBuffer(cen?46:30));v.setUint32(0,sig,true);let p=4;if(cen){v.setUint16(p,20,true);p+=2}v.setUint16(p,20,true);v.setUint16(p+2,0x800,true);v.setUint16(p+8,33,true);v.setUint32(p+10,c,true);v.setUint32(p+14,d.length,true);v.setUint32(p+18,d.length,true);v.setUint16(p+22,nm.length,true);if(cen)v.setUint32(42,o,true);return new Uint8Array(v.buffer)};
 C.push(h(0x02014b50,1),nm);L.push(h(0x04034b50),nm,d);o+=30+nm.length+d.length}
 const cd=cat(C),e=new DataView(new ArrayBuffer(22));e.setUint32(0,0x06054b50,true);e.setUint16(8,fs.length,true);e.setUint16(10,fs.length,true);e.setUint32(12,cd.length,true);e.setUint32(16,o,true);return new Blob([...L,cd,new Uint8Array(e.buffer)],{type:'application/zip'})}

const PLATFORMS = [
  { v: "web", label: "Web" },
  { v: "ios", label: "iOS" },
  { v: "android", label: "Android" },
];
const FORMATS = [
  { v: "png", label: "PNG" },
  { v: "jpg", label: "JPG" },
  { v: "svg", label: "SVG" },
  { v: "pdf", label: "PDF" },
];
const CASES = [
  { v: "kebab", label: "kebab-case" },
  { v: "snake", label: "snake_case" },
  { v: "camel", label: "camelCase" },
];
const TOKENS = [
  { v: "{name}", label: "+ name" },
  { v: "{platform}", label: "+ platform" },
  { v: "{width}", label: "+ width" },
];
const PLAT_ROWS = [
  ["Web and iOS", "web"],
  ["Android", "android"],
];
const WAS = [
  "Property 1=Default.png",
  "Property 1=Default@2x.png",
  "Property 1=Default (1).png",
  "Frame 427 copy.png",
  "final_icon-NEW.svg",
];
const IS = [
  "button-default.png",
  "button-default@2x.png",
  "button-pressed.png",
  "onboarding-hero.png",
  "icon-search.svg",
];
const FMT_NOTES = [
  ["PNG", "Interface assets that need a transparent background."],
  ["JPG", "Photos and full screens where file size matters."],
  ["SVG", "Icons and logos that stay sharp at any size."],
  ["PDF", "Reviews, print, and vector assets for Xcode."],
];
const STEPS = [
  ["Select", "Pick frames, components or loose assets on the canvas."],
  ["Set", "Choose the platform, the formats and the naming convention."],
  ["Export", "The whole batch comes out scaled and named, ready to hand over."],
];

const recase = (s, cs) => {
  const w = s
    .replace(/([a-z])([A-Z])/g, "$1 $2")
    .split(/[^A-Za-z0-9]+/)
    .filter(Boolean)
    .map((x) => x.toLowerCase());
  return cs === "camel"
    ? w.map((x, i) => (i ? x[0].toUpperCase() + x.slice(1) : x)).join("")
    : w.join(cs === "snake" ? "_" : "-");
};

/* Which files the current settings will produce (same logic as the original page) */
function listFiles({ on, plat, fm, cs, rule }) {
  const pattern = rule.trim() || "{name}";
  const out = [];
  const seen = {};
  for (const i of [...on].sort()) {
    const a = A[i];
    const nm = (k) =>
      recase(
        pattern
          .replace(/\{name\}/g, a.n)
          .replace(/\{platform\}/g, plat)
          .replace(/\{width\}/g, Math.round(a.w * k)),
        cs,
      ) || "untitled";
    for (const f of ["png", "jpg", "svg", "pdf"]) {
      if (!fm.has(f)) continue;
      const sc = f === "svg" || f === "pdf" ? [["", 1]] : P[plat];
      for (const [t, k] of sc) {
        const dir =
          plat === "android"
            ? t
              ? "drawable-" + t
              : "vector"
            : plat === "ios"
              ? a.n.split(" ").join("").replace("/", "-") + ".imageset"
              : f;
        const suf = t.startsWith("@") && t !== "@1x" ? t : "";
        let p = dir + "/" + nm(k) + suf;
        const key = p + "." + f;
        if (seen[key]) p += (cs === "kebab" ? "-" : "_") + ++seen[key];
        else seen[key] = 1;
        out.push({
          a,
          k,
          f,
          dir,
          path: p + "." + f,
          w: Math.round(a.w * k),
          h: Math.round(a.h * k),
        });
      }
    }
  }
  return out;
}

const Bell = ({ size }) => (
  <svg
    width={size}
    height={size}
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="2"
    strokeLinecap="round"
    strokeLinejoin="round"
    aria-hidden="true"
  >
    <path d="M6 8a6 6 0 0 1 12 0c0 7 3 8 3 9H3c0-1 3-2 3-9M10 21h4" />
  </svg>
);

export default function SmartExporterLanding() {
  const [on, setOn] = useState(() => new Set([0, 1, 2]));
  const [plat, setPlat] = useState("android");
  const [fm, setFm] = useState(() => new Set(["png", "svg"]));
  const [cs, setCs] = useState("snake");
  const [rule, setRule] = useState("{name}");
  const [dl, setDl] = useState({ state: "idle", count: 0 });
  const [say, setSay] = useState("");

  useEffect(() => {
    document.title = "Smart Exporter for Figma, by Explified";
    let meta = document.querySelector('meta[name="description"]');
    if (!meta) {
      meta = document.createElement("meta");
      meta.name = "description";
      document.head.appendChild(meta);
    }
    meta.content =
      "Export Figma frames and components to PNG, JPG, SVG and PDF, scaled for web, iOS and Android and named by your rule.";
    return () => {
      document.title = "Explified";
    };
  }, []);

  const files = useMemo(
    () => listFiles({ on, plat, fm, cs, rule }),
    [on, plat, fm, cs, rule],
  );

  // Any change to the settings clears a finished/failed download label
  useEffect(() => {
    setDl((d) => (d.state === "busy" ? d : { state: "idle", count: 0 }));
  }, [on, plat, fm, cs, rule]);

  const groups = useMemo(() => {
    const g = {};
    files.forEach((x) => (g[x.dir] = g[x.dir] || []).push(x));
    return g;
  }, [files]);

  const toggle = (set, setter, v) => {
    const next = new Set(set);
    if (next.has(v)) next.delete(v);
    else next.add(v);
    setter(next);
  };

  const download = async () => {
    const list = files;
    setDl({ state: "busy", count: list.length });
    try {
      const fs = [];
      for (const x of list) {
        fs.push([
          x.path,
          x.f === "svg"
            ? enc(svg(x.a))
            : x.f === "pdf"
              ? await pdf(x.a)
              : await raster(
                  x.a,
                  x.w,
                  x.h,
                  x.f === "png" ? "image/png" : "image/jpeg",
                ),
        ]);
      }
      save(zip(fs), "smart-exporter-" + plat + ".zip");
      setSay(list.length + " files downloaded");
      setDl({ state: "done", count: list.length });
      setTimeout(() => setDl({ state: "idle", count: 0 }), 2200);
    } catch (e) {
      setDl({ state: "fail", count: 0 });
    }
  };

  const dlLabel = () => {
    if (dl.state === "busy") return "Exporting…";
    if (dl.state === "done")
      return "Downloaded " + dl.count + (dl.count === 1 ? " file" : " files");
    if (dl.state === "fail") return "Export failed. Try again";
    return files.length
      ? `Download ${files.length === 1 ? "1 file" : files.length + " files"} as .zip`
      : "Nothing to export";
  };

  // Smooth in-page jumps that respect reduced-motion
  const jumpTo = (id) => (e) => {
    const el = document.getElementById(id);
    if (!el) return;
    e.preventDefault();
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    el.scrollIntoView({ behavior: reduce ? "auto" : "smooth", block: "start" });
  };

  return (
    <div className="se">
      <style>{CSS}</style>
      <div className="sky" aria-hidden="true" />

      <main>
        {/* HERO + LIVE DEMO */}
        <section className="hero">
          <div className="wrap">
            <div className="top">
              <h1>
                <span>Export the whole set.</span>
                <span>Every size, already named.</span>
              </h1>
              <div>
                <p className="lead">
                  Smart Exporter turns selected frames and components into PNG,
                  JPG, SVG and PDF files, scaled for web, iOS or Android and
                  named by one rule.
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
                  <a className="btn" href="#try" onClick={jumpTo("try")}>
                    Try it here
                  </a>
                </div>
              </div>
            </div>

            <div className="panel bench" id="try">
              <div>
                <h3>Your selection</h3>
                <div className="assets">
                  {A.map((a, i) => (
                    <button
                      type="button"
                      className="asset"
                      key={a.n}
                      aria-pressed={on.has(i)}
                      onClick={() => toggle(on, setOn, i)}
                    >
                      <i
                        dangerouslySetInnerHTML={{
                          __html: svg(a).replace(
                            "<svg ",
                            '<svg aria-hidden="true" ',
                          ),
                        }}
                      />
                      <span>{a.n}</span>
                    </button>
                  ))}
                </div>
                <p className="note small">Click a layer to add or remove it.</p>
              </div>

              <div className="set">
                <div>
                  <span className="lab">Platform</span>
                  <div className="seg" role="group" aria-label="Platform">
                    {PLATFORMS.map((o) => (
                      <button
                        type="button"
                        key={o.v}
                        aria-pressed={plat === o.v}
                        onClick={() => setPlat(o.v)}
                      >
                        {o.label}
                      </button>
                    ))}
                  </div>
                </div>
                <div>
                  <span className="lab">Formats</span>
                  <div className="seg" role="group" aria-label="Formats">
                    {FORMATS.map((o) => (
                      <button
                        type="button"
                        key={o.v}
                        aria-pressed={fm.has(o.v)}
                        onClick={() => toggle(fm, setFm, o.v)}
                      >
                        {o.label}
                      </button>
                    ))}
                  </div>
                </div>
                <div>
                  <label className="lab" htmlFor="se-rule">
                    Name rule
                  </label>
                  <input
                    className="field"
                    id="se-rule"
                    type="text"
                    spellCheck={false}
                    autoComplete="off"
                    value={rule}
                    onChange={(e) => setRule(e.target.value)}
                  />
                  <div className="tok">
                    {TOKENS.map((t) => (
                      <button
                        type="button"
                        key={t.v}
                        onClick={() => setRule((r) => (r.trim() + " " + t.v).trim())}
                      >
                        {t.label}
                      </button>
                    ))}
                  </div>
                </div>
                <div>
                  <span className="lab">Case</span>
                  <div className="seg" role="group" aria-label="Case">
                    {CASES.map((o) => (
                      <button
                        type="button"
                        key={o.v}
                        aria-pressed={cs === o.v}
                        onClick={() => setCs(o.v)}
                      >
                        {o.label}
                      </button>
                    ))}
                  </div>
                </div>
              </div>

              <div className="outp">
                <h3>{files.length + (files.length === 1 ? " file" : " files")}</h3>
                <div
                  className="files"
                  tabIndex={0}
                  role="region"
                  aria-label="Files that will be exported"
                >
                  {files.length ? (
                    Object.keys(groups).map((d) => (
                      <React.Fragment key={d}>
                        <div className="dir">{d}</div>
                        {groups[d].map((x) => (
                          <div className="f" key={x.path}>
                            <b>{x.path.split("/")[1]}</b>
                            <span>
                              {x.w} × {x.h}
                            </span>
                          </div>
                        ))}
                      </React.Fragment>
                    ))
                  ) : (
                    <p className="mute" style={{ padding: "8px" }}>
                      {on.size
                        ? "Choose at least one format."
                        : "Select at least one layer on the left."}
                    </p>
                  )}
                </div>
                <button
                  type="button"
                  className="btn go"
                  disabled={!files.length || dl.state === "busy"}
                  onClick={download}
                >
                  {dlLabel()}
                </button>
              </div>
            </div>
            <p className="note">
              This demo runs in your browser on four sample layers and downloads
              real files. In Figma, the plugin works on whatever you’ve
              selected.
            </p>
          </div>
        </section>

        {/* SCALES */}
        <section className="sec" id="scales">
          <div className="wrap">
            <div className="head">
              <h2>
                <span>Draw it once.</span>
                <span>Ship it at every density.</span>
              </h2>
              <p className="lead">
                Pick the platform and the preset sets the scales. Here is one 48
                px icon at the size each file really comes out.
              </p>
            </div>
            <div>
              {PLAT_ROWS.map(([title, key]) => (
                <div className="plat" key={key}>
                  <h3>{title}</h3>
                  <div className="marks">
                    {P[key].map(([n, s]) => (
                      <figure key={n}>
                        <Bell size={48 * s} />
                        <figcaption>
                          <b>{n}</b>
                          <span>{48 * s} px</span>
                        </figcaption>
                      </figure>
                    ))}
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* NAMING */}
        <section className="sec" id="names">
          <div className="wrap">
            <div className="head">
              <h2>
                <span>Layer names in.</span>
                <span>File names out.</span>
              </h2>
              <p className="lead">
                Set a naming convention once and it applies to the whole batch,
                variants included.
              </p>
            </div>
            <div className="panel names">
              <div className="was">
                <h3>Exported by hand</h3>
                <ul>
                  {WAS.map((n) => (
                    <li key={n}>{n}</li>
                  ))}
                </ul>
              </div>
              <div className="is">
                <h3>With one rule</h3>
                <ul>
                  {IS.map((n) => (
                    <li key={n}>{n}</li>
                  ))}
                </ul>
              </div>
            </div>
            <dl className="fmts">
              {FMT_NOTES.map(([k, v]) => (
                <div key={k}>
                  <dt>{k}</dt>
                  <dd>{v}</dd>
                </div>
              ))}
            </dl>
          </div>
        </section>

        {/* STEPS */}
        <section className="sec" id="how">
          <div className="wrap">
            <div className="head">
              <h2>Three steps, inside Figma</h2>
            </div>
            <ol className="steps">
              {STEPS.map(([title, text], i) => (
                <li key={title}>
                  <b>{i + 1}</b>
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
            <span>Next handoff,</span>
            <span>skip the renaming.</span>
          </h2>
          <p className="lead">Select your frames, pick a platform, export the set.</p>
          <a
            className="btn go"
            href={PLUGIN_URL}
            target="_blank"
            rel="noopener noreferrer"
          >
            Open Smart Exporter in Figma
          </a>
        </div>
      </section>

      <div className="sr" role="status" aria-live="polite">
        {say}
      </div>
    </div>
  );
}

/* All rules are scoped under .se so nothing leaks into other pages.
   The site Navbar/Footer come from LandingLayout, so the page has none of its own. */
const CSS = String.raw`@import url("https://fonts.googleapis.com/css2?family=Inter:wght@100..900&display=swap");
.se {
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
.se {
  background:var(--bg);
  color:var(--ink);
  font-family:"Inter Variable",Inter,system-ui,sans-serif;
  font-size:17px;
  line-height:1.6;
  -webkit-font-smoothing:antialiased;
  overflow-x:clip;
  position:relative;
}
:where(.se) :where(a) {
  color:inherit;
  text-decoration:none;
}
.se a:hover {
  color:var(--aqua);
}
:where(.se) :where(button,input) {
  font:inherit;
  color:inherit;
}
:where(.se) button {
  cursor:pointer;
}
.se :focus-visible {
  outline:2px solid var(--aqua);
  outline-offset:3px;
}
:where(.se) :where(h1,h2,h3,p,ul,ol,dl,dd,figure) {
  margin:0;
  padding:0;
}
:where(.se) :where(ul,ol) {
  list-style:none;
}
.se .wrap {
  width:100%;
  max-width:1280px;
  margin:0 auto;
  padding:0 40px;
}
.se .sky {
  position:absolute;
  inset:0 0 auto 0;
  height:980px;
  pointer-events:none;
  background:radial-gradient(620px 520px at 88% 12%,rgba(24,92,94,.55),transparent 70%),radial-gradient(720px 560px at 12% 46%,rgba(18,72,74,.5),transparent 70%);
}
.se .sky:after {
  content:"";
  position:absolute;
  inset:0;
  background:linear-gradient(rgba(120,220,220,.07) 1px,transparent 1px) 0 0/70px 70px,linear-gradient(90deg,rgba(120,220,220,.07) 1px,transparent 1px) 0 0/70px 70px;
  -webkit-mask-image:linear-gradient(#000,transparent 85%);
  mask-image:linear-gradient(#000,transparent 85%);
}
.se .btn {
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
.se .btn:hover {
  border-color:var(--aqua);
  color:#fff;
}
.se .btn.go,
.se .btn.go {
  background:var(--teal);
  border-color:var(--teal);
  color:#001314;
  box-shadow:0 0 34px rgba(35,181,184,.38);
}
.se .btn.go:hover {
  background:var(--aqua);
  border-color:var(--aqua);
  color:#001314;
}
.se .btn.sm {
  min-height:44px;
  padding:0 20px;
  font-size:15px;
  box-shadow:none;
}
.se .btn:disabled {
  opacity:.45;
  cursor:not-allowed;
}
.se h1 {
  font-size:clamp(40px,6vw,82px);
  line-height:1.03;
  letter-spacing:-.045em;
  font-weight:700;
  text-wrap:balance;
}
.se h1 span {
  display:block;
}
.se h1 span+span,
.se h2 span+span {
  color:var(--dim);
}
.se h2 {
  font-size:clamp(30px,4vw,52px);
  line-height:1.08;
  letter-spacing:-.038em;
  font-weight:700;
  text-wrap:balance;
}
.se h2 span {
  display:block;
}
:where(.se) h3 {
  font-size:20px;
  line-height:1.3;
  letter-spacing:-.015em;
  font-weight:650;
}
.se .lead {
  font-size:clamp(17px,1.5vw,20px);
  line-height:1.55;
  color:var(--mute);
  max-width:58ch;
  text-wrap:pretty;
}
.se .mute {
  color:var(--mute);
}
.se .small {
  font-size:14px;
  line-height:1.5;
}
.se .cta {
  display:flex;
  flex-wrap:wrap;
  gap:14px;
}
.se .sec {
  position:relative;
  padding:120px 0 0;
}
.se .head {
  display:grid;
  gap:18px;
  margin-bottom:52px;
}
.se .panel {
  background:var(--panel);
  border:1px solid var(--line);
  border-radius:var(--r);
}
.se .seg {
  display:flex;
  flex-wrap:wrap;
  gap:6px;
}
.se .seg button {
  min-height:44px;
  padding:0 15px;
  border-radius:10px;
  border:1px solid var(--line);
  background:var(--panel2);
  font-size:14px;
  font-weight:550;
  color:var(--mute);
}
.se .seg button:hover {
  border-color:var(--line2);
  color:#fff;
}
.se .seg button[aria-pressed=true] {
  background:#0d3536;
  border-color:var(--teal);
  color:#fff;
}
.se .lab {
  display:block;
  font-size:14px;
  font-weight:600;
  margin-bottom:9px;
}
.se .row {
  display:flex;
  justify-content:space-between;
  align-items:baseline;
  gap:12px;
}
.se .row output {
  font-size:14px;
  color:var(--aqua);
  font-variant-numeric:tabular-nums;
}
.se .field {
  width:100%;
  min-height:52px;
  padding:0 18px;
  border-radius:12px;
  border:1px solid var(--line2);
  background:#030a0b;
  font-size:16px;
}
.se .field::placeholder {
  color:#7f9094;
}
.se input[type=range] {
  -webkit-appearance:none;
  appearance:none;
  width:100%;
  height:32px;
  background:none;
  margin:0;
  display:block;
  cursor:pointer;
}
.se input[type=range]::-webkit-slider-runnable-track {
  height:4px;
  border-radius:4px;
  background:var(--line2);
}
.se input[type=range]::-moz-range-track {
  height:4px;
  border-radius:4px;
  background:var(--line2);
}
.se input[type=range]::-webkit-slider-thumb {
  -webkit-appearance:none;
  width:20px;
  height:20px;
  margin-top:-8px;
  border-radius:50%;
  background:var(--aqua);
  border:4px solid #06292a;
}
.se input[type=range]::-moz-range-thumb {
  width:13px;
  height:13px;
  border-radius:50%;
  background:var(--aqua);
  border:4px solid #06292a;
}
.se input[type=color] {
  width:44px;
  height:44px;
  padding:0;
  border:1px solid var(--line2);
  border-radius:10px;
  background:none;
  overflow:hidden;
  cursor:pointer;
}
.se input[type=color]::-webkit-color-swatch-wrapper {
  padding:0;
}
.se input[type=color]::-webkit-color-swatch {
  border:0;
}
.se input[type=color]::-moz-color-swatch {
  border:0;
}
.se .steps {
  display:grid;
  grid-template-columns:repeat(3,minmax(0,1fr));
  border-top:1px solid var(--line2);
}
.se .steps li {
  padding:28px 36px 0 0;
}
.se .steps li+li {
  padding-left:36px;
  border-left:1px solid var(--line);
}
.se .steps b {
  display:block;
  font-size:44px;
  line-height:1;
  letter-spacing:-.04em;
  color:var(--teal);
  margin-bottom:22px;
}
.se .steps p {
  margin-top:8px;
  color:var(--mute);
  max-width:36ch;
}
.se .end {
  margin-top:130px;
  border-top:1px solid var(--line);
  background:radial-gradient(760px 380px at 50% 100%,rgba(24,92,94,.6),transparent 72%);
}
.se .end .wrap {
  padding-top:104px;
  padding-bottom:104px;
  display:grid;
  justify-items:center;
  text-align:center;
  gap:26px;
}
.se .sr {
  position:absolute;
  width:1px;
  height:1px;
  overflow:hidden;
  clip-path:inset(50%);
  white-space:nowrap;
}
@media (max-width:900px) {
  .se .wrap {
    padding:0 20px;
  }
  .se .sec {
    padding-top:88px;
  }
  .se .head {
    margin-bottom:36px;
  }
  .se .steps {
    grid-template-columns:minmax(0,1fr);
    border:0;
  }
  .se .steps li,
  .se .steps li+li {
    border:0;
    border-top:1px solid var(--line2);
    padding:22px 0 26px;
    display:grid;
    grid-template-columns:56px 1fr;
    column-gap:8px;
  }
  .se .steps b {
    font-size:36px;
    grid-row:span 2;
  }
}
@media (prefers-reduced-motion:reduce) {
  .se * {
    transition:none!important;
    animation:none!important;
  }
}
.se .hero {
  position:relative;
  padding:calc(72px + 76px) 0 0;
}
.se .hero .top {
  display:grid;
  grid-template-columns:minmax(0,1.5fr) minmax(0,1fr);
  gap:56px;
  align-items:end;
  margin-bottom:60px;
}
.se .hero .top .lead {
  margin-bottom:28px;
}
.se .bench {
  display:grid;
  grid-template-columns:minmax(0,1.05fr) minmax(0,1.1fr) minmax(0,1.15fr);
  overflow:hidden;
  box-shadow:0 0 90px rgba(20,90,92,.35);
}
.se .bench>div {
  padding:26px;
  min-width:0;
}
.se .bench>div+div {
  border-left:1px solid var(--line);
}
.se .bench h3 {
  font-size:16px;
  margin-bottom:16px;
}
.se .assets {
  display:grid;
  grid-template-columns:repeat(2,minmax(0,1fr));
  gap:12px;
}
.se .asset {
  display:grid;
  gap:9px;
  padding:0;
  border:0;
  background:none;
  text-align:left;
  font-size:13px;
  color:var(--mute);
}
.se .asset i {
  display:grid;
  place-items:center;
  aspect-ratio:1.12;
  border-radius:10px;
  border:1px solid var(--line);
  background:#e9efef;
  position:relative;
  font-style:normal;
}
.se .asset svg {
  width:62%;
  height:62%;
  display:block;
}
.se .asset[aria-pressed=true] {
  color:#fff;
}
.se .asset[aria-pressed=true] i {
  outline:2px solid var(--teal);
  outline-offset:0;
}
.se .asset[aria-pressed=true] i:before {
  content:"";
  position:absolute;
  inset:-4px;
  background:linear-gradient(#fff,#fff) 0 0/8px 8px,linear-gradient(#fff,#fff) 100% 0/8px 8px,linear-gradient(#fff,#fff) 0 100%/8px 8px,linear-gradient(#fff,#fff) 100% 100%/8px 8px;
  background-repeat:no-repeat;
}
.se .asset span {
  overflow-wrap:anywhere;
  line-height:1.35;
}
.se .set {
  display:grid;
  gap:24px;
  align-content:start;
}
.se .tok {
  display:flex;
  flex-wrap:wrap;
  gap:6px;
  margin-top:9px;
}
.se .tok button {
  min-height:44px;
  padding:0 12px;
  border-radius:9px;
  border:1px dashed var(--line2);
  background:none;
  font-size:14px;
  color:var(--mute);
}
.se .tok button:hover {
  color:#fff;
  border-color:var(--aqua);
}
.se .outp {
  display:flex;
  flex-direction:column;
  background:#040b0c;
}
.se .files {
  flex:none;
  height:356px;
  overflow:auto;
  margin:0 -8px 20px;
  font-size:14px;
  line-height:1.4;
}
.se .files .dir {
  padding:12px 8px 5px;
  color:var(--aqua);
  font-weight:600;
}
.se .files .f {
  display:flex;
  justify-content:space-between;
  gap:14px;
  padding:6px 8px;
  border-radius:6px;
}
.se .files .f b {
  font-weight:500;
  overflow-wrap:anywhere;
}
.se .files .f span {
  color:var(--mute);
  white-space:nowrap;
  font-variant-numeric:tabular-nums;
}
.se .note {
  margin-top:18px;
  color:var(--mute);
  font-size:15px;
}
.se .plat {
  border-top:1px solid var(--line2);
  padding:34px 0 40px;
  display:grid;
  grid-template-columns:200px minmax(0,1fr);
  gap:32px;
  align-items:end;
}
.se .plat .marks {
  display:flex;
  align-items:flex-end;
  gap:clamp(22px,4vw,60px);
  flex-wrap:wrap;
}
.se .plat figure {
  display:grid;
  gap:14px;
  font-size:14px;
  line-height:1.4;
}
.se .plat figure svg {
  display:block;
  color:var(--aqua);
}
.se .plat figcaption b {
  display:block;
  font-weight:600;
}
.se .plat figcaption span {
  color:var(--mute);
}
.se .names {
  display:grid;
  grid-template-columns:minmax(0,1fr) minmax(0,1fr);
  overflow:hidden;
}
.se .names>div {
  padding:36px 40px 40px;
}
.se .names>div+div {
  background:#082324;
  border-left:1px solid var(--line);
}
.se .names li {
  padding:13px 0;
  border-bottom:1px solid var(--line);
  overflow-wrap:anywhere;
}
.se .names .was li {
  color:var(--dim);
}
.se .names .is li {
  border-color:#17403f;
  font-weight:550;
}
.se .names h3 {
  margin-bottom:12px;
}
.se .fmts {
  display:grid;
  grid-template-columns:repeat(4,minmax(0,1fr));
  gap:0 40px;
  margin-top:72px;
}
.se .fmts dt {
  font-size:34px;
  font-weight:700;
  letter-spacing:-.04em;
}
.se .fmts dd {
  color:var(--mute);
  font-size:16px;
  margin-top:8px;
}
@media (max-width:1080px) {
  .se .bench {
    grid-template-columns:repeat(2,minmax(0,1fr));
  }
  .se .bench>.outp {
    grid-column:1/-1;
    border-left:0;
    border-top:1px solid var(--line);
  }
  .se .assets {
    max-width:none;
  }
}
@media (max-width:900px) {
  .se .hero {
    padding-top:calc(72px + 44px);
  }
  .se .hero .top,
  .se .names,
  .se .plat {
    grid-template-columns:minmax(0,1fr);
    gap:28px;
  }
  .se .names {
    gap:0;
  }
  .se .names>div {
    padding:26px 22px;
  }
  .se .names>div+div {
    border-left:0;
  }
  .se .fmts {
    grid-template-columns:repeat(2,minmax(0,1fr));
    gap:32px 24px;
  }
}
@media (max-width:680px) {
  .se .bench {
    grid-template-columns:minmax(0,1fr);
  }
  .se .bench>div+div {
    border-left:0;
    border-top:1px solid var(--line);
  }
  .se .bench>div {
    padding:22px 18px;
  }
  .se .assets {
    grid-template-columns:repeat(4,minmax(0,1fr));
  }
  .se .asset span {
    font-size:12px;
  }
}

.se .sec, .se .end { scroll-margin-top: 72px; }
.se .hero { scroll-margin-top: 72px; }
`;
