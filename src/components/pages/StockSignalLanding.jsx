import React, { useEffect, useState } from "react";
import {
  ArrowRight,
  BellRing,
  Check,
  ChevronDown,
  CircleAlert,
  ExternalLink,
  Globe2,
  LineChart,
  Mail,
  PackageCheck,
  Palette,
  RefreshCw,
  ShoppingBag,
  Sparkles,
  Tags,
  Truck,
  Users,
  Zap,
} from "lucide-react";

const SHOPIFY_APP_URL = "https://apps.shopify.com/restockly-2";

const stats = [
  { value: "Instant", description: "Web push alerts on restock" },
  { value: "1-tap", description: "Waitlist signup for shoppers" },
  { value: "Live", description: "Demand tracking per product" },
  { value: "$0", description: "Free — unlimited alerts" },
];

const painPoints = [
  "Interested shoppers bounce from sold-out pages forever",
  "Restocks announced to everyone — or no one",
  "No idea which out-of-stock items customers actually want",
  "Manual emails and spreadsheets to track waitlists",
];

const improvements = [
  "A Notify Me button captures demand in one tap",
  "Automatic push alerts the moment inventory returns",
  "Waitlist data shows exactly what to restock first",
  "Signups and restock activity tracked in one dashboard",
];

const features = [
  {
    number: "01",
    icon: BellRing,
    title: "Automatic back-in-stock push alerts",
    description:
      "When a product or variant is replenished, StockSignal instantly sends web push notifications to everyone waiting — no manual sends.",
  },
  {
    number: "02",
    icon: Palette,
    title: "Customizable Notify Me button",
    description:
      "Match the button's design, colors and text to your theme so it feels like part of the product page.",
  },
  {
    number: "03",
    icon: Users,
    title: "Waitlist & customer demand tracking",
    description:
      "See how many shoppers are waiting on each item and prioritize restocks by real demand.",
  },
  {
    number: "04",
    icon: Mail,
    title: "Branded notification templates",
    description:
      "Customize the alert copy and styling so every push notification sounds like your brand and links straight to the product.",
  },
  {
    number: "05",
    icon: LineChart,
    title: "Performance reports",
    description:
      "Track signups, alerts sent and restocking activity from the dashboard to understand how much revenue StockSignal is recovering.",
  },
  {
    number: "06",
    icon: RefreshCw,
    title: "Inventory-aware automation",
    description:
      "StockSignal monitors Shopify inventory, variants and locations, so alerts fire only when the exact variant a shopper wanted is actually available.",
  },
  {
    number: "07",
    icon: Globe2,
    title: "Works with your markets & locales",
    description:
      "Integrates with Shopify locales and Markets settings so alerts and widgets fit international storefronts.",
  },
];

const steps = [
  {
    title: "Install StockSignal",
    description:
      "Add it from the Shopify App Store. The Notify Me widget is ready for your product pages immediately.",
  },
  {
    title: "Customize the button & alerts",
    description:
      "Style the Notify Me button and edit the push notification template to match your brand voice.",
  },
  {
    title: "Restock & relax",
    description:
      "Update inventory as usual — StockSignal notifies waiting shoppers automatically and logs the results in your dashboard.",
  },
];

const useCases = [
  {
    icon: Tags,
    title: "Limited drops & launches",
    description: "Build a waitlist before the restock and sell out the right way.",
  },
  {
    icon: ShoppingBag,
    title: "Apparel with size gaps",
    description: "Alert shoppers when their exact size and color returns.",
  },
  {
    icon: Truck,
    title: "Supply-chain delays",
    description: "Keep customers engaged while you wait on suppliers.",
  },
  {
    icon: LineChart,
    title: "Merchandising teams",
    description: "Use waitlist counts to decide what to reorder first.",
  },
];

const included = [
  "Automatic web push alerts on restock",
  "Customizable Notify Me button",
  "Branded notification templates",
  "Waitlist signups & customer demand tracking",
  "Performance reports & restocking activity",
  "Unlimited products and alerts",
];

