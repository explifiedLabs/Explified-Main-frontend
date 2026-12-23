import React, { useEffect, useReducer, useRef, useState } from "react";

const PLUGIN_URL =
  "https://www.figma.com/community/plugin/1603417414226147264/frameedit";

/* ------------------------------------------------------------------
   Canvas engine: the picture generator, filters, shape drawing and
   helpers are copied unchanged from the original demo page.
------------------------------------------------------------------- */
let HAS = false; // does this browser support ctx.filter? (checked on mount)
function save(blob,name){const a=document.createElement('a');a.href=URL.createObjectURL(blob);a.download=name;document.body.appendChild(a);a.click();a.remove();setTimeout(()=>URL.revokeObjectURL(a.href),4000)}
const FONT='"Inter Variable",Inter,system-ui,sans-serif';
const mkc=(w,h)=>{const c=document.createElement('canvas');c.width=w;c.height=h;return c};
function scene(){const W=1500,H=1000,c=mkc(W,H),x=c.getContext('2d');let s=7;const rnd=()=>(s=(s*16807)%2147483647)/2147483647;
 let g=x.createLinearGradient(0,0,0,640);[[0,'#16264d'],[.38,'#5a4a86'],[.66,'#d2697a'],[.86,'#f5a25f'],[1,'#fbd38a']].forEach(a=>g.addColorStop(...a));x.fillStyle=g;x.fillRect(0,0,W,640);
 g=x.createRadialGradient(520,590,10,520,590,460);g.addColorStop(0,'rgba(255,240,190,.95)');g.addColorStop(.12,'rgba(255,220,150,.55)');g.addColorStop(1,'rgba(255,190,120,0)');x.fillStyle=g;x.fillRect(0,0,W,640);
 x.fillStyle='#fff6d8';x.beginPath();x.arc(520,590,58,0,7);x.fill();
 for(let i=0;i<26;i++){const y=150+rnd()*380,w=120+rnd()*420,h=5+rnd()*15,X=rnd()*W-150,t=(y-150)/380;x.fillStyle=`rgba(${Math.round(120+130*t)},${Math.round(80+75*t)},${Math.round(140-20*t)},.4)`;x.beginPath();x.ellipse(X,y,w,h,0,0,7);x.ellipse(X+w*.3,y-h*.8,w*.5,h,0,0,7);x.fill()}
 x.fillStyle='rgba(70,52,102,.75)';x.beginPath();x.moveTo(0,640);x.lineTo(0,592);x.quadraticCurveTo(120,566,250,604);x.quadraticCurveTo(330,622,400,640);x.fill();
 g=x.createLinearGradient(0,640,0,H);[[0,'#e79a6d'],[.12,'#9c5f7c'],[.5,'#39406e'],[1,'#121c3a']].forEach(a=>g.addColorStop(...a));x.fillStyle=g;x.fillRect(0,640,W,360);
 for(let i=0;i<520;i++){const t=rnd(),y=642+t*t*350,w=(14+rnd()*90)*(.35+t);const near=rnd()<.45,X=near?520+(rnd()-.5)*(130+t*420):rnd()*W;x.fillStyle=near?`rgba(255,215,150,${.55*(1-t*.7)})`:rnd()<.5?'rgba(20,26,58,.28)':'rgba(240,160,130,.2)';x.beginPath();x.ellipse(X,y,w,1.2+t*3.4,0,0,7);x.fill()}
 const land=(pts,f)=>{x.fillStyle=f;x.beginPath();x.moveTo(W,H);pts.forEach((p,i)=>i?x.lineTo(...p):x.lineTo(...p));x.closePath();x.fill()};
 land([[W,560],[1380,548],[1240,556],[1130,574],[1060,602],[1010,650],[985,700],[930,742],[900,800],[840,836],[800,900],[700,940],[640,H]],'#241f3d');
 land([[W,600],[1330,604],[1220,640],[1160,700],[1090,760],[1060,840],[980,890],[920,H]],'#16152c');
 for(let i=0;i<70;i++){x.fillStyle='rgba(245,160,110,.35)';const t=rnd();x.fillRect(1010-t*200+rnd()*24,655+t*190,6+rnd()*26,2+rnd()*3)}
 x.fillStyle='rgba(255,226,160,.16)';x.beginPath();x.moveTo(1216,238);x.lineTo(0,90);x.lineTo(0,330);x.fill();
 g=x.createLinearGradient(1170,0,1270,0);g.addColorStop(0,'#ffe2c2');g.addColorStop(.45,'#d9a5a0');g.addColorStop(1,'#4d3f66');x.fillStyle=g;x.beginPath();x.moveTo(1184,282);x.lineTo(1250,282);x.lineTo(1272,572);x.lineTo(1162,572);x.fill();
 g=x.createLinearGradient(1170,0,1270,0);g.addColorStop(0,'#e0523f');g.addColorStop(.5,'#b23a40');g.addColorStop(1,'#4a2040');x.fillStyle=g;[[338,392],[452,508]].forEach(([a,b])=>{const e=y=>(y-282)/290*22;x.beginPath();x.moveTo(1184-e(a),a);x.lineTo(1250+e(a),a);x.lineTo(1250+e(b),b);x.lineTo(1184-e(b),b);x.fill()});
 x.fillStyle='#1d1a33';x.fillRect(1172,270,90,14);x.fillRect(1190,212,54,8);x.beginPath();x.moveTo(1186,214);x.lineTo(1217,178);x.lineTo(1248,214);x.fill();x.fillStyle='#fff0b8';x.fillRect(1194,220,46,50);x.fillStyle='#1d1a33';x.fillRect(1215,220,4,50);
 x.fillStyle='#2b2344';x.fillRect(1290,520,110,60);x.beginPath();x.moveTo(1280,524);x.lineTo(1345,482);x.lineTo(1410,524);x.fill();x.fillStyle='#ffd98c';x.fillRect(1312,540,16,20);x.fillRect(1356,540,16,20);
 x.strokeStyle='#2a2347';x.lineWidth=4;x.lineCap='round';[[760,250,1],[830,300,.7],[690,320,.6]].forEach(([a,b,k])=>{x.beginPath();x.moveTo(a-26*k,b-8*k);x.quadraticCurveTo(a-10*k,b-14*k,a,b);x.quadraticCurveTo(a+10*k,b-14*k,a+26*k,b-8*k);x.stroke()});
 const d=x.getImageData(0,0,W,H),p=d.data;for(let i=0;i<p.length;i+=4){const n=(rnd()-.5)*13;p[i]+=n;p[i+1]+=n;p[i+2]+=n}x.putImageData(d,0,0);return c}
