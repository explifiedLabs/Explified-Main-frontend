import React, { useEffect, useState } from "react";
import {
  ArrowRight,
  Check,
  ChevronDown,
  CircleDollarSign,
  ExternalLink,
  Globe2,
  MapPin,
  Palette,
  ShieldCheck,
  Smartphone,
  Sparkles,
  Wallet,
  Zap,
} from "lucide-react";

const SHOPIFY_APP_URL = "https://apps.shopify.com/currency-switcher-app";

const stats = [
  { value: "Multi", description: "Currencies shown on the storefront" },
  { value: "Auto", description: "Currency by visitor location" },
  { value: "0", description: "Changes to checkout or payments" },
  { value: "$0", description: "Free — unlimited currencies" },
];

const painPoints = [
  "Visitors converting prices in their head or a second tab",
  "A storefront that looks foreign to most of the world",
  "Clunky converters that slow the page or break the theme",
  "Fear of touching checkout or payment settings",
];

const improvements = [
  "Prices shown in each visitor's local currency automatically",
  "A familiar storefront for global shoppers",
  "A lightweight widget styled to match your theme",
  "Checkout and payment processing left exactly as they are",
];

const features = [
  {
    number: "01",
    icon: MapPin,
    title: "Automatic currency detection",
    description:
      "Detects the shopper's location and switches the displayed currency on arrival, with a manual override always one click away.",
  },
  {
    number: "02",
    icon: CircleDollarSign,
    title: "Multi-currency price display",
    description:
      "Show product and collection prices in any of the currencies you enable, converted using the rates from your store settings.",
  },
  {
    number: "03",
    icon: Palette,
    title: "Customizable switcher widget",
    description:
      "Choose placement, style and which currencies appear so the selector blends into your theme instead of standing out.",
  },
  {
    number: "04",
    icon: ShieldCheck,
    title: "Zero impact on checkout",
    description:
      "CrossCurrency only changes what shoppers see while browsing. Checkout behavior, payment processing and your existing settings stay completely untouched.",
  },
  {
    number: "05",
    icon: Zap,
    title: "Lightweight and theme-friendly",
    description:
      "A small storefront script that loads fast and plays nicely with Online Store 2.0 themes — no layout shifts, no heavy dependencies.",
  },
  {
    number: "06",
    icon: Wallet,
    title: "Merchant control over currencies",
    description:
      "Pick exactly which currencies to offer and set a default, so you present the markets you actually serve.",
  },
  {
    number: "07",
    icon: Globe2,
    title: "Built for international growth",
    description:
      "Pair local-currency display with your market expansion so first-time international visitors feel at home immediately.",
  },
];

const steps = [
  {
    title: "Install CrossCurrency",
    description:
      "Add it from the Shopify App Store — it's ready to configure immediately.",
  },
  {
    title: "Choose currencies & style",
    description:
      "Select the currencies to display, set a default and customize the switcher's position and look.",
  },
  {
    title: "Go live",
    description:
      "Auto-detection starts converting prices for visitors right away, using your store's conversion rates.",
  },
];

const useCases = [
  {
    icon: Globe2,
    title: "Global DTC brands",
    description:
      "Present prices in GBP, EUR, INR, AUD and more without separate storefronts.",
  },
  {
    icon: Sparkles,
    title: "Stores testing new markets",
    description: "Show local pricing before committing to full market setup.",
  },
  {
    icon: Smartphone,
    title: "Mobile-heavy traffic",
    description: "A compact switcher that stays usable on small screens.",
  },
  {
    icon: CircleDollarSign,
    title: "Price-sensitive categories",
    description: "Remove conversion anxiety on every product page.",
  },
];

const included = [
  "Display prices in multiple currencies",
  "Automatic currency detection by location",
  "Customizable selector widget & placement",
  "Uses your store's own conversion rates",
  "No changes to checkout or payments",
  "Unlimited currencies, no monthly fee",
];

