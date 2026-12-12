import React, { useEffect, useState } from "react";
import {
  ArrowRight,
  Building2,
  Check,
  ChevronDown,
  ClipboardList,
  Database,
  ExternalLink,
  Mail,
  MessageSquare,
  Palette,
  PanelsTopLeft,
  ShieldCheck,
  Sparkles,
  UserPlus,
  Users,
  Zap,
} from "lucide-react";

const SHOPIFY_APP_URL = "https://apps.shopify.com/formmaker";

const stats = [
  { value: "0", description: "Lines of code required" },
  {
    value: "Any",
    description: "Form type: contact, wholesale, registration, feedback",
  },
  { value: "1", description: "Dashboard for every submission" },
  { value: "$0", description: "Free — unlimited forms & responses" },
];

const painPoints = [
  "Hard-coded contact forms that can't be changed without a developer",
  "Wholesale leads lost in a generic email inbox",
  "Forms that clash with your brand's look",
  "Submissions scattered across tools and email threads",
];

const improvements = [
  "Drag-and-pick fields to build any form in minutes",
  "Dedicated wholesale, registration and feedback forms",
  "Colors and styling matched to your store's brand",
  "Every response organized in one central dashboard",
];

const features = [
  {
    number: "01",
    icon: ClipboardList,
    title: "Quick form builder",
    description:
      "Pick from versatile field types — text, email, dropdowns, checkboxes, text areas and more — and assemble a form in minutes.",
  },
  {
    number: "02",
    icon: Palette,
    title: "Brand-matched styling",
    description:
      "Adjust colors, fonts and layout so forms look like a natural part of your store, not an embedded widget.",
  },
  {
    number: "03",
    icon: PanelsTopLeft,
    title: "Easy Online Store 2.0 embed",
    description:
      "Add forms to any page or section through the theme editor — no Liquid, no code snippets.",
  },
  {
    number: "04",
    icon: Database,
    title: "Central submissions dashboard",
    description:
      "Every response from every form lands in one organized dashboard where you can review, search and act on leads and feedback.",
  },
  {
    number: "05",
    icon: Users,
    title: "Contact, wholesale & registration forms",
    description:
      "Purpose-built for the forms merchants actually need: contact pages, wholesale inquiries, event or account registrations and customer feedback.",
  },
  {
    number: "06",
    icon: ShieldCheck,
    title: "Clean data collection",
    description:
      "Collect exactly the customer data you need with required fields and sensible validation, keeping submissions tidy and usable.",
  },
  {
    number: "07",
    icon: Zap,
    title: "Lightweight & fast",
    description:
      "Forms load quickly and work across devices, so mobile visitors can reach you as easily as desktop ones.",
  },
];

const steps = [
  {
    title: "Install FormMaker",
    description:
      "Add it from the Shopify App Store and open the form builder from your admin.",
  },
  {
    title: "Build & style",
    description:
      "Select your fields, set required ones, and match colors and styling to your brand.",
  },
  {
    title: "Embed & collect",
    description:
      "Place the form on any page via the Online Store 2.0 editor and watch submissions arrive in your dashboard.",
  },
];

const useCases = [
  {
    icon: Mail,
    title: "Contact pages",
    description: "Replace rigid theme forms with one you can actually edit.",
  },
  {
    icon: Building2,
    title: "Wholesale & B2B inquiries",
    description: "Qualify bulk buyers with the right questions up front.",
  },
  {
    icon: UserPlus,
    title: "Registrations",
    description: "Collect sign-ups for events, accounts, loyalty programs and more.",
  },
  {
    icon: MessageSquare,
    title: "Customer feedback",
    description: "Gather reviews, surveys and product requests in one place.",
  },
];

const included = [
  "Unlimited forms and submissions",
  "Versatile field types with validation",
  "Brand-matched styling",
  "Online Store 2.0 theme editor embed",
  "Central submissions dashboard",
  "Contact, wholesale, registration & feedback forms",
];

