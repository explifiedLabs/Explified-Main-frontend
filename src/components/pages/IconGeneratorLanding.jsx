import React, { useEffect, useRef } from "react";
import ICONS from "../../lib/fontAwesomeSample.js";

/* Ported from icon-generator.html. The markup and demo script are the original ones;
   all CSS is scoped under .icg. Navbar and Footer come from LandingLayout. */
export default function IconGeneratorLanding() {
  const host = useRef(null);

  useEffect(() => {
    document.title = 'Icon Generator for Figma, by Explified';
    let meta = document.querySelector('meta[name="description"]');
    if (!meta) {
      meta = document.createElement("meta");
      meta.name = "description";
      document.head.appendChild(meta);
    }
    meta.content = 'Put any icon on a solid, gradient or glass background, tune the shape, padding, border and shadow, and export clean SVG.';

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
    <div className="icg">
      <style>{CSS}</style>
      <div ref={host} />
    </div>
  );
}

const MARKUP = String.raw`<div class="sky" aria-hidden="true"></div>
<main>
<section class="hero">
<div class="wrap"><div class="top split"><h1><span>An icon is half the job.</span><span>Here’s the other half.</span></h1><div><p class="lead">Icon Generator puts your icons on solid, gradient or glass tiles, right inside Figma, and exports them as clean SVG.</p><div class="cta"><a class="btn go" href="https://www.figma.com/community/plugin/1656705139080315856/icon-generator" target="_blank" rel="noopener noreferrer">Open in Figma</a><a class="btn" href="#try">Try it here</a></div></div></div>

<div class="panel studio" id="try"><div class="lib"><input class="field" id="q" type="search" placeholder="Search icons" aria-label="Search icons" autocomplete="off"/><div class="g" id="g"></div><label class="pick">Import your own SVG<input class="sr" type="file" id="up" accept=".svg,image/svg+xml"/></label></div><div class="view" id="view" role="img" aria-label="Icon preview"></div>
<div class="side"><div><span class="lab">Background</span><div class="seg" id="bg" role="group" aria-label="Background"><button type="button" data-v="solid" aria-pressed="false">Solid</button><button type="button" data-v="grad" aria-pressed="true">Gradient</button><button type="button" data-v="glass" aria-pressed="false">Glass</button></div></div><div><span class="lab">Shape</span><div class="seg" id="shape" role="group" aria-label="Shape"><button type="button" data-v="circle" aria-pressed="false">Circle</button><button type="button" data-v="round" aria-pressed="false">Rounded</button><button type="button" data-v="square" aria-pressed="false">Square</button><button type="button" data-v="squir" aria-pressed="true">Squircle</button><button type="button" data-v="hex" aria-pressed="false">Hexagon</button></div></div><div class="cols2"><label class="clr"><input type="color" id="c1" data-val="#4fe0dd"/>Fill</label><label class="clr"><input type="color" id="c2" data-val="#0b5f78"/>Blend</label><label class="clr"><input type="color" id="ci" data-val="#ffffff"/>Icon</label><label class="clr"><input type="color" id="cb" data-val="#ffffff"/>Border</label></div><div class="cols2"><div><div class="row"><label class="lab" for="pad">Padding</label><output id="pad-o"></output></div><input type="range" id="pad" min="8" max="40" step="1" data-val="25"/></div><div><div class="row"><label class="lab" for="rad">Radius</label><output id="rad-o"></output></div><input type="range" id="rad" min="0" max="50" step="1" data-val="24"/></div><div><div class="row"><label class="lab" for="bw">Border</label><output id="bw-o"></output></div><input type="range" id="bw" min="0" max="8" step="1" data-val="0"/></div><div><div class="row"><label class="lab" for="sh">Shadow</label><output id="sh-o"></output></div><input type="range" id="sh" min="0" max="30" step="1" data-val="14"/></div></div><div class="acts two"><button type="button" class="btn sm" id="rnd">Shuffle</button><button type="button" class="btn sm go" id="dl">Download SVG</button></div></div></div>
<p class="note">This demo has a sample icon library and exports real SVG files. The plugin has its own built-in library and works on your canvas.</p></div>
</section>

<section class="sec" id="set">
<div class="wrap">
<div class="head"><h2><span>One recipe.</span><span>A matching set.</span></h2><p class="lead">These twelve follow the settings above. Change the shape or color and the whole set moves with it.</p></div><div class="setw" id="setw"></div></div>
</section>

<section class="sec" id="styles">
<div class="wrap">
<div class="head"><h2>Three kinds of background</h2></div><div class="sty" id="sty"></div></div>
</section>

<section class="sec" id="how">
<div class="wrap">
<div class="head"><h2>From glyph to finished icon</h2></div><ol class="steps"><li><b>1</b><h3>Choose</h3><p>Search the built-in library or import your own SVG.</p></li><li><b>2</b><h3>Style</h3><p>Set the background, shape, padding, border and shadow.</p></li><li><b>3</b><h3>Export</h3><p>Take a scalable SVG for your app, site or design system.</p></li></ol></div>
</section></main>
<section class="end">
<div class="wrap"><h2><span>Give every icon</span><span>a proper home.</span></h2><p class="lead">Pick an icon, style the tile, drop it into your file.</p><a class="btn go" href="https://www.figma.com/community/plugin/1656705139080315856/icon-generator" target="_blank" rel="noopener noreferrer">Open Icon Generator in Figma</a></div>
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

const I=ICONS;
const by={};I.forEach(i=>by[i[0]]=i);let uid=0;
let S={n:'mountain',bg:'grad',shape:'squir',c1:'#4fe0dd',c2:'#0b5f78',ci:'#ffffff',cb:'#ffffff',pad:25,rad:24,bw:0,sh:14},own=null;
const f=v=>+v.toFixed(2);
function outline(s,r){if(s==='circle')return'<circle cx="100" cy="100" r="100"/>';if(s==='square')return'<rect width="200" height="200"/>';if(s==='round')return`<rect width="200" height="200" rx="${r*2}"/>`;
 if(s==='squir'){let d='';for(let i=0;i<120;i++){const a=i/120*2*Math.PI,c=Math.cos(a),q=Math.sin(a),k=2/4.6;d+=(i?'L':'M')+f(100+100*Math.sign(c)*Math.abs(c)**k)+' '+f(100+100*Math.sign(q)*Math.abs(q)**k)}return`<path d="${d}z"/>`}
 const R=Math.min(r,42)*.9,P=[0,1,2,3,4,5].map(i=>{const a=(i*60-90)*Math.PI/180;return[100+100*Math.cos(a),100+100*Math.sin(a)]});let d='';P.forEach((p,i)=>{const a=P[(i+5)%6],b=P[(i+1)%6],m=(p,q)=>{const l=Math.hypot(q[0]-p[0],q[1]-p[1]);return[p[0]+(q[0]-p[0])/l*R,p[1]+(q[1]-p[1])/l*R]},x=m(p,a),y=m(p,b);d+=(i?'L':'M')+f(x[0])+' '+f(x[1])+'Q'+f(p[0])+' '+f(p[1])+' '+f(y[0])+' '+f(y[1])});return`<path d="${d}z"/>`}
function icon(o,n){const id='i'+(++uid),sh=outline(o.shape,o.rad),box=200-o.pad*4;let art;const u=!n&&own;const g=by[n||o.n],vw=u?u.w:g[3],vh=u?u.h:g[4],k=Math.min(box/vw,box/vh),x=100-vw*k/2,y=100-vh*k/2;art=`<g transform="translate(${f(x)} ${f(y)}) scale(${+k.toFixed(5)})" fill="${o.ci}">${u?u.b:`<path d="${g[5]}"/>`}</g>`;
 let defs='',fill=o.c1;if(o.bg==='grad'){defs+=`<linearGradient id="${id}g" x1="0" y1="0" x2="1" y2="1"><stop stop-color="${o.c1}"/><stop offset="1" stop-color="${o.c2}"/></linearGradient>`;fill=`url(#${id}g)`}if(o.bg==='glass'){defs+=`<linearGradient id="${id}g" x1="0" y1="0" x2="1" y2="1"><stop stop-color="#fff" stop-opacity=".52"/><stop offset="1" stop-color="${o.c1}" stop-opacity=".16"/></linearGradient><linearGradient id="${id}e" x1="0" y1="0" x2="1" y2="1"><stop stop-color="#fff" stop-opacity=".9"/><stop offset="1" stop-color="#fff" stop-opacity=".12"/></linearGradient>`;fill=`url(#${id}g)`}
 defs+=`<clipPath id="${id}c">${sh}</clipPath>`;if(o.sh)defs+=`<filter id="${id}s" x="-40%" y="-40%" width="180%" height="190%"><feDropShadow dx="0" dy="${f(o.sh*.6)}" stdDeviation="${f(o.sh*.6)}" flood-color="#00131c" flood-opacity="${o.bg==='glass'?.28:.45}"/></filter>`;
 const w=o.bw*2,st=(c,ww)=>`<g clip-path="url(#${id}c)" fill="none" stroke="${c}" stroke-width="${ww*2}">${sh}</g>`,m=o.sh*2;
 return`<svg xmlns="http://www.w3.org/2000/svg" viewBox="${-m} ${-m} ${200+2*m} ${200+2*m}"><defs>${defs}</defs><g fill="${fill}"${o.sh?` filter="url(#${id}s)"`:''}>${sh}</g>${o.bg==='glass'?st(`url(#${id}e)`,3):''}${w?st(o.cb,w):''}${art}</svg>`}
const SET=['house','calendar-days','camera','music','location-dot','comment','wallet','chart-pie','book-open','headphones','cloud-sun','heart'];
const crop=s=>s.replace(/viewBox="[^"]+"/,'viewBox="-4 -4 208 208"');
function draw(){$('#view').innerHTML=icon(S).replace('<svg ','<svg aria-hidden="true" ');$('#setw').innerHTML=SET.map(n=>crop(icon(S,n))).join('')}
$('#g').innerHTML=I.map(i=>`<button type="button" data-n="${i[0]}" aria-label="${i[1]}" title="${i[1]}" aria-pressed="${i[0]===S.n}"><svg viewBox="0 0 ${i[3]} ${i[4]}" fill="currentColor" aria-hidden="true"><path d="${i[5]}"/></svg></button>`).join('')+'<p class="mute small" id="none" hidden="hidden" style="grid-column:1/-1">No match. Try a simpler word.</p>';
const mark=()=>$$('#g button').forEach(b=>b.setAttribute('aria-pressed',!own&&b.dataset.n===S.n));
$('#g').addEventListener('click',e=>{const b=e.target.closest('button');if(!b)return;S.n=b.dataset.n;own=null;mark();draw()});
$('#q').addEventListener('input',e=>{const q=e.target.value.trim().toLowerCase();let n=0;$$('#g button').forEach((b,i)=>{const h=(I[i][0].replace(/-/g,' ')+' '+I[i][1]+' '+I[i][2]).toLowerCase().includes(q);b.style.display=h?'':'none';n+=h});$('#none').hidden=!!n});
$('#up').addEventListener('change',async e=>{const x=e.target.files[0];if(!x)return;const d=new DOMParser().parseFromString(await x.text(),'image/svg+xml'),s=d.documentElement;if(s.nodeName!=='svg'){say('That file is not an SVG');return}s.querySelectorAll('script,foreignObject,style,image,use,a').forEach(n=>n.remove());s.querySelectorAll('*').forEach(n=>[...n.attributes].forEach(a=>{if(/^on|href/i.test(a.name))n.removeAttribute(a.name);if(a.name==='fill'&&a.value!=='none')n.removeAttribute('fill');if(a.name==='stroke'&&a.value!=='none')n.setAttribute('stroke',S.ci)}));const v=(s.getAttribute('viewBox')||`0 0 ${parseFloat(s.getAttribute('width'))||24} ${parseFloat(s.getAttribute('height'))||24}`).split(/[\s,]+/).map(Number),at=['fill','stroke','stroke-width','stroke-linecap','stroke-linejoin'].filter(a=>s.getAttribute(a)&&(a!=='fill'||s.getAttribute(a)==='none')).map(a=>`${a}="${a==='stroke'?S.ci:ESC(s.getAttribute(a))}"`).join(' ');own={w:v[2]||24,h:v[3]||24,b:`<g transform="translate(${-v[0]||0} ${-v[1]||0})" ${at}>${s.innerHTML}</g>`};mark();draw();say('SVG imported')});
const sB=seg('bg',v=>{S.bg=v;draw()}),sS=seg('shape',v=>{S.shape=v;draw()});['c1','c2','ci','cb'].forEach(k=>$('#'+k).addEventListener('input',e=>{S[k]=e.target.value;draw()}));
const R={};[['pad','%'],['rad','%'],['bw',' px'],['sh','']].forEach(([k,u])=>R[k]=rng(k,v=>v+u,v=>{S[k]=v;if(k==='rad'&&S.shape!=='round'&&S.shape!=='hex'){S.shape='round';sS('round')}draw()}));
function load(o){Object.assign(S,o);sB(S.bg);sS(S.shape);['c1','c2','ci','cb'].forEach(k=>$('#'+k).value=S[k]);for(const k in R)R[k](S[k]);mark();draw()}
const PAL=[['#ffb45c','#d6336c','#ffffff'],['#4fe0dd','#0b5f78','#ffffff'],['#b7e36a','#1f7a4d','#0c2b1b'],['#8f7bff','#3b1fa8','#ffffff'],['#ffe27a','#f08a24','#3b2200'],['#f7f3ea','#d9cfb8','#23302f'],['#26323a','#0b1115','#4fe0dd']];
$('#rnd').onclick=()=>{own=null;const r=a=>a[Math.floor(Math.random()*a.length)],p=r(PAL);load({n:r(I)[0],bg:r(['solid','grad','grad','glass']),shape:r(['circle','round','squir','hex']),c1:p[0],c2:p[1],ci:p[2],pad:22+Math.floor(Math.random()*8),bw:r([0,0,0,3]),sh:r([0,10,16])})};
$('#dl').onclick=()=>saveSvg(icon(S).replace('<svg ','<svg width="512" height="512" '),(own?'icon':S.n)+'.svg');
const EX=[['Solid','One flat color. Reads clearly at the smallest sizes.','#0f2324',{bg:'solid',c1:'#f0a35e',ci:'#3b1d00',shape:'circle',sh:0,bw:0,pad:26}],['Gradient','Two colors, for app icons and feature lists.','#0f2324',{bg:'grad',c1:'#8f7bff',c2:'#3b1fa8',ci:'#ffffff',shape:'squir',sh:14,bw:0,pad:25}],['Glass','See-through, for tiles over photos and color.','radial-gradient(circle at 34% 34%,#f0a35e 0,transparent 34%),radial-gradient(circle at 66% 66%,#4a6be0 0,transparent 42%),#17303f',{bg:'glass',c1:'#ffffff',ci:'#ffffff',shape:'round',rad:24,sh:12,bw:0,pad:26}]];
$('#sty').innerHTML=EX.map((x,i)=>`<button type="button"><div class="a" style="background:${x[2]}">${crop(icon({...S,...x[3]},['bell','bolt','sun'][i]))}</div><h3>${x[0]}</h3><span>${x[1]}</span></button>`).join('');
$$('#sty button').forEach((b,i)=>b.onclick=()=>{load(EX[i][3]);$('#try').scrollIntoView({behavior:RM.matches?'auto':'smooth'})});
draw();


  return () => {};
}

const CSS = String.raw`@import url("https://fonts.googleapis.com/css2?family=Inter:wght@100..900&display=swap");
.icg { --bg:#010404;--panel:#071112;--panel2:#0c1a1b;--line:#17302f;--line2:#2a4c4b;--ink:#fff;--mute:#a3b3b6;--dim:#74838d;--teal:#23b5b8;--aqua:#4fe0dd;--r:20px;color-scheme:dark }
.icg * { box-sizing:border-box }
.icg { background:var(--bg);color:var(--ink);font-family:"Inter Variable",Inter,system-ui,sans-serif;font-size:17px;line-height:1.6;-webkit-font-smoothing:antialiased;overflow-x:clip;position:relative }
:where(.icg) :where(a) { color:inherit;text-decoration:none }
.icg a:hover { color:var(--aqua) }
:where(.icg) :where(button,input) { font:inherit;color:inherit }
:where(.icg) button { cursor:pointer }
.icg :focus-visible { outline:2px solid var(--aqua);outline-offset:3px }
:where(.icg) :where(h1,h2,h3,p,ul,ol,dl,dd,figure) { margin:0;padding:0 }
:where(.icg) :where(ul,ol) { list-style:none }
.icg .wrap { width:100%;max-width:1280px;margin:0 auto;padding:0 40px }
.icg .sky { position:absolute;inset:0 0 auto 0;height:980px;pointer-events:none;background:radial-gradient(620px 520px at 88% 12%,rgba(24,92,94,.55),transparent 70%),radial-gradient(720px 560px at 12% 46%,rgba(18,72,74,.5),transparent 70%) }
.icg .sky:after { content:"";position:absolute;inset:0;background:linear-gradient(rgba(120,220,220,.07) 1px,transparent 1px) 0 0/70px 70px,linear-gradient(90deg,rgba(120,220,220,.07) 1px,transparent 1px) 0 0/70px 70px;-webkit-mask-image:linear-gradient(#000,transparent 85%);mask-image:linear-gradient(#000,transparent 85%) }
.icg .btn { display:inline-flex;align-items:center;justify-content:center;gap:10px;min-height:52px;padding:0 30px;border-radius:99px;border:1px solid var(--line2);background:rgba(1,4,4,.5);font-size:16px;font-weight:600;white-space:nowrap;transition:background .15s,border-color .15s }
.icg .btn:hover { border-color:var(--aqua);color:#fff }
.icg .btn.go { background:var(--teal);border-color:var(--teal);color:#001314;box-shadow:0 0 34px rgba(35,181,184,.38) }
.icg .btn.go:hover { background:var(--aqua);border-color:var(--aqua);color:#001314 }
.icg .btn.sm { min-height:44px;padding:0 20px;font-size:15px;box-shadow:none }
.icg .btn:disabled { opacity:.45;cursor:not-allowed }
.icg h1 { font-size:clamp(40px,6vw,82px);line-height:1.03;letter-spacing:-.045em;font-weight:700;text-wrap:balance }
.icg h1 span { display:block }
.icg h1 span+span,
.icg h2 span+span { color:var(--dim) }
.icg h2 { font-size:clamp(30px,4vw,52px);line-height:1.08;letter-spacing:-.038em;font-weight:700;text-wrap:balance }
.icg h2 span { display:block }
:where(.icg) h3 { font-size:20px;line-height:1.3;letter-spacing:-.015em;font-weight:650 }
.icg .lead { font-size:clamp(17px,1.5vw,20px);line-height:1.55;color:var(--mute);max-width:58ch;text-wrap:pretty }
.icg .mute { color:var(--mute) }
.icg .small { font-size:14px;line-height:1.5 }
.icg .cta { display:flex;flex-wrap:wrap;gap:14px }
.icg .sec { position:relative;padding:120px 0 0 }
.icg .head { display:grid;gap:18px;margin-bottom:52px }
.icg .panel { background:var(--panel);border:1px solid var(--line);border-radius:var(--r) }
.icg .seg { display:flex;flex-wrap:wrap;gap:6px }
.icg .seg button { min-height:44px;padding:0 15px;border-radius:10px;border:1px solid var(--line);background:var(--panel2);font-size:14px;font-weight:550;color:var(--mute) }
.icg .seg button:hover { border-color:var(--line2);color:#fff }
.icg .seg button[aria-pressed=true] { background:#0d3536;border-color:var(--teal);color:#fff }
.icg .lab { display:block;font-size:14px;font-weight:600;margin-bottom:9px }
.icg .row { display:flex;justify-content:space-between;align-items:baseline;gap:12px }
.icg .row output { font-size:14px;color:var(--aqua);font-variant-numeric:tabular-nums }
.icg .field { width:100%;min-height:52px;padding:0 18px;border-radius:12px;border:1px solid var(--line2);background:#030a0b;font-size:16px }
.icg .field::placeholder { color:#7f9094 }
.icg input[type=range] { -webkit-appearance:none;appearance:none;width:100%;height:32px;background:none;margin:0;display:block;cursor:pointer }
.icg input[type=range]::-webkit-slider-runnable-track { height:4px;border-radius:4px;background:var(--line2) }
.icg input[type=range]::-moz-range-track { height:4px;border-radius:4px;background:var(--line2) }
.icg input[type=range]::-webkit-slider-thumb { -webkit-appearance:none;width:20px;height:20px;margin-top:-8px;border-radius:50%;background:var(--aqua);border:4px solid #06292a }
.icg input[type=range]::-moz-range-thumb { width:13px;height:13px;border-radius:50%;background:var(--aqua);border:4px solid #06292a }
.icg input[type=color] { width:44px;height:44px;padding:0;border:1px solid var(--line2);border-radius:10px;background:none;overflow:hidden;cursor:pointer }
.icg input[type=color]::-webkit-color-swatch-wrapper { padding:0 }
.icg input[type=color]::-webkit-color-swatch { border:0 }
.icg input[type=color]::-moz-color-swatch { border:0 }
.icg .steps { display:grid;grid-template-columns:repeat(3,minmax(0,1fr));border-top:1px solid var(--line2) }
.icg .steps li { padding:28px 36px 0 0 }
.icg .steps li+li { padding-left:36px;border-left:1px solid var(--line) }
.icg .steps b { display:block;font-size:44px;line-height:1;letter-spacing:-.04em;color:var(--teal);margin-bottom:22px }
.icg .steps p { margin-top:8px;color:var(--mute);max-width:36ch }
.icg .end { margin-top:130px;border-top:1px solid var(--line);background:radial-gradient(760px 380px at 50% 100%,rgba(24,92,94,.6),transparent 72%) }
.icg .end .wrap { padding-top:104px;padding-bottom:104px;display:grid;justify-items:center;text-align:center;gap:26px }
.icg .sr { position:absolute;width:1px;height:1px;overflow:hidden;clip-path:inset(50%);white-space:nowrap }
@media (max-width:900px) {
.icg .wrap { padding:0 20px }
.icg .sec { padding-top:88px }
.icg .head { margin-bottom:36px }
.icg .steps { grid-template-columns:minmax(0,1fr);border:0 }
.icg .steps li,
.icg .steps li+li { border:0;border-top:1px solid var(--line2);padding:22px 0 26px;display:grid;grid-template-columns:56px 1fr;column-gap:8px }
.icg .steps b { font-size:36px;grid-row:span 2 }
}
@media (prefers-reduced-motion:reduce) {
.icg * { transition:none!important;animation:none!important }
}
.icg .hero { position:relative;padding:68px 0 0 }
.icg .top { display:grid;gap:26px;margin-bottom:48px }
.icg .top.split { grid-template-columns:minmax(0,1.5fr) minmax(0,1fr);gap:56px;align-items:end }
.icg .top.split .lead { margin-bottom:26px }
.icg .top.mid { justify-items:center;text-align:center }
.icg .top.mid .cta { justify-content:center }
.icg .top .under { display:flex;flex-wrap:wrap;gap:24px 60px;align-items:center;justify-content:space-between }
.icg .work { display:grid;grid-template-columns:minmax(0,1fr) 324px;overflow:hidden;box-shadow:0 0 100px rgba(20,90,92,.38) }
.icg .work.flip { grid-template-columns:324px minmax(0,1fr) }
.icg .stage { min-width:0;position:relative;background:#0b1213 }
.icg .side { padding:24px;display:grid;gap:22px;align-content:start;min-width:0 }
.icg .work>.side+.stage,
.icg .work>.stage+.side { border-left:1px solid var(--line) }
.icg .side .seg button { padding:0 12px }
.icg .side .btn { padding:0 14px }
.icg .acts { display:grid;gap:8px }
.icg .acts.two { grid-template-columns:repeat(2,minmax(0,1fr)) }
.icg .note { margin-top:18px;color:var(--mute);font-size:15px;max-width:84ch }
.icg .tog { display:flex;justify-content:space-between;align-items:center;gap:14px;width:100%;min-height:44px;padding:0;border:0;background:none;font-size:14px;font-weight:600;text-align:left }
.icg .tog i { flex:none;width:44px;height:26px;border-radius:99px;background:#1d3334;border:1px solid var(--line2);position:relative }
.icg .tog i:after { content:"";position:absolute;left:3px;top:3px;width:18px;height:18px;border-radius:50%;background:#8fa3a6;transition:transform .15s }
.icg .tog[aria-pressed=true] i { background:var(--teal);border-color:var(--teal) }
.icg .tog[aria-pressed=true] i:after { transform:translateX(18px);background:#001314 }
.icg .pick { display:flex;align-items:center;justify-content:center;min-height:48px;padding:0 14px;border-radius:12px;border:1px dashed var(--line2);font-size:14px;font-weight:600;cursor:pointer;text-align:center }
.icg .pick:hover { border-color:var(--aqua) }
.icg .pick:focus-within { outline:2px solid var(--aqua);outline-offset:3px }
.icg .cols2 { display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:14px }
.icg .clr { display:flex;align-items:center;gap:10px;font-size:14px;font-weight:600 }
.icg .duo { display:grid;grid-template-columns:minmax(0,1fr) minmax(0,1.25fr);gap:80px;align-items:center }
.icg .duo .head { margin:0 }
.icg .list { border-top:1px solid var(--line2) }
.icg .list>* { padding:22px 0;border-bottom:1px solid var(--line) }
.icg .list p,
.icg .list dd { color:var(--mute);margin-top:6px;max-width:58ch }
.icg .list dt { font-size:20px;font-weight:650;letter-spacing:-.015em }
.icg .feat { display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:44px 48px }
.icg .feat p { color:var(--mute);margin-top:8px }
.icg .code { margin:0;padding:22px;overflow:auto;font:13.500px/1.65 ui-monospace,SFMono-Regular,Menlo,Consolas,monospace;color:#cfe3e3;background:#030a0b;white-space:pre;tab-size:2 }
@media (max-width:1000px) {
.icg .work,
.icg .work.flip,
.icg .duo,
.icg .top.split { grid-template-columns:minmax(0,1fr) }
.icg .duo { gap:40px }
.icg .top.split { gap:26px }
.icg .work>.side+.stage,
.icg .work>.stage+.side { border-left:0;border-top:1px solid var(--line) }
.icg .feat { grid-template-columns:repeat(2,minmax(0,1fr)) }
}
@media (max-width:900px) {
.icg .hero { padding-top:40px }
}
@media (max-width:620px) {
.icg .feat { grid-template-columns:minmax(0,1fr);gap:28px }
.icg .side { padding:20px 18px }
}
.icg .studio { display:grid;grid-template-columns:270px minmax(0,1fr) 312px;overflow:hidden;box-shadow:0 0 110px rgba(20,90,92,.42) }
.icg .studio>* { min-width:0 }
.icg .lib { border-right:1px solid var(--line);padding:20px;display:flex;flex-direction:column;gap:14px;height:700px }
.icg .lib .g { flex:1;overflow:auto;display:grid;grid-template-columns:repeat(4,minmax(0,1fr));grid-auto-rows:52px;gap:4px;align-content:start }
.icg .lib .g button { border:1px solid transparent;border-radius:10px;background:none;display:grid;place-items:center;padding:0;color:#d3e0e0 }
.icg .lib .g button:hover { background:var(--panel2) }
.icg .lib .g button[aria-pressed=true] { background:#0d3536;border-color:var(--teal);color:var(--aqua) }
.icg .lib .g svg { width:24px;height:20px }
.icg .view { display:grid;place-items:center;height:700px;background:radial-gradient(circle at 30% 26%,#f0a35e 0,transparent 32%),radial-gradient(circle at 72% 68%,#4a6be0 0,transparent 38%),radial-gradient(circle at 78% 20%,#23b5b8 0,transparent 34%),#152a3a;position:relative }
.icg .view svg { width:min(66%,360px);height:auto;overflow:visible }
.icg .studio .side { border-left:1px solid var(--line);height:700px;overflow:auto;gap:20px }
.icg .setw { display:grid;grid-template-columns:repeat(6,minmax(0,1fr));gap:28px }
.icg .setw svg { width:100%;height:auto;overflow:visible;display:block }
.icg .sty { display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:24px;align-items:start }
.icg .sty button { padding:0;border:0;background:none;text-align:left }
.icg .sty .a { height:270px;border-radius:20px;display:grid;place-items:center;margin-bottom:20px }
.icg .sty .a svg { width:132px;height:132px;overflow:visible }
.icg .sty button:hover .a { outline:2px solid var(--aqua);outline-offset:4px }
.icg .sty h3+span { display:block;color:var(--mute);margin-top:4px }
@media (max-width:1100px) {
.icg .studio { grid-template-columns:minmax(0,1fr) }
.icg .view { order:-1;height:380px }
.icg .view svg { width:220px }
.icg .lib { height:300px;border:0;border-top:1px solid var(--line) }
.icg .lib .g { grid-template-columns:repeat(auto-fill,minmax(50px,1fr)) }
.icg .studio .side { height:auto;border:0;border-top:1px solid var(--line) }
}
@media (max-width:760px) {
.icg .setw { grid-template-columns:repeat(3,minmax(0,1fr));gap:20px }
.icg .sty { grid-template-columns:minmax(0,1fr) }
}
.icg .hero { padding-top:144px }
.icg #try, .icg .sec { scroll-margin-top:96px }
@media (max-width:900px) { .icg .hero { padding-top:112px } }
`;
