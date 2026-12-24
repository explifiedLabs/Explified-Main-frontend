import React, { useEffect, useRef } from "react";

/* Ported from gif-export.html. The markup and demo script are the original ones;
   all CSS is scoped under .gfx. Navbar and Footer come from LandingLayout. */
export default function GifExportLanding() {
  const host = useRef(null);

  useEffect(() => {
    document.title = 'GIF-Export for Figma, by Explified';
    let meta = document.querySelector('meta[name="description"]');
    if (!meta) {
      meta = document.createElement("meta");
      meta.name = "description";
      document.head.appendChild(meta);
    }
    meta.content = 'Turn selected Figma frames and animations into shareable GIFs for social posts, product demos and feature previews.';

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
    <div className="gfx">
      <style>{CSS}</style>
      <div ref={host} />
    </div>
  );
}

const MARKUP = String.raw`<div class="sky" aria-hidden="true"></div>
<main>
<section class="hero">
<div class="wrap"><div class="top mid"><h1><span>Six frames in.</span><span>One GIF out.</span></h1><p class="lead">GIF-Export turns the frames and animations you select in Figma into a GIF you can drop into a post, a ticket or a changelog.</p><div class="cta"><a class="btn go" href="https://www.figma.com/community/plugin/1661407881483454472/gif-export" target="_blank" rel="noopener noreferrer">Open in Figma</a><a class="btn" href="#try">Try it here</a></div></div>

<div class="panel work" id="try"><div class="stage"><canvas id="pv" width="640" height="400" role="img" aria-label="Animated preview"></canvas></div><div class="side"><div><span class="lab">Sample</span><div class="seg" id="an" role="group" aria-label="Sample"><button type="button" data-v="0" aria-pressed="true">Toggle</button><button type="button" data-v="1" aria-pressed="false">Loader</button><button type="button" data-v="2" aria-pressed="false">Chart</button></div></div><div><div class="row"><label class="lab" for="dl">Time per frame</label><output id="dl-o"></output></div><input type="range" id="dl" min="40" max="600" step="20" data-val="140"/></div><div><span class="lab">Width</span><div class="seg" id="wd" role="group" aria-label="Width"><button type="button" data-v="320" aria-pressed="false">320</button><button type="button" data-v="480" aria-pressed="true">480</button><button type="button" data-v="640" aria-pressed="false">640</button></div></div><div><button type="button" class="tog" id="lp" aria-pressed="true">Loop forever<i></i></button><button type="button" class="tog" id="pp" aria-pressed="true">Play back and forth<i></i></button></div><label class="pick">Use your own images<input class="sr" type="file" id="file" accept="image/*" multiple="multiple"/></label><button type="button" class="btn go" id="mk">Make the GIF</button><div class="res" id="res" role="status">Your GIF will show up here.</div></div><div class="film" id="film" role="group" aria-label="Frames"></div></div>
<p class="note">Click a frame to leave it out. This demo encodes a real GIF in your browser and uploads nothing; the plugin works from your Figma selection.</p></div>
</section>

<section class="sec" id="timing">
<div class="wrap">
<div class="head"><h2><span>Same frames.</span><span>Timing does the acting.</span></h2></div><div class="sp" id="sp"></div></div>
</section>

<section class="sec" id="uses">
<div class="wrap">
<div class="head"><h2>Plays where a prototype link won’t</h2></div><div class="us" id="us"></div></div>
</section>

<section class="sec" id="how">
<div class="wrap">
<div class="head"><h2>Frames to GIF</h2></div><ol class="steps"><li><b>1</b><h3>Select</h3><p>Choose the frames or animation you want to show.</p></li><li><b>2</b><h3>Export</h3><p>Run GIF-Export and it builds the GIF.</p></li><li><b>3</b><h3>Share</h3><p>Post it, paste it or attach it.</p></li></ol></div>
</section></main>
<section class="end">
<div class="wrap"><h2><span>Some things</span><span>need to move to make sense.</span></h2><p class="lead">Select the frames, export the GIF, paste it anywhere.</p><a class="btn go" href="https://www.figma.com/community/plugin/1661407881483454472/gif-export" target="_blank" rel="noopener noreferrer">Open GIF-Export in Figma</a></div>
</section><div id="say" class="sr" role="status" aria-live="polite"></div>`;

/* The original page script, limited to elements inside root */
function runDemo(root) {
let raf = 0;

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

const gifenc=(()=>{const exports={},module={exports};var __defProp = Object.defineProperty;
var __markAsModule = (target) => __defProp(target, "__esModule", {value: true});
var __export = (target, all) => {
  for (var name in all)
    __defProp(target, name, {get: all[name], enumerable: true});
};

// src/index.js
__markAsModule(exports);
__export(exports, {
  GIFEncoder: () => GIFEncoder,
  applyPalette: () => applyPalette,
  default: () => src_default,
  nearestColor: () => nearestColor,
  nearestColorIndex: () => nearestColorIndex,
  nearestColorIndexWithDistance: () => nearestColorIndexWithDistance,
  prequantize: () => prequantize,
  quantize: () => quantize,
  snapColorsToPalette: () => snapColorsToPalette
});

// src/constants.js
var constants_default = {
  signature: "GIF",
  version: "89a",
  trailer: 59,
  extensionIntroducer: 33,
  applicationExtensionLabel: 255,
  graphicControlExtensionLabel: 249,
  imageSeparator: 44,
  signatureSize: 3,
  versionSize: 3,
  globalColorTableFlagMask: 128,
  colorResolutionMask: 112,
  sortFlagMask: 8,
  globalColorTableSizeMask: 7,
  applicationIdentifierSize: 8,
  applicationAuthCodeSize: 3,
  disposalMethodMask: 28,
  userInputFlagMask: 2,
  transparentColorFlagMask: 1,
  localColorTableFlagMask: 128,
  interlaceFlagMask: 64,
  idSortFlagMask: 32,
  localColorTableSizeMask: 7
};

// src/stream.js
function createStream(initialCapacity = 256) {
  let cursor = 0;
  let contents = new Uint8Array(initialCapacity);
  return {
    get buffer() {
      return contents.buffer;
    },
    reset() {
      cursor = 0;
    },
    bytesView() {
      return contents.subarray(0, cursor);
    },
    bytes() {
      return contents.slice(0, cursor);
    },
    writeByte(byte) {
      expand(cursor + 1);
      contents[cursor] = byte;
      cursor++;
    },
    writeBytes(data, offset = 0, byteLength = data.length) {
      expand(cursor + byteLength);
      for (let i = 0; i < byteLength; i++) {
        contents[cursor++] = data[i + offset];
      }
    },
    writeBytesView(data, offset = 0, byteLength = data.byteLength) {
      expand(cursor + byteLength);
      contents.set(data.subarray(offset, offset + byteLength), cursor);
      cursor += byteLength;
    }
  };
  function expand(newCapacity) {
    var prevCapacity = contents.length;
    if (prevCapacity >= newCapacity)
      return;
    var CAPACITY_DOUBLING_MAX = 1024 * 1024;
    newCapacity = Math.max(newCapacity, prevCapacity * (prevCapacity < CAPACITY_DOUBLING_MAX ? 2 : 1.125) >>> 0);
    if (prevCapacity != 0)
      newCapacity = Math.max(newCapacity, 256);
    const oldContents = contents;
    contents = new Uint8Array(newCapacity);
    if (cursor > 0)
      contents.set(oldContents.subarray(0, cursor), 0);
  }
}

// src/lzwEncode.js
var BITS = 12;
var DEFAULT_HSIZE = 5003;
var MASKS = [
  0,
  1,
  3,
  7,
  15,
  31,
  63,
  127,
  255,
  511,
  1023,
  2047,
  4095,
  8191,
  16383,
  32767,
  65535
];
function lzwEncode(width, height, pixels, colorDepth, outStream = createStream(512), accum = new Uint8Array(256), htab = new Int32Array(DEFAULT_HSIZE), codetab = new Int32Array(DEFAULT_HSIZE)) {
  const hsize = htab.length;
  const initCodeSize = Math.max(2, colorDepth);
  accum.fill(0);
  codetab.fill(0);
  htab.fill(-1);
  let cur_accum = 0;
  let cur_bits = 0;
  const init_bits = initCodeSize + 1;
  const g_init_bits = init_bits;
  let clear_flg = false;
  let n_bits = g_init_bits;
  let maxcode = (1 << n_bits) - 1;
  const ClearCode = 1 << init_bits - 1;
  const EOFCode = ClearCode + 1;
  let free_ent = ClearCode + 2;
  let a_count = 0;
  let ent = pixels[0];
  let hshift = 0;
  for (let fcode = hsize; fcode < 65536; fcode *= 2) {
    ++hshift;
  }
  hshift = 8 - hshift;
  outStream.writeByte(initCodeSize);
  output(ClearCode);
  const length = pixels.length;
  for (let idx = 1; idx < length; idx++) {
    next_block: {
      const c = pixels[idx];
      const fcode = (c << BITS) + ent;
      let i = c << hshift ^ ent;
      if (htab[i] === fcode) {
        ent = codetab[i];
        break next_block;
      }
      const disp = i === 0 ? 1 : hsize - i;
      while (htab[i] >= 0) {
        i -= disp;
        if (i < 0)
          i += hsize;
        if (htab[i] === fcode) {
          ent = codetab[i];
          break next_block;
        }
      }
      output(ent);
      ent = c;
      if (free_ent < 1 << BITS) {
        codetab[i] = free_ent++;
        htab[i] = fcode;
      } else {
        htab.fill(-1);
        free_ent = ClearCode + 2;
        clear_flg = true;
        output(ClearCode);
      }
    }
  }
  output(ent);
  output(EOFCode);
  outStream.writeByte(0);
  return outStream.bytesView();
  function output(code) {
    cur_accum &= MASKS[cur_bits];
    if (cur_bits > 0)
      cur_accum |= code << cur_bits;
    else
      cur_accum = code;
    cur_bits += n_bits;
    while (cur_bits >= 8) {
      accum[a_count++] = cur_accum & 255;
      if (a_count >= 254) {
        outStream.writeByte(a_count);
        outStream.writeBytesView(accum, 0, a_count);
        a_count = 0;
      }
      cur_accum >>= 8;
      cur_bits -= 8;
    }
    if (free_ent > maxcode || clear_flg) {
      if (clear_flg) {
        n_bits = g_init_bits;
        maxcode = (1 << n_bits) - 1;
        clear_flg = false;
      } else {
        ++n_bits;
        maxcode = n_bits === BITS ? 1 << n_bits : (1 << n_bits) - 1;
      }
    }
    if (code == EOFCode) {
      while (cur_bits > 0) {
        accum[a_count++] = cur_accum & 255;
        if (a_count >= 254) {
          outStream.writeByte(a_count);
          outStream.writeBytesView(accum, 0, a_count);
          a_count = 0;
        }
        cur_accum >>= 8;
        cur_bits -= 8;
      }
      if (a_count > 0) {
        outStream.writeByte(a_count);
        outStream.writeBytesView(accum, 0, a_count);
        a_count = 0;
      }
    }
  }
}
var lzwEncode_default = lzwEncode;

// src/rgb-packing.js
function rgb888_to_rgb565(r, g, b) {
  return r << 8 & 63488 | g << 2 & 992 | b >> 3;
}
function rgba8888_to_rgba4444(r, g, b, a) {
  return r >> 4 | g & 240 | (b & 240) << 4 | (a & 240) << 8;
}
function rgb888_to_rgb444(r, g, b) {
  return r >> 4 << 8 | g & 240 | b >> 4;
}

// src/pnnquant2.js
function clamp(value, min, max) {
  return value < min ? min : value > max ? max : value;
}
function sqr(value) {
  return value * value;
}
function find_nn(bins, idx, hasAlpha) {
  var nn = 0;
  var err = 1e100;
  const bin1 = bins[idx];
  const n1 = bin1.cnt;
  const wa = bin1.ac;
  const wr = bin1.rc;
  const wg = bin1.gc;
  const wb = bin1.bc;
  for (var i = bin1.fw; i != 0; i = bins[i].fw) {
    const bin = bins[i];
    const n2 = bin.cnt;
    const nerr2 = n1 * n2 / (n1 + n2);
    if (nerr2 >= err)
      continue;
    var nerr = 0;
    if (hasAlpha) {
      nerr += nerr2 * sqr(bin.ac - wa);
      if (nerr >= err)
        continue;
    }
    nerr += nerr2 * sqr(bin.rc - wr);
    if (nerr >= err)
      continue;
    nerr += nerr2 * sqr(bin.gc - wg);
    if (nerr >= err)
      continue;
    nerr += nerr2 * sqr(bin.bc - wb);
    if (nerr >= err)
      continue;
    err = nerr;
    nn = i;
  }
  bin1.err = err;
  bin1.nn = nn;
}
function create_bin() {
  return {
    ac: 0,
    rc: 0,
    gc: 0,
    bc: 0,
    cnt: 0,
    nn: 0,
    fw: 0,
    bk: 0,
    tm: 0,
    mtm: 0,
    err: 0
  };
}
function create_bin_list(data, format) {
  const bincount = format === "rgb444" ? 4096 : 65536;
  const bins = new Array(bincount);
  const size = data.length;
  if (format === "rgba4444") {
    for (let i = 0; i < size; ++i) {
      const color = data[i];
      const a = color >> 24 & 255;
      const b = color >> 16 & 255;
      const g = color >> 8 & 255;
      const r = color & 255;
      const index = rgba8888_to_rgba4444(r, g, b, a);
      let bin = index in bins ? bins[index] : bins[index] = create_bin();
      bin.rc += r;
      bin.gc += g;
      bin.bc += b;
      bin.ac += a;
      bin.cnt++;
    }
  } else if (format === "rgb444") {
    for (let i = 0; i < size; ++i) {
      const color = data[i];
      const b = color >> 16 & 255;
      const g = color >> 8 & 255;
      const r = color & 255;
      const index = rgb888_to_rgb444(r, g, b);
      let bin = index in bins ? bins[index] : bins[index] = create_bin();
      bin.rc += r;
      bin.gc += g;
      bin.bc += b;
      bin.cnt++;
    }
  } else {
    for (let i = 0; i < size; ++i) {
      const color = data[i];
      const b = color >> 16 & 255;
      const g = color >> 8 & 255;
      const r = color & 255;
      const index = rgb888_to_rgb565(r, g, b);
      let bin = index in bins ? bins[index] : bins[index] = create_bin();
      bin.rc += r;
      bin.gc += g;
      bin.bc += b;
      bin.cnt++;
    }
  }
  return bins;
}
function quantize(rgba, maxColors, opts = {}) {
  const {
    format = "rgb565",
    clearAlpha = true,
    clearAlphaColor = 0,
    clearAlphaThreshold = 0,
    oneBitAlpha = false
  } = opts;
  if (!rgba || !rgba.buffer) {
    throw new Error("quantize() expected RGBA Uint8Array data");
  }
  if (!(rgba instanceof Uint8Array) && !(rgba instanceof Uint8ClampedArray)) {
    throw new Error("quantize() expected RGBA Uint8Array data");
  }
  const data = new Uint32Array(rgba.buffer);
  let useSqrt = opts.useSqrt !== false;
  const hasAlpha = format === "rgba4444";
  const bins = create_bin_list(data, format);
  const bincount = bins.length;
  const bincountMinusOne = bincount - 1;
  const heap = new Uint32Array(bincount + 1);
  var maxbins = 0;
  for (var i = 0; i < bincount; ++i) {
    const bin = bins[i];
    if (bin != null) {
      var d = 1 / bin.cnt;
      if (hasAlpha)
        bin.ac *= d;
      bin.rc *= d;
      bin.gc *= d;
      bin.bc *= d;
      bins[maxbins++] = bin;
    }
  }
  if (sqr(maxColors) / maxbins < 0.022) {
    useSqrt = false;
  }
  var i = 0;
  for (; i < maxbins - 1; ++i) {
    bins[i].fw = i + 1;
    bins[i + 1].bk = i;
    if (useSqrt)
      bins[i].cnt = Math.sqrt(bins[i].cnt);
  }
  if (useSqrt)
    bins[i].cnt = Math.sqrt(bins[i].cnt);
  var h, l, l2;
  for (i = 0; i < maxbins; ++i) {
    find_nn(bins, i, false);
    var err = bins[i].err;
    for (l = ++heap[0]; l > 1; l = l2) {
      l2 = l >> 1;
      if (bins[h = heap[l2]].err <= err)
        break;
      heap[l] = h;
    }
    heap[l] = i;
  }
  var extbins = maxbins - maxColors;
  for (i = 0; i < extbins; ) {
    var tb;
    for (; ; ) {
      var b1 = heap[1];
      tb = bins[b1];
      if (tb.tm >= tb.mtm && bins[tb.nn].mtm <= tb.tm)
        break;
      if (tb.mtm == bincountMinusOne)
        b1 = heap[1] = heap[heap[0]--];
      else {
        find_nn(bins, b1, false);
        tb.tm = i;
      }
      var err = bins[b1].err;
      for (l = 1; (l2 = l + l) <= heap[0]; l = l2) {
        if (l2 < heap[0] && bins[heap[l2]].err > bins[heap[l2 + 1]].err)
          l2++;
        if (err <= bins[h = heap[l2]].err)
          break;
        heap[l] = h;
      }
      heap[l] = b1;
    }
    var nb = bins[tb.nn];
    var n1 = tb.cnt;
    var n2 = nb.cnt;
    var d = 1 / (n1 + n2);
    if (hasAlpha)
      tb.ac = d * (n1 * tb.ac + n2 * nb.ac);
    tb.rc = d * (n1 * tb.rc + n2 * nb.rc);
    tb.gc = d * (n1 * tb.gc + n2 * nb.gc);
    tb.bc = d * (n1 * tb.bc + n2 * nb.bc);
    tb.cnt += nb.cnt;
    tb.mtm = ++i;
    bins[nb.bk].fw = nb.fw;
    bins[nb.fw].bk = nb.bk;
    nb.mtm = bincountMinusOne;
  }
  let palette = [];
  var k = 0;
  for (i = 0; ; ++k) {
    let r = clamp(Math.round(bins[i].rc), 0, 255);
    let g = clamp(Math.round(bins[i].gc), 0, 255);
    let b = clamp(Math.round(bins[i].bc), 0, 255);
    let a = 255;
    if (hasAlpha) {
      a = clamp(Math.round(bins[i].ac), 0, 255);
      if (oneBitAlpha) {
        const threshold = typeof oneBitAlpha === "number" ? oneBitAlpha : 127;
        a = a <= threshold ? 0 : 255;
      }
      if (clearAlpha && a <= clearAlphaThreshold) {
        r = g = b = clearAlphaColor;
        a = 0;
      }
    }
    const color = hasAlpha ? [r, g, b, a] : [r, g, b];
    const exists = existsInPalette(palette, color);
    if (!exists)
      palette.push(color);
    if ((i = bins[i].fw) == 0)
      break;
  }
  return palette;
}
function existsInPalette(palette, color) {
  for (let i = 0; i < palette.length; i++) {
    const p = palette[i];
    let matchesRGB = p[0] === color[0] && p[1] === color[1] && p[2] === color[2];
    let matchesAlpha = p.length >= 4 && color.length >= 4 ? p[3] === color[3] : true;
    if (matchesRGB && matchesAlpha)
      return true;
  }
  return false;
}

// src/color.js
function euclideanDistanceSquared(a, b) {
  var sum = 0;
  var n;
  for (n = 0; n < a.length; n++) {
    const dx = a[n] - b[n];
    sum += dx * dx;
  }
  return sum;
}

// src/palettize.js
function roundStep(byte, step) {
  return step > 1 ? Math.round(byte / step) * step : byte;
}
function prequantize(rgba, {roundRGB = 5, roundAlpha = 10, oneBitAlpha = null} = {}) {
  const data = new Uint32Array(rgba.buffer);
  for (let i = 0; i < data.length; i++) {
    const color = data[i];
    let a = color >> 24 & 255;
    let b = color >> 16 & 255;
    let g = color >> 8 & 255;
    let r = color & 255;
    a = roundStep(a, roundAlpha);
    if (oneBitAlpha) {
      const threshold = typeof oneBitAlpha === "number" ? oneBitAlpha : 127;
      a = a <= threshold ? 0 : 255;
    }
    r = roundStep(r, roundRGB);
    g = roundStep(g, roundRGB);
    b = roundStep(b, roundRGB);
    data[i] = a << 24 | b << 16 | g << 8 | r << 0;
  }
}
function applyPalette(rgba, palette, format = "rgb565") {
  if (!rgba || !rgba.buffer) {
    throw new Error("quantize() expected RGBA Uint8Array data");
  }
  if (!(rgba instanceof Uint8Array) && !(rgba instanceof Uint8ClampedArray)) {
    throw new Error("quantize() expected RGBA Uint8Array data");
  }
  if (palette.length > 256) {
    throw new Error("applyPalette() only works with 256 colors or less");
  }
  const data = new Uint32Array(rgba.buffer);
  const length = data.length;
  const bincount = format === "rgb444" ? 4096 : 65536;
  const index = new Uint8Array(length);
  const cache = new Array(bincount);
  const hasAlpha = format === "rgba4444";
  if (format === "rgba4444") {
    for (let i = 0; i < length; i++) {
      const color = data[i];
      const a = color >> 24 & 255;
      const b = color >> 16 & 255;
      const g = color >> 8 & 255;
      const r = color & 255;
      const key = rgba8888_to_rgba4444(r, g, b, a);
      const idx = key in cache ? cache[key] : cache[key] = nearestColorIndexRGBA(r, g, b, a, palette);
      index[i] = idx;
    }
  } else {
    const rgb888_to_key = format === "rgb444" ? rgb888_to_rgb444 : rgb888_to_rgb565;
    for (let i = 0; i < length; i++) {
      const color = data[i];
      const b = color >> 16 & 255;
      const g = color >> 8 & 255;
      const r = color & 255;
      const key = rgb888_to_key(r, g, b);
      const idx = key in cache ? cache[key] : cache[key] = nearestColorIndexRGB(r, g, b, palette);
      index[i] = idx;
    }
  }
  return index;
}
function nearestColorIndexRGBA(r, g, b, a, palette) {
  let k = 0;
  let mindist = 1e100;
  for (let i = 0; i < palette.length; i++) {
    const px2 = palette[i];
    const a2 = px2[3];
    let curdist = sqr2(a2 - a);
    if (curdist > mindist)
      continue;
    const r2 = px2[0];
    curdist += sqr2(r2 - r);
    if (curdist > mindist)
      continue;
    const g2 = px2[1];
    curdist += sqr2(g2 - g);
    if (curdist > mindist)
      continue;
    const b2 = px2[2];
    curdist += sqr2(b2 - b);
    if (curdist > mindist)
      continue;
    mindist = curdist;
    k = i;
  }
  return k;
}
function nearestColorIndexRGB(r, g, b, palette) {
  let k = 0;
  let mindist = 1e100;
  for (let i = 0; i < palette.length; i++) {
    const px2 = palette[i];
    const r2 = px2[0];
    let curdist = sqr2(r2 - r);
    if (curdist > mindist)
      continue;
    const g2 = px2[1];
    curdist += sqr2(g2 - g);
    if (curdist > mindist)
      continue;
    const b2 = px2[2];
    curdist += sqr2(b2 - b);
    if (curdist > mindist)
      continue;
    mindist = curdist;
    k = i;
  }
  return k;
}
function snapColorsToPalette(palette, knownColors, threshold = 5) {
  if (!palette.length || !knownColors.length)
    return;
  const paletteRGB = palette.map((p) => p.slice(0, 3));
  const thresholdSq = threshold * threshold;
  const dim = palette[0].length;
  for (let i = 0; i < knownColors.length; i++) {
    let color = knownColors[i];
    if (color.length < dim) {
      color = [color[0], color[1], color[2], 255];
    } else if (color.length > dim) {
      color = color.slice(0, 3);
    } else {
      color = color.slice();
    }
    const r = nearestColorIndexWithDistance(paletteRGB, color.slice(0, 3), euclideanDistanceSquared);
    const idx = r[0];
    const distanceSq = r[1];
    if (distanceSq > 0 && distanceSq <= thresholdSq) {
      palette[idx] = color;
    }
  }
}
function sqr2(a) {
  return a * a;
}
function nearestColorIndex(colors, pixel, distanceFn = euclideanDistanceSquared) {
  let minDist = Infinity;
  let minDistIndex = -1;
  for (let j = 0; j < colors.length; j++) {
    const paletteColor = colors[j];
    const dist = distanceFn(pixel, paletteColor);
    if (dist < minDist) {
      minDist = dist;
      minDistIndex = j;
    }
  }
  return minDistIndex;
}
function nearestColorIndexWithDistance(colors, pixel, distanceFn = euclideanDistanceSquared) {
  let minDist = Infinity;
  let minDistIndex = -1;
  for (let j = 0; j < colors.length; j++) {
    const paletteColor = colors[j];
    const dist = distanceFn(pixel, paletteColor);
    if (dist < minDist) {
      minDist = dist;
      minDistIndex = j;
    }
  }
  return [minDistIndex, minDist];
}
function nearestColor(colors, pixel, distanceFn = euclideanDistanceSquared) {
  return colors[nearestColorIndex(colors, pixel, distanceFn)];
}

// src/index.js
function GIFEncoder(opt = {}) {
  const {initialCapacity = 4096, auto = true} = opt;
  const stream = createStream(initialCapacity);
  const HSIZE = 5003;
  const accum = new Uint8Array(256);
  const htab = new Int32Array(HSIZE);
  const codetab = new Int32Array(HSIZE);
  let hasInit = false;
  return {
    reset() {
      stream.reset();
      hasInit = false;
    },
    finish() {
      stream.writeByte(constants_default.trailer);
    },
    bytes() {
      return stream.bytes();
    },
    bytesView() {
      return stream.bytesView();
    },
    get buffer() {
      return stream.buffer;
    },
    get stream() {
      return stream;
    },
    writeHeader,
    writeFrame(index, width, height, opts = {}) {
      const {
        transparent = false,
        transparentIndex = 0,
        delay = 0,
        palette = null,
        repeat = 0,
        colorDepth = 8,
        dispose = -1
      } = opts;
      let first = false;
      if (auto) {
        if (!hasInit) {
          first = true;
          writeHeader();
          hasInit = true;
        }
      } else {
        first = Boolean(opts.first);
      }
      width = Math.max(0, Math.floor(width));
      height = Math.max(0, Math.floor(height));
      if (first) {
        if (!palette) {
          throw new Error("First frame must include a { palette } option");
        }
        encodeLogicalScreenDescriptor(stream, width, height, palette, colorDepth);
        encodeColorTable(stream, palette);
        if (repeat >= 0) {
          encodeNetscapeExt(stream, repeat);
        }
      }
      const delayTime = Math.round(delay / 10);
      encodeGraphicControlExt(stream, dispose, delayTime, transparent, transparentIndex);
      const useLocalColorTable = Boolean(palette) && !first;
      encodeImageDescriptor(stream, width, height, useLocalColorTable ? palette : null);
      if (useLocalColorTable)
        encodeColorTable(stream, palette);
      encodePixels(stream, index, width, height, colorDepth, accum, htab, codetab);
    }
  };
  function writeHeader() {
    writeUTFBytes(stream, "GIF89a");
  }
}
function encodeGraphicControlExt(stream, dispose, delay, transparent, transparentIndex) {
  stream.writeByte(33);
  stream.writeByte(249);
  stream.writeByte(4);
  if (transparentIndex < 0) {
    transparentIndex = 0;
    transparent = false;
  }
  var transp, disp;
  if (!transparent) {
    transp = 0;
    disp = 0;
  } else {
    transp = 1;
    disp = 2;
  }
  if (dispose >= 0) {
    disp = dispose & 7;
  }
  disp <<= 2;
  const userInput = 0;
  stream.writeByte(0 | disp | userInput | transp);
  writeUInt16(stream, delay);
  stream.writeByte(transparentIndex || 0);
  stream.writeByte(0);
}
function encodeLogicalScreenDescriptor(stream, width, height, palette, colorDepth = 8) {
  const globalColorTableFlag = 1;
  const sortFlag = 0;
  const globalColorTableSize = colorTableSize(palette.length) - 1;
  const fields = globalColorTableFlag << 7 | colorDepth - 1 << 4 | sortFlag << 3 | globalColorTableSize;
  const backgroundColorIndex = 0;
  const pixelAspectRatio = 0;
  writeUInt16(stream, width);
  writeUInt16(stream, height);
  stream.writeBytes([fields, backgroundColorIndex, pixelAspectRatio]);
}
function encodeNetscapeExt(stream, repeat) {
  stream.writeByte(33);
  stream.writeByte(255);
  stream.writeByte(11);
  writeUTFBytes(stream, "NETSCAPE2.0");
  stream.writeByte(3);
  stream.writeByte(1);
  writeUInt16(stream, repeat);
  stream.writeByte(0);
}
function encodeColorTable(stream, palette) {
  const colorTableLength = 1 << colorTableSize(palette.length);
  for (let i = 0; i < colorTableLength; i++) {
    let color = [0, 0, 0];
    if (i < palette.length) {
      color = palette[i];
    }
    stream.writeByte(color[0]);
    stream.writeByte(color[1]);
    stream.writeByte(color[2]);
  }
}
function encodeImageDescriptor(stream, width, height, localPalette) {
  stream.writeByte(44);
  writeUInt16(stream, 0);
  writeUInt16(stream, 0);
  writeUInt16(stream, width);
  writeUInt16(stream, height);
  if (localPalette) {
    const interlace = 0;
    const sorted = 0;
    const palSize = colorTableSize(localPalette.length) - 1;
    stream.writeByte(128 | interlace | sorted | 0 | palSize);
  } else {
    stream.writeByte(0);
  }
}
function encodePixels(stream, index, width, height, colorDepth = 8, accum, htab, codetab) {
  lzwEncode_default(width, height, index, colorDepth, stream, accum, htab, codetab);
}
function writeUInt16(stream, short) {
  stream.writeByte(short & 255);
  stream.writeByte(short >> 8 & 255);
}
function writeUTFBytes(stream, text) {
  for (var i = 0; i < text.length; i++) {
    stream.writeByte(text.charCodeAt(i));
  }
}
function colorTableSize(length) {
  return Math.max(Math.ceil(Math.log2(length)), 1);
}
var src_default = GIFEncoder;

;return module.exports})();
const W=640,H=400,ez=t=>t<.5?4*t*t*t:1-Math.pow(-2*t+2,3)/2,mix=(a,b,t)=>a.map((v,i)=>v+(b[i]-v)*t),rgb=a=>`rgb(${a.map(Math.round)})`;
const rr=(x,a,b,w,h,r)=>{x.beginPath();x.roundRect?x.roundRect(a,b,w,h,r):x.rect(a,b,w,h)},tx=(x,t,X,Y,s,c,w,al)=>{x.font=`${w||700} ${s}px ${FONT}`;x.fillStyle=c;x.textAlign=al||'left';x.textBaseline='middle';x.fillText(t,X,Y)};
const AN=[{n:6,d:(x,t)=>{const e=ez(t);x.fillStyle=rgb(mix([255,226,190],[24,34,74],e));x.fillRect(0,0,W,H);x.fillStyle=`rgba(255,255,255,${e*.8})`;[[80,70],[150,300],[540,90],[580,290],[300,50],[470,340],[60,200]].forEach(([a,b],i)=>{x.beginPath();x.arc(a,b,2+i%3,0,7);x.fill()});x.fillStyle=rgb(mix([255,176,92],[70,84,150],e));rr(x,150,115,340,170,85);x.fill();const X=235+e*170;x.fillStyle=rgb(mix([255,247,225],[236,240,255],e));x.beginPath();x.arc(X,200,66,0,7);x.fill();x.save();x.beginPath();x.arc(X,200,66,0,7);x.clip();x.fillStyle=rgb(mix([255,214,120],[200,208,240],e));[[-20,-18,15],[22,14,20],[-14,30,10]].forEach(([a,b,r])=>{x.globalAlpha=e;x.beginPath();x.arc(X+a,200+b,r,0,7);x.fill()});x.restore();tx(x,e<.5?'Good morning':'Good night',320,344,30,rgb(mix([122,60,16],[236,240,255],e)),700,'center')}},
{n:8,d:(x,t,i,n)=>{x.fillStyle='#0b2f33';x.fillRect(0,0,W,H);for(let k=0;k<5;k++){const p=Math.sin((i/n)*2*Math.PI-k*.75),h=60+(p+1)*62;x.fillStyle=['#4fe0dd','#7fe6a0','#ffd166','#ff9e6b','#ff6b8a'][k];rr(x,186+k*56,190-h/2,38,h,19);x.fill()}tx(x,'Warming up'+'.'.repeat(1+Math.floor(i/n*3)),248,330,28,'#d9f3f2',600)}},
{n:7,d:(x,t)=>{x.fillStyle='#fbfaf5';x.fillRect(0,0,W,H);tx(x,'Bikes counted, by day',44,52,28,'#1d3329',750);[.45,.6,.52,.8,.95,.7,.38].forEach((v,k)=>{const e=ez(Math.max(0,Math.min(1,t*1.9-k*.14))),h=Math.max(6,v*230*e);x.fillStyle=k===4?'#e4572e':'#8fbfa6';rr(x,48+k*79,346-h,56,h,8);x.fill();tx(x,'MTWTFSS'[k],76+k*79,372,18,'#5e6f65',600,'center')})}}];
let S={an:0,dl:140,wd:480,lp:true,pp:true},F=[],on=[],size=[W,H],url=null,busy=false;
function build(){const a=AN[S.an];size=[W,H];F=Array.from({length:a.n},(_,i)=>{const c=mkc(W,H);a.d(c.getContext('2d'),i/(a.n-1),i,a.n);return c});on=F.map(()=>true);film()}
function seq(){const a=F.map((_,i)=>i).filter(i=>on[i]);return S.pp&&a.length>2?[...a,...a.slice(1,-1).reverse()]:a}
function film(){const f=$('#film');f.innerHTML='';F.forEach((c,i)=>{const b=document.createElement('button');b.type='button';b.setAttribute('aria-label','Frame '+(i+1));b.setAttribute('aria-pressed',on[i]);const t=mkc(264,Math.round(264*size[1]/size[0]));t.getContext('2d').drawImage(c,0,0,t.width,t.height);b.append(t);const s=document.createElement('span');s.textContent=i+1;b.append(s);b.onclick=()=>{if(on[i]&&on.filter(Boolean).length<2)return;on[i]=!on[i];b.setAttribute('aria-pressed',on[i]);p=0;stale()};f.append(b)});const v=$('#pv');v.width=size[0];v.height=size[1];p=0;shown=-1;show()}
let p=0,shown=-1,lt=0;const show=()=>{const q=seq(),i=q[p%q.length];if(i===undefined||i===shown)return;shown=i;$('#pv').getContext('2d').drawImage(F[i],0,0);$$('#film button').forEach((b,k)=>b.classList.toggle('now',k===i))};
const SP=[['Slow',420,'Reads as a slideshow. Good for steps.'],['Right',130,'Quick, with the ease still visible.'],['Rushed',45,'Technically an animation.']];$('#sp').innerHTML=SP.map(s=>`<div><canvas width="640" height="400" aria-hidden="true"></canvas><h3>${s[0]}</h3><p>${s[1]} ms per frame. ${s[2]}</p></div>`).join('');
let T0=[],sc=$$('#sp canvas').map(c=>c.getContext('2d')),sl=[-1,-1,-1];
function thumbs(){T0=Array.from({length:6},(_,i)=>{const c=mkc(W,H);AN[0].d(c.getContext('2d'),i/5,i,6);return c});sl=[-1,-1,-1];sc.forEach((x,i)=>x.drawImage(T0[i*2],0,0));uses()}
function tick(n){if(!RM.matches){if(n-lt>=S.dl){lt=n;const L=seq().length;if(S.lp||p<L-1)p=(p+1)%L;show()}SP.forEach((s,k)=>{const c=[0,1,2,3,4,5,5,5,4,3,2,1,0,0],i=c[Math.floor(n/s[1])%c.length];if(i!==sl[k]&&T0[i]){sl[k]=i;sc[k].drawImage(T0[i],0,0)}})}raf=requestAnimationFrame(tick)}
const stale=()=>{if(url&&!busy){$('#res').textContent='Settings changed. Make the GIF again to update it.'}};
async function make(){if(busy)return;busy=true;const b=$('#mk');b.disabled=true;b.textContent='Encoding…';await new Promise(r=>setTimeout(r,30));try{const w=S.wd,h=Math.round(w*size[1]/size[0]),{GIFEncoder:G,quantize:Q,applyPalette:A}=gifenc,g=G(),q=seq(),ca={};for(const [k,i] of q.entries()){if(!ca[i]){const c=mkc(w,h),x=c.getContext('2d',{willReadFrequently:true});x.imageSmoothingQuality='high';x.drawImage(F[i],0,0,w,h);const d=x.getImageData(0,0,w,h).data,pal=Q(d,256);ca[i]=[A(d,pal),pal];await new Promise(r=>setTimeout(r))}g.writeFrame(ca[i][0],w,h,{palette:ca[i][1],delay:S.dl,repeat:S.lp?0:-1})}g.finish();const B=new Blob([g.bytes()],{type:'image/gif'});if(url)URL.revokeObjectURL(url);url=URL.createObjectURL(B);const kb=B.size/1024;$('#res').innerHTML=`<b>${w} × ${h}, ${q.length} frames, ${kb<1000?Math.round(kb)+' KB':(kb/1024).toFixed(1)+' MB'}</b><img src="${url}" alt="The GIF you made"/><button type="button" class="btn sm" style="width:100%;margin-top:12px">Download GIF</button>`;$('#res button').onclick=()=>{save(B,'animation.gif')}}catch(e){$('#res').textContent='Those frames couldn’t be encoded. Try fewer or smaller images.'}busy=false;b.disabled=false;b.textContent='Make the GIF'}
$('#mk').onclick=make;const sP=tog('pp',v=>{S.pp=v;p=0;stale()});seg('an',v=>{S.an=+v;S.pp=S.an!==1;sP(S.pp);build();stale()});rng('dl',v=>v+' ms',v=>{S.dl=v;stale()});seg('wd',v=>{S.wd=+v;stale()});tog('lp',v=>{S.lp=v;p=0;stale()});
$('#file').addEventListener('change',async e=>{const a=[...e.target.files].slice(0,24);e.target.value='';if(!a.length)return;const im=[];for(const f of a){try{im.push(await createImageBitmap(f))}catch(x){}}if(!im.length){$('#res').textContent='Those files couldn’t be opened as images.';return}const k=Math.min(1,960/im[0].width);size=[Math.round(im[0].width*k),Math.round(im[0].height*k)];F=im.map(m=>{const c=mkc(...size),x=c.getContext('2d'),q=Math.max(size[0]/m.width,size[1]/m.height);x.drawImage(m,(size[0]-m.width*q)/2,(size[1]-m.height*q)/2,m.width*q,m.height*q);return c});on=F.map(()=>true);film();stale()});
function uses(){const U=[['Social posts','A square loop that plays on its own in the feed.',600,600,x=>{x.fillStyle='#ffd166';x.fillRect(0,0,600,600);const c=mkc(W,H);AN[1].d(c.getContext('2d'),0,2,8);x.save();rr(x,60,150,480,300,24);x.clip();x.drawImage(c,60,150,480,300);x.restore();tx(x,'Now brewing',60,92,54,'#3b2200',800);tx(x,'Friday, 8 am',60,512,36,'#3b2200',500)}],['Product demos','Show the click, not a paragraph about it.',900,600,x=>{x.fillStyle='#dfe8e8';x.fillRect(0,0,900,600);x.fillStyle='#fff';rr(x,50,50,800,500,18);x.fill();[0,1,2].forEach(i=>{x.fillStyle=['#ff6b6b','#ffd166','#5cc48a'][i];x.beginPath();x.arc(82+i*26,80,8,0,7);x.fill()});const c=mkc(W,H);AN[2].d(c.getContext('2d'),.72);x.drawImage(c,170,112,650,406);x.fillStyle='#eef2f1';x.fillRect(50,112,120,438);[0,1,2,3].forEach(i=>{x.fillStyle=i===1?'#0f7f83':'#c4d2d1';rr(x,72,146+i*46,76,14,7);x.fill()});x.fillStyle='#12292b';x.beginPath();x.moveTo(600,300);x.lineTo(600,362);x.lineTo(616,347);x.lineTo(627,371);x.lineTo(639,366);x.lineTo(628,342);x.lineTo(649,341);x.fill()}],['Feature previews','Drop it in a ticket or a changelog.',600,600,x=>{x.fillStyle='#12292b';x.fillRect(0,0,600,600);tx(x,'What’s new',50,84,46,'#fff',750);tx(x,'Night mode, at last',50,140,28,'#a3b3b6',500);const c=mkc(W,H);AN[0].d(c.getContext('2d'),1);x.save();rr(x,50,196,500,312,20);x.clip();x.drawImage(c,50,196,500,312);x.restore()}]];$('#us').innerHTML=U.map(u=>`<div><canvas width="${u[2]}" height="${u[3]}" role="img" aria-label="${u[0]} example"></canvas><h3>${u[0]}</h3><p>${u[1]}</p></div>`).join('');$$('#us canvas').forEach((c,i)=>U[i][4](c.getContext('2d')))}
build();thumbs();raf=requestAnimationFrame(tick);fontsReady(()=>{if(size[0]===W&&!busy)build();thumbs()});


  return () => cancelAnimationFrame(raf);
}

const CSS = String.raw`@import url("https://fonts.googleapis.com/css2?family=Inter:wght@100..900&display=swap");
.gfx { --bg:#010404;--panel:#071112;--panel2:#0c1a1b;--line:#17302f;--line2:#2a4c4b;--ink:#fff;--mute:#a3b3b6;--dim:#74838d;--teal:#23b5b8;--aqua:#4fe0dd;--r:20px;color-scheme:dark }
.gfx * { box-sizing:border-box }
.gfx { background:var(--bg);color:var(--ink);font-family:"Inter Variable",Inter,system-ui,sans-serif;font-size:17px;line-height:1.6;-webkit-font-smoothing:antialiased;overflow-x:clip;position:relative }
:where(.gfx) :where(a) { color:inherit;text-decoration:none }
.gfx a:hover { color:var(--aqua) }
:where(.gfx) :where(button,input) { font:inherit;color:inherit }
:where(.gfx) button { cursor:pointer }
.gfx :focus-visible { outline:2px solid var(--aqua);outline-offset:3px }
:where(.gfx) :where(h1,h2,h3,p,ul,ol,dl,dd,figure) { margin:0;padding:0 }
:where(.gfx) :where(ul,ol) { list-style:none }
.gfx .wrap { width:100%;max-width:1280px;margin:0 auto;padding:0 40px }
.gfx .sky { position:absolute;inset:0 0 auto 0;height:980px;pointer-events:none;background:radial-gradient(620px 520px at 88% 12%,rgba(24,92,94,.55),transparent 70%),radial-gradient(720px 560px at 12% 46%,rgba(18,72,74,.5),transparent 70%) }
.gfx .sky:after { content:"";position:absolute;inset:0;background:linear-gradient(rgba(120,220,220,.07) 1px,transparent 1px) 0 0/70px 70px,linear-gradient(90deg,rgba(120,220,220,.07) 1px,transparent 1px) 0 0/70px 70px;-webkit-mask-image:linear-gradient(#000,transparent 85%);mask-image:linear-gradient(#000,transparent 85%) }
.gfx .btn { display:inline-flex;align-items:center;justify-content:center;gap:10px;min-height:52px;padding:0 30px;border-radius:99px;border:1px solid var(--line2);background:rgba(1,4,4,.5);font-size:16px;font-weight:600;white-space:nowrap;transition:background .15s,border-color .15s }
.gfx .btn:hover { border-color:var(--aqua);color:#fff }
.gfx .btn.go { background:var(--teal);border-color:var(--teal);color:#001314;box-shadow:0 0 34px rgba(35,181,184,.38) }
.gfx .btn.go:hover { background:var(--aqua);border-color:var(--aqua);color:#001314 }
.gfx .btn.sm { min-height:44px;padding:0 20px;font-size:15px;box-shadow:none }
.gfx .btn:disabled { opacity:.45;cursor:not-allowed }
.gfx h1 { font-size:clamp(40px,6vw,82px);line-height:1.03;letter-spacing:-.045em;font-weight:700;text-wrap:balance }
.gfx h1 span { display:block }
.gfx h1 span+span,
.gfx h2 span+span { color:var(--dim) }
.gfx h2 { font-size:clamp(30px,4vw,52px);line-height:1.08;letter-spacing:-.038em;font-weight:700;text-wrap:balance }
.gfx h2 span { display:block }
:where(.gfx) h3 { font-size:20px;line-height:1.3;letter-spacing:-.015em;font-weight:650 }
.gfx .lead { font-size:clamp(17px,1.5vw,20px);line-height:1.55;color:var(--mute);max-width:58ch;text-wrap:pretty }
.gfx .mute { color:var(--mute) }
.gfx .small { font-size:14px;line-height:1.5 }
.gfx .cta { display:flex;flex-wrap:wrap;gap:14px }
.gfx .sec { position:relative;padding:120px 0 0 }
.gfx .head { display:grid;gap:18px;margin-bottom:52px }
.gfx .panel { background:var(--panel);border:1px solid var(--line);border-radius:var(--r) }
.gfx .seg { display:flex;flex-wrap:wrap;gap:6px }
.gfx .seg button { min-height:44px;padding:0 15px;border-radius:10px;border:1px solid var(--line);background:var(--panel2);font-size:14px;font-weight:550;color:var(--mute) }
.gfx .seg button:hover { border-color:var(--line2);color:#fff }
.gfx .seg button[aria-pressed=true] { background:#0d3536;border-color:var(--teal);color:#fff }
.gfx .lab { display:block;font-size:14px;font-weight:600;margin-bottom:9px }
.gfx .row { display:flex;justify-content:space-between;align-items:baseline;gap:12px }
.gfx .row output { font-size:14px;color:var(--aqua);font-variant-numeric:tabular-nums }
.gfx .field { width:100%;min-height:52px;padding:0 18px;border-radius:12px;border:1px solid var(--line2);background:#030a0b;font-size:16px }
.gfx .field::placeholder { color:#7f9094 }
.gfx input[type=range] { -webkit-appearance:none;appearance:none;width:100%;height:32px;background:none;margin:0;display:block;cursor:pointer }
.gfx input[type=range]::-webkit-slider-runnable-track { height:4px;border-radius:4px;background:var(--line2) }
.gfx input[type=range]::-moz-range-track { height:4px;border-radius:4px;background:var(--line2) }
.gfx input[type=range]::-webkit-slider-thumb { -webkit-appearance:none;width:20px;height:20px;margin-top:-8px;border-radius:50%;background:var(--aqua);border:4px solid #06292a }
.gfx input[type=range]::-moz-range-thumb { width:13px;height:13px;border-radius:50%;background:var(--aqua);border:4px solid #06292a }
.gfx input[type=color] { width:44px;height:44px;padding:0;border:1px solid var(--line2);border-radius:10px;background:none;overflow:hidden;cursor:pointer }
.gfx input[type=color]::-webkit-color-swatch-wrapper { padding:0 }
.gfx input[type=color]::-webkit-color-swatch { border:0 }
.gfx input[type=color]::-moz-color-swatch { border:0 }
.gfx .steps { display:grid;grid-template-columns:repeat(3,minmax(0,1fr));border-top:1px solid var(--line2) }
.gfx .steps li { padding:28px 36px 0 0 }
.gfx .steps li+li { padding-left:36px;border-left:1px solid var(--line) }
.gfx .steps b { display:block;font-size:44px;line-height:1;letter-spacing:-.04em;color:var(--teal);margin-bottom:22px }
.gfx .steps p { margin-top:8px;color:var(--mute);max-width:36ch }
.gfx .end { margin-top:130px;border-top:1px solid var(--line);background:radial-gradient(760px 380px at 50% 100%,rgba(24,92,94,.6),transparent 72%) }
.gfx .end .wrap { padding-top:104px;padding-bottom:104px;display:grid;justify-items:center;text-align:center;gap:26px }
.gfx .sr { position:absolute;width:1px;height:1px;overflow:hidden;clip-path:inset(50%);white-space:nowrap }
@media (max-width:900px) {
.gfx .wrap { padding:0 20px }
.gfx .sec { padding-top:88px }
.gfx .head { margin-bottom:36px }
.gfx .steps { grid-template-columns:minmax(0,1fr);border:0 }
.gfx .steps li,
.gfx .steps li+li { border:0;border-top:1px solid var(--line2);padding:22px 0 26px;display:grid;grid-template-columns:56px 1fr;column-gap:8px }
.gfx .steps b { font-size:36px;grid-row:span 2 }
}
@media (prefers-reduced-motion:reduce) {
.gfx * { transition:none!important;animation:none!important }
}
.gfx .hero { position:relative;padding:68px 0 0 }
.gfx .top { display:grid;gap:26px;margin-bottom:48px }
.gfx .top.split { grid-template-columns:minmax(0,1.5fr) minmax(0,1fr);gap:56px;align-items:end }
.gfx .top.split .lead { margin-bottom:26px }
.gfx .top.mid { justify-items:center;text-align:center }
.gfx .top.mid .cta { justify-content:center }
.gfx .top .under { display:flex;flex-wrap:wrap;gap:24px 60px;align-items:center;justify-content:space-between }
.gfx .work { display:grid;grid-template-columns:minmax(0,1fr) 324px;overflow:hidden;box-shadow:0 0 100px rgba(20,90,92,.38) }
.gfx .work.flip { grid-template-columns:324px minmax(0,1fr) }
.gfx .stage { min-width:0;position:relative;background:#0b1213 }
.gfx .side { padding:24px;display:grid;gap:22px;align-content:start;min-width:0 }
.gfx .work>.side+.stage,
.gfx .work>.stage+.side { border-left:1px solid var(--line) }
.gfx .side .seg button { padding:0 12px }
.gfx .side .btn { padding:0 14px }
.gfx .acts { display:grid;gap:8px }
.gfx .acts.two { grid-template-columns:repeat(2,minmax(0,1fr)) }
.gfx .note { margin-top:18px;color:var(--mute);font-size:15px;max-width:84ch }
.gfx .tog { display:flex;justify-content:space-between;align-items:center;gap:14px;width:100%;min-height:44px;padding:0;border:0;background:none;font-size:14px;font-weight:600;text-align:left }
.gfx .tog i { flex:none;width:44px;height:26px;border-radius:99px;background:#1d3334;border:1px solid var(--line2);position:relative }
.gfx .tog i:after { content:"";position:absolute;left:3px;top:3px;width:18px;height:18px;border-radius:50%;background:#8fa3a6;transition:transform .15s }
.gfx .tog[aria-pressed=true] i { background:var(--teal);border-color:var(--teal) }
.gfx .tog[aria-pressed=true] i:after { transform:translateX(18px);background:#001314 }
.gfx .pick { display:flex;align-items:center;justify-content:center;min-height:48px;padding:0 14px;border-radius:12px;border:1px dashed var(--line2);font-size:14px;font-weight:600;cursor:pointer;text-align:center }
.gfx .pick:hover { border-color:var(--aqua) }
.gfx .pick:focus-within { outline:2px solid var(--aqua);outline-offset:3px }
.gfx .cols2 { display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:14px }
.gfx .clr { display:flex;align-items:center;gap:10px;font-size:14px;font-weight:600 }
.gfx .duo { display:grid;grid-template-columns:minmax(0,1fr) minmax(0,1.25fr);gap:80px;align-items:center }
.gfx .duo .head { margin:0 }
.gfx .list { border-top:1px solid var(--line2) }
.gfx .list>* { padding:22px 0;border-bottom:1px solid var(--line) }
.gfx .list p,
.gfx .list dd { color:var(--mute);margin-top:6px;max-width:58ch }
.gfx .list dt { font-size:20px;font-weight:650;letter-spacing:-.015em }
.gfx .feat { display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:44px 48px }
.gfx .feat p { color:var(--mute);margin-top:8px }
.gfx .code { margin:0;padding:22px;overflow:auto;font:13.500px/1.65 ui-monospace,SFMono-Regular,Menlo,Consolas,monospace;color:#cfe3e3;background:#030a0b;white-space:pre;tab-size:2 }
@media (max-width:1000px) {
.gfx .work,
.gfx .work.flip,
.gfx .duo,
.gfx .top.split { grid-template-columns:minmax(0,1fr) }
.gfx .duo { gap:40px }
.gfx .top.split { gap:26px }
.gfx .work>.side+.stage,
.gfx .work>.stage+.side { border-left:0;border-top:1px solid var(--line) }
.gfx .feat { grid-template-columns:repeat(2,minmax(0,1fr)) }
}
@media (max-width:900px) {
.gfx .hero { padding-top:40px }
}
@media (max-width:620px) {
.gfx .feat { grid-template-columns:minmax(0,1fr);gap:28px }
.gfx .side { padding:20px 18px }
}
.gfx .stage { padding:28px;display:grid;gap:20px;align-content:center;justify-items:center;background:#15191a }
.gfx .stage>canvas { width:100%;max-width:640px;height:auto;border-radius:10px;display:block;background:#0a1011 }
.gfx .film { display:flex;gap:10px;overflow:auto;padding:16px 28px 20px;background:#0a1011;border-top:1px solid var(--line);grid-column:1/-1 }
.gfx .film button { flex:0 0 132px;padding:0;border:0;background:none;position:relative;line-height:0;border-radius:8px;overflow:hidden;text-align:left }
.gfx .film canvas { width:100%;height:auto;display:block }
.gfx .film button[aria-pressed=false] { opacity:.35 }
.gfx .film button.now { outline:2px solid var(--aqua);outline-offset:3px }
.gfx .film span { position:absolute;left:8px;top:7px;font-size:13px;line-height:1;font-weight:700;color:#fff;background:rgba(0,0,0,.6);padding:5px 8px;border-radius:6px }
.gfx .res { border-radius:14px;background:#030a0b;border:1px solid var(--line2);padding:16px;font-size:15px;min-height:56px;line-height:1.45 }
.gfx .res img { width:100%;display:block;border-radius:8px;margin-top:12px }
.gfx .sp { display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:24px }
.gfx .sp canvas,
.gfx .us canvas { width:100%;height:auto;display:block;border-radius:14px }
.gfx .sp h3,
.gfx .us h3 { margin-top:18px }
.gfx .sp p,
.gfx .us p { color:var(--mute);margin-top:4px }
.gfx .us { display:grid;grid-template-columns:1fr 1.5fr 1fr;gap:24px;align-items:start }
@media (max-width:1000px) {
.gfx .sp,
.gfx .us { grid-template-columns:minmax(0,1fr) }
.gfx .stage { padding:16px }
.gfx .film { padding:14px 16px }
}
.gfx .hero { padding-top:144px }
.gfx #try, .gfx .sec { scroll-margin-top:96px }
@media (max-width:900px) { .gfx .hero { padding-top:112px } }
`;