function filt(ctx,src,sx,sy,sw,sh,dx,dy,dw,dh,f,k){k=k||1;
 if(HAS){ctx.save();ctx.filter=`blur(${f.blur*k}px) brightness(${f.brightness}%) contrast(${f.contrast}%) saturate(${f.saturation}%)`;const b=f.blur*k*2;ctx.beginPath();ctx.rect(dx,dy,dw,dh);ctx.clip();ctx.drawImage(src,sx,sy,sw,sh,dx-b,dy-b,dw+2*b,dh+2*b);ctx.restore();return}
 const q=1/(1+f.blur*k*.5),t=mkc(Math.max(1,Math.round(dw*q)),Math.max(1,Math.round(dh*q))),x=t.getContext('2d');x.drawImage(src,sx,sy,sw,sh,0,0,t.width,t.height);const d=x.getImageData(0,0,t.width,t.height),p=d.data,B=f.brightness/100,C=f.contrast/100,S=f.saturation/100;for(let i=0;i<p.length;i+=4){const a=[0,1,2].map(j=>(p[i+j]*B-128)*C+128),l=.213*a[0]+.715*a[1]+.072*a[2];for(let j=0;j<3;j++)p[i+j]=l+(a[j]-l)*S}x.putImageData(d,0,0);ctx.drawImage(t,dx,dy,dw,dh)}
function cover(iw,ih,w,h,fx,fy){const r=Math.max(w/iw,h/ih),sw=w/r,sh=h/r;return[(iw-sw)*(fx??.5),(ih-sh)*(fy??.5),sw,sh]}
const N={blur:0,brightness:100,contrast:100,saturation:100};
const isS=i=>i&&['rect','oval','tri','star'].includes(i.k);
function shape(x,it,W,H){const X=it.x*W,Y=it.y*H,s=it.s;x.fillStyle=it.c;x.beginPath();if(it.k==='rect')x.rect(X-s/2,Y-s*.33,s,s*.66);else if(it.k==='oval')x.arc(X,Y,s/2,0,7);else if(it.k==='tri'){x.moveTo(X,Y-s*.45);x.lineTo(X+s/2,Y+s*.42);x.lineTo(X-s/2,Y+s*.42)}else for(let i=0;i<10;i++){const a=i*Math.PI/5-Math.PI/2,r=i%2?s*.21:s/2;x.lineTo(X+Math.cos(a)*r,Y+Math.sin(a)*r)}x.closePath();x.fill()}
const F=[['blur','Blur',0,24,'px'],['brightness','Brightness',40,180,'%'],['contrast','Contrast',40,200,'%'],['saturation','Saturation',0,250,'%']];
const R={blur:[0,1,2.5,5,9,16],brightness:[45,70,100,125,150,175],contrast:[45,70,100,130,165,200],saturation:[0,45,100,140,190,250]};

const start = () => ({
  f: { ...N },
  crop: "3:2",
  mask: "none",
  items: [
    { k: "text", t: "Last light", x: 0.07, y: 0.2, s: 150, w: "800", c: "#fff3dc" },
  ],
});

const TOOLS = [
  [
    "image",
    "Image",
    <svg
      key="i"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.8"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      <rect x="3" y="4" width="18" height="16" rx="2" />
      <path d="M3 17l5-5 4 4 3-3 6 5" />
      <circle cx="15.5" cy="9" r="1.5" />
    </svg>,
  ],
  [
    "text",
    "Type",
    <svg
      key="t"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      aria-hidden="true"
    >
      <path d="M5 7V5h14v2M12 5v14M9 19h6" />
    </svg>,
  ],
  [
    "shape",
    "Shapes",
    <svg
      key="s"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.8"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      <rect x="3" y="11" width="10" height="10" rx="1" />
      <circle cx="16" cy="8" r="5" />
    </svg>,
  ],
  [
    "draw",
    "Draw",
    <svg
      key="d"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.8"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      <path d="M3 17c4-9 7-9 6-3s3 6 5 1 3-4 7-2" />
    </svg>,
  ],
];
const CROPS = ["3:2", "16:9", "1:1", "4:5"];
const MASKS = [
  ["none", "None"],
  ["circle", "Circle"],
  ["square", "Square"],
];
const WEIGHTS = [
  ["400", "Regular"],
  ["800", "Heavy"],
];
const SHAPES = [
  ["rect", "Rectangle"],
  ["oval", "Circle"],
  ["tri", "Triangle"],
  ["star", "Star"],
];
const JOBS = [
  ["Thumbnail", "16:9", 1280, 720],
  ["Social post", "1:1", 900, 900],
  ["Poster", "2:3", 800, 1200],
  ["Slide", "4:3", 1120, 840],
];
const KIT = [
  [
    "a",
    "Image Lab",
    "Import from your device or clipboard, crop, mask to a circle or square, and adjust blur, brightness, contrast and saturation.",
  ],
  [
    "a",
    "AI background removal",
    "Lift the subject out of a photo and keep working on it in the same panel.",
  ],
  [
    "b",
    "Typography",
    "Set headlines on top of an image without going back to the text tool.",
  ],
  ["b", "Shapes and drawing", "Add shapes, or sketch freehand over the frame."],
  ["b", "Export", "Save a high-quality file when the piece is done."],
];

