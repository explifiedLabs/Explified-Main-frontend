import React, { useEffect, useRef } from "react";

/* Ported from design-token-generator.html. The markup and demo script are the original ones;
   all CSS is scoped under .dtg. Navbar and Footer come from LandingLayout. */
export default function DesignTokenLanding() {
  const host = useRef(null);

  useEffect(() => {
    document.title = 'Design Token Generator for Figma, by Explified';
    let meta = document.querySelector('meta[name="description"]');
    if (!meta) {
      meta = document.createElement("meta");
      meta.name = "description";
      document.head.appendChild(meta);
    }
    meta.content = 'Scan Figma designs for colors, type, spacing, radius, shadows and opacity, then create variables and export JSON, CSS or SCSS.';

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
    <div className="dtg">
      <style>{CSS}</style>
      <div ref={host} />
    </div>
  );
}

const MARKUP = String.raw`<div class="sky" aria-hidden="true"></div>
<main>
<section class="hero">
<div class="wrap"><div class="top"><h1><span>Scan the design.</span><span>Ship the tokens.</span></h1><div class="under"><p class="lead">Design Token Generator finds the colors, type, spacing, radius, shadows and opacity your file already uses, and turns them into variables and code.</p><div class="cta"><a class="btn go" href="https://www.figma.com/community/plugin/1681713310859327829/design-token-generator" target="_blank" rel="noopener noreferrer">Open in Figma</a><a class="btn" href="#try">Try it here</a></div></div></div>

<div class="panel scan" id="try"><div class="art" id="art"><div class="smp" id="smp"></div></div><div class="found"><header><div class="seg" id="pick" role="group" aria-label="Sample design"><button type="button" data-v="0" aria-pressed="true">Booking</button><button type="button" data-v="1" aria-pressed="false">Player</button><button type="button" data-v="2" aria-pressed="false">Invoice</button></div><span class="small mute" id="cnt"></span></header><div class="tk" id="tk"></div></div></div>
<p class="note">Hover or tap a token to see where it’s used. The demo really does read the sample design; the plugin reads your Figma file.</p></div>
</section>

<section class="sec" id="finds">
<div class="wrap">
<div class="head"><h2><span>Six kinds of decision,</span><span>found and named.</span></h2></div><div class="kinds"><div><div class="k"><svg width="86" height="60" aria-hidden="true"><circle cx="24" cy="30" r="22" fill="#f0a35e"/><circle cx="43" cy="30" r="22" fill="#d6336c" opacity=".85"/><circle cx="62" cy="30" r="22" fill="#4a6be0" opacity=".85"/></svg></div><h3>Color</h3><p>Fills, text and strokes</p></div><div><div class="k" style="font-size:58px;font-weight:750;letter-spacing:-.05em;line-height:1">Ag</div><h3>Typography</h3><p>Size, weight, line height</p></div><div><div class="k"><svg width="90" height="60" aria-hidden="true"><path d="M8 4v52M82 4v52M10 30h70" stroke="#4fe0dd" stroke-width="3"/><path d="M18 22l-8 8 8 8M72 22l8 8-8 8" fill="none" stroke="#4fe0dd" stroke-width="3"/></svg></div><h3>Spacing</h3><p>Padding and gaps</p></div><div><div class="k"><svg width="70" height="70" aria-hidden="true"><path d="M4 66V34A30 30 0 0 1 34 4h32" fill="none" stroke="#4fe0dd" stroke-width="5"/></svg></div><h3>Radius</h3><p>Every corner in use</p></div><div><div class="k"><div style="width:62px;height:62px;border-radius:12px;background:#e9f1f1;box-shadow:0 14px 26px #23b5b8"></div></div><h3>Shadow</h3><p>Elevation levels</p></div><div><div class="k"><svg width="96" height="40" aria-hidden="true"><path d="M0 0h20v40H0z" fill="#fff"/><path d="M25 0h20v40H25z" fill="#fff" opacity=".7"/><path d="M50 0h20v40H50z" fill="#fff" opacity=".4"/><path d="M75 0h20v40H75z" fill="#fff" opacity=".15"/></svg></div><h3>Opacity</h3><p>Muted and disabled states</p></div></div></div>
</section>

<section class="sec" id="export">
<div class="wrap">
<div class="head"><h2><span>The handoff file</span><span>writes itself.</span></h2><p class="lead">This is the export for the sample you scanned above. In Figma the same tokens also become reusable variables.</p></div>
<div class="panel" style="overflow:hidden"><div class="tabs"><div class="seg" id="fmt" role="group" aria-label="Format"><button type="button" data-v="css" aria-pressed="true">CSS</button><button type="button" data-v="scss" aria-pressed="false">SCSS</button><button type="button" data-v="json" aria-pressed="false">JSON</button></div><div class="cta"><button type="button" class="btn sm" id="cp">Copy</button><button type="button" class="btn sm" id="dl">Download</button></div></div><pre class="code" id="code" tabindex="0"></pre></div></div>
</section>

<section class="sec" id="how">
<div class="wrap">
<div class="head"><h2>From messy file to clean tokens</h2></div><ol class="steps"><li><b>1</b><h3>Scan</h3><p>Run the plugin and it reads the styles in your design.</p></li><li><b>2</b><h3>Generate</h3><p>Turn what it found into reusable Figma Variables.</p></li><li><b>3</b><h3>Export</h3><p>Send JSON, CSS or SCSS to the codebase.</p></li></ol></div>
</section></main>
<section class="end">
<div class="wrap"><h2><span>Your design already has a system.</span><span>Go and get it.</span></h2><p class="lead">Scan the file you have, export the tokens your team needs.</p><a class="btn go" href="https://www.figma.com/community/plugin/1681713310859327829/design-token-generator" target="_blank" rel="noopener noreferrer">Open Design Token Generator in Figma</a></div>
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

const bt='display:block;text-align:center;font-weight:650;';
const SM=[`<div style="background:#ffffff;border-radius:24px;padding:24px;box-shadow:0 20px 40px rgba(0,0,0,0.35);color:#1b2a4a"><div style="background:#ffd9b8;border-radius:16px;padding:24px;margin-bottom:24px"><div style="font-size:14px;font-weight:600;color:#a8481a">3 nights in May</div><div style="font-size:32px;font-weight:750;line-height:36px;color:#1b2a4a">Cabin by the lake</div></div><div style="font-size:16px;font-weight:400;line-height:24px;color:#5a6680;margin-bottom:16px">Sleeps four, with a wood stove and a rowing boat.</div><div style="display:flex;gap:8px;margin-bottom:24px"><div style="background:#eaf0ff;color:#2a4bd0;border-radius:99px;padding:8px 16px;font-size:14px;font-weight:600">Wi-Fi</div><div style="background:#eaf0ff;color:#2a4bd0;border-radius:99px;padding:8px 16px;font-size:14px;font-weight:600">Sauna</div><div style="background:#eaf0ff;color:#2a4bd0;border-radius:99px;padding:8px 16px;font-size:14px;font-weight:600;opacity:0.4">Pets</div></div><div style="${bt}background:#2a4bd0;color:#ffffff;border-radius:12px;padding:16px;font-size:16px;box-shadow:0 8px 16px rgba(42,75,208,0.3)">Book for €480</div></div>`,
`<div style="background:#1d1433;border-radius:32px;padding:32px;box-shadow:0 24px 48px rgba(0,0,0,0.5);color:#ffffff"><div style="background:#ff5d5d;border-radius:20px;padding:48px 24px;margin-bottom:24px;box-shadow:0 12px 24px rgba(255,93,93,0.35)"><div style="font-size:40px;font-weight:800;line-height:44px;color:#1d1433">Slow Tides</div></div><div style="font-size:20px;font-weight:650;line-height:28px">Harbour lights</div><div style="font-size:14px;font-weight:400;line-height:20px;color:#b9aee0;margin-bottom:20px">Side A, track 2</div><div style="background:#3a2b63;border-radius:99px;padding:0;margin-bottom:24px"><div style="background:#ffd166;border-radius:99px;width:42%;height:6px"></div></div><div style="display:flex;gap:12px"><div style="${bt}flex:1;background:#3a2b63;color:#ffffff;border-radius:16px;padding:12px;font-size:14px;opacity:0.6">Back</div><div style="${bt}flex:2;background:#ffd166;color:#1d1433;border-radius:16px;padding:12px;font-size:14px">Pause</div><div style="${bt}flex:1;background:#3a2b63;color:#ffffff;border-radius:16px;padding:12px;font-size:14px">Next</div></div></div>`,
`<div style="background:#fcfcf7;border-radius:4px;padding:32px;box-shadow:0 16px 32px rgba(0,0,0,0.4);color:#1f2a1f"><div style="font-size:28px;font-weight:750;line-height:32px;margin-bottom:4px">Invoice 0148</div><div style="font-size:14px;font-weight:400;line-height:20px;color:#6a7566;margin-bottom:32px">Due 14 January</div>${[['Shelving, oak','€620'],['Delivery','€45'],['Fitting','€180']].map(x=>`<div style="display:flex;justify-content:space-between;padding:12px 0;border-bottom:1px solid #dcdfd0;font-size:16px;font-weight:400;line-height:24px"><span>${x[0]}</span><span>${x[1]}</span></div>`).join('')}<div style="display:flex;justify-content:space-between;padding:20px 0;font-size:20px;font-weight:700;line-height:28px"><span>Total</span><span style="color:#2e6b3a">€845</span></div><div style="display:flex;gap:12px"><div style="${bt}flex:1;background:#2e6b3a;color:#fcfcf7;border-radius:8px;padding:12px;font-size:16px">Pay now</div><div style="${bt}flex:1;background:#e3ead9;color:#2e6b3a;border-radius:8px;padding:12px;font-size:16px;opacity:0.7">Download</div></div></div>`];
let cur=0,fmt='css',T=[];
const hx=c=>{const m=c.match(/[\d.]+/g).map(Number);return m.length>3&&m[3]===0?null:'#'+m.slice(0,3).map(v=>v.toString(16).padStart(2,'0')).join('')};
const hsl=h=>{const [r,g,b]=[1,3,5].map(i=>parseInt(h.substr(i,2),16)/255),M=Math.max(r,g,b),m=Math.min(r,g,b),l=(M+m)/2,d=M-m,s=d?d/(1-Math.abs(2*l-1)):0;let q=0;if(d)q=M===r?((g-b)/d+6)%6:M===g?(b-r)/d+2:(r-g)/d+4;return[q*60,s,l,d]};
const hue=h=>{const [a,s,l,d]=hsl(h);if(d<.07)return'neutral';if(a>=15&&a<45&&l<.35)return'brown';return[[15,'red'],[42,'orange'],[68,'yellow'],[165,'green'],[195,'teal'],[250,'blue'],[290,'violet'],[340,'pink'],[361,'red']].find(x=>a<x[0])[1]};
function scan(){const g={color:new Map,font:new Map,space:new Map,radius:new Map,shadow:new Map,opacity:new Map},put=(m,k,e)=>{if(!m.has(k))m.set(k,new Set);m.get(k).add(e)};
 $$('#smp *').forEach(e=>{const s=getComputedStyle(e),txt=[...e.childNodes].some(n=>n.nodeType===3&&n.textContent.trim()),b=hx(s.backgroundColor);if(b)put(g.color,b,e);if(txt){put(g.color,hx(s.color),e);put(g.font,[s.fontSize,s.fontWeight,s.lineHeight].map(parseFloat).join('/'),e)}if(parseFloat(s.borderBottomWidth))put(g.color,hx(s.borderBottomColor),e);
  [s.paddingTop,s.paddingLeft,s.marginBottom,s.columnGap].forEach(v=>{const n=parseFloat(v);if(n>0)put(g.space,n,e)});const r=parseFloat(s.borderTopLeftRadius);if(r)put(g.radius,r,e);if(s.boxShadow!=='none')put(g.shadow,s.boxShadow,e);if(+s.opacity<1)put(g.opacity,+s.opacity,e)});
 T=[];const cn={};[...g.color].sort((a,b)=>hue(a[0]).localeCompare(hue(b[0]))||hsl(b[0])[2]-hsl(a[0])[2]).forEach(([v,s])=>{const n=hue(v),l=Math.round((1-hsl(v)[2])*9)*100||50;let q=`${n}-${l}`;while(cn[q])q=q.replace(/\d+$/,d=>+d+50);cn[q]=1;T.push({g:'color',n:q,v,s,d:v.toUpperCase()})});
 const num=(m,G,names)=>{const a=[...m].sort((x,y)=>x[0]-y[0]);a.forEach(([v,s],i)=>T.push({g:G,n:names?names(v,i,a.length):String(v),v:G==='opacity'?v:v+'px',s,d:G==='opacity'?Math.round(v*100)+'%':v+' px'}))};
 const fs=[...g.font].map(([k,s])=>({k:k.split('/').map(Number),s})).sort((a,b)=>b.k[0]-a.k[0]||b.k[1]-a.k[1]);const fc={};fs.forEach(x=>{const n=x.k[0]>=28?'display':x.k[0]>=18?'heading':x.k[0]>=16?'body':'label',w=x.k[1]>=600?'-strong':'';let q=n+w;if(fc[q])q+='-'+(++fc[q]);else fc[q]=1;T.push({g:'font',n:q,v:x.k,s:x.s,d:`${x.k[0]} / ${Math.round(x.k[2])}, ${x.k[1]}`})});
 num(g.space,'space');num(g.radius,'radius',v=>v>=99?'full':String(v));[...g.shadow].forEach(([v,s],i)=>{const m=v.match(/^(rgba?\([^)]+\)) (.+)$/),c=m?m[2].replace(/ 0px$/,'')+' '+m[1]:v;T.push({g:'shadow',n:i?'raised':'card',v:c,s,d:(m?m[2]:v).split(' ').slice(1,3).map(parseFloat).join(' / ')})});num(g.opacity,'opacity',v=>String(Math.round(v*100)))}
const GN={color:'Color',font:'Typography',space:'Spacing',radius:'Radius',shadow:'Shadow',opacity:'Opacity'};
const sw=t=>({color:`<i style="background:${t.v};box-shadow:inset 0 0 0 1px rgba(255,255,255,.18)"></i>`,font:`<i style="font-weight:${t.v[1]};font-size:${Math.min(24,t.v[0]*.62+5)}px">Ag</i>`,space:`<i><svg width="30" height="20"><rect x="${15-Math.min(28,parseFloat(t.v)*.6)/2}" width="${Math.min(28,parseFloat(t.v)*.6)}" height="20" fill="#23b5b8"/></svg></i>`,radius:`<i style="background:none"><svg width="26" height="26"><path d="M2 26V${2+Math.min(22,parseFloat(t.v)*.7)}Q2 2 ${2+Math.min(22,parseFloat(t.v)*.7)} 2H26" fill="none" stroke="#4fe0dd" stroke-width="3"/></svg></i>`,shadow:'<i style="overflow:visible"><span style="width:20px;height:20px;border-radius:5px;background:#e9f1f1;box-shadow:0 5px 9px #23b5b8"></span></i>',opacity:`<i style="background:#fff;opacity:${t.v}"></i>`}[t.g]);
function draw(an){$('#smp').innerHTML=SM[cur];scan();let h='',g='';T.forEach((t,i)=>{if(t.g!==g){g=t.g;h+=`<h3>${GN[g]}</h3>`}h+=`<button type="button" data-i="${i}">${sw(t)}<b>${t.g}-${t.n}</b><span>${t.d}</span></button>`});$('#tk').innerHTML=h;$('#tk').scrollTop=0;$('#cnt').textContent=T.length+' tokens found';
 const hit=(i,v)=>T[i].s.forEach(e=>v?e.dataset.hit=1:delete e.dataset.hit);$$('#tk button').forEach(b=>{const i=+b.dataset.i;['pointerenter','focus'].forEach(n=>b.addEventListener(n,()=>{$$('#smp [data-hit]').forEach(e=>delete e.dataset.hit);hit(i,1)}));['pointerleave','blur'].forEach(n=>b.addEventListener(n,()=>hit(i,0)))});code();if(an&&!RM.matches){const a=$('#art');a.classList.remove('go');void a.offsetWidth;a.classList.add('go')}}
function code(){const val=t=>t.g==='font'?null:t.v,L=[];if(fmt==='json'){const o={};T.forEach(t=>{(o[t.g]=o[t.g]||{})[t.n]=t.g==='font'?{$type:'typography',$value:{fontSize:t.v[0]+'px',fontWeight:t.v[1],lineHeight:t.v[2]+'px'}}:{$type:t.g==='color'?'color':t.g==='shadow'?'shadow':t.g==='opacity'?'number':'dimension',$value:t.v}});$('#code').textContent=JSON.stringify(o,null,2);return}
 const p=fmt==='css'?'  --':'$';let g='';T.forEach(t=>{if(t.g!==g){if(g)L.push('');g=t.g}const n=p+t.g+'-'+t.n;if(t.g==='font')L.push(`${n}-size: ${t.v[0]}px;`,`${n}-weight: ${t.v[1]};`,`${n}-line: ${+t.v[2].toFixed(1)}px;`);else L.push(`${n}: ${val(t)};`)});$('#code').textContent=fmt==='css'?':root {\n'+L.join('\n')+'\n}':L.join('\n')}
seg('pick',v=>{cur=+v;draw(1)});seg('fmt',v=>{fmt=v;code()});$('#cp').onclick=e=>copy($('#code').textContent,e.currentTarget);$('#dl').onclick=()=>{save(new Blob([$('#code').textContent],{type:'text/plain'}),'tokens.'+fmt);say('Downloaded')};
draw();


  return () => {};
}

const CSS = String.raw`@import url("https://fonts.googleapis.com/css2?family=Inter:wght@100..900&display=swap");
.dtg { --bg:#010404;--panel:#071112;--panel2:#0c1a1b;--line:#17302f;--line2:#2a4c4b;--ink:#fff;--mute:#a3b3b6;--dim:#74838d;--teal:#23b5b8;--aqua:#4fe0dd;--r:20px;color-scheme:dark }
.dtg * { box-sizing:border-box }
.dtg { background:var(--bg);color:var(--ink);font-family:"Inter Variable",Inter,system-ui,sans-serif;font-size:17px;line-height:1.6;-webkit-font-smoothing:antialiased;overflow-x:clip;position:relative }
:where(.dtg) :where(a) { color:inherit;text-decoration:none }
.dtg a:hover { color:var(--aqua) }
:where(.dtg) :where(button,input) { font:inherit;color:inherit }
:where(.dtg) button { cursor:pointer }
.dtg :focus-visible { outline:2px solid var(--aqua);outline-offset:3px }
:where(.dtg) :where(h1,h2,h3,p,ul,ol,dl,dd,figure) { margin:0;padding:0 }
:where(.dtg) :where(ul,ol) { list-style:none }
.dtg .wrap { width:100%;max-width:1280px;margin:0 auto;padding:0 40px }
.dtg .sky { position:absolute;inset:0 0 auto 0;height:980px;pointer-events:none;background:radial-gradient(620px 520px at 88% 12%,rgba(24,92,94,.55),transparent 70%),radial-gradient(720px 560px at 12% 46%,rgba(18,72,74,.5),transparent 70%) }
.dtg .sky:after { content:"";position:absolute;inset:0;background:linear-gradient(rgba(120,220,220,.07) 1px,transparent 1px) 0 0/70px 70px,linear-gradient(90deg,rgba(120,220,220,.07) 1px,transparent 1px) 0 0/70px 70px;-webkit-mask-image:linear-gradient(#000,transparent 85%);mask-image:linear-gradient(#000,transparent 85%) }
.dtg .btn { display:inline-flex;align-items:center;justify-content:center;gap:10px;min-height:52px;padding:0 30px;border-radius:99px;border:1px solid var(--line2);background:rgba(1,4,4,.5);font-size:16px;font-weight:600;white-space:nowrap;transition:background .15s,border-color .15s }
.dtg .btn:hover { border-color:var(--aqua);color:#fff }
.dtg .btn.go { background:var(--teal);border-color:var(--teal);color:#001314;box-shadow:0 0 34px rgba(35,181,184,.38) }
.dtg .btn.go:hover { background:var(--aqua);border-color:var(--aqua);color:#001314 }
.dtg .btn.sm { min-height:44px;padding:0 20px;font-size:15px;box-shadow:none }
.dtg .btn:disabled { opacity:.45;cursor:not-allowed }
.dtg h1 { font-size:clamp(40px,6vw,82px);line-height:1.03;letter-spacing:-.045em;font-weight:700;text-wrap:balance }
.dtg h1 span { display:block }
.dtg h1 span+span,
.dtg h2 span+span { color:var(--dim) }
.dtg h2 { font-size:clamp(30px,4vw,52px);line-height:1.08;letter-spacing:-.038em;font-weight:700;text-wrap:balance }
.dtg h2 span { display:block }
:where(.dtg) h3 { font-size:20px;line-height:1.3;letter-spacing:-.015em;font-weight:650 }
.dtg .lead { font-size:clamp(17px,1.5vw,20px);line-height:1.55;color:var(--mute);max-width:58ch;text-wrap:pretty }
.dtg .mute { color:var(--mute) }
.dtg .small { font-size:14px;line-height:1.5 }
.dtg .cta { display:flex;flex-wrap:wrap;gap:14px }
.dtg .sec { position:relative;padding:120px 0 0 }
.dtg .head { display:grid;gap:18px;margin-bottom:52px }
.dtg .panel { background:var(--panel);border:1px solid var(--line);border-radius:var(--r) }
.dtg .seg { display:flex;flex-wrap:wrap;gap:6px }
.dtg .seg button { min-height:44px;padding:0 15px;border-radius:10px;border:1px solid var(--line);background:var(--panel2);font-size:14px;font-weight:550;color:var(--mute) }
.dtg .seg button:hover { border-color:var(--line2);color:#fff }
.dtg .seg button[aria-pressed=true] { background:#0d3536;border-color:var(--teal);color:#fff }
.dtg .lab { display:block;font-size:14px;font-weight:600;margin-bottom:9px }
.dtg .row { display:flex;justify-content:space-between;align-items:baseline;gap:12px }
.dtg .row output { font-size:14px;color:var(--aqua);font-variant-numeric:tabular-nums }
.dtg .field { width:100%;min-height:52px;padding:0 18px;border-radius:12px;border:1px solid var(--line2);background:#030a0b;font-size:16px }
.dtg .field::placeholder { color:#7f9094 }
.dtg input[type=range] { -webkit-appearance:none;appearance:none;width:100%;height:32px;background:none;margin:0;display:block;cursor:pointer }
.dtg input[type=range]::-webkit-slider-runnable-track { height:4px;border-radius:4px;background:var(--line2) }
.dtg input[type=range]::-moz-range-track { height:4px;border-radius:4px;background:var(--line2) }
.dtg input[type=range]::-webkit-slider-thumb { -webkit-appearance:none;width:20px;height:20px;margin-top:-8px;border-radius:50%;background:var(--aqua);border:4px solid #06292a }
.dtg input[type=range]::-moz-range-thumb { width:13px;height:13px;border-radius:50%;background:var(--aqua);border:4px solid #06292a }
.dtg input[type=color] { width:44px;height:44px;padding:0;border:1px solid var(--line2);border-radius:10px;background:none;overflow:hidden;cursor:pointer }
.dtg input[type=color]::-webkit-color-swatch-wrapper { padding:0 }
.dtg input[type=color]::-webkit-color-swatch { border:0 }
.dtg input[type=color]::-moz-color-swatch { border:0 }
.dtg .steps { display:grid;grid-template-columns:repeat(3,minmax(0,1fr));border-top:1px solid var(--line2) }
.dtg .steps li { padding:28px 36px 0 0 }
.dtg .steps li+li { padding-left:36px;border-left:1px solid var(--line) }
.dtg .steps b { display:block;font-size:44px;line-height:1;letter-spacing:-.04em;color:var(--teal);margin-bottom:22px }
.dtg .steps p { margin-top:8px;color:var(--mute);max-width:36ch }
.dtg .end { margin-top:130px;border-top:1px solid var(--line);background:radial-gradient(760px 380px at 50% 100%,rgba(24,92,94,.6),transparent 72%) }
.dtg .end .wrap { padding-top:104px;padding-bottom:104px;display:grid;justify-items:center;text-align:center;gap:26px }
.dtg .sr { position:absolute;width:1px;height:1px;overflow:hidden;clip-path:inset(50%);white-space:nowrap }
@media (max-width:900px) {
.dtg .wrap { padding:0 20px }
.dtg .sec { padding-top:88px }
.dtg .head { margin-bottom:36px }
.dtg .steps { grid-template-columns:minmax(0,1fr);border:0 }
.dtg .steps li,
.dtg .steps li+li { border:0;border-top:1px solid var(--line2);padding:22px 0 26px;display:grid;grid-template-columns:56px 1fr;column-gap:8px }
.dtg .steps b { font-size:36px;grid-row:span 2 }
}
@media (prefers-reduced-motion:reduce) {
.dtg * { transition:none!important;animation:none!important }
}
.dtg .hero { position:relative;padding:68px 0 0 }
.dtg .top { display:grid;gap:26px;margin-bottom:48px }
.dtg .top.split { grid-template-columns:minmax(0,1.5fr) minmax(0,1fr);gap:56px;align-items:end }
.dtg .top.split .lead { margin-bottom:26px }
.dtg .top.mid { justify-items:center;text-align:center }
.dtg .top.mid .cta { justify-content:center }
.dtg .top .under { display:flex;flex-wrap:wrap;gap:24px 60px;align-items:center;justify-content:space-between }
.dtg .work { display:grid;grid-template-columns:minmax(0,1fr) 324px;overflow:hidden;box-shadow:0 0 100px rgba(20,90,92,.38) }
.dtg .work.flip { grid-template-columns:324px minmax(0,1fr) }
.dtg .stage { min-width:0;position:relative;background:#0b1213 }
.dtg .side { padding:24px;display:grid;gap:22px;align-content:start;min-width:0 }
.dtg .work>.side+.stage,
.dtg .work>.stage+.side { border-left:1px solid var(--line) }
.dtg .side .seg button { padding:0 12px }
.dtg .side .btn { padding:0 14px }
.dtg .acts { display:grid;gap:8px }
.dtg .acts.two { grid-template-columns:repeat(2,minmax(0,1fr)) }
.dtg .note { margin-top:18px;color:var(--mute);font-size:15px;max-width:84ch }
.dtg .tog { display:flex;justify-content:space-between;align-items:center;gap:14px;width:100%;min-height:44px;padding:0;border:0;background:none;font-size:14px;font-weight:600;text-align:left }
.dtg .tog i { flex:none;width:44px;height:26px;border-radius:99px;background:#1d3334;border:1px solid var(--line2);position:relative }
.dtg .tog i:after { content:"";position:absolute;left:3px;top:3px;width:18px;height:18px;border-radius:50%;background:#8fa3a6;transition:transform .15s }
.dtg .tog[aria-pressed=true] i { background:var(--teal);border-color:var(--teal) }
.dtg .tog[aria-pressed=true] i:after { transform:translateX(18px);background:#001314 }
.dtg .pick { display:flex;align-items:center;justify-content:center;min-height:48px;padding:0 14px;border-radius:12px;border:1px dashed var(--line2);font-size:14px;font-weight:600;cursor:pointer;text-align:center }
.dtg .pick:hover { border-color:var(--aqua) }
.dtg .pick:focus-within { outline:2px solid var(--aqua);outline-offset:3px }
.dtg .cols2 { display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:14px }
.dtg .clr { display:flex;align-items:center;gap:10px;font-size:14px;font-weight:600 }
.dtg .duo { display:grid;grid-template-columns:minmax(0,1fr) minmax(0,1.25fr);gap:80px;align-items:center }
.dtg .duo .head { margin:0 }
.dtg .list { border-top:1px solid var(--line2) }
.dtg .list>* { padding:22px 0;border-bottom:1px solid var(--line) }
.dtg .list p,
.dtg .list dd { color:var(--mute);margin-top:6px;max-width:58ch }
.dtg .list dt { font-size:20px;font-weight:650;letter-spacing:-.015em }
.dtg .feat { display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:44px 48px }
.dtg .feat p { color:var(--mute);margin-top:8px }
.dtg .code { margin:0;padding:22px;overflow:auto;font:13.500px/1.65 ui-monospace,SFMono-Regular,Menlo,Consolas,monospace;color:#cfe3e3;background:#030a0b;white-space:pre;tab-size:2 }
@media (max-width:1000px) {
.dtg .work,
.dtg .work.flip,
.dtg .duo,
.dtg .top.split { grid-template-columns:minmax(0,1fr) }
.dtg .duo { gap:40px }
.dtg .top.split { gap:26px }
.dtg .work>.side+.stage,
.dtg .work>.stage+.side { border-left:0;border-top:1px solid var(--line) }
.dtg .feat { grid-template-columns:repeat(2,minmax(0,1fr)) }
}
@media (max-width:900px) {
.dtg .hero { padding-top:40px }
}
@media (max-width:620px) {
.dtg .feat { grid-template-columns:minmax(0,1fr);gap:28px }
.dtg .side { padding:20px 18px }
}
.dtg .scan { display:grid;grid-template-columns:minmax(0,1.05fr) minmax(0,1fr);overflow:hidden;box-shadow:0 0 100px rgba(20,90,92,.38) }
.dtg .art { background:#15191a;padding:30px;display:grid;place-items:center;position:relative;min-height:640px;overflow:hidden }
.dtg .art:after { content:"";position:absolute;left:0;right:0;height:120px;top:-130px;background:linear-gradient(transparent,rgba(79,224,221,.32));border-bottom:2px solid var(--aqua);pointer-events:none }
.dtg .art.go:after { animation:sc 1s linear }
@keyframes sc {
.dtg to { top:100% }
}
.dtg .smp { width:100%;max-width:430px;line-height:1.45 }
.dtg .smp [data-hit="1"] { outline:2px solid #ff5c8a;outline-offset:3px }
.dtg .found { border-left:1px solid var(--line);display:flex;flex-direction:column;max-height:640px;min-width:0 }
.dtg .found header { padding:18px 22px;border-bottom:1px solid var(--line);display:flex;justify-content:space-between;align-items:center;gap:12px;flex-wrap:wrap }
.dtg .tk { overflow:auto;padding:4px 12px 20px;flex:1 }
.dtg .tk h3 { font-size:15px;padding:18px 10px 6px }
.dtg .tk button { display:grid;grid-template-columns:34px minmax(0,1fr) auto;gap:14px;align-items:center;width:100%;min-height:46px;padding:4px 10px;border:0;border-radius:10px;background:none;text-align:left;font-size:14px }
.dtg .tk button:hover,
.dtg .tk button:focus-visible { background:#0d2627 }
.dtg .tk b { font-weight:600;overflow-wrap:anywhere }
.dtg .tk span { color:var(--mute);font-variant-numeric:tabular-nums;text-align:right }
.dtg .tk i { width:30px;height:30px;border-radius:7px;display:grid;place-items:center;font-style:normal;overflow:hidden }
.dtg .kinds { display:grid;grid-template-columns:repeat(6,minmax(0,1fr));gap:20px }
.dtg .kinds .k { height:132px;border-radius:14px;background:var(--panel);border:1px solid var(--line);display:grid;place-items:center;margin-bottom:16px;overflow:hidden }
.dtg .kinds p { color:var(--mute);font-size:15px }
.dtg .tabs { display:flex;gap:10px;padding:14px;border-bottom:1px solid var(--line);flex-wrap:wrap;justify-content:space-between }
.dtg #code { height:440px }
@media (max-width:1000px) {
.dtg .scan { grid-template-columns:minmax(0,1fr) }
.dtg .found { border-left:0;border-top:1px solid var(--line) }
.dtg .art { min-height:0;padding:22px 14px }
.dtg .kinds { grid-template-columns:repeat(2,minmax(0,1fr)) }
}
.dtg .hero { padding-top:144px }
.dtg #try, .dtg .sec { scroll-margin-top:96px }
@media (max-width:900px) { .dtg .hero { padding-top:112px } }
`;