const faqItems = [
  {
    question: "Is CrossCurrency free?",
    answer:
      "Yes. CrossCurrency is a free Shopify app with no monthly fee and no limit on the number of currencies you display.",
  },
  {
    question: "Does CrossCurrency change my checkout currency?",
    answer:
      "No. It only changes the currency displayed while browsing. Checkout behavior and payment processing are handled by Shopify exactly as before.",
  },
  {
    question: "Where do the exchange rates come from?",
    answer:
      "Prices are converted using the conversion rates provided through your store's settings, so what shoppers see stays consistent with your Shopify configuration.",
  },
  {
    question: "Can shoppers choose a currency manually?",
    answer:
      "Yes. Automatic detection picks a currency based on location, and the switcher widget lets shoppers change it anytime.",
  },
  {
    question: "Can I customize how the switcher looks?",
    answer:
      "Yes. You can choose the widget's position and appearance and decide which currencies are listed.",
  },
  {
    question: "Will it slow down my store?",
    answer:
      "No. CrossCurrency is a lightweight storefront script designed to load fast and avoid layout shifts.",
  },
];

function CrossCurrencySectionHeading({ eyebrow, title, description }) {
  return (
    <div className="crosscurrency-reveal mb-10 max-w-2xl">
      <span className="mb-3 inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.16em] text-[#23b5b5]">
        <span className="h-0.5 w-6 bg-[#23b5b5]" />
        {eyebrow}
      </span>
      <h2 className="mb-3 text-3xl font-bold leading-tight tracking-tight text-[#e9eef4] sm:text-4xl">
        {title}
      </h2>
      {description && (
        <p className="text-base leading-relaxed text-[#b4c0cc]">
          {description}
        </p>
      )}
    </div>
  );
}

function CrossCurrencyCheckList({ items, variant = "check" }) {
  const Icon = variant === "x" ? null : Check;
  return (
    <ul className="grid gap-3">
      {items.map((item) => (
        <li
          key={item}
          className="flex items-start gap-3 text-sm leading-relaxed text-[#b4c0cc] sm:text-[15px]"
        >
          {Icon ? (
            <Icon
              className={`mt-0.5 h-[18px] w-[18px] shrink-0 ${
                variant === "x" ? "text-[#ff6b6b]" : "text-[#23b5b5]"
              }`}
            />
          ) : (
            <span className="mt-[7px] h-2 w-2 shrink-0 rounded-full bg-[#ff6b6b]" />
          )}
          <span>{item}</span>
        </li>
      ))}
    </ul>
  );
}

