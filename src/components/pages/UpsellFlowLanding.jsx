import React, { useEffect, useState } from "react";
import {
  ArrowLeftRight,
  ArrowRight,
  BarChart3,
  Check,
  ChevronDown,
  ClipboardList,
  Gift,
  Package,
  ShoppingCart,
  Sparkles,
  Tag,
  TrendingUp,
  Users,
  Zap,
} from "lucide-react";

const SHOPIFY_APP_URL = "https://apps.shopify.com/upsellflow-1";

const stats = [
  {
    value: "2",
    description: "High-intent moments: cart & thank-you page",
  },
  {
    value: "1-click",
    description: "Variant swaps before checkout",
  },
  {
    value: "Built-in",
    description: "Impression & conversion analytics",
  },
  {
    value: "$0",
    description: "Free — no revenue share",
  },
];

const painPoints = [
  "Shoppers never see the premium variant they'd have chosen",
  "The thank-you page is a dead end",
  "Third-party tracking scripts needed just to measure upsells",
  "Pop-ups that interrupt and hurt conversion",
];

const improvements = [
  "Upgraded variants offered as a one-click swap in the cart",
  "Thank-you and order status pages that keep selling",
  "Impressions and conversions tracked natively",
  "Clean offers that match your checkout, not fight it",
];

const features = [
  {
    number: "01",
    icon: ArrowLeftRight,
    title: "Pre-checkout product swaps",
    description:
      "Show a higher-tier variant — bigger size, bundle, pro edition — next to the item in the cart and let shoppers upgrade in one click.",
  },
  {
    number: "02",
    icon: ShoppingCart,
    title: "Thank-you page recommendations",
    description:
      "Display secondary offers and add-ons right after purchase, when trust and intent are at their peak.",
  },
  {
    number: "03",
    icon: Package,
    title: "Order status page offers",
    description:
      "Keep recommendations visible on the order status page shoppers return to while they wait for delivery.",
  },
  {
    number: "04",
    icon: BarChart3,
    title: "Built-in analytics dashboard",
    description:
      "Track impressions, click-through rates and conversion events for every offer without wiring up third-party tracking or custom pixels.",
    wide: true,
  },
  {
    number: "05",
    icon: Tag,
    title: "Custom recommendations per product",
    description:
      "Pair each product with the alternatives or add-ons that make sense, so offers feel curated instead of random.",
    wide: true,
  },
  {
    number: "06",
    icon: Users,
    title: "Works with Shopify customer accounts",
    description:
      "Integrates with Shopify customer accounts so post-purchase offers appear exactly where returning customers look.",
    wide: true,
  },
  {
    number: "07",
    icon: Zap,
    title: "Real-time, lightweight offers",
    description:
      "Offers render in real time with no heavy scripts, keeping your cart and checkout fast on every device.",
    wide: true,
  },
];

const steps = [
  {
    title: "Install UpsellFlow",
    description:
      "Add it from the Shopify App Store. The dashboard and checkout extensions are ready immediately.",
  },
  {
    title: "Create swaps & offers",
    description:
      "Choose which products get an upgrade swap in the cart and which add-ons appear on the thank-you and order status pages.",
  },
  {
    title: "Watch conversions",
    description:
      "Monitor impressions, clicks and conversions in the built-in dashboard and tune offers based on real results.",
  },
];

const useCases = [
  {
    icon: Package,
    title: "Tiered products",
    description:
      "Nudge shoppers from standard to premium editions in the cart.",
  },
  {
    icon: Gift,
    title: "Accessories & add-ons",
    description:
      "Attach complementary items on the thank-you page.",
  },
  {
    icon: TrendingUp,
    title: "Consumables & refills",
    description:
      "Offer larger packs or subscriptions after the first purchase.",
  },
  {
    icon: Tag,
    title: "Promotions",
    description:
      "Run post-purchase discounts without touching the storefront.",
  },
];

const included = [
  "Pre-checkout one-click variant swaps",
  "Thank-you page & order status page offers",
  "Custom product recommendations",
  "Built-in impressions & conversion dashboard",
  "Shopify customer accounts integration",
  "No revenue share, no order limits",
];

