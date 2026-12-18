import {
  Activity,
  ArrowRight,
  ArrowUpRight,
  Check,
  ClipboardCheck,
  Copy,
  Crosshair,
  Eye,
  ShieldCheck,
  Zap,
} from "lucide-react";

const FIGMA_PLUGIN_URL =
  "https://www.figma.com/community/plugin/1677024299449033121/interactions-clone?q_id=8cd0c613-f042-4d79-9e0e-4e5275ffa0d3";

const features = [
  {
    title: "Smart detection",
    description:
      "Automatically detect all interactions on your selected source.",
    icon: Copy,
    accent: "indigo",
  },
  {
    title: "Precise targeting",
    description: "Choose one or multiple targets to paste interactions to.",
    icon: Crosshair,
    accent: "violet",
  },
  {
    title: "Instant application",
    description: "Apply interactions to selected objects in one step.",
    icon: Zap,
    accent: "red",
  },
  {
    title: "Safe and reliable",
    description:
      "Check compatibility, preview changes and apply with confidence.",
    icon: ShieldCheck,
    accent: "green",
  },
];

const featureIconStyles = {
  indigo: { backgroundColor: "rgba(129, 140, 248, 0.16)", color: "#818cf8" },
  violet: { backgroundColor: "rgba(167, 139, 250, 0.14)", color: "#a78bfa" },
  red: { backgroundColor: "rgba(248, 113, 113, 0.14)", color: "#f87171" },
  green: { backgroundColor: "rgba(52, 211, 153, 0.14)", color: "#34d399" },
};

const supportedTypes = ["Frame", "Component", "Variant", "Instance"];

const capabilities = [
  {
    title: "Before you paste",
    icon: Eye,
    items: [
      "Review the source and its detected interactions",
      "Check target compatibility",
      "Preview a before-and-after comparison",
    ],
  },
  {
    title: "While it runs",
    icon: Activity,
    items: [
      "See live progress for each object",
      "Cancel bulk operations when needed",
    ],
  },
  {
    title: "After it finishes",
    icon: ClipboardCheck,
    items: [
      "A per-object success summary",
      "A clear record of what was updated",
    ],
  },
];

const workflow = [
  {
    title: "Source",
    description: "Select the object with interactions, then copy them.",
  },
  {
    title: "Targets",
    description: "Select one or more objects to receive the interactions.",
  },
  {
    title: "Paste",
    description: "Apply the interactions to the selected objects.",
  },
  {
    title: "Review",
    description: "Confirm the changes before anything is applied.",
  },
  {
    title: "Complete",
    description: "See which objects were updated, and open them in Figma.",
  },
];

const pluginDetails = [
  ["Plugin type", "Figma plugin"],
  ["Publisher", "Explified"],
  ["Users", "11"],
  ["Version", "1.0.0"],
  ["Last updated", "19 days ago"],
  ["Network access", "Restricted"],
  ["License", "Community Free Resource License"],
];

function SectionHeading({ eyebrow, title, description }) {
  return (
    <div className="mb-10 max-w-2xl">
      <p className="mb-3 text-xs font-semibold uppercase tracking-[0.16em] text-indigo-300">
        {eyebrow}
      </p>
      <h2 className="text-3xl font-bold leading-tight tracking-tight text-[#e8ecf1] sm:text-4xl">
        {title}
      </h2>
      {description ? (
        <p className="mt-4 text-base leading-relaxed text-[#9aa3b2] sm:text-[17px]">
          {description}
        </p>
      ) : null}
    </div>
  );
}

function CompatibleTarget({ name }) {
  return (
    <div className="flex items-center justify-between gap-3 rounded-[10px] border border-[#262b34] bg-[#1a1e25] px-3 py-2.5 text-[13px]">
      <span className="min-w-0 truncate text-[#e8ecf1]">{name}</span>
      <span className="inline-flex shrink-0 items-center gap-1 text-xs font-semibold text-[#34d399]">
        <Check className="h-3.5 w-3.5" /> Compatible
      </span>
    </div>
  );
}

function StatCard({ label, value, tone }) {
  const toneClass =
    tone === "good"
      ? "text-[#34d399]"
      : tone === "bad"
        ? "text-[#f87171]"
        : "text-[#e8ecf1]";

  return (
    <div className="rounded-[10px] border border-[#262b34] bg-[#1a1e25] px-3 py-3 text-center">
      <span className="block text-[11px] text-[#9aa3b2]">{label}</span>
      <strong className={`mt-0.5 block text-lg font-extrabold ${toneClass}`}>
        {value}
      </strong>
    </div>
  );
}

