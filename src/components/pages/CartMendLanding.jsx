import React, { useEffect, useState } from "react";
import {
  ArrowRight,
  Check,
  ChevronDown,
  Clock3,
  ExternalLink,
  MapPin,
  PackageCheck,
  Pencil,
  RefreshCw,
  RotateCcw,
  ShieldCheck,
  ShoppingBag,
  Truck,
  Users,
  Wallet,
  X,
  Zap,
} from "lucide-react";

const SHOPIFY_APP_URL = "https://apps.shopify.com/cartmend";

const stats = [
  { value: "Self-serve", description: "Edits from email or thank-you page" },
  { value: "Auto", description: "Payment capture & refund processing" },
  { value: "Custom", description: "Time limits & fulfillment cutoff rules" },
  { value: "$0", description: "Free — unlimited orders" },
];

const painPoints = [
  "Support inbox full of size, quantity and address changes",
  "Manual order edits, payment links and refunds for every change",
  "Orders shipped to old addresses and returned",
  "Customers waiting hours for a simple cancellation",
];

const improvements = [
  "Customers edit variants, quantities and addresses themselves",
  "Extra charges and refunds processed automatically",
  "Inventory and financial records stay in sync",
  "Instant cancellations within the window you define",
];

const features = [
  {
    number: "01",
    icon: Pencil,
    title: "Self-serve variant & quantity edits",
    description:
      "Customers can switch sizes, colors and variants or adjust quantities on their own, right from the order confirmation.",
  },
  {
    number: "02",
    icon: MapPin,
    title: "Shipping address updates",
    description:
      "Let shoppers correct or change their delivery address before the label is printed, eliminating costly misdeliveries.",
  },
  {
    number: "03",
    icon: RotateCcw,
    title: "One-click order cancellation",
    description:
      "Automated cancellations with instant refund processing within the time window you allow.",
  },
  {
    number: "04",
    icon: Clock3,
    title: "Customizable edit windows & cutoff rules",
    description:
      "Set how long after purchase edits are allowed, define fulfillment cutoffs and restrict which products or changes are editable — CartMend enforces it.",
  },
  {
    number: "05",
    icon: Wallet,
    title: "Automatic payments & refunds",
    description:
      "When an edit raises the total, CartMend collects the difference; when it lowers it, the refund is issued automatically. Finances stay accurate without manual work.",
  },
  {
    number: "06",
    icon: RefreshCw,
    title: "Inventory kept in sync",
    description:
      "Swapped variants and changed quantities update Shopify inventory instantly so you never oversell a size that just got released.",
  },
  {
    number: "07",
    icon: Users,
    title: "Customer accounts & order management",
    description:
      "Works with Shopify customer accounts and gives you order tagging, filtering, status updates and analytics on every edit.",
  },
];

const steps = [
  {
    title: "Install CartMend",
    description:
      "Add it from the Shopify App Store. It connects to your orders and customer accounts automatically.",
  },
  {
    title: "Set your rules",
    description:
      "Choose the edit window, fulfillment cutoff and which changes are allowed. Preview the customer experience before going live.",
  },
  {
    title: "Let customers self-serve",
    description:
      "Shoppers edit or cancel from their confirmation email or thank-you page while CartMend handles payments, refunds and inventory.",
  },
];

const useCases = [
  {
    icon: ShoppingBag,
    title: "Apparel & footwear",
    description: "Size and color swaps are the #1 ticket — let customers handle them.",
  },
  {
    icon: Truck,
    title: "Fast shippers",
    description: "Lock edits at your cutoff so nothing changes after the label prints.",
  },
  {
    icon: Users,
    title: "Lean support teams",
    description: "Cut repetitive tickets and focus on real customer issues.",
  },
  {
    icon: ShieldCheck,
    title: "High-volume stores",
    description: "Automatic refunds and payments keep finance records clean at scale.",
  },
];

const included = [
  "Self-serve edits for sizes, colors, variants & quantities",
  "Customer shipping address changes",
  "Automated cancellations with instant refunds",
  "Customizable edit time limits & fulfillment cutoffs",
  "Automatic payment collection & difference refunds",
  "Order tagging, filtering, status updates & analytics",
];

const faqItems = [
  {
    question: "Is CartMend free?",
    answer:
      "Yes. CartMend is a free Shopify app with no monthly fee or per-order charges.",
  },
  {
    question: "Can customers edit an order after it has shipped?",
    answer:
      "No. Edits are only possible before fulfillment begins and within the time window and cutoff rules you configure.",
  },
  {
    question: "How are price differences handled?",
    answer:
      "If an edit increases the order total, CartMend automatically collects the additional payment. If it decreases, the difference is refunded automatically.",
  },
  {
    question: "Where do customers edit their orders?",
    answer:
      "From a link in their order confirmation email or directly on the thank-you page, and via Shopify customer accounts.",
  },
  {
    question: "Can I restrict what customers are allowed to change?",
    answer:
      "Yes. You can limit edits by time, by fulfillment cutoff and by rules that restrict certain products or types of changes.",
  },
  {
    question: "Does CartMend keep inventory accurate?",
    answer:
      "Yes. Variant swaps and quantity changes update Shopify inventory immediately so stock counts stay correct.",
  },
];