const faqItems = [
  {
    question: "Is UpsellFlow free?",
    answer:
      "Yes. UpsellFlow is a free Shopify app with no monthly fee and no revenue share on upsold orders.",
  },
  {
    question: "Where do UpsellFlow offers appear?",
    answer:
      "In the cart as pre-checkout product swaps, and on the thank-you and order status pages as post-purchase recommendations.",
  },
  {
    question: "Do I need to install tracking pixels to measure upsells?",
    answer:
      "No. UpsellFlow includes a built-in analytics dashboard that records impressions and conversion events natively.",
  },
  {
    question: "Will UpsellFlow slow down my checkout?",
    answer:
      "No. Offers render in real time using Shopify's native extension surfaces, without heavy third-party scripts.",
  },
  {
    question: "Can I choose which products are offered?",
    answer:
      "Yes. You decide which upgraded variants are shown as swaps and which recommendations appear after purchase.",
  },
  {
    question: "Does it work with Shopify customer accounts?",
    answer:
      "Yes. UpsellFlow integrates with Shopify customer accounts so offers appear on the order pages customers actually visit.",
  },
];

function SectionHeading({ eyebrow, title, description }) {
  return (
    <div className="upsellflow-reveal mb-10 max-w-2xl">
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

function UpsellFlowPreview() {
  return (
    <div className="relative mx-auto w-full max-w-[560px]">
      <div className="absolute -inset-7 rounded-[40px] bg-[#23b5b5]/15 blur-3xl" />
      <div className="upsellflow-float relative overflow-hidden rounded-[22px] border border-white/10 bg-[#0f1722] shadow-[0_24px_70px_-24px_rgba(0,0,0,0.8)]">
        <div className="flex items-center gap-2 border-b border-white/10 px-4 py-3 text-xs text-[#8593a3]">
          <span className="h-2.5 w-2.5 rounded-full bg-[#ff5f57]" />
          <span className="h-2.5 w-2.5 rounded-full bg-[#febc2e]" />
          <span className="h-2.5 w-2.5 rounded-full bg-[#28c840]" />
          <span className="ml-auto">UpsellFlow · Checkout</span>
        </div>

        <div className="space-y-3 p-4 sm:p-5">
          <div className="rounded-xl border border-white/[0.08] bg-white/[0.025] p-3">
            <div className="mb-2 flex items-center justify-between gap-2">
              <span className="text-xs text-[#b4c0cc]">In your cart</span>
              <span className="rounded-full bg-[#23b5b5]/15 px-2.5 py-1 text-[10px] font-semibold text-[#23b5b5]">
                Swap available
              </span>
            </div>
            <div className="flex flex-wrap items-center justify-between gap-2 text-xs text-[#e9eef4]">
              <span>
                Trail Jacket · Standard{" "}
                <span className="text-[#8593a3] line-through">$89</span>
              </span>
              <strong>→ Pro $109</strong>
            </div>
            <div className="mt-3 flex flex-wrap gap-2">
              <span className="inline-flex items-center gap-1.5 rounded-lg bg-[#23b5b5] px-3 py-2 text-[11px] font-semibold text-[#03110f]">
                Upgrade to Pro <Check className="h-3.5 w-3.5" />
              </span>
              <span className="rounded-lg border border-white/15 px-3 py-2 text-[11px] text-[#b4c0cc]">
                Keep standard
              </span>
            </div>
          </div>

          <div className="rounded-xl border border-white/[0.08] bg-white/[0.025] p-3">
            <div className="mb-2 flex flex-wrap items-center justify-between gap-2">
              <span className="text-xs text-[#b4c0cc]">
                Thank-you page · Add to order
              </span>
              <span className="rounded-full bg-emerald-400/10 px-2.5 py-1 text-[10px] font-semibold text-emerald-300">
                15% off
              </span>
            </div>
            <div className="flex items-center justify-between gap-3 text-xs text-[#e9eef4]">
              <span>Merino Beanie</span>
              <span>
                <span className="mr-1 text-[#8593a3] line-through">$32</span>
                <strong>$27</strong>
              </span>
            </div>
          </div>

          <div className="grid grid-cols-2 gap-3">
            <div className="rounded-xl border border-white/[0.08] bg-white/[0.025] p-3">
              <span className="block text-[11px] text-[#8593a3]">
                Offer impressions
              </span>
              <strong className="mt-1 block text-xl font-bold text-[#e9eef4]">
                2,418
              </strong>
            </div>
            <div className="rounded-xl border border-white/[0.08] bg-white/[0.025] p-3">
              <span className="block text-[11px] text-[#8593a3]">
                Upsell conversion
              </span>
              <strong className="mt-1 block text-xl font-bold text-[#e9eef4]">
                9.6%
              </strong>
              <span className="text-[10px] font-semibold text-emerald-300">
                ↑ 1.8%
              </span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default function UpsellFlowLanding() {
  const [openFaq, setOpenFaq] = useState(0);

  useEffect(() => {
    const elements = document.querySelectorAll(".upsellflow-reveal");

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
        @keyframes upsellflow-float {
          0%, 100% { transform: translateY(0); }
          50% { transform: translateY(-7px); }
        }
        .upsellflow-reveal {
          opacity: 0;
          transform: translateY(18px);
          transition: opacity .65s ease, transform .65s ease;
        }
        .upsellflow-reveal.is-visible {
          opacity: 1;
          transform: translateY(0);
        }
        .upsellflow-float { animation: upsellflow-float 7s ease-in-out infinite; }
        .upsellflow-faq-content { animation: upsellflow-faq-in .22s ease both; }
        @keyframes upsellflow-faq-in {
          from { opacity: 0; transform: translateY(-4px); }
          to { opacity: 1; transform: translateY(0); }
        }
        @media (prefers-reduced-motion: reduce) {
          .upsellflow-reveal { opacity: 1; transform: none; transition: none; }
          .upsellflow-float, .upsellflow-faq-content { animation: none; }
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
            <div className="upsellflow-reveal">
              <div className="mb-5 inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/[0.035] px-3 py-1.5 text-xs font-medium text-[#b4c0cc]">
                <span className="h-2 w-2 rounded-full bg-[#23b5b5] shadow-[0_0_0_4px_rgba(35,181,181,.15)]" />
                Free Shopify upsell & cross-sell app
              </div>

              <h1 className="max-w-2xl text-4xl font-bold leading-[1.12] tracking-tight text-[#e9eef4] sm:text-5xl lg:text-[3.55rem]">
                Lift average order value with{" "}
                <span className="text-[#23b5b5]">one-click upgrades</span> and
                thank-you offers
              </h1>
              <p className="mt-5 max-w-[570px] text-base leading-relaxed text-[#b4c0cc] sm:text-lg">
                UpsellFlow presents upgraded product variants as pre-checkout
                swaps in the cart and shows tailored recommendations on the
                thank-you and order status pages — the two highest-intent
                moments in any purchase — with impressions and conversions
                tracked in a built-in dashboard.
              </p>

              <div className="mt-7 flex flex-wrap gap-3">
                <a
                  href={SHOPIFY_APP_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group inline-flex items-center gap-2 rounded-full bg-[#23b5b5] px-6 py-3.5 text-sm font-semibold text-[#03110f] shadow-[0_12px_30px_-12px_rgba(35,181,181,.85)] transition duration-200 hover:-translate-y-0.5 hover:bg-[#8fe0e0]"
                >
                  Install UpsellFlow free <Zap className="h-4 w-4" />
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
                  "Pre-checkout & post-purchase",
                  "Built-in analytics, no pixels",
                ].map((item) => (
                  <span key={item} className="inline-flex items-center gap-2">
                    <Check className="h-4 w-4 text-[#23b5b5]" /> {item}
                  </span>
                ))}
              </div>
            </div>

            <div
              className="upsellflow-reveal"
              aria-label="Preview of the UpsellFlow cart and post-purchase offers"
            >
              <UpsellFlowPreview />
            </div>
          </div>

          {/* Centered performance cards */}
          <div className="mx-auto mt-14 grid w-full max-w-[1080px] grid-cols-1 justify-items-center gap-3 sm:grid-cols-2 lg:grid-cols-4 lg:gap-4">
            {stats.map((stat, index) => (
              <div
                key={stat.value}
                className="upsellflow-reveal flex min-h-[142px] w-full flex-col items-center justify-center rounded-[18px] border border-white/[0.09] bg-white/[0.035] px-5 py-6 text-center shadow-[0_10px_30px_-24px_rgba(0,0,0,.8)] transition duration-300 hover:-translate-y-1 hover:border-[#23b5b5]/60"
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

        {/* Why UpsellFlow */}
        <section id="why" className="scroll-mt-28 !py-0">
          <SectionHeading
            eyebrow="Why UpsellFlow"
            title="Your best upsell moments are being wasted"
            description="Most stores stop selling the moment a shopper taps checkout. UpsellFlow adds elegant, non-intrusive offers right before and right after the purchase."
          />

          <div className="grid gap-4 md:grid-cols-2">
            <div className="upsellflow-reveal rounded-[18px] border border-dashed border-white/15 bg-white/[0.025] p-6 sm:p-7">
              <h3 className="mb-5 flex items-center gap-2 text-lg font-semibold text-[#e9eef4]">
                <ClipboardList className="h-5 w-5 text-[#ff6b6b]" />
                Without UpsellFlow
              </h3>
              <CheckList items={painPoints} variant="x" />
            </div>
            <div className="upsellflow-reveal rounded-[18px] border border-[#23b5b5]/50 bg-gradient-to-b from-[#23b5b5]/10 to-transparent p-6 sm:p-7">
              <h3 className="mb-5 flex items-center gap-2 text-lg font-semibold text-[#e9eef4]">
                <Sparkles className="h-5 w-5 text-[#23b5b5]" />
                With UpsellFlow
              </h3>
              <CheckList items={improvements} />
            </div>
          </div>
        </section>

        {/* Features */}
        <section id="features" className="scroll-mt-28 !py-0">
          <SectionHeading
            eyebrow="Features"
            title="Upsells that feel like a service, not a sales pitch"
            description="UpsellFlow is designed around Shopify's checkout and customer accounts so offers render natively and load fast."
          />

          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-6">
            {features.map((feature, index) => {
              const Icon = feature.icon;
              return (
                <article
                  key={feature.number}
                  className={`upsellflow-reveal group relative overflow-hidden rounded-[18px] border border-white/[0.09] bg-white/[0.035] p-6 transition duration-300 hover:-translate-y-1 hover:border-[#23b5b5]/60 ${
                    feature.wide ? "lg:col-span-3" : "lg:col-span-2"
                  }`}
                  style={{ transitionDelay: `${(index % 4) * 65}ms` }}
                >
                  <span className="absolute right-5 top-5 text-xs tracking-[0.12em] text-[#8593a3]">
                    {feature.number}
                  </span>
                  <span className="mb-5 grid h-11 w-11 place-items-center rounded-xl bg-[#23b5b5]/10 text-[#23b5b5]">
                    <Icon className="h-5 w-5" />
                  </span>
                  <h3 className="mb-2 pr-6 text-lg font-semibold text-[#e9eef4]">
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
            title="Set up your first upsell in minutes"
            description="No developer, no theme edits. Configure offers from the UpsellFlow dashboard."
          />

          <div className="grid gap-4 md:grid-cols-3">
            {steps.map((step, index) => (
              <article
                key={step.title}
                className="upsellflow-reveal rounded-[18px] border border-white/[0.09] bg-white/[0.035] p-6 sm:p-7"
                style={{ transitionDelay: `${index * 80}ms` }}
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
              </article>
            ))}
          </div>
        </section>

        {/* Use cases */}
        <section id="use-cases" className="scroll-mt-28 !py-0">
          <SectionHeading
            eyebrow="Built for"
            title="Built for stores where a small AOV lift means big revenue"
            description="If you sell variants, tiers, accessories or consumables, UpsellFlow pays for itself on day one — and it's free anyway."
          />

          <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-4">
            {useCases.map((item, index) => {
              const Icon = item.icon;
              return (
                <article
                  key={item.title}
                  className="upsellflow-reveal rounded-[14px] border border-white/[0.09] bg-white/[0.035] p-5 transition duration-300 hover:border-[#23b5b5]/60"
                  style={{ transitionDelay: `${index * 70}ms` }}
                >
                  <Icon className="mb-3 h-5 w-5 text-[#23b5b5]" />
                  <h3 className="mb-1.5 text-base font-semibold text-[#e9eef4]">
                    {item.title}
                  </h3>
                  <p className="text-sm leading-relaxed text-[#8593a3]">
                    {item.description}
                  </p>
                </article>
              );
            })}
          </div>
        </section>

        {/* Pricing */}
        <section id="pricing" className="scroll-mt-28 !py-0">
          <div className="grid items-center gap-6 lg:grid-cols-2">
            <div className="upsellflow-reveal relative overflow-hidden rounded-[24px] border border-[#23b5b5]/60 bg-gradient-to-br from-[#23b5b5]/15 via-white/[0.035] to-white/[0.025] p-7 sm:p-9">
              <span className="absolute right-5 top-5 rounded-full bg-[#23b5b5] px-3 py-1 text-[10px] font-bold uppercase tracking-wider text-[#03110f]">
                Free forever
              </span>
              <span className="mb-4 inline-flex text-xs font-semibold uppercase tracking-[0.16em] text-[#23b5b5]">
                Pricing
              </span>
              <div className="mb-1 text-5xl font-bold tracking-tight text-[#e9eef4] sm:text-6xl">
                $0
                <span className="ml-2 text-base font-medium tracking-normal text-[#8593a3]">
                  / month
                </span>
              </div>
              <ul className="my-7 grid gap-3">
                {included.map((item) => (
                  <li
                    key={item}
                    className="flex items-start gap-3 text-sm leading-relaxed text-[#b4c0cc]"
                  >
                    <Check className="mt-0.5 h-[18px] w-[18px] shrink-0 text-[#23b5b5]" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
              <a
                href={SHOPIFY_APP_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 rounded-full bg-[#23b5b5] px-6 py-3.5 text-sm font-semibold text-[#03110f] shadow-[0_12px_30px_-12px_rgba(35,181,181,.85)] transition hover:-translate-y-0.5 hover:bg-[#8fe0e0]"
              >
                Add UpsellFlow to Shopify <Zap className="h-4 w-4" />
              </a>
            </div>

            <div className="upsellflow-reveal lg:pl-5">
              <h3 className="mb-3 text-2xl font-semibold leading-tight text-[#e9eef4] sm:text-3xl">
                Keep 100% of the revenue you lift
              </h3>
              <p className="mb-4 text-base leading-relaxed text-[#b4c0cc]">
                Many upsell apps take a cut of every upsold order. UpsellFlow is
                free on the Shopify App Store — no commission, no monthly fee.
              </p>
              <p className="text-base leading-relaxed text-[#b4c0cc]">
                Install it, create one swap, and compare your AOV next week.
              </p>
            </div>
          </div>
        </section>

        {/* FAQ */}
        <section id="faq" className="scroll-mt-28 !py-0">
          <SectionHeading
            eyebrow="FAQ"
            title="UpsellFlow questions, answered"
            description="Everything merchants ask before installing UpsellFlow on their Shopify store."
          />

          {/* Keep the accordion aligned with the section heading. */}
          <div className="grid w-full max-w-[820px] gap-3">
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
                    <div className="upsellflow-faq-content px-5 pb-5 text-sm leading-relaxed text-[#b4c0cc] sm:px-6">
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
          <div className="upsellflow-reveal relative isolate overflow-hidden rounded-[26px] border border-[#23b5b5]/50 bg-[#0f1722] px-6 py-14 text-center sm:px-10 sm:py-16">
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
              Turn every checkout into a bigger order
            </h2>
            <p className="mx-auto mb-7 max-w-xl text-sm leading-relaxed text-[#b4c0cc] sm:text-base">
              Install UpsellFlow free and add one-click cart upgrades and
              thank-you page offers to your Shopify store today.
            </p>
            <a
              href={SHOPIFY_APP_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 rounded-full bg-[#23b5b5] px-6 py-3.5 text-sm font-semibold text-[#03110f] shadow-[0_12px_30px_-12px_rgba(35,181,181,.85)] transition hover:-translate-y-0.5 hover:bg-[#8fe0e0]"
            >
              Install UpsellFlow on Shopify — free <Zap className="h-4 w-4" />
            </a>
          </div>
        </section>
      </div>
    </div>
  );
}
