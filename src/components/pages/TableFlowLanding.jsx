import React, { useEffect, useRef } from "react";

/* Ported from tableflow.html. The markup and demo script are the original ones;
   all CSS is scoped under .tfl. Navbar and Footer come from LandingLayout. */
export default function TableFlowLanding() {
  const host = useRef(null);

  useEffect(() => {
    document.title = 'TableFlow for Figma, by Explified';
    let meta = document.querySelector('meta[name="description"]');
    if (!meta) {
      meta = document.createElement("meta");
      meta.name = "description";
      document.head.appendChild(meta);
    }
    meta.content = 'Build tables in Figma from a panel instead of drawing them cell by cell.';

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
    <div className="tfl">
      <style>{CSS}</style>
      <div ref={host} />
    </div>
  );
}

const MARKUP = String.raw`<div class="sky" aria-hidden="true"></div>
<main>
<section class="hero">
<div class="wrap"><div class="top split"><h1><span>Tables, without</span><span>drawing every cell.</span></h1><div><p class="lead">TableFlow brings table building into a Figma panel, so rows, columns and spacing stay consistent from the first cell to the last.</p><br/><div class="cta"><a class="btn go" href="https://www.figma.com/community/plugin/1652342871553593943/tableflow" target="_blank" rel="noopener noreferrer">Open in Figma</a><a class="btn" href="#try">Try it here</a></div></div></div>

<div class="panel work" id="try"><div class="stage"><div class="sheet" id="sheet"></div></div>
<div class="side"><div class="cols2"><div><span class="lab">Rows</span><div class="stp"><button type="button" id="rl" aria-label="Remove a row">−</button><span id="rn"></span><button type="button" id="ra" aria-label="Add a row">+</button></div></div><div><span class="lab">Columns</span><div class="stp"><button type="button" id="cl" aria-label="Remove a column">−</button><span id="cn"></span><button type="button" id="ca" aria-label="Add a column">+</button></div></div></div>
<div><div class="row"><label class="lab" for="pad">Cell padding</label><output id="pad-o"></output></div><input type="range" id="pad" min="4" max="26" step="1" data-val="13"/></div>
<div><span class="lab">Lines</span><div class="seg" id="line" role="group" aria-label="Lines"><button type="button" data-v="none" aria-pressed="false">None</button><button type="button" data-v="row" aria-pressed="true">Rows</button><button type="button" data-v="grid" aria-pressed="false">Grid</button></div></div>
<div><button type="button" class="tog" id="head" aria-pressed="true">Header row<i></i></button><button type="button" class="tog" id="zeb" aria-pressed="false">Striped rows<i></i></button></div>
<label class="clr"><input type="color" id="ac" data-val="#0f7f83"/>Accent</label>
<div class="acts two"><button type="button" class="btn sm" id="csv">Copy CSV</button><button type="button" class="btn sm" id="svg">Download SVG</button></div></div></div>
<p class="note">Click any cell and type, or paste rows straight from a spreadsheet. This is a browser demo of the idea; the plugin builds tables on your Figma canvas.</p></div>
</section>

<section class="sec" id="density">
<div class="wrap">
<div class="head"><h2><span>Same data.</span><span>Three different jobs.</span></h2><p class="lead">Padding is the only thing that changes here. It decides whether a table feels like a tool or a page.</p></div><div class="dens" id="dens"></div></div>
</section>

<section class="sec" id="craft">
<div class="wrap duo"><div>
<div class="head"><h2><span>Three habits</span><span>of tables people can read.</span></h2></div></div><dl class="list"><div><dt>Line numbers up on the right</dt><dd>Digits of the same value sit in the same column, so a bigger number looks bigger.</dd></div><div><dt>Use one divider, not four</dt><dd>Row lines or stripes guide the eye across. A full grid is for data people edit.</dd></div><div><dt>Let the header recede</dt><dd>People read it once. A light tint is enough to separate it from the data.</dd></div></dl></div>
</section>

<section class="sec" id="how">
<div class="wrap">
<div class="head"><h2>From blank frame to table</h2></div><ol class="steps"><li><b>1</b><h3>Set the size</h3><p>Choose how many rows and columns you need.</p></li><li><b>2</b><h3>Shape it</h3><p>Adjust the spacing, lines and header until it fits your design.</p></li><li><b>3</b><h3>Fill it</h3><p>Add your content and carry on designing around it.</p></li></ol></div>
</section></main>
<section class="end">
<div class="wrap"><h2><span>Your next table</span><span>is a few clicks away.</span></h2><p class="lead">Set the rows, set the columns, get back to designing.</p><a class="btn go" href="https://www.figma.com/community/plugin/1652342871553593943/tableflow" target="_blank" rel="noopener noreferrer">Open TableFlow in Figma</a></div>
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

let D=[['Route','Departs','Platform','Seats','Fare'],['Lisbon to Porto','07:30','4','112','€31.90'],['Porto to Braga','09:15','2','48','€3.55'],['Lisbon to Faro','10:02','7','205','€23.40'],['Coimbra to Aveiro','11:48','1','19','€6.10'],['Faro to Lagos','13:20','3','64','€7.70'],['Braga to Porto','15:05','5','87','€3.55']],o={pad:13,line:'row',head:true,zeb:false,ac:'#0f7f83'};
const isN=(c,d)=>(d||D).slice(1).every(r=>!r[c]||/^[€$£₹]?[\d,.\s]+%?$/.test(r[c]))&&(d||D).slice(1).some(r=>r[c]);
function html(d,o,ed){const N=d[0].map((_,c)=>isN(c,d)),cell=(t,r,c,k)=>`<${k}${N[c]?' class="num"':''}><span ${ed?`contenteditable="true" spellcheck="false" role="textbox" aria-label="Row ${r+1}, column ${c+1}" data-r="${r}" data-c="${c}"`:'style="display:block;padding:var(--pd) 14px"'}>${ESC(t)}</span></${k}>`;
return `<table><thead><tr>${d[0].map((t,c)=>cell(t,0,c,'th')).join('')}</tr></thead><tbody>${d.slice(1).map((r,i)=>`<tr>${r.map((t,c)=>cell(t,i+1,c,'td')).join('')}</tr>`).join('')}</tbody></table>`}
const look=(e,o)=>{e.className='sheet'+(o.line==='none'?' nov':o.line==='grid'?' grd':'')+(o.head?'':' noh')+(o.zeb?' zeb':'');e.style.setProperty('--pd',o.pad+'px');e.style.setProperty('--ac',o.ac)};
function draw(){const s=$('#sheet');s.innerHTML=html(D,o,1);look(s,o);$('#rn').textContent=D.length;$('#cn').textContent=D[0].length;dens()}
function dens(){$('#dens').innerHTML=[['Dense',5,'For dashboards people scan all day.'],['Regular',12,'For settings, lists and most products.'],['Roomy',22,'For pricing pages and reports.']].map(x=>`<div><div class="sheet" style="--pd:${x[1]}px">${html(D.slice(0,5).map(r=>[r[0],r[r.length>3?3:r.length-1]]),o)}</div><h3>${x[0]}</h3><p>${x[2]}</p></div>`).join('')}
$('#sheet').addEventListener('input',e=>{const t=e.target;if(t.dataset.r)D[t.dataset.r][t.dataset.c]=t.textContent});
$('#sheet').addEventListener('focusout',()=>setTimeout(dens,0));
$('#sheet').addEventListener('keydown',e=>{const t=e.target;if(e.key==='Enter'){e.preventDefault();const n=$(`[data-r="${+t.dataset.r+1}"][data-c="${t.dataset.c}"]`);n?n.focus():t.blur()}});
$('#sheet').addEventListener('paste',e=>{const t=e.target.closest('[data-r]');if(!t)return;e.preventDefault();const x=e.clipboardData.getData('text/plain').replace(/\r?\n$/,'').slice(0,20000);if(!/[\t\n]/.test(x)){document.execCommand('insertText',false,x);return}
 const R=+t.dataset.r,C=+t.dataset.c;x.split(/\r?\n/).slice(0,20-R).forEach((l,i)=>l.split('\t').slice(0,8-C).forEach((v,j)=>{while(D.length<=R+i)D.push(D[0].map(()=>''));while(D[0].length<=C+j)D.forEach(r=>r.push(''));D[R+i][C+j]=v}));draw();say('Rows pasted')});
$('#ra').onclick=()=>{if(D.length<14){D.push(D[0].map(()=>''));draw()}};$('#rl').onclick=()=>{if(D.length>2){D.pop();draw()}};
$('#ca').onclick=()=>{if(D[0].length<8){D.forEach((r,i)=>r.push(i?'':'Column '+(r.length+1)));draw()}};$('#cl').onclick=()=>{if(D[0].length>1){D.forEach(r=>r.pop());draw()}};
rng('pad',v=>v+' px',v=>{o.pad=v;look($('#sheet'),o)});seg('line',v=>{o.line=v;look($('#sheet'),o)});tog('head',v=>{o.head=v;look($('#sheet'),o)});tog('zeb',v=>{o.zeb=v;look($('#sheet'),o)});$('#ac').addEventListener('input',e=>{o.ac=e.target.value;look($('#sheet'),o)});
$('#csv').onclick=e=>copy(D.map(r=>r.map(c=>/[",\n]/.test(c)?'"'+c.replace(/"/g,'""')+'"':c).join(',')).join('\n'),e.currentTarget);
$('#svg').onclick=()=>{const x=mkc(1,1).getContext('2d');const W=D[0].map((_,c)=>Math.max(80,...D.map((r,i)=>{x.font=(i?400:650)+' 15px '+FONT;return x.measureText(r[c]).width}))+34),h=21+o.pad*2,w=W.reduce((a,b)=>a+b,0),X=W.map((_,i)=>W.slice(0,i).reduce((a,b)=>a+b,0)),mix=a=>{const n=parseInt(o.ac.slice(1),16);return '#'+[16,8,0].map(s=>Math.round(255-(255-((n>>s)&255))*a).toString(16).padStart(2,'0')).join('')};
 let s=`<svg xmlns="http://www.w3.org/2000/svg" width="${Math.ceil(w)}" height="${h*D.length}" font-family="Inter, sans-serif" font-size="15"><rect width="100%" height="100%" fill="#fff"/>`;
 D.forEach((r,i)=>{const y=i*h;s+=`<g id="Row ${i+1}">`;if(!i&&o.head)s+=`<rect y="0" width="${w}" height="${h}" fill="${mix(.13)}"/>`;if(o.zeb&&i&&i%2===0)s+=`<rect y="${y}" width="${w}" height="${h}" fill="#f2f6f6"/>`;if(o.line!=='none')s+=`<path d="M0 ${y+h-.5}H${w}" stroke="#dfe7e7"/>`;
 r.forEach((c,j)=>{const n=isN(j);s+=`<text x="${n?X[j]+W[j]-16:X[j]+16}" y="${y+h/2+5}" ${n?'text-anchor="end"':''} fill="#10292b"${!i&&o.head?' font-weight="650"':''}>${ESC(c)}</text>`;if(o.line==='grid'&&j)s+=`<path d="M${X[j]-.5} ${y}v${h}" stroke="#dfe7e7"/>`});s+='</g>'});saveSvg(s+'</svg>','table.svg')};
draw();


  return () => {};
}

const CSS = String.raw`@import url("https://fonts.googleapis.com/css2?family=Inter:wght@100..900&display=swap");
.tfl { --bg:#010404;--panel:#071112;--panel2:#0c1a1b;--line:#17302f;--line2:#2a4c4b;--ink:#fff;--mute:#a3b3b6;--dim:#74838d;--teal:#23b5b8;--aqua:#4fe0dd;--r:20px;color-scheme:dark }
.tfl * { box-sizing:border-box }
.tfl { background:var(--bg);color:var(--ink);font-family:"Inter Variable",Inter,system-ui,sans-serif;font-size:17px;line-height:1.6;-webkit-font-smoothing:antialiased;overflow-x:clip;position:relative }
:where(.tfl) :where(a) { color:inherit;text-decoration:none }
.tfl a:hover { color:var(--aqua) }
:where(.tfl) :where(button,input) { font:inherit;color:inherit }
:where(.tfl) button { cursor:pointer }
.tfl :focus-visible { outline:2px solid var(--aqua);outline-offset:3px }
:where(.tfl) :where(h1,h2,h3,p,ul,ol,dl,dd,figure) { margin:0;padding:0 }
:where(.tfl) :where(ul,ol) { list-style:none }
.tfl .wrap { width:100%;max-width:1280px;margin:0 auto;padding:0 40px }
.tfl .sky { position:absolute;inset:0 0 auto 0;height:980px;pointer-events:none;background:radial-gradient(620px 520px at 88% 12%,rgba(24,92,94,.55),transparent 70%),radial-gradient(720px 560px at 12% 46%,rgba(18,72,74,.5),transparent 70%) }
.tfl .sky:after { content:"";position:absolute;inset:0;background:linear-gradient(rgba(120,220,220,.07) 1px,transparent 1px) 0 0/70px 70px,linear-gradient(90deg,rgba(120,220,220,.07) 1px,transparent 1px) 0 0/70px 70px;-webkit-mask-image:linear-gradient(#000,transparent 85%);mask-image:linear-gradient(#000,transparent 85%) }
.tfl .btn { display:inline-flex;align-items:center;justify-content:center;gap:10px;min-height:52px;padding:0 30px;border-radius:99px;border:1px solid var(--line2);background:rgba(1,4,4,.5);font-size:16px;font-weight:600;white-space:nowrap;transition:background .15s,border-color .15s }
.tfl .btn:hover { border-color:var(--aqua);color:#fff }
.tfl .btn.go { background:var(--teal);border-color:var(--teal);color:#001314;box-shadow:0 0 34px rgba(35,181,184,.38) }
.tfl .btn.go:hover { background:var(--aqua);border-color:var(--aqua);color:#001314 }
.tfl .btn.sm { min-height:44px;padding:0 20px;font-size:15px;box-shadow:none }
.tfl .btn:disabled { opacity:.45;cursor:not-allowed }
.tfl h1 { font-size:clamp(40px,6vw,82px);line-height:1.03;letter-spacing:-.045em;font-weight:700;text-wrap:balance }
.tfl h1 span { display:block }
.tfl h1 span+span,
.tfl h2 span+span { color:var(--dim) }
.tfl h2 { font-size:clamp(30px,4vw,52px);line-height:1.08;letter-spacing:-.038em;font-weight:700;text-wrap:balance }
.tfl h2 span { display:block }
:where(.tfl) h3 { font-size:20px;line-height:1.3;letter-spacing:-.015em;font-weight:650 }
.tfl .lead { font-size:clamp(17px,1.5vw,20px);line-height:1.55;color:var(--mute);max-width:58ch;text-wrap:pretty }
.tfl .mute { color:var(--mute) }
.tfl .small { font-size:14px;line-height:1.5 }
.tfl .cta { display:flex;flex-wrap:wrap;gap:14px }
.tfl .sec { position:relative;padding:120px 0 0 }
.tfl .head { display:grid;gap:18px;margin-bottom:52px }
.tfl .panel { background:var(--panel);border:1px solid var(--line);border-radius:var(--r) }
.tfl .seg { display:flex;flex-wrap:wrap;gap:6px }
.tfl .seg button { min-height:44px;padding:0 15px;border-radius:10px;border:1px solid var(--line);background:var(--panel2);font-size:14px;font-weight:550;color:var(--mute) }
.tfl .seg button:hover { border-color:var(--line2);color:#fff }
.tfl .seg button[aria-pressed=true] { background:#0d3536;border-color:var(--teal);color:#fff }
.tfl .lab { display:block;font-size:14px;font-weight:600;margin-bottom:9px }
.tfl .row { display:flex;justify-content:space-between;align-items:baseline;gap:12px }
.tfl .row output { font-size:14px;color:var(--aqua);font-variant-numeric:tabular-nums }
.tfl .field { width:100%;min-height:52px;padding:0 18px;border-radius:12px;border:1px solid var(--line2);background:#030a0b;font-size:16px }
.tfl .field::placeholder { color:#7f9094 }
.tfl input[type=range] { -webkit-appearance:none;appearance:none;width:100%;height:32px;background:none;margin:0;display:block;cursor:pointer }
.tfl input[type=range]::-webkit-slider-runnable-track { height:4px;border-radius:4px;background:var(--line2) }
.tfl input[type=range]::-moz-range-track { height:4px;border-radius:4px;background:var(--line2) }
.tfl input[type=range]::-webkit-slider-thumb { -webkit-appearance:none;width:20px;height:20px;margin-top:-8px;border-radius:50%;background:var(--aqua);border:4px solid #06292a }
.tfl input[type=range]::-moz-range-thumb { width:13px;height:13px;border-radius:50%;background:var(--aqua);border:4px solid #06292a }
.tfl input[type=color] { width:44px;height:44px;padding:0;border:1px solid var(--line2);border-radius:10px;background:none;overflow:hidden;cursor:pointer }
.tfl input[type=color]::-webkit-color-swatch-wrapper { padding:0 }
.tfl input[type=color]::-webkit-color-swatch { border:0 }
.tfl input[type=color]::-moz-color-swatch { border:0 }
.tfl .steps { display:grid;grid-template-columns:repeat(3,minmax(0,1fr));border-top:1px solid var(--line2) }
.tfl .steps li { padding:28px 36px 0 0 }
.tfl .steps li+li { padding-left:36px;border-left:1px solid var(--line) }
.tfl .steps b { display:block;font-size:44px;line-height:1;letter-spacing:-.04em;color:var(--teal);margin-bottom:22px }
.tfl .steps p { margin-top:8px;color:var(--mute);max-width:36ch }
.tfl .end { margin-top:130px;border-top:1px solid var(--line);background:radial-gradient(760px 380px at 50% 100%,rgba(24,92,94,.6),transparent 72%) }
.tfl .end .wrap { padding-top:104px;padding-bottom:104px;display:grid;justify-items:center;text-align:center;gap:26px }
.tfl .sr { position:absolute;width:1px;height:1px;overflow:hidden;clip-path:inset(50%);white-space:nowrap }
@media (max-width:900px) {
.tfl .wrap { padding:0 20px }
.tfl .sec { padding-top:88px }
.tfl .head { margin-bottom:36px }
.tfl .steps { grid-template-columns:minmax(0,1fr);border:0 }
.tfl .steps li,
.tfl .steps li+li { border:0;border-top:1px solid var(--line2);padding:22px 0 26px;display:grid;grid-template-columns:56px 1fr;column-gap:8px }
.tfl .steps b { font-size:36px;grid-row:span 2 }
}
@media (prefers-reduced-motion:reduce) {
.tfl * { transition:none!important;animation:none!important }
}
.tfl .hero { position:relative;padding:68px 0 0 }
.tfl .top { display:grid;gap:26px;margin-bottom:48px }
.tfl .top.split { grid-template-columns:minmax(0,1.5fr) minmax(0,1fr);gap:56px;align-items:end }
.tfl .top.split .lead { margin-bottom:26px }
.tfl .top.mid { justify-items:center;text-align:center }
.tfl .top.mid .cta { justify-content:center }
.tfl .top .under { display:flex;flex-wrap:wrap;gap:24px 60px;align-items:center;justify-content:space-between }
.tfl .work { display:grid;grid-template-columns:minmax(0,1fr) 324px;overflow:hidden;box-shadow:0 0 100px rgba(20,90,92,.38) }
.tfl .work.flip { grid-template-columns:324px minmax(0,1fr) }
.tfl .stage { min-width:0;position:relative;background:#0b1213 }
.tfl .side { padding:24px;display:grid;gap:22px;align-content:start;min-width:0 }
.tfl .work>.side+.stage,
.tfl .work>.stage+.side { border-left:1px solid var(--line) }
.tfl .side .seg button { padding:0 12px }
.tfl .side .btn { padding:0 14px }
.tfl .acts { display:grid;gap:8px }
.tfl .acts.two { grid-template-columns:repeat(2,minmax(0,1fr)) }
.tfl .note { margin-top:18px;color:var(--mute);font-size:15px;max-width:84ch }
.tfl .tog { display:flex;justify-content:space-between;align-items:center;gap:14px;width:100%;min-height:44px;padding:0;border:0;background:none;font-size:14px;font-weight:600;text-align:left }
.tfl .tog i { flex:none;width:44px;height:26px;border-radius:99px;background:#1d3334;border:1px solid var(--line2);position:relative }
.tfl .tog i:after { content:"";position:absolute;left:3px;top:3px;width:18px;height:18px;border-radius:50%;background:#8fa3a6;transition:transform .15s }
.tfl .tog[aria-pressed=true] i { background:var(--teal);border-color:var(--teal) }
.tfl .tog[aria-pressed=true] i:after { transform:translateX(18px);background:#001314 }
.tfl .pick { display:flex;align-items:center;justify-content:center;min-height:48px;padding:0 14px;border-radius:12px;border:1px dashed var(--line2);font-size:14px;font-weight:600;cursor:pointer;text-align:center }
.tfl .pick:hover { border-color:var(--aqua) }
.tfl .pick:focus-within { outline:2px solid var(--aqua);outline-offset:3px }
.tfl .cols2 { display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:14px }
.tfl .clr { display:flex;align-items:center;gap:10px;font-size:14px;font-weight:600 }
.tfl .duo { display:grid;grid-template-columns:minmax(0,1fr) minmax(0,1.25fr);gap:80px;align-items:center }
.tfl .duo .head { margin:0 }
.tfl .list { border-top:1px solid var(--line2) }
.tfl .list>* { padding:22px 0;border-bottom:1px solid var(--line) }
.tfl .list p,
.tfl .list dd { color:var(--mute);margin-top:6px;max-width:58ch }
.tfl .list dt { font-size:20px;font-weight:650;letter-spacing:-.015em }
.tfl .feat { display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:44px 48px }
.tfl .feat p { color:var(--mute);margin-top:8px }
.tfl .code { margin:0;padding:22px;overflow:auto;font:13.500px/1.65 ui-monospace,SFMono-Regular,Menlo,Consolas,monospace;color:#cfe3e3;background:#030a0b;white-space:pre;tab-size:2 }
@media (max-width:1000px) {
.tfl .work,
.tfl .work.flip,
.tfl .duo,
.tfl .top.split { grid-template-columns:minmax(0,1fr) }
.tfl .duo { gap:40px }
.tfl .top.split { gap:26px }
.tfl .work>.side+.stage,
.tfl .work>.stage+.side { border-left:0;border-top:1px solid var(--line) }
.tfl .feat { grid-template-columns:repeat(2,minmax(0,1fr)) }
}
@media (max-width:900px) {
.tfl .hero { padding-top:40px }
}
@media (max-width:620px) {
.tfl .feat { grid-template-columns:minmax(0,1fr);gap:28px }
.tfl .side { padding:20px 18px }
}
.tfl .stage { background:#141a1b;padding:34px;display:grid;align-content:center;min-height:590px }
.tfl .sheet { overflow:auto;border-radius:12px;background:#fff;color:#10292b;--ac:#0f7f83 }
.tfl table { border-collapse:collapse;width:100%;font-size:15px;line-height:1.4 }
.tfl th,
.tfl td { padding:0;text-align:left;border-bottom:1px solid #dfe7e7;min-width:92px }
.tfl .nov th,
.tfl .nov td { border-bottom-color:transparent }
.tfl .grd th,
.tfl .grd td { border-right:1px solid #dfe7e7 }
.tfl th { font-weight:650;background:color-mix(in srgb,var(--ac) 13%,#fff);color:#10292b }
.tfl .noh th { background:none;font-weight:400 }
.tfl .zeb tbody tr:nth-child(even) td { background:#f2f6f6 }
.tfl .sheet [contenteditable] { display:block;padding:var(--pd,13px) 16px;outline-offset:-2px;white-space:nowrap;min-height:1.4em }
.tfl .sheet [contenteditable]:focus { outline:2px solid var(--ac);background:#e9f7f7 }
.tfl .num { text-align:right!important;font-variant-numeric:tabular-nums }
.tfl .stp { display:grid;grid-template-columns:44px 1fr 44px;align-items:center;text-align:center;border:1px solid var(--line2);border-radius:12px;font-weight:650 }
.tfl .stp button { height:44px;border:0;background:none;font-size:20px;color:var(--mute) }
.tfl .stp button:hover { color:var(--aqua) }
.tfl .dens { display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:24px;align-items:start }
.tfl .dens .sheet { pointer-events:none }
.tfl .dens table { font-size:14px }
.tfl .dens th,
.tfl .dens td { min-width:0 }
.tfl .dens p { margin-top:14px;color:var(--mute);font-size:15px }
.tfl .dens h3 { margin-top:20px }
.tfl .vs { display:grid;gap:18px }
.tfl .vs .sheet table { font-size:15px }
@media (max-width:900px) {
.tfl .dens { grid-template-columns:minmax(0,1fr) }
.tfl .stage { padding:16px;min-height:0 }
}
.tfl .hero { padding-top:144px }
.tfl #try, .tfl .sec { scroll-margin-top:96px }
@media (max-width:900px) { .tfl .hero { padding-top:112px } }
`;
