import React, { useState } from "react";
import {
  ArrowRight,
  ArrowUpRight,
  BarChart3,
  Bug,
  Check,
  ChevronDown,
  Clock3,
  Gauge,
  Image as ImageIcon,
  Layers3,
  Palette,
  RefreshCw,
  Target,
  Users,
  Zap,
} from "lucide-react";

const TRELLO_POWER_UP_URL =
  "https://trello.com/power-ups/69345803ec5875c4f362fa5e";

const stats = [
  { value: "Real-time", description: "Values update as cards change" },
  {
    value: "Any filter",
    description: "Labels, members, lists, due dates & more",
  },
  { value: "0", description: "Setup, accounts or configuration" },
  { value: "$0", description: "Free — unlimited dashboard cards" },
];

const painPoints = [
  "Running searches to count cards per label or member",
  "Guessing who's overloaded and who has capacity",
  "Progress reports assembled by hand each week",
  "Dashboards that live in another tool",
];

const improvements = [
  "Dashboard cards that show live counts for any filter",
  "Workload distribution across members at a glance",
  "Progress that updates the moment a card moves",
  "Analytics that look and feel native to Trello",
];

const features = [
  {
    number: "01",
    icon: Gauge,
    title: "Dynamic dashboard cards",
    description:
      "Create dedicated cards that act as live dashboards showing filtered results by labels, members, lists, due dates or other board conditions.",
  },
  {
    number: "02",
    icon: RefreshCw,
    title: "Real-time tracking",
    description:
      "Dashboard values update automatically as cards are created, assigned or modified anywhere on the board.",
  },
  {
    number: "03",
    icon: Users,
    title: "Workload distribution",
    description:
      "See how many matching cards each member owns and spot overload or spare capacity instantly.",
  },
  {
    number: "04",
    icon: BarChart3,
    title: "Progress & team involvement at a glance",
    description:
      "Track number of matching cards, assigned members and overall progress without manually checking lists or running searches.",
  },
  {
    number: "05",
    icon: Palette,
    title: "Visual customisation",
    description:
      "A modern interface with customisable layouts designed for quick readability — dashboards you'll actually look at.",
  },
  {
    number: "06",
    icon: ImageIcon,
    title: "Unsplash background integration",
    description:
      "Search and apply high-quality Unsplash images as dashboard backgrounds to match workflows, projects or team preferences.",
  },
  {
    number: "07",
    icon: Zap,
    title: "No setup required",
    description:
      "CardLytics works instantly after installation — no external accounts, authentication or additional configuration.",
  },
];

const steps = [
  {
    title: "Add CardLytics",
    description:
      "Add the Power-Up from your board's Power-Ups menu. It works immediately — nothing to connect.",
  },
  {
    title: "Create a dashboard card",
    description:
      "Pick the labels, members, lists, due dates or conditions you want to track and give the card a layout and background.",
  },
  {
    title: "Watch it update",
    description:
      "Values refresh in real time as work changes, so the dashboard card is always current.",
  },
];

const useCases = [
  {
    icon: Target,
    title: "Sprint tracking",
    description:
      "Live counts of open, in-progress and done cards per sprint label.",
  },
  {
    icon: Users,
    title: "Capacity planning",
    description: "Workload per member, updated as assignments change.",
  },
  {
    icon: Bug,
    title: "Bug triage",
    description:
      "A dashboard card for high-priority bugs that never goes stale.",
  },
  {
    icon: Layers3,
    title: "Multi-project boards",
    description: "One dashboard card per client, project or label.",
  },
];

const included = [
  "Unlimited dynamic dashboard cards",
  "Filters by label, member, list, due date and more",
  "Real-time value updates",
  "Workload and progress tracking",
  "Customisable layouts and Unsplash backgrounds",
  "No setup, accounts or configuration",
];

