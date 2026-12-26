import React, { useEffect, useRef } from "react";

/* Ported from slideflow.html. The markup and demo script are the original ones;
   all CSS is scoped under .sfl. Navbar and Footer come from LandingLayout. */
export default function SlideFlowLanding() {
  const host = useRef(null);

  useEffect(() => {
    document.title = 'SlideFlow for Figma, by Explified';
    let meta = document.querySelector('meta[name="description"]');
    if (!meta) {
      meta = document.createElement("meta");
      meta.name = "description";
      document.head.appendChild(meta);
    }
    meta.content = 'Turn selected Figma frames into a presentation-ready deck with layouts, themes, section headers and page numbers.';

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
    <div className="sfl">
      <style>{CSS}</style>
      <div ref={host} />
    </div>
  );
}

const MARKUP = String.raw`<div class="sky" aria-hidden="true"></div>
<main>
<section class="hero">
<div class="wrap"><div class="top mid"><h1><span>Frames go in.</span><span>A finished deck comes out.</span></h1><p class="lead">SlideFlow turns selected Figma frames into clean slides, with the spacing, headers and page numbers already handled.</p><div class="cta"><a class="btn go" href="https://www.figma.com/community/plugin/1646575261075598575/slideflow" target="_blank" rel="noopener noreferrer">Open in Figma</a><a class="btn" href="#try">Try it here</a></div></div>
<div class="frames" id="frames" role="group" aria-label="Frames to include"></div>

<div class="panel work deckbox" id="try"><div class="stage"><div class="big" id="big" role="img" aria-label="Slide preview"></div><div class="nv"><button type="button" class="btn sm" id="prev">Back</button><span id="pos"></span><button type="button" class="btn sm" id="next">Next</button></div><div class="strip" id="strip"></div></div>
<div class="side"><div><span class="lab">Layout</span><div class="seg" id="lay" role="group" aria-label="Layout"><button type="button" data-v="1" aria-pressed="true">Single screen</button><button type="button" data-v="2" aria-pressed="false">Two screen</button><button type="button" data-v="6" aria-pressed="false">Grid</button></div></div><div><span class="lab">Theme</span><div class="seg" id="th" role="group" aria-label="Theme"><button type="button" data-v="light" aria-pressed="false">Light</button><button type="button" data-v="dark" aria-pressed="true">Dark</button><button type="button" data-v="minimal" aria-pressed="false">Minimal</button></div></div><div><span class="lab">Presentation</span><div class="seg" id="kind" role="group" aria-label="Presentation"><button type="button" data-v="pitch" aria-pressed="true">Product pitch</button><button type="button" data-v="case" aria-pressed="false">Case study</button><button type="button" data-v="review" aria-pressed="false">Client review</button></div></div><div><button type="button" class="tog" id="names" aria-pressed="true">Frame names as titles<i></i></button><button type="button" class="tog" id="sect" aria-pressed="true">Section headers<i></i></button><button type="button" class="tog" id="nums" aria-pressed="true">Page numbers<i></i></button></div></div></div>
<p class="note">Click the screens above the deck to add or remove them. This demo uses six sample frames; the plugin uses the ones you select in Figma.</p></div>
</section>

<section class="sec" id="themes">
<div class="wrap">
<div class="head"><h2><span>Three themes.</span><span>None of them shout over your work.</span></h2></div><div class="three" id="three"></div></div>
</section>

<section class="sec" id="features">
<div class="wrap">
<div class="head"><h2>What it takes off your list</h2></div><div class="feat"><div><h3>Layouts that fit the content</h3><p>One screen to a slide, two side by side, or a grid for the overview.</p></div><div><h3>Section headers</h3><p>Generated for you, so a long review still has chapters.</p></div><div><h3>Titles from frame names</h3><p>If your layers are named well, your slides already are too.</p></div><div><h3>Page numbers</h3><p>So “go back to slide nine” actually works.</p></div><div><h3>Consistent spacing</h3><p>Every slide shares the same margins and type.</p></div><div><h3>Decks for the usual meetings</h3><p>Product pitch, case study, client review and more.</p></div></div></div>
</section>

<section class="sec" id="how">
<div class="wrap">
<div class="head"><h2>Three steps to a deck</h2></div><ol class="steps"><li><b>1</b><h3>Select</h3><p>Pick the frames you want to show, in any file.</p></li><li><b>2</b><h3>Choose</h3><p>Set the layout, theme and what appears on each slide.</p></li><li><b>3</b><h3>Present</h3><p>Your slides land in Figma, ready to edit or present.</p></li></ol></div>
</section></main>
<section class="end">
<div class="wrap"><h2><span>The review is at three.</span><span>The deck is already made.</span></h2><p class="lead">Select the frames you have and let SlideFlow lay them out.</p><a class="btn go" href="https://www.figma.com/community/plugin/1646575261075598575/slideflow" target="_blank" rel="noopener noreferrer">Open SlideFlow in Figma</a></div>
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

const G='#2f6b4f',scr=(bg,b)=>`<rect width="180" height="360" rx="16" fill="${bg}"/>${b}`,tx=(x,y,s,t,c,w,a)=>`<text x="${x}" y="${y}" font-size="${s}" font-weight="${w||650}" fill="${c||'#1d3329'}"${a?` text-anchor="${a}"`:''}>${t}</text>`,r=(x,y,w,h,c,q)=>`<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="${q??8}" fill="${c}"/>`;
const plant=(x,y,k,c,p)=>`<g transform="translate(${x} ${y}) scale(${k})"><path d="M0 0C-4-26-26-30-34-46c22-4 34 10 34 30C0-44 8-62 26-70c6 26-6 44-26 54C4-24 22-34 38-30 32-10 16-2 0 0z" fill="${c}"/><path d="M-20 0h40l-6 34h-28z" fill="${p}"/></g>`;
const F=[['Welcome',scr('#dff0e2',plant(90,190,2,'#3f8f66','#e08a5b')+tx(90,292,19,'Grow something',0,750,'middle')+r(34,312,112,30,G,15)+tx(90,332,12,'Get started','#fff',650,'middle'))],
['Home',scr('#fbfaf5',tx(16,40,18,'Good morning',0,750)+r(16,54,148,112,'#cfe6d3',12)+plant(90,128,.95,'#3f8f66','#d9764a')+tx(16,192,13,'Needs water')+[204,252,300].map((y,i)=>r(16,y,148,40,'#eef1e8',10)+`<circle cx="38" cy="${y+20}" r="11" fill="${['#e08a5b','#5aa57d','#e3b341'][i]}"/>`+tx(58,y+24,12,['Monstera','Pilea','Ficus'][i],0,600)).join(''))],
['Search',scr('#fbfaf5',r(16,24,148,32,'#e8ece2',16)+tx(32,44,12,'Low light','#5e6f65',500)+[0,1,2,3].map(i=>{const x=16+(i%2)*77,y=72+(i>>1)*134;return r(x,y,71,96,['#f4d9c6','#cfe6d3','#f3e6b3','#d5e3ee'][i],10)+plant(x+36,y+62,.62,['#3f8f66','#2f6b4f','#6b9a3c','#3f8f66'][i],'#c96a42')+tx(x,y+114,11,['Calathea','Snake','Pothos','Fern'][i],0,600)}).join(''))],
['Plant detail',scr('#f4d9c6',plant(90,168,1.7,'#2f6b4f','#c0583a')+`<path d="M0 226h180v118a16 16 0 0 1-16 16H16a16 16 0 0 1-16-16z" fill="#fff"/>`+tx(16,256,18,'Calathea',0,750)+tx(16,276,11,'Shade, water weekly','#5e6f65',500)+r(16,300,148,36,G,18)+tx(90,322,12,'Add for €24','#fff',650,'middle'))],
['Basket',scr('#fbfaf5',tx(16,40,18,'Basket',0,750)+[60,130].map((y,i)=>r(16,y,58,58,['#f4d9c6','#cfe6d3'][i],10)+plant(45,y+38,.4,'#3f8f66','#c0583a')+tx(84,y+26,12,['Calathea','Snake plant'][i],0,650)+tx(84,y+44,11,['€24','€19'][i],'#5e6f65',500)).join('')+r(16,214,148,1,'#d9ddd2',0)+tx(16,246,13,'Total')+tx(164,246,13,'€43',0,750,'end')+r(16,300,148,36,G,18)+tx(90,322,12,'Check out','#fff',650,'middle'))],
['Care plan',scr(G,tx(16,40,18,'This week','#fff',750)+['M','T','W','T','F'].map((d,i)=>r(16+i*30,60,26,48,i===2?'#e3b341':'#3f7d60',8)+tx(29+i*30,90,12,d,i===2?'#1d3329':'#fff',650,'middle')).join('')+[130,184,238].map((y,i)=>r(16,y,148,44,'#3f7d60',10)+tx(30,y+27,12,['Water Calathea','Turn the ficus','Mist the fern'][i],'#fff',600)).join(''))]];
const svgF=(i,x,y,h)=>`<svg x="${x}" y="${y}" width="${h/2}" height="${h}" viewBox="0 0 180 360">${F[i][1]}</svg>`;
let S={on:F.map((_,i)=>i),lay:1,th:'dark',kind:'pitch',names:true,sect:true,nums:true},cur=0;
const TH={light:{bg:'#eef4f3',ink:'#10292b',mute:'#56696b',ac:'#0f7f83'},dark:{bg:'#0d2122',ink:'#fff',mute:'#a3b3b6',ac:'#4fe0dd'},minimal:{bg:'#fff',ink:'#111',mute:'#666',ac:'#111'}};
const K={pitch:['Fernly','Plants that turn up alive','The product','Where it goes next'],case:['Redesigning Fernly','A case study in six screens','The screens','What we learned'],review:['Fernly, round two','For your comments','For review','Still to decide']};
function slides(s){const t=TH[s.th],k=K[s.kind],out=[],wrap=(b,n)=>`<svg viewBox="0 0 1600 900" xmlns="http://www.w3.org/2000/svg" aria-hidden="true"><rect width="1600" height="900" fill="${t.bg}"/>${b}${s.nums?`<text x="1500" y="840" font-size="24" fill="${t.mute}" text-anchor="end" font-weight="500">${n}</text>`:''}</svg>`,T=(x,y,z,v,c,w)=>`<text x="${x}" y="${y}" font-size="${z}" font-weight="${w||750}" letter-spacing="${-z*.035}" fill="${c||t.ink}">${v}</text>`;let n=1;
 out.push(wrap(T(100,440,128,k[0])+T(102,520,44,k[1],t.mute,500)+(s.th==='minimal'?`<path d="M100 300h120" stroke="#111" stroke-width="6"/>`:`<rect x="100" y="280" width="64" height="64" rx="18" fill="${t.ac}"/>`)+(s.on.length?svgF(s.on[0],1160,130,640):''),n++));
 if(s.sect)out.push(wrap(T(100,490,110,k[2])+`<path d="M100 560h1400" stroke="${t.ac}" stroke-width="${s.th==='minimal'?2:6}"/>`,n++));
 const p=+s.lay;for(let i=0;i<s.on.length;i+=p){const g=s.on.slice(i,i+p);let b='';if(p===1)b=(s.names?T(100,430,92,F[g[0]][0]):T(100,430,92,'Screen '+(i+1)))+T(102,492,34,K[s.kind][0],t.mute,500)+svgF(g[0],1010,70,760);
  else if(p===2)b=g.map((f,j)=>svgF(f,j?1080:640,70,760)).join('')+T(100,430,60,s.names?F[g[0]][0]:'Screens')+(g[1]!==undefined&&s.names?T(100,505,60,F[g[1]][0],t.mute):'');
  else{const w=1400/6;b=T(100,150,64,'Overview')+g.map((f,j)=>svgF(f,100+j*w+6,240,440)+(s.names?`<text x="${100+j*w+116}" y="730" font-size="26" font-weight="600" fill="${t.mute}" text-anchor="middle">${F[f][0]}</text>`:'')).join('')}
  out.push(wrap(b,n++))}
 out.push(wrap(T(100,490,110,k[3])+T(102,560,40,'Thank you',t.mute,500),n++));return out}
function draw(){const a=slides(S);cur=Math.max(0,Math.min(cur,a.length-1));$('#big').innerHTML=a[cur];$('#pos').textContent=`Slide ${cur+1} of ${a.length}`;$('#prev').disabled=!cur;$('#next').disabled=cur===a.length-1;
 $('#strip').innerHTML=a.map((s,i)=>`<button type="button" aria-label="Slide ${i+1}" aria-current="${i===cur}">${s}</button>`).join('');$$('#strip button').forEach((b,i)=>b.onclick=()=>{cur=i;draw()});const c=$$('#strip button')[cur],st=$('#strip');st.scrollLeft=c.offsetLeft-st.offsetLeft-st.clientWidth/2+62}
$('#frames').innerHTML=F.map((f,i)=>`<button type="button" aria-pressed="true" aria-label="${f[0]}"><svg viewBox="0 0 180 360" aria-hidden="true">${f[1]}</svg></button>`).join('');
$$('#frames button').forEach((b,i)=>b.onclick=()=>{const h=S.on.includes(i);S.on=h?S.on.filter(x=>x!==i):[...S.on,i].sort();b.setAttribute('aria-pressed',!h);draw()});
seg('lay',v=>{S.lay=v;cur=S.sect?2:1;draw()});seg('th',v=>{S.th=v;draw()});seg('kind',v=>{S.kind=v;cur=0;draw()});['names','sect','nums'].forEach(k=>tog(k,v=>{S[k]=v;draw()}));
$('#prev').onclick=()=>{cur--;draw()};$('#next').onclick=()=>{cur++;draw()};cur=2;draw();
$('#three').innerHTML=[['light','Light','For bright rooms and printed handouts.'],['dark','Dark','For product work with colorful screens.'],['minimal','Minimal','Plain white, plain type, nothing else.']].map((x,i)=>`<div>${slides({...S,on:[0,1,2,3,4,5],th:x[0],lay:i===1?2:1,sect:false})[1+i]}<h3>${x[1]}</h3><p>${x[2]}</p></div>`).join('');


  return () => {};
}

const CSS = String.raw`@import url("https://fonts.googleapis.com/css2?family=Inter:wght@100..900&display=swap");
.sfl { --bg:#010404;--panel:#071112;--panel2:#0c1a1b;--line:#17302f;--line2:#2a4c4b;--ink:#fff;--mute:#a3b3b6;--dim:#74838d;--teal:#23b5b8;--aqua:#4fe0dd;--r:20px;color-scheme:dark }
.sfl * { box-sizing:border-box }
.sfl { background:var(--bg);color:var(--ink);font-family:"Inter Variable",Inter,system-ui,sans-serif;font-size:17px;line-height:1.6;-webkit-font-smoothing:antialiased;overflow-x:clip;position:relative }
:where(.sfl) :where(a) { color:inherit;text-decoration:none }
.sfl a:hover { color:var(--aqua) }
:where(.sfl) :where(button,input) { font:inherit;color:inherit }
:where(.sfl) button { cursor:pointer }
.sfl :focus-visible { outline:2px solid var(--aqua);outline-offset:3px }
:where(.sfl) :where(h1,h2,h3,p,ul,ol,dl,dd,figure) { margin:0;padding:0 }
:where(.sfl) :where(ul,ol) { list-style:none }
.sfl .wrap { width:100%;max-width:1280px;margin:0 auto;padding:0 40px }
.sfl .sky { position:absolute;inset:0 0 auto 0;height:980px;pointer-events:none;background:radial-gradient(620px 520px at 88% 12%,rgba(24,92,94,.55),transparent 70%),radial-gradient(720px 560px at 12% 46%,rgba(18,72,74,.5),transparent 70%) }
.sfl .sky:after { content:"";position:absolute;inset:0;background:linear-gradient(rgba(120,220,220,.07) 1px,transparent 1px) 0 0/70px 70px,linear-gradient(90deg,rgba(120,220,220,.07) 1px,transparent 1px) 0 0/70px 70px;-webkit-mask-image:linear-gradient(#000,transparent 85%);mask-image:linear-gradient(#000,transparent 85%) }
.sfl .btn { display:inline-flex;align-items:center;justify-content:center;gap:10px;min-height:52px;padding:0 30px;border-radius:99px;border:1px solid var(--line2);background:rgba(1,4,4,.5);font-size:16px;font-weight:600;white-space:nowrap;transition:background .15s,border-color .15s }
.sfl .btn:hover { border-color:var(--aqua);color:#fff }
.sfl .btn.go { background:var(--teal);border-color:var(--teal);color:#001314;box-shadow:0 0 34px rgba(35,181,184,.38) }
.sfl .btn.go:hover { background:var(--aqua);border-color:var(--aqua);color:#001314 }
.sfl .btn.sm { min-height:44px;padding:0 20px;font-size:15px;box-shadow:none }
.sfl .btn:disabled { opacity:.45;cursor:not-allowed }
.sfl h1 { font-size:clamp(40px,6vw,82px);line-height:1.03;letter-spacing:-.045em;font-weight:700;text-wrap:balance }
.sfl h1 span { display:block }
.sfl h1 span+span,
.sfl h2 span+span { color:var(--dim) }
.sfl h2 { font-size:clamp(30px,4vw,52px);line-height:1.08;letter-spacing:-.038em;font-weight:700;text-wrap:balance }
.sfl h2 span { display:block }
:where(.sfl) h3 { font-size:20px;line-height:1.3;letter-spacing:-.015em;font-weight:650 }
.sfl .lead { font-size:clamp(17px,1.5vw,20px);line-height:1.55;color:var(--mute);max-width:58ch;text-wrap:pretty }
.sfl .mute { color:var(--mute) }
.sfl .small { font-size:14px;line-height:1.5 }
.sfl .cta { display:flex;flex-wrap:wrap;gap:14px }
.sfl .sec { position:relative;padding:120px 0 0 }
.sfl .head { display:grid;gap:18px;margin-bottom:52px }
.sfl .panel { background:var(--panel);border:1px solid var(--line);border-radius:var(--r) }
.sfl .seg { display:flex;flex-wrap:wrap;gap:6px }
.sfl .seg button { min-height:44px;padding:0 15px;border-radius:10px;border:1px solid var(--line);background:var(--panel2);font-size:14px;font-weight:550;color:var(--mute) }
.sfl .seg button:hover { border-color:var(--line2);color:#fff }
.sfl .seg button[aria-pressed=true] { background:#0d3536;border-color:var(--teal);color:#fff }
.sfl .lab { display:block;font-size:14px;font-weight:600;margin-bottom:9px }
.sfl .row { display:flex;justify-content:space-between;align-items:baseline;gap:12px }
.sfl .row output { font-size:14px;color:var(--aqua);font-variant-numeric:tabular-nums }
.sfl .field { width:100%;min-height:52px;padding:0 18px;border-radius:12px;border:1px solid var(--line2);background:#030a0b;font-size:16px }
.sfl .field::placeholder { color:#7f9094 }
.sfl input[type=range] { -webkit-appearance:none;appearance:none;width:100%;height:32px;background:none;margin:0;display:block;cursor:pointer }
.sfl input[type=range]::-webkit-slider-runnable-track { height:4px;border-radius:4px;background:var(--line2) }
.sfl input[type=range]::-moz-range-track { height:4px;border-radius:4px;background:var(--line2) }
.sfl input[type=range]::-webkit-slider-thumb { -webkit-appearance:none;width:20px;height:20px;margin-top:-8px;border-radius:50%;background:var(--aqua);border:4px solid #06292a }
.sfl input[type=range]::-moz-range-thumb { width:13px;height:13px;border-radius:50%;background:var(--aqua);border:4px solid #06292a }
.sfl input[type=color] { width:44px;height:44px;padding:0;border:1px solid var(--line2);border-radius:10px;background:none;overflow:hidden;cursor:pointer }
.sfl input[type=color]::-webkit-color-swatch-wrapper { padding:0 }
.sfl input[type=color]::-webkit-color-swatch { border:0 }
.sfl input[type=color]::-moz-color-swatch { border:0 }
.sfl .steps { display:grid;grid-template-columns:repeat(3,minmax(0,1fr));border-top:1px solid var(--line2) }
.sfl .steps li { padding:28px 36px 0 0 }
.sfl .steps li+li { padding-left:36px;border-left:1px solid var(--line) }
.sfl .steps b { display:block;font-size:44px;line-height:1;letter-spacing:-.04em;color:var(--teal);margin-bottom:22px }
.sfl .steps p { margin-top:8px;color:var(--mute);max-width:36ch }
.sfl .end { margin-top:130px;border-top:1px solid var(--line);background:radial-gradient(760px 380px at 50% 100%,rgba(24,92,94,.6),transparent 72%) }
.sfl .end .wrap { padding-top:104px;padding-bottom:104px;display:grid;justify-items:center;text-align:center;gap:26px }
.sfl .sr { position:absolute;width:1px;height:1px;overflow:hidden;clip-path:inset(50%);white-space:nowrap }
@media (max-width:900px) {
.sfl .wrap { padding:0 20px }
.sfl .sec { padding-top:88px }
.sfl .head { margin-bottom:36px }
.sfl .steps { grid-template-columns:minmax(0,1fr);border:0 }
.sfl .steps li,
.sfl .steps li+li { border:0;border-top:1px solid var(--line2);padding:22px 0 26px;display:grid;grid-template-columns:56px 1fr;column-gap:8px }
.sfl .steps b { font-size:36px;grid-row:span 2 }
}
@media (prefers-reduced-motion:reduce) {
.sfl * { transition:none!important;animation:none!important }
}
.sfl .hero { position:relative;padding:68px 0 0 }
.sfl .top { display:grid;gap:26px;margin-bottom:48px }
.sfl .top.split { grid-template-columns:minmax(0,1.5fr) minmax(0,1fr);gap:56px;align-items:end }
.sfl .top.split .lead { margin-bottom:26px }
.sfl .top.mid { justify-items:center;text-align:center }
.sfl .top.mid .cta { justify-content:center }
.sfl .top .under { display:flex;flex-wrap:wrap;gap:24px 60px;align-items:center;justify-content:space-between }
.sfl .work { display:grid;grid-template-columns:minmax(0,1fr) 324px;overflow:hidden;box-shadow:0 0 100px rgba(20,90,92,.38) }
.sfl .work.flip { grid-template-columns:324px minmax(0,1fr) }
.sfl .stage { min-width:0;position:relative;background:#0b1213 }
.sfl .side { padding:24px;display:grid;gap:22px;align-content:start;min-width:0 }
.sfl .work>.side+.stage,
.sfl .work>.stage+.side { border-left:1px solid var(--line) }
.sfl .side .seg button { padding:0 12px }
.sfl .side .btn { padding:0 14px }
.sfl .acts { display:grid;gap:8px }
.sfl .acts.two { grid-template-columns:repeat(2,minmax(0,1fr)) }
.sfl .note { margin-top:18px;color:var(--mute);font-size:15px;max-width:84ch }
.sfl .tog { display:flex;justify-content:space-between;align-items:center;gap:14px;width:100%;min-height:44px;padding:0;border:0;background:none;font-size:14px;font-weight:600;text-align:left }
.sfl .tog i { flex:none;width:44px;height:26px;border-radius:99px;background:#1d3334;border:1px solid var(--line2);position:relative }
.sfl .tog i:after { content:"";position:absolute;left:3px;top:3px;width:18px;height:18px;border-radius:50%;background:#8fa3a6;transition:transform .15s }
.sfl .tog[aria-pressed=true] i { background:var(--teal);border-color:var(--teal) }
.sfl .tog[aria-pressed=true] i:after { transform:translateX(18px);background:#001314 }
.sfl .pick { display:flex;align-items:center;justify-content:center;min-height:48px;padding:0 14px;border-radius:12px;border:1px dashed var(--line2);font-size:14px;font-weight:600;cursor:pointer;text-align:center }
.sfl .pick:hover { border-color:var(--aqua) }
.sfl .pick:focus-within { outline:2px solid var(--aqua);outline-offset:3px }
.sfl .cols2 { display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:14px }
.sfl .clr { display:flex;align-items:center;gap:10px;font-size:14px;font-weight:600 }
.sfl .duo { display:grid;grid-template-columns:minmax(0,1fr) minmax(0,1.25fr);gap:80px;align-items:center }
.sfl .duo .head { margin:0 }
.sfl .list { border-top:1px solid var(--line2) }
.sfl .list>* { padding:22px 0;border-bottom:1px solid var(--line) }
.sfl .list p,
.sfl .list dd { color:var(--mute);margin-top:6px;max-width:58ch }
.sfl .list dt { font-size:20px;font-weight:650;letter-spacing:-.015em }
.sfl .feat { display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:44px 48px }
.sfl .feat p { color:var(--mute);margin-top:8px }
.sfl .code { margin:0;padding:22px;overflow:auto;font:13.500px/1.65 ui-monospace,SFMono-Regular,Menlo,Consolas,monospace;color:#cfe3e3;background:#030a0b;white-space:pre;tab-size:2 }
@media (max-width:1000px) {
.sfl .work,
.sfl .work.flip,
.sfl .duo,
.sfl .top.split { grid-template-columns:minmax(0,1fr) }
.sfl .duo { gap:40px }
.sfl .top.split { gap:26px }
.sfl .work>.side+.stage,
.sfl .work>.stage+.side { border-left:0;border-top:1px solid var(--line) }
.sfl .feat { grid-template-columns:repeat(2,minmax(0,1fr)) }
}
@media (max-width:900px) {
.sfl .hero { padding-top:40px }
}
@media (max-width:620px) {
.sfl .feat { grid-template-columns:minmax(0,1fr);gap:28px }
.sfl .side { padding:20px 18px }
}
.sfl .frames { display:flex;gap:14px;align-items:flex-end;justify-content:center;margin-bottom:-46px;padding:0 20px }
.sfl .frames button { flex:0 1 128px;padding:0;border:0;background:none;border-radius:12px;line-height:0;transition:transform .2s;position:relative }
.sfl .frames svg { width:100%;height:auto;border-radius:12px;display:block }
.sfl .frames button[aria-pressed=true] { outline:2px solid var(--aqua);outline-offset:3px }
.sfl .frames button[aria-pressed=false] { opacity:.42 }
.sfl .frames button:hover { transform:translateY(-8px);opacity:1 }
.sfl .deckbox { position:relative;z-index:1 }
.sfl .stage { padding:28px;display:grid;gap:18px;align-content:start;background:#0a1011 }
.sfl .big { border-radius:8px;overflow:hidden;line-height:0;box-shadow:0 20px 60px rgba(0,0,0,.5) }
.sfl .big svg { width:100%;height:auto }
.sfl .nv { display:flex;align-items:center;gap:12px }
.sfl .nv span { margin:0 auto;font-size:15px;color:var(--mute);font-variant-numeric:tabular-nums }
.sfl .strip { display:flex;gap:10px;overflow:auto;padding:4px }
.sfl .strip button { flex:0 0 124px;padding:0;border:0;background:none;line-height:0;border-radius:5px;overflow:hidden }
.sfl .strip button[aria-current=true] { outline:2px solid var(--aqua);outline-offset:2px }
.sfl .strip svg { width:100%;height:auto }
.sfl .three { display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:24px }
.sfl .three svg { width:100%;height:auto;border-radius:8px;display:block }
.sfl .three h3 { margin-top:18px }
.sfl .three p { color:var(--mute);margin-top:4px }
@media (max-width:900px) {
.sfl .frames { gap:8px;padding:0;margin-bottom:-26px }
.sfl .three { grid-template-columns:minmax(0,1fr) }
.sfl .stage { padding:14px }
}
.sfl .hero { padding-top:144px }
.sfl #try, .sfl .sec { scroll-margin-top:96px }
@media (max-width:900px) { .sfl .hero { padding-top:112px } }
`;
