import React, { useEffect, useState } from "react";
import {
  ArrowRight,
  BarChart3,
  Bell,
  Boxes,
  Check,
  ChevronDown,
  Clock3,
  ExternalLink,
  Package,
  RefreshCw,
  ShieldCheck,
  ShoppingBag,
  Sparkles,
  TrendingUp,
  Truck,
  Wallet,
  X,
  Zap,
} from "lucide-react";

const SHOPIFY_APP_URL = "https://apps.shopify.com/stockup-2";

const stats = [
  { value: "1", description: "Dashboard for stock, forecasts, suppliers & POs" },
  { value: "24/7", description: "AI inventory assistant for stock questions" },
  { value: "SKU-level", description: "Demand forecasts & reorder points" },
  { value: "$0", description: "Free — unlimited products & locations" },
];

const painPoints = [
  "Best-sellers go out of stock mid-campaign",
  "Cash tied up in slow-moving inventory",
  "Reorders based on gut feel and last month's CSV",
  "Supplier details and purchase orders scattered across email",
];

const improvements = [
  "Demand forecasts flag what will run out before it does",
  "Clear reorder quantities and dates for every SKU",
  "Excess-inventory insights to free up working capital",
  "Suppliers and purchase orders created and tracked in one place",
];

const features = [
  {
    number: "01",
    icon: GaugeIcon,
    title: "Inventory health & priorities",
    description:
      "A ranked view of what needs attention right now — stock at risk, overstock and dead SKUs — so you act on what matters first.",
  },
  {
    number: "02",
    icon: TrendingUp,
    title: "AI demand forecasting",
    description:
      "Sales-history-driven forecasts at SKU level predict upcoming demand and surface the products that will sell out next.",
  },
  {
    number: "03",
    icon: RefreshCw,
    title: "Reorder recommendations",
    description:
      "Suggested order quantities and timing based on forecast, lead time and current stock take the guesswork out of replenishment.",
  },
  {
    number: "04",
    icon: Truck,
    title: "Supplier & purchase order management",
    description:
      "Store supplier details, create purchase orders from recommendations in a click and track every PO from draft to received — no separate tool needed.",
  },
  {
    number: "05",
    icon: Sparkles,
    title: "StockLyn AI inventory assistant",
    description:
      "Ask plain-English questions like “what should I reorder this week?” or “which SKUs are overstocked?” and get answers grounded in your own data.",
  },
  {
    number: "06",
    icon: Bell,
    title: "Low-stock & restock notifications",
    description:
      "Email alerts for low stock, out-of-stock items and replenishment reminders so nothing slips through between weekly reviews.",
  },
  {
    number: "07",
    icon: BarChart3,
    title: "Insights, reports & exports",
    description:
      "Track stock performance, sell-through and trends with custom reports, and import or export inventory data whenever you need it.",
  },
];

const steps = [
  {
    title: "Install & sync",
    description:
      "Add StockLyn from the Shopify App Store. It reads your products, inventory and recent orders and builds your first health view instantly.",
  },
  {
    title: "Review forecasts & priorities",
    description:
      "See which SKUs are at risk, how much to reorder and when. Ask the AI assistant for context whenever you need it.",
  },
  {
    title: "Create POs & track",
    description:
      "Turn recommendations into purchase orders, send them to suppliers and track receipts — all without leaving Shopify.",
  },
];

const useCases = [
  {
    icon: ShoppingBag,
    title: "Fast-moving DTC brands",
    description: "Keep hero products in stock through launches and seasonal spikes.",
  },
  {
    icon: Boxes,
    title: "Multi-SKU catalogs",
    description: "Prioritize hundreds of variants without drowning in spreadsheets.",
  },
  {
    icon: Truck,
    title: "Merchants with long lead times",
    description: "Reorder early enough for overseas suppliers to deliver on time.",
  },
  {
    icon: Wallet,
    title: "Cash-conscious operators",
    description: "Spot overstock and stop reordering what isn't selling.",
  },
];

const included = [
  "Inventory health dashboard & stock priorities",
  "AI demand forecasts and reorder recommendations",
  "Supplier and purchase order management",
  "StockLyn AI inventory assistant",
  "Low-stock, out-of-stock & replenishment alerts",
  "Custom reports, insights, import & export",
];

