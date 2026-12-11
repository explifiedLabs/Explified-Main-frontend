import React, { useEffect, useRef, useState, useCallback } from "react";

const PALETTES = {
  brand: ["#23b5b5", "#FFC857", "#58D3FF", "#C6F25A", "#8B6CFF"],
  pastel: ["#FFB3C6", "#FFE29A", "#A8E6FF", "#D9F99D", "#D4C5FF"],
  neon: ["#FF2E88", "#00F0FF", "#CCFF00", "#FF9F1C", "#B026FF"],
  gold: ["#FFD166", "#F4B400", "#FFF1B8", "#E8A317", "#FFFFFF"],
};

const MARQUEE_TAGS = [
  { lead: "Order confirmed", text: "thank-you page" },
  { lead: "Black Friday", text: "storefront takeover" },
  { lead: "Product launch", text: "page load" },
  { lead: "New Year", text: "countdown" },
  { lead: "Newsletter signup", text: "custom event" },
  { lead: "Free shipping unlocked", text: "cart milestone" },
  { lead: "Birthday discount", text: "applied" },
  { lead: "Loyalty tier", text: "reached" },
  { lead: "Flash sale", text: "starts now" },
  { lead: "Pre-order", text: "placed" },
];

const FAQ_ITEMS = [
  {
    q: "Is ConfettiFlow really free?",
    a: "Yes. ConfettiFlow (also called Confetti Maker) is listed as a free app on the Shopify App Store, developed by Explified.",
    defaultOpen: true,
  },
  {
    q: "Will confetti animations slow down my Shopify store?",
    a: "The effects use lightweight animations built to run without disrupting the customer journey. You also control frequency, so an effect can show once per session instead of on every page.",
  },
  {
    q: "Where can confetti be triggered?",
    a: "On order success (the thank-you page), on page load, or on custom store events you define. Timing and display behavior are set in the admin dashboard.",
  },
  {
    q: "Does it work with my theme?",
    a: "ConfettiFlow is built to work seamlessly with Shopify themes and is managed from the Shopify admin with a live preview, so you can see how it looks on your store before publishing.",
  },
  {
    q: "Can I use it for seasonal campaigns like BFCM or New Year?",
    a: "Yes. Page-load effects are a natural fit for Black Friday, Cyber Monday, Christmas, New Year and product launches. Change colors to match the season and switch effects off when the campaign ends.",
  },
  {
    q: "What data does the app access?",
    a: "The App Store listing shows the app requests store owner contact details and access to products and collections. Full details are in the developer's privacy policy.",
  },
];