function CurrencySwitcherPreview() {
  return (
    <div className="relative mx-auto w-full max-w-[560px]">
      <div className="absolute -inset-7 rounded-[40px] bg-[#23b5b5]/15 blur-3xl" />
      <div className="crosscurrency-float relative overflow-hidden rounded-[22px] border border-white/10 bg-[#0f1722] shadow-[0_24px_70px_-24px_rgba(0,0,0,0.8)]">
        <div className="flex items-center gap-2 border-b border-white/10 px-4 py-3 text-xs text-[#8593a3]">
          <span className="h-2.5 w-2.5 rounded-full bg-[#ff5f57]" />
          <span className="h-2.5 w-2.5 rounded-full bg-[#febc2e]" />
          <span className="h-2.5 w-2.5 rounded-full bg-[#28c840]" />
          <span className="ml-auto">CrossCurrency · Storefront</span>
        </div>

        <div className="space-y-3 p-4 sm:p-5">
          <div className="flex flex-wrap items-center justify-between gap-2 rounded-xl border border-white/[0.08] bg-white/[0.025] px-3 py-3 text-xs">
            <span className="text-[#b4c0cc]">Detected</span>
            <span className="text-[#e9eef4]">🇬🇧 London · GBP</span>
            <span className="rounded-full bg-emerald-400/10 px-2.5 py-1 text-[10px] font-semibold text-emerald-300">
              Auto
            </span>
          </div>

          <div className="rounded-xl border border-white/[0.08] bg-white/[0.025] p-4">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <span className="text-sm font-semibold text-[#e9eef4]">Handwoven Throw</span>
              <strong className="text-xl font-bold text-[#e9eef4]">£47.20</strong>
            </div>
            <div className="mt-2 flex items-center justify-between text-xs text-[#8593a3]">
              <span>Base price</span>
              <span>$59.00 USD</span>
            </div>
          </div>

          <div className="flex flex-wrap gap-2 py-1">
            <span className="rounded-full border border-[#23b5b5]/60 bg-[#23b5b5]/15 px-3 py-1.5 text-xs font-semibold text-[#23b5b5]">£ GBP</span>
            <span className="rounded-full border border-white/10 bg-white/[0.025] px-3 py-1.5 text-xs text-[#b4c0cc]">$ USD</span>
            <span className="rounded-full border border-white/10 bg-white/[0.025] px-3 py-1.5 text-xs text-[#b4c0cc]">€ EUR</span>
            <span className="rounded-full border border-white/10 bg-white/[0.025] px-3 py-1.5 text-xs text-[#b4c0cc]">₹ INR</span>
            <span className="rounded-full border border-white/10 bg-white/[0.025] px-3 py-1.5 text-xs text-[#b4c0cc]">¥ JPY</span>
            <span className="rounded-full border border-white/10 bg-white/[0.025] px-3 py-1.5 text-xs text-[#b4c0cc]">A$ AUD</span>
          </div>

          <div className="flex flex-wrap items-center justify-between gap-2 rounded-xl border border-white/[0.08] bg-white/[0.025] px-3 py-3 text-xs">
            <span className="text-[#b4c0cc]">Widget position</span>
            <span className="text-[#e9eef4]">Bottom-right · pill style</span>
            <span className="rounded-full bg-[#23b5b5]/15 px-2.5 py-1 text-[10px] font-semibold text-[#23b5b5]">
              Customizable
            </span>
          </div>
        </div>
      </div>
    </div>
  );
}

