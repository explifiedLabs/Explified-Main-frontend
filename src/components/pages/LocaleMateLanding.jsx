import React, { useEffect, useState } from "react";
import {
  ArrowRight,
  BarChart3,
  Check,
  ChevronDown,
  ExternalLink,
  Globe,
  Languages,
  MapPin,
  Megaphone,
  Smartphone,
  Sparkles,
  Target,
  Users,
  Zap,
} from "lucide-react";

const SHOPIFY_APP_URL = "https://apps.shopify.com/localemate";

const stats = [
  { value: "Auto", description: "Visitor location & language detection" },
  { value: "Per-country", description: "AI headlines & marketing campaigns" },
  { value: "1", description: "Floating switcher that fits any theme" },
  { value: "$0", description: "Free — unlimited languages" },
];

const painPoints = [
  "Global traffic that lands on an English-only storefront",
  "A clunky switcher that breaks the theme design",
  "Word-for-word translations that read awkwardly",
  "No visibility into which markets are converting",
];

const improvements = [
  "Visitors auto-detected and greeted in their language",
  "A floating, brand-matched switcher in any theme",
  "AI headlines and campaigns written for each country's culture",
  "A localization score and conversion-lift tracking per market",
];

const features = [
  {
    number: "01",
    icon: MapPin,
    title: "Automatic location detection",
    description:
      "Detects each visitor's country and serves the matching language instantly — no clicks, no guesswork.",
  },
  {
    number: "02",
    icon: Languages,
    title: "Floating language switcher",
    description:
      "A lightweight, fully customizable switcher that floats over any Shopify theme and lets shoppers change language in one tap.",
  },
  {
    number: "03",
    icon: Sparkles,
    title: "AI product headlines per country",
    description:
      "Generate optimized product headline suggestions tuned to local idioms and buying triggers for each target market.",
  },
  {
    number: "04",
    icon: Megaphone,
    title: "Culturally relevant AI marketing campaigns",
    description:
      "Create country-specific promo copy and campaign messaging that references local holidays, tone and trends — not a literal translation of your home-market campaign.",
    wide: true,
  },
  {
    number: "05",
    icon: Target,
    title: "Dynamic localization score",
    description:
      "A live score tells you how well each market is localized and what to fix next, so you can prioritize the countries with the most upside.",
    wide: true,
  },
  {
    number: "06",
    icon: BarChart3,
    title: "Visitors & conversion-lift dashboard",
    description:
      "Track international visitors, language usage and the conversion lift localization is delivering — all from one place.",
    wide: true,
  },
  {
    number: "07",
    icon: Globe,
    title: "Built on Shopify Markets",
    description:
      "Works with your locales, Shopify Markets settings and translations so everything stays in sync with the rest of your store.",
    wide: true,
  },
];

const steps = [
  {
    title: "Install & pick your markets",
    description:
      "Add LocaleMate from the Shopify App Store and choose the languages and countries you want to serve.",
  },
  {
    title: "Customize the switcher",
    description:
      "Match colors, position and style to your theme. Auto-detection turns on immediately for new visitors.",
  },
  {
    title: "Generate AI copy & track",
    description:
      "Create localized headlines and campaigns per country, then watch your localization score and conversion lift grow.",
  },
];

const useCases = [
  {
    icon: Globe,
    title: "Cross-border DTC brands",
    description: "Serve EU, APAC and LATAM shoppers in their own language automatically.",
  },
  {
    icon: Users,
    title: "Marketplaces & multi-brand stores",
    description: "Keep one storefront consistent across many locales.",
  },
  {
    icon: Target,
    title: "Market expansion teams",
    description: "Test a new country with localized headlines before investing in ads.",
  },
  {
    icon: Smartphone,
    title: "Mobile-first stores",
    description: "A floating switcher that stays usable on small screens.",
  },
];

const included = [
  "Automatic visitor location & language detection",
  "Customizable floating language switcher for any theme",
  "AI product headlines & marketing campaigns per country",
  "Dynamic localization score",
  "Visitor and conversion-lift dashboard",
  "Integrates with Shopify Markets, locales & translations",
];