export default function ConfettiFlowLanding() {
  const [effect, setEffect] = useState("burst");
  const [palette, setPalette] = useState("brand");
  const [intensity, setIntensity] = useState(2);
  const [showThanks, setShowThanks] = useState(false);
  const [pgNote, setPgNote] = useState(
    "Tip: the real app lets you set these from the admin, with a live preview, before publishing to your theme.",
  );
  const [imgVisible, setImgVisible] = useState(true);

  const canvasRef = useRef(null);
  const playgroundRef = useRef(null);
  const partsRef = useRef([]);
  const rafRef = useRef(null);
  const timersRef = useRef([]);
  const sizeRef = useRef({ w: 0, h: 0 });
  const stateRef = useRef({ effect: "burst", palette: "brand", intensity: 2 });

  useEffect(() => {
    stateRef.current = { effect, palette, intensity };
  }, [effect, palette, intensity]);

  const reduceMotion = useCallback(() => {
    if (typeof window === "undefined" || !window.matchMedia) return false;
    return window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  }, []);

  const frame = useCallback(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    const { w: W, h: H } = sizeRef.current;
    const parts = partsRef.current;

    ctx.clearRect(0, 0, W, H);
    for (let i = parts.length - 1; i >= 0; i--) {
      const p = parts[i];
      p.life++;
      p.vx *= p.drag;
      p.vy = p.vy * p.drag + p.g;
      p.x += p.vx + Math.sin(p.life * 0.1) * p.wob * 0.3;
      p.y += p.vy;
      p.rot += p.rv;
      p.tilt += p.ts;
      const a =
        p.life > p.max * 0.75
          ? 1 - (p.life - p.max * 0.75) / (p.max * 0.25)
          : 1;
      if (p.life >= p.max || p.y > H + 30) {
        parts.splice(i, 1);
        continue;
      }
      ctx.save();
      ctx.globalAlpha = Math.max(0, a);
      ctx.translate(p.x, p.y);
      ctx.rotate(p.rot);
      const sx = Math.cos(p.tilt);
      ctx.scale(1, Math.max(0.15, Math.abs(sx)));
      ctx.fillStyle = p.color;
      if (p.shape === "circle") {
        ctx.beginPath();
        ctx.arc(0, 0, p.h * 0.6, 0, Math.PI * 2);
        ctx.fill();
      } else if (p.shape === "ribbon") {
        ctx.fillRect(-p.w * 0.8, -p.h * 0.3, p.w * 1.6, p.h * 0.6);
      } else {
        ctx.fillRect(-p.w / 2, -p.h / 2, p.w, p.h);
      }
      ctx.restore();
    }

    if (parts.length) {
      rafRef.current = requestAnimationFrame(frame);
    } else {
      rafRef.current = null;
      ctx.clearRect(0, 0, W, H);
    }
  }, []);

  const emit = useCallback(
    (o) => {
      const reduce = reduceMotion();
      const colors = PALETTES[stateRef.current.palette];
      const n = Math.round(o.count * (reduce ? 0.35 : 1));
      const shapes = ["rect", "rect", "circle", "ribbon"];
      const rnd = (a, b) => a + Math.random() * (b - a);

      for (let i = 0; i < n; i++) {
        const ang =
          ((o.angle + rnd(-o.spread / 2, o.spread / 2)) * Math.PI) / 180;
        const sp = rnd(o.speed * 0.45, o.speed);
        partsRef.current.push({
          x: o.x,
          y: o.y,
          vx: Math.cos(ang) * sp,
          vy: -Math.sin(ang) * sp,
          g: o.gravity,
          drag: o.drag,
          w: rnd(6, 11),
          h: rnd(4, 7),
          rot: rnd(0, Math.PI * 2),
          rv: rnd(-0.25, 0.25),
          tilt: rnd(0, Math.PI * 2),
          ts: rnd(0.08, 0.18),
          shape: shapes[Math.floor(Math.random() * shapes.length)],
          color: colors[Math.floor(Math.random() * colors.length)],
          life: 0,
          max: rnd(o.ttl * 0.7, o.ttl),
          wob: rnd(0.3, 1.2),
        });
      }
      if (!rafRef.current) {
        rafRef.current = requestAnimationFrame(frame);
      }
    },
    [frame, reduceMotion],
  );

  const later = useCallback((fn, ms) => {
    const id = setTimeout(fn, ms);
    timersRef.current.push(id);
    return id;
  }, []);

  const fire = useCallback(
    (effectOverride) => {
      const { w: W, h: H } = sizeRef.current;
      if (!W || !H) return;
      const activeEffect = effectOverride || stateRef.current.effect;
      const k = stateRef.current.intensity;
      const reduce = reduceMotion();
      const rnd = (a, b) => a + Math.random() * (b - a);

      switch (activeEffect) {
        case "cannons":
          emit({
            x: 0,
            y: H,
            count: 55 * k,
            angle: 62,
            spread: 50,
            speed: 16,
            gravity: 0.32,
            drag: 0.955,
            ttl: 150,
          });
          emit({
            x: W,
            y: H,
            count: 55 * k,
            angle: 118,
            spread: 50,
            speed: 16,
            gravity: 0.32,
            drag: 0.955,
            ttl: 150,
          });
          break;
        case "rain": {
          const rounds = reduce ? 4 : 14;
          for (let r = 0; r < rounds; r++) {
            later(() => {
              for (let j = 0; j < 6 * k; j++) {
                emit({
                  x: rnd(0, W),
                  y: -12,
                  count: 1,
                  angle: 270,
                  spread: 30,
                  speed: 2.2,
                  gravity: 0.06,
                  drag: 0.995,
                  ttl: 260,
                });
              }
            }, r * 160);
          }
          break;
        }
        case "fireworks": {
          const shots = reduce ? 2 : 4;
          for (let s = 0; s < shots; s++) {
            later(() => {
              emit({
                x: rnd(W * 0.2, W * 0.8),
                y: rnd(H * 0.2, H * 0.55),
                count: 45 * k,
                angle: 90,
                spread: 360,
                speed: 9,
                gravity: 0.18,
                drag: 0.94,
                ttl: 120,
              });
            }, s * 280);
          }
          break;
        }
        default:
          emit({
            x: W / 2,
            y: H * 0.5,
            count: 70 * k,
            angle: 90,
            spread: 360,
            speed: 10,
            gravity: 0.26,
            drag: 0.95,
            ttl: 130,
          });
      }
    },
    [emit, later, reduceMotion],
  );

  const simulate = useCallback(
    (kind) => {
      if (kind === "order") {
        setShowThanks(true);
        later(() => fire(), 180);
        setPgNote(
          "Order success: fires on the thank-you page right after checkout.",
        );
      } else if (kind === "load") {
        setShowThanks(false);
        fire();
        setPgNote(
          "Page load: runs when the storefront opens. Frequency is yours to set.",
        );
      } else if (kind === "cart") {
        setShowThanks(false);
        fire();
        setPgNote('Custom event: this one fired on "Add to cart".');
      } else {
        setShowThanks(false);
        fire();
        setPgNote(
          "Custom event: wire it to signups, milestones or anything your theme emits.",
        );
      }
    },
    [fire, later],
  );

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const DPR = Math.min(window.devicePixelRatio || 1, 2);

    const resize = () => {
      if (!canvasRef.current) return;
      const r = canvasRef.current.getBoundingClientRect();
      sizeRef.current = { w: r.width, h: r.height };
      canvasRef.current.width = r.width * DPR;
      canvasRef.current.height = r.height * DPR;
      const ctx = canvasRef.current.getContext("2d");
      ctx.setTransform(DPR, 0, 0, DPR, 0, 0);
    };

    resize();
    window.addEventListener("resize", resize);

    if (!reduceMotion()) {
      later(() => fire("cannons"), 700);
    }

    return () => {
      window.removeEventListener("resize", resize);
      if (rafRef.current) cancelAnimationFrame(rafRef.current);
      timersRef.current.forEach(clearTimeout);
    };
  }, [fire, later, reduceMotion]);

  const handleSelectEffect = (nextEffect) => {
    setEffect(nextEffect);
    stateRef.current.effect = nextEffect;
    fire(nextEffect);
  };

  const handleSelectPalette = (nextPalette) => {
    setPalette(nextPalette);
    stateRef.current.palette = nextPalette;
    fire();
  };

  const handleScrollAndSimulate = (kind, delay = 500) => {
    const reduce = reduceMotion();
    playgroundRef.current?.scrollIntoView({
      behavior: reduce ? "auto" : "smooth",
      block: "center",
    });
    later(() => simulate(kind), reduce ? 0 : delay);
  };

  return (
    <div className="cf-landing">
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Bricolage+Grotesque:opsz,wght@12..96,400;12..96,500;12..96,600;12..96,700;12..96,800&display=swap');

        .cf-landing {
          --cf-bg: #120F1C;
          --cf-bg-2: #1A1626;
          --cf-surface: #221C33;
          --cf-surface-2: #2B2442;
          --cf-line: rgba(255, 255, 255, 0.10);
          --cf-line-strong: rgba(255, 255, 255, 0.24);
          --cf-text: #F4F0FA;
          --cf-muted: #A89FBE;
          --cf-faint: #6E6688;
          --cf-accent: #23b5b5;
          --cf-accent-ink: #06201F;
          --cf-accent-hover: #3CC9C9;
          --cf-lime: #C6F25A;
          --cf-sky: #58D3FF;
          --cf-gold: #FFC857;
          --cf-violet: #8B6CFF;
          --cf-shadow: 0 24px 60px -24px rgba(0, 0, 0, 0.6);
          --cf-r-sm: 8px;
          --cf-r-md: 14px;
          --cf-r-lg: 22px;
          --cf-r-pill: 999px;

          background: var(--cf-bg);
          color: var(--cf-text);
          font-family: "Bricolage Grotesque", ui-sans-serif, system-ui, -apple-system, "Segoe UI", Roboto, sans-serif;
          font-optical-sizing: auto;
          font-size: 17px;
          line-height: 1.55;
          -webkit-font-smoothing: antialiased;
          overflow-x: hidden;
        }

        .cf-landing *, .cf-landing *::before, .cf-landing *::after {
          box-sizing: border-box;
        }

        .cf-landing img, .cf-landing svg, .cf-landing canvas {
          display: block;
          max-width: 100%;
        }

        .cf-landing a {
          color: inherit;
          text-decoration: none;
        }

        .cf-landing h1, .cf-landing h2, .cf-landing h3, .cf-landing p {
          margin: 0;
        }

        .cf-landing h1, .cf-landing h2, .cf-landing h3 {
          font-weight: 700;
          letter-spacing: -0.02em;
          line-height: 1.08;
          text-wrap: balance;
        }

        .cf-landing h2 {
          font-size: clamp(1.9rem, 1.2rem + 2.4vw, 3rem);
        }

        .cf-landing h3 {
          font-size: 1.2rem;
          letter-spacing: -0.01em;
        }

        .cf-landing p {
          text-wrap: pretty;
        }

        .cf-muted {
          color: var(--cf-muted);
        }

        .cf-wrap {
          width: min(1180px, 100% - 2rem);
          margin-inline: auto;
        }

        .cf-landing :focus-visible {
          outline: 2px solid var(--cf-sky);
          outline-offset: 3px;
          border-radius: var(--cf-r-sm);
        }

        /* Buttons - high specificity to prevent global/Tailwind overrides */
        .cf-landing .cf-btn {
          display: inline-flex;
          align-items: center;
          gap: 0.55rem;
          padding: 0.9rem 1.35rem;
          border-radius: var(--cf-r-pill);
          font-family: inherit;
          font-weight: 600;
          line-height: 1;
          cursor: pointer;
          transition: background 0.18s, color 0.18s, transform 0.18s, border-color 0.18s;
          white-space: nowrap;
        }

        .cf-landing .cf-btn:active {
          transform: translateY(1px);
        }

        .cf-landing .cf-btn-primary,
        .cf-landing a.cf-btn-primary,
        .cf-landing button.cf-btn-primary {
          background-color: var(--cf-accent);
          color: #06201F;
          border: 1px solid var(--cf-accent);
        }

        .cf-landing .cf-btn-primary:hover,
        .cf-landing a.cf-btn-primary:hover,
        .cf-landing button.cf-btn-primary:hover {
          background-color: var(--cf-accent-hover);
          border-color: var(--cf-accent-hover);
          color: #06201F;
        }

        .cf-landing .cf-btn-ghost,
        .cf-landing a.cf-btn-ghost,
        .cf-landing button.cf-btn-ghost {
          background-color: transparent;
          color: var(--cf-text);
          border: 1px solid var(--cf-line-strong);
        }

        .cf-landing .cf-btn-ghost:hover,
        .cf-landing a.cf-btn-ghost:hover,
        .cf-landing button.cf-btn-ghost:hover {
          border-color: var(--cf-text);
          color: var(--cf-text);
        }

        .cf-landing .cf-btn-sm {
          padding: 0.65rem 1rem;
          font-size: 0.95rem;
        }

        /* Hero */
        .cf-hero {
          padding: clamp(3rem, 6vw, 6rem) 0 clamp(3rem, 5vw, 5rem);
        }

        .cf-hero-grid {
          display: grid;
          grid-template-columns: 1.05fr 0.95fr;
          gap: clamp(2rem, 4vw, 4.5rem);
          align-items: center;
        }

        .cf-hero h1 {
          font-size: clamp(2.7rem, 1.6rem + 4.6vw, 5.1rem);
          font-weight: 800;
          letter-spacing: -0.035em;
        }

        .cf-hero-lede {
          font-size: clamp(1.05rem, 1rem + 0.4vw, 1.25rem);
          color: var(--cf-muted);
          max-width: 52ch;
          margin-top: 1.4rem;
        }

        .cf-hero-cta {
          display: flex;
          flex-wrap: wrap;
          gap: 0.75rem;
          margin-top: 2rem;
        }

        .cf-hero-facts {
          display: flex;
          flex-wrap: wrap;
          gap: 1.2rem 2rem;
          margin-top: 2.4rem;
          padding-top: 1.4rem;
          border-top: 1px solid var(--cf-line);
          color: var(--cf-muted);
          font-size: 0.95rem;
        }

        .cf-hero-facts b {
          display: block;
          color: var(--cf-text);
          font-weight: 600;
        }

        /* Playground */
        .cf-playground {
          background: var(--cf-surface);
          border: 1px solid var(--cf-line);
          border-radius: var(--cf-r-lg);
          box-shadow: var(--cf-shadow);
          overflow: hidden;
        }

        .cf-pg-head {
          display: flex;
          align-items: center;
          justify-content: space-between;
          padding: 0.9rem 1.1rem;
          border-bottom: 1px solid var(--cf-line);
          font-size: 0.92rem;
          color: var(--cf-muted);
        }

        .cf-pg-head .cf-dot {
          display: inline-block;
          width: 8px;
          height: 8px;
          border-radius: 50%;
          background: var(--cf-lime);
          margin-right: 0.5rem;
          box-shadow: 0 0 0 4px color-mix(in srgb, var(--cf-lime) 20%, transparent);
        }

        .cf-pg-stage {
          position: relative;
          aspect-ratio: 16 / 11;
          background: var(--cf-bg-2);
          overflow: hidden;
        }

        .cf-pg-stage canvas {
          position: absolute;
          inset: 0;
          width: 100%;
          height: 100%;
          pointer-events: none;
          z-index: 3;
        }

        .cf-mini-shop {
          position: absolute;
          inset: 0;
          padding: clamp(0.9rem, 3%, 1.4rem);
          display: grid;
          grid-template-rows: auto 1fr;
          gap: 0.8rem;
        }

        .cf-mini-bar {
          display: flex;
          align-items: center;
          justify-content: space-between;
          font-size: 0.8rem;
          color: var(--cf-faint);
        }

        .cf-mini-bar span:first-child {
          font-weight: 700;
          color: var(--cf-muted);
        }

        .cf-mini-bar span:last-child {
          display: flex;
          gap: 0.6rem;
        }

        .cf-mini-card {
          align-self: center;
          display: grid;
          grid-template-columns: 1fr 1fr;
          gap: 1rem;
          background: var(--cf-surface);
          border: 1px solid var(--cf-line);
          border-radius: var(--cf-r-md);
          padding: 1rem;
        }

        .cf-mini-img {
          aspect-ratio: 1;
          border-radius: 10px;
          background:
            radial-gradient(60% 50% at 30% 30%, color-mix(in srgb, var(--cf-violet) 55%, transparent), transparent 70%),
            radial-gradient(50% 50% at 75% 75%, color-mix(in srgb, var(--cf-sky) 55%, transparent), transparent 70%),
            var(--cf-surface-2);
        }

        .cf-mini-info {
          display: flex;
          flex-direction: column;
          justify-content: center;
          gap: 0.45rem;
          min-width: 0;
        }

        .cf-mini-info strong {
          font-size: 1rem;
          letter-spacing: -0.01em;
        }

        .cf-mini-info .cf-price {
          color: var(--cf-muted);
          font-size: 0.9rem;
        }

        .cf-mini-info .cf-btn {
          margin-top: 0.3rem;
          justify-content: center;
        }

        .cf-thanks {
          position: absolute;
          inset: 0;
          z-index: 2;
          display: grid;
          place-items: center;
          text-align: center;
          padding: 1.5rem;
          background: var(--cf-bg-2);
          opacity: 0;
          visibility: hidden;
          transition: opacity 0.25s, visibility 0.25s;
        }

        .cf-thanks.show {
          opacity: 1;
          visibility: visible;
        }

        .cf-thanks h3 {
          font-size: clamp(1.3rem, 1rem + 1.5vw, 1.8rem);
          font-weight: 800;
          letter-spacing: -0.03em;
        }

        .cf-thanks p {
          color: var(--cf-muted);
          margin-top: 0.4rem;
          font-size: 0.95rem;
        }

        .cf-thanks .cf-btn {
          margin-top: 1rem;
        }

        .cf-pg-controls {
          padding: 1rem 1.1rem 1.1rem;
          display: grid;
          gap: 0.85rem;
          border-top: 1px solid var(--cf-line);
        }

        .cf-ctl {
          display: grid;
          grid-template-columns: 84px 1fr;
          align-items: center;
          gap: 0.6rem;
          font-size: 0.9rem;
        }

        .cf-ctl > span, .cf-ctl > label {
          color: var(--cf-muted);
        }

        .cf-chips {
          display: flex;
          flex-wrap: wrap;
          gap: 0.4rem;
        }

        .cf-landing .cf-chip {
          padding: 0.4rem 0.8rem;
          border-radius: var(--cf-r-pill);
          border: 1px solid var(--cf-line-strong);
          font-family: inherit;
          font-size: 0.85rem;
          font-weight: 500;
          color: var(--cf-muted);
          background: transparent;
          cursor: pointer;
          transition: all 0.15s;
        }

        .cf-landing .cf-chip:hover {
          color: var(--cf-text);
          border-color: var(--cf-text);
        }

        .cf-landing .cf-chip[aria-pressed="true"] {
          background-color: var(--cf-text);
          color: var(--cf-bg);
          border-color: var(--cf-text);
        }

        .cf-swatches {
          display: flex;
          gap: 0.4rem;
        }

        .cf-landing .cf-swatch {
          width: 30px;
          height: 30px;
          border-radius: 50%;
          border: 2px solid transparent;
          position: relative;
          cursor: pointer;
          padding: 0;
          transition: transform 0.15s;
        }

        .cf-landing .cf-swatch:hover {
          transform: scale(1.08);
        }

        .cf-landing .cf-swatch[aria-pressed="true"] {
          border-color: var(--cf-text);
        }

        .cf-landing .cf-swatch[aria-pressed="true"]::after {
          content: "";
          position: absolute;
          inset: -6px;
          border-radius: 50%;
          border: 1px solid var(--cf-line-strong);
        }

        .cf-landing input[type="range"] {
          width: 100%;
          accent-color: var(--cf-accent);
        }

        .cf-triggers-row {
          display: flex;
          flex-wrap: wrap;
          gap: 0.5rem;
          margin-top: 0.2rem;
        }

        .cf-pg-note {
          font-size: 0.8rem;
          color: var(--cf-faint);
        }

        /* Sections */
        .cf-section {
          padding: clamp(3.5rem, 7vw, 6.5rem) 0;
        }

        .cf-section-head {
          max-width: 34ch;
          margin-bottom: clamp(2rem, 4vw, 3rem);
        }

        .cf-section-head p {
          color: var(--cf-muted);
          margin-top: 1rem;
          font-size: 1.05rem;
          max-width: 52ch;
        }

        /* Triggers */
        .cf-triggers {
          display: grid;
          grid-template-columns: repeat(3, 1fr);
          gap: 0;
          border-top: 1px solid var(--cf-line);
        }

        .cf-trigger {
          padding: 1.8rem 1.6rem 1.8rem 0;
          border-right: 1px solid var(--cf-line);
        }

        .cf-trigger:nth-child(n+2) {
          padding-left: 1.6rem;
        }

        .cf-trigger:last-child {
          border-right: 0;
        }

        .cf-trigger svg {
          width: 38px;
          height: 38px;
          margin-bottom: 1.1rem;
        }

        .cf-trigger h3 {
          margin-bottom: 0.5rem;
        }

        .cf-trigger p {
          color: var(--cf-muted);
          font-size: 0.98rem;
        }

        .cf-trigger code {
          display: inline-block;
          margin-top: 0.9rem;
          padding: 0.3rem 0.6rem;
          border-radius: var(--cf-r-sm);
          background: var(--cf-surface-2);
          font-size: 0.82rem;
          font-family: ui-monospace, SFMono-Regular, Menlo, monospace;
          color: var(--cf-sky);
        }

        /* How it works */
        .cf-steps {
          display: grid;
          grid-template-columns: repeat(4, 1fr);
          gap: 1.2rem;
          counter-reset: step;
          list-style: none;
          padding: 0;
          margin: 0;
        }

        .cf-step {
          position: relative;
          padding: 1.4rem 0 0;
          border-top: 2px solid var(--cf-line);
        }

        .cf-step::before {
          counter-increment: step;
          content: counter(step);
          position: absolute;
          top: -14px;
          left: 0;
          width: 26px;
          height: 26px;
          border-radius: 50%;
          background: var(--cf-accent);
          color: var(--cf-accent-ink);
          font-weight: 700;
          font-size: 0.85rem;
          display: grid;
          place-items: center;
        }

        .cf-step h3 {
          margin-bottom: 0.4rem;
        }

        .cf-step p {
          color: var(--cf-muted);
          font-size: 0.95rem;
        }

        .cf-alt {
          background: var(--cf-bg-2);
          border-top: 1px solid var(--cf-line);
          border-bottom: 1px solid var(--cf-line);
        }

        /* Features */
        .cf-features {
          display: grid;
          grid-template-columns: repeat(3, 1fr);
          border: 1px solid var(--cf-line);
          border-radius: var(--cf-r-lg);
          overflow: hidden;
          background: var(--cf-surface);
        }

        .cf-feature {
          padding: 1.8rem;
          border-right: 1px solid var(--cf-line);
          border-bottom: 1px solid var(--cf-line);
        }

        .cf-feature:nth-child(3n) {
          border-right: 0;
        }

        .cf-feature:nth-last-child(-n+3) {
          border-bottom: 0;
        }

        .cf-feature .cf-glyph {
          width: 40px;
          height: 40px;
          border-radius: 10px;
          display: grid;
          place-items: center;
          margin-bottom: 1.1rem;
          font-weight: 800;
        }

        .cf-feature h3 {
          margin-bottom: 0.5rem;
        }

        .cf-feature p {
          color: var(--cf-muted);
          font-size: 0.96rem;
        }

        .cf-g1 { background: color-mix(in srgb, var(--cf-accent) 22%, transparent); color: var(--cf-accent); }
        .cf-g2 { background: color-mix(in srgb, var(--cf-gold) 22%, transparent); color: var(--cf-gold); }
        .cf-g3 { background: color-mix(in srgb, var(--cf-sky) 22%, transparent); color: var(--cf-sky); }
        .cf-g4 { background: color-mix(in srgb, var(--cf-lime) 22%, transparent); color: var(--cf-lime); }
        .cf-g5 { background: color-mix(in srgb, var(--cf-violet) 25%, transparent); color: var(--cf-violet); }
        .cf-g6 { background: color-mix(in srgb, var(--cf-text) 10%, transparent); color: var(--cf-text); }

        /* Screenshot */
        .cf-shot {
          display: grid;
          grid-template-columns: 0.9fr 1.1fr;
          gap: clamp(2rem, 4vw, 4rem);
          align-items: center;
        }

        .cf-shot figure {
          margin: 0;
          border: 1px solid var(--cf-line);
          border-radius: var(--cf-r-lg);
          overflow: hidden;
          box-shadow: var(--cf-shadow);
          background: var(--cf-surface);
        }

        .cf-shot figcaption {
          padding: 0.8rem 1rem;
          font-size: 0.85rem;
          color: var(--cf-muted);
          border-top: 1px solid var(--cf-line);
        }

        .cf-checklist {
          list-style: none;
          padding: 0;
          margin: 1.6rem 0 0;
          display: grid;
          gap: 0.8rem;
        }

        .cf-checklist li {
          display: flex;
          gap: 0.7rem;
          align-items: flex-start;
          color: var(--cf-muted);
        }

        .cf-checklist li::before {
          content: "";
          flex: none;
          width: 20px;
          height: 20px;
          border-radius: 50%;
          margin-top: 0.15rem;
          background: color-mix(in srgb, var(--cf-lime) 25%, transparent);
          background-image: url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 20 20' fill='none' stroke='%23C6F25A' stroke-width='2.2' stroke-linecap='round' stroke-linejoin='round'%3E%3Cpath d='M5 10.5l3.2 3L15 7'/%3E%3C/svg%3E");
          background-size: 14px;
          background-position: center;
          background-repeat: no-repeat;
        }

        /* Marquee */
        .cf-marquee {
          overflow: hidden;
          border-top: 1px solid var(--cf-line);
          border-bottom: 1px solid var(--cf-line);
          padding: 1rem 0;
          mask-image: linear-gradient(90deg, transparent, #000 8%, #000 92%, transparent);
          -webkit-mask-image: linear-gradient(90deg, transparent, #000 8%, #000 92%, transparent);
        }

        .cf-marquee-track {
          display: flex;
          gap: 0.6rem;
          width: max-content;
          animation: cf-scroll 38s linear infinite;
        }

        .cf-marquee:hover .cf-marquee-track {
          animation-play-state: paused;
        }

        .cf-tag {
          padding: 0.55rem 1rem;
          border-radius: var(--cf-r-pill);
          border: 1px solid var(--cf-line-strong);
          font-weight: 500;
          white-space: nowrap;
          color: var(--cf-muted);
        }

        .cf-tag em {
          font-style: normal;
          color: var(--cf-text);
        }

        @keyframes cf-scroll {
          to {
            transform: translateX(-50%);
          }
        }

        /* FAQ */
        .cf-faq {
          max-width: 760px;
        }

        .cf-faq details {
          border-top: 1px solid var(--cf-line);
        }

        .cf-faq details:last-child {
          border-bottom: 1px solid var(--cf-line);
        }

        .cf-faq summary {
          list-style: none;
          cursor: pointer;
          display: flex;
          justify-content: space-between;
          align-items: center;
          gap: 1rem;
          padding: 1.2rem 0;
          font-weight: 600;
          font-size: 1.08rem;
        }

        .cf-faq summary::-webkit-details-marker {
          display: none;
        }

        .cf-faq summary::after {
          content: "+";
          font-size: 1.5rem;
          font-weight: 400;
          color: var(--cf-muted);
          transition: transform 0.2s;
        }

        .cf-faq details[open] summary::after {
          transform: rotate(45deg);
        }

        .cf-faq details p {
          color: var(--cf-muted);
          padding: 0 0 1.3rem;
          max-width: 62ch;
        }

        /* Final CTA */
        .cf-cta-band {
          border: 1px solid var(--cf-line);
          border-radius: var(--cf-r-lg);
          padding: clamp(2.2rem, 5vw, 4rem);
          text-align: center;
          background:
            radial-gradient(60% 80% at 15% 100%, color-mix(in srgb, var(--cf-violet) 22%, transparent), transparent 60%),
            radial-gradient(50% 70% at 90% 0%, color-mix(in srgb, var(--cf-accent) 20%, transparent), transparent 60%),
            var(--cf-surface);
        }

        .cf-cta-band h2 {
          max-width: 20ch;
          margin-inline: auto;
        }

        .cf-cta-band p {
          color: var(--cf-muted);
          margin: 1rem auto 1.8rem;
          max-width: 48ch;
        }

        .cf-cta-band .cf-btns {
          display: flex;
          justify-content: center;
          flex-wrap: wrap;
          gap: 0.75rem;
        }

        /* Responsive */
        @media (max-width: 980px) {
          .cf-hero-grid { grid-template-columns: 1fr; }
          .cf-triggers { grid-template-columns: 1fr; }
          .cf-trigger { border-right: 0; border-bottom: 1px solid var(--cf-line); padding: 1.5rem 0; }
          .cf-trigger:nth-child(n+2) { padding-left: 0; }
          .cf-trigger:last-child { border-bottom: 0; }
          .cf-steps { grid-template-columns: 1fr 1fr; row-gap: 2.2rem; }
          .cf-features { grid-template-columns: 1fr 1fr; }
          .cf-feature:nth-child(3n) { border-right: 1px solid var(--cf-line); }
          .cf-feature:nth-child(2n) { border-right: 0; }
          .cf-feature:nth-last-child(-n+3) { border-bottom: 1px solid var(--cf-line); }
          .cf-feature:nth-last-child(-n+2) { border-bottom: 0; }
          .cf-shot { grid-template-columns: 1fr; }
        }

        @media (max-width: 760px) {
          .cf-steps, .cf-features { grid-template-columns: 1fr; }
          .cf-feature { border-right: 0 !important; border-bottom: 1px solid var(--cf-line) !important; }
          .cf-feature:last-child { border-bottom: 0 !important; }
          .cf-ctl { grid-template-columns: 1fr; gap: 0.35rem; }
          .cf-mini-card { grid-template-columns: 1fr; }
          .cf-mini-img { aspect-ratio: 16 / 7; }
        }

        @media (prefers-reduced-motion: reduce) {
          .cf-marquee-track { animation: none; }
          .cf-landing * { transition: none !important; }
        }
      `}</style>

      <main id="top">
        {/* HERO */}
        <section className="cf-hero" aria-labelledby="cf-hero-title">
          <div className="cf-wrap cf-hero-grid">
            <div>
              <h1 id="cf-hero-title">Turn every order into a celebration.</h1>
              <p className="cf-hero-lede">
                ConfettiFlow is a free Shopify confetti app that adds
                lightweight celebration effects to your storefront. Fire
                confetti on the thank-you page, on page load, or on any custom
                event, and manage every effect from a simple admin dashboard.
              </p>
              <div className="cf-hero-cta">
                <a
                  className="cf-btn cf-btn-primary"
                  href="https://apps.shopify.com/confetti-maker"
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  Install free on Shopify
                </a>
                <button
                  className="cf-btn cf-btn-ghost"
                  type="button"
                  onClick={() => handleScrollAndSimulate("order", 400)}
                >
                  Fire the demo
                </button>
              </div>
              <div className="cf-hero-facts" aria-label="Key facts">
                <div>
                  <b>Free</b>No plan, no trial clock
                </div>
                <div>
                  <b>Order success, page load, custom</b>Three trigger types
                </div>
                <div>
                  <b>Theme-friendly</b>Works with Shopify themes
                </div>
                <div>
                  <b>Lightweight</b>No heavy scripts
                </div>
              </div>
            </div>

            <div
              className="cf-playground"
              ref={playgroundRef}
              aria-label="Interactive confetti playground"
            >
              <div className="cf-pg-head">
                <span>
                  <span className="cf-dot" aria-hidden="true"></span>Live
                  playground, real confetti
                </span>
                <span>Your store, preview</span>
              </div>
              <div className="cf-pg-stage">
                <canvas ref={canvasRef} aria-hidden="true" />
                <div className="cf-mini-shop" aria-hidden="true">
                  <div className="cf-mini-bar">
                    <span>yourstore.myshopify.com</span>
                    <span>
                      <span>Shop</span>
                      <span>Cart (0)</span>
                    </span>
                  </div>
                  <div className="cf-mini-card">
                    <div className="cf-mini-img"></div>
                    <div className="cf-mini-info">
                      <strong>Aurora Desk Lamp</strong>
                      <span className="cf-price">$89.00 · In stock</span>
                      <button
                        className="cf-btn cf-btn-primary cf-btn-sm"
                        type="button"
                        onClick={() => simulate("cart")}
                      >
                        Add to cart
                      </button>
                    </div>
                  </div>
                </div>
                <div
                  className={`cf-thanks ${showThanks ? "show" : ""}`}
                  role="status"
                  aria-live="polite"
                >
                  <div>
                    <h3>Thank you, your order is confirmed!</h3>
                    <p>
                      Order #1042 is on its way. This is what your customers
                      see.
                    </p>
                    <button
                      className="cf-btn cf-btn-ghost cf-btn-sm"
                      type="button"
                      onClick={() => setShowThanks(false)}
                    >
                      Back to store
                    </button>
                  </div>
                </div>
              </div>
              <div className="cf-pg-controls">
                <div className="cf-ctl">
                  <span id="cf-lbl-effect">Effect</span>
                  <div
                    className="cf-chips"
                    role="group"
                    aria-labelledby="cf-lbl-effect"
                  >
                    {[
                      { id: "burst", label: "Burst" },
                      { id: "cannons", label: "Side cannons" },
                      { id: "rain", label: "Falling" },
                      { id: "fireworks", label: "Fireworks" },
                    ].map((item) => (
                      <button
                        key={item.id}
                        className="cf-chip"
                        type="button"
                        aria-pressed={effect === item.id}
                        onClick={() => handleSelectEffect(item.id)}
                      >
                        {item.label}
                      </button>
                    ))}
                  </div>
                </div>
                <div className="cf-ctl">
                  <span id="cf-lbl-palette">Colors</span>
                  <div
                    className="cf-swatches"
                    role="group"
                    aria-labelledby="cf-lbl-palette"
                  >
                    {[
                      {
                        id: "brand",
                        label: "Brand palette",
                        bg: "conic-gradient(#23b5b5 0 20%,#FFC857 0 40%,#58D3FF 0 60%,#C6F25A 0 80%,#8B6CFF 0)",
                      },
                      {
                        id: "pastel",
                        label: "Pastel palette",
                        bg: "conic-gradient(#FFB3C6 0 20%,#FFE29A 0 40%,#A8E6FF 0 60%,#D9F99D 0 80%,#D4C5FF 0)",
                      },
                      {
                        id: "neon",
                        label: "Neon palette",
                        bg: "conic-gradient(#FF2E88 0 20%,#00F0FF 0 40%,#CCFF00 0 60%,#FF9F1C 0 80%,#B026FF 0)",
                      },
                      {
                        id: "gold",
                        label: "Gold palette",
                        bg: "conic-gradient(#FFD166 0 25%,#F4B400 0 50%,#FFF1B8 0 75%,#E8A317 0)",
                      },
                    ].map((sw) => (
                      <button
                        key={sw.id}
                        className="cf-swatch"
                        type="button"
                        aria-pressed={palette === sw.id}
                        aria-label={sw.label}
                        style={{ background: sw.bg }}
                        onClick={() => handleSelectPalette(sw.id)}
                      />
                    ))}
                  </div>
                </div>
                <div className="cf-ctl">
                  <label htmlFor="cf-intensity">Intensity</label>
                  <input
                    type="range"
                    id="cf-intensity"
                    min="1"
                    max="3"
                    step="1"
                    value={intensity}
                    onChange={(e) => setIntensity(Number(e.target.value))}
                  />
                </div>
                <div className="cf-ctl">
                  <span id="cf-lbl-trigger">Simulate</span>
                  <div
                    className="cf-triggers-row"
                    role="group"
                    aria-labelledby="cf-lbl-trigger"
                  >
                    <button
                      className="cf-btn cf-btn-ghost cf-btn-sm"
                      type="button"
                      onClick={() => simulate("order")}
                    >
                      Order success
                    </button>
                    <button
                      className="cf-btn cf-btn-ghost cf-btn-sm"
                      type="button"
                      onClick={() => simulate("load")}
                    >
                      Page load
                    </button>
                    <button
                      className="cf-btn cf-btn-ghost cf-btn-sm"
                      type="button"
                      onClick={() => simulate("custom")}
                    >
                      Custom event
                    </button>
                  </div>
                </div>
                <p className="cf-pg-note">{pgNote}</p>
              </div>
            </div>
          </div>
        </section>

        {/* TRIGGERS */}
        <section
          className="cf-section"
          id="triggers"
          aria-labelledby="cf-triggers-title"
        >
          <div className="cf-wrap">
            <div className="cf-section-head">
              <h2 id="cf-triggers-title">
                Fire confetti exactly when it matters
              </h2>
              <p>
                Three trigger types cover the moments that shape how a customer
                remembers your store.
              </p>
            </div>
            <div className="cf-triggers">
              <article className="cf-trigger">
                <svg
                  viewBox="0 0 40 40"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  aria-hidden="true"
                >
                  <path d="M8 20l8 8 16-18" stroke="var(--cf-lime)" />
                  <circle
                    cx="20"
                    cy="20"
                    r="17"
                    stroke="var(--cf-line-strong)"
                  />
                </svg>
                <h3>Order success</h3>
                <p>
                  Celebrate on the thank-you page the moment a purchase
                  completes. A small burst of delight at the end of checkout is
                  the cheapest loyalty move you can make.
                </p>
                <code>trigger: order_success</code>
              </article>
              <article className="cf-trigger">
                <svg
                  viewBox="0 0 40 40"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  aria-hidden="true"
                >
                  <rect
                    x="5"
                    y="7"
                    width="30"
                    height="26"
                    rx="4"
                    stroke="var(--cf-line-strong)"
                  />
                  <path d="M5 14h30" stroke="var(--cf-line-strong)" />
                  <path d="M12 24l5-5 5 5 6-7" stroke="var(--cf-sky)" />
                </svg>
                <h3>Page load</h3>
                <p>
                  Announce a product drop, a Black Friday sale or New Year with
                  a storefront-wide effect. Control frequency so returning
                  visitors aren't hit every time.
                </p>
                <code>trigger: page_load</code>
              </article>
              <article className="cf-trigger">
                <svg
                  viewBox="0 0 40 40"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  aria-hidden="true"
                >
                  <path
                    d="M20 5v10M20 25v10M5 20h10M25 20h10"
                    stroke="var(--cf-line-strong)"
                  />
                  <circle cx="20" cy="20" r="5" stroke="var(--cf-accent)" />
                  <circle
                    cx="20"
                    cy="20"
                    r="2"
                    fill="var(--cf-accent)"
                    stroke="none"
                  />
                </svg>
                <h3>Custom events</h3>
                <p>
                  Add to cart, newsletter signup, a loyalty milestone, a quiz
                  result. If your theme can emit the event, ConfettiFlow can
                  celebrate it.
                </p>
                <code>trigger: custom_event</code>
              </article>
            </div>
          </div>
        </section>

        {/* HOW IT WORKS */}
        <section
          id="how"
          className="cf-section cf-alt"
          aria-labelledby="cf-how-title"
        >
          <div className="cf-wrap">
            <div className="cf-section-head">
              <h2 id="cf-how-title">Live in your store in four steps</h2>
              <p>
                No code, no theme edits by hand. Everything happens inside the
                Shopify admin.
              </p>
            </div>
            <ol className="cf-steps">
              <li className="cf-step">
                <h3>Install from the App Store</h3>
                <p>
                  One click from the Shopify App Store. ConfettiFlow is free, so
                  there's nothing to approve or budget.
                </p>
              </li>
              <li className="cf-step">
                <h3>Design your effect</h3>
                <p>
                  Pick colors, shapes, density and duration in the editor and
                  watch it play in the live preview.
                </p>
              </li>
              <li className="cf-step">
                <h3>Choose the trigger</h3>
                <p>
                  Order success, page load or a custom event. Set timing and how
                  often it should appear.
                </p>
              </li>
              <li className="cf-step">
                <h3>Publish to your theme</h3>
                <p>
                  Turn the effect on and it runs on your storefront, without
                  disrupting the shopping journey.
                </p>
              </li>
            </ol>
          </div>
        </section>

        {/* FEATURES */}
        <section
          className="cf-section"
          id="features"
          aria-labelledby="cf-features-title"
        >
          <div className="cf-wrap">
            <div className="cf-section-head">
              <h2 id="cf-features-title">
                Celebration effects that respect your store
              </h2>
              <p>
                Built for merchants who want delight without slowing the page or
                fighting their theme.
              </p>
            </div>
            <div className="cf-features">
              <article className="cf-feature">
                <div className="cf-glyph cf-g1" aria-hidden="true">
                  ✦
                </div>
                <h3>Live preview editor</h3>
                <p>
                  See every change instantly in the admin before it touches your
                  storefront.
                </p>
              </article>
              <article className="cf-feature">
                <div className="cf-glyph cf-g2" aria-hidden="true">
                  ◐
                </div>
                <h3>Fully customizable</h3>
                <p>
                  Colors, shapes, particle count, spread and duration. Match
                  your brand or go seasonal.
                </p>
              </article>
              <article className="cf-feature">
                <div className="cf-glyph cf-g3" aria-hidden="true">
                  ◷
                </div>
                <h3>Timing &amp; frequency control</h3>
                <p>
                  Delay the effect, run it once per session, or repeat it. You
                  decide what customers see.
                </p>
              </article>
              <article className="cf-feature">
                <div className="cf-glyph cf-g4" aria-hidden="true">
                  ⚡
                </div>
                <h3>Lightweight animations</h3>
                <p>
                  Designed to be light on page speed so confetti never costs you
                  a conversion.
                </p>
              </article>
              <article className="cf-feature">
                <div className="cf-glyph cf-g5" aria-hidden="true">
                  ▣
                </div>
                <h3>Works with Shopify themes</h3>
                <p>
                  Integrates with your existing theme and is managed from a
                  single dashboard.
                </p>
              </article>
              <article className="cf-feature">
                <div className="cf-glyph cf-g6" aria-hidden="true">
                  ❄
                </div>
                <h3>Seasonal &amp; promo ready</h3>
                <p>
                  Black Friday, Cyber Monday, Christmas, New Year, product
                  launches and flash sales.
                </p>
              </article>
            </div>
          </div>
        </section>

        {/* DASHBOARD */}
        <section className="cf-section cf-alt" aria-labelledby="cf-dash-title">
          <div className="cf-wrap cf-shot">
            <div>
              <h2 id="cf-dash-title">One dashboard for every celebration</h2>
              <p className="cf-muted" style={{ marginTop: "1rem" }}>
                Create, edit, schedule and switch effects from the admin. Each
                effect has its own trigger, look and display rules.
              </p>
              <ul className="cf-checklist">
                <li>Create and manage multiple confetti effects</li>
                <li>Edit with a live preview and customization options</li>
                <li>Control when and how often each effect appears</li>
                <li>Pause or remove an effect without touching theme code</li>
              </ul>
            </div>
            {imgVisible && (
              <figure>
                <img
                  src="https://cdn.shopify.com/app-store/listing_images/52c90499b09f59145f055fcaea861ab0/promotional_image/CNH10PqX3pEDEAE=.jpeg?height=720&quality=90&width=1280"
                  width="1280"
                  height="720"
                  loading="lazy"
                  alt="ConfettiFlow admin dashboard in Shopify for creating and managing confetti effects"
                  onError={() => setImgVisible(false)}
                />
                <figcaption>
                  The ConfettiFlow admin dashboard inside Shopify
                </figcaption>
              </figure>
            )}
          </div>
        </section>

        {/* MARQUEE */}
        <div
          className="cf-marquee"
          aria-label="Moments merchants celebrate with ConfettiFlow"
        >
          <div className="cf-marquee-track">
            {[...MARQUEE_TAGS, ...MARQUEE_TAGS].map((tag, idx) => (
              <span className="cf-tag" key={idx}>
                <em>{tag.lead}</em> {tag.text}
              </span>
            ))}
          </div>
        </div>

        {/* FAQ */}
        <section className="cf-section" id="faq" aria-labelledby="cf-faq-title">
          <div className="cf-wrap">
            <div className="cf-section-head">
              <h2 id="cf-faq-title">Questions merchants ask</h2>
            </div>
            <div className="cf-faq">
              {FAQ_ITEMS.map((item, idx) => (
                <details key={idx} open={item.defaultOpen}>
                  <summary>{item.q}</summary>
                  <p>{item.a}</p>
                </details>
              ))}
            </div>
          </div>
        </section>

        {/* FINAL CTA */}
        <section className="cf-section" aria-labelledby="cf-cta-title">
          <div className="cf-wrap">
            <div className="cf-cta-band">
              <h2 id="cf-cta-title">
                Give your customers a reason to smile at checkout.
              </h2>
              <p>
                Install ConfettiFlow free, design your first effect in minutes
                and publish it to your Shopify store today.
              </p>
              <div className="cf-btns">
                <a
                  className="cf-btn cf-btn-primary"
                  href="https://apps.shopify.com/confetti-maker"
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  Install free on Shopify
                </a>
                <button
                  className="cf-btn cf-btn-ghost"
                  type="button"
                  onClick={() => handleScrollAndSimulate("order", 500)}
                >
                  See it again
                </button>
              </div>
            </div>
          </div>
        </section>
      </main>
    </div>
  );
}
