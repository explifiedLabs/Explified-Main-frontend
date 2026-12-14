import React, { useEffect, useState } from "react";
import {
  ArrowRight,
  Bell,
  Check,
  Code2,
  MonitorSmartphone,
  Palette,
  Pencil,
  Sparkles,
  WandSparkles,
  LayoutTemplate,
} from "lucide-react";

const SHOPIFY_APP_URL = "https://apps.shopify.com/announcement-generator";
const EXPIFIED_URL = "https://explified.com";

const stripFacts = [
  { icon: Check, text: "Free on the Shopify App Store" },
  { icon: Sparkles, text: "Bring your own Gemini, GPT or Grok key" },
  { icon: MonitorSmartphone, text: "Mobile responsive by default" },
  { icon: Bell, text: "Launched November 2025" },
];

const featureItems = [
  {
    span: "col-span-6 lg:col-span-4",
    icon: WandSparkles,
    title: "AI taglines and color palettes from Gemini, GPT or Grok",
    description:
      "Tell the assistant what you're promoting and it proposes headline options and a matching palette. Chat with it to refine tone, length or urgency. Your API keys stay stored securely on your device.",
    models: ["Gemini", "GPT", "Grok"],
  },
  {
    span: "col-span-6 lg:col-span-2",
    icon: LayoutTemplate,
    title: "Announcement bars and popups",
    description:
      "Build a slim top or bottom bar for ongoing offers, or a popup for launches and email capture, from the same editor.",
  },
  {
    span: "col-span-6 md:col-span-3 lg:col-span-2",
    icon: Palette,
    title: "Colors, fonts and backgrounds",
    description:
      "Match text and background colors to your brand, pick a font, or upload a background image for seasonal campaigns.",
    chips: ["Banner position", "Backgrounds", "Color and font", "Custom CSS"],
  },
  {
    span: "col-span-6 md:col-span-3 lg:col-span-2",
    icon: Code2,
    title: "Custom CSS when you want it",
    description:
      "Go beyond the presets with your own CSS, while the defaults stay mobile responsive out of the box.",
  },
  {
    span: "col-span-6 md:col-span-3 lg:col-span-2",
    icon: Pencil,
    title: "Edit or remove live banners anytime",
    description:
      "Update the message mid-sale or pull a banner the moment stock runs out, without touching theme code or disrupting the store.",
  },
];

const steps = [
  {
    title: "Describe the promotion",
    description:
      "Type the offer, or ask Gemini, GPT or Grok for tagline ideas and a palette that fits your store.",
  },
  {
    title: "Style it",
    description:
      "Choose bar or popup, set position, colors, font and background, and preview on desktop and mobile.",
  },
  {
    title: "Publish and adjust",
    description:
      "Embed it in one click. Edit the text or remove the banner whenever the campaign changes.",
  },
];

const bannerIdeas = [
  {
    text: "Free shipping on every order over $75",
    label: "Shipping threshold",
    className: "am-gallery-teal",
  },
  {
    text: "Flash sale: 25% off sitewide, ends midnight",
    label: "Urgency sale",
    className: "am-gallery-surface",
  },
  {
    text: "Just dropped: the Spring collection is live",
    label: "New launch",
    className: "am-gallery-gradient",
  },
  {
    text: "Black Friday preview — early access for subscribers",
    label: "Seasonal popup",
    className: "am-gallery-dark",
  },
  {
    text: "Order by Dec 18 for guaranteed holiday delivery",
    label: "Shipping cutoff",
    className: "am-gallery-yellow",
  },
  {
    text: "We've moved! Find us at the new studio from Monday",
    label: "Store update",
    className: "am-gallery-violet",
  },
];

const faqItems = [
  {
    question: "Is AnnounceMate free?",
    answer:
      "Yes. AnnounceMate is listed as a free app on the Shopify App Store, published by Explified.",
  },
  {
    question: "Which AI models does AnnounceMate support?",
    answer:
      "You can connect Gemini, GPT or Grok. The assistant suggests taglines and color palettes and can chat with you about your banner. Your API keys are stored securely on your device rather than on a third-party server.",
  },
  {
    question: "Do I need an AI key to use the app?",
    answer:
      "No. You can design and publish announcement bars and popups without one. The AI assistant is an optional helper for writing copy and picking colors.",
  },
  {
    question: "Can I create popups as well as announcement bars?",
    answer:
      "Yes. AnnounceMate builds both announcement banners and popups, with the same controls for text, colors, fonts, position, background images and custom CSS.",
  },
  {
    question: "Can I edit or remove a banner after it is live?",
    answer:
      "Yes. Active banners can be edited or removed at any time without disrupting your store, so you can change the message mid-campaign.",
  },
  {
    question: "Will the banner look right on mobile?",
    answer:
      "Yes. Banners are mobile responsive by default, and you can add custom CSS for fine-tuning.",
  },
];