const faqItems = [
  {
    question: "Is LocaleMate free?",
    answer:
      "Yes. LocaleMate is a free Shopify app with no credit card required and no per-language fees.",
  },
  {
    question: "Does LocaleMate work with Shopify Markets?",
    answer:
      "Yes. It uses your store's locales, Shopify Markets settings and translations so your localization stays consistent across Shopify.",
  },
  {
    question: "How does automatic language detection work?",
    answer:
      "LocaleMate detects the visitor's location and switches to the matching language automatically. Shoppers can always override it with the floating switcher.",
  },
  {
    question: "Can I style the language switcher to match my theme?",
    answer:
      "Yes. Position, colors and appearance are customizable so the switcher looks native in any Shopify theme.",
  },
  {
    question: "What is the localization score?",
    answer:
      "A dynamic score that measures how well your store is localized for each market and highlights what to improve next.",
  },
  {
    question: "What does the AI generate?",
    answer:
      "Country-specific product headline suggestions and culturally relevant marketing campaign copy, so your messaging resonates locally rather than reading like a direct translation.",
  },
];

function SectionHeading({ eyebrow, title, description }) {
  return (
    <div className="localemate-reveal mb-10 max-w-2xl">
      <span className="mb-3 inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.16em] text-[#23b5b5]">
        <span className="h-0.5 w-6 bg-[#23b5b5]" />
        {eyebrow}
      </span>
      <h2 className="mb-3 text-3xl font-bold leading-tight tracking-tight text-[#e9eef4] sm:text-4xl">
        {title}
      </h2>
      {description && (
        <p className="text-base leading-relaxed text-[#b4c0cc]">{description}</p>
      )}
    </div>
  );
}

function CheckList({ items, variant = "check" }) {
  return (
    <ul className="grid gap-3">
      {items.map((item) => (
        <li
          key={item}
          className="flex items-start gap-3 text-sm leading-relaxed text-[#b4c0cc] sm:text-[15px]"
        >
          {variant === "x" ? (
            <span className="mt-0.5 grid h-[18px] w-[18px] shrink-0 place-items-center text-base leading-none text-[#ff6b6b]">
              ×
            </span>
          ) : (
            <Check className="mt-0.5 h-[18px] w-[18px] shrink-0 text-[#23b5b5]" />
          )}
          <span>{item}</span>
        </li>
      ))}
    </ul>
  );
}

