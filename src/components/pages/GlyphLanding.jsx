import {
  ArrowRight,
  ArrowUpRight,
  Bell,
  CalendarDays,
  CheckCircle2,
  ExternalLink,
  Heart,
  House,
  LockKeyhole,
  Paintbrush,
  Search,
  SlidersHorizontal,
  UserRound,
  Grid2X2,
  Layers,
} from "lucide-react";

const FIGMA_PLUGIN_URL =
  "https://www.figma.com/community/plugin/1689681713041954855/glyph?q_id=a5de98d7-ddbe-4e40-ac18-f44ce4fcf3f7";

const features = [
  {
    title: "One search, every library",
    description: "Search across multiple icon libraries from a single panel.",
    icon: Search,
    accent: "indigo",
  },
  {
    title: "Filter by library and style",
    description:
      "Narrow results by library and by style, such as outline, solid or duotone.",
    icon: SlidersHorizontal,
    accent: "teal",
  },
  {
    title: "Insert several at once",
    description:
      "Select multiple icons and insert them together in a grid, row or column.",
    icon: Grid2X2,
    accent: "indigo",
  },
  {
    title: "Customize before you insert",
    description:
      "Set size, stroke width, color and opacity, then rotate or flip the icon.",
    icon: Paintbrush,
    accent: "teal",
  },
];

const libraries = [
  { name: "Lucide", description: "Clean, consistent outline icons" },
  { name: "Phosphor", description: "Flexible icons in several weights" },
  { name: "Tabler", description: "Open-source, UI-focused icons" },
  { name: "Heroicons", description: "Crisp icons from the Tailwind team" },
];

const steps = [
  {
    number: "Step 1",
    title: "Search",
    description: "Type a keyword and filter by library and style.",
  },
  {
    number: "Step 2",
    title: "Customize",
    description:
      "Adjust size, stroke, color and rotation, and preview the result.",
  },
  {
    number: "Step 3",
    title: "Insert",
    description:
      "Insert one icon or several at once, and group them for easy moving.",
  },
];

const pluginDetails = [
  ["Plugin type", "Figma plugin"],
  ["Publisher", "Explified"],
  ["Version", "1"],
  ["Released", "7 October 2026"],
  ["Last updated", "17 days ago"],
  ["Network access", "None"],
  ["License", "Community Free Resource License"],
];

function IconPreviewCell({ children, active = false }) {
  return (
    <div
      className={`aspect-square flex items-center justify-center rounded-xl border ${
        active
          ? "border-indigo-400 bg-indigo-400/15 text-indigo-300"
          : "border-[#262b34] bg-[#1a1e25] text-slate-400"
      }`}
    >
      {children}
    </div>
  );
}