const aiSamples = [
  {
    line: "Free shipping, no minimum, all weekend",
    button: "Shop the weekend",
    color: "#34D399",
    textColor: "#0F1420",
    background: "solid",
  },
  {
    line: "Flash sale: 25% off sitewide until midnight",
    button: "Grab the deal",
    color: "#F43F5E",
    textColor: "#FFFFFF",
    background: "gradient",
  },
  {
    line: "New season, new arrivals. The Spring edit is here",
    button: "See what's new",
    color: "#A78BFA",
    textColor: "#0F1420",
    background: "gradient",
  },
  {
    line: "Order by Dec 18 for guaranteed holiday delivery",
    button: "Start gifting",
    color: "#FDE68A",
    textColor: "#1F1300",
    background: "image",
  },
  {
    line: "Subscribers get early access to Black Friday",
    button: "Join the list",
    color: "#0F1420",
    textColor: "#FFFFFF",
    background: "solid",
  },
  {
    line: "Buy two, get the third on us. This week only",
    button: "Build your bundle",
    color: "#23B5B5",
    textColor: "#0F1420",
    background: "image",
  },
];

function AnnounceMateHeading({ eyebrow, title, description, id }) {
  return (
    <div className="announcemate-reveal mb-10 max-w-3xl">
      {eyebrow && (
        <span className="mb-3 inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.16em] text-[#23b5b5]">
          <span className="h-0.5 w-6 bg-[#23b5b5]" />
          {eyebrow}
        </span>
      )}
      <h2 id={id} className="mb-3 text-3xl font-bold leading-tight tracking-tight text-[#e9eef4] sm:text-4xl">
        {title}
      </h2>
      {description && (
        <p className="max-w-2xl text-base leading-relaxed text-[#9aa4b8] sm:text-lg">
          {description}
        </p>
      )}
    </div>
  );
}