function LocaleMatePreview() {
  const languages = [
    { label: "🇩🇪 Deutsch", active: true },
    { label: "🇫🇷 Français" },
    { label: "🇯🇵 日本語" },
    { label: "🇧🇷 Português" },
    { label: "🇮🇳 हिन्दी" },
  ];

  return (
    <div className="relative mx-auto w-full max-w-[560px]">
      <div className="absolute -inset-7 rounded-[40px] bg-[#23b5b5]/15 blur-3xl" />
      <div className="relative overflow-hidden rounded-[22px] border border-white/10 bg-[#0f1722] shadow-[0_24px_70px_-24px_rgba(0,0,0,0.8)]">
        <div className="flex items-center gap-2 border-b border-white/10 px-4 py-3 text-xs text-[#8593a3]">
          <span className="h-2.5 w-2.5 rounded-full bg-[#ff5f57]" />
          <span className="h-2.5 w-2.5 rounded-full bg-[#febc2e]" />
          <span className="h-2.5 w-2.5 rounded-full bg-[#28c840]" />
          <span className="ml-auto">LocaleMate · Localization</span>
        </div>

        <div className="p-4 sm:p-5">
          <div className="mb-3 grid grid-cols-2 gap-3">
            <div className="rounded-xl border border-white/[0.08] bg-white/[0.025] p-3">
              <span className="block text-[11px] text-[#8593a3]">Localization score</span>
              <strong className="mt-1 block text-xl font-bold text-[#e9eef4]">87 / 100</strong>
              <span className="text-[10px] font-semibold text-emerald-300">↑ 12 pts</span>
            </div>
            <div className="rounded-xl border border-white/[0.08] bg-white/[0.025] p-3">
              <span className="block text-[11px] text-[#8593a3]">Int'l conversion lift</span>
              <strong className="mt-1 block text-xl font-bold text-[#e9eef4]">+18%</strong>
              <span className="text-[10px] font-semibold text-emerald-300">last 30 days</span>
            </div>
          </div>

          <div className="mb-2 flex flex-wrap items-center justify-between gap-2 rounded-xl border border-white/[0.07] bg-white/[0.025] px-3 py-3 text-xs">
            <span className="text-[#b4c0cc]">Visitor detected</span>
            <span className="font-medium text-[#e9eef4]">🇩🇪 Berlin, DE → Deutsch</span>
          </div>

          <div className="flex flex-wrap items-center justify-between gap-2 rounded-xl border border-white/[0.07] bg-white/[0.025] px-3 py-3 text-xs">
            <span className="text-[#b4c0cc]">AI headline (DE)</span>
            <span className="font-semibold text-[#e9eef4]">Handgefertigt. Nachhaltig. Für dich.</span>
          </div>

          <div className="my-3 flex flex-wrap gap-2">
            {languages.map((language) => (
              <span
                key={language.label}
                className={`inline-flex items-center rounded-full border px-2.5 py-1.5 text-[11px] ${
                  language.active
                    ? "border-[#23b5b5]/70 bg-[#23b5b5]/10 text-[#23b5b5]"
                    : "border-white/15 text-[#b4c0cc]"
                }`}
              >
                {language.label}
              </span>
            ))}
          </div>

          <div className="mt-3 flex items-start gap-3 rounded-xl border border-white/10 bg-[#101826] p-3 shadow-lg">
            <span className="grid h-9 w-9 shrink-0 place-items-center rounded-lg bg-gradient-to-br from-[#23b5b5] to-[#1a9797] text-base text-[#03110f]">
              🌐
            </span>
            <div className="min-w-0">
              <strong className="block text-xs text-[#e9eef4]">Floating language switcher</strong>
              <p className="mt-0.5 text-[11px] leading-relaxed text-[#b4c0cc] sm:text-xs">
                Shown bottom-right · auto-selects visitor language
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default function LocaleMateLanding() {
  const [openFaq, setOpenFaq] = useState(0);

  useEffect(() => {
    const elements = document.querySelectorAll(".localemate-reveal");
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
    <div className="relative isolate overflow-hidden bg-[#070b11] pt-24 text-[#e9eef4] selection:bg-[#23b5b5] selection:text-[#03110f] sm:pt-28">
      <style>{`
        @keyframes localemate-float {
          0%, 100% { transform: translateY(0); }
          50% { transform: translateY(-7px); }
        }
        .localemate-reveal {
          opacity: 0;
          transform: translateY(18px);
          transition: opacity .65s ease, transform .65s ease;
        }
        .localemate-reveal.is-visible {
          opacity: 1;
          transform: translateY(0);
        }
        .localemate-float { animation: localemate-float 7s ease-in-out infinite; }
        .localemate-faq-content { animation: localemate-faq-in .22s ease both; }
        @keyframes localemate-faq-in {
          from { opacity: 0; transform: translateY(-4px); }
          to { opacity: 1; transform: translateY(0); }
        }
        @media (prefers-reduced-motion: reduce) {
          .localemate-reveal { opacity: 1; transform: none; transition: none; }
          .localemate-float, .localemate-faq-content { animation: none; }
        }
      `}</style>

      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 -z-10"
        style={{
          backgroundImage:
            "radial-gradient(900px 500px at 15% -10%, rgba(35,181,181,.22), transparent 60%), radial-gradient(700px 400px at 95% 10%, rgba(35,181,181,.11), transparent 60%)",
        }}
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 -z-10 opacity-40"
        style={{
          backgroundImage:
            "linear-gradient(rgba(255,255,255,.055) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,.055) 1px, transparent 1px)",
          backgroundSize: "64px 64px",
          maskImage: "radial-gradient(ellipse at top, black 10%, transparent 72%)",
        }}
      />

      <div className="mx-auto w-full max-w-[1160px] space-y-20 px-5 pb-24 sm:px-6 md:space-y-24">
        {/* Hero */}
        <section className="!pt-4 !pb-0">
          <div className="grid items-center gap-12 lg:grid-cols-[1.05fr_.95fr] lg:gap-10">
            <div className="localemate-reveal">
              <div className="mb-5 inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/[0.035] px-3 py-1.5 text-xs font-medium text-[#b4c0cc]">
                <span className="h-2 w-2 rounded-full bg-[#23b5b5] shadow-[0_0_0_4px_rgba(35,181,181,.15)]" />
                Free Shopify translation & localization app
              </div>

              <h1 className="max-w-2xl text-4xl font-bold leading-[1.12] tracking-tight text-[#e9eef4] sm:text-5xl lg:text-[3.55rem]">
                Sell globally in <span className="text-[#23b5b5]">every shopper's language</span>
              </h1>
              <p className="mt-5 max-w-[570px] text-base leading-relaxed text-[#b4c0cc] sm:text-lg">
                LocaleMate detects where each visitor is browsing from, offers a native language switcher that matches any theme, and generates culturally relevant AI headlines and marketing copy per country — then scores how localized your store really is.
              </p>

              <div className="mt-7 flex flex-wrap gap-3">
                <a
                  href={SHOPIFY_APP_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group inline-flex items-center gap-2 rounded-full bg-[#23b5b5] px-6 py-3.5 text-sm font-semibold text-[#03110f] shadow-[0_12px_30px_-12px_rgba(35,181,181,.85)] transition duration-200 hover:-translate-y-0.5 hover:bg-[#8fe0e0]"
                >
                  Install LocaleMate free <Zap className="h-4 w-4" />
                </a>
                <a
                  href="#how-it-works"
                  className="inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/[0.035] px-6 py-3.5 text-sm font-semibold text-[#e9eef4] transition hover:border-[#23b5b5] hover:text-[#23b5b5]"
                >
                  See how it works <ArrowRight className="h-4 w-4" />
                </a>
              </div>

              <div className="mt-6 flex flex-wrap gap-x-5 gap-y-3 text-xs text-[#8593a3] sm:text-sm">
                {[
                  "100% free — no credit card",
                  "Auto location detection",
                  "Works with Shopify Markets",
                ].map((item) => (
                  <span key={item} className="inline-flex items-center gap-2">
                    <Check className="h-4 w-4 text-[#23b5b5]" /> {item}
                  </span>
                ))}
              </div>
            </div>

            <div className="localemate-reveal localemate-float" aria-label="Preview of the LocaleMate localization dashboard">
              <LocaleMatePreview />
            </div>
          </div>

          {/* Centered performance cards */}
          <div className="mx-auto mt-14 grid w-full max-w-[1080px] grid-cols-1 justify-items-center gap-3 sm:grid-cols-2 lg:grid-cols-4 lg:gap-4">
            {stats.map((stat, index) => (
              <div
                key={stat.value}
                className="localemate-reveal flex min-h-[142px] w-full flex-col items-center justify-center rounded-[18px] border border-white/[0.09] bg-white/[0.035] px-5 py-6 text-center shadow-[0_10px_30px_-24px_rgba(0,0,0,.8)] transition duration-300 hover:-translate-y-1 hover:border-[#23b5b5]/60"
                style={{ transitionDelay: `${index * 70}ms` }}
              >
                <strong className="mb-2 block text-3xl font-bold tracking-tight text-[#e9eef4] sm:text-[2rem]">
                  {stat.value}
                </strong>
                <span className="max-w-[220px] text-sm leading-relaxed text-[#8593a3]">
                  {stat.description}
                </span>
              </div>
            ))}
          </div>
        </section>

        {/* Why LocaleMate */}
        <section id="why" className="scroll-mt-28 !py-0">
          <SectionHeading
            eyebrow="Why LocaleMate"
            title="International visitors bounce when your store doesn't speak their language"
            description="Translation alone isn't localization. Shoppers convert when headlines, offers and tone feel local. LocaleMate makes that automatic."
          />

          <div className="grid gap-4 md:grid-cols-2">
            <div className="localemate-reveal rounded-[18px] border border-dashed border-white/15 bg-white/[0.025] p-6 sm:p-7">
              <h3 className="mb-5 flex items-center gap-2 text-lg font-semibold text-[#e9eef4]">
                <Globe className="h-5 w-5 text-[#ff6b6b]" /> Without LocaleMate
              </h3>
              <CheckList items={painPoints} variant="x" />
            </div>
            <div className="localemate-reveal rounded-[18px] border border-[#23b5b5]/50 bg-gradient-to-b from-[#23b5b5]/10 to-transparent p-6 sm:p-7">
              <h3 className="mb-5 flex items-center gap-2 text-lg font-semibold text-[#e9eef4]">
                <Sparkles className="h-5 w-5 text-[#23b5b5]" /> With LocaleMate
              </h3>
              <CheckList items={improvements} />
            </div>
          </div>
        </section>

        {/* Features */}
        <section id="features" className="scroll-mt-28 !py-0">
          <SectionHeading
            eyebrow="Features"
            title="Localization that goes beyond translation"
            description="LocaleMate pairs seamless multi-language switching with AI copy that feels native to every market you sell in."
          />
          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-6">
            {features.map((feature) => {
              const Icon = feature.icon;
              return (
                <article
                  key={feature.number}
                  className={`localemate-reveal group relative overflow-hidden rounded-[18px] border border-white/[0.09] bg-white/[0.035] p-6 transition duration-300 hover:-translate-y-1 hover:border-[#23b5b5]/60 ${
                    feature.wide ? "sm:col-span-2 xl:col-span-3" : "sm:col-span-1 xl:col-span-2"
                  }`}
                >
                  <span className="absolute right-5 top-5 text-xs tracking-widest text-[#8593a3]">
                    {feature.number}
                  </span>
                  <div className="mb-5 grid h-11 w-11 place-items-center rounded-xl bg-[#23b5b5]/10 text-[#23b5b5] transition group-hover:bg-[#23b5b5]/20">
                    <Icon className="h-5 w-5" />
                  </div>
                  <h3 className="mb-2 pr-8 text-lg font-semibold text-[#e9eef4]">
                    {feature.title}
                  </h3>
                  <p className="text-sm leading-relaxed text-[#b4c0cc]">
                    {feature.description}
                  </p>
                </article>
              );
            })}
          </div>
        </section>

        {/* How it works */}
        <section id="how-it-works" className="scroll-mt-28 !py-0">
          <SectionHeading
            eyebrow="How it works"
            title="Localize your storefront in three steps"
            description="No theme code, no translation agency. LocaleMate plugs into the Shopify locales you already have."
          />
          <div className="grid gap-4 md:grid-cols-3">
            {steps.map((step, index) => (
              <div
                key={step.title}
                className="localemate-reveal rounded-[18px] border border-white/[0.09] bg-white/[0.035] p-6 sm:p-7"
              >
                <span className="mb-4 block text-4xl font-bold tracking-tight text-[#23b5b5]">
                  0{index + 1}
                </span>
                <h3 className="mb-2 text-lg font-semibold text-[#e9eef4]">
                  {step.title}
                </h3>
                <p className="text-sm leading-relaxed text-[#b4c0cc]">
                  {step.description}
                </p>
              </div>
            ))}
          </div>
        </section>

        {/* Use cases */}
        <section id="use-cases" className="scroll-mt-28 !py-0">
          <SectionHeading
            eyebrow="Built for"
            title="For brands that sell beyond one border"
            description="From your first cross-border order to a dozen active markets, LocaleMate keeps every visitor feeling at home."
          />
          <div className="grid gap-3 sm:grid-cols-2 xl:grid-cols-4">
            {useCases.map((item) => {
              const Icon = item.icon;
              return (
                <div
                  key={item.title}
                  className="localemate-reveal rounded-xl border border-white/[0.09] bg-white/[0.035] p-5 transition hover:border-[#23b5b5]/50"
                >
                  <Icon className="mb-3 h-5 w-5 text-[#23b5b5]" />
                  <h3 className="mb-1.5 text-base font-semibold text-[#e9eef4]">
                    {item.title}
                  </h3>
                  <p className="text-sm leading-relaxed text-[#8593a3]">
                    {item.description}
                  </p>
                </div>
              );
            })}
          </div>
        </section>

        {/* Pricing */}
        <section id="pricing" className="scroll-mt-28 !py-0">
          <div className="grid items-center gap-8 lg:grid-cols-2 lg:gap-14">
            <div className="localemate-reveal relative overflow-hidden rounded-[24px] border border-[#23b5b5]/60 bg-gradient-to-br from-[#23b5b5]/15 via-white/[0.035] to-white/[0.025] p-7 sm:p-9">
              <span className="absolute right-5 top-5 rounded-full bg-[#23b5b5] px-3 py-1 text-[10px] font-bold uppercase tracking-wider text-[#03110f]">
                Free forever
              </span>
              <span className="mb-4 block text-xs font-semibold uppercase tracking-[0.16em] text-[#23b5b5]">
                Pricing
              </span>
              <div className="text-6xl font-bold leading-none tracking-tight text-[#e9eef4] sm:text-7xl">
                $0<span className="ml-2 text-base font-medium tracking-normal text-[#8593a3]">/ month</span>
              </div>
              <ul className="my-7 grid gap-3">
                {included.map((item) => (
                  <li key={item} className="flex items-start gap-3 text-sm text-[#b4c0cc]">
                    <Check className="mt-0.5 h-4 w-4 shrink-0 text-[#23b5b5]" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
              <a
                href={SHOPIFY_APP_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 rounded-full bg-[#23b5b5] px-6 py-3.5 text-sm font-semibold text-[#03110f] transition hover:-translate-y-0.5 hover:bg-[#8fe0e0]"
              >
                Add LocaleMate to Shopify <ExternalLink className="h-4 w-4" />
              </a>
            </div>

            <div className="localemate-reveal">
              <h3 className="mb-3 text-2xl font-semibold leading-tight text-[#e9eef4] sm:text-3xl">
                Go global without a global budget
              </h3>
              <p className="mb-4 leading-relaxed text-[#b4c0cc]">
                LocaleMate is free on the Shopify App Store — no per-language pricing, no word counts, no premium tier hiding the AI features.
              </p>
              <p className="leading-relaxed text-[#b4c0cc]">
                Install, select your markets and see your localization score within minutes.
              </p>
            </div>
          </div>
        </section>

        {/* FAQ - left aligned with the section heading */}
        <section id="faq" className="scroll-mt-28 !py-0">
          <SectionHeading
            eyebrow="FAQ"
            title="LocaleMate questions, answered"
            description="Everything merchants ask before installing LocaleMate on their Shopify store."
          />
          <div className="localemate-reveal grid w-full max-w-[820px] gap-2.5">
            {faqItems.map((item, index) => {
              const isOpen = openFaq === index;
              return (
                <div
                  key={item.question}
                  className="overflow-hidden rounded-[14px] border border-white/[0.09] bg-white/[0.035]"
                >
                  <button
                    type="button"
                    aria-expanded={isOpen}
                    onClick={() => setOpenFaq(isOpen ? -1 : index)}
                    className="flex w-full items-center justify-between gap-4 px-5 py-4 text-left text-sm font-semibold text-[#e9eef4] transition hover:text-[#23b5b5] sm:px-6 sm:py-5 sm:text-base"
                  >
                    <span>{item.question}</span>
                    <span
                      className={`grid h-7 w-7 shrink-0 place-items-center rounded-full border border-white/15 text-[#23b5b5] transition duration-200 ${
                        isOpen ? "rotate-180 border-[#23b5b5] bg-[#23b5b5] text-[#03110f]" : ""
                      }`}
                    >
                      <ChevronDown className="h-4 w-4" />
                    </span>
                  </button>
                  {isOpen && (
                    <div className="localemate-faq-content px-5 pb-5 text-sm leading-relaxed text-[#b4c0cc] sm:px-6">
                      {item.answer}
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        </section>

        {/* Final CTA */}
        <section className="!py-0">
          <div className="localemate-reveal relative isolate overflow-hidden rounded-[26px] border border-[#23b5b5]/50 bg-[#0f1722] px-6 py-14 text-center sm:px-10 sm:py-16">
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-0 -z-10"
              style={{
                background:
                  "radial-gradient(600px 300px at 50% 120%, rgba(35,181,181,.22), transparent 70%)",
              }}
            />
            <div className="pointer-events-none absolute left-1/2 top-1/2 -z-10 h-[360px] w-[360px] -translate-x-1/2 -translate-y-1/2 rounded-full border border-[#23b5b5]/15" />
            <div className="pointer-events-none absolute left-1/2 top-1/2 -z-10 h-[500px] w-[500px] -translate-x-1/2 -translate-y-1/2 rounded-full border border-[#23b5b5]/10" />
            <h2 className="mx-auto mb-3 max-w-3xl text-3xl font-bold leading-tight tracking-tight text-[#e9eef4] sm:text-4xl">
              Make every international visitor feel local
            </h2>
            <p className="mx-auto mb-7 max-w-xl text-sm leading-relaxed text-[#b4c0cc] sm:text-base">
              Install LocaleMate free and turn global traffic into global customers with automatic language switching and AI-localized copy.
            </p>
            <a
              href={SHOPIFY_APP_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 rounded-full bg-[#23b5b5] px-6 py-3.5 text-sm font-semibold text-[#03110f] shadow-[0_12px_30px_-12px_rgba(35,181,181,.85)] transition hover:-translate-y-0.5 hover:bg-[#8fe0e0]"
            >
              Install LocaleMate on Shopify — free <Zap className="h-4 w-4" />
            </a>
          </div>
        </section>
      </div>
    </div>
  );
}
