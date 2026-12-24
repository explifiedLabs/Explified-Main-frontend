import React, { useEffect, useRef } from "react";

/* Ported from pdf-image-extractor.html. The markup and demo script are the original ones;
   all CSS is scoped under .pix. Navbar and Footer come from LandingLayout. */
export default function PDFImageExtractorLanding() {
  const host = useRef(null);

  useEffect(() => {
    document.title = "PDF Image Extractor for Figma, by Explified";
    let meta = document.querySelector('meta[name="description"]');
    if (!meta) {
      meta = document.createElement("meta");
      meta.name = "description";
      document.head.appendChild(meta);
    }
    meta.content =
      "Pull the pictures out of a PDF and put them to work in Figma.";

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
    <div className="pix">
      <style>{CSS}</style>
      <div ref={host} />
    </div>
  );
}

const MARKUP = String.raw`<div class="sky" aria-hidden="true"></div>
<main>
<section class="hero">
<div class="wrap"><div class="top split"><h1><span>Get the pictures</span><span>back out of the PDF.</span></h1><div><p class="lead">PDF Image Extractor finds the images inside a PDF so you can use them in Figma, with no screenshots and no cropping.</p><div class="cta"><a class="btn go" href="https://www.figma.com/community/plugin/1666143454857525963/pdf-image-extractor" target="_blank" rel="noopener noreferrer">Open in Figma</a><a class="btn" href="#try">Try it here</a></div></div></div>

<div class="panel x" id="try"><div class="pages" id="drop"><div class="pv" id="pv"></div><div class="acts two"><label class="pick">Choose a PDF<input class="sr" type="file" id="file" accept="application/pdf,.pdf"/></label><button type="button" class="btn sm" id="again">Use the sample</button></div></div>
<div class="got"><header><h3 id="hd" role="status">Reading the file</h3><button type="button" class="btn sm" id="all">Select none</button></header><div class="im" id="im"></div><button type="button" class="btn go" id="dl">Download</button></div></div>
<p class="note">Try it with a PDF of your own: the file is read in your browser and never uploaded. This demo reads the common image types; it can’t open password-protected files.</p></div>
</section>

<section class="sec" id="why">
<div class="wrap">
<div class="head"><h2><span>A screenshot copies the page.</span><span>Extracting gets you the picture.</span></h2></div><div class="vs"><div><canvas id="v1" width="640" height="420" role="img" aria-label="A blurry enlarged screenshot of a picture"></canvas><h3>Screenshot, then enlarge</h3><p>You only get the pixels your screen was showing.</p></div><div><canvas id="v2" width="640" height="420" role="img" aria-label="The same picture, sharp"></canvas><h3>Extracted</h3><p>You get the image at the size it was saved in the file.</p></div></div></div>
</section>

<section class="sec" id="uses">
<div class="wrap duo">
<div class="head"><h2><span>For the day someone says</span><span>“it’s all in the PDF”.</span></h2></div><dl class="list"><div><dt>Rebuilding a brochure</dt><dd>The client has the PDF. The designer who made it left in 2019.</dd></div><div><dt>Turning a report into slides</dt><dd>Take the photos and charts, leave the forty pages behind.</dd></div><div><dt>Collecting references</dt><dd>Lift the images from a lookbook or catalog onto a moodboard.</dd></div></dl></div>
</section>

<section class="sec" id="how">
<div class="wrap">
<div class="head"><h2>Three steps and you’re designing</h2></div><ol class="steps"><li><b>1</b><h3>Open</h3><p>Run the plugin and choose a PDF.</p></li><li><b>2</b><h3>Extract</h3><p>It finds the images inside.</p></li><li><b>3</b><h3>Use</h3><p>Bring them into your Figma file.</p></li></ol></div>
</section></main>
<section class="end">
<div class="wrap"><h2><span>The picture you need</span><span>is stuck in a PDF.</span></h2><p class="lead">Open the plugin, pick the file, take the images.</p><a class="btn go" href="https://www.figma.com/community/plugin/1666143454857525963/pdf-image-extractor" target="_blank" rel="noopener noreferrer">Open PDF Image Extractor in Figma</a></div>
</section><div id="say" class="sr" role="status" aria-live="polite"></div>`;

/* The original page script, limited to elements inside root */
function runDemo(root) {
  const $ = (s, r) => (r || root).querySelector(s),
    $$ = (s, r) => [...(r || root).querySelectorAll(s)];
  $$("[data-val]").forEach((e) => {
    e.value = e.dataset.val;
  });
  function save(blob, name) {
    const a = document.createElement("a");
    a.href = URL.createObjectURL(blob);
    a.download = name;
    document.body.appendChild(a);
    a.click();
    a.remove();
    setTimeout(() => URL.revokeObjectURL(a.href), 4000);
  }
  function seg(id, cb) {
    const bs = $$("#" + id + " button");
    bs.forEach((b) =>
      b.addEventListener("click", () => {
        bs.forEach((x) => x.setAttribute("aria-pressed", x === b));
        cb(b.dataset.v, b);
      }),
    );
    return (v) =>
      bs.forEach((x) => x.setAttribute("aria-pressed", x.dataset.v === v));
  }
  const say = (t) => {
    const e = $("#say");
    if (e) e.textContent = t;
  };
  const RM = matchMedia("(prefers-reduced-motion: reduce)"),
    ESC = (s) =>
      String(s).replace(
        /[&<>"]/g,
        (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" })[c],
      );
  function rng(id, fmt, cb) {
    const e = $("#" + id),
      o = $("#" + id + "-o"),
      f = () => {
        if (o) o.textContent = fmt(+e.value);
      };
    e.addEventListener("input", () => {
      f();
      cb(+e.value);
    });
    f();
    return (v) => {
      e.value = v;
      f();
    };
  }
  function tog(id, cb) {
    const b = $("#" + id);
    b.addEventListener("click", () => {
      const v = b.getAttribute("aria-pressed") !== "true";
      b.setAttribute("aria-pressed", v);
      cb(v);
    });
    return (v) => b.setAttribute("aria-pressed", !!v);
  }
  async function copy(t, b, done) {
    let ok = true;
    try {
      await navigator.clipboard.writeText(t);
    } catch (e) {
      const a = document.createElement("textarea");
      a.value = t;
      a.style.position = "fixed";
      document.body.appendChild(a);
      a.select();
      ok = document.execCommand("copy");
      a.remove();
    }
    if (b) {
      const o = b.dataset.o || (b.dataset.o = b.textContent);
      b.textContent = ok ? done || "Copied" : "Copy blocked";
      clearTimeout(b._t);
      b._t = setTimeout(() => (b.textContent = o), 1500);
    }
    say(ok ? "Copied" : "Copy blocked");
  }
  const mkc = (w, h) => {
    const c = document.createElement("canvas");
    c.width = w;
    c.height = h;
    return c;
  };
  const FONT = '"Inter Variable",Inter,system-ui,sans-serif';
  const saveSvg = (s, n) => {
    save(new Blob([s], { type: "image/svg+xml" }), n);
    say("SVG downloaded");
  };
  const blobOf = (c, t, q) =>
    new Promise((r) => c.toBlob(r, t || "image/png", q));
  const bytes = async (b) => new Uint8Array(await b.arrayBuffer());
  const fontsReady = (cb) => {
    if (document.fonts && document.fonts.load)
      Promise.all(
        [400, 600, 700, 800].map((w) =>
          document.fonts.load(w + ' 40px "Inter Variable"').catch(() => {}),
        ),
      ).then(cb);
  };

  const enc = (s) => new TextEncoder().encode(s),
    cat = (a) => {
      const o = new Uint8Array(a.reduce((n, x) => n + x.length, 0));
      let p = 0;
      a.forEach((x) => {
        o.set(x, p);
        p += x.length;
      });
      return o;
    };
  const crcT = Array.from({ length: 256 }, (_, n) => {
      for (let k = 0; k < 8; k++) n = n & 1 ? 0xedb88320 ^ (n >>> 1) : n >>> 1;
      return n >>> 0;
    }),
    crc = (b) => {
      let c = ~0;
      for (const x of b) c = crcT[(c ^ x) & 255] ^ (c >>> 8);
      return ~c >>> 0;
    };
  function zip(fs) {
    const L = [],
      C = [];
    let o = 0;
    for (const [name, d] of fs) {
      const nm = enc(name),
        c = crc(d),
        h = (sig, cen) => {
          const v = new DataView(new ArrayBuffer(cen ? 46 : 30));
          v.setUint32(0, sig, true);
          let p = 4;
          if (cen) {
            v.setUint16(p, 20, true);
            p += 2;
          }
          v.setUint16(p, 20, true);
          v.setUint16(p + 2, 0x800, true);
          v.setUint16(p + 8, 33, true);
          v.setUint32(p + 10, c, true);
          v.setUint32(p + 14, d.length, true);
          v.setUint32(p + 18, d.length, true);
          v.setUint16(p + 22, nm.length, true);
          if (cen) v.setUint32(42, o, true);
          return new Uint8Array(v.buffer);
        };
      C.push(h(0x02014b50, 1), nm);
      L.push(h(0x04034b50), nm, d);
      o += 30 + nm.length + d.length;
    }
    const cd = cat(C),
      e = new DataView(new ArrayBuffer(22));
    e.setUint32(0, 0x06054b50, true);
    e.setUint16(8, fs.length, true);
    e.setUint16(10, fs.length, true);
    e.setUint32(12, cd.length, true);
    e.setUint32(16, o, true);
    return new Blob([...L, cd, new Uint8Array(e.buffer)], {
      type: "application/zip",
    });
  }

  const rn = (s) => () => (s = (s * 16807) % 2147483647) / 2147483647;
  function pic(k, w, h) {
    const c = mkc(w, h),
      x = c.getContext("2d"),
      r = rn(k * 97 + 11),
      g = (a, b, cl) => {
        const q = x.createLinearGradient(0, a, 0, b);
        cl.forEach((v, i) => q.addColorStop(i / (cl.length - 1), v));
        return q;
      };
    x.scale(w / 600, w / 600);
    const H = (600 * h) / w;
    if (k === 0) {
      x.fillStyle = g(0, H, ["#f7d9b0", "#eea47a", "#c9606a"]);
      x.fillRect(0, 0, 600, H);
      x.fillStyle = "#fff0cf";
      x.beginPath();
      x.arc(410, H * 0.34, 46, 0, 7);
      x.fill();
      [
        ["#a34f6b", 0.52],
        ["#74406c", 0.64],
        ["#452c56", 0.78],
        ["#251c3c", 0.9],
      ].forEach(([cl, b], i) => {
        x.fillStyle = cl;
        x.beginPath();
        x.moveTo(0, H);
        for (let X = 0; X <= 600; X += 6)
          x.lineTo(
            X,
            H * b -
              Math.sin(X / (70 - i * 9) + i * 2) * 22 -
              Math.sin(X / 31 + i) * 9 -
              Math.abs(Math.sin(X / 150 + i * 1.7)) * 46,
          );
        x.lineTo(600, H);
        x.fill();
      });
    }
    if (k === 1) {
      x.fillStyle = "#d9e6df";
      x.fillRect(0, 0, 600, H);
      x.fillStyle = "#b9cfc4";
      x.fillRect(0, H * 0.68, 600, H);
      x.fillStyle = "rgba(30,60,50,.2)";
      x.beginPath();
      x.ellipse(320, H * 0.86, 170, 20, 0, 0, 7);
      x.fill();
      const v = x.createLinearGradient(200, 0, 410, 0);
      v.addColorStop(0, "#e58b5b");
      v.addColorStop(1, "#a84a2c");
      for (let i = 0; i < 9; i++) {
        const a = -1.25 + i * 0.31;
        x.save();
        x.translate(300, H * 0.5);
        x.rotate(a);
        x.fillStyle = i % 2 ? "#3f7a55" : "#2b5c41";
        x.beginPath();
        x.moveTo(0, 0);
        x.quadraticCurveTo(-34, -H * 0.2, 0, -H * 0.4);
        x.quadraticCurveTo(34, -H * 0.2, 0, 0);
        x.fill();
        x.restore();
      }
      x.fillStyle = v;
      x.beginPath();
      x.moveTo(236, H * 0.5);
      x.lineTo(364, H * 0.5);
      x.bezierCurveTo(430, H * 0.66, 390, H * 0.82, 350, H * 0.86);
      x.lineTo(250, H * 0.86);
      x.bezierCurveTo(210, H * 0.82, 170, H * 0.66, 236, H * 0.5);
      x.fill();
    }
    if (k === 2) {
      x.fillStyle = g(0, H, ["#0d2340", "#1c4a6b"]);
      x.fillRect(0, 0, 600, H);
      for (let X = 0; X < 600; ) {
        const w = 34 + r() * 50,
          t = H * (0.25 + r() * 0.45);
        x.fillStyle = ["#0a1a30", "#10294a", "#163a5e"][Math.floor(r() * 3)];
        x.fillRect(X, t, w, H);
        for (let a = X + 8; a < X + w - 10; a += 13)
          for (let b = t + 12; b < H - 10; b += 18)
            if (r() < 0.42) {
              x.fillStyle = r() < 0.7 ? "#ffd27a" : "#ff9e6b";
              x.fillRect(a, b, 6, 9);
            }
        X += w + 3;
      }
    }
    if (k === 3) {
      x.clearRect(0, 0, 600, H);
      x.translate(300, H / 2);
      for (let i = 0; i < 12; i++) {
        x.save();
        x.rotate((i * Math.PI) / 6);
        x.fillStyle = i % 2 ? "#f2a63b" : "#e4572e";
        x.beginPath();
        x.ellipse(0, -H * 0.27, 40, H * 0.17, 0, 0, 7);
        x.fill();
        x.restore();
      }
      x.fillStyle = "#3b2200";
      x.beginPath();
      x.arc(0, 0, H * 0.13, 0, 7);
      x.fill();
    }
    return c;
  }
  const deflate = async (b) =>
    new Uint8Array(
      await new Response(
        new Blob([b]).stream().pipeThrough(new CompressionStream("deflate")),
      ).arrayBuffer(),
    );
  const inflate = async (b, t) => {
    const s = new DecompressionStream(t || "deflate"),
      w = s.writable.getWriter(),
      r = s.readable.getReader(),
      o = [];
    w.write(b).catch(() => {});
    w.close().catch(() => {});
    try {
      for (;;) {
        const { done, value } = await r.read();
        if (done) break;
        o.push(value);
      }
    } catch (e) {
      if (!o.length) throw e;
    }
    return cat(o);
  };
  async function sample() {
    const js = [];
    for (const [k, w, h] of [
      [0, 1200, 760],
      [1, 900, 1100],
      [2, 1200, 800],
    ])
      js.push({
        w,
        h,
        d: await bytes(await blobOf(pic(k, w, h), "image/jpeg", 0.88)),
        f: "/DCTDecode",
        cs: "/DeviceRGB",
      });
    const c = pic(3, 500, 500),
      p = c.getContext("2d").getImageData(0, 0, 500, 500).data,
      rgb = new Uint8Array(750000),
      al = new Uint8Array(250000);
    for (let i = 0; i < 250000; i++) {
      rgb[i * 3] = p[i * 4];
      rgb[i * 3 + 1] = p[i * 4 + 1];
      rgb[i * 3 + 2] = p[i * 4 + 2];
      al[i] = p[i * 4 + 3];
    }
    js.push(
      {
        w: 500,
        h: 500,
        d: await deflate(rgb),
        f: "/FlateDecode",
        cs: "/DeviceRGB",
        m: 1,
      },
      {
        w: 500,
        h: 500,
        d: await deflate(al),
        f: "/FlateDecode",
        cs: "/DeviceGray",
        mask: 1,
      },
    );
    const parts = [],
      off = [];
    let n = 0;
    const put = (b) => {
        b = typeof b === "string" ? enc(b) : b;
        parts.push(b);
        n += b.length;
      },
      st = (i, d, b) => {
        off[i] = n;
        put(`${i} 0 obj\n<<${d}/Length ${b.length}>>\nstream\n`);
        put(b);
        put("\nendstream\nendobj\n");
      },
      ob = (i, b) => {
        off[i] = n;
        put(`${i} 0 obj\n${b}\nendobj\n`);
      };
    put("%PDF-1.4\n");
    ob(1, "<</Type/Catalog/Pages 2 0 R>>");
    ob(2, "<</Type/Pages/Kids[3 0 R 4 0 R]/Count 2>>");
    const R = "/Resources<</XObject<</A 7 0 R/B 8 0 R/C 9 0 R/D 10 0 R>> >>";
    ob(
      3,
      `<</Type/Page/Parent 2 0 R/MediaBox[0 0 420 594]${R}/Contents 5 0 R>>`,
    );
    ob(
      4,
      `<</Type/Page/Parent 2 0 R/MediaBox[0 0 420 594]${R}/Contents 6 0 R>>`,
    );
    st(
      5,
      "",
      enc("q 420 0 0 266 0 328 cm /A Do Q q 120 0 0 120 270 40 cm /D Do Q"),
    );
    st(
      6,
      "",
      enc("q 180 0 0 220 30 340 cm /B Do Q q 360 0 0 240 30 40 cm /C Do Q"),
    );
    js.forEach((j, i) =>
      st(
        7 + i,
        `/Type/XObject/Subtype/Image/Width ${j.w}/Height ${j.h}/ColorSpace${j.cs}/BitsPerComponent 8/Filter${j.f}${j.m ? "/SMask 11 0 R" : ""}`,
        j.d,
      ),
    );
    const x = n;
    put(
      "xref\n0 12\n0000000000 65535 f \n" +
        Array.from(
          { length: 11 },
          (_, i) => String(off[i + 1]).padStart(10, "0") + " 00000 n \n",
        ).join("") +
        `trailer\n<</Size 12/Root 1 0 R>>\nstartxref\n${x}\n%%EOF`,
    );
    return cat(parts);
  }
  async function extract(u) {
    let s = "";
    for (let i = 0; i < u.length; i += 32768)
      s += String.fromCharCode.apply(null, u.subarray(i, i + 32768));
    if (!s.slice(0, 1100).includes("%PDF"))
      throw Error("That file isn’t a PDF");
    if (/\/Encrypt\s+\d+\s+\d+\s+R/.test(s) || /\/Encrypt\s*<</.test(s))
      throw Error("This PDF is protected");
    const O = {},
      re = /(?:^|[\r\n\s])(\d+)\s+(\d+)\s+obj\b/g;
    let m;
    const pos = [];
    while ((m = re.exec(s))) {
      pos.push([+m[1], re.lastIndex]);
      const e = s.indexOf("endobj", re.lastIndex),
        sm = s.indexOf("stream", re.lastIndex);
      if (sm > 0 && (sm < e || e < 0)) {
        const d = s.slice(re.lastIndex, sm),
          q = d.match(/\/Length\s+(\d+)(?!\s+\d+\s+R)/);
        let a = sm + 6;
        if (s[a] === "\r") a++;
        if (s[a] === "\n") a++;
        let b = q ? a + +q[1] : -1;
        if (b < 0 || !/^\s*endstream/.test(s.substr(b, 14)))
          b = s.indexOf("endstream", a);
        if (b < 0) b = u.length;
        O[m[1]] = { d, a, b };
        re.lastIndex = b;
      } else
        O[m[1]] = { d: s.slice(re.lastIndex, e < 0 ? re.lastIndex + 2000 : e) };
    }
    for (const k of Object.keys(O)) {
      const o = O[k];
      if (o.a && /\/Type\s*\/ObjStm/.test(o.d)) {
        try {
          const t = await inflate(u.subarray(o.a, o.b)),
            N = +o.d.match(/\/N\s+(\d+)/)[1],
            F = +o.d.match(/\/First\s+(\d+)/)[1];
          let z = "";
          for (let i = 0; i < t.length; i += 32768)
            z += String.fromCharCode.apply(null, t.subarray(i, i + 32768));
          const h = z.slice(0, F).trim().split(/\s+/).map(Number);
          for (let i = 0; i < N; i++)
            O[h[i * 2]] = O[h[i * 2]] || {
              d: z.slice(
                F + h[i * 2 + 1],
                i + 1 < N ? F + h[i * 2 + 3] : undefined,
              ),
            };
        } catch (e) {}
      }
    }
    const ref = (d, k) => {
        const q = d.match(new RegExp("/" + k + "\\s+(\\d+)\\s+\\d+\\s+R"));
        return q ? O[q[1]] : null;
      },
      num = (d, k) => {
        const q = d.match(new RegExp("/" + k + "\\s+(\\d+)(\\s+\\d+\\s+R)?"));
        return q ? (q[2] ? parseInt((O[q[1]] || { d: "0" }).d) : +q[1]) : 0;
      };
    async function px(o) {
      const d = o.d,
        w = num(d, "Width"),
        h = num(d, "Height"),
        bpc = num(d, "BitsPerComponent") || 8;
      let raw = await inflate(u.subarray(o.a, o.b));
      let cs = (
          ref(d, "ColorSpace") || {
            d:
              (d.match(/\/ColorSpace\s*(\[[\s\S]*?\]|\/\w+)/) || [])[1] ||
              "/DeviceGray",
          }
        ).d,
        pal = null;
      const nc = (t) => {
        if (/ICCBased/.test(t)) {
          const q = t.match(/ICCBased\s+(\d+)/);
          return q && O[q[1]] ? num(O[q[1]].d, "N") || 3 : 3;
        }
        return /CMYK/.test(t) ? 4 : /RGB|Lab/.test(t) ? 3 : 1;
      };
      let n = nc(cs);
      if (/Indexed/.test(cs)) {
        const bs = nc(cs.replace("Indexed", "")),
          r = [...cs.matchAll(/(\d+)\s+\d+\s+R/g)].pop(),
          hs = cs.match(/<([0-9a-fA-F\s]+)>/);
        if (hs)
          pal = {
            n: bs,
            t: Uint8Array.from(
              hs[1]
                .replace(/\s/g, "")
                .match(/../g)
                .map((v) => parseInt(v, 16)),
            ),
          };
        else if (r && O[r[1]] && O[r[1]].a) {
          const p = O[r[1]];
          pal = {
            n: bs,
            t: /Flate/.test(p.d)
              ? await inflate(u.subarray(p.a, p.b))
              : u.subarray(p.a, p.b),
          };
        } else return null;
        n = 1;
      }
      const row = Math.ceil((w * n * bpc) / 8),
        pr = num(d, "Predictor");
      if (pr >= 10) {
        const o2 = new Uint8Array(row * h),
          bp = Math.max(1, (n * bpc) >> 3);
        for (let y = 0; y < h; y++) {
          const t = raw[y * (row + 1)];
          for (let i = 0; i < row; i++) {
            const v = raw[y * (row + 1) + 1 + i] || 0,
              a = i >= bp ? o2[y * row + i - bp] : 0,
              b = y ? o2[(y - 1) * row + i] : 0,
              c = y && i >= bp ? o2[(y - 1) * row + i - bp] : 0;
            let q = 0;
            if (t === 1) q = a;
            else if (t === 2) q = b;
            else if (t === 3) q = (a + b) >> 1;
            else if (t === 4) {
              const p = a + b - c,
                A = Math.abs(p - a),
                B = Math.abs(p - b),
                C = Math.abs(p - c);
              q = A <= B && A <= C ? a : B <= C ? b : c;
            }
            o2[y * row + i] = v + q;
          }
        }
        raw = o2;
      }
      if (raw.length < row * h * 0.5 || bpc === 16) return null;
      const out = new Uint8ClampedArray(w * h * 4),
        mx = (1 << bpc) - 1;
      for (let y = 0; y < h; y++)
        for (let X = 0; X < w; X++) {
          const g = (j) => {
            const i = X * n + j;
            if (bpc === 8) return raw[y * row + i];
            const bit = i * bpc;
            return (raw[y * row + (bit >> 3)] >> (8 - bpc - (bit & 7))) & mx;
          };
          let c;
          if (pal) {
            const i = g(0) * pal.n;
            c = [0, 1, 2].map((j) => (pal.n === 1 ? pal.t[i] : pal.t[i + j]));
          } else if (n === 4) {
            const K = 255 - g(3);
            c = [0, 1, 2].map((j) => ((255 - g(j)) * K) / 255);
          } else if (n === 3) c = [g(0), g(1), g(2)];
          else {
            const v = (g(0) * 255) / mx;
            c = [v, v, v];
          }
          const q = (y * w + X) * 4;
          out[q] = c[0];
          out[q + 1] = c[1];
          out[q + 2] = c[2];
          out[q + 3] = 255;
        }
      return { w, h, out };
    }
    const masks = new Set(),
      res = [];
    for (const k in O) {
      const q = O[k].a && O[k].d.match(/\/S?Mask\s+(\d+)\s+\d+\s+R/g);
      if (q) q.forEach((z) => masks.add(z.match(/\d+/)[0]));
    }
    let skip = 0;
    for (const k in O) {
      const o = O[k];
      if (
        !o.a ||
        !/\/Subtype\s*\/Image/.test(o.d) ||
        masks.has(k) ||
        /\/ImageMask\s+true/.test(o.d)
      )
        continue;
      const w = num(o.d, "Width"),
        h = num(o.d, "Height");
      if (w < 16 || h < 16 || w * h > 6e7) continue;
      if (res.length >= 80) break;
      try {
        let b = null,
          ext = "png";
        const fl = (o.d.match(/\/Filter\s*(\[[^\]]*\]|\/\w+)/) || [])[1] || "",
          sm = ref(o.d, "SMask");
        if (/DCT/.test(fl)) {
          let d = u.subarray(o.a, o.b);
          if (/Flate/.test(fl)) d = await inflate(d);
          b = new Blob([d], { type: "image/jpeg" });
          ext = "jpg";
          if (sm && sm.a && /Flate/.test(sm.d)) {
            const im = await createImageBitmap(b),
              a = await px(sm);
            if (a) {
              const c = mkc(w, h),
                x = c.getContext("2d");
              x.drawImage(im, 0, 0, w, h);
              const t = mkc(a.w, a.h),
                D = new ImageData(a.out, a.w, a.h);
              for (let i = 0; i < a.out.length; i += 4) a.out[i + 3] = a.out[i];
              t.getContext("2d").putImageData(D, 0, 0);
              x.globalCompositeOperation = "destination-in";
              x.drawImage(t, 0, 0, w, h);
              b = await blobOf(c);
              ext = "png";
            }
          }
        } else if (/Flate/.test(fl)) {
          const p = await px(o);
          if (!p) throw 0;
          if (sm && sm.a) {
            const a = await px(sm);
            if (a && a.w === p.w && a.h === p.h)
              for (let i = 0; i < p.out.length; i += 4) p.out[i + 3] = a.out[i];
          }
          const c = mkc(p.w, p.h);
          c.getContext("2d").putImageData(new ImageData(p.out, p.w, p.h), 0, 0);
          b = await blobOf(c);
        } else throw 0;
        if (ext !== "jp2") await createImageBitmap(b);
        res.push({ b, ext, w, h });
      } catch (e) {
        skip++;
      }
    }
    return { res, skip };
  }
  let R = [],
    on = new Set(),
    nm = "sample";
  function paint() {
    $("#im").innerHTML = R.map(
      (r, i) =>
        `<button type="button" aria-pressed="${on.has(i)}"><div class="t"><img src="${r.u}" alt="Extracted image ${i + 1}"/></div>${r.w} × ${r.h} ${r.ext.toUpperCase()}</button>`,
    ).join("");
    $$("#im button").forEach(
      (b, i) =>
        (b.onclick = () => {
          on.has(i) ? on.delete(i) : on.add(i);
          b.setAttribute("aria-pressed", on.has(i));
          btn();
        }),
    );
    btn();
  }
  function btn() {
    const n = on.size,
      b = $("#dl");
    b.disabled = !n;
    b.textContent = n
      ? `Download ${n} image${n > 1 ? "s" : ""}`
      : "Select an image to download";
    $("#all").textContent = n === R.length && n ? "Select none" : "Select all";
    $("#all").disabled = !R.length;
  }
  async function run(u, name) {
    nm = name.replace(/\.pdf$/i, "").replace(/[^\w-]+/g, "-") || "pdf";
    $("#hd").textContent = "Reading the file…";
    R.forEach((r) => URL.revokeObjectURL(r.u));
    R = [];
    on = new Set();
    paint();
    await new Promise((r) => setTimeout(r, 30));
    try {
      const { res, skip } = await extract(u);
      R = res.map((r) => ({ ...r, u: URL.createObjectURL(r.b) }));
      on = new Set(R.map((_, i) => i));
      $("#hd").textContent = R.length
        ? `${R.length} image${R.length > 1 ? "s" : ""} found${skip ? `, ${skip} skipped` : ""}`
        : skip
          ? "The images here use a format this demo can’t read"
          : "No images in this PDF";
      paint();
    } catch (e) {
      $("#hd").textContent = e.message || "That file could not be read";
    }
  }
  const doc = (n) => {
    $("#pv").innerHTML =
      `<div class="doc"><svg viewBox="0 0 92 112" aria-hidden="true"><path d="M8 4h52l26 26v74a6 6 0 0 1-6 6H8a6 6 0 0 1-6-6V10a6 6 0 0 1 6-6z" fill="#eef4f4"/><path d="M60 4v26h26" fill="#b9cccc"/><text x="44" y="78" text-anchor="middle" font-size="24" font-weight="800" fill="#0f7f83">PDF</text></svg>${ESC(n)}</div>`;
  };
  async function load(f) {
    if (!f) return;
    if (f.size > 9e7) {
      $("#hd").textContent = "That file is too big for this demo";
      return;
    }
    doc(f.name);
    run(await bytes(f), f.name);
  }
  $("#file").addEventListener("change", (e) => {
    load(e.target.files[0]);
    e.target.value = "";
  });
  const dz = $("#drop");
  ["dragover", "dragenter"].forEach((n) =>
    dz.addEventListener(n, (e) => {
      e.preventDefault();
      dz.classList.add("drop");
    }),
  );
  ["dragleave", "drop"].forEach((n) =>
    dz.addEventListener(n, (e) => {
      e.preventDefault();
      dz.classList.remove("drop");
    }),
  );
  dz.addEventListener("drop", (e) => load(e.dataTransfer.files[0]));
  $("#all").onclick = () => {
    on = on.size === R.length ? new Set() : new Set(R.map((_, i) => i));
    paint();
  };
  $("#dl").onclick = async () => {
    const a = [...on].sort((x, y) => x - y);
    if (a.length === 1) save(R[a[0]].b, `${nm}-1.${R[a[0]].ext}`);
    else {
      const fs = [];
      for (const [j, i] of a.entries())
        fs.push([`${nm}-${j + 1}.${R[i].ext}`, await bytes(R[i].b)]);
      save(zip(fs), nm + "-images.zip");
    }
    say("Downloaded");
  };
  function pages() {
    const P = [0, 1].map(() => mkc(840, 1188));
    let x = P[0].getContext("2d");
    const T = (t, X, Y, s, c, w) => {
        x.font = `${w || 800} ${s}px ${FONT}`;
        x.letterSpacing = -s * 0.04 + "px";
        x.fillStyle = c;
        x.fillText(t, X, Y);
      },
      L = (X, Y, w, n) => {
        x.fillStyle = "#c9cdc4";
        for (let i = 0; i < n; i++)
          x.fillRect(X, Y + i * 30, i === n - 1 ? w * 0.6 : w, 9);
      };
    x.fillStyle = "#fbfaf4";
    x.fillRect(0, 0, 840, 1188);
    x.drawImage(pic(0, 1200, 760), 0, 0, 840, 532);
    T("Slow roads", 60, 650, 104, "#251c3c");
    T("The autumn issue", 62, 712, 38, "#a34f6b", 500);
    L(60, 790, 430, 9);
    x.drawImage(pic(3, 500, 500), 540, 868, 240, 240);
    x = P[1].getContext("2d");
    x.fillStyle = "#fbfaf4";
    x.fillRect(0, 0, 840, 1188);
    x.drawImage(pic(1, 900, 1100), 60, 68, 360, 440);
    T("Clay", 460, 130, 70, "#251c3c");
    L(460, 180, 320, 11);
    x.drawImage(pic(2, 1200, 800), 60, 628, 720, 480);
    T("After dark", 60, 590, 54, "#251c3c");
    return P;
  }
  async function demo() {
    const p = $("#pv");
    p.innerHTML = "";
    pages()
      .reverse()
      .forEach((c) => {
        c.setAttribute("role", "img");
        c.setAttribute("aria-label", "Page of the sample magazine");
        p.appendChild(c);
      });
    run(await sample(), "sample");
  }
  $("#again").onclick = demo;
  const go = () => demo();
  go();
  fontsReady(() => {
    if (nm === "sample" && $("#pv canvas")) {
      const p = $("#pv");
      p.innerHTML = "";
      pages()
        .reverse()
        .forEach((c) => p.appendChild(c));
    }
  });
  {
    const a = pic(0, 1280, 840),
      t = mkc(96, 63);
    t.getContext("2d").drawImage(a, 0, 0, 96, 63);
    const x = $("#v1").getContext("2d");
    x.imageSmoothingQuality = "low";
    x.drawImage(t, 34, 14, 46, 30, 0, 0, 640, 420);
    $("#v2")
      .getContext("2d")
      .drawImage(
        a,
        (34 / 96) * 1280,
        (14 / 63) * 840,
        (46 / 96) * 1280,
        (30 / 63) * 840,
        0,
        0,
        640,
        420,
      );
  }

  return () => R.forEach((r) => URL.revokeObjectURL(r.u));
}

const CSS = String.raw`@import url("https://fonts.googleapis.com/css2?family=Inter:wght@100..900&display=swap");
.pix { --bg:#010404;--panel:#071112;--panel2:#0c1a1b;--line:#17302f;--line2:#2a4c4b;--ink:#fff;--mute:#a3b3b6;--dim:#74838d;--teal:#23b5b8;--aqua:#4fe0dd;--r:20px;color-scheme:dark }
.pix * { box-sizing:border-box }
.pix { background:var(--bg);color:var(--ink);font-family:"Inter Variable",Inter,system-ui,sans-serif;font-size:17px;line-height:1.6;-webkit-font-smoothing:antialiased;overflow-x:clip;position:relative }
:where(.pix) :where(a) { color:inherit;text-decoration:none }
.pix a:hover { color:var(--aqua) }
:where(.pix) :where(button,input) { font:inherit;color:inherit }
:where(.pix) button { cursor:pointer }
.pix :focus-visible { outline:2px solid var(--aqua);outline-offset:3px }
:where(.pix) :where(h1,h2,h3,p,ul,ol,dl,dd,figure) { margin:0;padding:0 }
:where(.pix) :where(ul,ol) { list-style:none }
.pix .wrap { width:100%;max-width:1280px;margin:0 auto;padding:0 40px }
.pix .sky { position:absolute;inset:0 0 auto 0;height:980px;pointer-events:none;background:radial-gradient(620px 520px at 88% 12%,rgba(24,92,94,.55),transparent 70%),radial-gradient(720px 560px at 12% 46%,rgba(18,72,74,.5),transparent 70%) }
.pix .sky:after { content:"";position:absolute;inset:0;background:linear-gradient(rgba(120,220,220,.07) 1px,transparent 1px) 0 0/70px 70px,linear-gradient(90deg,rgba(120,220,220,.07) 1px,transparent 1px) 0 0/70px 70px;-webkit-mask-image:linear-gradient(#000,transparent 85%);mask-image:linear-gradient(#000,transparent 85%) }
.pix .btn { display:inline-flex;align-items:center;justify-content:center;gap:10px;min-height:52px;padding:0 30px;border-radius:99px;border:1px solid var(--line2);background:rgba(1,4,4,.5);font-size:16px;font-weight:600;white-space:nowrap;transition:background .15s,border-color .15s }
.pix .btn:hover { border-color:var(--aqua);color:#fff }
.pix .btn.go { background:var(--teal);border-color:var(--teal);color:#001314;box-shadow:0 0 34px rgba(35,181,184,.38) }
.pix .btn.go:hover { background:var(--aqua);border-color:var(--aqua);color:#001314 }
.pix .btn.sm { min-height:44px;padding:0 20px;font-size:15px;box-shadow:none }
.pix .btn:disabled { opacity:.45;cursor:not-allowed }
.pix h1 { font-size:clamp(40px,6vw,82px);line-height:1.03;letter-spacing:-.045em;font-weight:700;text-wrap:balance }
.pix h1 span { display:block }
.pix h1 span+span,
.pix h2 span+span { color:var(--dim) }
.pix h2 { font-size:clamp(30px,4vw,52px);line-height:1.08;letter-spacing:-.038em;font-weight:700;text-wrap:balance }
.pix h2 span { display:block }
:where(.pix) h3 { font-size:20px;line-height:1.3;letter-spacing:-.015em;font-weight:650 }
.pix .lead { font-size:clamp(17px,1.5vw,20px);line-height:1.55;color:var(--mute);max-width:58ch;text-wrap:pretty }
.pix .mute { color:var(--mute) }
.pix .small { font-size:14px;line-height:1.5 }
.pix .cta { display:flex;flex-wrap:wrap;gap:14px }
.pix .sec { position:relative;padding:120px 0 0 }
.pix .head { display:grid;gap:18px;margin-bottom:52px }
.pix .panel { background:var(--panel);border:1px solid var(--line);border-radius:var(--r) }
.pix .seg { display:flex;flex-wrap:wrap;gap:6px }
.pix .seg button { min-height:44px;padding:0 15px;border-radius:10px;border:1px solid var(--line);background:var(--panel2);font-size:14px;font-weight:550;color:var(--mute) }
.pix .seg button:hover { border-color:var(--line2);color:#fff }
.pix .seg button[aria-pressed=true] { background:#0d3536;border-color:var(--teal);color:#fff }
.pix .lab { display:block;font-size:14px;font-weight:600;margin-bottom:9px }
.pix .row { display:flex;justify-content:space-between;align-items:baseline;gap:12px }
.pix .row output { font-size:14px;color:var(--aqua);font-variant-numeric:tabular-nums }
.pix .field { width:100%;min-height:52px;padding:0 18px;border-radius:12px;border:1px solid var(--line2);background:#030a0b;font-size:16px }
.pix .field::placeholder { color:#7f9094 }
.pix input[type=range] { -webkit-appearance:none;appearance:none;width:100%;height:32px;background:none;margin:0;display:block;cursor:pointer }
.pix input[type=range]::-webkit-slider-runnable-track { height:4px;border-radius:4px;background:var(--line2) }
.pix input[type=range]::-moz-range-track { height:4px;border-radius:4px;background:var(--line2) }
.pix input[type=range]::-webkit-slider-thumb { -webkit-appearance:none;width:20px;height:20px;margin-top:-8px;border-radius:50%;background:var(--aqua);border:4px solid #06292a }
.pix input[type=range]::-moz-range-thumb { width:13px;height:13px;border-radius:50%;background:var(--aqua);border:4px solid #06292a }
.pix input[type=color] { width:44px;height:44px;padding:0;border:1px solid var(--line2);border-radius:10px;background:none;overflow:hidden;cursor:pointer }
.pix input[type=color]::-webkit-color-swatch-wrapper { padding:0 }
.pix input[type=color]::-webkit-color-swatch { border:0 }
.pix input[type=color]::-moz-color-swatch { border:0 }
.pix .steps { display:grid;grid-template-columns:repeat(3,minmax(0,1fr));border-top:1px solid var(--line2) }
.pix .steps li { padding:28px 36px 0 0 }
.pix .steps li+li { padding-left:36px;border-left:1px solid var(--line) }
.pix .steps b { display:block;font-size:44px;line-height:1;letter-spacing:-.04em;color:var(--teal);margin-bottom:22px }
.pix .steps p { margin-top:8px;color:var(--mute);max-width:36ch }
.pix .end { margin-top:130px;border-top:1px solid var(--line);background:radial-gradient(760px 380px at 50% 100%,rgba(24,92,94,.6),transparent 72%) }
.pix .end .wrap { padding-top:104px;padding-bottom:104px;display:grid;justify-items:center;text-align:center;gap:26px }
.pix .sr { position:absolute;width:1px;height:1px;overflow:hidden;clip-path:inset(50%);white-space:nowrap }
@media (max-width:900px) {
.pix .wrap { padding:0 20px }
.pix .sec { padding-top:88px }
.pix .head { margin-bottom:36px }
.pix .steps { grid-template-columns:minmax(0,1fr);border:0 }
.pix .steps li,
.pix .steps li+li { border:0;border-top:1px solid var(--line2);padding:22px 0 26px;display:grid;grid-template-columns:56px 1fr;column-gap:8px }
.pix .steps b { font-size:36px;grid-row:span 2 }
}
@media (prefers-reduced-motion:reduce) {
.pix * { transition:none!important;animation:none!important }
}
.pix .hero { position:relative;padding:68px 0 0 }
.pix .top { display:grid;gap:26px;margin-bottom:48px }
.pix .top.split { grid-template-columns:minmax(0,1.5fr) minmax(0,1fr);gap:56px;align-items:end }
.pix .top.split .lead { margin-bottom:26px }
.pix .top.mid { justify-items:center;text-align:center }
.pix .top.mid .cta { justify-content:center }
.pix .top .under { display:flex;flex-wrap:wrap;gap:24px 60px;align-items:center;justify-content:space-between }
.pix .work { display:grid;grid-template-columns:minmax(0,1fr) 324px;overflow:hidden;box-shadow:0 0 100px rgba(20,90,92,.38) }
.pix .work.flip { grid-template-columns:324px minmax(0,1fr) }
.pix .stage { min-width:0;position:relative;background:#0b1213 }
.pix .side { padding:24px;display:grid;gap:22px;align-content:start;min-width:0 }
.pix .work>.side+.stage,
.pix .work>.stage+.side { border-left:1px solid var(--line) }
.pix .side .seg button { padding:0 12px }
.pix .side .btn { padding:0 14px }
.pix .acts { display:grid;gap:8px }
.pix .acts.two { grid-template-columns:repeat(2,minmax(0,1fr)) }
.pix .note { margin-top:18px;color:var(--mute);font-size:15px;max-width:84ch }
.pix .tog { display:flex;justify-content:space-between;align-items:center;gap:14px;width:100%;min-height:44px;padding:0;border:0;background:none;font-size:14px;font-weight:600;text-align:left }
.pix .tog i { flex:none;width:44px;height:26px;border-radius:99px;background:#1d3334;border:1px solid var(--line2);position:relative }
.pix .tog i:after { content:"";position:absolute;left:3px;top:3px;width:18px;height:18px;border-radius:50%;background:#8fa3a6;transition:transform .15s }
.pix .tog[aria-pressed=true] i { background:var(--teal);border-color:var(--teal) }
.pix .tog[aria-pressed=true] i:after { transform:translateX(18px);background:#001314 }
.pix .pick { display:flex;align-items:center;justify-content:center;min-height:48px;padding:0 14px;border-radius:12px;border:1px dashed var(--line2);font-size:14px;font-weight:600;cursor:pointer;text-align:center }
.pix .pick:hover { border-color:var(--aqua) }
.pix .pick:focus-within { outline:2px solid var(--aqua);outline-offset:3px }
.pix .cols2 { display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:14px }
.pix .clr { display:flex;align-items:center;gap:10px;font-size:14px;font-weight:600 }
.pix .duo { display:grid;grid-template-columns:minmax(0,1fr) minmax(0,1.25fr);gap:80px;align-items:center }
.pix .duo .head { margin:0 }
.pix .list { border-top:1px solid var(--line2) }
.pix .list>* { padding:22px 0;border-bottom:1px solid var(--line) }
.pix .list p,
.pix .list dd { color:var(--mute);margin-top:6px;max-width:58ch }
.pix .list dt { font-size:20px;font-weight:650;letter-spacing:-.015em }
.pix .feat { display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:44px 48px }
.pix .feat p { color:var(--mute);margin-top:8px }
.pix .code { margin:0;padding:22px;overflow:auto;font:13.500px/1.65 ui-monospace,SFMono-Regular,Menlo,Consolas,monospace;color:#cfe3e3;background:#030a0b;white-space:pre;tab-size:2 }
@media (max-width:1000px) {
.pix .work,
.pix .work.flip,
.pix .duo,
.pix .top.split { grid-template-columns:minmax(0,1fr) }
.pix .duo { gap:40px }
.pix .top.split { gap:26px }
.pix .work>.side+.stage,
.pix .work>.stage+.side { border-left:0;border-top:1px solid var(--line) }
.pix .feat { grid-template-columns:repeat(2,minmax(0,1fr)) }
}
@media (max-width:900px) {
.pix .hero { padding-top:40px }
}
@media (max-width:620px) {
.pix .feat { grid-template-columns:minmax(0,1fr);gap:28px }
.pix .side { padding:20px 18px }
}
.pix .x { display:grid;grid-template-columns:minmax(0,.82fr) minmax(0,1.18fr);overflow:hidden;box-shadow:0 0 100px rgba(20,90,92,.38) }
.pix .pages { background:#15191a;padding:30px;min-height:620px;display:flex;flex-direction:column;gap:22px }
.pix .pv { flex:1;display:grid;place-items:center;position:relative }
.pix .pv canvas { width:min(58%,250px);height:auto;display:block;box-shadow:0 14px 34px rgba(0,0,0,.5);position:absolute;left:50%;top:50% }
.pix .pv canvas:nth-child(1) { transform:translate(-72%,-54%) rotate(-7deg) }
.pix .pv canvas:nth-child(2) { transform:translate(-28%,-46%) rotate(5deg) }
.pix .pv .doc { text-align:center;color:#cfdcdc;font-size:16px;overflow-wrap:anywhere }
.pix .pv .doc svg { width:92px;height:112px;display:block;margin:0 auto 18px }
.pix .got { border-left:1px solid var(--line);padding:26px;display:flex;flex-direction:column;gap:20px;min-width:0 }
.pix .got header { display:flex;justify-content:space-between;gap:12px;align-items:center;flex-wrap:wrap;min-height:44px }
.pix .im { display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:14px;overflow:auto;max-height:510px;padding:4px;align-content:start;flex:1 }
.pix .im button { padding:0;border:0;background:none;text-align:left;font-size:14px;color:var(--mute) }
.pix .im .t { height:190px;border-radius:12px;overflow:hidden;background:repeating-conic-gradient(#1c2829 0 25%,#142021 0 50%) 0 0/18px 18px;display:grid;place-items:center;margin-bottom:8px;position:relative }
.pix .im .t img { position:absolute;inset:0;width:100%;height:100%;object-fit:contain;display:block }
.pix .im .t:after { content:"";z-index:1;display:grid;place-items:center;font-size:14px;line-height:1;font-weight:800;color:#001314;position:absolute;right:10px;top:10px;width:24px;height:24px;border-radius:50%;border:2px solid #fff;background:rgba(0,0,0,.4) }
.pix .im button[aria-pressed=true] .t { outline:2px solid var(--aqua);outline-offset:2px }
.pix .im button[aria-pressed=true] .t:after { content:"✓";background:var(--aqua);border-color:var(--aqua) }
.pix .drop { outline:3px dashed var(--aqua);outline-offset:-12px }
.pix .vs { display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:24px }
.pix .vs canvas { width:100%;height:auto;border-radius:16px;display:block }
.pix .vs h3 { margin-top:18px }
.pix .vs p { color:var(--mute);margin-top:4px;max-width:46ch }
@media (max-width:1000px) {
.pix .x { grid-template-columns:minmax(0,1fr) }
.pix .pages { min-height:420px }
.pix .got { border-left:0;border-top:1px solid var(--line);padding:20px 16px }
.pix .im .t { height:130px }
}
@media (max-width:620px) {
.pix .vs { grid-template-columns:minmax(0,1fr) }
}
.pix .hero { padding-top:144px }
.pix #try, .pix .sec { scroll-margin-top:96px }
@media (max-width:900px) { .pix .hero { padding-top:112px } }
`;