const faqs = [
  {
    question: "Is CardLytics free?",
    answer:
      "Yes. CardLytics is a free Trello Power-Up with no limits on dashboard cards.",
  },
  {
    question: "What can a dashboard card track?",
    answer:
      "Matching cards based on labels, members, lists, due dates or other board conditions — plus assigned members, workload distribution and overall progress.",
  },
  {
    question: "Do dashboards update automatically?",
    answer:
      "Yes. Values refresh in real time as cards are created, assigned or modified across the board.",
  },
  {
    question: "Do I need to set anything up?",
    answer:
      "No. CardLytics works instantly after installation, with no external accounts, authentication or configuration.",
  },
  {
    question: "Can I customise how dashboard cards look?",
    answer:
      "Yes. Layouts are customisable and you can search and apply Unsplash images as backgrounds.",
  },
  {
    question: "Does it replace my existing workflow?",
    answer:
      "No. Dashboard cards sit alongside your normal cards and are designed to feel native to Trello.",
  },
];

function SectionHeading({ eyebrow, title, description }) {
  return (
    <div className="mb-10 max-w-3xl">
      <div className="mb-3 inline-flex items-center gap-2 text-xs font-bold uppercase tracking-[0.18em] text-[#23b5b5]">
        <span className="h-px w-7 bg-[#23b5b5]" />
        {eyebrow}
      </div>
      <h2 className="text-3xl font-bold tracking-tight text-white sm:text-4xl lg:text-[2.65rem]">
        {title}
      </h2>
      {description && (
        <p className="mt-4 max-w-2xl text-base leading-7 text-slate-400 sm:text-lg">
          {description}
        </p>
      )}
    </div>
  );
}