export default function CrossCurrencyLanding() {
  const [openFaq, setOpenFaq] = useState(0);

  useEffect(() => {
    const elements = document.querySelectorAll(".crosscurrency-reveal");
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
        @keyframes crosscurrency-float {
          0%, 100% { transform: translateY(0); }
          50% { transform: translateY(-7px); }
        }
        @keyframes crosscurrency-faq-in {
          from { opacity: 0; transform: translateY(-4px); }
          to { opacity: 1; transform: translateY(0); }
        }
        .crosscurrency-reveal {
          opacity: 0;
          transform: translateY(18px);
          transition: opacity .65s ease, transform .65s ease;
        }
        .crosscurrency-reveal.is-visible {
          opacity: 1;
          transform: translateY(0);
        }
        .crosscurrency-float { animation: crosscurrency-float 7s ease-in-out infinite; }
        .crosscurrency-faq-content { animation: crosscurrency-faq-in .22s ease both; }
        @media (prefers-reduced-motion: reduce) {
          .crosscurrency-reveal { opacity: 1; transform: none; transition: none; }
          .crosscurrency-float, .crosscurrency-faq-content { animation: none; }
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
            <div className="crosscurrency-reveal">
              <div className="mb-5 inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/[0.035] px-3 py-1.5 text-xs font-medium text-[#b4c0cc]">
                <span className="h-2 w-2 rounded-full bg-[#23b5b5] shadow-[0_0_0_4px_rgba(35,181,181,.15)]" />
                Free Shopify currency switcher app
              </div>

              <h1 className="max-w-2xl text-4xl font-bold leading-[1.12] tracking-tight text-[#e9eef4] sm:text-5xl lg:text-[3.55rem]">
                Show prices in <span className="text-[#23b5b5]">the currency shoppers think in</span>
              </h1>
              <p className="mt-5 max-w-[570px] text-base leading-relaxed text-[#b4c0cc] sm:text-lg">
                CrossCurrency adds a lightweight currency switcher to your storefront that detects each visitor's location and displays product prices in their local currency — using your store's conversion rates and leaving Shopify checkout exactly as it is.
              </p>

              <div className="mt-7 flex flex-wrap gap-3">
                <a
                  href={SHOPIFY_APP_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group inline-flex items-center gap-2 rounded-full bg-[#23b5b5] px-6 py-3.5 text-sm font-semibold text-[#03110f] shadow-[0_12px_30px_-12px_rgba(35,181,181,.85)] transition duration-200 hover:-translate-y-0.5 hover:bg-[#8fe0e0]"
                >
                  Install CrossCurrency free <Zap className="h-4 w-4" />
                </a>
                <a
                  href="#how-it-works"
                  className="inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/[0.035] px-6 py-3.5 text-sm font-semibold text-[#e9eef4] transition hover:border-[#23b5b5] hover:text-[#23b5b5]"
                >
                  See how it works <ArrowRight className="h-4 w-4" />
                </a>
              </div>

              <div className="mt-6 flex flex-wrap gap-x-5 gap-y-2 text-xs text-[#8593a3] sm:text-sm">
                {["100% free — no credit card", "Automatic location detection", "Checkout stays untouched"].map((item) => (
                  <span key={item} className="inline-flex items-center gap-2">
                    <Check className="h-4 w-4 text-[#23b5b5]" /> {item}
                  </span>
                ))}
              </div>
            </div>

            <div className="crosscurrency-reveal">
              <CurrencySwitcherPreview />
            </div>
          </div>

          <div className="mt-12 grid gap-3 sm:grid-cols-2 xl:grid-cols-4">
            {stats.map((item) => (
              <div
                key={item.value}
                className="crosscurrency-reveal relative overflow-hidden rounded-[18px] border border-white/[0.09] bg-white/[0.035] p-5 sm:p-6"
              >
                <span className="absolute inset-y-0 left-0 w-[3px] bg-[#23b5b5]" />
                <strong className="block text-3xl font-bold tracking-tight text-[#e9eef4] sm:text-4xl">
                  {item.value}
                </strong>
                <span className="mt-1 block text-sm leading-relaxed text-[#8593a3]">
                  {item.description}
                </span>
              </div>
            ))}
          </div>
        </section>

        {/* Why CrossCurrency */}
        <section id="why" className="scroll-mt-28 !py-0">
          <CrossCurrencySectionHeading
            eyebrow="Why CrossCurrency"
            title="Foreign prices create friction. Local prices create trust."
            description="When an international shopper has to mentally convert prices, they hesitate — or leave. CrossCurrency removes that moment of doubt."
          />
          <div className="grid gap-4 lg:grid-cols-2">
            <div className="crosscurrency-reveal rounded-[18px] border border-dashed border-white/15 bg-white/[0.025] p-6 sm:p-7">
              <h3 className="mb-5 flex items-center gap-2 text-lg font-semibold text-[#e9eef4]">
                <span className="grid h-8 w-8 place-items-center rounded-lg bg-[#ff6b6b]/10 text-[#ff6b6b]">×</span>
                Without CrossCurrency
              </h3>
              <CrossCurrencyCheckList items={painPoints} variant="x" />
            </div>
            <div className="crosscurrency-reveal rounded-[18px] border border-[#23b5b5]/50 bg-gradient-to-b from-[#23b5b5]/10 to-white/[0.02] p-6 sm:p-7">
              <h3 className="mb-5 flex items-center gap-2 text-lg font-semibold text-[#e9eef4]">
                <span className="grid h-8 w-8 place-items-center rounded-lg bg-[#23b5b5]/15 text-[#23b5b5]">✦</span>
                With CrossCurrency
              </h3>
              <CrossCurrencyCheckList items={improvements} />
            </div>
          </div>
        </section>

        {/* Features */}
        <section id="features" className="scroll-mt-28 !py-0">
          <CrossCurrencySectionHeading
            eyebrow="Features"
            title="A currency switcher that just works"
            description="Simple to set up, light on the page and faithful to your store's own conversion rates."
          />
          <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-3">
            {features.map((feature, index) => {
              const Icon = feature.icon;
              return (
                <article
                  key={feature.number}
                  className={`crosscurrency-reveal group relative overflow-hidden rounded-[18px] border border-white/[0.09] bg-white/[0.035] p-6 transition duration-300 hover:-translate-y-1 hover:border-[#23b5b5]/60 ${
                    index === 6 ? "sm:col-span-2 xl:col-span-1" : ""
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
          <CrossCurrencySectionHeading
            eyebrow="How it works"
            title="Local prices in three steps"
            description="No code and no risk to your checkout flow."
          />
          <div className="grid gap-4 md:grid-cols-3">
            {steps.map((step, index) => (
              <div
                key={step.title}
                className="crosscurrency-reveal rounded-[18px] border border-white/[0.09] bg-white/[0.035] p-6 sm:p-7"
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
          <CrossCurrencySectionHeading
            eyebrow="Built for"
            title="For stores with customers in more than one country"
            description="Whether you ship worldwide or to a few neighbors, CrossCurrency makes browsing feel local."
          />
          <div className="grid gap-3 sm:grid-cols-2 xl:grid-cols-4">
            {useCases.map((item) => {
              const Icon = item.icon;
              return (
                <div
                  key={item.title}
                  className="crosscurrency-reveal rounded-xl border border-white/[0.09] bg-white/[0.035] p-5 transition hover:border-[#23b5b5]/50"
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
            <div className="crosscurrency-reveal relative overflow-hidden rounded-[24px] border border-[#23b5b5]/60 bg-gradient-to-br from-[#23b5b5]/15 via-white/[0.035] to-white/[0.025] p-7 sm:p-9">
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
                Add CrossCurrency to Shopify <ExternalLink className="h-4 w-4" />
              </a>
            </div>

            <div className="crosscurrency-reveal">
              <h3 className="mb-3 text-2xl font-semibold leading-tight text-[#e9eef4] sm:text-3xl">
                Multi-currency display, no price tag
              </h3>
              <p className="mb-4 leading-relaxed text-[#b4c0cc]">
                CrossCurrency is free on the Shopify App Store with no currency limits and no premium tier.
              </p>
              <p className="leading-relaxed text-[#b4c0cc]">
                Install it, enable your currencies and let international visitors shop in prices they recognize.
              </p>
            </div>
          </div>
        </section>

        {/* FAQ */}
        <section id="faq" className="scroll-mt-28 !py-0">
          <CrossCurrencySectionHeading
            eyebrow="FAQ"
            title="CrossCurrency questions, answered"
            description="Everything merchants ask before installing CrossCurrency on their Shopify store."
          />
          <div className="crosscurrency-reveal grid max-w-[820px] gap-2.5">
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
                        isOpen
                          ? "rotate-180 border-[#23b5b5] bg-[#23b5b5] text-[#03110f]"
                          : ""
                      }`}
                    >
                      <ChevronDown className="h-4 w-4" />
                    </span>
                  </button>
                  {isOpen && (
                    <div className="crosscurrency-faq-content px-5 pb-5 text-sm leading-relaxed text-[#b4c0cc] sm:px-6">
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
          <div className="crosscurrency-reveal relative isolate overflow-hidden rounded-[26px] border border-[#23b5b5]/50 bg-[#0f1722] px-6 py-14 text-center sm:px-10 sm:py-16">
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
              Let the world shop in its own currency
            </h2>
            <p className="mx-auto mb-7 max-w-2xl text-base leading-relaxed text-[#b4c0cc]">
              Install CrossCurrency free and show every visitor local prices — with zero changes to your Shopify checkout.
            </p>
            <a
              href={SHOPIFY_APP_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 rounded-full bg-[#23b5b5] px-6 py-3.5 text-sm font-semibold text-[#03110f] shadow-[0_12px_30px_-12px_rgba(35,181,181,.85)] transition hover:-translate-y-0.5 hover:bg-[#8fe0e0]"
            >
              Install CrossCurrency on Shopify — free <Zap className="h-4 w-4" />
            </a>
          </div>
        </section>
      </div>
    </div>
  );
}
