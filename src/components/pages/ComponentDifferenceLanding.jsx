import React, { useEffect, useRef } from "react";

/* Ported from component-difference.html. The markup and demo script are the original ones;
   all CSS is scoped under .cdf. Navbar and Footer come from LandingLayout. */
export default function ComponentDifferenceLanding() {
  const host = useRef(null);

  useEffect(() => {
    document.title = 'Component Difference for Figma, by Explified';
    let meta = document.querySelector('meta[name="description"]');
    if (!meta) {
      meta = document.createElement("meta");
      meta.name = "description";
      document.head.appendChild(meta);
    }
    meta.content = 'Compare two Figma components side by side: visual similarity, layout, color, type, spacing, borders, effects and layer changes.';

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
    <div className="cdf">
      <style>{CSS}</style>
      <div ref={host} />
    </div>
  );
}

const MARKUP = String.raw`<div class="sky" aria-hidden="true"></div>
<main>
<section class="hero">
<div class="wrap"><div class="top split"><h1><span>Spot the difference,</span><span>without squinting.</span></h1><div><p class="lead">Component Difference compares any two Figma components and lists every change, from a one-pixel radius to a missing layer.</p><div class="cta"><a class="btn go" href="https://www.figma.com/community/plugin/1654191045006704296/component-difference" target="_blank" rel="noopener noreferrer">Open in Figma</a><a class="btn" href="#try">Try it here</a></div></div></div>

<div class="panel cmp" id="try"><div class="l"><header><div><span class="lab">View</span><div class="seg" id="vwm" role="group" aria-label="View"><button type="button" data-v="side" aria-pressed="true">Side by side</button><button type="button" data-v="over" aria-pressed="false">Slider</button><button type="button" data-v="diff" aria-pressed="false">Difference</button></div></div></header><div class="vw" id="vw"></div><div class="ed"><p class="small mute" style="grid-column:1/-1">Edit version B and watch the report.</p><div><div class="row"><label class="lab" for="rad">Corner radius</label><output id="rad-o"></output></div><input type="range" id="rad" min="0" max="40" step="2" data-val="12"/></div><div><div class="row"><label class="lab" for="pad">Padding</label><output id="pad-o"></output></div><input type="range" id="pad" min="16" max="40" step="2" data-val="24"/></div><div><div class="row"><label class="lab" for="fs">Title size</label><output id="fs-o"></output></div><input type="range" id="fs" min="18" max="36" step="1" data-val="28"/></div><div style="align-self:end"><label class="clr"><input type="color" id="ac" data-val="#0f7f83"/>Button color</label></div><div><button type="button" class="tog" id="bdg" aria-pressed="true">Badge layer<i></i></button></div><div><button type="button" class="tog" id="shd" aria-pressed="false">Shadow<i></i></button></div></div></div>
<div class="r"><div class="sc"><svg viewBox="0 0 112 112" aria-hidden="true"><circle cx="56" cy="56" r="48" fill="none" stroke="#17302f" stroke-width="11"/><circle id="arc" cx="56" cy="56" r="48" fill="none" stroke="#4fe0dd" stroke-width="11" stroke-linecap="round" transform="rotate(-90 56 56)"/></svg><div><b id="pc"></b><span class="mute">visually similar</span></div></div><div class="seg" id="cat" role="group" aria-label="Filter changes"></div><ul class="ch" id="ch" tabindex="0" aria-label="Changes"></ul></div></div>
<p class="note">The score comes from comparing the pixels of the two previews. This demo compares one sample card; the plugin compares the components you import.</p></div>
</section>

<section class="sec" id="why">
<div class="wrap">
<div class="head"><h2><span>One of these is wrong.</span><span>Which one shipped?</span></h2><p class="lead">Small drift is hard to see and easy to publish. Here, the difference is 4 px of padding, 2 px of radius and a slightly different teal.</p></div><div class="spot"><canvas id="p1" width="760" height="560" role="img" aria-label="Card, version one"></canvas><canvas id="p2" width="760" height="560" role="img" aria-label="Card, version two"></canvas></div></div>
</section>

<section class="sec" id="checks">
<div class="wrap">
<div class="head"><h2>What goes in the report</h2></div><ul class="chk"><li>Visual similarity</li><li>Layout and dimensions</li><li>Solid and gradient colors</li><li>Typography</li><li>Spacing</li><li>Borders</li><li>Effects</li><li>Opacity</li><li>Layer hierarchy</li><li>Added layers</li><li>Removed layers</li><li>Property changes</li></ul></div>
</section>

<section class="sec" id="how">
<div class="wrap">
<div class="head"><h2>Review a component in minutes</h2></div><ol class="steps"><li><b>1</b><h3>Import</h3><p>Bring in any two components to compare.</p></li><li><b>2</b><h3>Compare</h3><p>See rendered previews side by side with a similarity score.</p></li><li><b>3</b><h3>Review</h3><p>Filter the changes by category and decide what stays.</p></li></ol></div>
</section></main>
<section class="end">
<div class="wrap"><h2><span>Know what changed</span><span>before your users do.</span></h2><p class="lead">Import two components and read the report.</p><a class="btn go" href="https://www.figma.com/community/plugin/1654191045006704296/component-difference" target="_blank" rel="noopener noreferrer">Open Component Difference in Figma</a></div>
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

const A={w:380,rad:20,pad:24,fs:26,fw:700,ac:'#0f7f83',btn:'#0f7f83',bdg:false,shd:true,bg:'#ffffff',gap:14,brd:0,price:1},B0={...A,rad:12,fs:28,btn:'#0f7f83',bdg:true,shd:false,brd:1,price:.6};let B={...B0},view='side',cat='All',K=2;
function rr(x,a,b,w,h,r){x.beginPath();x.roundRect?x.roundRect(a,b,w,h,r):x.rect(a,b,w,h)}
const H=s=>s.pad*2+150+s.gap+s.fs*1.2+8+44+s.gap+48;
function card(x,s,W,Hh){const h=H(s),X=(W-s.w)/2,Y=(Hh-h)/2,iw=s.w-s.pad*2;x.save();if(s.shd){x.shadowColor='rgba(8,40,44,.32)';x.shadowBlur=28*K;x.shadowOffsetY=12*K}x.fillStyle=s.bg;rr(x,X,Y,s.w,h,s.rad);x.fill();x.restore();if(s.brd){x.strokeStyle='#9db4b6';x.lineWidth=1;rr(x,X+.5,Y+.5,s.w-1,h-1,s.rad);x.stroke()}
 let y=Y+s.pad,L=X+s.pad;x.save();rr(x,L,y,iw,150,Math.max(4,s.rad-8));x.clip();const g=x.createLinearGradient(L,y,L+iw,y+150);g.addColorStop(0,'#ffd9a8');g.addColorStop(1,'#f08a5b');x.fillStyle=g;x.fillRect(L,y,iw,150);x.fillStyle='#7a2f1c';x.beginPath();x.moveTo(L+iw*.5-52,y+62);x.lineTo(L+iw*.5+52,y+62);x.quadraticCurveTo(L+iw*.5+48,y+124,L+iw*.5+20,y+124);x.lineTo(L+iw*.5-20,y+124);x.quadraticCurveTo(L+iw*.5-48,y+124,L+iw*.5-52,y+62);x.fill();x.strokeStyle='#7a2f1c';x.lineWidth=9;x.beginPath();x.arc(L+iw*.5+54,y+84,17,-1.4,1.5);x.stroke();x.restore();
 if(s.bdg){x.fillStyle='#12292b';rr(x,L+12,y+12,54,28,14);x.fill();x.fillStyle='#fff';x.font=`650 13px ${FONT}`;x.textBaseline='middle';x.fillText('New',L+26,y+27)}
 y+=150+s.gap;x.textBaseline='alphabetic';x.letterSpacing='-0.5px';x.fillStyle='#12292b';x.font=`${s.fw} ${s.fs}px ${FONT}`;x.fillText('Stoneware cup',L,y+s.fs*.95);x.letterSpacing='0px';y+=s.fs*1.2+8;x.fillStyle='#51686b';x.font=`400 15px ${FONT}`;x.fillText('Thrown by hand, holds 280 ml.',L,y+14);x.globalAlpha=s.price;x.fillText('In stock',L,y+36);x.globalAlpha=1;y+=44+s.gap;x.fillStyle=s.btn;rr(x,L,y,iw,48,Math.max(4,s.rad-8));x.fill();x.fillStyle='#fff';x.font=`650 16px ${FONT}`;x.textAlign='center';x.textBaseline='middle';x.fillText('Add for €24',L+iw/2,y+25);x.textAlign='left';x.textBaseline='alphabetic'}
const CW=440,CH=460;function shot(s,bg){const c=mkc(CW*K,CH*K),x=c.getContext('2d',{willReadFrequently:true});x.scale(K,K);x.fillStyle=bg||'#dfe8e8';x.fillRect(0,0,CW,CH);card(x,s,CW,CH);return c}
function diff(a,b){const n=a.width,m=a.height,p=a.getContext('2d').getImageData(0,0,n,m).data,q=b.getContext('2d').getImageData(0,0,n,m).data,c=mkc(n,m),x=c.getContext('2d'),o=x.createImageData(n,m);let d=0;for(let i=0;i<p.length;i+=4){const e=Math.abs(p[i]-q[i])+Math.abs(p[i+1]-q[i+1])+Math.abs(p[i+2]-q[i+2]);d+=Math.min(1,e/160);const g=210+(p[i]*.3+p[i+1]*.59+p[i+2]*.11)*.16,t=Math.min(1,e/70);o.data[i]=g*(1-t)+224*t;o.data[i+1]=g*(1-t)+30*t;o.data[i+2]=g*(1-t)+90*t;o.data[i+3]=255}x.putImageData(o,0,0);return[c,1-d/(p.length/4)]}
const PR=[['Layout','Corner radius','rad','px'],['Layout','Card height',null,'px'],['Spacing','Padding','pad','px'],['Type','Title size','fs','px'],['Color','Button fill','btn','c'],['Layers','Badge','bdg','l'],['Border','Outline','brd','b'],['Effects','Drop shadow','shd','s'],['Effects','Stock label opacity','price','%']];
function changes(){return PR.map(([c,n,k,u])=>{let a=k?A[k]:Math.round(H(A)),b=k?B[k]:Math.round(H(B));if(a===b)return null;const kind=u==='l'||u==='s'||u==='b'?(b?'Added':'Removed'):'Changed',v=z=>u==='c'?`<u><i style="background:${z}"></i>${z.toUpperCase()}</u>`:u==='%'?`<u>${Math.round(z*100)}%</u>`:`<u>${z} px</u>`;return{c,n,kind,t:kind==='Changed'?`${v(a)} to ${v(b)}`:{l:b?'New layer in version B':'Missing from version B',s:b?'Now on in version B':'12 px offset, 28 px blur',b:b?'1 px, #9DB4B6':'Was 1 px, #9DB4B6'}[u]}}).filter(Boolean)}
let sx=50;function draw(){const a=shot(A),b=shot(B),[d,s]=diff(a,b),v=$('#vw');v.className='vw'+(view==='side'?'':' one');v.innerHTML='';const fig=(c,t)=>{const f=document.createElement('figure');c.setAttribute('role','img');c.setAttribute('aria-label',t);f.appendChild(c);const g=document.createElement('figcaption');g.textContent=t;f.appendChild(g);return f};
 if(view==='side')v.append(fig(a,'Version A'),fig(b,'Version B'));else if(view==='diff')v.append(fig(d,'Changed pixels in red'));else{const f=document.createElement('figure');f.innerHTML='<div class="sl"></div><input type="range" min="0" max="100" aria-label="Slide between version A and version B" style="max-width:430px"/><figcaption style="margin-top:2px">Version A on the left, B on the right</figcaption>';const w=$('.sl',f),r=$('input',f);w.append(a,b,document.createElement('i'));r.value=sx;const m=()=>{sx=+r.value;w.style.setProperty('--x',sx+'%')};r.addEventListener('input',m);m();v.append(f)}
 const C=changes(),pc=C.length?Math.min(99.9,s*100):100;$('#pc').textContent=(pc===100?'100':pc.toFixed(1))+'%';const L=2*Math.PI*48;$('#arc').setAttribute('stroke-dasharray',`${L*pc/100} ${L}`);
 const cs=['All',...new Set(C.map(x=>x.c))];if(!cs.includes(cat))cat='All';$('#cat').innerHTML=cs.map(c=>`<button type="button" aria-pressed="${c===cat}">${c} ${c==='All'?C.length:C.filter(x=>x.c===c).length}</button>`).join('');$$('#cat button').forEach((q,i)=>q.onclick=()=>{cat=cs[i];draw()});
 $('#ch').innerHTML=C.length?C.filter(x=>cat==='All'||x.c===cat).map(x=>`<li><div class="hd"><b>${x.n}</b><em>${x.kind}</em></div><div class="vl">${x.t}</div></li>`).join(''):'<li>No changes. These two components match.</li>'}
seg('vwm',v=>{view=v;draw()});[['rad','px'],['pad','px'],['fs','px']].forEach(([k])=>rng(k,v=>v+' px',v=>{B[k]=v;draw()}));$('#ac').addEventListener('input',e=>{B.btn=e.target.value;draw()});tog('bdg',v=>{B.bdg=v;draw()});tog('shd',v=>{B.shd=v;draw()});
function spot(){[['#p1',A],['#p2',{...A,pad:28,rad:18,btn:'#1a8a80'}]].forEach(([i,s])=>{const x=$(i).getContext('2d');x.setTransform(1,0,0,1,0,0);x.fillStyle='#dfe8e8';x.fillRect(0,0,760,560);x.setTransform(1.26,0,0,1.26,0,0);card(x,s,760/1.26,560/1.26)})}
draw();spot();fontsReady(()=>{draw();spot()});


  return () => {};
}

const CSS = String.raw`@import url("https://fonts.googleapis.com/css2?family=Inter:wght@100..900&display=swap");
.cdf { --bg:#010404;--panel:#071112;--panel2:#0c1a1b;--line:#17302f;--line2:#2a4c4b;--ink:#fff;--mute:#a3b3b6;--dim:#74838d;--teal:#23b5b8;--aqua:#4fe0dd;--r:20px;color-scheme:dark }
.cdf * { box-sizing:border-box }
.cdf { background:var(--bg);color:var(--ink);font-family:"Inter Variable",Inter,system-ui,sans-serif;font-size:17px;line-height:1.6;-webkit-font-smoothing:antialiased;overflow-x:clip;position:relative }
:where(.cdf) :where(a) { color:inherit;text-decoration:none }
.cdf a:hover { color:var(--aqua) }
:where(.cdf) :where(button,input) { font:inherit;color:inherit }
:where(.cdf) button { cursor:pointer }
.cdf :focus-visible { outline:2px solid var(--aqua);outline-offset:3px }
:where(.cdf) :where(h1,h2,h3,p,ul,ol,dl,dd,figure) { margin:0;padding:0 }
:where(.cdf) :where(ul,ol) { list-style:none }
.cdf .wrap { width:100%;max-width:1280px;margin:0 auto;padding:0 40px }
.cdf .sky { position:absolute;inset:0 0 auto 0;height:980px;pointer-events:none;background:radial-gradient(620px 520px at 88% 12%,rgba(24,92,94,.55),transparent 70%),radial-gradient(720px 560px at 12% 46%,rgba(18,72,74,.5),transparent 70%) }
.cdf .sky:after { content:"";position:absolute;inset:0;background:linear-gradient(rgba(120,220,220,.07) 1px,transparent 1px) 0 0/70px 70px,linear-gradient(90deg,rgba(120,220,220,.07) 1px,transparent 1px) 0 0/70px 70px;-webkit-mask-image:linear-gradient(#000,transparent 85%);mask-image:linear-gradient(#000,transparent 85%) }
.cdf .btn { display:inline-flex;align-items:center;justify-content:center;gap:10px;min-height:52px;padding:0 30px;border-radius:99px;border:1px solid var(--line2);background:rgba(1,4,4,.5);font-size:16px;font-weight:600;white-space:nowrap;transition:background .15s,border-color .15s }
.cdf .btn:hover { border-color:var(--aqua);color:#fff }
.cdf .btn.go { background:var(--teal);border-color:var(--teal);color:#001314;box-shadow:0 0 34px rgba(35,181,184,.38) }
.cdf .btn.go:hover { background:var(--aqua);border-color:var(--aqua);color:#001314 }
.cdf .btn.sm { min-height:44px;padding:0 20px;font-size:15px;box-shadow:none }
.cdf .btn:disabled { opacity:.45;cursor:not-allowed }
.cdf h1 { font-size:clamp(40px,6vw,82px);line-height:1.03;letter-spacing:-.045em;font-weight:700;text-wrap:balance }
.cdf h1 span { display:block }
.cdf h1 span+span,
.cdf h2 span+span { color:var(--dim) }
.cdf h2 { font-size:clamp(30px,4vw,52px);line-height:1.08;letter-spacing:-.038em;font-weight:700;text-wrap:balance }
.cdf h2 span { display:block }
:where(.cdf) h3 { font-size:20px;line-height:1.3;letter-spacing:-.015em;font-weight:650 }
.cdf .lead { font-size:clamp(17px,1.5vw,20px);line-height:1.55;color:var(--mute);max-width:58ch;text-wrap:pretty }
.cdf .mute { color:var(--mute) }
.cdf .small { font-size:14px;line-height:1.5 }
.cdf .cta { display:flex;flex-wrap:wrap;gap:14px }
.cdf .sec { position:relative;padding:120px 0 0 }
.cdf .head { display:grid;gap:18px;margin-bottom:52px }
.cdf .panel { background:var(--panel);border:1px solid var(--line);border-radius:var(--r) }
.cdf .seg { display:flex;flex-wrap:wrap;gap:6px }
.cdf .seg button { min-height:44px;padding:0 15px;border-radius:10px;border:1px solid var(--line);background:var(--panel2);font-size:14px;font-weight:550;color:var(--mute) }
.cdf .seg button:hover { border-color:var(--line2);color:#fff }
.cdf .seg button[aria-pressed=true] { background:#0d3536;border-color:var(--teal);color:#fff }
.cdf .lab { display:block;font-size:14px;font-weight:600;margin-bottom:9px }
.cdf .row { display:flex;justify-content:space-between;align-items:baseline;gap:12px }
.cdf .row output { font-size:14px;color:var(--aqua);font-variant-numeric:tabular-nums }
.cdf .field { width:100%;min-height:52px;padding:0 18px;border-radius:12px;border:1px solid var(--line2);background:#030a0b;font-size:16px }
.cdf .field::placeholder { color:#7f9094 }
.cdf input[type=range] { -webkit-appearance:none;appearance:none;width:100%;height:32px;background:none;margin:0;display:block;cursor:pointer }
.cdf input[type=range]::-webkit-slider-runnable-track { height:4px;border-radius:4px;background:var(--line2) }
.cdf input[type=range]::-moz-range-track { height:4px;border-radius:4px;background:var(--line2) }
.cdf input[type=range]::-webkit-slider-thumb { -webkit-appearance:none;width:20px;height:20px;margin-top:-8px;border-radius:50%;background:var(--aqua);border:4px solid #06292a }
.cdf input[type=range]::-moz-range-thumb { width:13px;height:13px;border-radius:50%;background:var(--aqua);border:4px solid #06292a }
.cdf input[type=color] { width:44px;height:44px;padding:0;border:1px solid var(--line2);border-radius:10px;background:none;overflow:hidden;cursor:pointer }
.cdf input[type=color]::-webkit-color-swatch-wrapper { padding:0 }
.cdf input[type=color]::-webkit-color-swatch { border:0 }
.cdf input[type=color]::-moz-color-swatch { border:0 }
.cdf .steps { display:grid;grid-template-columns:repeat(3,minmax(0,1fr));border-top:1px solid var(--line2) }
.cdf .steps li { padding:28px 36px 0 0 }
.cdf .steps li+li { padding-left:36px;border-left:1px solid var(--line) }
.cdf .steps b { display:block;font-size:44px;line-height:1;letter-spacing:-.04em;color:var(--teal);margin-bottom:22px }
.cdf .steps p { margin-top:8px;color:var(--mute);max-width:36ch }
.cdf .end { margin-top:130px;border-top:1px solid var(--line);background:radial-gradient(760px 380px at 50% 100%,rgba(24,92,94,.6),transparent 72%) }
.cdf .end .wrap { padding-top:104px;padding-bottom:104px;display:grid;justify-items:center;text-align:center;gap:26px }
.cdf .sr { position:absolute;width:1px;height:1px;overflow:hidden;clip-path:inset(50%);white-space:nowrap }
@media (max-width:900px) {
.cdf .wrap { padding:0 20px }
.cdf .sec { padding-top:88px }
.cdf .head { margin-bottom:36px }
.cdf .steps { grid-template-columns:minmax(0,1fr);border:0 }
.cdf .steps li,
.cdf .steps li+li { border:0;border-top:1px solid var(--line2);padding:22px 0 26px;display:grid;grid-template-columns:56px 1fr;column-gap:8px }
.cdf .steps b { font-size:36px;grid-row:span 2 }
}
@media (prefers-reduced-motion:reduce) {
.cdf * { transition:none!important;animation:none!important }
}
.cdf .hero { position:relative;padding:68px 0 0 }
.cdf .top { display:grid;gap:26px;margin-bottom:48px }
.cdf .top.split { grid-template-columns:minmax(0,1.5fr) minmax(0,1fr);gap:56px;align-items:end }
.cdf .top.split .lead { margin-bottom:26px }
.cdf .top.mid { justify-items:center;text-align:center }
.cdf .top.mid .cta { justify-content:center }
.cdf .top .under { display:flex;flex-wrap:wrap;gap:24px 60px;align-items:center;justify-content:space-between }
.cdf .work { display:grid;grid-template-columns:minmax(0,1fr) 324px;overflow:hidden;box-shadow:0 0 100px rgba(20,90,92,.38) }
.cdf .work.flip { grid-template-columns:324px minmax(0,1fr) }
.cdf .stage { min-width:0;position:relative;background:#0b1213 }
.cdf .side { padding:24px;display:grid;gap:22px;align-content:start;min-width:0 }
.cdf .work>.side+.stage,
.cdf .work>.stage+.side { border-left:1px solid var(--line) }
.cdf .side .seg button { padding:0 12px }
.cdf .side .btn { padding:0 14px }
.cdf .acts { display:grid;gap:8px }
.cdf .acts.two { grid-template-columns:repeat(2,minmax(0,1fr)) }
.cdf .note { margin-top:18px;color:var(--mute);font-size:15px;max-width:84ch }
.cdf .tog { display:flex;justify-content:space-between;align-items:center;gap:14px;width:100%;min-height:44px;padding:0;border:0;background:none;font-size:14px;font-weight:600;text-align:left }
.cdf .tog i { flex:none;width:44px;height:26px;border-radius:99px;background:#1d3334;border:1px solid var(--line2);position:relative }
.cdf .tog i:after { content:"";position:absolute;left:3px;top:3px;width:18px;height:18px;border-radius:50%;background:#8fa3a6;transition:transform .15s }
.cdf .tog[aria-pressed=true] i { background:var(--teal);border-color:var(--teal) }
.cdf .tog[aria-pressed=true] i:after { transform:translateX(18px);background:#001314 }
.cdf .pick { display:flex;align-items:center;justify-content:center;min-height:48px;padding:0 14px;border-radius:12px;border:1px dashed var(--line2);font-size:14px;font-weight:600;cursor:pointer;text-align:center }
.cdf .pick:hover { border-color:var(--aqua) }
.cdf .pick:focus-within { outline:2px solid var(--aqua);outline-offset:3px }
.cdf .cols2 { display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:14px }
.cdf .clr { display:flex;align-items:center;gap:10px;font-size:14px;font-weight:600 }
.cdf .duo { display:grid;grid-template-columns:minmax(0,1fr) minmax(0,1.25fr);gap:80px;align-items:center }
.cdf .duo .head { margin:0 }
.cdf .list { border-top:1px solid var(--line2) }
.cdf .list>* { padding:22px 0;border-bottom:1px solid var(--line) }
.cdf .list p,
.cdf .list dd { color:var(--mute);margin-top:6px;max-width:58ch }
.cdf .list dt { font-size:20px;font-weight:650;letter-spacing:-.015em }
.cdf .feat { display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:44px 48px }
.cdf .feat p { color:var(--mute);margin-top:8px }
.cdf .code { margin:0;padding:22px;overflow:auto;font:13.500px/1.65 ui-monospace,SFMono-Regular,Menlo,Consolas,monospace;color:#cfe3e3;background:#030a0b;white-space:pre;tab-size:2 }
@media (max-width:1000px) {
.cdf .work,
.cdf .work.flip,
.cdf .duo,
.cdf .top.split { grid-template-columns:minmax(0,1fr) }
.cdf .duo { gap:40px }
.cdf .top.split { gap:26px }
.cdf .work>.side+.stage,
.cdf .work>.stage+.side { border-left:0;border-top:1px solid var(--line) }
.cdf .feat { grid-template-columns:repeat(2,minmax(0,1fr)) }
}
@media (max-width:900px) {
.cdf .hero { padding-top:40px }
}
@media (max-width:620px) {
.cdf .feat { grid-template-columns:minmax(0,1fr);gap:28px }
.cdf .side { padding:20px 18px }
}
.cdf .cmp { overflow:hidden;box-shadow:0 0 100px rgba(20,90,92,.38);display:grid;grid-template-columns:minmax(0,1.35fr) minmax(0,1fr) }
.cdf .l { min-width:0;display:flex;flex-direction:column;background:#0a1011 }
.cdf .l header { display:flex;justify-content:space-between;align-items:center;gap:14px;flex-wrap:wrap;padding:18px 22px;border-bottom:1px solid var(--line) }
.cdf .vw { flex:1;padding:26px;display:grid;gap:18px;grid-template-columns:repeat(2,minmax(0,1fr));align-items:center;min-height:440px }
.cdf .vw.one { grid-template-columns:minmax(0,1fr);justify-items:center }
.cdf .vw canvas { width:100%;height:auto;display:block;border-radius:14px }
.cdf .vw.one canvas { max-width:430px }
.cdf .vw figure { position:relative;width:100%;display:grid;justify-items:center }
.cdf .vw figcaption { margin-top:12px;font-size:14px;font-weight:600;color:var(--mute) }
.cdf .sl { position:relative;width:100%;max-width:430px;line-height:0 }
.cdf .sl canvas+canvas { position:absolute;inset:0;clip-path:inset(0 0 0 var(--x,50%)) }
.cdf .sl i { position:absolute;top:0;bottom:0;left:var(--x,50%);width:3px;margin-left:-1.500px;background:var(--aqua);pointer-events:none }
.cdf .l header>div { display:flex;align-items:center;gap:16px;flex-wrap:wrap }
.cdf .l header .lab { margin:0 }
.cdf .ed { padding:20px 22px 24px;border-top:1px solid var(--line);display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:8px 32px }
.cdf .r { border-left:1px solid var(--line);padding:26px;min-width:0;display:flex;flex-direction:column;gap:20px;height:760px }
.cdf .sc { display:flex;align-items:center;gap:22px }
.cdf .sc svg { width:112px;height:112px;flex:none }
.cdf .sc b { display:block;font-size:46px;letter-spacing:-.045em;line-height:1.05;font-weight:750 }
.cdf .r .seg button { min-height:40px;padding:0 11px }
.cdf .ch { overflow:auto;flex:1;margin:0 -8px;padding:0 8px }
.cdf .ch li { padding:15px 0;border-top:1px solid var(--line);font-size:15px;line-height:1.45 }
.cdf .ch .hd { display:flex;gap:10px;align-items:baseline;justify-content:space-between }
.cdf .ch em { font-style:normal;font-size:13px;color:var(--mute);white-space:nowrap }
.cdf .ch .vl { display:flex;flex-wrap:wrap;gap:8px;align-items:center;margin-top:6px;color:var(--mute) }
.cdf .ch .vl u { text-decoration:none;color:#fff;font-weight:600 }
.cdf .ch i { display:inline-block;width:16px;height:16px;border-radius:4px;vertical-align:-3px;margin-right:7px;box-shadow:inset 0 0 0 1px rgba(255,255,255,.25) }
.cdf .spot { display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:24px }
.cdf .spot canvas { width:100%;display:block;border-radius:16px }
.cdf .chk { columns:3;column-gap:48px;border-top:1px solid var(--line2);padding-top:12px }
.cdf .chk li { padding:13px 0;border-bottom:1px solid var(--line);font-weight:600;break-inside:avoid }
@media (max-width:1000px) {
.cdf .cmp { grid-template-columns:minmax(0,1fr) }
.cdf .r { border-left:0;border-top:1px solid var(--line);height:auto }
.cdf .ch { max-height:420px }
.cdf .chk { columns:2 }
.cdf .vw { min-height:0;padding:18px 14px }
}
@media (max-width:620px) {
.cdf .ed,
.cdf .vw,
.cdf .spot { grid-template-columns:minmax(0,1fr) }
.cdf .chk { columns:1 }
}
.cdf .hero { padding-top:144px }
.cdf #try, .cdf .sec { scroll-margin-top:96px }
@media (max-width:900px) { .cdf .hero { padding-top:112px } }
`;