const faqItems = [
  {
    question: "Is StockSignal free?",
    answer:
      "Yes. StockSignal is a free Shopify app with no monthly fee and no per-alert charges.",
  },
  {
    question: "How do shoppers sign up for alerts?",
    answer:
      "They tap the Notify Me button on an out-of-stock product page and opt in to web push notifications in one step.",
  },
  {
    question: "When are back-in-stock alerts sent?",
    answer:
      "Automatically, as soon as StockSignal detects that the product or variant's inventory is back above zero.",
  },
  {
    question: "Can I customize the Notify Me button and notification?",
    answer:
      "Yes. Both the button design and the notification templates can be styled and reworded to fit your brand.",
  },
  {
    question: "Can I see which products have the most demand?",
    answer:
      "Yes. The dashboard shows waitlist signups per product so you can prioritize what to restock.",
  },
  {
    question: "Does StockSignal work with variants and multiple locations?",
    answer:
      "Yes. It monitors inventory at the variant level across your Shopify locations so alerts match what the shopper actually wanted.",
  },
];

function StockSignalSectionHeading({ eyebrow, title, description }) {
  return (
    <div className="stocksignal-reveal mb-10 max-w-2xl">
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

function StockSignalCheckList({ items, variant = "check" }) {
  return (
    <ul className="grid gap-3">
      {items.map((item) => (
        <li
          key={item}
          className="flex items-start gap-3 text-sm leading-relaxed text-[#b4c0cc] sm:text-[15px]"
        >
          {variant === "problem" ? (
            <CircleAlert className="mt-0.5 h-[18px] w-[18px] shrink-0 text-[#ff6b6b]" />
          ) : (
            <Check className="mt-0.5 h-[18px] w-[18px] shrink-0 text-[#23b5b5]" />
          )}
          <span>{item}</span>
        </li>
      ))}
    </ul>
  );
}

function StockSignalPreview() {
  return (
    <div className="relative mx-auto w-full max-w-[560px]">
      <div className="absolute -inset-7 rounded-[40px] bg-[#23b5b5]/15 blur-3xl" />
      <div className="stocksignal-float relative overflow-hidden rounded-[22px] border border-white/10 bg-[#0f1722] shadow-[0_24px_70px_-24px_rgba(0,0,0,0.8)]">
        <div className="flex items-center gap-2 border-b border-white/10 px-4 py-3 text-xs text-[#8593a3]">
          <span className="h-2.5 w-2.5 rounded-full bg-[#ff5f57]" />
          <span className="h-2.5 w-2.5 rounded-full bg-[#febc2e]" />
          <span className="h-2.5 w-2.5 rounded-full bg-[#28c840]" />
          <span className="ml-auto">StockSignal · Restock alerts</span>
        </div>

        <div className="space-y-3 p-4 sm:p-5">
          <div className="rounded-xl border border-white/10 bg-white/[0.025] p-3.5">
            <div className="mb-3 flex flex-wrap items-center justify-between gap-2">
              <span className="text-sm font-semibold text-[#e9eef4]">
                Wool Overshirt · Olive / L
              </span>
              <span className="rounded-full bg-[#ff6b6b]/15 px-2.5 py-1 text-[10px] font-semibold uppercase tracking-wide text-[#ff8585]">
                Sold out
              </span>
            </div>
            <div className="flex items-center justify-center gap-2 rounded-lg bg-[#23b5b5] px-3 py-3 text-xs font-bold text-[#03110f] shadow-[0_8px_22px_-12px_rgba(35,181,181,.9)]">
              <BellRing className="h-4 w-4" />
              Notify me when it's back
            </div>
          </div>

          <div className="grid grid-cols-2 gap-3">
            <div className="rounded-xl border border-white/10 bg-white/[0.025] p-3.5">
              <span className="block text-[11px] text-[#8593a3]">Waitlist signups</span>
              <strong className="mt-1 block text-2xl font-bold tracking-tight text-[#e9eef4]">
                312
              </strong>
              <span className="mt-1 inline-flex items-center gap-1 text-[10px] font-semibold text-[#3ddc97]">
                <ArrowRight className="h-3 w-3 -rotate-45" /> 48 this week
              </span>
            </div>
            <div className="rounded-xl border border-white/10 bg-white/[0.025] p-3.5">
              <span className="block text-[11px] text-[#8593a3]">Alerts → orders</span>
              <strong className="mt-1 block text-2xl font-bold tracking-tight text-[#e9eef4]">
                27%
              </strong>
              <span className="mt-1 block text-[10px] text-[#8593a3]">
                last restock
              </span>
            </div>
          </div>

          <div className="flex items-start gap-3 rounded-xl border border-white/10 bg-[#182332] p-3.5 shadow-lg">
            <span className="grid h-9 w-9 shrink-0 place-items-center rounded-lg bg-gradient-to-br from-[#23b5b5] to-[#1a9797] text-xs font-extrabold text-[#03110f]">
              SS
            </span>
            <div className="min-w-0">
              <strong className="block text-xs font-semibold text-[#e9eef4]">
                Back in stock: Wool Overshirt
              </strong>
              <span className="mt-1 block text-[11px] leading-relaxed text-[#b4c0cc]">
                Olive / L is available again — grab it before it's gone.
              </span>
            </div>
            <span className="ml-auto mt-0.5 h-2 w-2 shrink-0 rounded-full bg-[#3ddc97]" />
          </div>
        </div>
      </div>
      <div className="pointer-events-none absolute -bottom-5 -right-3 hidden rounded-xl border border-white/10 bg-[#111c29] px-4 py-3 shadow-xl sm:block">
        <div className="flex items-center gap-2 text-[11px] font-medium text-[#b4c0cc]">
          <PackageCheck className="h-4 w-4 text-[#23b5b5]" />
          Inventory detected automatically
        </div>
      </div>
    </div>
  );
}

export default function StockSignalLanding() {
  const [openFaq, setOpenFaq] = useState(0);

  useEffect(() => {
    const elements = document.querySelectorAll(".stocksignal-reveal");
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
        @keyframes stocksignal-float {
          0%, 100% { transform: translateY(0); }
          50% { transform: translateY(-7px); }
        }
        @keyframes stocksignal-faq-in {
          from { opacity: 0; transform: translateY(-4px); }
          to { opacity: 1; transform: translateY(0); }
        }
        .stocksignal-reveal {
          opacity: 0;
          transform: translateY(18px);
          transition: opacity .65s ease, transform .65s ease;
        }
        .stocksignal-reveal.is-visible {
          opacity: 1;
          transform: translateY(0);
        }
        .stocksignal-float { animation: stocksignal-float 7s ease-in-out infinite; }
        .stocksignal-faq-content { animation: stocksignal-faq-in .22s ease both; }
        @media (prefers-reduced-motion: reduce) {
          .stocksignal-reveal { opacity: 1; transform: none; transition: none; }
          .stocksignal-float, .stocksignal-faq-content { animation: none; }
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
            <div className="stocksignal-reveal">
              <div className="mb-5 inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/[0.035] px-3 py-1.5 text-xs font-medium text-[#b4c0cc]">
                <span className="h-2 w-2 rounded-full bg-[#23b5b5] shadow-[0_0_0_4px_rgba(35,181,181,.15)]" />
                Free Shopify back-in-stock alerts app
              </div>

              <h1 className="max-w-2xl text-4xl font-bold leading-[1.12] tracking-tight text-[#e9eef4] sm:text-5xl lg:text-[3.55rem]">
                Turn “sold out” into{" "}
                <span className="text-[#23b5b5]">a sale waiting to happen</span>
              </h1>
              <p className="mt-5 max-w-[570px] text-base leading-relaxed text-[#b4c0cc] sm:text-lg">
                StockSignal adds a branded Notify Me button to out-of-stock products, lets shoppers join a waitlist in one tap, and sends automatic web push notifications the moment inventory is back — so the customers who wanted it most are the first to buy.
              </p>

              <div className="mt-7 flex flex-wrap gap-3">
                <a
                  href={SHOPIFY_APP_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group inline-flex items-center gap-2 rounded-full bg-[#23b5b5] px-6 py-3.5 text-sm font-semibold text-[#03110f] shadow-[0_12px_30px_-12px_rgba(35,181,181,.85)] transition duration-200 hover:-translate-y-0.5 hover:bg-[#8fe0e0]"
                >
                  Install StockSignal free <Zap className="h-4 w-4" />
                </a>
                <a
                  href="#how-it-works"
                  className="inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/[0.035] px-6 py-3.5 text-sm font-semibold text-[#e9eef4] transition hover:border-[#23b5b5] hover:text-[#23b5b5]"
                >
                  See how it works <ArrowRight className="h-4 w-4" />
                </a>
              </div>

              <div className="mt-6 flex flex-wrap gap-x-5 gap-y-2 text-xs text-[#8593a3] sm:text-sm">
                {[
                  "100% free — no credit card",
                  "Automatic restock detection",
                  "Customizable Notify Me button",
                ].map((item) => (
                  <span key={item} className="inline-flex items-center gap-2">
                    <Check className="h-4 w-4 text-[#23b5b5]" /> {item}
                  </span>
                ))}
              </div>
            </div>

            <div className="stocksignal-reveal">
              <StockSignalPreview />
            </div>
          </div>

          <div className="mx-auto mt-12 grid max-w-[1080px] gap-3 sm:grid-cols-2 xl:grid-cols-4">
            {stats.map((item, index) => (
              <div
                key={item.value}
                className="stocksignal-reveal relative overflow-hidden rounded-[18px] border border-white/[0.09] bg-white/[0.035] px-5 py-6 text-center"
                style={{ transitionDelay: `${index * 70}ms` }}
              >
                <span className="absolute inset-x-0 top-0 h-[3px] bg-[#23b5b5]" />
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

        {/* Why StockSignal */}
        <section id="why" className="scroll-mt-28 !py-0">
          <StockSignalSectionHeading
            eyebrow="Why StockSignal"
            title="Every “sold out” page is quietly leaking revenue"
            description="Shoppers who hit an out-of-stock product rarely come back on their own. StockSignal captures that intent and brings them back automatically when you restock."
          />
          <div className="grid gap-4 lg:grid-cols-2">
            <div className="stocksignal-reveal rounded-[18px] border border-dashed border-white/15 bg-white/[0.025] p-6 sm:p-7">
              <h3 className="mb-5 flex items-center gap-3 text-lg font-semibold text-[#e9eef4]">
                <span className="grid h-9 w-9 place-items-center rounded-lg bg-[#ff6b6b]/10 text-[#ff8585]">
                  <CircleAlert className="h-5 w-5" />
                </span>
                Without StockSignal
              </h3>
              <StockSignalCheckList items={painPoints} variant="problem" />
            </div>
            <div className="stocksignal-reveal rounded-[18px] border border-[#23b5b5]/50 bg-gradient-to-br from-[#23b5b5]/10 to-white/[0.025] p-6 sm:p-7">
              <h3 className="mb-5 flex items-center gap-3 text-lg font-semibold text-[#e9eef4]">
                <span className="grid h-9 w-9 place-items-center rounded-lg bg-[#23b5b5]/15 text-[#23b5b5]">
                  <Sparkles className="h-5 w-5" />
                </span>
                With StockSignal
              </h3>
              <StockSignalCheckList items={improvements} />
            </div>
          </div>
        </section>

        {/* Features */}
        <section id="features" className="scroll-mt-28 !py-0">
          <StockSignalSectionHeading
            eyebrow="Features"
            title="From waitlist to checkout, automatically"
            description="StockSignal watches your inventory so you don't have to, and re-engages shoppers with timely, on-brand notifications."
          />
          <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-3">
            {features.map((feature, index) => {
              const Icon = feature.icon;
              return (
                <article
                  key={feature.number}
                  className={`stocksignal-reveal group relative overflow-hidden rounded-[18px] border border-white/[0.09] bg-white/[0.035] p-6 transition duration-300 hover:-translate-y-1 hover:border-[#23b5b5]/60 ${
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
          <StockSignalSectionHeading
            eyebrow="How it works"
            title="Recover lost sales in three steps"
            description="Setup takes minutes; the alerts run on their own from then on."
          />
          <div className="grid gap-4 md:grid-cols-3">
            {steps.map((step, index) => (
              <div
                key={step.title}
                className="stocksignal-reveal rounded-[18px] border border-white/[0.09] bg-white/[0.035] p-6 sm:p-7"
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
          <StockSignalSectionHeading
            eyebrow="Built for"
            title="For any store where demand outruns supply"
            description="Limited drops, seasonal sellouts, supplier delays — StockSignal keeps the demand warm until you can serve it."
          />
          <div className="grid gap-3 sm:grid-cols-2 xl:grid-cols-4">
            {useCases.map((item) => {
              const Icon = item.icon;
              return (
                <div
                  key={item.title}
                  className="stocksignal-reveal rounded-xl border border-white/[0.09] bg-white/[0.035] p-5 transition hover:border-[#23b5b5]/50"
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
            <div className="stocksignal-reveal relative overflow-hidden rounded-[24px] border border-[#23b5b5]/60 bg-gradient-to-br from-[#23b5b5]/15 via-white/[0.035] to-white/[0.025] p-7 sm:p-9">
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
                  <li
                    key={item}
                    className="flex items-start gap-3 text-sm text-[#b4c0cc]"
                  >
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
                Add StockSignal to Shopify <ExternalLink className="h-4 w-4" />
              </a>
            </div>

            <div className="stocksignal-reveal">
              <h3 className="mb-3 text-2xl font-semibold leading-tight text-[#e9eef4] sm:text-3xl">
                Recovered revenue at zero cost
              </h3>
              <p className="mb-4 leading-relaxed text-[#b4c0cc]">
                StockSignal is free on the Shopify App Store — no per-notification pricing and no caps on waitlist size.
              </p>
              <p className="leading-relaxed text-[#b4c0cc]">
                Install it today and the next restock pays you back with sales you'd otherwise have lost.
              </p>
            </div>
          </div>
        </section>

        {/* FAQ */}
        <section id="faq" className="scroll-mt-28 !py-0">
          <StockSignalSectionHeading
            eyebrow="FAQ"
            title="StockSignal questions, answered"
            description="Everything merchants ask before installing StockSignal on their Shopify store."
          />
          <div className="stocksignal-reveal grid max-w-[820px] gap-2.5">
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
                    <div className="stocksignal-faq-content px-5 pb-5 text-sm leading-relaxed text-[#b4c0cc] sm:px-6">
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
          <div className="stocksignal-reveal relative isolate overflow-hidden rounded-[26px] border border-[#23b5b5]/50 bg-[#0f1722] px-6 py-14 text-center sm:px-10 sm:py-16">
            <div className="pointer-events-none absolute left-1/2 top-1/2 -z-10 h-[380px] w-[380px] -translate-x-1/2 -translate-y-1/2 rounded-full border border-[#23b5b5]/20" />
            <div className="pointer-events-none absolute left-1/2 top-1/2 -z-10 h-[540px] w-[540px] -translate-x-1/2 -translate-y-1/2 rounded-full border border-[#23b5b5]/10" />
            <Sparkles className="mx-auto mb-5 h-7 w-7 text-[#23b5b5]" />
            <h2 className="mx-auto max-w-3xl text-3xl font-bold leading-tight tracking-tight text-[#e9eef4] sm:text-4xl">
              Never lose a sale to “sold out” again
            </h2>
            <p className="mx-auto mt-4 max-w-2xl text-base leading-relaxed text-[#b4c0cc]">
              Install StockSignal free, add a Notify Me button to every out-of-stock product and let automatic push alerts bring shoppers back.
            </p>
            <a
              href={SHOPIFY_APP_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="mt-7 inline-flex items-center gap-2 rounded-full bg-[#23b5b5] px-6 py-3.5 text-sm font-semibold text-[#03110f] shadow-[0_12px_30px_-12px_rgba(35,181,181,.85)] transition hover:-translate-y-0.5 hover:bg-[#8fe0e0]"
            >
              Install StockSignal on Shopify — free <Zap className="h-4 w-4" />
            </a>
          </div>
        </section>
      </div>
    </div>
  );
}