function DashboardMockup() {
  return (
    <div className="relative mx-auto w-full max-w-[560px]">
      <div className="absolute -inset-8 rounded-[2rem] bg-[#23b5b5]/15 blur-3xl" />
      <div className="relative overflow-hidden rounded-2xl border border-white/10 bg-[#0f1722] shadow-[0_28px_90px_-30px_rgba(0,0,0,0.9)]">
        <div className="flex items-center gap-2 border-b border-white/10 px-4 py-3 text-xs text-slate-500">
          <span className="h-2.5 w-2.5 rounded-full bg-[#ff5f57]" />
          <span className="h-2.5 w-2.5 rounded-full bg-[#febc2e]" />
          <span className="h-2.5 w-2.5 rounded-full bg-[#28c840]" />
          <span className="ml-auto font-medium text-slate-400">
            CardLytics · Dashboard card
          </span>
        </div>

        <div className="space-y-3 p-4 sm:p-6">
          <div className="rounded-xl border border-[#23b5b5]/50 bg-gradient-to-br from-[#23b5b5]/25 to-[#23b5b5]/5 p-4">
            <div className="flex items-center justify-between gap-3">
              <span className="font-semibold text-white">
                🐞 Bugs · High priority
              </span>
              <span className="rounded-full border border-[#23b5b5]/30 bg-[#23b5b5]/15 px-3 py-1 text-[11px] font-semibold uppercase tracking-wide text-[#65d7d7]">
                Live
              </span>
            </div>
            <div className="mt-4 flex items-end justify-between gap-3">
              <span className="text-5xl font-bold leading-none tracking-tight text-white">
                23
              </span>
              <span className="text-right text-xs text-slate-400">
                label: bug · list: In progress
              </span>
            </div>
          </div>

          <div className="space-y-2">
            {[
              { name: "Anita", count: 9, width: "62%" },
              { name: "Rahul", count: 7, width: "48%" },
              { name: "Dev", count: 4, width: "30%" },
            ].map((member, index) => (
              <div
                key={member.name}
                className="flex items-center gap-3 rounded-xl border border-white/10 bg-white/[0.025] px-3 py-3 text-xs"
              >
                <span className="w-[64px] shrink-0 text-slate-400">
                  {index === 0 ? "Workload" : ""}
                </span>
                <div className="h-2 min-w-0 flex-1 overflow-hidden rounded-full bg-white/10">
                  <div
                    className="h-full rounded-full bg-gradient-to-r from-[#23b5b5] to-[#8fe0e0]"
                    style={{ width: member.width }}
                  />
                </div>
                <span className="w-[58px] shrink-0 text-right font-semibold text-slate-200">
                  {member.name} {member.count}
                </span>
              </div>
            ))}
          </div>

          <div className="grid grid-cols-2 gap-3">
            <div className="rounded-xl border border-white/10 bg-white/[0.025] p-4">
              <span className="text-xs text-slate-500">Progress</span>
              <div className="mt-1 text-2xl font-bold text-white">71%</div>
              <span className="text-xs font-medium text-emerald-400">
                ↑ 6% today
              </span>
            </div>
            <div className="rounded-xl border border-white/10 bg-white/[0.025] p-4">
              <span className="text-xs text-slate-500">Background</span>
              <div className="mt-1 text-2xl font-bold text-white">Unsplash</div>
              <span className="text-xs font-medium text-[#23b5b5]">
                “mountains”
              </span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default function CardlyticsLanding() {
  const [openFaq, setOpenFaq] = useState(0);

  return (
    <main className="relative isolate min-h-screen overflow-hidden bg-[#070b11] text-[#e9eef4] selection:bg-[#23b5b5] selection:text-[#031313]">
      <div className="pointer-events-none absolute inset-x-0 top-0 -z-10 h-[760px] bg-[radial-gradient(ellipse_at_15%_0%,rgba(35,181,181,0.18),transparent_48%),radial-gradient(ellipse_at_90%_8%,rgba(35,181,181,0.10),transparent_42%)]" />
      <div className="pointer-events-none absolute inset-0 -z-10 opacity-[0.12] [background-image:linear-gradient(rgba(255,255,255,0.08)_1px,transparent_1px),linear-gradient(90deg,rgba(255,255,255,0.08)_1px,transparent_1px)] [background-size:64px_64px] [mask-image:linear-gradient(to_bottom,black,transparent_65%)]" />

      <div className="mx-auto w-full max-w-[1200px] px-4 sm:px-6 lg:px-8">
        {/* Hero */}
        <section className="grid items-center gap-14 pb-16 pt-16 sm:pt-20 lg:grid-cols-[1.05fr_0.95fr] lg:gap-12 lg:pb-20 lg:pt-24">
          <div>
            <div className="inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/[0.04] px-3 py-2 text-xs font-medium text-slate-300 shadow-[0_8px_30px_-18px_rgba(35,181,181,0.65)]">
              <span className="h-2 w-2 animate-pulse rounded-full bg-[#23b5b5] shadow-[0_0_0_5px_rgba(35,181,181,0.12)]" />
              Free Trello Power-Up · Analytics &amp; reporting
            </div>
            <h1 className="mt-6 max-w-[570px] text-4xl font-bold leading-[1.08] tracking-[-0.045em] text-white sm:text-5xl lg:text-[4.3rem]">
              Turn any card into a{" "}
              <span className="bg-gradient-to-r from-[#23b5b5] via-[#8fe0e0] to-[#23b5b5] bg-clip-text text-transparent">
                live dashboard
              </span>{" "}
              for your board
            </h1>
            <p className="mt-6 max-w-[570px] text-base leading-8 text-slate-400 sm:text-lg">
              CardLytics brings visual analytics directly into Trello through
              dashboard-style cards. Set flexible filters by label, member, list
              or due date and watch matching cards, workload distribution and
              progress update in real time — without leaving the board.
            </p>

            <div className="mt-8 flex flex-wrap gap-3">
              <a
                href={TRELLO_POWER_UP_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="group inline-flex items-center justify-center gap-2 rounded-full bg-[#23b5b5] px-6 py-3.5 text-sm font-bold text-[#031313] shadow-lg shadow-[#23b5b5]/20 transition hover:-translate-y-0.5 hover:bg-[#8fe0e0]"
              >
                Add CardLytics to Trello
                <ArrowUpRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
              </a>
              <a
                href="#how-it-works"
                className="inline-flex items-center justify-center gap-2 rounded-full border border-white/15 bg-white/[0.035] px-6 py-3.5 text-sm font-semibold text-slate-200 transition hover:border-[#23b5b5]/60 hover:text-[#8fe0e0]"
              >
                See how it works <ArrowRight className="h-4 w-4" />
              </a>
            </div>

            <div className="mt-7 flex flex-wrap gap-x-5 gap-y-3 text-xs font-medium text-slate-400 sm:text-sm">
              {[
                "100% free Power-Up",
                "No setup or external accounts",
                "100+ teams already use it",
              ].map((item) => (
                <span key={item} className="inline-flex items-center gap-2">
                  <Check className="h-4 w-4 text-[#23b5b5]" /> {item}
                </span>
              ))}
            </div>
          </div>
          <DashboardMockup />

          {/* Centered stat cards */}
          <div className="grid grid-cols-2 gap-3 sm:gap-4 lg:col-span-2 lg:mx-auto lg:w-full lg:max-w-5xl lg:grid-cols-4">
            {stats.map((stat) => (
              <div
                key={stat.value}
                className="relative flex min-h-[118px] flex-col items-center justify-center overflow-hidden rounded-2xl border border-white/10 bg-white/[0.035] px-4 py-5 text-center transition hover:-translate-y-1 hover:border-[#23b5b5]/40"
              >
                <span className="absolute inset-y-0 left-0 w-[3px] bg-[#23b5b5]/80" />
                <strong className="text-2xl font-bold tracking-tight text-white sm:text-[1.7rem]">
                  {stat.value}
                </strong>
                <span className="mt-1 text-xs leading-5 text-slate-400 sm:text-sm">
                  {stat.description}
                </span>
              </div>
            ))}
          </div>
        </section>

        {/* Problem / solution */}
        <section className="py-16 sm:py-20">
          <SectionHeading
            eyebrow="Why CardLytics"
            title="Board status shouldn't require a search every time"
            description="Manually checking lists or running filters to understand progress and workload is slow and easy to get wrong. CardLytics summarises it in cards that update themselves."
          />
          <div className="grid gap-4 lg:grid-cols-2">
            <div className="rounded-2xl border border-dashed border-white/15 bg-white/[0.025] p-6 sm:p-8">
              <h3 className="mb-6 flex items-center gap-3 text-lg font-bold text-white">
                <Clock3 className="h-5 w-5 text-rose-400" /> Without CardLytics
              </h3>
              <div className="space-y-4">
                {painPoints.map((item) => (
                  <div
                    key={item}
                    className="flex gap-3 text-sm leading-6 text-slate-400 sm:text-base"
                  >
                    <span className="mt-1 text-rose-400">×</span>
                    {item}
                  </div>
                ))}
              </div>
            </div>
            <div className="rounded-2xl border border-[#23b5b5]/35 bg-gradient-to-b from-[#23b5b5]/10 to-transparent p-6 sm:p-8">
              <h3 className="mb-6 flex items-center gap-3 text-lg font-bold text-white">
                <Zap className="h-5 w-5 text-[#23b5b5]" /> With CardLytics
              </h3>
              <div className="space-y-4">
                {improvements.map((item) => (
                  <div
                    key={item}
                    className="flex gap-3 text-sm leading-6 text-slate-300 sm:text-base"
                  >
                    <Check className="mt-1 h-4 w-4 shrink-0 text-[#23b5b5]" />
                    {item}
                  </div>
                ))}
              </div>
            </div>
          </div>
        </section>

        {/* Features */}
        <section id="features" className="scroll-mt-10 py-16 sm:py-20">
          <SectionHeading
            eyebrow="Features"
            title="Lightweight visual dashboards, inside your board"
            description="Dynamic, customisable and instant — no external accounts and nothing to configure."
          />
          <div className="grid gap-4 md:grid-cols-2 xl:grid-cols-6">
            {features.map((feature, index) => {
              const Icon = feature.icon;
              const wide = index >= 3;
              return (
                <article
                  key={feature.number}
                  className={`group relative overflow-hidden rounded-2xl border border-white/10 bg-white/[0.035] p-6 transition duration-300 hover:-translate-y-1 hover:border-[#23b5b5]/45 hover:bg-white/[0.05] ${
                    wide ? "xl:col-span-3" : "xl:col-span-2"
                  }`}
                >
                  <span className="absolute right-6 top-5 text-xs font-semibold tracking-[0.16em] text-slate-600">
                    {feature.number}
                  </span>
                  <div className="mb-5 grid h-12 w-12 place-items-center rounded-xl bg-[#23b5b5]/12 text-[#23b5b5] transition group-hover:bg-[#23b5b5]/20">
                    <Icon className="h-6 w-6" />
                  </div>
                  <h3 className="max-w-lg text-lg font-bold leading-snug text-white">
                    {feature.title}
                  </h3>
                  <p className="mt-3 max-w-2xl text-sm leading-7 text-slate-400">
                    {feature.description}
                  </p>
                </article>
              );
            })}
          </div>
        </section>

        {/* How it works */}
        <section id="how-it-works" className="scroll-mt-10 py-16 sm:py-20">
          <SectionHeading
            eyebrow="How it works"
            title="A live dashboard in three steps"
            description="Install, filter, done."
          />
          <div className="grid gap-4 md:grid-cols-3">
            {steps.map((step, index) => (
              <article
                key={step.title}
                className="rounded-2xl border border-white/10 bg-white/[0.03] p-6 sm:p-7"
              >
                <span className="mb-5 block text-4xl font-bold tracking-tight text-[#23b5b5]">
                  0{index + 1}
                </span>
                <h3 className="text-lg font-bold text-white">{step.title}</h3>
                <p className="mt-3 text-sm leading-7 text-slate-400">
                  {step.description}
                </p>
              </article>
            ))}
          </div>
        </section>

        {/* Use cases */}
        <section id="use-cases" className="scroll-mt-10 py-16 sm:py-20">
          <SectionHeading
            eyebrow="Built for"
            title="For teams who want status without the spreadsheet"
            description="Product, engineering, marketing, agencies and ops teams on Trello."
          />
          <div className="grid gap-3 sm:grid-cols-2 xl:grid-cols-4">
            {useCases.map((item) => {
              const Icon = item.icon;
              return (
                <article
                  key={item.title}
                  className="rounded-2xl border border-white/10 bg-white/[0.03] p-6 transition hover:border-[#23b5b5]/40"
                >
                  <Icon className="mb-4 h-6 w-6 text-[#23b5b5]" />
                  <h3 className="font-bold text-white">{item.title}</h3>
                  <p className="mt-2 text-sm leading-6 text-slate-400">
                    {item.description}
                  </p>
                </article>
              );
            })}
          </div>
        </section>

        {/* Pricing */}
        <section id="pricing" className="scroll-mt-10 py-16 sm:py-20">
          <div className="grid items-center gap-8 lg:grid-cols-2 lg:gap-14">
            <div>
              <div className="mb-3 inline-flex items-center gap-2 text-xs font-bold uppercase tracking-[0.18em] text-[#23b5b5]">
                <span className="h-px w-7 bg-[#23b5b5]" /> Pricing
              </div>
              <h2 className="max-w-xl text-3xl font-bold tracking-tight text-white sm:text-4xl">
                Analytics that feel native — and cost nothing
              </h2>
              <p className="mt-4 max-w-xl text-base leading-7 text-slate-400">
                CardLytics is a free Trello Power-Up with no dashboard limits
                and no premium tier.
              </p>
              <p className="mt-3 max-w-xl text-base leading-7 text-slate-400">
                Add it to a board and your first live dashboard card is a filter
                away.
              </p>
            </div>
            <div className="relative overflow-hidden rounded-3xl border border-[#23b5b5]/45 bg-gradient-to-br from-[#23b5b5]/15 via-[#0f1722] to-[#0f1722] p-7 shadow-[0_24px_70px_-35px_rgba(35,181,181,0.6)] sm:p-9">
              <span className="absolute right-6 top-6 rounded-full bg-[#23b5b5] px-3 py-1 text-[10px] font-bold uppercase tracking-wider text-[#031313]">
                Free forever
              </span>
              <div className="text-xs font-bold uppercase tracking-[0.18em] text-[#23b5b5]">
                CardLytics Power-Up
              </div>
              <div className="mt-4 text-6xl font-bold tracking-tight text-white">
                $0
                <span className="ml-2 text-base font-medium tracking-normal text-slate-400">
                  / month
                </span>
              </div>
              <div className="my-7 h-px bg-white/10" />
              <div className="space-y-4">
                {included.map((item) => (
                  <div key={item} className="flex gap-3 text-sm text-slate-300">
                    <Check className="h-4 w-4 shrink-0 text-[#23b5b5]" /> {item}
                  </div>
                ))}
              </div>
              <a
                href={TRELLO_POWER_UP_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="mt-8 inline-flex w-full items-center justify-center gap-2 rounded-full bg-[#23b5b5] px-5 py-3.5 text-sm font-bold text-[#031313] transition hover:bg-[#8fe0e0]"
              >
                Add CardLytics to your board{" "}
                <ArrowUpRight className="h-4 w-4" />
              </a>
            </div>
          </div>
        </section>

        {/* FAQ */}
        <section id="faq" className="scroll-mt-10 py-16 sm:py-20">
          <SectionHeading
            eyebrow="FAQ"
            title="CardLytics questions, answered"
            description="Everything teams ask before adding CardLytics to their Trello boards."
          />
          <div className="max-w-4xl space-y-3">
            {faqs.map((faq, index) => {
              const isOpen = openFaq === index;
              return (
                <div
                  key={faq.question}
                  className="overflow-hidden rounded-2xl border border-white/10 bg-white/[0.03]"
                >
                  <button
                    type="button"
                    aria-expanded={isOpen}
                    onClick={() => setOpenFaq(isOpen ? -1 : index)}
                    className="flex w-full items-center justify-between gap-4 px-5 py-5 text-left sm:px-6"
                  >
                    <span className="text-sm font-semibold text-white sm:text-base">
                      {faq.question}
                    </span>
                    <ChevronDown
                      className={`h-5 w-5 shrink-0 text-[#23b5b5] transition-transform ${isOpen ? "rotate-180" : ""}`}
                    />
                  </button>
                  {isOpen && (
                    <div className="px-5 pb-5 text-sm leading-7 text-slate-400 sm:px-6">
                      {faq.answer}
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        </section>

        {/* Final CTA */}
        <section className="pb-20 pt-10 sm:pb-28">
          <div className="relative isolate overflow-hidden rounded-[2rem] border border-[#23b5b5]/40 bg-[#0f1722] px-6 py-16 text-center sm:px-10 sm:py-20">
            <div className="pointer-events-none absolute inset-0 -z-10 bg-[radial-gradient(ellipse_at_50%_110%,rgba(35,181,181,0.22),transparent_60%)]" />
            <div className="pointer-events-none absolute left-1/2 top-1/2 -z-10 h-[420px] w-[420px] -translate-x-1/2 -translate-y-1/2 rounded-full border border-[#23b5b5]/15" />
            <div className="pointer-events-none absolute left-1/2 top-1/2 -z-10 h-[560px] w-[560px] -translate-x-1/2 -translate-y-1/2 rounded-full border border-[#23b5b5]/10" />
            <h2 className="mx-auto max-w-3xl text-3xl font-bold tracking-tight text-white sm:text-4xl lg:text-5xl">
              See your board's status at a glance
            </h2>
            <p className="mx-auto mt-4 max-w-2xl text-base leading-7 text-slate-400">
              Add CardLytics to your Trello board free and create live,
              filterable dashboard cards in seconds.
            </p>
            <a
              href={TRELLO_POWER_UP_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="mt-8 inline-flex items-center justify-center gap-2 rounded-full bg-[#23b5b5] px-7 py-3.5 text-sm font-bold text-[#031313] shadow-lg shadow-[#23b5b5]/20 transition hover:-translate-y-0.5 hover:bg-[#8fe0e0]"
            >
              Add CardLytics to Trello — free{" "}
              <ArrowUpRight className="h-4 w-4" />
            </a>
          </div>
        </section>
      </div>
    </main>
  );
}