function BuilderDemo() {
  const [type, setType] = useState("bar");
  const [message, setMessage] = useState("Free shipping on orders over $75");
  const [buttonLabel, setButtonLabel] = useState("Shop now");
  const [position, setPosition] = useState("top");
  const [background, setBackground] = useState("solid");
  const [color, setColor] = useState("#23B5B5");
  const [textColor, setTextColor] = useState("#0F1420");
  const [font, setFont] = useState("sans");
  const [model, setModel] = useState("Gemini");
  const [sampleIndex, setSampleIndex] = useState(0);
  const [isGenerating, setIsGenerating] = useState(false);
  const [note, setNote] = useState("Change anything on the left, or try a sample AI suggestion.");

  const palettes = [
    { color: "#23B5B5", text: "#0F1420", label: "Teal" },
    { color: "#A78BFA", text: "#0F1420", label: "Violet" },
    { color: "#34D399", text: "#0F1420", label: "Green" },
    { color: "#F43F5E", text: "#FFFFFF", label: "Rose" },
    { color: "#0F1420", text: "#FFFFFF", label: "Black" },
    { color: "#FDE68A", text: "#1F1300", label: "Yellow" },
  ];

  const backgroundStyle =
    background === "gradient"
      ? `linear-gradient(90deg, ${color}, #A78BFA)`
      : background === "image"
        ? `linear-gradient(90deg, ${color}D9, ${color}80), repeating-linear-gradient(45deg, rgba(255,255,255,.11) 0 8px, transparent 8px 16px)`
        : color;

  const fontClass = font === "serif" ? "font-serif" : font === "display" ? "font-extrabold tracking-tight" : "font-semibold";

  const handleSuggestion = () => {
    if (isGenerating) return;
    setIsGenerating(true);
    setNote(`Preparing a ${model} sample suggestion…`);
    window.setTimeout(() => {
      const idea = aiSamples[sampleIndex % aiSamples.length];
      setMessage(idea.line);
      setButtonLabel(idea.button);
      setColor(idea.color);
      setTextColor(idea.textColor);
      setBackground(idea.background);
      setSampleIndex((current) => current + 1);
      setIsGenerating(false);
      setNote(`${model} sample: a ${idea.background} palette with a suggested tagline. Edit anything or try another idea.`);
    }, 650);
  };

  return (
    <div className="announcemate-reveal relative mx-auto w-full max-w-[650px]">
      <div className="pointer-events-none absolute -inset-6 rounded-[34px] bg-gradient-to-br from-[#23b5b5]/20 via-transparent to-[#a78bfa]/20 blur-2xl" />
      <div className="relative overflow-hidden rounded-[22px] border border-white/10 bg-[#161c2a] shadow-[0_24px_70px_rgba(0,0,0,.45)]">
        <div className="flex items-center gap-2 border-b border-white/10 px-4 py-3 text-xs text-[#9aa4b8]">
          <span className="h-2.5 w-2.5 rounded-full bg-[#ff5f57]" />
          <span className="h-2.5 w-2.5 rounded-full bg-[#febc2e]" />
          <span className="h-2.5 w-2.5 rounded-full bg-[#28c840]" />
          <span className="ml-1">AnnounceMate builder — try it live</span>
          <span className="ml-auto hidden rounded-full border border-white/10 px-2 py-1 text-[10px] sm:inline-flex">Live preview</span>
        </div>

        <div className="grid md:grid-cols-[220px_minmax(0,1fr)]">
          <aside className="flex flex-col gap-3 border-b border-white/10 bg-[#1e2636] p-4 md:border-b-0 md:border-r">
            <div>
              <span className="mb-1.5 block text-[11px] font-semibold text-[#9aa4b8]">Type</span>
              <div className="grid grid-cols-2 rounded-lg border border-white/10 bg-[#161c2a] p-1">
                {["bar", "popup"].map((item) => (
                  <button
                    key={item}
                    type="button"
                    onClick={() => setType(item)}
                    aria-pressed={type === item}
                    className={`rounded-md px-2 py-1.5 text-xs font-semibold capitalize transition ${type === item ? "bg-[#e9eef4] text-[#0f1420]" : "text-[#9aa4b8] hover:text-white"}`}
                  >
                    {item === "bar" ? "Bar" : "Popup"}
                  </button>
                ))}
              </div>
            </div>

            <label className="block text-[11px] font-semibold text-[#9aa4b8]">
              Message
              <input
                type="text"
                maxLength={60}
                value={message}
                onChange={(event) => setMessage(event.target.value)}
                className="mt-1 w-full rounded-lg border border-white/10 bg-[#161c2a] px-2.5 py-2 text-xs font-normal text-[#e9eef4] outline-none transition placeholder:text-[#6f7b8d] focus:border-[#23b5b5]"
              />
            </label>

            <label className="block text-[11px] font-semibold text-[#9aa4b8]">
              Button label
              <input
                type="text"
                maxLength={18}
                value={buttonLabel}
                onChange={(event) => setButtonLabel(event.target.value)}
                className="mt-1 w-full rounded-lg border border-white/10 bg-[#161c2a] px-2.5 py-2 text-xs font-normal text-[#e9eef4] outline-none transition focus:border-[#23b5b5]"
              />
            </label>

            <div>
              <span className="mb-1.5 block text-[11px] font-semibold text-[#9aa4b8]">Position</span>
              <div className="grid grid-cols-2 rounded-lg border border-white/10 bg-[#161c2a] p-1">
                {["top", "bottom"].map((item) => (
                  <button
                    key={item}
                    type="button"
                    onClick={() => setPosition(item)}
                    aria-pressed={position === item}
                    className={`rounded-md px-2 py-1.5 text-xs font-semibold capitalize transition ${position === item ? "bg-[#e9eef4] text-[#0f1420]" : "text-[#9aa4b8] hover:text-white"}`}
                  >
                    {item}
                  </button>
                ))}
              </div>
            </div>

            <div>
              <span className="mb-1.5 block text-[11px] font-semibold text-[#9aa4b8]">Background</span>
              <div className="grid grid-cols-3 rounded-lg border border-white/10 bg-[#161c2a] p-1">
                {["solid", "gradient", "image"].map((item) => (
                  <button
                    key={item}
                    type="button"
                    onClick={() => setBackground(item)}
                    aria-pressed={background === item}
                    className={`rounded-md px-1 py-1.5 text-[10px] font-semibold capitalize transition ${background === item ? "bg-[#e9eef4] text-[#0f1420]" : "text-[#9aa4b8] hover:text-white"}`}
                  >
                    {item}
                  </button>
                ))}
              </div>
            </div>

            <div>
              <span className="mb-2 block text-[11px] font-semibold text-[#9aa4b8]">Color</span>
              <div className="flex flex-wrap gap-2">
                {palettes.map((palette) => (
                  <button
                    key={palette.color}
                    type="button"
                    title={palette.label}
                    aria-label={`${palette.label} palette`}
                    aria-pressed={color === palette.color}
                    onClick={() => {
                      setColor(palette.color);
                      setTextColor(palette.text);
                    }}
                    className={`h-6 w-6 rounded-full border-2 transition hover:scale-110 ${color === palette.color ? "border-white ring-2 ring-[#23b5b5]/40" : "border-transparent"}`}
                    style={{ backgroundColor: palette.color }}
                  />
                ))}
              </div>
            </div>

            <label className="block text-[11px] font-semibold text-[#9aa4b8]">
              Font
              <select
                value={font}
                onChange={(event) => setFont(event.target.value)}
                className="mt-1 w-full rounded-lg border border-white/10 bg-[#161c2a] px-2.5 py-2 text-xs font-normal text-[#e9eef4] outline-none focus:border-[#23b5b5]"
              >
                <option value="sans">Clean sans</option>
                <option value="display">Bold display</option>
                <option value="serif">Classic serif</option>
              </select>
            </label>

            <div>
              <span className="mb-1.5 block text-[11px] font-semibold text-[#9aa4b8]">AI assistant</span>
              <div className="grid grid-cols-3 gap-1">
                {["Gemini", "GPT", "Grok"].map((item) => (
                  <button
                    key={item}
                    type="button"
                    onClick={() => setModel(item)}
                    aria-pressed={model === item}
                    className={`rounded-md border px-1 py-1.5 text-[10px] font-bold transition ${model === item ? "border-[#23b5b5] bg-[#23b5b5]/10 text-white" : "border-white/10 bg-[#161c2a] text-[#9aa4b8] hover:text-white"}`}
                  >
                    {item}
                  </button>
                ))}
              </div>
            </div>

            <button
              type="button"
              onClick={handleSuggestion}
              disabled={isGenerating}
              className="inline-flex min-h-10 items-center justify-center gap-2 rounded-lg bg-gradient-to-r from-[#23b5b5] to-[#a78bfa] px-3 py-2 text-center text-[11px] font-bold text-[#0f1420] transition hover:brightness-110 disabled:cursor-wait disabled:opacity-70"
            >
              <Sparkles className={`h-3.5 w-3.5 ${isGenerating ? "animate-pulse" : ""}`} />
              {isGenerating ? "Preparing suggestion…" : "Ask AI for a tagline and palette"}
            </button>
          </aside>

          <div className="min-w-0 bg-[#0f1420] p-3 sm:p-4">
            <div
              className="relative flex min-h-[330px] flex-col overflow-hidden rounded-xl border border-white/10 bg-[#161c2a]"
              style={{ "--am-color": color, "--am-text": textColor }}
            >
              {type === "bar" && position === "top" && (
                <div className={`relative z-10 px-3 py-2.5 text-center text-[10px] sm:text-xs ${fontClass}`} style={{ background: backgroundStyle, color: textColor }}>
                  <span>{message || "Your announcement"}</span>
                  {buttonLabel && <span className="ml-2 inline-block rounded-full bg-black/15 px-2 py-0.5 text-[9px]">{buttonLabel}</span>}
                </div>
              )}

              <div className="flex items-center justify-between border-b border-white/10 px-3 py-3 text-[10px] text-[#9aa4b8] sm:px-4">
                <strong className="text-xs text-[#e9eef4]">yourstore</strong>
                <div className="flex gap-2.5 sm:gap-3"><span>Shop</span><span>About</span><span>Cart (2)</span></div>
              </div>

              <div className="grid flex-1 grid-cols-3 gap-2 p-3 sm:p-4">
                {Array.from({ length: 6 }).map((_, index) => (
                  <div key={index} className="relative aspect-[.94/1] overflow-hidden rounded-lg bg-[#222c3d]">
                    <div className="absolute inset-2 bottom-7 rounded-md bg-gradient-to-br from-white/10 to-transparent" />
                    <div className="absolute bottom-2 left-2 h-1 w-1/2 rounded-full bg-white/15" />
                  </div>
                ))}
              </div>

              <div className="border-t border-white/10 px-4 py-2 text-[9px] text-[#7d899b]">© yourstore</div>

              {type === "bar" && position === "bottom" && (
                <div className={`relative z-10 order-10 px-3 py-2.5 text-center text-[10px] sm:text-xs ${fontClass}`} style={{ background: backgroundStyle, color: textColor }}>
                  <span>{message || "Your announcement"}</span>
                  {buttonLabel && <span className="ml-2 inline-block rounded-full bg-black/15 px-2 py-0.5 text-[9px]">{buttonLabel}</span>}
                </div>
              )}

              {type === "popup" && (
                <div className="absolute inset-0 z-20 flex items-center justify-center bg-[#090d16]/65 p-4 backdrop-blur-[2px]">
                  <div className="w-full max-w-[275px] overflow-hidden rounded-xl border border-white/15 bg-[#1e2636] p-4 text-center shadow-2xl">
                    <div className="-mx-4 -mt-4 mb-3 h-2" style={{ background: backgroundStyle }} />
                    <h4 className={`text-base font-bold leading-snug text-[#eef1f7] ${font === "serif" ? "font-serif" : ""}`}>
                      {message || "Your announcement"}
                    </h4>
                    <p className="mb-3 mt-2 text-[11px] leading-relaxed text-[#9aa4b8]">Join the list and we'll send the code straight to your inbox.</p>
                    <div className="mb-2 rounded-lg border border-white/10 bg-[#0f1420] px-3 py-2 text-left text-[10px] text-[#7d899b]">you@email.com</div>
                    <div className="rounded-lg px-3 py-2 text-xs font-bold" style={{ background: color, color: textColor }}>{buttonLabel || "Shop"}</div>
                  </div>
                </div>
              )}
            </div>
            <div className="mt-3 flex min-h-9 items-start gap-2 text-[10px] leading-relaxed text-[#9aa4b8]">
              <span className={`mt-1 h-1.5 w-1.5 shrink-0 rounded-full bg-[#a78bfa] ${isGenerating ? "animate-pulse" : ""}`} />
              <span>{note}</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default function AnnounceMateLanding() {
  useEffect(() => {
    const elements = document.querySelectorAll(".announcemate-reveal");
    if (!("IntersectionObserver" in window)) {
      elements.forEach((element) => element.classList.add("is-visible"));
      return undefined;
    }

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("is-visible");
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.12 },
    );

    elements.forEach((element) => observer.observe(element));
    return () => observer.disconnect();
  }, []);

  return (
    <div className="relative isolate overflow-hidden bg-[#0f1420] pt-24 text-[#eef1f7] selection:bg-[#23b5b5] selection:text-[#0f1420] sm:pt-28">
      <style>{`
        .announcemate-reveal { opacity: 0; transform: translateY(18px); transition: opacity .65s ease, transform .65s ease; }
        .announcemate-reveal.is-visible { opacity: 1; transform: translateY(0); }
        .am-gallery-teal { background: #23b5b5; color: #0f1420; }
        .am-gallery-surface { background: #161c2a; color: #eef1f7; }
        .am-gallery-gradient { background: linear-gradient(90deg, #a78bfa, #f472b6); color: #0f1420; }
        .am-gallery-dark { background: #0f1420; color: #eef1f7; border-color: rgba(255,255,255,.16); }
        .am-gallery-yellow { background: #fde68a; color: #1f1300; }
        .am-gallery-violet { background: rgba(167,139,250,.2); color: #eef1f7; }
        @media (prefers-reduced-motion: reduce) {
          .announcemate-reveal { opacity: 1; transform: none; transition: none; }
        }
      `}</style>

      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 -z-10"
        style={{
          backgroundImage:
            "radial-gradient(700px 500px at 88% 0%, rgba(35,181,181,.18), transparent 65%), radial-gradient(500px 400px at 5% 28%, rgba(167,139,250,.13), transparent 65%)",
        }}
      />

      <div className="mx-auto w-full max-w-[1160px] space-y-20 px-5 pb-24 sm:px-6 md:space-y-24">
        {/* Hero */}
        <section className="!pt-4 !pb-0">
          <div className="grid items-center gap-10 lg:grid-cols-[.95fr_1.05fr] lg:gap-12">
            <div className="announcemate-reveal">
              <div className="mb-5 inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/[0.035] px-3 py-1.5 text-xs font-medium text-[#9aa4b8]">
                <span className="rounded-full bg-[#a78bfa] px-2 py-0.5 text-[10px] font-bold text-[#0f1420]">Free</span>
                Shopify announcement bar and popup builder
              </div>
              <h1 className="max-w-2xl text-4xl font-extrabold leading-[1.08] tracking-tight text-[#eef1f7] sm:text-5xl lg:text-[3.55rem]">
                Announce the sale. Let the <span className="text-[#23b5b5]">AI write the line.</span>
              </h1>
              <p className="mt-5 max-w-[550px] text-base leading-relaxed text-[#9aa4b8] sm:text-lg">
                AnnounceMate creates custom announcement bars and popups for sales, shipping updates and promotions, styled to your brand and embedded without editing theme code. Connect Gemini, GPT or Grok and the assistant suggests taglines and color palettes while you build.
              </p>
              <div className="mt-7 flex flex-wrap gap-3">
                <a
                  href={SHOPIFY_APP_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group inline-flex items-center gap-2 rounded-full bg-[#23b5b5] px-6 py-3.5 text-sm font-semibold text-[#0f1420] shadow-[0_12px_30px_-12px_rgba(35,181,181,.85)] transition duration-200 hover:-translate-y-0.5 hover:brightness-110"
                >
                  Install AnnounceMate free <ArrowRight className="h-4 w-4 transition group-hover:translate-x-0.5" />
                </a>
                <a
                  href="#features"
                  className="inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/[0.035] px-6 py-3.5 text-sm font-semibold text-[#eef1f7] transition hover:border-[#23b5b5] hover:text-[#23b5b5]"
                >
                  See every control
                </a>
              </div>
              <div className="mt-6 flex flex-wrap gap-x-5 gap-y-2 text-xs text-[#9aa4b8] sm:text-sm">
                {["Banners and popups", "Gemini, GPT or Grok", "Edit or remove anytime"].map((item) => (
                  <span key={item} className="inline-flex items-center gap-2">
                    <Check className="h-4 w-4 text-[#23b5b5]" /> {item}
                  </span>
                ))}
              </div>
            </div>
            <BuilderDemo />
          </div>
        </section>

        {/* Key facts strip */}
        <section className="!py-0">
          <div className="announcemate-reveal grid gap-4 border-y border-white/10 bg-white/[0.025] px-5 py-5 sm:grid-cols-2 lg:grid-cols-4 lg:gap-5">
            {stripFacts.map(({ icon: Icon, text }) => (
              <div key={text} className="flex items-center gap-3 text-sm text-[#9aa4b8]">
                <Icon className="h-5 w-5 shrink-0 text-[#23b5b5]" />
                <span>{text}</span>
              </div>
            ))}
          </div>
        </section>

        {/* Features */}
        <section id="features" className="!py-0 scroll-mt-28">
          <AnnounceMateHeading
            eyebrow="Features"
            title="Every control an announcement bar app needs, plus a writer on call."
            description="AnnounceMate covers the design side with position, color, font, background and CSS controls, and the copy side with an AI assistant that drafts the line for you."
            id="announcemate-features-title"
          />
          <div className="grid grid-cols-6 gap-4 sm:gap-5">
            {featureItems.map(({ span, icon: Icon, title, description, models, chips }, index) => (
              <article
                key={title}
                className={`announcemate-reveal relative flex flex-col overflow-hidden rounded-2xl border border-white/10 bg-[#161c2a] p-6 transition duration-300 hover:-translate-y-1 hover:border-[#23b5b5]/50 sm:p-7 ${span}`}
                style={{ transitionDelay: `${(index % 3) * 70}ms` }}
              >
                <span className="mb-4 grid h-11 w-11 place-items-center rounded-xl bg-[#23b5b5]/15 text-[#23b5b5]">
                  <Icon className="h-5 w-5" />
                </span>
                <h3 className="mb-2 text-lg font-bold leading-snug text-[#eef1f7]">{title}</h3>
                <p className="text-sm leading-relaxed text-[#9aa4b8]">{description}</p>
                {models && (
                  <div className="mt-5 flex flex-wrap gap-2">
                    {models.map((item, i) => (
                      <span key={item} className="inline-flex items-center gap-2 rounded-lg border border-white/10 bg-[#1e2636] px-3 py-1.5 text-xs font-semibold text-[#d9dfeb]">
                        <span className={`h-2 w-2 rounded-full ${i === 0 ? "bg-[#4285f4]" : i === 1 ? "bg-[#10a37f]" : "bg-[#eef1f7]"}`} />
                        {item}
                      </span>
                    ))}
                  </div>
                )}
                {chips && (
                  <div className="mt-4 flex flex-wrap gap-2">
                    {chips.map((chip) => (
                      <span key={chip} className="rounded-full border border-[#23b5b5]/25 bg-[#23b5b5]/10 px-2.5 py-1 text-[11px] text-[#dce6eb]">{chip}</span>
                    ))}
                  </div>
                )}
              </article>
            ))}
          </div>
        </section>

        {/* How it works */}
        <section id="how" className="!py-0 scroll-mt-28">
          <AnnounceMateHeading
            eyebrow="How it works"
            title="From idea to live banner in three steps."
            description="No theme edits, no designer, no waiting on copy."
          />
          <div className="grid gap-7 md:grid-cols-3 md:gap-8">
            {steps.map((step, index) => (
              <div key={step.title} className="announcemate-reveal border-t-2 border-white/10 pt-5" style={{ transitionDelay: `${index * 80}ms` }}>
                <span className="mb-3 block text-4xl font-extrabold tracking-tight text-[#23b5b5]">0{index + 1}</span>
                <h3 className="mb-2 text-lg font-bold text-[#eef1f7]">{step.title}</h3>
                <p className="text-sm leading-relaxed text-[#9aa4b8]">{step.description}</p>
              </div>
            ))}
          </div>
        </section>

        {/* Banner ideas */}
        <section id="ideas" className="!py-0 scroll-mt-28">
          <div className="rounded-[26px] border-y border-white/10 bg-[#161c2a] px-5 py-12 sm:px-8 md:py-14">
            <AnnounceMateHeading
              eyebrow="Banner ideas"
              title="Announcement bars merchants run all year."
              description="Each of these is a message, a color and a button. AnnounceMate makes them in minutes."
            />
            <div className="grid gap-3 md:grid-cols-2">
              {bannerIdeas.map((idea, index) => (
                <div key={idea.label} className={`announcemate-reveal flex min-h-[66px] items-center justify-between gap-3 rounded-xl border border-white/10 px-4 py-3 text-sm font-semibold sm:px-5 ${idea.className}`} style={{ transitionDelay: `${(index % 3) * 60}ms` }}>
                  <span>{idea.text}</span>
                  <small className="shrink-0 text-[10px] font-medium opacity-75 sm:text-xs">{idea.label}</small>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Pricing */}
        <section id="pricing" className="!py-0 scroll-mt-28">
          <div className="grid items-center gap-10 lg:grid-cols-2 lg:gap-14">
            <div className="announcemate-reveal">
              <span className="mb-3 inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.16em] text-[#23b5b5]">
                <span className="h-0.5 w-6 bg-[#23b5b5]" /> Pricing
              </span>
              <h2 className="mb-4 text-3xl font-bold leading-tight tracking-tight text-[#eef1f7] sm:text-4xl">Free to install. Bring your own AI key.</h2>
              <p className="mb-6 max-w-[520px] text-base leading-relaxed text-[#9aa4b8] sm:text-lg">
                AnnounceMate is listed as a free Shopify banner app. Design and publish unlimited announcement bars and popups; connect a Gemini, GPT or Grok key whenever you want the assistant's help with copy and palettes.
              </p>
              <a href={SHOPIFY_APP_URL} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-2 rounded-full bg-[#23b5b5] px-6 py-3.5 text-sm font-semibold text-[#0f1420] transition hover:-translate-y-0.5 hover:brightness-110">
                Install AnnounceMate free <ArrowRight className="h-4 w-4" />
              </a>
            </div>
            <div className="announcemate-reveal relative overflow-hidden rounded-[24px] border border-white/10 bg-[#161c2a] p-7 shadow-[0_24px_70px_rgba(0,0,0,.22)] sm:p-9">
              <div className="pointer-events-none absolute -bottom-20 -right-16 h-60 w-60 rounded-full bg-[#23b5b5]/20 blur-3xl" />
              <div className="relative">
                <div className="text-5xl font-extrabold tracking-tight text-[#eef1f7] sm:text-6xl">$0 <span className="text-base font-medium tracking-normal text-[#9aa4b8]">forever</span></div>
                <ul className="my-7 grid gap-3">
                  {[
                    "Announcement bars and popups",
                    "Position, color, font and background controls",
                    "Background image upload",
                    "Custom CSS and mobile responsive layouts",
                    "AI assistant with Gemini, GPT or Grok",
                    "Support from Explified",
                  ].map((item) => (
                    <li key={item} className="flex items-start gap-3 text-sm leading-relaxed text-[#c1c9d5]">
                      <Check className="mt-0.5 h-4 w-4 shrink-0 text-[#23b5b5]" /> {item}
                    </li>
                  ))}
                </ul>
                <a href={SHOPIFY_APP_URL} target="_blank" rel="noopener noreferrer" className="flex w-full items-center justify-center gap-2 rounded-full border border-white/15 bg-white/[0.035] px-5 py-3 text-sm font-semibold text-[#eef1f7] transition hover:border-[#23b5b5] hover:text-[#23b5b5]">
                  Open on Shopify App Store <ArrowRight className="h-4 w-4" />
                </a>
              </div>
            </div>
          </div>
        </section>

        {/* FAQ */}
        <section id="faq" className="!py-0 scroll-mt-28">
          <AnnounceMateHeading title="Questions merchants ask before installing." id="announcemate-faq-title" />
          <div className="announcemate-reveal max-w-3xl">
            {faqItems.map((item, index) => (
              <details key={item.question} className="group border-b border-white/10 py-1" open={index === 0}>
                <summary className="flex cursor-pointer list-none items-center justify-between gap-5 py-4 text-left text-base font-semibold text-[#eef1f7] marker:hidden [&::-webkit-details-marker]:hidden">
                  {item.question}
                  <span className="text-2xl font-light leading-none text-[#23b5b5] transition-transform group-open:rotate-45">+</span>
                </summary>
                <p className="max-w-2xl pb-4 pr-8 text-sm leading-relaxed text-[#9aa4b8]">{item.answer}</p>
              </details>
            ))}
          </div>
        </section>

        {/* CTA */}
        <section className="!py-0">
          <div className="announcemate-reveal relative overflow-hidden rounded-[26px] border border-white/10 bg-gradient-to-br from-[#23b5b5]/20 via-[#161c2a] to-[#a78bfa]/20 px-6 py-14 text-center sm:px-10 sm:py-16">
            <div className="pointer-events-none absolute left-1/2 top-1/2 h-[420px] w-[420px] -translate-x-1/2 -translate-y-1/2 rounded-full border border-[#23b5b5]/10" />
            <div className="relative">
              <h2 className="mx-auto mb-4 max-w-[720px] text-3xl font-bold leading-tight text-[#eef1f7] sm:text-4xl">Say it on your storefront, in your colors, today.</h2>
              <p className="mx-auto mb-7 max-w-[550px] text-base leading-relaxed text-[#9aa4b8]">
                Install AnnounceMate, write the message or let the AI draft it, and publish your first announcement bar in minutes.
              </p>
              <div className="flex flex-wrap justify-center gap-3">
                <a href={SHOPIFY_APP_URL} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-2 rounded-full bg-[#23b5b5] px-6 py-3.5 text-sm font-semibold text-[#0f1420] transition hover:-translate-y-0.5 hover:brightness-110">
                  Install AnnounceMate free <ArrowRight className="h-4 w-4" />
                </a>
                <a href={EXPIFIED_URL} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/[0.035] px-6 py-3.5 text-sm font-semibold text-[#eef1f7] transition hover:border-[#23b5b5] hover:text-[#23b5b5]">
                  Meet Explified
                </a>
              </div>
            </div>
          </div>
        </section>
      </div>
    </div>
  );
}