const faqItems = [
  {
    question: "Is StockLyn free to use?",
    answer:
      "Yes. StockLyn is a free app on the Shopify App Store with no credit card required.",
  },
  {
    question: "How does StockLyn forecast demand?",
    answer:
      "It analyzes your Shopify sales history at SKU level to project upcoming demand, then combines that with current stock and lead time to recommend what and when to reorder.",
  },
  {
    question: "Does StockLyn support multiple locations?",
    answer:
      "Yes. StockLyn reads your Shopify locations so inventory health and recommendations reflect where stock actually sits.",
  },
  {
    question: "Can I manage suppliers and purchase orders inside StockLyn?",
    answer:
      "Yes. You can store supplier details, create purchase orders from reorder recommendations and track them through to receipt in one place.",
  },
  {
    question: "What can I ask the StockLyn AI assistant?",
    answer:
      "Everyday stock questions — what to reorder, what's overstocked, which products are trending — answered using your own inventory and sales data.",
  },
  {
    question: "Will StockLyn change my inventory levels automatically?",
    answer:
      "StockLyn gives recommendations and lets you act on them; it doesn't silently change stock counts. You stay in control of every adjustment.",
  },
];

function GaugeIcon(props) {
  return <Package {...props} />;
}

function SectionHeading({ eyebrow, title, description, centered = false }) {
  return (
    <div
      className={`stocklyn-reveal mb-10 max-w-2xl ${
        centered ? "mx-auto text-center" : ""
      }`}
    >
      <span className="mb-3 inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.16em] text-[#23b5b5]">
        {!centered && <span className="h-0.5 w-6 bg-[#23b5b5]" />}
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

function InventoryPreview() {
  const inventoryRows = [
    { label: "Linen Shirt · M", width: "18%", status: "Reorder now", tone: "danger" },
    { label: "Canvas Tote", width: "46%", status: "11 days left", tone: "warn" },
    { label: "Ceramic Mug", width: "88%", status: "Healthy", tone: "ok" },
  ];

  return (
    <div className="relative mx-auto w-full max-w-[560px]">
      <div className="absolute -inset-7 rounded-[40px] bg-[#23b5b5]/15 blur-3xl" />
      <div className="relative overflow-hidden rounded-[22px] border border-white/10 bg-[#0f1722] shadow-[0_24px_70px_-24px_rgba(0,0,0,0.8)]">
        <div className="flex items-center gap-2 border-b border-white/10 px-4 py-3 text-xs text-[#8593a3]">
          <span className="h-2.5 w-2.5 rounded-full bg-[#ff5f57]" />
          <span className="h-2.5 w-2.5 rounded-full bg-[#febc2e]" />
          <span className="h-2.5 w-2.5 rounded-full bg-[#28c840]" />
          <span className="ml-auto">StockLyn · Inventory health</span>
        </div>

        <div className="p-4 sm:p-5">
          <div className="mb-3 grid grid-cols-2 gap-3">
            <div className="rounded-xl border border-white/[0.08] bg-white/[0.025] p-3">
              <span className="block text-[11px] text-[#8593a3]">Stock at risk</span>
              <strong className="mt-1 block text-xl font-bold text-[#e9eef4]">14 SKUs</strong>
              <span className="text-[10px] font-semibold text-emerald-300">↓ 6 this week</span>
            </div>
            <div className="rounded-xl border border-white/[0.08] bg-white/[0.025] p-3">
              <span className="block text-[11px] text-[#8593a3]">Forecast accuracy</span>
              <strong className="mt-1 block text-xl font-bold text-[#e9eef4]">93%</strong>
              <span className="text-[10px] font-semibold text-emerald-300">30-day</span>
            </div>
          </div>

          <div className="space-y-2.5">
            {inventoryRows.map((row) => (
              <div
                key={row.label}
                className="flex min-h-12 items-center gap-2 rounded-xl border border-white/[0.07] bg-white/[0.025] px-3 py-2 text-[10px] text-[#b4c0cc] sm:gap-3 sm:text-xs"
              >
                <span className="w-[105px] shrink-0 sm:w-[125px]">{row.label}</span>
                <span className="h-2 min-w-0 flex-1 overflow-hidden rounded-full bg-white/10">
                  <span
                    className="block h-full rounded-full bg-gradient-to-r from-[#23b5b5] to-[#8fe0e0]"
                    style={{ width: row.width }}
                  />
                </span>
                <span
                  className={`shrink-0 rounded-full px-2 py-1 text-[9px] font-semibold sm:text-[10px] ${
                    row.tone === "danger"
                      ? "bg-rose-400/10 text-rose-300"
                      : row.tone === "warn"
                        ? "bg-amber-400/10 text-amber-300"
                        : "bg-emerald-400/10 text-emerald-300"
                  }`}
                >
                  {row.status}
                </span>
              </div>
            ))}
          </div>

          <div className="mt-3 flex items-start gap-3 rounded-xl border border-white/10 bg-[#101826] p-3 shadow-lg">
            <span className="grid h-9 w-9 shrink-0 place-items-center rounded-lg bg-gradient-to-br from-[#23b5b5] to-[#1a9797] text-xs font-bold text-[#03110f]">
              AI
            </span>
            <div className="min-w-0">
              <strong className="block text-xs text-[#e9eef4]">StockLyn AI</strong>
              <p className="mt-0.5 text-[11px] leading-relaxed text-[#b4c0cc] sm:text-xs">
                Reorder 240 units of Linen Shirt M from Arjun Textiles by Nov 2 to cover the holiday spike.
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default function StockLynLanding() {
  const [openFaq, setOpenFaq] = useState(0);

  useEffect(() => {
    const elements = document.querySelectorAll(".stocklyn-reveal");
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
        @keyframes stocklyn-float {
          0%, 100% { transform: translateY(0); }
          50% { transform: translateY(-7px); }
        }
        .stocklyn-reveal {
          opacity: 0;
          transform: translateY(18px);
          transition: opacity .65s ease, transform .65s ease;
        }
        .stocklyn-reveal.is-visible {
          opacity: 1;
          transform: translateY(0);
        }
        .stocklyn-float { animation: stocklyn-float 7s ease-in-out infinite; }
        .stocklyn-faq-content { animation: stocklyn-faq-in .22s ease both; }
        @keyframes stocklyn-faq-in {
          from { opacity: 0; transform: translateY(-4px); }
          to { opacity: 1; transform: translateY(0); }
        }
        @media (prefers-reduced-motion: reduce) {
          .stocklyn-reveal { opacity: 1; transform: none; transition: none; }
          .stocklyn-float, .stocklyn-faq-content { animation: none; }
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
            <div className="stocklyn-reveal">
              <div className="mb-5 inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/[0.035] px-3 py-1.5 text-xs font-medium text-[#b4c0cc]">
                <span className="h-2 w-2 rounded-full bg-[#23b5b5] shadow-[0_0_0_4px_rgba(35,181,181,.15)]" />
                Free Shopify inventory planning app
              </div>

              <h1 className="max-w-2xl text-4xl font-bold leading-[1.12] tracking-tight text-[#e9eef4] sm:text-5xl lg:text-[3.55rem]">
                Forecast demand. <span className="text-[#23b5b5]">Never run out</span> of what sells.
              </h1>
              <p className="mt-5 max-w-[570px] text-base leading-relaxed text-[#b4c0cc] sm:text-lg">
                StockLyn brings inventory health, AI demand forecasts, reorder recommendations, suppliers and purchase orders into one Shopify dashboard — so you reorder the right SKUs at the right time and stop tying cash up in dead stock.
              </p>

              <div className="mt-7 flex flex-wrap gap-3">
                <a
                  href={SHOPIFY_APP_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group inline-flex items-center gap-2 rounded-full bg-[#23b5b5] px-6 py-3.5 text-sm font-semibold text-[#03110f] shadow-[0_12px_30px_-12px_rgba(35,181,181,.85)] transition duration-200 hover:-translate-y-0.5 hover:bg-[#8fe0e0]"
                >
                  Install StockLyn free <Zap className="h-4 w-4" />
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
                  "AI inventory assistant",
                  "Suppliers & POs in one place",
                ].map((item) => (
                  <span key={item} className="inline-flex items-center gap-2">
                    <Check className="h-4 w-4 text-[#23b5b5]" /> {item}
                  </span>
                ))}
              </div>
            </div>

            <div className="stocklyn-reveal stocklyn-float" aria-label="Preview of the StockLyn inventory dashboard">
              <InventoryPreview />
            </div>
          </div>

          {/* Centered performance cards */}
          <div className="mx-auto mt-14 grid w-full max-w-[1080px] grid-cols-1 justify-items-center gap-3 sm:grid-cols-2 lg:grid-cols-4 lg:gap-4">
            {stats.map((stat, index) => (
              <div
                key={stat.value}
                className="stocklyn-reveal flex min-h-[142px] w-full flex-col items-center justify-center rounded-[18px] border border-white/[0.09] bg-white/[0.035] px-5 py-6 text-center shadow-[0_10px_30px_-24px_rgba(0,0,0,.8)] transition duration-300 hover:-translate-y-1 hover:border-[#23b5b5]/60"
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

        {/* Why StockLyn */}
        <section id="why" className="scroll-mt-28 !py-0">
          <SectionHeading
            eyebrow="Why StockLyn"
            title="Spreadsheets don't forecast. StockLyn does."
            description="Stockouts lose sales and customers; overstock locks up cash. Most merchants find out too late because their data lives in five places. StockLyn puts it in one."
          />

          <div className="grid gap-4 md:grid-cols-2">
            <div className="stocklyn-reveal rounded-[18px] border border-dashed border-white/15 bg-white/[0.025] p-6 sm:p-7">
              <h3 className="mb-5 flex items-center gap-2 text-lg font-semibold text-[#e9eef4]">
                <Clock3 className="h-5 w-5 text-[#ff6b6b]" /> Without StockLyn
              </h3>
              <CheckList items={painPoints} variant="x" />
            </div>
            <div className="stocklyn-reveal rounded-[18px] border border-[#23b5b5]/50 bg-gradient-to-b from-[#23b5b5]/10 to-transparent p-6 sm:p-7">
              <h3 className="mb-5 flex items-center gap-2 text-lg font-semibold text-[#e9eef4]">
                <Sparkles className="h-5 w-5 text-[#23b5b5]" /> With StockLyn
              </h3>
              <CheckList items={improvements} />
            </div>
          </div>
        </section>

        {/* Features */}
        <section id="features" className="scroll-mt-28 !py-0">
          <SectionHeading
            eyebrow="Features"
            title="Inventory optimization, end to end"
            description="From the first low-stock alert to the delivered purchase order, StockLyn covers the full replenishment loop inside Shopify."
          />
          <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-3">
            {features.map((feature, index) => {
              const Icon = feature.icon;
              return (
                <article
                  key={feature.number}
                  className={`stocklyn-reveal group relative overflow-hidden rounded-[18px] border border-white/[0.09] bg-white/[0.035] p-6 transition duration-300 hover:-translate-y-1 hover:border-[#23b5b5]/60 ${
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
            title="Smarter replenishment in three steps"
            description="StockLyn syncs with your Shopify products, orders and locations automatically — there's nothing to upload."
          />
          <div className="grid gap-4 md:grid-cols-3">
            {steps.map((step, index) => (
              <div
                key={step.title}
                className="stocklyn-reveal rounded-[18px] border border-white/[0.09] bg-white/[0.035] p-6 sm:p-7"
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
            title="For every merchant who has ever lost a sale to ‘sold out’"
            description="StockLyn scales from a single-location boutique to multi-warehouse brands."
          />
          <div className="grid gap-3 sm:grid-cols-2 xl:grid-cols-4">
            {useCases.map((item) => {
              const Icon = item.icon;
              return (
                <div
                  key={item.title}
                  className="stocklyn-reveal rounded-xl border border-white/[0.09] bg-white/[0.035] p-5 transition hover:border-[#23b5b5]/50"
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
            <div className="stocklyn-reveal relative overflow-hidden rounded-[24px] border border-[#23b5b5]/60 bg-gradient-to-br from-[#23b5b5]/15 via-white/[0.035] to-white/[0.025] p-7 sm:p-9">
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
                Add StockLyn to Shopify <ExternalLink className="h-4 w-4" />
              </a>
            </div>

            <div className="stocklyn-reveal">
              <h3 className="mb-3 text-2xl font-semibold leading-tight text-[#e9eef4] sm:text-3xl">
                Enterprise-grade inventory planning. Zero-dollar plan.
              </h3>
              <p className="mb-4 leading-relaxed text-[#b4c0cc]">
                Inventory tools in this category often charge hundreds per month. StockLyn is free on the Shopify App Store, with no SKU caps or locked forecasting features.
              </p>
              <p className="leading-relaxed text-[#b4c0cc]">
                Install it, let it sync, and see your first reorder recommendations the same day.
              </p>
            </div>
          </div>
        </section>

        {/* FAQ - intentionally left aligned with the section heading */}
        <section id="faq" className="scroll-mt-28 !py-0">
          <SectionHeading
            eyebrow="FAQ"
            title="StockLyn questions, answered"
            description="Everything merchants ask before installing StockLyn on their Shopify store."
          />
          <div className="stocklyn-reveal grid w-full max-w-[820px] gap-2.5">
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
                    <div className="stocklyn-faq-content px-5 pb-5 text-sm leading-relaxed text-[#b4c0cc] sm:px-6">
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
          <div className="stocklyn-reveal relative isolate overflow-hidden rounded-[26px] border border-[#23b5b5]/50 bg-[#0f1722] px-6 py-14 text-center sm:px-10 sm:py-16">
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
              Stop guessing what to reorder
            </h2>
            <p className="mx-auto mb-7 max-w-xl text-sm leading-relaxed text-[#b4c0cc] sm:text-base">
              Install StockLyn free and get AI-powered demand forecasts, reorder recommendations and purchase orders in one Shopify dashboard.
            </p>
            <a
              href={SHOPIFY_APP_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 rounded-full bg-[#23b5b5] px-6 py-3.5 text-sm font-semibold text-[#03110f] shadow-[0_12px_30px_-12px_rgba(35,181,181,.85)] transition hover:-translate-y-0.5 hover:bg-[#8fe0e0]"
            >
              Install StockLyn on Shopify — free <Zap className="h-4 w-4" />
            </a>
          </div>
        </section>
      </div>
    </div>
  );
}
