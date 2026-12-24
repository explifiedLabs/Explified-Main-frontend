import React, { useEffect, useRef } from "react";

/* Ported from waves-curves.html. The markup and demo script are the original ones;
   all CSS is scoped under .wvc. Navbar and Footer come from LandingLayout. */
export default function WavesCurvesLanding() {
  const host = useRef(null);

  useEffect(() => {
    document.title = 'Waves & Curves for Figma, by Explified';
    let meta = document.querySelector('meta[name="description"]');
    if (!meta) {
      meta = document.createElement("meta");
      meta.name = "description";
      document.head.appendChild(meta);
    }
    meta.content = 'Draw waves in Figma with cubic, quadratic, arc and square curves, drag them into shape, add gradients and preview the motion.';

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
    <div className="wvc">
      <style>{CSS}</style>
      <div ref={host} />
    </div>
  );
}

const MARKUP = String.raw`<div class="sky" aria-hidden="true"></div>
<main>
<section class="hero">
<div class="wrap"><div class="top mid" style="margin-bottom:0"><h1><span>Grab the wave.</span><span>Pull it into shape.</span></h1><p class="lead">Waves &amp; Curves is an interactive wave generator for Figma. Shape it on the canvas, fill it with a gradient and preview it moving.</p><div class="cta"><a class="btn go" href="https://www.figma.com/community/plugin/1675208546619460128/waves-curves" target="_blank" rel="noopener noreferrer">Open in Figma</a><a class="btn" href="#try">Try it here</a></div></div></div>
<div class="sea" id="try" role="img" aria-label="Editable layered wave. Drag the white handles, or use the controls below."><svg id="sv" preserveAspectRatio="none" aria-hidden="true"></svg><div class="dots" id="dots"></div></div>

<div class="wrap">
<div class="panel deck"><div><div><span class="lab">Curve</span><div class="seg" id="fam" role="group" aria-label="Curve"><button type="button" data-v="cubic" aria-pressed="true">Cubic</button><button type="button" data-v="quad" aria-pressed="false">Quadratic</button><button type="button" data-v="arc" aria-pressed="false">Arc</button><button type="button" data-v="square" aria-pressed="false">Square</button></div></div><div><span class="lab">Direction</span><div class="seg" id="dir" role="group" aria-label="Direction"><button type="button" data-v="up" aria-pressed="true">Up</button><button type="button" data-v="down" aria-pressed="false">Down</button></div></div></div><div><div><div class="row"><label class="lab" for="amp">Amplitude</label><output id="amp-o"></output></div><input type="range" id="amp" min="10" max="170" step="2" data-val="74"/></div><div><div class="row"><label class="lab" for="frq">Frequency</label><output id="frq-o"></output></div><input type="range" id="frq" min="2" max="14" step="2" data-val="6"/></div><div><div class="row"><label class="lab" for="vr">Variance</label><output id="vr-o"></output></div><input type="range" id="vr" min="0" max="100" step="5" data-val="45"/></div></div><div><div><div class="row"><label class="lab" for="smo">Smoothness</label><output id="smo-o"></output></div><input type="range" id="smo" min="10" max="100" step="5" data-val="75"/></div><div><div class="row"><label class="lab" for="bias">Bias</label><output id="bias-o"></output></div><input type="range" id="bias" min="-60" max="60" step="5" data-val="0"/></div><div><div class="row"><label class="lab" for="cnt">Waves</label><output id="cnt-o"></output></div><input type="range" id="cnt" min="1" max="6" step="1" data-val="4"/></div></div><div><div><span class="lab">Style</span><div class="seg" id="kind" role="group" aria-label="Style"><button type="button" data-v="fill" aria-pressed="true">Filled</button><button type="button" data-v="stroke" aria-pressed="false">Stroke</button></div></div><div class="cols2"><label class="clr"><input type="color" id="c1" data-val="#4fe0dd"/>From</label><label class="clr"><input type="color" id="c2" data-val="#0b3f6b"/>To</label></div><div><span class="lab">Motion</span><div class="seg" id="mo" role="group" aria-label="Motion"><button type="button" data-v="none" aria-pressed="false">Still</button><button type="button" data-v="scroll" aria-pressed="true">Scroll</button><button type="button" data-v="bob" aria-pressed="false">Bob</button></div></div><div class="acts two"><button type="button" class="btn sm" id="rnd">Randomize</button><button type="button" class="btn sm go" id="dl">Save SVG</button></div></div></div>
<p class="note">Drag a white handle to raise or lower that crest. This demo runs in your browser; the plugin works on your Figma canvas.</p></div>
</section>

<section class="sec" id="families">
<div class="wrap">
<div class="head"><h2><span>Four curve families.</span><span>Four different moods.</span></h2><p class="lead">Pick one to load it above.</p></div><div class="fam" id="fams"></div></div>
</section>

<section class="sec" id="use">
<div class="wrap">
<div class="head"><h2>Where a wave earns its place</h2></div><div class="uses" id="uses"></div></div>
</section>

<section class="sec" id="features">
<div class="wrap">
<div class="head"><h2>Every control you’d want</h2></div><div class="feat"><div><h3>Drag on canvas</h3><p>Shape the curve directly instead of guessing at numbers.</p></div><div><h3>Height, distance, variance, bias</h3><p>Regular as a sine or loose as a coastline.</p></div><div><h3>Stroke or filled</h3><p>Lines for texture, solid shapes for sections.</p></div><div><h3>Color, gradient, opacity</h3><p>Match the wave to the page it sits on.</p></div><div><h3>Multiple waves</h3><p>Stack layers for depth, all from one set of controls.</p></div><div><h3>Motion preview</h3><p>Scroll Loop and Gentle Bob, before you hand it to a developer.</p></div></div></div>
</section></main>
<section class="end">
<div class="wrap"><h2><span>Straight section breaks</span><span>are a choice. So are these.</span></h2><p class="lead">Drag a wave, color it, drop it into the page.</p><a class="btn go" href="https://www.figma.com/community/plugin/1675208546619460128/waves-curves" target="_blank" rel="noopener noreferrer">Open Waves &amp; Curves in Figma</a></div>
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

const W=1440,H=540;let S={fam:'cubic',dir:'up',amp:74,frq:6,vr:45,smo:75,bias:0,cnt:4,kind:'fill',c1:'#4fe0dd',c2:'#0b3f6b',mo:RM.matches?'none':'scroll'},V=[];
const f=v=>+v.toFixed(1),rnd0=n=>{let s=n*7919+13;return()=>(s=(s*16807)%2147483647)/2147483647};
let seed=5;function seedV(){V=[];for(let l=0;l<6;l++){const r=rnd0(seed+l*17);V.push(Array.from({length:14},()=>r()*2-1))}}seedV();
const hgt=(s,l,i)=>{const v=(V[l]||V[0])[i%s.frq];return s.amp*(1-s.vr/100*.5+v*s.vr/100*.5)};
function pts(s,l,w,y,rep){const d=w/s.frq,o=[];for(let i=-1;i<=s.frq*rep+1;i++){const j=((i%s.frq)+s.frq)%s.frq,up=i%2===0?-1:1;o.push([i*d+(s.bias/100)*d*(up<0?.5:0),y+up*hgt(s,l,j)])}return o}
function path(s,l,w,y,h,rep=2){const p=pts(s,l,w,y,rep),k=s.smo/100,q0=w/s.frq/2;let d=`M${f(p[0][0])} ${f(p[0][1])}`;if(s.fam==='arc'){const X=i=>f((p[i][0]+(p[i+1]?p[i+1][0]:p[i][0]+2*q0))/2);d=`M${f(p[0][0]-q0)} ${f(y)}`;p.forEach((c,i)=>{const e=X(i),b=i?X(i-1):c[0]-q0;d+=`A${f((e-b)/2)} ${f(Math.max(2,Math.abs(c[1]-y)*(.4+k*.8)))} 0 0 ${c[1]<y?1:0} ${e} ${f(y)}`})}else for(let i=1;i<p.length;i++){const [x0,y0]=p[i-1],[x,q]=p[i],m=(x0+x)/2,my=(y0+q)/2;
 if(s.fam==='cubic'){const c=(x-x0)*k*.62;d+=`C${f(x0+c)} ${f(y0)} ${f(x-c)} ${f(q)} ${f(x)} ${f(q)}`}
 else if(s.fam==='quad'){const c=.5-k*.5;d+=`Q${f(m-(m-x0)*c)} ${f(y0)} ${f(m)} ${f(my)}Q${f(m+(x-m)*c)} ${f(q)} ${f(x)} ${f(q)}`}
 else{const r=Math.min(Math.abs(x-x0)/2,Math.abs(q-y0)/2)*k*.9*(k>.12?1:0),t=Math.sign(q-y0)||1;d+=`H${f(m-r)}Q${f(m)} ${f(y0)} ${f(m)} ${f(y0+t*r)}V${f(q-t*r)}Q${f(m)} ${f(q)} ${f(m+r)} ${f(q)}H${f(x)}`}}
 if(s.kind==='fill'){const e=s.dir==='up'?h+20:-20;d+=`V${e}H${f(s.fam==='arc'?p[0][0]-q0:p[0][0])}z`}return d}
const mix=(a,b,t)=>'#'+[1,3,5].map(i=>Math.round(parseInt(a.substr(i,2),16)*(1-t)+parseInt(b.substr(i,2),16)*t).toString(16).padStart(2,'0')).join('');
const base=(s,l,h)=>{const g=s.cnt>1?l/(s.cnt-1):.5,lo=h*.36,hi=h*.68;return s.dir==='up'?lo+(hi-lo)*g:hi-(hi-lo)*g};
function layers(s,w,h,rep,id){let o=`<defs>`,b='';for(let l=0;l<s.cnt;l++){const t=s.cnt>1?l/(s.cnt-1):0,a=mix(s.c1,s.c2,t),c=mix(s.c1,s.c2,Math.min(1,t+.35));o+=`<linearGradient id="${id}${l}" x1="0" x2="${rep>1?'0':'1'}" y1="0" y2="1"><stop stop-color="${a}"/><stop offset="1" stop-color="${c}"/></linearGradient>`;b+=`<path data-l="${l}" d="${path(s,l,w,base(s,l,h),h,rep)}" ${s.kind==='fill'?`fill="url(#${id}${l})" fill-opacity="${s.cnt>1&&l<s.cnt-1?.82:1}"`:`fill="none" stroke="${a}" stroke-width="${3+l}"`}/>`}return o+'</defs>'+b}
const sv=$('#sv');let t0=performance.now(),off=0,drag=null;
function draw(){sv.setAttribute('viewBox',`0 0 ${W} ${H}`);sv.innerHTML=layers(S,W,H,2,'w');place()}
const mvt=(l,t)=>S.mo==='scroll'?[-((t*(18+l*13))%W),0]:S.mo==='bob'?[0,Math.sin(t*1.3+l*.9)*12]:[0,0];
let clock=0;function place(){const l=S.cnt-1;$$('path',sv).forEach(p=>{const [x,y]=mvt(+p.dataset.l,clock);p.setAttribute('transform',`translate(${f(x)} ${f(y)})`)});const [x,y]=mvt(l,clock),d=W/S.frq,b=base(S,l,H),h=[];for(let i=0;i<S.frq*2;i++){if(i%2)continue;const X=i*d+S.bias/100*d*.5+x,Y=b-hgt(S,l,i%S.frq)*(S.fam==='arc'?.4+S.smo/125:1)+y;if(X>16&&X<W-16)h.push([X,Y,i%S.frq])}hs=h;const D=$('#dots');while(D.children.length<h.length)D.appendChild(document.createElement('i'));while(D.children.length>h.length)D.lastChild.remove();h.forEach((q,i)=>{D.children[i].style.left=q[0]/W*100+'%';D.children[i].style.top=q[1]/H*100+'%'})}
let hs=[],last=0,raf=0;function tick(n){const dt=Math.min(.05,(n-last)/1000);last=n;if(S.mo!=='none'&&!drag&&!RM.matches){clock+=dt;place()}raf=requestAnimationFrame(tick)}raf=requestAnimationFrame(tick);
const sea=$('#try'),at=e=>{const r=sea.getBoundingClientRect();return[(e.clientX-r.left)/r.width*W,(e.clientY-r.top)/r.height*H,r]};
sea.addEventListener('pointerdown',e=>{const [x,y,r]=at(e);let b=null,m=46;hs.forEach(q=>{const d=Math.hypot((q[0]-x)*r.width/W,(q[1]-y)*r.height/H);if(d<m){m=d;b=q}});if(!b)return;e.preventDefault();drag={i:b[2],o:b[1]-y};sea.classList.add('d');sea.setPointerCapture(e.pointerId)});
sea.addEventListener('pointermove',e=>{if(!drag)return;const y=at(e)[1]+drag.o,l=S.cnt-1;if(!S.vr){S.vr=45;sV(45)}const want=base(S,l,H)+mvt(l,clock)[1]-y,k=S.vr/100*.5;V[l][drag.i]=Math.max(-(1-k)/k,Math.min(9,(want/S.amp-1+k)/k));draw()});
['pointerup','pointercancel'].forEach(n=>sea.addEventListener(n,()=>{drag=null;sea.classList.remove('d')}));
const q=k=>v=>{S[k]=v;draw()},sF=seg('fam',q('fam')),sD=seg('dir',q('dir')),sK=seg('kind',q('kind')),sM=seg('mo',v=>{S.mo=v;draw()}),px=v=>v+' px',pc=v=>v+'%',sA=rng('amp',px,q('amp')),sQ=rng('frq',v=>v/2+(v===2?' crest':' crests'),q('frq')),sV=rng('vr',pc,q('vr')),sS=rng('smo',pc,q('smo')),sB=rng('bias',v=>v?v+'%':'None',q('bias')),sC=rng('cnt',v=>v,q('cnt'));
sM(S.mo);['c1','c2'].forEach(k=>$('#'+k).addEventListener('input',e=>{S[k]=e.target.value;draw()}));
$('#rnd').onclick=()=>{seed=Math.floor(Math.random()*1e5);seedV();const r=a=>a[Math.floor(Math.random()*a.length)],c=r([['#4fe0dd','#0b3f6b'],['#ffc27a','#b3265a'],['#b8f0a0','#136a5c'],['#f3b6ff','#3a1fa0'],['#ffe28a','#d9541e']]);Object.assign(S,{fam:r(['cubic','cubic','quad','arc','square']),amp:40+2*Math.floor(Math.random()*45),frq:r([4,6,8,10]),vr:r([20,45,70,90]),cnt:r([2,3,4,5,6]),c1:c[0],c2:c[1]});sF(S.fam);sA(S.amp);sQ(S.frq);sV(S.vr);sC(S.cnt);$('#c1').value=c[0];$('#c2').value=c[1];draw()};
$('#dl').onclick=()=>saveSvg(`<svg xmlns="http://www.w3.org/2000/svg" width="${W}" height="${H}" viewBox="0 0 ${W} ${H}">${layers(S,W,H,1,'w')}</svg>`,'wave.svg');
const FM=[['cubic','Cubic','Long, soft swells'],['quad','Quadratic','Steady and even'],['arc','Arc','Scallops and awnings'],['square','Square','Steps and signals']];
$('#fams').innerHTML=FM.map((m,i)=>`<button type="button"><svg viewBox="0 0 280 200" aria-hidden="true">${layers({...S,fam:m[0],amp:30,frq:6,vr:20,cnt:3,kind:'stroke',smo:m[0]==='square'?40:80,bias:0,c1:'#4fe0dd',c2:'#23787a'},280,200,1,'f'+i)}</svg><h3>${m[1]}</h3><span>${m[2]}</span></button>`).join('');
$$('#fams button').forEach((b,i)=>b.onclick=()=>{S.fam=FM[i][0];sF(S.fam);draw();sea.scrollIntoView({block:'center',behavior:RM.matches?'auto':'smooth'})});
const U=(w,bg,o,x,i)=>`<svg viewBox="0 0 ${w} 320" preserveAspectRatio="xMinYMid slice" aria-hidden="true"><rect width="${w}" height="320" fill="${bg}"/>${x[0]||''}${layers({fam:'cubic',dir:'up',amp:26,frq:4,vr:50,smo:75,bias:0,cnt:3,kind:'fill',c1:'#4fe0dd',c2:'#0b3f6b',...o},w,320,1,'u'+i)}${x[1]||''}</svg>`;
$('#uses').innerHTML=[['Section breaks','Ease one block of a page into the next.',U(600,'#fff1dd',{c1:'#ffc27a',c2:'#b3265a'},['<text x="40" y="66" font-size="34" font-weight="750" letter-spacing="-1.200" fill="#4a1030">Summer sessions</text><path d="M40 88h210" stroke="#d8a58c" stroke-width="7" stroke-linecap="round"/>'],0)],['Album art','Stroke waves with plenty of variance.',U(320,'#1d1433',{kind:'stroke',cnt:6,amp:44,vr:90,c1:'#ff8fa3',c2:'#8f7bff',frq:6},['','<text x="24" y="296" font-size="26" font-weight="800" letter-spacing="-1" fill="#fff">Slow Tides</text>'],1)],['Audio and data','Square curves read as a signal.',U(320,'#071b1c',{fam:'square',kind:'stroke',cnt:2,amp:50,vr:80,frq:10,smo:10,c1:'#4fe0dd',c2:'#f2a63b'},[],2)]].map(u=>`<div>${u[2]}<h3>${u[0]}</h3><p>${u[1]}</p></div>`).join('');
draw();


  return () => cancelAnimationFrame(raf);
}

const CSS = String.raw`@import url("https://fonts.googleapis.com/css2?family=Inter:wght@100..900&display=swap");
.wvc { --bg:#010404;--panel:#071112;--panel2:#0c1a1b;--line:#17302f;--line2:#2a4c4b;--ink:#fff;--mute:#a3b3b6;--dim:#74838d;--teal:#23b5b8;--aqua:#4fe0dd;--r:20px;color-scheme:dark }
.wvc * { box-sizing:border-box }
.wvc { background:var(--bg);color:var(--ink);font-family:"Inter Variable",Inter,system-ui,sans-serif;font-size:17px;line-height:1.6;-webkit-font-smoothing:antialiased;overflow-x:clip;position:relative }
:where(.wvc) :where(a) { color:inherit;text-decoration:none }
.wvc a:hover { color:var(--aqua) }
:where(.wvc) :where(button,input) { font:inherit;color:inherit }
:where(.wvc) button { cursor:pointer }
.wvc :focus-visible { outline:2px solid var(--aqua);outline-offset:3px }
:where(.wvc) :where(h1,h2,h3,p,ul,ol,dl,dd,figure) { margin:0;padding:0 }
:where(.wvc) :where(ul,ol) { list-style:none }
.wvc .wrap { width:100%;max-width:1280px;margin:0 auto;padding:0 40px }
.wvc .sky { position:absolute;inset:0 0 auto 0;height:980px;pointer-events:none;background:radial-gradient(620px 520px at 88% 12%,rgba(24,92,94,.55),transparent 70%),radial-gradient(720px 560px at 12% 46%,rgba(18,72,74,.5),transparent 70%) }
.wvc .sky:after { content:"";position:absolute;inset:0;background:linear-gradient(rgba(120,220,220,.07) 1px,transparent 1px) 0 0/70px 70px,linear-gradient(90deg,rgba(120,220,220,.07) 1px,transparent 1px) 0 0/70px 70px;-webkit-mask-image:linear-gradient(#000,transparent 85%);mask-image:linear-gradient(#000,transparent 85%) }
.wvc .btn { display:inline-flex;align-items:center;justify-content:center;gap:10px;min-height:52px;padding:0 30px;border-radius:99px;border:1px solid var(--line2);background:rgba(1,4,4,.5);font-size:16px;font-weight:600;white-space:nowrap;transition:background .15s,border-color .15s }
.wvc .btn:hover { border-color:var(--aqua);color:#fff }
.wvc .btn.go { background:var(--teal);border-color:var(--teal);color:#001314;box-shadow:0 0 34px rgba(35,181,184,.38) }
.wvc .btn.go:hover { background:var(--aqua);border-color:var(--aqua);color:#001314 }
.wvc .btn.sm { min-height:44px;padding:0 20px;font-size:15px;box-shadow:none }
.wvc .btn:disabled { opacity:.45;cursor:not-allowed }
.wvc h1 { font-size:clamp(40px,6vw,82px);line-height:1.03;letter-spacing:-.045em;font-weight:700;text-wrap:balance }
.wvc h1 span { display:block }
.wvc h1 span+span,
.wvc h2 span+span { color:var(--dim) }
.wvc h2 { font-size:clamp(30px,4vw,52px);line-height:1.08;letter-spacing:-.038em;font-weight:700;text-wrap:balance }
.wvc h2 span { display:block }
:where(.wvc) h3 { font-size:20px;line-height:1.3;letter-spacing:-.015em;font-weight:650 }
.wvc .lead { font-size:clamp(17px,1.5vw,20px);line-height:1.55;color:var(--mute);max-width:58ch;text-wrap:pretty }
.wvc .mute { color:var(--mute) }
.wvc .small { font-size:14px;line-height:1.5 }
.wvc .cta { display:flex;flex-wrap:wrap;gap:14px }
.wvc .sec { position:relative;padding:120px 0 0 }
.wvc .head { display:grid;gap:18px;margin-bottom:52px }
.wvc .panel { background:var(--panel);border:1px solid var(--line);border-radius:var(--r) }
.wvc .seg { display:flex;flex-wrap:wrap;gap:6px }
.wvc .seg button { min-height:44px;padding:0 15px;border-radius:10px;border:1px solid var(--line);background:var(--panel2);font-size:14px;font-weight:550;color:var(--mute) }
.wvc .seg button:hover { border-color:var(--line2);color:#fff }
.wvc .seg button[aria-pressed=true] { background:#0d3536;border-color:var(--teal);color:#fff }
.wvc .lab { display:block;font-size:14px;font-weight:600;margin-bottom:9px }
.wvc .row { display:flex;justify-content:space-between;align-items:baseline;gap:12px }
.wvc .row output { font-size:14px;color:var(--aqua);font-variant-numeric:tabular-nums }
.wvc .field { width:100%;min-height:52px;padding:0 18px;border-radius:12px;border:1px solid var(--line2);background:#030a0b;font-size:16px }
.wvc .field::placeholder { color:#7f9094 }
.wvc input[type=range] { -webkit-appearance:none;appearance:none;width:100%;height:32px;background:none;margin:0;display:block;cursor:pointer }
.wvc input[type=range]::-webkit-slider-runnable-track { height:4px;border-radius:4px;background:var(--line2) }
.wvc input[type=range]::-moz-range-track { height:4px;border-radius:4px;background:var(--line2) }
.wvc input[type=range]::-webkit-slider-thumb { -webkit-appearance:none;width:20px;height:20px;margin-top:-8px;border-radius:50%;background:var(--aqua);border:4px solid #06292a }
.wvc input[type=range]::-moz-range-thumb { width:13px;height:13px;border-radius:50%;background:var(--aqua);border:4px solid #06292a }
.wvc input[type=color] { width:44px;height:44px;padding:0;border:1px solid var(--line2);border-radius:10px;background:none;overflow:hidden;cursor:pointer }
.wvc input[type=color]::-webkit-color-swatch-wrapper { padding:0 }
.wvc input[type=color]::-webkit-color-swatch { border:0 }
.wvc input[type=color]::-moz-color-swatch { border:0 }
.wvc .steps { display:grid;grid-template-columns:repeat(3,minmax(0,1fr));border-top:1px solid var(--line2) }
.wvc .steps li { padding:28px 36px 0 0 }
.wvc .steps li+li { padding-left:36px;border-left:1px solid var(--line) }
.wvc .steps b { display:block;font-size:44px;line-height:1;letter-spacing:-.04em;color:var(--teal);margin-bottom:22px }
.wvc .steps p { margin-top:8px;color:var(--mute);max-width:36ch }
.wvc .end { margin-top:130px;border-top:1px solid var(--line);background:radial-gradient(760px 380px at 50% 100%,rgba(24,92,94,.6),transparent 72%) }
.wvc .end .wrap { padding-top:104px;padding-bottom:104px;display:grid;justify-items:center;text-align:center;gap:26px }
.wvc .sr { position:absolute;width:1px;height:1px;overflow:hidden;clip-path:inset(50%);white-space:nowrap }
@media (max-width:900px) {
.wvc .wrap { padding:0 20px }
.wvc .sec { padding-top:88px }
.wvc .head { margin-bottom:36px }
.wvc .steps { grid-template-columns:minmax(0,1fr);border:0 }
.wvc .steps li,
.wvc .steps li+li { border:0;border-top:1px solid var(--line2);padding:22px 0 26px;display:grid;grid-template-columns:56px 1fr;column-gap:8px }
.wvc .steps b { font-size:36px;grid-row:span 2 }
}
@media (prefers-reduced-motion:reduce) {
.wvc * { transition:none!important;animation:none!important }
}
.wvc .hero { position:relative;padding:68px 0 0 }
.wvc .top { display:grid;gap:26px;margin-bottom:48px }
.wvc .top.split { grid-template-columns:minmax(0,1.5fr) minmax(0,1fr);gap:56px;align-items:end }
.wvc .top.split .lead { margin-bottom:26px }
.wvc .top.mid { justify-items:center;text-align:center }
.wvc .top.mid .cta { justify-content:center }
.wvc .top .under { display:flex;flex-wrap:wrap;gap:24px 60px;align-items:center;justify-content:space-between }
.wvc .work { display:grid;grid-template-columns:minmax(0,1fr) 324px;overflow:hidden;box-shadow:0 0 100px rgba(20,90,92,.38) }
.wvc .work.flip { grid-template-columns:324px minmax(0,1fr) }
.wvc .stage { min-width:0;position:relative;background:#0b1213 }
.wvc .side { padding:24px;display:grid;gap:22px;align-content:start;min-width:0 }
.wvc .work>.side+.stage,
.wvc .work>.stage+.side { border-left:1px solid var(--line) }
.wvc .side .seg button { padding:0 12px }
.wvc .side .btn { padding:0 14px }
.wvc .acts { display:grid;gap:8px }
.wvc .acts.two { grid-template-columns:repeat(2,minmax(0,1fr)) }
.wvc .note { margin-top:18px;color:var(--mute);font-size:15px;max-width:84ch }
.wvc .tog { display:flex;justify-content:space-between;align-items:center;gap:14px;width:100%;min-height:44px;padding:0;border:0;background:none;font-size:14px;font-weight:600;text-align:left }
.wvc .tog i { flex:none;width:44px;height:26px;border-radius:99px;background:#1d3334;border:1px solid var(--line2);position:relative }
.wvc .tog i:after { content:"";position:absolute;left:3px;top:3px;width:18px;height:18px;border-radius:50%;background:#8fa3a6;transition:transform .15s }
.wvc .tog[aria-pressed=true] i { background:var(--teal);border-color:var(--teal) }
.wvc .tog[aria-pressed=true] i:after { transform:translateX(18px);background:#001314 }
.wvc .pick { display:flex;align-items:center;justify-content:center;min-height:48px;padding:0 14px;border-radius:12px;border:1px dashed var(--line2);font-size:14px;font-weight:600;cursor:pointer;text-align:center }
.wvc .pick:hover { border-color:var(--aqua) }
.wvc .pick:focus-within { outline:2px solid var(--aqua);outline-offset:3px }
.wvc .cols2 { display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:14px }
.wvc .clr { display:flex;align-items:center;gap:10px;font-size:14px;font-weight:600 }
.wvc .duo { display:grid;grid-template-columns:minmax(0,1fr) minmax(0,1.25fr);gap:80px;align-items:center }
.wvc .duo .head { margin:0 }
.wvc .list { border-top:1px solid var(--line2) }
.wvc .list>* { padding:22px 0;border-bottom:1px solid var(--line) }
.wvc .list p,
.wvc .list dd { color:var(--mute);margin-top:6px;max-width:58ch }
.wvc .list dt { font-size:20px;font-weight:650;letter-spacing:-.015em }
.wvc .feat { display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:44px 48px }
.wvc .feat p { color:var(--mute);margin-top:8px }
.wvc .code { margin:0;padding:22px;overflow:auto;font:13.500px/1.65 ui-monospace,SFMono-Regular,Menlo,Consolas,monospace;color:#cfe3e3;background:#030a0b;white-space:pre;tab-size:2 }
@media (max-width:1000px) {
.wvc .work,
.wvc .work.flip,
.wvc .duo,
.wvc .top.split { grid-template-columns:minmax(0,1fr) }
.wvc .duo { gap:40px }
.wvc .top.split { gap:26px }
.wvc .work>.side+.stage,
.wvc .work>.stage+.side { border-left:0;border-top:1px solid var(--line) }
.wvc .feat { grid-template-columns:repeat(2,minmax(0,1fr)) }
}
@media (max-width:900px) {
.wvc .hero { padding-top:40px }
}
@media (max-width:620px) {
.wvc .feat { grid-template-columns:minmax(0,1fr);gap:28px }
.wvc .side { padding:20px 18px }
}
.wvc .hero { padding-bottom:0 }
.wvc .sea { position:relative;margin-top:14px;height:540px;touch-action:pan-y;cursor:grab;overflow:hidden }
.wvc .sea.d { cursor:grabbing }
.wvc .sea svg { position:absolute;inset:0;width:100%;height:100%;display:block }
.wvc .dots { position:absolute;inset:0;pointer-events:none }
.wvc .dots i { position:absolute;width:18px;height:18px;margin:-9px;border-radius:50%;background:#fff;border:4px solid #0b3a3d;box-shadow:0 2px 8px rgba(0,0,0,.4) }
.wvc .deck { position:relative;margin-top:-70px;padding:26px;display:grid;grid-template-columns:repeat(4,minmax(0,1fr));gap:24px 32px;box-shadow:0 0 90px rgba(0,0,0,.6) }
.wvc .deck>div { display:grid;gap:18px;align-content:start;min-width:0 }
.wvc .deck .seg button { padding:0 12px }
.wvc .deck .btn { padding:0 12px }
.wvc .fam { display:grid;grid-template-columns:repeat(4,minmax(0,1fr));gap:24px }
.wvc .fam button { padding:0;border:0;background:none;text-align:left }
.wvc .fam svg { width:100%;height:auto;display:block;border-radius:16px;background:#0c1a1b;border:1px solid var(--line);margin-bottom:18px }
.wvc .fam button:hover svg { border-color:var(--aqua) }
.wvc .fam span { display:block;color:var(--mute);margin-top:4px }
.wvc .uses { display:grid;grid-template-columns:1.6fr 1fr 1fr;gap:24px }
.wvc .uses svg { width:100%;height:320px;display:block;border-radius:16px }
.wvc .uses h3 { margin-top:18px }
.wvc .uses p { color:var(--mute);margin-top:4px }
@media (max-width:1000px) {
.wvc .deck { grid-template-columns:repeat(2,minmax(0,1fr)) }
.wvc .fam { grid-template-columns:repeat(2,minmax(0,1fr)) }
.wvc .uses { grid-template-columns:minmax(0,1fr) }
}
@media (max-width:620px) {
.wvc .sea { height:400px }
.wvc .deck { grid-template-columns:minmax(0,1fr);padding:20px 18px }
}
.wvc .hero { padding-top:144px }
.wvc #try, .wvc .sec { scroll-margin-top:96px }
@media (max-width:900px) { .wvc .hero { padding-top:112px } }
`;