export default function FrameEditLanding() {
  const cvRef = useRef(null);
  const appRef = useRef(null);
  const stripsRef = useRef(null);
  const mkRef = useRef(null);
  const fileRef = useRef(null);

  // Mutable editor state, kept outside React state like the original page.
  // React re-renders only to refresh the controls (see update()).
  const st = useRef(null);
  if (!st.current) {
    st.current = {
      S: start(),
      hist: [],
      tool: "image",
      act: 0,
      live: null,
      raf: 0,
      img: null,
      own: false,
      PIC: null,
      fresh: {},
      ui: {
        tx: "Last light",
        ts: 150,
        tc: "#fff3dc",
        sc: "#f6b04c",
        ss: 220,
        dc: "#4fe0dd",
        dw: 12,
      },
    };
  }
  const E = st.current;
  const [, force] = useReducer((n) => n + 1, 0);
  const [say, setSay] = useState("");

  function render(){const cv=cvRef.current;if(!cv||!E.img)return;const cx=cv.getContext('2d'),S=E.S,img=E.img,own=E.own;const [a,b]=S.crop.split(':').map(Number),W=a>=b?1200:Math.round(1200*a/b*.9),H=Math.round(W*b/a);if(cv.width!==W||cv.height!==H){cv.width=W;cv.height=H}const x=cx;x.clearRect(0,0,W,H);x.save();
 if(S.mask!=='none'){const m=Math.min(W,H)*.94;x.beginPath();S.mask==='circle'?x.arc(W/2,H/2,m/2,0,7):x.rect((W-m)/2,(H-m)/2,m,m);x.clip()}
 const iw=img.width,ih=img.height;filt(x,img,...cover(iw,ih,W,H,own?.5:.86),0,0,W,H,S.f,1);x.restore();
 for(const it of S.items){if(it.k==='text'){x.font=`${it.w} ${it.s}px ${FONT}`;x.letterSpacing=(-it.s*.045)+'px';x.textBaseline='middle';x.fillStyle=it.c;x.fillText(it.t,it.x*W,it.y*H);it.bw=x.measureText(it.t).width}
  else if(it.k==='line'){x.strokeStyle=x.fillStyle=it.c;x.lineWidth=it.s;x.lineCap=x.lineJoin='round';x.beginPath();const p=it.p;x.moveTo(p[0][0]*W,p[0][1]*H);if(p.length<2)x.lineTo(p[0][0]*W+.1,p[0][1]*H);for(let i=1;i<p.length;i++){const q=p[i-1],r=p[i];x.quadraticCurveTo(q[0]*W,q[1]*H,(q[0]+r[0])/2*W,(q[1]+r[1])/2*H)}x.stroke()}
  else shape(x,it,W,H)}}
function hit(p){const cv=cvRef.current,S=E.S;const W=cv.width,H=cv.height;for(let i=S.items.length-1;i>=0;i--){const t=S.items[i],dx=(p[0]-t.x)*W,dy=(p[1]-t.y)*H;if(t.k==='text'&&dx>-20&&dx<t.bw+20&&Math.abs(dy)<t.s*.6)return i;if(isS(t)&&Math.abs(dx)<t.s/2+10&&Math.abs(dy)<t.s/2+10)return i}return -1}
function drawJobs(){const PIC=E.PIC;if(!PIC||!mkRef.current)return;
 const c0=[...mkRef.current.querySelectorAll('canvas')];c0.forEach(k=>{k.width=k.width});
 const c=[...mkRef.current.querySelectorAll('canvas')].map(k=>k.getContext('2d')),tx=(x,t,X,Y,s,col,w,al)=>{x.font=`${w||800} ${s}px ${FONT}`;x.letterSpacing=(-s*.045)+'px';x.fillStyle=col;x.textAlign=al||'left';x.textBaseline='alphabetic';x.fillText(t,X,Y)};
 let x=c[0];filt(x,PIC,...cover(1500,1000,1280,720,1,.35),0,0,1280,720,{...N,contrast:122,saturation:145});x.fillStyle='#ffd23f';x.beginPath();x.moveTo(0,430);x.lineTo(760,400);x.lineTo(720,720);x.lineTo(0,720);x.fill();tx(x,'I lived in a',56,530,88,'#1a1530');tx(x,'lighthouse',56,650,132,'#1a1530',900);
 x=c[1];x.fillStyle='#f6e3cd';x.fillRect(0,0,900,900);x.save();x.beginPath();x.arc(450,400,300,0,7);x.clip();filt(x,PIC,820,60,680,680,150,100,600,600,N);x.restore();tx(x,'Open till sundown',450,820,82,'#7a2a3a',800,'center');
 x=c[2];filt(x,PIC,...cover(1500,1000,800,1200,.93),0,0,800,1200,{...N,saturation:0,contrast:135,brightness:92});x.globalCompositeOperation='multiply';x.fillStyle='#ff6a4d';x.fillRect(0,0,800,1200);x.globalCompositeOperation='source-over';tx(x,'Night',48,960,210,'#fff1df',900);tx(x,'swim',48,1150,210,'#fff1df',900);
 x=c[3];x.fillStyle='#10192f';x.fillRect(0,0,1120,840);filt(x,PIC,840,120,560,840,560,0,560,840,{...N,brightness:104});tx(x,'Coast trip',60,170,92,'#fff');['Walk the headland','Climb the tower','Stay for sunset'].forEach((t,i)=>{x.fillStyle=['#f5a25f','#d2697a','#8d7cc4'][i];x.beginPath();x.arc(80,372+i*118,18,0,7);x.fill();tx(x,t,124,386+i*118,42,'#dfe5f5',500)})}

  const draw = () => {
    if (!E.raf)
      E.raf = requestAnimationFrame(() => {
        E.raf = 0;
        render();
      });
  };
  const update = () => {
    force();
    draw();
  };
  const snap = () => {
    E.hist.push(JSON.stringify(E.S));
    if (E.hist.length > 40) E.hist.shift();
  };
  // First change of a control in a gesture saves one undo step
  const once = (id) => {
    if (E.fresh[id] !== false) {
      snap();
      E.fresh[id] = false;
    }
  };
  const T = (mk) => {
    let t = E.S.items.find((i) => i.k === "text");
    if (!t && mk) {
      t = {
        k: "text",
        t: E.ui.tx || "Text",
        x: 0.07,
        y: 0.2,
        s: +E.ui.ts,
        w: "800",
        c: E.ui.tc,
      };
      E.S.items.push(t);
    }
    return t;
  };
  const sync = () => {
    const t = T();
    if (t) {
      E.ui.tx = t.t;
      E.ui.ts = t.s;
      E.ui.tc = t.c;
    }
    update();
  };

  useEffect(() => {
    document.title = "FrameEdit for Figma, by Explified";
    let meta = document.querySelector('meta[name="description"]');
    if (!meta) {
      meta = document.createElement("meta");
      meta.name = "description";
      document.head.appendChild(meta);
    }
    meta.content =
      "Crop, filter, type on, draw over and export images without leaving Figma. FrameEdit is an image editor, type tool, shape kit and sketchpad in one plugin.";

    HAS = "filter" in CanvasRenderingContext2D.prototype;
    let dead = false;
    const PIC = scene();
    E.PIC = PIC;
    E.img = PIC;
    update();

    // Filter strips: same frame pushed from one end of each filter to the other
    const small = mkc(480, 320);
    small
      .getContext("2d")
      .drawImage(PIC, ...cover(1500, 1000, 480, 320, 0.5), 0, 0, 480, 320);
    if (stripsRef.current)
      stripsRef.current.querySelectorAll("canvas").forEach((c) =>
        filt(c.getContext("2d"), small, 195, 20, 285, 225, 0, 0, 380, 300, {
          ...N,
          [c.dataset.f]: +c.dataset.n,
        }),
      );
    drawJobs();
    if (document.fonts && document.fonts.load)
      Promise.all(
        [400, 500, 800, 900].map((w) => document.fonts.load(w + " 40px Inter")),
      )
        .then(() => {
          if (dead) return;
          drawJobs();
          draw();
        })
        .catch(() => {});

    // A control's native "change" event ends a gesture, so the next input saves a new undo step
    const app = appRef.current;
    const onChange = (e) => {
      if (e.target && e.target.id) E.fresh[e.target.id] = true;
    };
    if (app) app.addEventListener("change", onChange);
    return () => {
      dead = true;
      cancelAnimationFrame(E.raf);
      E.raf = 0;
      if (app) app.removeEventListener("change", onChange);
      document.title = "Explified";
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const { S, ui } = E;
  const text = S.items.find((i) => i.k === "text");

  const setTool = (v) => {
    E.tool = v;
    force();
  };
  const onFilter = (k, v) => {
    once("f-" + k);
    E.S.f[k] = +v;
    update();
  };
  const pick = (key, v) => {
    snap();
    E.S[key] = v;
    update();
  };
  const setWeight = (v) => {
    const t = T(1);
    snap();
    t.w = v;
    update();
  };
  const onText = (v) => {
    once("tx");
    E.ui.tx = v;
    T(1).t = v;
    update();
  };
  const onTextSize = (v) => {
    once("ts");
    E.ui.ts = +v;
    T(1).s = +v;
    update();
  };
  const onTextColor = (v) => {
    once("tc");
    E.ui.tc = v;
    T(1).c = v;
    update();
  };
  const onShapeColor = (v) => {
    once("sc");
    E.ui.sc = v;
    if (isS(E.S.items[E.act])) E.S.items[E.act].c = v;
    update();
  };
  const onShapeSize = (v) => {
    once("ss");
    E.ui.ss = +v;
    if (isS(E.S.items[E.act])) E.S.items[E.act].s = +v;
    update();
  };
  const addShape = (kind) => {
    snap();
    const n = E.S.items.filter(isS).length;
    E.S.items.push({
      k: kind,
      x: 0.3 + 0.13 * (n % 4),
      y: 0.6 - 0.08 * (n % 3),
      s: +E.ui.ss,
      c: E.ui.sc,
    });
    E.act = E.S.items.length - 1;
    update();
  };

  const at = (e) => {
    const r = cvRef.current.getBoundingClientRect();
    return [(e.clientX - r.left) / r.width, (e.clientY - r.top) / r.height];
  };
  const onDown = (e) => {
    const p = at(e);
    if (E.tool === "draw") {
      snap();
      E.live = { k: "line", p: [p], s: +E.ui.dw, c: E.ui.dc };
      E.S.items.push(E.live);
    } else {
      const i = hit(p);
      if (i < 0) return;
      snap();
      E.act = i;
      const it = E.S.items[i];
      E.live = { m: it, o: [p[0] - it.x, p[1] - it.y] };
      if (isS(it)) {
        E.ui.sc = it.c;
        E.ui.ss = it.s;
      }
    }
    cvRef.current.setPointerCapture(e.pointerId);
    e.preventDefault();
    update();
  };
  const onMove = (e) => {
    if (!E.live) return;
    const p = at(e);
    if (E.live.m) {
      E.live.m.x = p[0] - E.live.o[0];
      E.live.m.y = p[1] - E.live.o[1];
    } else E.live.p.push(p);
    draw();
  };
  const onUp = () => {
    E.live = null;
  };

  const undo = () => {
    if (E.hist.length) {
      E.S = JSON.parse(E.hist.pop());
      E.act = E.S.items.length - 1;
      sync();
    }
  };
  const reset = () => {
    E.img = E.PIC;
    E.own = false;
    E.S = start();
    E.hist = [];
    if (fileRef.current) fileRef.current.value = "";
    sync();
    setSay("Reset");
  };
  const exportPng = () => {
    render();
    cvRef.current.toBlob((b) => {
      save(b, "frameedit.png");
      setSay("PNG exported");
    }, "image/png");
  };
  const onFile = (e) => {
    const f = e.target.files && e.target.files[0];
    if (!f) return;
    const u = URL.createObjectURL(f);
    const i = new Image();
    i.onload = () => {
      const k = Math.min(1, 2400 / Math.max(i.width, i.height));
      const c = mkc(Math.round(i.width * k), Math.round(i.height * k));
      c.getContext("2d").drawImage(i, 0, 0, c.width, c.height);
      E.img = c;
      E.own = true;
      E.S.items = [];
      E.hist = [];
      URL.revokeObjectURL(u);
      sync();
    };
    i.onerror = () => setSay("That file could not be opened as an image");
    i.src = u;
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
    <div className="fe">
      <style>{CSS}</style>
      <div className="sky" aria-hidden="true" />

      <main>
        {/* HERO + LIVE EDITOR */}
        <section className="hero">
          <div className="wrap">
            <div className="top">
              <h1>
                <span>Crop, type, draw, export.</span>
                <span>Never leave the file.</span>
              </h1>
              <div>
                <p className="lead">
                  FrameEdit is an image editor, type tool, shape kit and
                  sketchpad in one Figma plugin.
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

            <div className="panel app" id="try" ref={appRef}>
              <div className="tools" role="group" aria-label="Tools">
                {TOOLS.map(([v, label, icon]) => (
                  <button
                    type="button"
                    key={v}
                    aria-pressed={E.tool === v}
                    onClick={() => setTool(v)}
                  >
                    {icon}
                    {label}
                  </button>
                ))}
              </div>

              <div className="board">
                <canvas
                  ref={cvRef}
                  width={1200}
                  height={800}
                  role="img"
                  aria-label="Editable picture of a lighthouse at dusk"
                  style={{ cursor: E.tool === "draw" ? "crosshair" : "move" }}
                  onPointerDown={onDown}
                  onPointerMove={onMove}
                  onPointerUp={onUp}
                  onPointerCancel={onUp}
                />
              </div>

              <div className="side">
                {/* IMAGE */}
                <div className="tab" hidden={E.tool !== "image"}>
                  <div>
                    {F.map((f) => (
                      <div key={f[0]}>
                        <div className="row">
                          <label htmlFor={"f-" + f[0]} className="small">
                            {f[1]}
                          </label>
                          <output>{S.f[f[0]] + " " + f[4]}</output>
                        </div>
                        <input
                          type="range"
                          id={"f-" + f[0]}
                          min={f[2]}
                          max={f[3]}
                          step="1"
                          value={S.f[f[0]]}
                          onChange={(e) => onFilter(f[0], e.target.value)}
                        />
                      </div>
                    ))}
                  </div>
                  <div>
                    <span className="lab">Crop</span>
                    <div className="seg" role="group" aria-label="Crop">
                      {CROPS.map((v) => (
                        <button
                          type="button"
                          key={v}
                          aria-pressed={S.crop === v}
                          onClick={() => pick("crop", v)}
                        >
                          {v}
                        </button>
                      ))}
                    </div>
                  </div>
                  <div>
                    <span className="lab">Mask</span>
                    <div className="seg" role="group" aria-label="Mask">
                      {MASKS.map(([v, label]) => (
                        <button
                          type="button"
                          key={v}
                          aria-pressed={S.mask === v}
                          onClick={() => pick("mask", v)}
                        >
                          {label}
                        </button>
                      ))}
                    </div>
                  </div>
                </div>

                {/* TYPE */}
                <div className="tab" hidden={E.tool !== "text"}>
                  <div>
                    <label className="lab" htmlFor="tx">
                      Words
                    </label>
                    <input
                      className="field"
                      id="tx"
                      type="text"
                      maxLength={40}
                      value={ui.tx}
                      onChange={(e) => onText(e.target.value)}
                    />
                  </div>
                  <div>
                    <div className="row">
                      <label className="lab" htmlFor="ts">
                        Size
                      </label>
                      <output>{ui.ts}</output>
                    </div>
                    <input
                      type="range"
                      id="ts"
                      min="40"
                      max="300"
                      step="2"
                      value={ui.ts}
                      onChange={(e) => onTextSize(e.target.value)}
                    />
                  </div>
                  <div>
                    <span className="lab">Weight</span>
                    <div className="seg" role="group" aria-label="Weight">
                      {WEIGHTS.map(([v, label]) => (
                        <button
                          type="button"
                          key={v}
                          aria-pressed={(text ? text.w : "800") === v}
                          onClick={() => setWeight(v)}
                        >
                          {label}
                        </button>
                      ))}
                    </div>
                  </div>
                  <div className="pair">
                    <input
                      type="color"
                      id="tc"
                      aria-label="Text color"
                      value={ui.tc}
                      onChange={(e) => onTextColor(e.target.value)}
                    />
                    Text color
                  </div>
                  <p className="small mute">
                    Drag the words on the picture to move them.
                  </p>
                </div>

                {/* SHAPES */}
                <div className="tab" hidden={E.tool !== "shape"}>
                  <div>
                    <span className="lab">Add a shape</span>
                    <div className="seg">
                      {SHAPES.map(([v, label]) => (
                        <button type="button" key={v} onClick={() => addShape(v)}>
                          {label}
                        </button>
                      ))}
                    </div>
                  </div>
                  <div className="pair">
                    <input
                      type="color"
                      id="sc"
                      aria-label="Shape color"
                      value={ui.sc}
                      onChange={(e) => onShapeColor(e.target.value)}
                    />
                    Shape color
                  </div>
                  <div>
                    <div className="row">
                      <label className="lab" htmlFor="ss">
                        Size
                      </label>
                      <output>{ui.ss}</output>
                    </div>
                    <input
                      type="range"
                      id="ss"
                      min="40"
                      max="600"
                      step="10"
                      value={ui.ss}
                      onChange={(e) => onShapeSize(e.target.value)}
                    />
                  </div>
                  <p className="small mute">
                    Drag a shape to move it. Color and size change the last one
                    you touched.
                  </p>
                </div>

                {/* DRAW */}
                <div className="tab" hidden={E.tool !== "draw"}>
                  <div className="pair">
                    <input
                      type="color"
                      id="dc"
                      aria-label="Brush color"
                      value={ui.dc}
                      onChange={(e) => {
                        E.ui.dc = e.target.value;
                        force();
                      }}
                    />
                    Brush color
                  </div>
                  <div>
                    <div className="row">
                      <label className="lab" htmlFor="dw">
                        Brush
                      </label>
                      <output>{ui.dw}</output>
                    </div>
                    <input
                      type="range"
                      id="dw"
                      min="2"
                      max="60"
                      step="1"
                      value={ui.dw}
                      onChange={(e) => {
                        E.ui.dw = +e.target.value;
                        force();
                      }}
                    />
                  </div>
                  <p className="small mute">Draw straight on the picture.</p>
                </div>

                <div className="bot">
                  <button
                    type="button"
                    className="btn sm"
                    disabled={!E.hist.length}
                    onClick={undo}
                  >
                    Undo
                  </button>
                  <button type="button" className="btn sm" onClick={reset}>
                    Reset
                  </button>
                  <button type="button" className="btn sm go" onClick={exportPng}>
                    Export PNG
                  </button>
                </div>
                <label className="up">
                  Use your own image
                  <input
                    className="sr"
                    type="file"
                    accept="image/*"
                    ref={fileRef}
                    onChange={onFile}
                  />
                </label>
              </div>
            </div>
            <p className="note">
              This is a browser demo of the core tools. Your image stays on your
              device. In Figma, FrameEdit works on your canvas and also removes
              backgrounds with AI.
            </p>
          </div>
        </section>

        {/* FILTERS */}
        <section className="sec" id="filters">
          <div className="wrap">
            <div className="head">
              <h2>
                <span>Four sliders.</span>
                <span>Most of what a photo needs.</span>
              </h2>
              <p className="lead">
                The same frame, pushed from one end of each filter to the other.
              </p>
            </div>
            <div className="strips" ref={stripsRef}>
              {F.map((f) => (
                <div className="strip" key={f[0]}>
                  <h3>{f[1]}</h3>
                  <div>
                    {R[f[0]].map((v) => (
                      <canvas
                        key={v}
                        width={380}
                        height={300}
                        data-f={f[0]}
                        data-n={v}
                        aria-hidden="true"
                      />
                    ))}
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* TOOLKIT */}
        <section className="sec" id="tools">
          <div className="wrap">
            <div className="head">
              <h2>What’s in the panel</h2>
            </div>
            <ul className="kit">
              {KIT.map(([cls, title, text]) => (
                <li className={cls} key={title}>
                  <h3>{title}</h3>
                  <p>{text}</p>
                </li>
              ))}
            </ul>
          </div>
        </section>

        {/* EXAMPLES */}
        <section className="sec" id="make">
          <div className="wrap">
            <div className="head">
              <h2>
                <span>One picture.</span>
                <span>Four jobs done.</span>
              </h2>
              <p className="lead">
                Each of these uses only a crop, a filter, some type and a shape
                or two.
              </p>
            </div>
            <div className="make" ref={mkRef}>
              {JOBS.map((j) => (
                <figure key={j[0]} style={{ flex: `${j[2] / j[3]} 1 0` }}>
                  <canvas
                    width={j[2]}
                    height={j[3]}
                    role="img"
                    aria-label={`${j[0]} made from the lighthouse picture`}
                  />
                  <figcaption>
                    {j[0]}
                    <span>{j[1]}</span>
                  </figcaption>
                </figure>
              ))}
            </div>
          </div>
        </section>
      </main>

      {/* FINAL CTA */}
      <section className="end">
        <div className="wrap">
          <h2>
            <span>One panel for the photo,</span>
            <span>the type and the scribbles.</span>
          </h2>
          <p className="lead">
            Open FrameEdit on your next thumbnail, poster or slide.
          </p>
          <a
            className="btn go"
            href={PLUGIN_URL}
            target="_blank"
            rel="noopener noreferrer"
          >
            Open FrameEdit in Figma
          </a>
        </div>
      </section>

      <div className="sr" role="status" aria-live="polite">
        {say}
      </div>
    </div>
  );
}

/* All rules are scoped under .fe so nothing leaks into other pages.
   The site Navbar/Footer come from LandingLayout, so the page has none of its own. */
const CSS = String.raw`@import url("https://fonts.googleapis.com/css2?family=Inter:wght@100..900&display=swap");
.fe {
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
.fe {
  background:var(--bg);
  color:var(--ink);
  font-family:"Inter Variable",Inter,system-ui,sans-serif;
  font-size:17px;
  line-height:1.6;
  -webkit-font-smoothing:antialiased;
  overflow-x:clip;
  position:relative;
}
:where(.fe) :where(a) {
  color:inherit;
  text-decoration:none;
}
.fe a:hover {
  color:var(--aqua);
}
:where(.fe) :where(button,input) {
  font:inherit;
  color:inherit;
}
:where(.fe) button {
  cursor:pointer;
}
.fe :focus-visible {
  outline:2px solid var(--aqua);
  outline-offset:3px;
}
:where(.fe) :where(h1,h2,h3,p,ul,ol,dl,dd,figure) {
  margin:0;
  padding:0;
}
:where(.fe) :where(ul,ol) {
  list-style:none;
}
.fe .wrap {
  width:100%;
  max-width:1280px;
  margin:0 auto;
  padding:0 40px;
}
.fe .sky {
  position:absolute;
  inset:0 0 auto 0;
  height:980px;
  pointer-events:none;
  background:radial-gradient(620px 520px at 88% 12%,rgba(24,92,94,.55),transparent 70%),radial-gradient(720px 560px at 12% 46%,rgba(18,72,74,.5),transparent 70%);
}
.fe .sky:after {
  content:"";
  position:absolute;
  inset:0;
  background:linear-gradient(rgba(120,220,220,.07) 1px,transparent 1px) 0 0/70px 70px,linear-gradient(90deg,rgba(120,220,220,.07) 1px,transparent 1px) 0 0/70px 70px;
  -webkit-mask-image:linear-gradient(#000,transparent 85%);
  mask-image:linear-gradient(#000,transparent 85%);
}
.fe .btn {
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
.fe .btn:hover {
  border-color:var(--aqua);
  color:#fff;
}
.fe .btn.go,
.fe .btn.go {
  background:var(--teal);
  border-color:var(--teal);
  color:#001314;
  box-shadow:0 0 34px rgba(35,181,184,.38);
}
.fe .btn.go:hover {
  background:var(--aqua);
  border-color:var(--aqua);
  color:#001314;
}
.fe .btn.sm {
  min-height:44px;
  padding:0 20px;
  font-size:15px;
  box-shadow:none;
}
.fe .btn:disabled {
  opacity:.45;
  cursor:not-allowed;
}
.fe h1 {
  font-size:clamp(40px,6vw,82px);
  line-height:1.03;
  letter-spacing:-.045em;
  font-weight:700;
  text-wrap:balance;
}
.fe h1 span {
  display:block;
}
.fe h1 span+span,
.fe h2 span+span {
  color:var(--dim);
}
.fe h2 {
  font-size:clamp(30px,4vw,52px);
  line-height:1.08;
  letter-spacing:-.038em;
  font-weight:700;
  text-wrap:balance;
}
.fe h2 span {
  display:block;
}
:where(.fe) h3 {
  font-size:20px;
  line-height:1.3;
  letter-spacing:-.015em;
  font-weight:650;
}
.fe .lead {
  font-size:clamp(17px,1.5vw,20px);
  line-height:1.55;
  color:var(--mute);
  max-width:58ch;
  text-wrap:pretty;
}
.fe .mute {
  color:var(--mute);
}
.fe .small {
  font-size:14px;
  line-height:1.5;
}
.fe .cta {
  display:flex;
  flex-wrap:wrap;
  gap:14px;
}
.fe .sec {
  position:relative;
  padding:120px 0 0;
}
.fe .head {
  display:grid;
  gap:18px;
  margin-bottom:52px;
}
.fe .panel {
  background:var(--panel);
  border:1px solid var(--line);
  border-radius:var(--r);
}
.fe .seg {
  display:flex;
  flex-wrap:wrap;
  gap:6px;
}
.fe .seg button {
  min-height:44px;
  padding:0 15px;
  border-radius:10px;
  border:1px solid var(--line);
  background:var(--panel2);
  font-size:14px;
  font-weight:550;
  color:var(--mute);
}
.fe .seg button:hover {
  border-color:var(--line2);
  color:#fff;
}
.fe .seg button[aria-pressed=true] {
  background:#0d3536;
  border-color:var(--teal);
  color:#fff;
}
.fe .lab {
  display:block;
  font-size:14px;
  font-weight:600;
  margin-bottom:9px;
}
.fe .row {
  display:flex;
  justify-content:space-between;
  align-items:baseline;
  gap:12px;
}
.fe .row output {
  font-size:14px;
  color:var(--aqua);
  font-variant-numeric:tabular-nums;
}
.fe .field {
  width:100%;
  min-height:52px;
  padding:0 18px;
  border-radius:12px;
  border:1px solid var(--line2);
  background:#030a0b;
  font-size:16px;
}
.fe .field::placeholder {
  color:#7f9094;
}
.fe input[type=range] {
  -webkit-appearance:none;
  appearance:none;
  width:100%;
  height:32px;
  background:none;
  margin:0;
  display:block;
  cursor:pointer;
}
.fe input[type=range]::-webkit-slider-runnable-track {
  height:4px;
  border-radius:4px;
  background:var(--line2);
}
.fe input[type=range]::-moz-range-track {
  height:4px;
  border-radius:4px;
  background:var(--line2);
}
.fe input[type=range]::-webkit-slider-thumb {
  -webkit-appearance:none;
  width:20px;
  height:20px;
  margin-top:-8px;
  border-radius:50%;
  background:var(--aqua);
  border:4px solid #06292a;
}
.fe input[type=range]::-moz-range-thumb {
  width:13px;
  height:13px;
  border-radius:50%;
  background:var(--aqua);
  border:4px solid #06292a;
}
.fe input[type=color] {
  width:44px;
  height:44px;
  padding:0;
  border:1px solid var(--line2);
  border-radius:10px;
  background:none;
  overflow:hidden;
  cursor:pointer;
}
.fe input[type=color]::-webkit-color-swatch-wrapper {
  padding:0;
}
.fe input[type=color]::-webkit-color-swatch {
  border:0;
}
.fe input[type=color]::-moz-color-swatch {
  border:0;
}
.fe .steps {
  display:grid;
  grid-template-columns:repeat(3,minmax(0,1fr));
  border-top:1px solid var(--line2);
}
.fe .steps li {
  padding:28px 36px 0 0;
}
.fe .steps li+li {
  padding-left:36px;
  border-left:1px solid var(--line);
}
.fe .steps b {
  display:block;
  font-size:44px;
  line-height:1;
  letter-spacing:-.04em;
  color:var(--teal);
  margin-bottom:22px;
}
.fe .steps p {
  margin-top:8px;
  color:var(--mute);
  max-width:36ch;
}
.fe .end {
  margin-top:130px;
  border-top:1px solid var(--line);
  background:radial-gradient(760px 380px at 50% 100%,rgba(24,92,94,.6),transparent 72%);
}
.fe .end .wrap {
  padding-top:104px;
  padding-bottom:104px;
  display:grid;
  justify-items:center;
  text-align:center;
  gap:26px;
}
.fe .sr {
  position:absolute;
  width:1px;
  height:1px;
  overflow:hidden;
  clip-path:inset(50%);
  white-space:nowrap;
}
@media (max-width:900px) {
  .fe .wrap {
    padding:0 20px;
  }
  .fe .sec {
    padding-top:88px;
  }
  .fe .head {
    margin-bottom:36px;
  }
  .fe .steps {
    grid-template-columns:minmax(0,1fr);
    border:0;
  }
  .fe .steps li,
  .fe .steps li+li {
    border:0;
    border-top:1px solid var(--line2);
    padding:22px 0 26px;
    display:grid;
    grid-template-columns:56px 1fr;
    column-gap:8px;
  }
  .fe .steps b {
    font-size:36px;
    grid-row:span 2;
  }
}
@media (prefers-reduced-motion:reduce) {
  .fe * {
    transition:none!important;
    animation:none!important;
  }
}
.fe .hero {
  position:relative;
  padding:calc(72px + 64px) 0 0;
}
.fe .hero .top {
  display:grid;
  gap:26px;
  margin-bottom:48px;
}
.fe .hero .top>div {
  display:flex;
  flex-wrap:wrap;
  gap:24px 60px;
  align-items:center;
  justify-content:space-between;
}
.fe .app {
  display:grid;
  grid-template-columns:96px minmax(0,1fr) 312px;
  overflow:hidden;
  box-shadow:0 0 110px rgba(20,90,92,.42);
}
.fe .tools {
  border-right:1px solid var(--line);
  padding:14px 10px;
  display:grid;
  gap:6px;
  align-content:start;
}
.fe .tools button {
  min-height:66px;
  border:1px solid transparent;
  border-radius:12px;
  background:none;
  display:grid;
  justify-items:center;
  align-content:center;
  gap:6px;
  font-size:13px;
  font-weight:550;
  color:var(--mute);
  padding:0;
}
.fe .tools button:hover {
  color:#fff;
  background:var(--panel2);
}
.fe .tools button[aria-pressed=true] {
  background:#0d3536;
  border-color:var(--teal);
  color:#fff;
}
.fe .tools svg {
  width:22px;
  height:22px;
}
.fe .board {
  background:#15191a;
  display:grid;
  place-items:center;
  padding:30px;
  height:656px;
  min-width:0;
  min-height:0;
}
.fe .board canvas {
  max-width:100%;
  max-height:560px;
  display:block;
  touch-action:none;
  background:repeating-conic-gradient(#2a3031 0 25%,#202526 0 50%) 0 0/20px 20px;
}
.fe .side {
  border-left:1px solid var(--line);
  padding:22px;
  display:flex;
  flex-direction:column;
  gap:22px;
  height:656px;
  overflow:auto;
}
.fe .tab {
  display:grid;
  gap:20px;
}
.fe .tab[hidden] {
  display:none;
}
.fe .side .seg button {
  padding:0 12px;
}
.fe .side .field {
  min-height:48px;
  font-size:15px;
}
.fe .pair {
  display:flex;
  gap:10px;
  align-items:center;
  font-size:14px;
  color:var(--mute);
}
.fe .bot {
  margin-top:auto;
  display:grid;
  grid-template-columns:repeat(2,minmax(0,1fr));
  gap:8px;
}
.fe .bot .btn.go {
  grid-column:1/-1;
  box-shadow:none;
}
.fe .bot .btn {
  padding:0 10px;
}
.fe .up {
  display:flex;
  align-items:center;
  justify-content:center;
  min-height:48px;
  border-radius:12px;
  border:1px dashed var(--line2);
  font-size:14px;
  font-weight:550;
  cursor:pointer;
}
.fe .up:hover {
  border-color:var(--aqua);
}
.fe .up:focus-within {
  outline:2px solid var(--aqua);
  outline-offset:3px;
}
.fe .note {
  margin-top:18px;
  font-size:15px;
  color:var(--mute);
  max-width:80ch;
}
.fe .strips {
  display:grid;
  gap:4px;
}
.fe .strip {
  display:grid;
  grid-template-columns:150px minmax(0,1fr);
  align-items:center;
  gap:24px;
}
.fe .strip>div {
  display:grid;
  grid-template-columns:repeat(6,minmax(0,1fr));
  gap:4px;
}
.fe .strip canvas {
  width:100%;
  display:block;
}
.fe .kit {
  display:grid;
  grid-template-columns:repeat(12,minmax(0,1fr));
  border-top:1px solid var(--line2);
}
.fe .kit li {
  padding:36px 36px 40px 0;
}
.fe .kit li p {
  color:var(--mute);
  margin-top:10px;
  max-width:46ch;
}
.fe .kit h3 {
  font-size:26px;
  letter-spacing:-.03em;
}
.fe .kit .a {
  grid-column:span 6;
}
.fe .kit .b {
  grid-column:span 4;
  border-top:1px solid var(--line);
}
.fe .kit .a+.a,
.fe .kit .b+.b {
  padding-left:36px;
  border-left:1px solid var(--line);
}
.fe .make {
  display:flex;
  gap:24px;
  align-items:flex-end;
}
.fe .make figure {
  min-width:0;
}
.fe .make canvas {
  width:100%;
  display:block;
  border-radius:4px;
}
.fe .make figcaption {
  margin-top:14px;
  font-weight:600;
  font-size:15px;
}
.fe .make figcaption span {
  display:block;
  color:var(--mute);
  font-weight:400;
}
@media (max-width:1100px) {
  .fe .app {
    grid-template-columns:minmax(0,1fr);
  }
  .fe .tools {
    border-right:0;
    border-bottom:1px solid var(--line);
    grid-template-columns:repeat(4,minmax(0,1fr));
  }
  .fe .board {
    height:auto;
    padding:20px;
  }
  .fe .side {
    border-left:0;
    border-top:1px solid var(--line);
    height:auto;
  }
}
@media (max-width:900px) {
  .fe .hero {
    padding-top:calc(72px + 36px);
  }
  .fe .kit .a,
  .fe .kit .b,
  .fe .kit .a+.a,
  .fe .kit .b+.b {
    grid-column:1/-1;
    border:0;
    border-bottom:1px solid var(--line);
    padding:26px 0;
  }
  .fe .make {
    display:grid;
    grid-template-columns:repeat(2,minmax(0,1fr));
    align-items:end;
  }
  .fe .strip {
    grid-template-columns:minmax(0,1fr);
    gap:8px;
    margin-bottom:18px;
  }
  .fe .board {
    padding:12px;
  }
}

.fe .sec, .fe .end, .fe .hero { scroll-margin-top: 72px; }
`;