export default function InteractionsCloneLanding() {
  return (
    <div className="relative min-h-screen overflow-hidden bg-[#0b0d10] pb-20 pt-28 text-[#e8ecf1] selection:bg-indigo-400 selection:text-black">
      {/* Soft indigo and violet glow behind the hero */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-28 left-[-10%] h-[540px] w-[60%] rounded-full opacity-80 blur-[150px]"
        style={{
          background:
            "radial-gradient(ellipse at center, rgba(99,102,241,0.24), transparent 70%)",
        }}
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-20 right-[-10%] h-[500px] w-[48%] rounded-full opacity-70 blur-[150px]"
        style={{
          background:
            "radial-gradient(ellipse at center, rgba(167,139,250,0.14), transparent 70%)",
        }}
      />

      <div className="relative mx-auto max-w-6xl space-y-24 px-5 sm:px-6 lg:space-y-28">
        {/* HERO */}
        <section className="grid grid-cols-1 items-center gap-12 lg:grid-cols-2 lg:gap-14">
          <div className="min-w-0">
            <div className="mb-6 inline-flex items-center gap-2 rounded-full border border-[#262b34] bg-[#13161b] px-3.5 py-1.5 text-xs font-medium text-[#9aa3b2]">
              <span className="h-2 w-2 rounded-full bg-indigo-400 shadow-[0_0_10px_#818cf8]" />
              Figma plugin · Prototyping &amp; animation
            </div>

            <h1
              className="max-w-xl text-4xl font-extrabold tracking-tight text-white sm:text-5xl lg:text-6xl"
              style={{ lineHeight: 1.04, letterSpacing: "-0.03em" }}
            >
              <span className="block">Clone</span>
              <span className="block">interactions.</span>
              <span
                className="block w-fit"
                style={{
                  backgroundImage: "linear-gradient(90deg, #818cf8, #a78bfa)",
                  WebkitBackgroundClip: "text",
                  backgroundClip: "text",
                  color: "transparent",
                }}
              >
                Save hours.
              </span>
            </h1>
            <p
              className="mt-6 max-w-xl text-base leading-relaxed text-[#9aa3b2] sm:text-lg"
              style={{ maxWidth: 520 }}
            >
              Copy prototype interactions from one object and paste them to
              multiple Figma objects with confidence. Review what will change
              before anything is applied.
            </p>

            <div className="mt-6 flex flex-wrap gap-x-5 gap-y-2 text-sm text-[#9aa3b2]">
              <span>♡ 2 likes</span>
              <span>👤 11 users</span>
              <span>Built for Figma · v1.0.0</span>
            </div>

            <div className="mt-8 flex flex-wrap gap-3">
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
                href="#features"
                className="inline-flex items-center gap-2 rounded-xl border border-[#262b34] bg-[#13161b] px-6 py-3.5 text-sm font-semibold text-[#e8ecf1] transition-colors hover:border-indigo-300/50 hover:bg-[#1a1e25]"
              >
                See features
                <ArrowRight className="h-4 w-4" />
              </a>
            </div>

            <div className="mt-7 flex flex-wrap gap-2">
              {["Interactive", "Motion", "#animation", "#workflow"].map(
                (tag) => (
                  <span
                    key={tag}
                    className="rounded-lg border border-[#262b34] bg-[#1a1e25] px-3 py-1.5 text-xs font-semibold text-[#9aa3b2]"
                  >
                    {tag}
                  </span>
                ),
              )}
            </div>
          </div>

          {/* Workflow preview */}
          <div
            role="img"
            aria-label="Preview of the Interactions Clone workflow with source, targets and paste steps"
            className="min-w-0 overflow-hidden rounded-2xl border border-[#262b34] bg-[#13161b] shadow-[0_30px_80px_-20px_rgba(0,0,0,0.7)]"
          >
            <div className="flex flex-wrap items-center justify-between gap-2 border-b border-[#262b34] px-4 py-3 text-xs text-[#9aa3b2]">
              <span className="text-sm font-semibold text-white">
                Interactions Clone
              </span>
              <span>Copy &amp; Paste Prototype Interactions</span>
            </div>
            <div className="flex flex-wrap gap-2 border-b border-[#262b34] px-4 py-3 text-xs text-[#9aa3b2]">
              {[
                "1 Source",
                "2 Targets",
                "3 Paste",
                "4 Review",
                "5 Complete",
              ].map((step, index) => (
                <span
                  key={step}
                  className={`rounded-full border px-2.5 py-1 ${
                    index === 0
                      ? "border-indigo-400/50 bg-indigo-400/15 font-semibold text-indigo-300"
                      : "border-[#262b34]"
                  }`}
                >
                  {step}
                </span>
              ))}
            </div>
            <div className="grid gap-3 p-4">
              <div className="flex flex-wrap items-center gap-3 rounded-[10px] border border-[#262b34] bg-[#1a1e25] px-3 py-3 text-[13px]">
                <div className="min-w-0 flex-1">
                  <span className="block font-semibold text-[#e8ecf1]">
                    On Click
                  </span>
                  <span className="block text-[11px] text-[#9aa3b2]">
                    Navigate to Home
                  </span>
                </div>
                <ArrowRight className="h-4 w-4 shrink-0 text-[#9aa3b2]" />
                <div className="min-w-0 flex-1">
                  <span className="block font-semibold text-[#e8ecf1]">
                    Smart Animate
                  </span>
                  <span className="block text-[11px] text-[#9aa3b2]">
                    300ms · Ease Out
                  </span>
                </div>
              </div>

              <CompatibleTarget name="Login Button 2 · Instance" />
              <CompatibleTarget name="Login Button 3 · Instance" />
              <CompatibleTarget name="Primary CTA · Component" />

              <div className="grid grid-cols-3 gap-2">
                <StatCard label="Compatible" value="5" tone="good" />
                <StatCard label="Incompatible" value="0" tone="bad" />
                <StatCard label="Selected" value="5" />
              </div>

              <div className="rounded-lg bg-indigo-500 px-3 py-3 text-center text-[13px] font-semibold text-white">
                Paste to 5 Objects →
              </div>
            </div>
          </div>
        </section>

        {/* FEATURES */}
        <section id="features" className="scroll-mt-28">
          <SectionHeading
            eyebrow="Features"
            title="Copy once, apply everywhere, with confidence."
            description="Review the source and its interactions first. The plugin checks compatibility before it changes anything."
          />
          <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 xl:grid-cols-4">
            {features.map((feature) => {
              const Icon = feature.icon;
              return (
                <article
                  key={feature.title}
                  className="group flex h-full flex-col items-start rounded-2xl border border-[#262b34] bg-[#1a1e25] p-7 text-left transition-all duration-200 hover:-translate-y-1 hover:border-indigo-300/40"
                >
                  <div
                    className="mb-5 flex items-center justify-center"
                    style={{
                      width: 44,
                      height: 44,
                      borderRadius: 12,
                      ...featureIconStyles[feature.accent],
                    }}
                  >
                    <Icon style={{ width: 22, height: 22 }} />
                  </div>
                  <h3 className="mb-2 text-base font-bold text-white">
                    {feature.title}
                  </h3>
                  <p className="text-sm leading-relaxed text-[#9aa3b2]">
                    {feature.description}
                  </p>
                </article>
              );
            })}
          </div>
        </section>

        {/* SUPPORTED OBJECTS */}
        <section id="types" className="scroll-mt-28">
          <SectionHeading
            eyebrow="Supported objects"
            title="Frames, components, variants and instances."
            description="Works with nested instances too, so complex layouts can be updated in one pass."
          />
          <div className="flex flex-wrap gap-3">
            {supportedTypes.map((type) => (
              <span
                key={type}
                className="rounded-xl border border-[#262b34] bg-[#1a1e25] px-5 py-3 text-sm font-semibold text-[#e8ecf1]"
              >
                {type}
              </span>
            ))}
          </div>
        </section>

        {/* CAPABILITIES */}
        <section>
          <SectionHeading
            eyebrow="Capabilities"
            title="Full visibility over every change."
            description="Interactions Clone shows what will be applied, lets you cancel bulk operations, and summarizes what changed for each object."
          />
          <div className="grid grid-cols-1 gap-5 md:grid-cols-3">
            {capabilities.map((capability) => (
              <article
                key={capability.title}
                className="rounded-2xl border border-[#262b34] bg-[#1a1e25] p-7 text-left transition-colors hover:border-indigo-300/40"
              >
                <h3 className="mb-4 text-base font-bold text-white">
                  {capability.title}
                </h3>
                <ul className="grid gap-3">
                  {capability.items.map((item) => (
                    <li
                      key={item}
                      className="flex items-start gap-2.5 text-sm leading-relaxed text-[#9aa3b2]"
                    >
                      <span className="mt-[7px] h-1.5 w-1.5 shrink-0 rounded-full bg-indigo-400" />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </article>
            ))}
          </div>
        </section>

        {/* WORKFLOW */}
        <section id="workflow" className="scroll-mt-28">
          <SectionHeading
            eyebrow="How it works"
            title="From source to success in five steps."
          />
          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-5">
            {workflow.map((step, index) => (
              <article
                key={step.title}
                className="h-full rounded-2xl border border-[#262b34] bg-[#1a1e25] p-6 text-left transition-all duration-200 hover:-translate-y-1 hover:border-indigo-300/40"
              >
                <span className="mb-3 block text-xs font-bold uppercase tracking-[0.12em] text-violet-300">
                  Step {index + 1}
                </span>
                <h3 className="mb-2 text-base font-bold text-white">
                  {step.title}
                </h3>
                <p className="text-sm leading-relaxed text-[#9aa3b2]">
                  {step.description}
                </p>
              </article>
            ))}
          </div>
        </section>

        {/* PLUGIN DETAILS */}
        <section className="grid items-start gap-10 lg:grid-cols-2 lg:gap-14">
          <div className="lg:pt-4">
            <p className="mb-3 text-xs font-semibold uppercase tracking-[0.16em] text-indigo-300">
              Plugin details
            </p>
            <h2 className="text-3xl font-bold leading-tight tracking-tight text-[#e8ecf1] sm:text-4xl">
              Changes that are intentional, not silent.
            </h2>
            <p className="mt-5 max-w-xl text-base leading-relaxed text-[#9aa3b2]">
              Interactions Clone is built for designers who need reliable
              prototype updates across many objects, without relying on
              Figma&apos;s limited copy and paste workflow.
            </p>
          </div>

          <div className="overflow-hidden rounded-2xl border border-[#262b34] bg-[#1a1e25]">
            {pluginDetails.map(([label, value]) => (
              <div
                key={label}
                className="flex items-center justify-between gap-5 border-b border-[#262b34] px-5 py-4 text-sm last:border-b-0 sm:px-6"
              >
                <span className="text-[#9aa3b2]">{label}</span>
                <span className="text-right font-semibold text-[#e8ecf1]">
                  {value}
                </span>
              </div>
            ))}
            <div className="flex items-center justify-between gap-5 px-5 py-4 text-sm sm:px-6">
              <span className="text-[#9aa3b2]">Support</span>
              <a
                href="mailto:figma@explified.com"
                className="text-right font-semibold text-indigo-300 transition-colors hover:text-indigo-200"
              >
                figma@explified.com
              </a>
            </div>
          </div>
        </section>

        {/* BOTTOM CTA */}
        <section className="relative isolate overflow-hidden rounded-3xl border border-[#262b34] bg-[#13161b] px-6 py-14 text-center sm:px-10 sm:py-16">
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 -z-10"
            style={{
              background:
                "radial-gradient(ellipse 60% 80% at 50% 0%, rgba(99,102,241,0.24), transparent 70%)",
            }}
          />
          <p className="text-xs font-semibold uppercase tracking-[0.16em] text-indigo-300">
            Get started
          </p>
          <h2 className="mt-3 text-3xl font-bold leading-tight tracking-tight text-[#e8ecf1] sm:text-4xl">
            Stop re-creating prototype links by hand.
          </h2>
          <p className="mx-auto mt-4 max-w-xl text-base leading-relaxed text-[#9aa3b2]">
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
              className="inline-flex items-center gap-2 rounded-xl border border-[#262b34] bg-[#1a1e25] px-6 py-3.5 text-sm font-semibold text-[#e8ecf1] transition-colors hover:border-indigo-300/50"
            >
              Contact support
            </a>
          </div>
        </section>
      </div>
    </div>
  );
}