function SectionHeading({ eyebrow, title, description }) {
  return (
    <div className="cartmend-reveal mb-10 max-w-2xl">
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
  const Icon = variant === "x" ? X : Check;

  return (
    <ul className="grid gap-3">
      {items.map((item) => (
        <li
          key={item}
          className="flex items-start gap-3 text-sm leading-relaxed text-[#b4c0cc] sm:text-[15px]"
        >
          <Icon
            className={`mt-0.5 h-[18px] w-[18px] shrink-0 ${
              variant === "x" ? "text-[#ff6b6b]" : "text-[#23b5b5]"
            }`}
          />
          <span>{item}</span>
        </li>
      ))}
    </ul>
  );
}

function OrderEditPreview() {
  return (
    <div className="relative mx-auto w-full max-w-[560px]">
      <div className="absolute -inset-7 rounded-[40px] bg-[#23b5b5]/15 blur-3xl" />
      <div className="cartmend-float relative overflow-hidden rounded-[22px] border border-white/10 bg-[#0f1722] shadow-[0_24px_70px_-24px_rgba(0,0,0,0.8)]">
        <div className="flex items-center gap-2 border-b border-white/10 px-4 py-3 text-xs text-[#8593a3]">
          <span className="h-2.5 w-2.5 rounded-full bg-[#ff5f57]" />
          <span className="h-2.5 w-2.5 rounded-full bg-[#febc2e]" />
          <span className="h-2.5 w-2.5 rounded-full bg-[#28c840]" />
          <span className="ml-auto">CartMend · Order #1048</span>
        </div>

        <div className="space-y-2.5 p-4 sm:p-5">
          <div className="flex flex-wrap items-center justify-between gap-2 rounded-xl border border-white/[0.08] bg-white/[0.025] px-3 py-3 text-xs">
            <span className="text-[#b4c0cc]">Edit window</span>
            <span className="rounded-full bg-emerald-400/10 px-2.5 py-1 text-[10px] font-semibold text-emerald-300">
              Open · closes in 1h 42m
            </span>
          </div>

          <div className="flex flex-wrap items-center justify-between gap-2 rounded-xl border border-white/[0.08] bg-white/[0.025] px-3 py-3 text-xs text-[#e9eef4]">
            <span>
              Linen Shirt · <span className="text-[#8593a3] line-through">Size M</span> → Size L
            </span>
            <span className="rounded-full bg-[#23b5b5]/15 px-2.5 py-1 text-[10px] font-semibold text-[#23b5b5]">
              Changed
            </span>
          </div>

          <div className="flex flex-wrap items-center justify-between gap-2 rounded-xl border border-white/[0.08] bg-white/[0.025] px-3 py-3 text-xs text-[#e9eef4]">
            <span>
              Quantity · <span className="text-[#8593a3] line-through">1</span> → 2
            </span>
            <strong className="text-emerald-300">+$48.00</strong>
          </div>

          <div className="flex items-center justify-between gap-2 rounded-xl border border-white/[0.08] bg-white/[0.025] px-3 py-3 text-xs">
            <span className="text-[#b4c0cc]">Ship to</span>
            <span className="flex items-center gap-1 text-right text-[#e9eef4]">
              42 Park St, Kolkata <Pencil className="h-3 w-3 text-[#23b5b5]" />
            </span>
          </div>

          <div className="grid grid-cols-2 gap-2">
            <div className="rounded-xl border border-white/[0.08] bg-white/[0.025] p-3">
              <span className="block text-[10px] text-[#8593a3]">Difference</span>
              <strong className="mt-1 block text-lg font-bold text-[#e9eef4]">+$48.00</strong>
              <span className="text-[10px] text-emerald-300">collected automatically</span>
            </div>
            <div className="rounded-xl border border-white/[0.08] bg-white/[0.025] p-3">
              <span className="block text-[10px] text-[#8593a3]">Inventory</span>
              <strong className="mt-1 block text-lg font-bold text-[#e9eef4]">Synced</strong>
              <span className="text-[10px] text-emerald-300">M +1 · L −1</span>
            </div>
          </div>

          <div className="flex flex-wrap gap-2 pt-1">
            <span className="inline-flex items-center gap-1.5 rounded-lg bg-[#23b5b5] px-3.5 py-2.5 text-xs font-bold text-[#03110f]">
              <Check className="h-3.5 w-3.5" /> Save changes
            </span>
            <span className="inline-flex items-center gap-1.5 rounded-lg border border-white/15 bg-transparent px-3.5 py-2.5 text-xs font-semibold text-[#e9eef4]">
              Cancel order
            </span>
          </div>
        </div>
      </div>
    </div>
  );
}

export default function CartMendLanding() {
  const [openFaq, setOpenFaq] = useState(0);

  useEffect(() => {
    const elements = document.querySelectorAll(".cartmend-reveal");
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
        @keyframes cartmend-float {
          0%, 100% { transform: translateY(0); }
          50% { transform: translateY(-7px); }
        }
        @keyframes cartmend-faq-in {
          from { opacity: 0; transform: translateY(-4px); }
          to { opacity: 1; transform: translateY(0); }
        }
        .cartmend-reveal {
          opacity: 0;
          transform: translateY(18px);
          transition: opacity .65s ease, transform .65s ease;
        }
        .cartmend-reveal.is-visible {
          opacity: 1;
          transform: translateY(0);
        }
        .cartmend-float { animation: cartmend-float 7s ease-in-out infinite; }
        .cartmend-faq-content { animation: cartmend-faq-in .22s ease both; }
        @media (prefers-reduced-motion: reduce) {
          .cartmend-reveal { opacity: 1; transform: none; transition: none; }
          .cartmend-float, .cartmend-faq-content { animation: none; }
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
            <div className="cartmend-reveal">
              <div className="mb-5 inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/[0.035] px-3 py-1.5 text-xs font-medium text-[#b4c0cc]">
                <span className="h-2 w-2 rounded-full bg-[#23b5b5] shadow-[0_0_0_4px_rgba(35,181,181,.15)]" />
                Free Shopify order editing app
              </div>

              <h1 className="max-w-2xl text-4xl font-bold leading-[1.12] tracking-tight text-[#e9eef4] sm:text-5xl lg:text-[3.55rem]">
                Let customers <span className="text-[#23b5b5]">fix their own orders</span> — before you ship
              </h1>
              <p className="mt-5 max-w-[570px] text-base leading-relaxed text-[#b4c0cc] sm:text-lg">
                CartMend lets shoppers change sizes, colors, quantities and shipping addresses, or cancel an order, directly from the confirmation email or thank-you page. You set the rules and time windows; CartMend collects extra payment or issues refunds automatically.
              </p>

              <div className="mt-7 flex flex-wrap gap-3">
                <a
                  href={SHOPIFY_APP_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group inline-flex items-center gap-2 rounded-full bg-[#23b5b5] px-6 py-3.5 text-sm font-semibold text-[#03110f] shadow-[0_12px_30px_-12px_rgba(35,181,181,.85)] transition duration-200 hover:-translate-y-0.5 hover:bg-[#8fe0e0]"
                >
                  Install CartMend free <Zap className="h-4 w-4" />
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
                  "Automatic payments & refunds",
                  "You control the edit window",
                ].map((item) => (
                  <span key={item} className="inline-flex items-center gap-2">
                    <Check className="h-4 w-4 text-[#23b5b5]" /> {item}
                  </span>
                ))}
              </div>
            </div>

            <div className="cartmend-reveal" aria-label="Preview of the CartMend order editing experience">
              <OrderEditPreview />
            </div>
          </div>

          {/* Centered performance cards */}
          <div className="mx-auto mt-14 grid w-full max-w-[1080px] grid-cols-1 justify-items-center gap-3 sm:grid-cols-2 lg:grid-cols-4 lg:gap-4">
            {stats.map((stat, index) => (
              <div
                key={stat.value}
                className="cartmend-reveal flex min-h-[142px] w-full flex-col items-center justify-center rounded-[18px] border border-white/[0.09] bg-white/[0.035] px-5 py-6 text-center shadow-[0_10px_30px_-24px_rgba(0,0,0,.8)] transition duration-300 hover:-translate-y-1 hover:border-[#23b5b5]/60"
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

        {/* Why CartMend */}
        <section id="why" className="scroll-mt-28 !py-0">
          <SectionHeading
            eyebrow="Why CartMend"
            title="“Can you change my order?” shouldn't be a support ticket"
            description="Wrong size, wrong address, changed mind — these are the most common tickets any store gets, and every one costs time. CartMend lets customers resolve them in seconds."
          />

          <div className="grid gap-4 md:grid-cols-2">
            <div className="cartmend-reveal rounded-[18px] border border-dashed border-white/15 bg-white/[0.025] p-6 sm:p-7">
              <h3 className="mb-5 flex items-center gap-2 text-lg font-semibold text-[#e9eef4]">
                <Clock3 className="h-5 w-5 text-[#ff6b6b]" /> Without CartMend
              </h3>
              <CheckList items={painPoints} variant="x" />
            </div>
            <div className="cartmend-reveal rounded-[18px] border border-[#23b5b5]/50 bg-gradient-to-b from-[#23b5b5]/10 to-transparent p-6 sm:p-7">
              <h3 className="mb-5 flex items-center gap-2 text-lg font-semibold text-[#e9eef4]">
                <PackageCheck className="h-5 w-5 text-[#23b5b5]" /> With CartMend
              </h3>
              <CheckList items={improvements} />
            </div>
          </div>
        </section>

        {/* Features */}
        <section id="features" className="scroll-mt-28 !py-0">
          <SectionHeading
            eyebrow="Features"
            title="Order editing that keeps you in control"
            description="Every edit happens inside guardrails you configure, before fulfillment begins, with inventory and payments reconciled automatically."
          />
          <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-3">
            {features.map((feature, index) => {
              const Icon = feature.icon;
              return (
                <article
                  key={feature.number}
                  className={`cartmend-reveal group relative overflow-hidden rounded-[18px] border border-white/[0.09] bg-white/[0.035] p-6 transition duration-300 hover:-translate-y-1 hover:border-[#23b5b5]/60 ${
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
          <SectionHeading
            eyebrow="How it works"
            title="Go live with self-serve order edits in three steps"
            description="CartMend installs into your existing order flow — no theme changes required."
          />
          <div className="grid gap-4 md:grid-cols-3">
            {steps.map((step, index) => (
              <div
                key={step.title}
                className="cartmend-reveal rounded-[18px] border border-white/[0.09] bg-white/[0.035] p-6 sm:p-7"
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
            title="For every team tired of manual order changes"
            description="If you process more than a handful of orders a day, CartMend gives hours back to your support team every week."
          />
          <div className="grid gap-3 sm:grid-cols-2 xl:grid-cols-4">
            {useCases.map((item) => {
              const Icon = item.icon;
              return (
                <div
                  key={item.title}
                  className="cartmend-reveal rounded-xl border border-white/[0.09] bg-white/[0.035] p-5 transition hover:border-[#23b5b5]/50"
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
            <div className="cartmend-reveal relative overflow-hidden rounded-[24px] border border-[#23b5b5]/60 bg-gradient-to-br from-[#23b5b5]/15 via-white/[0.035] to-white/[0.025] p-7 sm:p-9">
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
                Add CartMend to Shopify <ExternalLink className="h-4 w-4" />
              </a>
            </div>

            <div className="cartmend-reveal">
              <h3 className="mb-3 text-2xl font-semibold leading-tight text-[#e9eef4] sm:text-3xl">
                Fewer tickets. Fewer returns. No subscription.
              </h3>
              <p className="mb-4 leading-relaxed text-[#b4c0cc]">
                CartMend is free on the Shopify App Store — no per-order fees and no limit on how many edits your customers make.
              </p>
              <p className="leading-relaxed text-[#b4c0cc]">
                Install it, set your edit window and watch the “change my order” emails disappear.
              </p>
            </div>
          </div>
        </section>

        {/* FAQ */}
        <section id="faq" className="scroll-mt-28 !py-0">
          <SectionHeading
            eyebrow="FAQ"
            title="CartMend questions, answered"
            description="Everything merchants ask before installing CartMend on their Shopify store."
          />
          {/* Keep the accordion aligned with the heading rather than centering it. */}
          <div className="cartmend-reveal grid max-w-[820px] gap-2.5">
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
                    <div className="cartmend-faq-content px-5 pb-5 text-sm leading-relaxed text-[#b4c0cc] sm:px-6">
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
          <div className="cartmend-reveal relative isolate overflow-hidden rounded-[26px] border border-[#23b5b5]/50 bg-[#0f1722] px-6 py-14 text-center sm:px-10 sm:py-16">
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
              Give customers control. Get your inbox back.
            </h2>
            <p className="mx-auto mb-7 max-w-2xl text-base leading-relaxed text-[#b4c0cc]">
              Install CartMend free and let shoppers edit, swap or cancel orders self-serve — with payments, refunds and inventory handled automatically.
            </p>
            <a
              href={SHOPIFY_APP_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 rounded-full bg-[#23b5b5] px-6 py-3.5 text-sm font-semibold text-[#03110f] shadow-[0_12px_30px_-12px_rgba(35,181,181,.85)] transition hover:-translate-y-0.5 hover:bg-[#8fe0e0]"
            >
              Install CartMend on Shopify — free <Zap className="h-4 w-4" />
            </a>
          </div>
        </section>
      </div>
    </div>
  );
}
