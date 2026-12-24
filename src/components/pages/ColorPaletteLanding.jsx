import React, { useEffect, useRef } from "react";

/* Ported from color-palette-generator.html. The markup and demo script are the original ones;
   all CSS is scoped under .cpg. Navbar and Footer come from LandingLayout. */
export default function ColorPaletteLanding() {
  const host = useRef(null);

  useEffect(() => {
    document.title = 'Color Palette Generator for Figma, by Explified';
    let meta = document.querySelector('meta[name="description"]');
    if (!meta) {
      meta = document.createElement("meta");
      meta.name = "description";
      document.head.appendChild(meta);
    }
    meta.content = 'Turn one color into a complete system: harmonies, 50 to 900 shades, semantic colors, grays, dark mode and code exports.';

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
    <div className="cpg">
      <style>{CSS}</style>
      <div ref={host} />
    </div>
  );
}

const MARKUP = String.raw`<div class="sky" aria-hidden="true"></div>
<main>
<section class="hero">
<div class="wrap"><div class="top"><h1><span>One color in.</span><span>A whole color system out.</span></h1><div class="under"><p class="lead">Color Palette Generator builds harmonies, shades, semantic colors, grays and a dark mode from the color you already have.</p><div class="cta"><a class="btn go" href="https://www.figma.com/community/plugin/1654892796883117481/color-palette-generator" target="_blank" rel="noopener noreferrer">Open in Figma</a><a class="btn" href="#try">Try it here</a></div></div></div>

<div class="panel box" id="try"><div class="bar"><div><label class="lab" for="hex">Base color</label><div class="base"><input type="color" id="base" aria-label="Pick base color" data-val="#23b5b8"/><input class="field" id="hex" type="text" maxlength="7" spellcheck="false" autocomplete="off" data-val="#23B5B8"/></div></div><div><span class="lab">Harmony</span><div class="seg" id="harm" role="group" aria-label="Harmony"><button type="button" data-v="mono" aria-pressed="false">Monochromatic</button><button type="button" data-v="analog" aria-pressed="false">Analogous</button><button type="button" data-v="comp" aria-pressed="false">Complementary</button><button type="button" data-v="split" aria-pressed="true">Split</button><button type="button" data-v="tri" aria-pressed="false">Triadic</button><button type="button" data-v="tet" aria-pressed="false">Tetradic</button></div></div><div><button type="button" class="btn" id="rand">Surprise me</button></div></div><div id="ramps"></div></div>
<p class="note">Click any swatch to copy its hex value. This demo runs in your browser; the plugin adds the palette to your Figma file.</p></div>
</section>

<section class="sec" id="preview">
<div class="wrap duo">
<div class="head"><h2><span>See it on real UI</span><span>before you commit.</span></h2><p class="lead">Buttons, alerts and cards use your colors as you change them, in light and in dark.</p><div style="max-width:220px"><button type="button" class="tog" id="dark" aria-pressed="false">Dark mode<i></i></button></div></div><div class="ui" id="ui"></div></div>
</section>

<section class="sec" id="export">
<div class="wrap">
<div class="head"><h2><span>Designers get styles.</span><span>Developers get code.</span></h2><p class="lead">The plugin also creates Figma color styles. Here is the code for the palette you just made.</p></div>
<div class="panel" style="overflow:hidden"><div class="tabs"><div class="seg" id="fmt" role="group" aria-label="Format"><button type="button" data-v="css" aria-pressed="true">CSS variables</button><button type="button" data-v="tw" aria-pressed="false">Tailwind config</button><button type="button" data-v="json" aria-pressed="false">Design tokens</button></div><button type="button" class="btn sm" id="cp">Copy code</button></div><pre class="code" id="code" tabindex="0"></pre></div></div>
</section>

<section class="sec" id="features">
<div class="wrap">
<div class="head"><h2>Everything it generates</h2></div><div class="feat"><div><h3>Six harmonies</h3><p>Monochromatic, analogous, complementary, split-complementary, triadic and tetradic.</p></div><div><h3>Shades from 50 to 900</h3><p>Even steps for every color, light tints through deep tones.</p></div><div><h3>Semantic colors</h3><p>Success, warning, error and info, ready for your states.</p></div><div><h3>Neutral grays</h3><p>A quiet scale for text, borders and surfaces.</p></div><div><h3>Dark mode</h3><p>A matching dark palette, so night isn’t a second project.</p></div><div><h3>One-click hex</h3><p>Copy any value without opening a color picker.</p></div></div></div>
</section></main>
<section class="end">
<div class="wrap"><h2><span>Start with one color.</span><span>Finish with a system.</span></h2><p class="lead">Pick a color, choose a harmony, export the lot.</p><a class="btn go" href="https://www.figma.com/community/plugin/1654892796883117481/color-palette-generator" target="_blank" rel="noopener noreferrer">Open Color Palette Generator in Figma</a></div>
</section><div id="say" class="sr" role="status" aria-live="polite"></div>`;

/* The original page script, limited to elements inside root */
function runDemo(root) {

const $=(s,r)=>(r||root).querySelector(s),$$=(s,r)=>[...(r||root).querySelectorAll(s)];
$$('[data-val]').forEach(e=>{e.value=e.dataset.val});
function save(blob,name){const a=document.createElement('a');a.href=URL.createObjectURL(blob);a.download=name;document.body.appendChild(a);a.click();a.remove();setTimeout(()=>URL.revokeObjectURL(a.href),4000)}
function seg(id,cb){const bs=$$('#'+id+' button');bs.forEach(b=>b.addEventListener('click',()=>{bs.forEach(x=>x.setAttribute('aria-pressed',x===b));cb(b.dataset.v,b)}));return v=>bs.forEach(x=>x.setAttribute('aria-pressed',x.dataset.v===v))}
const say=t=>{const e=$('#say');if(e)e.textContent=t};
const RM=matchMedia('(prefers-reduced-motion: reduce)'),ESC=s=>String(s).replace(/[&<>"]/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]));
function rng(id,fmt,cb){const e=$('#'+id),o=$('#'+id+'-o'),f=()=>{if(o)o.textContent=fmt(+e.value)};e.addEventListener('input',()=>{f();cb(+e.value)});f();return v=>{e.value=v;f()}}
function tog(id,cb){const b=$('#'+id);b.addEventListener('click',()=>{const v=b.getAttribute('aria-pressed')!=='true';b.setAttribute('aria-pressed',v);cb(v)});return v=>b.setAttribute('aria-pressed',!!v)}
async function copy(t,b,done){let ok=true;try{await navigator.clipboard.writeText(t)}catch(e){const a=document.createElement('textarea');a.value=t;a.style.position='fixed';document.body.appendChild(a);a.select();ok=document.execCommand('copy');a.remove()}if(b){const o=b.dataset.o||(b.dataset.o=b.textContent);b.textContent=ok?(done||'Copied'):'Copy blocked';clearTimeout(b._t);b._t=setTimeout(()=>b.textContent=o,1500)}say(ok?'Copied':'Copy blocked')}
const mkc=(w,h)=>{const c=document.createElement('canvas');c.width=w;c.height=h;return c};
const FONT='"Inter Variable",Inter,system-ui,sans-serif';
const saveSvg=(s,n)=>{save(new Blob([s],{type:'image/svg+xml'}),n);say('SVG downloaded')};
const blobOf=(c,t,q)=>new Promise(r=>c.toBlob(r,t||'image/png',q));
const bytes=async b=>new Uint8Array(await b.arrayBuffer());
const fontsReady=cb=>{if(document.fonts&&document.fonts.load)Promise.all([400,600,700,800].map(w=>document.fonts.load(w+' 40px "Inter Variable"').catch(()=>{}))).then(cb)};

const h2r=h=>[1,3,5].map(i=>parseInt(h.substr(i,2),16)/255),lin=v=>v<=.04045?v/12.92:((v+.055)/1.055)**2.4,gam=v=>v<=.0031308?12.92*v:1.055*v**(1/2.4)-.055;
function toLch(h){const [r,g,b]=h2r(h).map(lin),l=Math.cbrt(.4122214708*r+.5363325363*g+.0514459929*b),m=Math.cbrt(.2119034982*r+.6806995451*g+.1073969566*b),s=Math.cbrt(.0883024619*r+.2817188376*g+.6299787005*b),L=.2104542553*l+.793617785*m-.0040720468*s,A=1.9779984951*l-2.428592205*m+.4505937099*s,B=.0259040371*l+.7827717662*m-.808675766*s;return[L,Math.hypot(A,B),(Math.atan2(B,A)*180/Math.PI+360)%360]}
function toHex(L,C,H){for(;;C*=.96){const a=C*Math.cos(H*Math.PI/180),b=C*Math.sin(H*Math.PI/180),l=(L+.3963377774*a+.2158037573*b)**3,m=(L-.1055613458*a-.0638541728*b)**3,s=(L-.0894841775*a-1.291485548*b)**3,c=[4.0767416621*l-3.3077115913*m+.2309699292*s,-1.2684380046*l+2.6097574011*m-.3413193965*s,-.0041960863*l-.7034186147*m+1.707614701*s];if(C<.002||c.every(v=>v>=-.0005&&v<=1.0005))return'#'+c.map(v=>Math.round(gam(Math.max(0,Math.min(1,v)))*255).toString(16).padStart(2,'0')).join('')}}
const ST=[50,100,200,300,400,500,600,700,800,900],LS=[.975,.945,.89,.82,.74,.655,.57,.48,.39,.29],CS=[.14,.27,.5,.76,.95,1,.96,.84,.68,.5];
const ramp=(C,H)=>LS.map((l,i)=>toHex(l,C*CS[i],H));
const lum=h=>{const c=h2r(h).map(lin);return .2126*c[0]+.7152*c[1]+.0722*c[2]},on=h=>lum(h)>.22?'#0b1a1b':'#ffffff';
const OFF={mono:[0],analog:[0,30,-30],comp:[0,180],split:[0,150,210],tri:[0,120,240],tet:[0,90,180,270]},NM=['Primary','Secondary','Accent','Extra'];
let base='#23b5b8',harm='split',dark=false,fmt='css',P={};
function make(){const [L,C,H]=toLch(base);P={};OFF[harm].forEach((o,i)=>P[NM[i]]=ramp(Math.max(C,C<.02?C:.06),(H+o+360)%360));{let b=0;LS.forEach((l,i)=>{if(Math.abs(l-L)<Math.abs(LS[b]-L))b=i});P.Primary[b]=base}P.Gray=ramp(Math.min(.012,C),H);P.Success=ramp(.15,150);P.Warning=ramp(.15,75);P.Error=ramp(.19,25);P.Info=ramp(.15,250)}
function draw(){make();$('#ramps').innerHTML=Object.entries(P).map(([n,r])=>`<div class="ramp"><h3>${n}</h3>${r.map((c,i)=>`<button type="button" data-c="${c}" style="background:${c};color:${on(c)}" aria-label="Copy ${n} ${ST[i]}, ${c}">${ST[i]}<small>${c.slice(1).toUpperCase()}</small></button>`).join('')}</div>`).join('');ui();code()}
$('#ramps').addEventListener('click',e=>{const b=e.target.closest('button');if(b)copy(b.dataset.c.toUpperCase(),b.querySelector('small'))});
function ui(){const p=P.Primary,g=P.Gray,s=P.Secondary||p,d=dark,bg=d?toHex(.19,.01,toLch(base)[2]):g[0],cd=d?toHex(.25,.013,toLch(base)[2]):'#ffffff',ink=d?g[0]:g[9],mu=d?g[3]:g[7],ln=d?g[8]:g[2],pb=d?p[4]:p[6],u=$('#ui');u.style.background=bg;u.style.borderColor=ln;u.style.color=ink;
 const al=(n,t)=>`<div class="al" style="background:${d?P[n][9]:P[n][1]};color:${d?P[n][1]:P[n][8]}">${t}</div>`;
 u.innerHTML=`<div><div class="cd" style="background:${cd};border-color:${ln}"><h3>Team plan</h3><p style="color:${mu};font-size:15px;margin:6px 0 20px">Shared libraries and unlimited files for up to ten people.</p><div style="display:flex;flex-wrap:wrap;gap:10px"><span class="b" style="background:${pb};color:${on(pb)}">Upgrade</span><span class="b" style="border-color:${d?p[4]:p[6]};color:${d?p[3]:p[7]}">Compare</span></div></div><div style="display:flex;gap:8px;margin-top:18px;flex-wrap:wrap">${Object.keys(P).slice(0,OFF[harm].length).map(n=>`<span style="background:${d?P[n][8]:P[n][1]};color:${d?P[n][1]:P[n][8]};font-size:14px;font-weight:600;padding:5px 12px;border-radius:99px">${n}</span>`).join('')}</div></div><div>${al('Success','Changes saved')}${al('Warning','Your trial ends in 3 days')}${al('Error','That card was declined')}${al('Info','A new version is available')}</div>`}
function code(){const k=n=>n.toLowerCase(),E=Object.entries(P);let t;if(fmt==='css')t=':root {\n'+E.map(([n,r])=>r.map((c,i)=>`  --${k(n)}-${ST[i]}: ${c};`).join('\n')).join('\n\n')+'\n}';else if(fmt==='tw')t="module.exports = {\n  theme: {\n    extend: {\n      colors: {\n"+E.map(([n,r])=>`        ${k(n)}: {\n`+r.map((c,i)=>`          ${ST[i]}: '${c}',`).join('\n')+'\n        },').join('\n')+'\n      },\n    },\n  },\n}';else t=JSON.stringify({color:Object.fromEntries(E.map(([n,r])=>[k(n),Object.fromEntries(r.map((c,i)=>[ST[i],{$type:'color',$value:c}]))]))},null,2);$('#code').textContent=t}
const setB=(v,f)=>{base=v.toLowerCase();$('#base').value=base;if(f!=='hex')$('#hex').value=base.toUpperCase();draw()};
$('#base').addEventListener('input',e=>setB(e.target.value));$('#hex').addEventListener('input',e=>{let v=e.target.value.trim();if(v[0]!=='#')v='#'+v;if(/^#[0-9a-f]{6}$/i.test(v))setB(v,'hex')});
const sH=seg('harm',v=>{harm=v;draw()});seg('fmt',v=>{fmt=v;code()});tog('dark',v=>{dark=v;ui()});$('#cp').onclick=e=>copy($('#code').textContent,e.currentTarget);
$('#rand').onclick=()=>{harm=Object.keys(OFF)[Math.floor(Math.random()*6)];sH(harm);setB(toHex(.5+Math.random()*.28,.08+Math.random()*.14,Math.random()*360))};
draw();


  return () => {};
}

const CSS = String.raw`@import url("https://fonts.googleapis.com/css2?family=Inter:wght@100..900&display=swap");
.cpg { --bg:#010404;--panel:#071112;--panel2:#0c1a1b;--line:#17302f;--line2:#2a4c4b;--ink:#fff;--mute:#a3b3b6;--dim:#74838d;--teal:#23b5b8;--aqua:#4fe0dd;--r:20px;color-scheme:dark }
.cpg * { box-sizing:border-box }
.cpg { background:var(--bg);color:var(--ink);font-family:"Inter Variable",Inter,system-ui,sans-serif;font-size:17px;line-height:1.6;-webkit-font-smoothing:antialiased;overflow-x:clip;position:relative }
:where(.cpg) :where(a) { color:inherit;text-decoration:none }
.cpg a:hover { color:var(--aqua) }
:where(.cpg) :where(button,input) { font:inherit;color:inherit }
:where(.cpg) button { cursor:pointer }
.cpg :focus-visible { outline:2px solid var(--aqua);outline-offset:3px }
:where(.cpg) :where(h1,h2,h3,p,ul,ol,dl,dd,figure) { margin:0;padding:0 }
:where(.cpg) :where(ul,ol) { list-style:none }
.cpg .wrap { width:100%;max-width:1280px;margin:0 auto;padding:0 40px }
.cpg .sky { position:absolute;inset:0 0 auto 0;height:980px;pointer-events:none;background:radial-gradient(620px 520px at 88% 12%,rgba(24,92,94,.55),transparent 70%),radial-gradient(720px 560px at 12% 46%,rgba(18,72,74,.5),transparent 70%) }
.cpg .sky:after { content:"";position:absolute;inset:0;background:linear-gradient(rgba(120,220,220,.07) 1px,transparent 1px) 0 0/70px 70px,linear-gradient(90deg,rgba(120,220,220,.07) 1px,transparent 1px) 0 0/70px 70px;-webkit-mask-image:linear-gradient(#000,transparent 85%);mask-image:linear-gradient(#000,transparent 85%) }
.cpg .btn { display:inline-flex;align-items:center;justify-content:center;gap:10px;min-height:52px;padding:0 30px;border-radius:99px;border:1px solid var(--line2);background:rgba(1,4,4,.5);font-size:16px;font-weight:600;white-space:nowrap;transition:background .15s,border-color .15s }
.cpg .btn:hover { border-color:var(--aqua);color:#fff }
.cpg .btn.go { background:var(--teal);border-color:var(--teal);color:#001314;box-shadow:0 0 34px rgba(35,181,184,.38) }
.cpg .btn.go:hover { background:var(--aqua);border-color:var(--aqua);color:#001314 }
.cpg .btn.sm { min-height:44px;padding:0 20px;font-size:15px;box-shadow:none }
.cpg .btn:disabled { opacity:.45;cursor:not-allowed }
.cpg h1 { font-size:clamp(40px,6vw,82px);line-height:1.03;letter-spacing:-.045em;font-weight:700;text-wrap:balance }
.cpg h1 span { display:block }
.cpg h1 span+span,
.cpg h2 span+span { color:var(--dim) }
.cpg h2 { font-size:clamp(30px,4vw,52px);line-height:1.08;letter-spacing:-.038em;font-weight:700;text-wrap:balance }
.cpg h2 span { display:block }
:where(.cpg) h3 { font-size:20px;line-height:1.3;letter-spacing:-.015em;font-weight:650 }
.cpg .lead { font-size:clamp(17px,1.5vw,20px);line-height:1.55;color:var(--mute);max-width:58ch;text-wrap:pretty }
.cpg .mute { color:var(--mute) }
.cpg .small { font-size:14px;line-height:1.5 }
.cpg .cta { display:flex;flex-wrap:wrap;gap:14px }
.cpg .sec { position:relative;padding:120px 0 0 }
.cpg .head { display:grid;gap:18px;margin-bottom:52px }
.cpg .panel { background:var(--panel);border:1px solid var(--line);border-radius:var(--r) }
.cpg .seg { display:flex;flex-wrap:wrap;gap:6px }
.cpg .seg button { min-height:44px;padding:0 15px;border-radius:10px;border:1px solid var(--line);background:var(--panel2);font-size:14px;font-weight:550;color:var(--mute) }
.cpg .seg button:hover { border-color:var(--line2);color:#fff }
.cpg .seg button[aria-pressed=true] { background:#0d3536;border-color:var(--teal);color:#fff }
.cpg .lab { display:block;font-size:14px;font-weight:600;margin-bottom:9px }
.cpg .row { display:flex;justify-content:space-between;align-items:baseline;gap:12px }
.cpg .row output { font-size:14px;color:var(--aqua);font-variant-numeric:tabular-nums }
.cpg .field { width:100%;min-height:52px;padding:0 18px;border-radius:12px;border:1px solid var(--line2);background:#030a0b;font-size:16px }
.cpg .field::placeholder { color:#7f9094 }
.cpg input[type=range] { -webkit-appearance:none;appearance:none;width:100%;height:32px;background:none;margin:0;display:block;cursor:pointer }
.cpg input[type=range]::-webkit-slider-runnable-track { height:4px;border-radius:4px;background:var(--line2) }
.cpg input[type=range]::-moz-range-track { height:4px;border-radius:4px;background:var(--line2) }
.cpg input[type=range]::-webkit-slider-thumb { -webkit-appearance:none;width:20px;height:20px;margin-top:-8px;border-radius:50%;background:var(--aqua);border:4px solid #06292a }
.cpg input[type=range]::-moz-range-thumb { width:13px;height:13px;border-radius:50%;background:var(--aqua);border:4px solid #06292a }
.cpg input[type=color] { width:44px;height:44px;padding:0;border:1px solid var(--line2);border-radius:10px;background:none;overflow:hidden;cursor:pointer }
.cpg input[type=color]::-webkit-color-swatch-wrapper { padding:0 }
.cpg input[type=color]::-webkit-color-swatch { border:0 }
.cpg input[type=color]::-moz-color-swatch { border:0 }
.cpg .steps { display:grid;grid-template-columns:repeat(3,minmax(0,1fr));border-top:1px solid var(--line2) }
.cpg .steps li { padding:28px 36px 0 0 }
.cpg .steps li+li { padding-left:36px;border-left:1px solid var(--line) }
.cpg .steps b { display:block;font-size:44px;line-height:1;letter-spacing:-.04em;color:var(--teal);margin-bottom:22px }
.cpg .steps p { margin-top:8px;color:var(--mute);max-width:36ch }
.cpg .end { margin-top:130px;border-top:1px solid var(--line);background:radial-gradient(760px 380px at 50% 100%,rgba(24,92,94,.6),transparent 72%) }
.cpg .end .wrap { padding-top:104px;padding-bottom:104px;display:grid;justify-items:center;text-align:center;gap:26px }
.cpg .sr { position:absolute;width:1px;height:1px;overflow:hidden;clip-path:inset(50%);white-space:nowrap }
@media (max-width:900px) {
.cpg .wrap { padding:0 20px }
.cpg .sec { padding-top:88px }
.cpg .head { margin-bottom:36px }
.cpg .steps { grid-template-columns:minmax(0,1fr);border:0 }
.cpg .steps li,
.cpg .steps li+li { border:0;border-top:1px solid var(--line2);padding:22px 0 26px;display:grid;grid-template-columns:56px 1fr;column-gap:8px }
.cpg .steps b { font-size:36px;grid-row:span 2 }
}
@media (prefers-reduced-motion:reduce) {
.cpg * { transition:none!important;animation:none!important }
}
.cpg .hero { position:relative;padding:68px 0 0 }
.cpg .top { display:grid;gap:26px;margin-bottom:48px }
.cpg .top.split { grid-template-columns:minmax(0,1.5fr) minmax(0,1fr);gap:56px;align-items:end }
.cpg .top.split .lead { margin-bottom:26px }
.cpg .top.mid { justify-items:center;text-align:center }
.cpg .top.mid .cta { justify-content:center }
.cpg .top .under { display:flex;flex-wrap:wrap;gap:24px 60px;align-items:center;justify-content:space-between }
.cpg .work { display:grid;grid-template-columns:minmax(0,1fr) 324px;overflow:hidden;box-shadow:0 0 100px rgba(20,90,92,.38) }
.cpg .work.flip { grid-template-columns:324px minmax(0,1fr) }
.cpg .stage { min-width:0;position:relative;background:#0b1213 }
.cpg .side { padding:24px;display:grid;gap:22px;align-content:start;min-width:0 }
.cpg .work>.side+.stage,
.cpg .work>.stage+.side { border-left:1px solid var(--line) }
.cpg .side .seg button { padding:0 12px }
.cpg .side .btn { padding:0 14px }
.cpg .acts { display:grid;gap:8px }
.cpg .acts.two { grid-template-columns:repeat(2,minmax(0,1fr)) }
.cpg .note { margin-top:18px;color:var(--mute);font-size:15px;max-width:84ch }
.cpg .tog { display:flex;justify-content:space-between;align-items:center;gap:14px;width:100%;min-height:44px;padding:0;border:0;background:none;font-size:14px;font-weight:600;text-align:left }
.cpg .tog i { flex:none;width:44px;height:26px;border-radius:99px;background:#1d3334;border:1px solid var(--line2);position:relative }
.cpg .tog i:after { content:"";position:absolute;left:3px;top:3px;width:18px;height:18px;border-radius:50%;background:#8fa3a6;transition:transform .15s }
.cpg .tog[aria-pressed=true] i { background:var(--teal);border-color:var(--teal) }
.cpg .tog[aria-pressed=true] i:after { transform:translateX(18px);background:#001314 }
.cpg .pick { display:flex;align-items:center;justify-content:center;min-height:48px;padding:0 14px;border-radius:12px;border:1px dashed var(--line2);font-size:14px;font-weight:600;cursor:pointer;text-align:center }
.cpg .pick:hover { border-color:var(--aqua) }
.cpg .pick:focus-within { outline:2px solid var(--aqua);outline-offset:3px }
.cpg .cols2 { display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:14px }
.cpg .clr { display:flex;align-items:center;gap:10px;font-size:14px;font-weight:600 }
.cpg .duo { display:grid;grid-template-columns:minmax(0,1fr) minmax(0,1.25fr);gap:80px;align-items:center }
.cpg .duo .head { margin:0 }
.cpg .list { border-top:1px solid var(--line2) }
.cpg .list>* { padding:22px 0;border-bottom:1px solid var(--line) }
.cpg .list p,
.cpg .list dd { color:var(--mute);margin-top:6px;max-width:58ch }
.cpg .list dt { font-size:20px;font-weight:650;letter-spacing:-.015em }
.cpg .feat { display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:44px 48px }
.cpg .feat p { color:var(--mute);margin-top:8px }
.cpg .code { margin:0;padding:22px;overflow:auto;font:13.500px/1.65 ui-monospace,SFMono-Regular,Menlo,Consolas,monospace;color:#cfe3e3;background:#030a0b;white-space:pre;tab-size:2 }
@media (max-width:1000px) {
.cpg .work,
.cpg .work.flip,
.cpg .duo,
.cpg .top.split { grid-template-columns:minmax(0,1fr) }
.cpg .duo { gap:40px }
.cpg .top.split { gap:26px }
.cpg .work>.side+.stage,
.cpg .work>.stage+.side { border-left:0;border-top:1px solid var(--line) }
.cpg .feat { grid-template-columns:repeat(2,minmax(0,1fr)) }
}
@media (max-width:900px) {
.cpg .hero { padding-top:40px }
}
@media (max-width:620px) {
.cpg .feat { grid-template-columns:minmax(0,1fr);gap:28px }
.cpg .side { padding:20px 18px }
}
.cpg .bar { display:grid;grid-template-columns:auto minmax(0,1fr) auto;gap:20px 32px;align-items:end;padding:22px 26px;border-bottom:1px solid var(--line) }
.cpg .bar .base { display:flex;gap:10px }
.cpg .bar input[type=color] { width:52px;height:52px;border-radius:12px }
.cpg .bar .field { width:128px }
.cpg .box { overflow:hidden;box-shadow:0 0 100px rgba(20,90,92,.38) }
.cpg .ramp { display:grid;grid-template-columns:150px repeat(10,minmax(0,1fr)) }
.cpg .ramp h3 { font-size:15px;padding:0 0 0 26px;align-self:center }
.cpg .ramp button { height:78px;border:0;padding:0 0 9px 10px;text-align:left;font-size:12px;font-weight:600;line-height:1.3;display:flex;flex-direction:column;justify-content:flex-end;min-width:0;overflow:hidden }
.cpg .ramp button:hover { box-shadow:inset 0 0 0 3px currentColor }
.cpg .ramp button:focus-visible { outline-offset:-4px;outline-color:currentColor }
.cpg .ramp small { font-size:11.500px;font-weight:500 }
.cpg .ui { border-radius:20px;padding:36px;display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:28px;border:1px solid }
.cpg .ui .b { display:inline-flex;align-items:center;min-height:46px;padding:0 22px;border-radius:10px;font-weight:650;font-size:15px;border:1.500px solid transparent }
.cpg .ui .al { padding:14px 18px;border-radius:12px;font-size:15px;font-weight:600;margin-top:10px }
.cpg .ui .cd { border-radius:14px;padding:24px;border:1px solid }
.cpg .tabs { display:flex;gap:6px;padding:14px;border-bottom:1px solid var(--line);flex-wrap:wrap }
.cpg .tabs .btn { margin-left:auto }
.cpg #code { height:420px }
@media (max-width:900px) {
.cpg .bar { grid-template-columns:minmax(0,1fr);padding:18px }
.cpg .ramp { grid-template-columns:repeat(5,minmax(0,1fr)) }
.cpg .ramp h3 { grid-column:1/-1;padding:16px 18px 8px }
.cpg .ramp button { height:62px;padding:0 0 7px 8px }
.cpg .ui { grid-template-columns:minmax(0,1fr);padding:20px }
.cpg .tabs .btn { margin-left:0 }
}
.cpg .hero { padding-top:144px }
.cpg #try, .cpg .sec { scroll-margin-top:96px }
@media (max-width:900px) { .cpg .hero { padding-top:112px } }
`;