export default function GlyphLanding() {
  return (
    <div className="relative min-h-screen overflow-hidden bg-[#0b0d10] pb-20 pt-28 text-[#e8ecf1] selection:bg-indigo-400 selection:text-black">
      {/* Background glow */}
      <div className="pointer-events-none absolute -top-32 left-[-10%] h-[520px] w-[55%] rounded-full bg-indigo-600/10 blur-[150px]" />
      <div className="pointer-events-none absolute top-10 right-[-8%] h-[440px] w-[45%] rounded-full bg-teal-400/[0.07] blur-[145px]" />

      <div className="relative mx-auto max-w-6xl space-y-24 px-5 sm:px-6 lg:space-y-28">
        {/* HERO */}
        <section className="grid items-center gap-12 lg:grid-cols-2 lg:gap-14">
          <div>
            <div className="mb-6 inline-flex items-center gap-2 rounded-full border border-[#262b34] bg-[#13161b] px-3.5 py-1.5 text-xs font-medium text-slate-300">
              <span className="h-2 w-2 rounded-full bg-indigo-400 shadow-[0_0_10px_#818cf8]" />
              Figma plugin · Icon search
            </div>

            <h1 className="text-4xl font-extrabold leading-[1.08] tracking-tight text-white sm:text-5xl lg:text-6xl">
              All your icons,{" "}
              <span className="bg-gradient-to-r from-[#a5b4fc] to-[#2dd4bf] bg-clip-text text-transparent">
                in one place.
              </span>
            </h1>
            <p className="mt-6 max-w-xl text-base leading-relaxed text-slate-400 sm:text-lg">
              Glyph is a fast icon search and insertion tool for Figma. Find the
              icon you need across Lucide, Phosphor, Tabler and Heroicons,
              customize it, and insert it straight into your canvas.
            </p>

            <div className="mt-6 flex flex-wrap gap-x-5 gap-y-2 text-sm text-slate-400">
              <span>👤 1 user</span>
              <span>Version 1 · 7 Oct 2026</span>
              <span>Works offline</span>
            </div>

            <div className="mt-8 flex flex-wrap gap-3">
              <a
                href={FIGMA_PLUGIN_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 rounded-xl bg-blue-600 px-6 py-3.5 text-sm font-semibold text-white transition-colors hover:bg-blue-700"
              >
                Open in Figma
                <ExternalLink className="h-4 w-4" />
              </a>
              <a
                href="#features"
                className="inline-flex items-center gap-2 rounded-xl border border-[#262b34] bg-white/[0.03] px-6 py-3.5 text-sm font-semibold text-slate-200 transition-colors hover:border-indigo-300/50 hover:bg-white/[0.06]"
              >
                See features
                <ArrowRight className="h-4 w-4" />
              </a>
            </div>

            <div className="mt-7 flex flex-wrap gap-2">
              {libraries.map((library) => (
                <span
                  key={library.name}
                  className="rounded-lg border border-[#262b34] bg-[#1a1e25] px-3 py-1.5 text-xs text-slate-400"
                >
                  {library.name}
                </span>
              ))}
            </div>
          </div>

          {/* Icon search panel preview */}
          <div
            role="img"
            aria-label="Preview of the Glyph icon search panel"
            className="overflow-hidden rounded-2xl border border-[#262b34] bg-[#13161b] shadow-[0_30px_80px_-20px_rgba(0,0,0,0.7)]"
          >
            <div className="flex items-center justify-between border-b border-[#262b34] px-4 py-3 text-xs text-slate-400">
              <span className="text-sm font-semibold text-white">Glyph</span>
              <span>Search across libraries</span>
            </div>
            <div className="m-4 flex items-center gap-2 rounded-xl border border-[#262b34] bg-[#1a1e25] px-3.5 py-3 text-sm text-slate-500">
              <Search className="h-4 w-4" />
              Search icons across all libraries…
            </div>
            <div className="flex flex-wrap gap-1.5 px-4">
              {["All", "Phosphor", "Lucide", "Tabler", "Heroicons"].map(
                (item, index) => (
                  <span
                    key={item}
                    className={`rounded-full border px-3 py-1 text-xs ${
                      index === 0
                        ? "border-indigo-400/50 bg-indigo-400/15 text-indigo-300"
                        : "border-[#262b34] text-slate-400"
                    }`}
                  >
                    {item}
                  </span>
                ),
              )}
            </div>
            <div className="grid grid-cols-4 gap-2.5 p-4">
              <IconPreviewCell active>
                <House className="h-6 w-6" />
              </IconPreviewCell>
              <IconPreviewCell>
                <Search className="h-6 w-6" />
              </IconPreviewCell>
              <IconPreviewCell>
                <UserRound className="h-6 w-6" />
              </IconPreviewCell>
              <IconPreviewCell>
                <Bell className="h-6 w-6" />
              </IconPreviewCell>
              <IconPreviewCell>
                <CalendarDays className="h-6 w-6" />
              </IconPreviewCell>
              <IconPreviewCell>
                <ArrowRight className="h-6 w-6" />
              </IconPreviewCell>
              <IconPreviewCell>
                <LockKeyhole className="h-6 w-6" />
              </IconPreviewCell>
              <IconPreviewCell>
                <Heart className="h-6 w-6" />
              </IconPreviewCell>
            </div>
            <div className="flex flex-wrap items-center justify-between gap-3 border-t border-[#262b34] px-4 py-3 text-xs text-slate-400">
              <span>
                <strong className="font-semibold text-slate-200">
                  2 selected
                </strong>{" "}
                · Home, Calendar
              </span>
              <span className="rounded-lg bg-indigo-600 px-3 py-2 font-semibold text-white">
                Insert 2 icons →
              </span>
            </div>
          </div>
        </section>

        {/* FEATURES */}
        <section id="features" className="scroll-mt-28">
          <div className="mb-10 max-w-2xl">
            <p className="text-xs font-semibold uppercase tracking-[0.16em] text-indigo-300">
              Features
            </p>
            <h2 className="mt-3 text-3xl font-bold leading-tight tracking-tight text-white sm:text-4xl">
              Find it, shape it, insert it.
            </h2>
            <p className="mt-4 text-base leading-relaxed text-slate-400">
              Glyph keeps your icon workflow inside Figma, so you spend less
              time switching between websites and more time designing.
            </p>
          </div>

          <div className="mx-auto grid max-w-6xl grid-cols-1 justify-items-center gap-5 sm:grid-cols-2 xl:grid-cols-4">
            {features.map((feature) => {
              const Icon = feature.icon;
              const teal = feature.accent === "teal";
              return (
                <article
                  key={feature.title}
                  className="group flex w-full max-w-[330px] flex-col items-start rounded-2xl border border-[#262b34] bg-[#1a1e25] p-7 text-left transition-all duration-200 hover:-translate-y-1 hover:border-indigo-300/40"
                >
                  <div
                    className={`mb-5 flex h-12 w-12 items-center justify-center rounded-xl ${
                      teal
                        ? "bg-teal-300/10 text-teal-300"
                        : "bg-indigo-400/15 text-indigo-300"
                    }`}
                  >
                    <Icon className="h-6 w-6" />
                  </div>
                  <h3 className="mb-2 text-base font-bold text-white">
                    {feature.title}
                  </h3>
                  <p className="text-sm leading-relaxed text-slate-400">
                    {feature.description}
                  </p>
                </article>
              );
            })}
          </div>
        </section>

        {/* ICON LIBRARIES */}
        <section id="libraries" className="scroll-mt-28">
          <div className="mb-10 max-w-2xl">
            <p className="text-xs font-semibold uppercase tracking-[0.16em] text-indigo-300">
              Icon libraries
            </p>
            <h2 className="mt-3 text-3xl font-bold leading-tight tracking-tight text-white sm:text-4xl">
              Four popular libraries, one search.
            </h2>
          </div>
          <div className="mx-auto grid max-w-5xl grid-cols-1 justify-items-center gap-5 sm:grid-cols-2 xl:grid-cols-4">
            {libraries.map((library) => (
              <article
                key={library.name}
                className="flex w-full max-w-[280px] flex-col items-center rounded-2xl border border-[#262b34] bg-[#1a1e25] px-5 py-8 text-center transition-colors hover:border-indigo-300/40"
              >
                <div className="mb-4 flex h-11 w-11 items-center justify-center rounded-xl bg-indigo-400/15 text-indigo-300">
                  <Layers className="h-5 w-5" />
                </div>
                <h3 className="text-lg font-bold text-white">{library.name}</h3>
                <p className="mt-1 text-sm text-slate-400">
                  {library.description}
                </p>
              </article>
            ))}
          </div>
        </section>

        {/* WORKFLOW */}
        <section id="workflow" className="scroll-mt-28">
          <div className="mb-10 max-w-2xl">
            <p className="text-xs font-semibold uppercase tracking-[0.16em] text-indigo-300">
              How it works
            </p>
            <h2 className="mt-3 text-3xl font-bold leading-tight tracking-tight text-white sm:text-4xl">
              From search to canvas in three steps.
            </h2>
          </div>
          <div className="mx-auto grid max-w-5xl grid-cols-1 justify-items-center gap-5 md:grid-cols-3">
            {steps.map((step) => (
              <article
                key={step.number}
                className="flex w-full max-w-[360px] flex-col rounded-2xl border border-[#262b34] bg-[#1a1e25] px-7 py-8 text-left transition-colors hover:border-indigo-300/40"
              >
                <span className="mb-4 text-xs font-semibold uppercase tracking-[0.12em] text-teal-300">
                  {step.number}
                </span>
                <h3 className="mb-2 text-base font-bold text-white">
                  {step.title}
                </h3>
                <p className="text-sm leading-relaxed text-slate-400">
                  {step.description}
                </p>
              </article>
            ))}
          </div>
        </section>

        {/* PLUGIN DETAILS */}
        <section className="grid items-start gap-10 lg:grid-cols-2 lg:gap-14">
          <div className="lg:pt-4">
            <p className="text-xs font-semibold uppercase tracking-[0.16em] text-indigo-300">
              Plugin details
            </p>
            <h2 className="mt-3 text-3xl font-bold leading-tight tracking-tight text-white sm:text-4xl">
              Private, fast and account-free.
            </h2>
            <p className="mt-5 max-w-xl text-base leading-relaxed text-slate-400">
              Glyph works offline. There is no account or sign-in required, and
              it does not use the network.
            </p>
          </div>

          <div className="overflow-hidden rounded-2xl border border-[#262b34] bg-[#1a1e25]">
            {pluginDetails.map(([label, value]) => (
              <div
                key={label}
                className="flex items-center justify-between gap-5 border-b border-[#262b34] px-5 py-4 text-sm last:border-b-0 sm:px-6"
              >
                <span className="text-slate-400">{label}</span>
                <span className="text-right font-semibold text-slate-200">
                  {value}
                </span>
              </div>
            ))}
            <div className="flex items-center justify-between gap-5 px-5 py-4 text-sm sm:px-6">
              <span className="text-slate-400">Support</span>
              <a
                href="mailto:figma@explified.com"
                className="text-right text-indigo-300 transition-colors hover:text-indigo-200"
              >
                figma@explified.com
              </a>
            </div>
          </div>
        </section>

        {/* CHANGELOG */}
        <section id="changelog" className="scroll-mt-28">
          <div className="mb-10">
            <p className="text-xs font-semibold uppercase tracking-[0.16em] text-indigo-300">
              Version history
            </p>
            <h2 className="mt-3 text-3xl font-bold leading-tight tracking-tight text-white sm:text-4xl">
              What's new
            </h2>
          </div>
          <div className="max-w-4xl border-l-2 border-[#262b34] pl-7">
            <div className="relative">
              <span className="absolute -left-[35px] top-1 h-3.5 w-3.5 rounded-full bg-indigo-400 ring-4 ring-[#0b0d10]" />
              <time className="text-sm font-semibold text-indigo-300">
                7 October 2026
              </time>
              <h3 className="mt-1 text-base font-bold text-white">Version 1</h3>
              <p className="mt-2 text-sm leading-relaxed text-slate-400">
                Initial release: search across Lucide, Phosphor, Tabler and
                Heroicons, multi-select insert, and customization of size,
                stroke, color and rotation.
              </p>
            </div>
          </div>
        </section>

        {/* BOTTOM CTA */}
        <section className="relative isolate overflow-hidden rounded-3xl border border-[#262b34] bg-[#13161b] px-6 py-14 text-center sm:px-10 sm:py-16">
          <div className="pointer-events-none absolute inset-0 -z-10 bg-[radial-gradient(ellipse_at_top,rgba(79,70,229,0.23),transparent_70%)]" />
          <p className="text-xs font-semibold uppercase tracking-[0.16em] text-indigo-300">
            Get started
          </p>
          <h2 className="mt-3 text-3xl font-bold leading-tight tracking-tight text-white sm:text-4xl">
            Stop switching tabs for icons.
          </h2>
          <p className="mx-auto mt-4 max-w-xl text-base leading-relaxed text-slate-400">
            Free to install from the Figma Community. Built and maintained by
            Explified.
          </p>
          <div className="mt-8 flex flex-wrap justify-center gap-3">
            <a
              href={FIGMA_PLUGIN_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 rounded-xl bg-blue-600 px-6 py-3.5 text-sm font-semibold text-white transition-colors hover:bg-blue-700"
            >
              Open in Figma
              <ArrowUpRight className="h-4 w-4" />
            </a>
            <a
              href="mailto:figma@explified.com"
              className="inline-flex items-center gap-2 rounded-xl border border-[#262b34] bg-white/[0.03] px-6 py-3.5 text-sm font-semibold text-slate-200 transition-colors hover:border-indigo-300/50 hover:bg-white/[0.06]"
            >
              Contact support
            </a>
          </div>
          <p className="mt-5 flex items-center justify-center gap-2 text-xs text-slate-500">
            <CheckCircle2 className="h-3.5 w-3.5 text-teal-300" />
            Works offline · No account required
          </p>
        </section>
      </div>
    </div>
  );
}
