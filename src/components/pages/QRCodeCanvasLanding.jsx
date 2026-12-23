import React, { useEffect, useMemo, useRef, useState } from "react";
import qrcode from "../../lib/qrcode.js";

const PLUGIN_URL =
  "https://www.figma.com/community/plugin/1602697007885514401/qr-code-canvas";
const DEFAULT_URL = "https://explified.com";

/* The encoder reads text as UTF-8 bytes */
qrcode.stringToBytes = (s) => [...new TextEncoder().encode(s)];

/* ------------------------------------------------------------------
   QR rendering and styling: copied unchanged from the original demo.
   build() turns text plus a style object into an SVG string.
------------------------------------------------------------------- */
let uid = 0;
function save(blob,name){const a=document.createElement('a');a.href=URL.createObjectURL(blob);a.download=name;document.body.appendChild(a);a.click();a.remove();setTimeout(()=>URL.revokeObjectURL(a.href),4000)}
const D={dots:'fluid',eyes:'soft',fill:'linear',stops:['#0a5f62','#12898d'],eye:'#063b3d',bg:'#ffffff',mar:4,ang:45,logo:null};
const MARK='data:image/svg+xml,'+encodeURIComponent('<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 40 40"><rect width="40" height="40" rx="11" fill="#0d3536"/><path d="M12 25c0-9 16-9 16 0M20 11v5M11 14l3 4M29 14l-3 4M9 29h22" fill="none" stroke="#7df0ec" stroke-width="3" stroke-linecap="round"/></svg>');
function code(text,lvl){const q=qrcode(0,lvl);q.addData(text||' ');q.make();return q}
function build(text,o,opt={}){const q=code(text,'H'),n=q.getModuleCount(),m=o.mar,W=n+m*2,id='g'+(++uid);
 const eye=(r,c)=>(r<7&&(c<7||c>=n-7))||(r>=n-7&&c<7);
 let hole=0;if(o.logo||opt.hole){hole=Math.floor(n*.24);if((hole+n)%2)hole--}const h0=(n-hole)/2,inH=(r,c)=>hole&&r>=h0&&r<h0+hole&&c>=h0&&c<h0+hole;
 const on=(r,c)=>r>=0&&c>=0&&r<n&&c<n&&q.isDark(r,c)&&!eye(r,c)&&!inH(r,c);
 let d='';const f=v=>+v.toFixed(3);
 for(let r=0;r<n;r++)for(let c=0;c<n;c++){if(!on(r,c))continue;const x=c+m,y=r+m;
  if(o.dots==='square')d+=`M${x} ${y}h1v1h-1z`;
  else if(o.dots==='round')d+=`M${f(x+.01)} ${y+.5}a.49 .49 0 1 0 .98 0a.49 .49 0 1 0-.98 0z`;
  else if(o.dots==='diamond')d+=`M${x+.5} ${f(y-.06)}L${f(x+1.06)} ${y+.5}L${x+.5} ${f(y+1.06)}L${f(x-.06)} ${y+.5}z`;
  else if(o.dots==='bars'){if(on(r-1,c))continue;let k=1;while(on(r+k,c))k++;d+=`M${f(x+.09)} ${y+.45}a.41 .41 0 0 1 .82 0v${f(k-.9)}a.41 .41 0 0 1-.82 0z`}
  else{const t=on(r-1,c),b=on(r+1,c),l=on(r,c-1),R=on(r,c+1),k=.5,a=t||l?0:k,e=t||R?0:k,g=b||R?0:k,h=b||l?0:k;
   d+=`M${x+a} ${y}H${x+1-e}${e?`a.5 .5 0 0 1 .5 .5`:''}V${y+1-g}${g?`a.5 .5 0 0 1-.5 .5`:''}H${x+h}${h?`a.5 .5 0 0 1-.5-.5`:''}V${y+a}${a?`a.5 .5 0 0 1 .5-.5`:''}z`}}
 const rr=(x,y,s,a,b,c,e)=>`M${x+a} ${y}H${x+s-b}a${b} ${b} 0 0 1 ${b} ${b}V${y+s-c}a${c} ${c} 0 0 1-${c} ${c}H${x+e}a${e} ${e} 0 0 1-${e}-${e}V${y+a}a${a} ${a} 0 0 1 ${a}-${a}z`;
 const E={square:[[0,0,0,0],[0,0,0,0],[0,0,0,0]],soft:[[2,2,2,2],[1.2,1.2,1.2,1.2],[.9,.9,.9,.9]],circle:[[3.5,3.5,3.5,3.5],[2.5,2.5,2.5,2.5],[1.5,1.5,1.5,1.5]],leaf:[[3,.4,3,.4],[2.1,.2,2.1,.2],[1.3,.2,1.3,.2]]}[o.eyes];
 let ey='';for(const [r,c,fx,fy] of [[0,0,0,0],[0,n-7,1,0],[n-7,0,0,1]]){const t=a=>{let[p,s,u,v]=a;if(fx!==fy)[p,s,u,v]=[s,p,v,u];return[p,s,u,v]};const x=c+m,y=r+m;ey+=rr(x,y,7,...t(E[0]))+rr(x+1,y+1,5,...t(E[1]))+rr(x+2,y+2,3,...t(E[2]))}
 const st=o.stops.map((s,i)=>`<stop offset="${o.stops.length>1?f(i/(o.stops.length-1)):0}" stop-color="${s}"/>`).join('');
 let grad='',paint=o.stops[0];
 if(o.fill==='linear'){const a=o.ang*Math.PI/180,cx=W/2,l=n/2*(Math.abs(Math.cos(a))+Math.abs(Math.sin(a)));paint=`url(#${id})`;grad=`<defs><linearGradient id="${id}" gradientUnits="userSpaceOnUse" x1="${f(cx-Math.cos(a)*l)}" y1="${f(cx-Math.sin(a)*l)}" x2="${f(cx+Math.cos(a)*l)}" y2="${f(cx+Math.sin(a)*l)}">${st}</linearGradient></defs>`}
 if(o.fill==='radial'){paint=`url(#${id})`;grad=`<defs><radialGradient id="${id}" gradientUnits="userSpaceOnUse" cx="${W/2}" cy="${W/2}" r="${f(n*.68)}">${st}</radialGradient></defs>`}
 const lg=o.logo?`<image href="${o.logo}" x="${h0+m+.5}" y="${h0+m+.5}" width="${hole-1}" height="${hole-1}" preserveAspectRatio="xMidYMid meet"/>`:'';
 let extra='';if(opt.anat){extra=`<path d="M0 0h${W}v${W}H0z M${m} ${m}v${n}h${n}V${m}z" fill="#9adfe0" fill-rule="evenodd"/><rect x="${h0+m+.4}" y="${h0+m+.4}" width="${hole-.8}" height="${hole-.8}" rx="1.500" fill="#f2a63b"/>`}
 return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${W} ${W}" ${opt.size?`width="${opt.size}" height="${opt.size}" `:''}${o.dots==='square'?'shape-rendering="crispEdges"':''}>${grad}<rect width="${W}" height="${W}" fill="${o.bg}"/>${extra}<path d="${d}" fill="${paint}"/><path d="${ey}" fill="${o.eye}" fill-rule="evenodd" shape-rendering="auto"/>${lg}</svg>`}
const lum=h=>{const v=[1,3,5].map(i=>parseInt(h.substr(i,2),16)/255).map(x=>x<=.03928?x/12.92:Math.pow((x+.055)/1.055,2.4));return .2126*v[0]+.7152*v[1]+.0722*v[2]};
const ratio=(a,b)=>{const x=lum(a),y=lum(b);return(Math.max(x,y)+.05)/(Math.min(x,y)+.05)};
function check(S){const cs=[...(S.fill==='solid'?S.stops.slice(0,1):S.stops),S.eye],lo=Math.min(...cs.map(c=>ratio(c,S.bg))),inv=cs.some(c=>lum(c)>lum(S.bg));
 if(lo<3)return[1,'Too little contrast. Darken the dots or lighten the background.'];if(inv)return[1,'Light dots on a dark background. Some older scanners will miss it.'];if(S.mar<4)return[1,'Margin is tight. Four modules or more scans most reliably.'];return[0,`Ready to scan. Lowest contrast is ${lo.toFixed(1)} to 1.`]}
const M=[['Reef','Fluid dots, soft eyes',{}],['Citrus','Round dots, circle eyes',{dots:'round',eyes:'circle',stops:['#c2410c','#a3123a'],eye:'#7c1230',bg:'#fff3df'}],['Violet hour','Bars, leaf eyes',{dots:'bars',eyes:'leaf',stops:['#4c1d95','#9d174d'],eye:'#2e1065',bg:'#f6efff',ang:90}],['Newsprint','Square, one ink',{dots:'square',eyes:'square',fill:'solid',stops:['#111111'],eye:'#111111',bg:'#f1f1ec'}],
['Orchard','Fluid dots, radial fill',{fill:'radial',stops:['#3f6212','#14532d'],eye:'#b91c1c',eyes:'circle',bg:'#f4f9e4'}],['Blueprint','Diamond dots',{dots:'diamond',eyes:'square',stops:['#1e3a8a','#0369a1'],eye:'#172554',bg:'#e3efff',ang:0}],['Clay','Bars, soft eyes',{dots:'bars',stops:['#7c2d12','#92400e'],eye:'#431407',bg:'#f7d9c4',ang:120}],['With a mark','Logo in the middle',{dots:'round',eyes:'soft',stops:['#0b4a6e','#0d6b6e'],eye:'#082f49',logo:MARK,bg:'#eafffb'}]];
function makeStatic(){
const X='https://explified.com',plain={...D,dots:'square',eyes:'square',fill:'solid',stops:['#12292b'],eye:'#0f7f83'};
const anat=build(X,plain,{anat:1,hole:1});
const inner=(o,x,y,s)=>{const t=build(X,{...D,mar:2,...o});return t.replace('<svg ',`<svg x="${x}" y="${y}" width="${s}" height="${s}" `)};
const a1=`<svg viewBox="0 0 300 200" aria-hidden="true"><rect x="78" y="6" width="144" height="188" rx="8" fill="#f2a63b"/><path d="M94 30h84M94 46h56" stroke="#3b2200" stroke-width="8"/>${inner({bg:'#f2a63b',fill:'solid',stops:['#3b2200'],eye:'#3b2200'},92,72,116)}<rect x="92" y="72" width="116" height="116" fill="none" stroke="#4fe0dd" stroke-width="2"/><path d="M88 68h8v8h-8zM204 68h8v8h-8zM88 184h8v8h-8zM204 184h8v8h-8z" fill="#fff" stroke="#23b5b8" stroke-width="1.500"/></svg>`;
const a2=`<svg viewBox="0 0 300 200" aria-hidden="true"><rect x="6" y="100" width="96" height="58" rx="5" fill="#eef4f4"/>${inner({fill:'solid',stops:['#12292b'],eye:'#12292b',bg:'#eef4f4'},56,108,42)}<path d="M16 120h26M16 132h18" stroke="#12292b" stroke-width="4"/><rect x="126" y="4" width="168" height="154" rx="5" fill="#eef4f4"/>${inner({fill:'solid',stops:['#12292b'],eye:'#12292b',bg:'#eef4f4'},143,14,134)}<path d="M6 176h96M126 176h168" stroke="#23b5b8" stroke-width="2"/></svg>`;
const a3=`<svg viewBox="0 0 300 200" aria-hidden="true"><rect x="22" y="8" width="256" height="160" rx="10" fill="#123c5a"/><path d="M44 60h84M44 80h60" stroke="#fff" stroke-width="9"/><path d="M44 108h70" stroke="#7fb4c9" stroke-width="5"/>${inner({fill:'solid',stops:['#0b2c44'],eye:'#0b2c44',bg:'#fff'},148,33,110)}<path d="M120 190h60M150 168v22" stroke="#2a4c4b" stroke-width="6"/></svg>`;
return{anat,a1,a2,a3};
}

const DOTS = [
  ["square", "Square"],
  ["round", "Round"],
  ["fluid", "Fluid"],
  ["diamond", "Diamond"],
  ["bars", "Bars"],
];
const EYES = [
  ["square", "Square"],
  ["soft", "Soft"],
  ["circle", "Circle"],
  ["leaf", "Leaf"],
];
const FILLS = [
  ["solid", "Solid"],
  ["linear", "Linear"],
  ["radial", "Radial"],
];
const RULES = [
  [
    "#9adfe0",
    "The margin",
    "Keep four empty modules around the code so a camera can find its edge.",
  ],
  [
    "#0f7f83",
    "The eyes",
    "Restyle or recolor them, but keep the ring, the gap and the solid center.",
  ],
  [
    "#f2a63b",
    "The logo",
    "Keep it small and centered. Error correction rebuilds what it covers, up to a point.",
  ],
];
const OUTS = [
  [
    "a1",
    "Onto the canvas",
    "Add the code straight to your Figma file, next to the design it belongs in.",
  ],
  [
    "a2",
    "SVG for print",
    "Vector output stays crisp on a business card or a shopfront.",
  ],
  [
    "a3",
    "PNG for screens",
    "A high-quality bitmap for slides, email and social posts.",
  ],
];

const TOO_LONG = "That text is too long for one code. Shorten it.";

export default function QRCodeCanvasLanding() {
  const [url, setUrl] = useState(DEFAULT_URL);
  const [moodText, setMoodText] = useState(DEFAULT_URL);
  const [S, setS] = useState(() => ({ ...D, stops: [...D.stops] }));
  const [say, setSay] = useState("");

  const fileRef = useRef(null);
  const plateRef = useRef(null);
  const lastPlate = useRef("");
  const lastMoods = useRef([]);

  useEffect(() => {
    document.title = "QR Code Canvas for Figma, by Explified";
    let meta = document.querySelector('meta[name="description"]');
    if (!meta) {
      meta = document.createElement("meta");
      meta.name = "description";
      document.head.appendChild(meta);
    }
    meta.content =
      "Design scannable QR codes in Figma: dot and eye styles, gradients, logos and brand palettes, exported as SVG or PNG or placed on the canvas.";
    return () => {
      document.title = "Explified";
    };
  }, []);

  const text = url.trim() || DEFAULT_URL;

  // The mood thumbnails follow the text after a short pause, like the original page
  useEffect(() => {
    const t = setTimeout(() => setMoodText(text), 250);
    return () => clearTimeout(t);
  }, [text]);

  const plate = useMemo(() => {
    try {
      return { html: build(text, S), err: false };
    } catch (e) {
      return { html: null, err: true };
    }
  }, [text, S]);
  if (plate.html) lastPlate.current = plate.html;
  const plateHtml = plate.html || lastPlate.current;

  const moods = useMemo(() => {
    try {
      return M.map((m) => build(moodText, { ...D, ...m[2] }));
    } catch (e) {
      return null;
    }
  }, [moodText]);
  if (moods) lastMoods.current = moods;
  const moodHtml = moods || lastMoods.current;

  const statics = useMemo(() => makeStatic(), []);

  const [bad, msg] = plate.err ? [1, TOO_LONG] : check(S);

  const patch = (p) => setS((s) => ({ ...s, ...p }));
  const load = (o) =>
    setS({ ...D, ...o, stops: [...(o.stops || D.stops)] });

  const setFill = (v) =>
    setS((s) => {
      const stops = [...s.stops];
      if (v !== "solid" && stops.length < 2) stops.push("#12898d");
      return { ...s, fill: v, stops };
    });
  const setStop = (i, v) =>
    setS((s) => ({ ...s, stops: s.stops.map((c, k) => (k === i ? v : c)) }));
  const addStop = () =>
    setS((s) => ({ ...s, stops: [...s.stops, s.stops[s.stops.length - 1]] }));
  const removeStop = () => setS((s) => ({ ...s, stops: s.stops.slice(0, -1) }));

  const onLogo = (e) => {
    const f = e.target.files && e.target.files[0];
    if (!f) return;
    const r = new FileReader();
    r.onload = () => patch({ logo: r.result });
    r.readAsDataURL(f);
  };
  const removeLogo = () => {
    patch({ logo: null });
    if (fileRef.current) fileRef.current.value = "";
  };

  const reset = () => {
    setUrl(DEFAULT_URL);
    setMoodText(DEFAULT_URL);
    if (fileRef.current) fileRef.current.value = "";
    load({});
    setSay("Reset");
  };

  const downloadSvg = () => {
    save(
      new Blob([build(text, S, { size: 1024 })], { type: "image/svg+xml" }),
      "qr-code.svg",
    );
    setSay("SVG downloaded");
  };
  const downloadPng = () => {
    const im = new Image();
    im.onload = () => {
      const c = document.createElement("canvas");
      c.width = c.height = 2048;
      c.getContext("2d").drawImage(im, 0, 0, 2048, 2048);
      c.toBlob((b) => {
        save(b, "qr-code.png");
        setSay("PNG downloaded");
      });
    };
    im.src =
      "data:image/svg+xml," +
      encodeURIComponent(build(text, S, { size: 2048 }));
  };

  const pickMood = (i) => {
    load(M[i][2]);
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (plateRef.current)
      plateRef.current.scrollIntoView({
        block: "center",
        behavior: reduce ? "auto" : "smooth",
      });
  };

  const stopCount = S.fill === "solid" ? 1 : S.stops.length;

  return (
    <div className="qr">
      <style>{CSS}</style>
      <div className="sky" aria-hidden="true" />

      <main>
        {/* HERO + LIVE EDITOR */}
        <section className="hero" id="try">
          <div className="wrap">
            <div>
              <h1>
                <span>A QR code in your brand.</span>
                <span>It still scans.</span>
              </h1>
              <p className="lead">
                QR Code Canvas makes codes you can restyle down to the dots and
                eyes, then places them in your Figma file or exports SVG and
                PNG.
              </p>
              <div className="cta" style={{ marginBottom: "32px" }}>
                <a
                  className="btn go"
                  href={PLUGIN_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  Open in Figma
                </a>
              </div>
              <label className="lab" htmlFor="qr-url">
                Your link or text
              </label>
              <input
                className="field"
                id="qr-url"
                type="text"
                spellCheck={false}
                autoComplete="off"
                maxLength={300}
                value={url}
                onChange={(e) => setUrl(e.target.value)}
              />
            </div>

            <div className="ctl">
              <div>
                <span className="lab">Dots</span>
                <div className="seg" role="group" aria-label="Dots">
                  {DOTS.map(([v, label]) => (
                    <button
                      type="button"
                      key={v}
                      aria-pressed={S.dots === v}
                      onClick={() => patch({ dots: v })}
                    >
                      {label}
                    </button>
                  ))}
                </div>
              </div>
              <div>
                <span className="lab">Eyes</span>
                <div className="seg" role="group" aria-label="Eyes">
                  {EYES.map(([v, label]) => (
                    <button
                      type="button"
                      key={v}
                      aria-pressed={S.eyes === v}
                      onClick={() => patch({ eyes: v })}
                    >
                      {label}
                    </button>
                  ))}
                </div>
              </div>
              <div>
                <span className="lab">Fill</span>
                <div className="seg" role="group" aria-label="Fill">
                  {FILLS.map(([v, label]) => (
                    <button
                      type="button"
                      key={v}
                      aria-pressed={S.fill === v}
                      onClick={() => setFill(v)}
                    >
                      {label}
                    </button>
                  ))}
                </div>
              </div>
              <div className="two">
                <div>
                  <span className="lab">Color stops</span>
                  <div className="stops">
                    {S.stops.slice(0, stopCount).map((c, i) => (
                      <input
                        type="color"
                        key={i}
                        value={c}
                        aria-label={`Color stop ${i + 1}`}
                        onChange={(e) => setStop(i, e.target.value)}
                      />
                    ))}
                    {S.fill !== "solid" && (
                      <>
                        <button
                          type="button"
                          className="plus"
                          aria-label="Add a stop"
                          disabled={stopCount > 3}
                          onClick={addStop}
                        >
                          +
                        </button>
                        <button
                          type="button"
                          className="plus"
                          aria-label="Remove a stop"
                          disabled={stopCount < 3}
                          onClick={removeStop}
                        >
                          −
                        </button>
                      </>
                    )}
                  </div>
                </div>
                <div>
                  <span className="lab">Eyes and background</span>
                  <div className="stops">
                    <input
                      type="color"
                      aria-label="Eye color"
                      value={S.eye}
                      onChange={(e) => patch({ eye: e.target.value })}
                    />
                    <input
                      type="color"
                      aria-label="Background color"
                      value={S.bg}
                      onChange={(e) => patch({ bg: e.target.value })}
                    />
                  </div>
                </div>
              </div>
              <div className="two">
                <div>
                  <div className="row">
                    <label className="lab" htmlFor="qr-mar">
                      Margin
                    </label>
                    <output>
                      {S.mar + (S.mar === 1 ? " module" : " modules")}
                    </output>
                  </div>
                  <input
                    type="range"
                    id="qr-mar"
                    min="0"
                    max="8"
                    step="1"
                    value={S.mar}
                    onChange={(e) => patch({ mar: +e.target.value })}
                  />
                </div>
                <div>
                  <div className="row">
                    <label className="lab" htmlFor="qr-ang">
                      Gradient angle
                    </label>
                    <output>
                      {S.fill === "linear" ? S.ang + "°" : "Linear only"}
                    </output>
                  </div>
                  <input
                    type="range"
                    id="qr-ang"
                    min="0"
                    max="180"
                    step="5"
                    value={S.ang}
                    disabled={S.fill !== "linear"}
                    onChange={(e) => patch({ ang: +e.target.value })}
                  />
                </div>
              </div>
              <div>
                <span className="lab">Logo</span>
                <div className="seg">
                  <label className="pick">
                    Upload PNG or SVG
                    <input
                      className="sr"
                      type="file"
                      accept="image/png,image/svg+xml"
                      ref={fileRef}
                      onChange={onLogo}
                    />
                  </label>
                  <button type="button" onClick={() => patch({ logo: MARK })}>
                    Use a sample mark
                  </button>
                  <button type="button" onClick={removeLogo}>
                    Remove logo
                  </button>
                </div>
              </div>
            </div>

            <div className="stage">
              <div
                className="plate"
                ref={plateRef}
                role="img"
                aria-label="Your QR code"
                dangerouslySetInnerHTML={{ __html: plateHtml }}
              />
              <p className="status" data-bad={bad ? "1" : "0"}>
                <i />
                <span>{msg}</span>
              </p>
              <div className="cta">
                <button type="button" className="btn" onClick={downloadSvg}>
                  Download SVG
                </button>
                <button type="button" className="btn" onClick={downloadPng}>
                  Download PNG
                </button>
                <button type="button" className="btn" onClick={reset}>
                  Reset
                </button>
              </div>
              <p className="small mute">
                A browser demo that makes real codes. The plugin does this
                inside Figma and adds the result to your canvas.
              </p>
            </div>
          </div>
        </section>

        {/* MOODS */}
        <section className="sec" id="styles">
          <div className="wrap">
            <div className="head">
              <h2>
                <span>Same link.</span>
                <span>Eight different moods.</span>
              </h2>
              <p className="lead">
                Pick one to load it into the editor above. Every one of these is
                a live code, so point your phone at it.
              </p>
            </div>
            <div className="moods">
              {M.map((m, i) => (
                <button type="button" key={m[0]} onClick={() => pickMood(i)}>
                  <div
                    aria-hidden="true"
                    dangerouslySetInnerHTML={{ __html: moodHtml[i] || "" }}
                  />
                  <span>
                    {m[0]}
                    <small>{m[1]}</small>
                  </span>
                </button>
              ))}
            </div>
          </div>
        </section>

        {/* SCANNING RULES */}
        <section className="sec" id="scan">
          <div className="wrap scan">
            <div
              className="anat"
              role="img"
              aria-label="A QR code with its margin, eyes and logo area highlighted"
              dangerouslySetInnerHTML={{ __html: statics.anat }}
            />
            <div>
              <div className="head">
                <h2>
                  <span>Style it hard.</span>
                  <span>Leave these three alone.</span>
                </h2>
              </div>
              <dl className="rules">
                {RULES.map(([color, term, desc]) => (
                  <div key={term}>
                    <i style={{ background: color }} />
                    <dt>{term}</dt>
                    <dd>{desc}</dd>
                  </div>
                ))}
              </dl>
            </div>
          </div>
        </section>

        {/* OUTPUTS */}
        <section className="sec" id="place">
          <div className="wrap">
            <div className="head">
              <h2>Three ways out</h2>
            </div>
            <ul className="outs">
              {OUTS.map(([key, title, desc]) => (
                <li className="panel" key={key}>
                  <div
                    className="art"
                    dangerouslySetInnerHTML={{ __html: statics[key] }}
                  />
                  <h3>{title}</h3>
                  <p>{desc}</p>
                </li>
              ))}
            </ul>
          </div>
        </section>
      </main>

      {/* FINAL CTA */}
      <section className="end">
        <div className="wrap">
          <h2>
            <span>Put your link</span>
            <span>in your own colors.</span>
          </h2>
          <p className="lead">
            Style the code, check it scans, place it on your canvas.
          </p>
          <a
            className="btn go"
            href={PLUGIN_URL}
            target="_blank"
            rel="noopener noreferrer"
          >
            Open QR Code Canvas in Figma
          </a>
        </div>
      </section>
      <p className="tm">
        “QR Code” is a registered trademark of DENSO WAVE INCORPORATED.
      </p>

      <div className="sr" role="status" aria-live="polite">
        {say}
      </div>
    </div>
  );
}

/* All rules are scoped under .qr so nothing leaks into other pages.
   The site Navbar/Footer come from LandingLayout, so the page has none of its own. */
const CSS = String.raw`@import url("https://fonts.googleapis.com/css2?family=Inter:wght@100..900&display=swap");
.qr {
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
.qr {
  background:var(--bg);
  color:var(--ink);
  font-family:"Inter Variable",Inter,system-ui,sans-serif;
  font-size:17px;
  line-height:1.6;
  -webkit-font-smoothing:antialiased;
  overflow-x:clip;
  position:relative;
}
:where(.qr) :where(a) {
  color:inherit;
  text-decoration:none;
}
.qr a:hover {
  color:var(--aqua);
}
:where(.qr) :where(button,input) {
  font:inherit;
  color:inherit;
}
:where(.qr) button {
  cursor:pointer;
}
.qr :focus-visible {
  outline:2px solid var(--aqua);
  outline-offset:3px;
}
:where(.qr) :where(h1,h2,h3,p,ul,ol,dl,dd,figure) {
  margin:0;
  padding:0;
}
:where(.qr) :where(ul,ol) {
  list-style:none;
}
.qr .wrap {
  width:100%;
  max-width:1280px;
  margin:0 auto;
  padding:0 40px;
}
.qr .sky {
  position:absolute;
  inset:0 0 auto 0;
  height:980px;
  pointer-events:none;
  background:radial-gradient(620px 520px at 88% 12%,rgba(24,92,94,.55),transparent 70%),radial-gradient(720px 560px at 12% 46%,rgba(18,72,74,.5),transparent 70%);
}
.qr .sky:after {
  content:"";
  position:absolute;
  inset:0;
  background:linear-gradient(rgba(120,220,220,.07) 1px,transparent 1px) 0 0/70px 70px,linear-gradient(90deg,rgba(120,220,220,.07) 1px,transparent 1px) 0 0/70px 70px;
  -webkit-mask-image:linear-gradient(#000,transparent 85%);
  mask-image:linear-gradient(#000,transparent 85%);
}
.qr .btn {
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
.qr .btn:hover {
  border-color:var(--aqua);
  color:#fff;
}
.qr .btn.go,
.qr .btn.go {
  background:var(--teal);
  border-color:var(--teal);
  color:#001314;
  box-shadow:0 0 34px rgba(35,181,184,.38);
}
.qr .btn.go:hover {
  background:var(--aqua);
  border-color:var(--aqua);
  color:#001314;
}
.qr .btn.sm {
  min-height:44px;
  padding:0 20px;
  font-size:15px;
  box-shadow:none;
}
.qr .btn:disabled {
  opacity:.45;
  cursor:not-allowed;
}
.qr h1 {
  font-size:clamp(40px,6vw,82px);
  line-height:1.03;
  letter-spacing:-.045em;
  font-weight:700;
  text-wrap:balance;
}
.qr h1 span {
  display:block;
}
.qr h1 span+span,
.qr h2 span+span {
  color:var(--dim);
}
.qr h2 {
  font-size:clamp(30px,4vw,52px);
  line-height:1.08;
  letter-spacing:-.038em;
  font-weight:700;
  text-wrap:balance;
}
.qr h2 span {
  display:block;
}
:where(.qr) h3 {
  font-size:20px;
  line-height:1.3;
  letter-spacing:-.015em;
  font-weight:650;
}
.qr .lead {
  font-size:clamp(17px,1.5vw,20px);
  line-height:1.55;
  color:var(--mute);
  max-width:58ch;
  text-wrap:pretty;
}
.qr .mute {
  color:var(--mute);
}
.qr .small {
  font-size:14px;
  line-height:1.5;
}
.qr .cta {
  display:flex;
  flex-wrap:wrap;
  gap:14px;
}
.qr .sec {
  position:relative;
  padding:120px 0 0;
}
.qr .head {
  display:grid;
  gap:18px;
  margin-bottom:52px;
}
.qr .panel {
  background:var(--panel);
  border:1px solid var(--line);
  border-radius:var(--r);
}
.qr .seg {
  display:flex;
  flex-wrap:wrap;
  gap:6px;
}
.qr .seg button {
  min-height:44px;
  padding:0 15px;
  border-radius:10px;
  border:1px solid var(--line);
  background:var(--panel2);
  font-size:14px;
  font-weight:550;
  color:var(--mute);
}
.qr .seg button:hover {
  border-color:var(--line2);
  color:#fff;
}
.qr .seg button[aria-pressed=true] {
  background:#0d3536;
  border-color:var(--teal);
  color:#fff;
}
.qr .lab {
  display:block;
  font-size:14px;
  font-weight:600;
  margin-bottom:9px;
}
.qr .row {
  display:flex;
  justify-content:space-between;
  align-items:baseline;
  gap:12px;
}
.qr .row output {
  font-size:14px;
  color:var(--aqua);
  font-variant-numeric:tabular-nums;
}
.qr .field {
  width:100%;
  min-height:52px;
  padding:0 18px;
  border-radius:12px;
  border:1px solid var(--line2);
  background:#030a0b;
  font-size:16px;
}
.qr .field::placeholder {
  color:#7f9094;
}
.qr input[type=range] {
  -webkit-appearance:none;
  appearance:none;
  width:100%;
  height:32px;
  background:none;
  margin:0;
  display:block;
  cursor:pointer;
}
.qr input[type=range]::-webkit-slider-runnable-track {
  height:4px;
  border-radius:4px;
  background:var(--line2);
}
.qr input[type=range]::-moz-range-track {
  height:4px;
  border-radius:4px;
  background:var(--line2);
}
.qr input[type=range]::-webkit-slider-thumb {
  -webkit-appearance:none;
  width:20px;
  height:20px;
  margin-top:-8px;
  border-radius:50%;
  background:var(--aqua);
  border:4px solid #06292a;
}
.qr input[type=range]::-moz-range-thumb {
  width:13px;
  height:13px;
  border-radius:50%;
  background:var(--aqua);
  border:4px solid #06292a;
}
.qr input[type=color] {
  width:44px;
  height:44px;
  padding:0;
  border:1px solid var(--line2);
  border-radius:10px;
  background:none;
  overflow:hidden;
  cursor:pointer;
}
.qr input[type=color]::-webkit-color-swatch-wrapper {
  padding:0;
}
.qr input[type=color]::-webkit-color-swatch {
  border:0;
}
.qr input[type=color]::-moz-color-swatch {
  border:0;
}
.qr .steps {
  display:grid;
  grid-template-columns:repeat(3,minmax(0,1fr));
  border-top:1px solid var(--line2);
}
.qr .steps li {
  padding:28px 36px 0 0;
}
.qr .steps li+li {
  padding-left:36px;
  border-left:1px solid var(--line);
}
.qr .steps b {
  display:block;
  font-size:44px;
  line-height:1;
  letter-spacing:-.04em;
  color:var(--teal);
  margin-bottom:22px;
}
.qr .steps p {
  margin-top:8px;
  color:var(--mute);
  max-width:36ch;
}
.qr .end {
  margin-top:130px;
  border-top:1px solid var(--line);
  background:radial-gradient(760px 380px at 50% 100%,rgba(24,92,94,.6),transparent 72%);
}
.qr .end .wrap {
  padding-top:104px;
  padding-bottom:104px;
  display:grid;
  justify-items:center;
  text-align:center;
  gap:26px;
}
.qr .sr {
  position:absolute;
  width:1px;
  height:1px;
  overflow:hidden;
  clip-path:inset(50%);
  white-space:nowrap;
}
@media (max-width:900px) {
  .qr .wrap {
    padding:0 20px;
  }
  .qr .sec {
    padding-top:88px;
  }
  .qr .head {
    margin-bottom:36px;
  }
  .qr .steps {
    grid-template-columns:minmax(0,1fr);
    border:0;
  }
  .qr .steps li,
  .qr .steps li+li {
    border:0;
    border-top:1px solid var(--line2);
    padding:22px 0 26px;
    display:grid;
    grid-template-columns:56px 1fr;
    column-gap:8px;
  }
  .qr .steps b {
    font-size:36px;
    grid-row:span 2;
  }
}
@media (prefers-reduced-motion:reduce) {
  .qr * {
    transition:none!important;
    animation:none!important;
  }
}
.qr .hero {
  position:relative;
  padding:calc(72px + 56px) 0 0;
}
.qr .hero .wrap {
  display:grid;
  grid-template-columns:minmax(0,1fr) minmax(0,1fr);
  gap:32px 72px;
  grid-template-rows:auto 1fr;
  align-items:start;
}
.qr .hero .lead {
  margin:24px 0 32px;
}
.qr .hero h1 {
  font-size:clamp(40px,5.1vw,70px);
}
.qr .stage {
  display:grid;
  gap:18px;
}
.qr .plate {
  border-radius:28px;
  overflow:hidden;
  box-shadow:0 0 110px rgba(35,181,184,.28);
  line-height:0;
}
.qr .plate svg {
  width:100%;
  height:auto;
  display:block;
}
.qr .status {
  display:flex;
  gap:11px;
  align-items:flex-start;
  font-size:15px;
  line-height:1.45;
  min-height:44px;
}
.qr .status i {
  flex:none;
  width:10px;
  height:10px;
  border-radius:50%;
  margin-top:6px;
  background:var(--aqua);
}
.qr .status[data-bad="1"] i {
  background:#ffb454;
  border-radius:2px;
  transform:rotate(45deg);
}
.qr .ctl {
  display:grid;
  gap:24px;
}
.qr .stage {
  grid-column:2;
  grid-row:1/3;
}
.qr .two {
  display:grid;
  grid-template-columns:repeat(2,minmax(0,1fr));
  gap:26px;
}
.qr .stops {
  display:flex;
  flex-wrap:wrap;
  gap:8px;
  align-items:center;
}
.qr .plus {
  width:44px;
  height:44px;
  border-radius:10px;
  border:1px dashed var(--line2);
  background:none;
  font-size:20px;
  color:var(--mute);
}
.qr .plus:hover {
  color:#fff;
  border-color:var(--aqua);
}
.qr .plus:disabled {
  opacity:.35;
  cursor:not-allowed;
}
.qr .ck {
  display:flex;
  align-items:center;
  gap:10px;
  font-size:14px;
  color:var(--mute);
}
.qr .pick {
  display:inline-flex;
  align-items:center;
  min-height:44px;
  padding:0 15px;
  border-radius:10px;
  border:1px solid var(--line);
  background:var(--panel2);
  font-size:14px;
  font-weight:550;
  color:var(--mute);
  cursor:pointer;
}
.qr .pick:hover {
  color:#fff;
  border-color:var(--line2);
}
.qr .pick:focus-within {
  outline:2px solid var(--aqua);
  outline-offset:3px;
}
.qr .moods {
  display:grid;
  grid-template-columns:repeat(4,minmax(0,1fr));
  gap:20px;
}
.qr .moods button {
  padding:0;
  border:0;
  background:none;
  text-align:left;
  display:grid;
  gap:14px;
  font-weight:600;
}
.qr .moods button div {
  border-radius:16px;
  overflow:hidden;
  line-height:0;
  outline:1px solid var(--line);
  outline-offset:0;
}
.qr .moods button:hover div {
  outline:2px solid var(--aqua);
  outline-offset:4px;
}
.qr .moods svg {
  width:100%;
  height:auto;
  display:block;
}
.qr .moods span {
  display:block;
}
.qr .moods small {
  display:block;
  font-size:14px;
  font-weight:400;
  color:var(--mute);
}
.qr .scan {
  display:grid;
  grid-template-columns:minmax(0,1fr) minmax(0,1.1fr);
  gap:80px;
  align-items:center;
}
.qr .anat {
  background:#fff;
  border-radius:20px;
  line-height:0;
  overflow:hidden;
}
.qr .anat svg {
  width:100%;
  height:auto;
}
.qr .rules {
  border-top:1px solid var(--line2);
}
.qr .rules div {
  display:grid;
  grid-template-columns:22px minmax(0,1fr);
  gap:4px 18px;
  padding:24px 0;
  border-bottom:1px solid var(--line);
}
.qr .rules dt {
  font-size:20px;
  font-weight:650;
  letter-spacing:-.015em;
  grid-column:2;
}
.qr .rules i {
  grid-row:1;
  width:18px;
  height:18px;
  border-radius:5px;
  margin-top:8px;
}
.qr .rules dd {
  grid-column:2;
  color:var(--mute);
  max-width:52ch;
}
.qr .outs {
  display:grid;
  grid-template-columns:repeat(3,minmax(0,1fr));
  gap:20px;
}
.qr .outs li {
  padding:30px 30px 34px;
  min-width:0;
}
.qr .outs .art {
  height:210px;
  display:grid;
  place-items:center;
  margin-bottom:28px;
}
.qr .outs .art svg {
  height:200px;
  width:auto;
  max-width:100%;
}
.qr .outs p {
  color:var(--mute);
  margin-top:8px;
}
@media (max-width:1000px) {
  .qr .hero .wrap,
  .qr .scan {
    grid-template-columns:minmax(0,1fr);
    gap:44px;
  }
  .qr .stage {
    grid-column:1;
    grid-row:2;
  }
  .qr .moods {
    grid-template-columns:repeat(2,minmax(0,1fr));
  }
  .qr .outs {
    grid-template-columns:minmax(0,1fr);
  }
}
@media (max-width:900px) {
  .qr .hero {
    padding-top:calc(72px + 28px);
  }
}
@media (max-width:520px) {
  .qr .two {
    grid-template-columns:minmax(0,1fr);
  }
  .qr .seg button,
  .qr .pick {
    padding:0 12px;
  }
  .qr .moods {
    gap:20px 14px;
  }
}

.qr .sec, .qr .end, .qr .hero { scroll-margin-top: 72px; }
.qr .tm { text-align: center; color: var(--dim); font-size: 13px; padding: 20px 20px 36px; }
`;
