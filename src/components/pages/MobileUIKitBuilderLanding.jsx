/* eslint-disable no-unused-vars */
import { LayoutGrid, Palette, Smartphone } from "lucide-react";
const URL =
  "https://www.figma.com/community/plugin/1677378717169405068/mobile-ui-kit-builder?q_id=a5de98d7-ddbe-4e40-ac18-f44ce4fcf3f7";
const featureData = [
  [
    "Curated patterns",
    "Mobile patterns across Navigation, Auth, User Profile, E-Commerce, Utility and Feedback.",
    Smartphone,
  ],
  [
    "Flow Studio",
    "Assemble and reorder complete multi-screen journeys, such as an e-commerce or onboarding flow.",
    LayoutGrid,
  ],
  [
    "Global style",
    "Switch between Modern, Minimal and iOS styles, set corner radius, and apply your brand colors.",
    Palette,
  ],
  [
    "Native auto-layout",
    "Generated screens use native Figma auto-layout, scalable typography and component-ready structures.",
    LayoutGrid,
  ],
];
const patterns = [
  "Bottom Nav",
  "App Bar",
  "Top Nav",
  "Tab Bar",
  "Side Drawer",
  "Breadcrumbs",
  "Segmented Control",
  "Floating Dock",
  "Nested Tabs",
  "Stepper Flow",
  "Search Header",
  "Bottom Sheet",
];
function Section({ kicker, title, description, children }) {
  return (
    <section className="mx-auto max-w-6xl px-5 py-14 sm:px-6">
      <div className="mb-10 max-w-2xl">
        <p className="mb-3 text-xs font-bold uppercase tracking-[.16em] text-pink-300">
          {kicker}
        </p>
        <h2 className="text-3xl font-extrabold sm:text-4xl">{title}</h2>
        {description && (
          <p className="mt-4 text-[17px] text-[#9aa3b2]">{description}</p>
        )}
      </div>
      {children}
    </section>
  );
}
export default function MobileUIKitBuilderLanding() {
  return (
    <div className="min-h-screen overflow-hidden bg-[#0b0d10] pb-20 pt-24 text-[#e8ecf1]">
      <div className="pointer-events-none absolute -top-24 left-[-10%] h-[520px] w-[60%] rounded-full bg-pink-400/15 blur-[150px]" />
      <div className="relative mx-auto max-w-6xl px-5 sm:px-6">
        <section className="mb-14 grid items-center gap-12 pt-8 lg:grid-cols-2">
          <div>
            <span className="mb-6 inline-flex items-center gap-2 rounded-full border border-[#262b34] bg-[#13161b] px-3.5 py-1.5 text-xs text-[#9aa3b2]">
              <i className="h-2 w-2 rounded-full bg-pink-300" />
              Figma plugin · UI kits
            </span>
            <h1 className="text-4xl font-extrabold leading-[1.04] tracking-tight sm:text-5xl lg:text-6xl">
              Build mobile UI{" "}
              <span className="bg-gradient-to-r from-pink-300 to-purple-400 bg-clip-text text-transparent">
                in minutes.
              </span>
            </h1>
            <p className="mt-6 text-lg leading-relaxed text-[#9aa3b2]">
              Instantly compose, customize and generate production-ready mobile
              screens and complete multi-step user flows directly onto your
              Figma canvas.
            </p>
            <div className="mt-6 flex flex-wrap gap-5 text-sm text-[#9aa3b2]">
              <span>♡ 3 likes</span>
              <span>👤 111 users</span>
              <span>Works in Figma & FigJam</span>
            </div>
            <div className="mt-8 flex gap-3">
              <a
                href={URL}
                target="_blank"
                rel="noreferrer"
                className="rounded-xl bg-blue-600 px-6 py-3.5 text-sm font-semibold"
              >
                Open in Figma
              </a>
              <a
                href="#features"
                className="rounded-xl border border-[#262b34] px-6 py-3.5 text-sm font-semibold"
              >
                See features
              </a>
            </div>
            <div className="mt-7 flex flex-wrap gap-2">
              {["#mobile", "#mobile design", "#ui design", "#ui kit"].map(
                (x) => (
                  <span
                    key={x}
                    className="rounded-lg border border-[#262b34] bg-[#1a1e25] px-3 py-1.5 text-xs text-[#9aa3b2]"
                  >
                    {x}
                  </span>
                ),
              )}
            </div>
          </div>
          <div className="overflow-hidden rounded-2xl border border-[#262b34] bg-[#13161b] shadow-[0_30px_80px_-20px_rgba(0,0,0,.7)]">
            <div className="flex justify-between border-b border-[#262b34] px-4 py-3 text-xs text-[#9aa3b2]">
              <b className="text-sm text-white">Mobile UI Kit Builder</b>
              <span>Live preview · iPhone 14</span>
            </div>
            <div className="flex items-end justify-center gap-3 p-6">
              {[
                ["Hi, John", false],
                ["Summer Sale", true],
                ["Sign in", false],
              ].map(([title, big]) => (
                <div
                  key={title}
                  className={`relative h-[214px] w-[100px] rounded-[20px] border-4 border-slate-700 bg-slate-50 p-2 text-slate-700 shadow-xl ${big ? "h-[244px] w-[116px]" : ""}`}
                >
                  <i className="mx-auto mb-4 block h-1 w-8 rounded bg-slate-300" />
                  <b className="text-[11px]">{title}</b>
                  <div className="my-3 h-2 rounded bg-slate-200" />
                  <div className="my-2 h-10 rounded-lg bg-gradient-to-br from-pink-400 to-purple-400" />
                  <div className="my-2 h-2 rounded bg-slate-200" />
                  <div className="my-2 h-10 rounded-lg bg-slate-200" />
                  <div className="absolute bottom-2 left-3 right-3 flex justify-around">
                    <i className="h-2 w-2 rounded-full bg-pink-400" />
                    <i className="h-2 w-2 rounded-full bg-slate-300" />
                    <i className="h-2 w-2 rounded-full bg-slate-300" />
                  </div>
                </div>
              ))}
            </div>
            <div className="flex justify-between gap-3 p-4 text-xs text-[#9aa3b2]">
              <span>Customize colors and corner radius before you insert.</span>
              <b className="text-pink-300">Insert to Figma →</b>
            </div>
          </div>
        </section>
        <Section
          kicker="Features"
          title="Screens and flows, ready for your canvas."
          description="Pick a pattern, style it to your brand, preview it on a phone frame, then insert it or build a whole flow in one step."
        >
          <div
            id="features"
            className="grid gap-5 sm:grid-cols-2 xl:grid-cols-4"
          >
            {featureData.map(([title, text, Icon]) => (
              <article
                key={title}
                className="rounded-2xl border border-[#262b34] bg-[#1a1e25] p-7"
              >
                <div className="mb-5 grid h-11 w-11 place-items-center rounded-xl bg-pink-300/15 text-pink-300">
                  <Icon />
                </div>
                <h3 className="mb-2 font-bold text-white">{title}</h3>
                <p className="text-sm text-[#9aa3b2]">{text}</p>
              </article>
            ))}
          </div>
        </Section>
        <Section
          kicker="Patterns"
          title="Navigation, forms, lists and more."
          description="Browse by category or search, then drop the pattern you need into your file."
        >
          <div className="flex flex-wrap gap-3">
            {patterns.map((x) => (
              <span
                className="rounded-lg border border-[#262b34] bg-[#1a1e25] px-4 py-3 text-sm font-semibold text-[#9aa3b2]"
                key={x}
              >
                {x}
              </span>
            ))}
          </div>
        </Section>
        <Section
          kicker="Preview & customize"
          title="See it on a phone before it lands."
          description="Preview each screen in an iPhone 14 or Android frame, then adjust the style before you insert anything."
        >
          <div className="grid gap-5 md:grid-cols-3">
            {[
              [
                "Live preview",
                [
                  "iPhone 14 or Android frame",
                  "Interactive screens before you insert",
                ],
              ],
              [
                "Style and radius",
                [
                  "Modern, Minimal or iOS styles",
                  "Rounded, Pill or Square corners",
                ],
              ],
              [
                "Brand colors",
                ["Primary, background and text colors", "Light or dark theme"],
              ],
            ].map(([title, items]) => (
              <article
                className="rounded-2xl border border-[#262b34] bg-[#1a1e25] p-7"
                key={title}
              >
                <h3 className="mb-4 font-bold">{title}</h3>
                <ul className="grid gap-3 text-sm text-[#9aa3b2]">
                  {items.map((x) => (
                    <li key={x}>✓ {x}</li>
                  ))}
                </ul>
              </article>
            ))}
          </div>
        </Section>
        <section id="workflow" className="mx-auto max-w-6xl px-5 py-14 sm:px-6">
          <p className="mb-3 text-xs font-bold uppercase tracking-[.16em] text-pink-300">
            How to use
          </p>
          <h2 className="text-3xl font-extrabold sm:text-4xl">
            Pick, customize, preview, insert.
          </h2>
          <div className="mt-10 grid gap-5 md:grid-cols-3">
            {[
              [
                "Pick a pattern",
                "Choose a category or search through the mobile patterns.",
              ],
              [
                "Customize",
                "Set colors, style and corner radius to match your brand.",
              ],
              [
                "Preview and insert",
                "Click Insert to Figma for one screen, or use Flow Studio to generate a multi-screen flow.",
              ],
            ].map(([a, b], i) => (
              <article
                className="rounded-2xl border border-[#262b34] bg-[#1a1e25] p-6"
                key={a}
              >
                <span className="text-xs font-bold uppercase tracking-[.12em] text-pink-300">
                  Step {i + 1}
                </span>
                <h3 className="mb-2 mt-3 font-bold">{a}</h3>
                <p className="text-sm text-[#9aa3b2]">{b}</p>
              </article>
            ))}
          </div>
        </section>
        <section className="mx-auto grid max-w-6xl gap-10 px-5 py-14 sm:px-6 lg:grid-cols-2">
          <div>
            <p className="text-xs font-bold uppercase tracking-[.16em] text-pink-300">
              Plugin details
            </p>
            <h2 className="mt-3 text-3xl font-extrabold sm:text-4xl">
              Built for Figma and FigJam.
            </h2>
            <p className="mt-5 text-[#9aa3b2]">
              The plugin works without a network connection, and your files stay
              in Figma. Use it for mobile prototypes, client presentations or
              design systems.
            </p>
          </div>
          <div className="overflow-hidden rounded-2xl border border-[#262b34] bg-[#1a1e25]">
            {[
              ["Plugin type", "Figma plugin"],
              ["Works in", "Figma, FigJam"],
              ["Publisher", "Explified"],
              ["Users", "111"],
              ["Category", "Libraries · UI kits"],
              ["Network access", "None"],
              ["Last updated", "2 months ago"],
              ["License", "Community Free Resource License"],
              ["Support", "figma@explified.com"],
            ].map(([a, b]) => (
              <div
                className="flex justify-between border-b border-[#262b34] px-5 py-4 text-sm last:border-0"
                key={a}
              >
                <span className="text-[#9aa3b2]">{a}</span>
                <b>{b}</b>
              </div>
            ))}
          </div>
        </section>
        <section className="mx-auto max-w-6xl px-5 py-14 sm:px-6">
          <div className="rounded-3xl border border-[#262b34] bg-[#13161b] px-6 py-14 text-center">
            <p className="text-xs font-bold uppercase tracking-[.16em] text-pink-300">
              Get started
            </p>
            <h2 className="mt-3 text-3xl font-extrabold sm:text-4xl">
              Ship your mobile flows faster.
            </h2>
            <p className="mx-auto mt-4 max-w-xl text-[#9aa3b2]">
              Free to install from the Figma Community. Built and maintained by
              Explified.
            </p>
            <div className="mt-8 flex justify-center gap-3">
              <a
                href={URL}
                target="_blank"
                rel="noreferrer"
                className="rounded-xl bg-blue-600 px-6 py-3.5 text-sm font-semibold"
              >
                Open in Figma
              </a>
              <a
                href="mailto:figma@explified.com"
                className="rounded-xl border border-[#262b34] px-6 py-3.5 text-sm font-semibold"
              >
                Contact support
              </a>
            </div>
          </div>
        </section>
      </div>
    </div>
  );
}