const faqItems = [
  {
    question: "Is FormMaker free?",
    answer:
      "Yes. FormMaker is a free Shopify app with no monthly fee and no limits on forms or submissions.",
  },
  {
    question: "Do I need to know code to use FormMaker?",
    answer:
      "No. You build forms visually by choosing fields and styling options, then embed them through the Online Store 2.0 theme editor.",
  },
  {
    question: "What kinds of forms can I create?",
    answer:
      "Contact forms, wholesale inquiry forms, registration forms, feedback and survey forms — anything built from standard field types.",
  },
  {
    question: "Where are form submissions stored?",
    answer:
      "All submissions from all your forms are collected in a central dashboard inside the app for review and follow-up.",
  },
  {
    question: "Can I match forms to my store's branding?",
    answer:
      "Yes. You can style colors and appearance so forms look native to your theme.",
  },
  {
    question: "Does FormMaker work with my theme?",
    answer:
      "FormMaker is designed for seamless integration with Online Store 2.0 themes, which covers all modern Shopify themes.",
  },
];

function FormMakerSectionHeading({ eyebrow, title, description }) {
  return (
    <div className="formmaker-reveal mb-10 max-w-2xl">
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

function FormMakerCheckList({ items, variant = "check" }) {
  return (
    <ul className="grid gap-3">
      {items.map((item) => (
        <li
          key={item}
          className="flex items-start gap-3 text-sm leading-relaxed text-[#b4c0cc] sm:text-[15px]"
        >
          {variant === "x" ? (
            <span className="mt-[7px] h-2 w-2 shrink-0 rounded-full bg-[#ff6b6b]" />
          ) : (
            <Check className="mt-0.5 h-[18px] w-[18px] shrink-0 text-[#23b5b5]" />
          )}
          <span>{item}</span>
        </li>
      ))}
    </ul>
  );
}

function FormMakerPreview() {
  const fieldTypes = [
    { label: "Text", active: true },
    { label: "Email", active: true },
    { label: "Phone", active: false },
    { label: "Dropdown", active: true },
    { label: "Checkbox", active: false },
    { label: "File", active: false },
    { label: "Textarea", active: true },
    { label: "Date", active: false },
  ];

  return (
    <div className="relative mx-auto w-full max-w-[560px]">
      <div className="absolute -inset-7 rounded-[40px] bg-[#23b5b5]/15 blur-3xl" />
      <div className="formmaker-float relative overflow-hidden rounded-[22px] border border-white/10 bg-[#0f1722] shadow-[0_24px_70px_-24px_rgba(0,0,0,0.8)]">
        <div className="flex items-center gap-2 border-b border-white/10 px-4 py-3 text-xs text-[#8593a3]">
          <span className="h-2.5 w-2.5 rounded-full bg-[#ff5f57]" />
          <span className="h-2.5 w-2.5 rounded-full bg-[#febc2e]" />
          <span className="h-2.5 w-2.5 rounded-full bg-[#28c840]" />
          <span className="ml-auto">FormMaker · Wholesale inquiry</span>
        </div>

        <div className="grid gap-4 p-4 sm:grid-cols-[.9fr_1.1fr] sm:gap-5 sm:p-5">
          <div>
            <div className="mb-2 text-[10px] font-semibold uppercase tracking-[0.12em] text-[#8593a3]">
              Fields
            </div>
            <div className="flex flex-wrap gap-1.5">
              {fieldTypes.map((field) => (
                <span
                  key={field.label}
                  className={`rounded-full border px-2.5 py-1.5 text-[10px] font-medium sm:text-[11px] ${
                    field.active
                      ? "border-[#23b5b5]/60 bg-[#23b5b5]/15 text-[#23b5b5]"
                      : "border-white/10 bg-white/[0.025] text-[#b4c0cc]"
                  }`}
                >
                  {field.label}
                </span>
              ))}
            </div>

            <div className="mb-2 mt-5 text-[10px] font-semibold uppercase tracking-[0.12em] text-[#8593a3]">
              Style
            </div>
            <div className="flex items-center justify-between rounded-xl border border-white/[0.08] bg-white/[0.025] px-3 py-3 text-xs">
              <span className="text-[#b4c0cc]">Accent</span>
              <span className="h-4 w-4 rounded-full bg-[#23b5b5] shadow-[0_0_0_3px_rgba(35,181,181,.16)]" />
            </div>
          </div>

          <div className="space-y-2.5">
            <div className="rounded-lg border border-white/10 bg-white/[0.025] px-3 py-2.5 text-xs text-[#b4c0cc]">
              Company name
            </div>
            <div className="rounded-lg border border-[#23b5b5]/60 bg-white/[0.025] px-3 py-2.5 text-xs text-[#e9eef4] shadow-[0_0_0_3px_rgba(35,181,181,.08)]">
              buyer@retailer.com
            </div>
            <div className="flex items-center justify-between rounded-lg border border-white/10 bg-white/[0.025] px-3 py-2.5 text-xs text-[#b4c0cc]">
              <span>Monthly volume</span>
              <span className="text-[#8593a3]">⌄</span>
            </div>
            <div className="min-h-[62px] rounded-lg border border-white/10 bg-white/[0.025] px-3 py-2.5 text-xs text-[#8593a3]">
              Tell us about your store…
            </div>
            <div className="flex items-center justify-center rounded-lg bg-[#23b5b5] px-3 py-2.5 text-xs font-bold text-[#03110f]">
              Submit inquiry
            </div>
          </div>
        </div>

        <div className="mx-4 mb-4 flex items-start gap-3 rounded-xl border border-white/10 bg-[#101826] p-3 sm:mx-5 sm:mb-5">
          <span className="grid h-9 w-9 shrink-0 place-items-center rounded-lg bg-[#23b5b5] text-sm font-bold text-[#03110f]">
            ✓
          </span>
          <div>
            <strong className="block text-xs font-semibold text-[#e9eef4]">
              New submission
            </strong>
            <span className="text-[11px] text-[#b4c0cc]">
              Wholesale inquiry · 2 min ago · view in dashboard
            </span>
          </div>
        </div>
      </div>
    </div>
  );
}

export default function FormMakerLanding() {
  const [openFaq, setOpenFaq] = useState(0);

  useEffect(() => {
    const elements = document.querySelectorAll(".formmaker-reveal");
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
        @keyframes formmaker-float {
          0%, 100% { transform: translateY(0); }
          50% { transform: translateY(-7px); }
        }
        @keyframes formmaker-faq-in {
          from { opacity: 0; transform: translateY(-4px); }
          to { opacity: 1; transform: translateY(0); }
        }
        .formmaker-reveal {
          opacity: 0;
          transform: translateY(18px);
          transition: opacity .65s ease, transform .65s ease;
        }
        .formmaker-reveal.is-visible {
          opacity: 1;
          transform: translateY(0);
        }
        .formmaker-float { animation: formmaker-float 7s ease-in-out infinite; }
        .formmaker-faq-content { animation: formmaker-faq-in .22s ease both; }
        @media (prefers-reduced-motion: reduce) {
          .formmaker-reveal { opacity: 1; transform: none; transition: none; }
          .formmaker-float, .formmaker-faq-content { animation: none; }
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
            <div className="formmaker-reveal">
              <div className="mb-5 inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/[0.035] px-3 py-1.5 text-xs font-medium text-[#b4c0cc]">
                <span className="h-2 w-2 rounded-full bg-[#23b5b5] shadow-[0_0_0_4px_rgba(35,181,181,.15)]" />
                Free no-code Shopify form builder
              </div>

              <h1 className="max-w-2xl text-4xl font-bold leading-[1.12] tracking-tight text-[#e9eef4] sm:text-5xl lg:text-[3.55rem]">
                Build <span className="text-[#23b5b5]">any form your store needs</span> — without code
              </h1>
              <p className="mt-5 max-w-[570px] text-base leading-relaxed text-[#b4c0cc] sm:text-lg">
                FormMaker lets Shopify merchants create professional contact, wholesale inquiry, registration and feedback forms from versatile field types, style them to match the brand, embed them anywhere in Online Store 2.0 and manage every submission in one central dashboard.
              </p>

              <div className="mt-7 flex flex-wrap gap-3">
                <a
                  href={SHOPIFY_APP_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group inline-flex items-center gap-2 rounded-full bg-[#23b5b5] px-6 py-3.5 text-sm font-semibold text-[#03110f] shadow-[0_12px_30px_-12px_rgba(35,181,181,.85)] transition duration-200 hover:-translate-y-0.5 hover:bg-[#8fe0e0]"
                >
                  Install FormMaker free <Zap className="h-4 w-4" />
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
                  "Online Store 2.0 ready",
                  "All submissions in one dashboard",
                ].map((item) => (
                  <span key={item} className="inline-flex items-center gap-2">
                    <Check className="h-4 w-4 text-[#23b5b5]" /> {item}
                  </span>
                ))}
              </div>
            </div>

            <div className="formmaker-reveal">
              <FormMakerPreview />
            </div>
          </div>

          <div className="mt-12 grid gap-3 sm:grid-cols-2 xl:grid-cols-4">
            {stats.map((item) => (
              <div
                key={item.value}
                className="formmaker-reveal relative overflow-hidden rounded-[18px] border border-white/[0.09] bg-white/[0.035] p-5 sm:p-6"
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

        {/* Why FormMaker */}
        <section id="why" className="scroll-mt-28 !py-0">
          <FormMakerSectionHeading
            eyebrow="Why FormMaker"
            title="Forms shouldn't need a developer"
            description="Collecting leads, wholesale inquiries and feedback is essential — but editing theme code or paying for a bloated form suite isn't. FormMaker is the simple middle path."
          />
          <div className="grid gap-4 lg:grid-cols-2">
            <div className="formmaker-reveal rounded-[18px] border border-dashed border-white/15 bg-white/[0.025] p-6 sm:p-7">
              <h3 className="mb-5 flex items-center gap-2 text-lg font-semibold text-[#e9eef4]">
                <span className="grid h-8 w-8 place-items-center rounded-lg bg-[#ff6b6b]/10 text-[#ff6b6b]">×</span>
                Without FormMaker
              </h3>
              <FormMakerCheckList items={painPoints} variant="x" />
            </div>
            <div className="formmaker-reveal rounded-[18px] border border-[#23b5b5]/50 bg-gradient-to-b from-[#23b5b5]/10 to-white/[0.02] p-6 sm:p-7">
              <h3 className="mb-5 flex items-center gap-2 text-lg font-semibold text-[#e9eef4]">
                <span className="grid h-8 w-8 place-items-center rounded-lg bg-[#23b5b5]/15 text-[#23b5b5]">✦</span>
                With FormMaker
              </h3>
              <FormMakerCheckList items={improvements} />
            </div>
          </div>
        </section>

        {/* Features */}
        <section id="features" className="scroll-mt-28 !py-0">
          <FormMakerSectionHeading
            eyebrow="Features"
            title="Everything you need to capture and manage leads"
            description="Build, brand, embed and manage — all from inside your Shopify admin."
          />
          <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-3">
            {features.map((feature, index) => {
              const Icon = feature.icon;
              return (
                <article
                  key={feature.number}
                  className={`formmaker-reveal group relative overflow-hidden rounded-[18px] border border-white/[0.09] bg-white/[0.035] p-6 transition duration-300 hover:-translate-y-1 hover:border-[#23b5b5]/60 ${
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
          <FormMakerSectionHeading
            eyebrow="How it works"
            title="Your first form in three steps"
            description="From blank canvas to live form in less time than it takes to write a support email."
          />
          <div className="grid gap-4 md:grid-cols-3">
            {steps.map((step, index) => (
              <div
                key={step.title}
                className="formmaker-reveal rounded-[18px] border border-white/[0.09] bg-white/[0.035] p-6 sm:p-7"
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
          <FormMakerSectionHeading
            eyebrow="Built for"
            title="One builder, every form a store needs"
            description="From a simple contact page to B2B lead capture, FormMaker adapts to the job."
          />
          <div className="grid gap-3 sm:grid-cols-2 xl:grid-cols-4">
            {useCases.map((item) => {
              const Icon = item.icon;
              return (
                <div
                  key={item.title}
                  className="formmaker-reveal rounded-xl border border-white/[0.09] bg-white/[0.035] p-5 transition hover:border-[#23b5b5]/50"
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
            <div className="formmaker-reveal relative overflow-hidden rounded-[24px] border border-[#23b5b5]/60 bg-gradient-to-br from-[#23b5b5]/15 via-white/[0.035] to-white/[0.025] p-7 sm:p-9">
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
                Add FormMaker to Shopify <ExternalLink className="h-4 w-4" />
              </a>
            </div>

            <div className="formmaker-reveal">
              <h3 className="mb-3 text-2xl font-semibold leading-tight text-[#e9eef4] sm:text-3xl">
                Professional forms. No subscription.
              </h3>
              <p className="mb-4 leading-relaxed text-[#b4c0cc]">
                FormMaker is free on the Shopify App Store — no form limits, no response caps and no “pro” tier gating the good features.
              </p>
              <p className="leading-relaxed text-[#b4c0cc]">
                Install it and publish your first form before your next coffee.
              </p>
            </div>
          </div>
        </section>

        {/* FAQ */}
        <section id="faq" className="scroll-mt-28 !py-0">
          <FormMakerSectionHeading
            eyebrow="FAQ"
            title="FormMaker questions, answered"
            description="Everything merchants ask before installing FormMaker on their Shopify store."
          />
          <div className="formmaker-reveal grid max-w-[820px] gap-2.5">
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
                    <div className="formmaker-faq-content px-5 pb-5 text-sm leading-relaxed text-[#b4c0cc] sm:px-6">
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
          <div className="formmaker-reveal relative isolate overflow-hidden rounded-[26px] border border-[#23b5b5]/50 bg-[#0f1722] px-6 py-14 text-center sm:px-10 sm:py-16">
            <div className="pointer-events-none absolute left-1/2 top-1/2 -z-10 h-[380px] w-[380px] -translate-x-1/2 -translate-y-1/2 rounded-full border border-[#23b5b5]/20" />
            <div className="pointer-events-none absolute left-1/2 top-1/2 -z-10 h-[540px] w-[540px] -translate-x-1/2 -translate-y-1/2 rounded-full border border-[#23b5b5]/10" />
            <Sparkles className="mx-auto mb-5 h-7 w-7 text-[#23b5b5]" />
            <h2 className="mx-auto max-w-3xl text-3xl font-bold leading-tight tracking-tight text-[#e9eef4] sm:text-4xl">
              Start collecting leads the easy way
            </h2>
            <p className="mx-auto mt-4 max-w-2xl text-base leading-relaxed text-[#b4c0cc]">
              Install FormMaker free and build a branded contact or wholesale form for your Shopify store in minutes — no code required.
            </p>
            <a
              href={SHOPIFY_APP_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="mt-7 inline-flex items-center gap-2 rounded-full bg-[#23b5b5] px-6 py-3.5 text-sm font-semibold text-[#03110f] shadow-[0_12px_30px_-12px_rgba(35,181,181,.85)] transition hover:-translate-y-0.5 hover:bg-[#8fe0e0]"
            >
              Install FormMaker on Shopify — free <Zap className="h-4 w-4" />
            </a>
          </div>
        </section>
      </div>
    </div>
  );
}
