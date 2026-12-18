/* eslint-disable no-unused-vars */
import { BarChart3, FileDown, Link2, Settings2 } from "lucide-react";

const URL =
  "https://www.figma.com/community/plugin/1671566770068030617/link-to-document?q_id=a5de98d7-ddbe-4e40-ac18-f44ce4fcf3f7";
const cards = [
  [
    "Quick documentation links",
    "Add links to Notion, Google Docs, videos, images, Figma files and any URL.",
    Link2,
  ],
  [
    "Track coverage",
    "See how many components are documented, and which ones are still missing docs.",
    BarChart3,
  ],
  [
    "Easy settings",
    "Choose your documentation base, theme, language and behavior options.",
    Settings2,
  ],
  [
    "Export and share reports",
    "Export a CSV or PDF report of documentation status, with component names and links.",
    FileDown,
  ],
];
const details = [
  ["Plugin type", "Figma plugin"],
  ["Works in", "Figma"],
  ["Publisher", "Explified"],
  ["Resource types", "URL, Doc, Video, Image, Figma File"],
  ["Export formats", "CSV, PDF"],
  ["Last updated", "15 days ago"],
  ["Network access", "Restricted"],
  ["License", "Community Free Resource License"],
];
function Section({ title, description, children }) {
  return (
    <section className="mx-auto max-w-6xl px-5 py-14 sm:px-6">
      <div className="mb-10 max-w-2xl">
        <p className="mb-3 text-xs font-bold uppercase tracking-[.16em] text-indigo-300">
          {title === "Keep documentation close to the design."
            ? "Features"
            : title === "See what's documented, and what isn't."
              ? "Dashboard"
              : "How it works"}
        </p>
        <h2 className="text-3xl font-extrabold tracking-tight text-[#e8ecf1] sm:text-4xl">
          {title}
        </h2>
        <p className="mt-4 text-[17px] leading-relaxed text-[#9aa3b2]">
          {description}
        </p>
      </div>
      {children}
    </section>
  );
}
const ListCard = ({ title, items }) => (
  <article className="rounded-2xl border border-[#262b34] bg-[#1a1e25] p-7">
    <h3 className="mb-4 text-base font-bold text-white">{title}</h3>
    <ul className="grid gap-3 text-sm leading-relaxed text-[#9aa3b2]">
      {items.map((item) => (
        <li key={item}>✓ {item}</li>
      ))}
    </ul>
  </article>
);
export default function LinkToDocumentLanding() {
  return (
    <div className="min-h-screen overflow-hidden bg-[#0b0d10] pb-20 pt-24 text-[#e8ecf1]">
      <div className="pointer-events-none absolute -top-24 left-[-10%] h-[520px] w-[60%] rounded-full bg-indigo-500/20 blur-[150px]" />
      <div className="relative mx-auto max-w-6xl px-5 sm:px-6">
          <section className="mb-14 grid items-center gap-12 pt-8 lg:grid-cols-2">
          <div>
            <span className="mb-6 inline-flex items-center gap-2 rounded-full border border-[#262b34] bg-[#13161b] px-3.5 py-1.5 text-xs text-[#9aa3b2]">
              <i className="h-2 w-2 rounded-full bg-indigo-400 shadow-[0_0_10px_#818cf8]" />
              Figma plugin · Design tools
            </span>
            <h1 className="max-w-xl text-4xl font-extrabold leading-[1.04] tracking-tight text-white sm:text-5xl lg:text-6xl">
              Link to{" "}
              <span className="bg-gradient-to-r from-indigo-400 to-emerald-400 bg-clip-text text-transparent">
                document.
              </span>
            </h1>
            <p className="mt-6 max-w-xl text-lg leading-relaxed text-[#9aa3b2]">
              Connect your components with the documentation they need. Add
              links, track coverage, and find missing docs, all without leaving
              Figma.
            </p>
            <div className="mt-6 flex flex-wrap gap-5 text-sm text-[#9aa3b2]">
              <span>♡ 1 like</span>
              <span>👤 3 users</span>
              <span>Updated 15 days ago</span>
            </div>
            <div className="mt-8 flex flex-wrap gap-3">
              <a
                href={URL}
                target="_blank"
                rel="noreferrer"
                className="rounded-xl bg-blue-600 px-6 py-3.5 text-sm font-semibold text-white"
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
              {[
                "#documentation",
                "#link",
                "#productivity",
                "#resource",
                "#workflow",
              ].map((x) => (
                <span
                  key={x}
                  className="rounded-lg border border-[#262b34] bg-[#1a1e25] px-3 py-1.5 text-xs font-semibold text-[#9aa3b2]"
                >
                  {x}
                </span>
              ))}
            </div>
          </div>
          <div className="overflow-hidden rounded-2xl border border-[#262b34] bg-[#13161b] shadow-[0_30px_80px_-20px_rgba(0,0,0,.7)]">
            <div className="flex justify-between border-b border-[#262b34] px-4 py-3 text-xs text-[#9aa3b2]">
              <b className="text-sm text-white">Link to document</b>
              <span>Workspace Dashboard</span>
            </div>
            <div className="grid grid-cols-4 gap-2 p-4">
              {[
                ["Components", "2"],
                ["Documented", "0"],
                ["Missing", "2"],
                ["Coverage", "0%"],
              ].map(([x, y]) => (
                <div
                  key={x}
                  className="rounded-[10px] border border-[#262b34] bg-[#1a1e25] p-3"
                >
                  <span className="block text-[11px] text-[#9aa3b2]">{x}</span>
                  <b className="text-xl">{y}</b>
                </div>
              ))}
            </div>
            <div className="px-4 pb-2 text-[13px] font-bold">
              Missing Documentation (2){" "}
              <span className="float-right text-xs text-indigo-300">
                View all
              </span>
            </div>
            {["Frame 1", "Frame 2"].map((x) => (
              <div
                key={x}
                className="mx-4 mb-2 flex justify-between rounded-[10px] border border-[#262b34] bg-[#1a1e25] p-3 text-[13px]"
              >
                {x}
                <span className="rounded-full bg-amber-500/15 px-2 py-1 text-[11px] font-bold text-amber-400">
                  Missing docs
                </span>
              </div>
            ))}
            <p className="p-4 text-xs text-[#9aa3b2]">
              Components without documentation appear here, with a jump-to link
              for each.
            </p>
          </div>
        </section>
        <Section
          title="Keep documentation close to the design."
          description="Designers and developers can reach the right guidelines, references and resources without switching to a browser."
        >
          <div className="grid gap-5 sm:grid-cols-2 xl:grid-cols-4">
            {cards.map(([title, text, Icon]) => (
              <article
                key={title}
                className="rounded-2xl border border-[#262b34] bg-[#1a1e25] p-7"
              >
                <div className="mb-5 grid h-11 w-11 place-items-center rounded-xl bg-indigo-400/15 text-indigo-300">
                  <Icon />
                </div>
                <h3 className="mb-2 font-bold text-white">{title}</h3>
                <p className="text-sm leading-relaxed text-[#9aa3b2]">{text}</p>
              </article>
            ))}
          </div>
        </Section>
        <Section
          title="See what's documented, and what isn't."
          description="The workspace dashboard updates as you add components. Search for any component and jump straight to it."
        >
          <div className="grid gap-5 md:grid-cols-3">
            <ListCard
              title="Overview"
              items={[
                "Total components in the file",
                "Documented and missing counts",
                "Documentation coverage percentage",
              ]}
            />
            <ListCard
              title="Missing documentation"
              items={[
                "List of components without any documentation",
                "Jump-to links for each component",
              ]}
            />
            <ListCard
              title="Search and jump"
              items={[
                "Search by component name",
                "Open the component on the canvas in one click",
              ]}
            />
          </div>
        </Section>
        <Section title="From component to documented in four steps.">
          <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {[
              ["Select a component", "Select a component in your Figma file."],
              [
                "Add a documentation link",
                "Choose the resource type and paste the URL, title and description.",
              ],
              ["Save the resource", "Add a category and an icon, then save."],
              [
                "Resource added",
                "The link is attached to the component and visible in the plugin.",
              ],
            ].map(([title, text], i) => (
              <article
                key={title}
                className="rounded-2xl border border-[#262b34] bg-[#1a1e25] p-6"
              >
                <span className="mb-3 block text-xs font-bold uppercase tracking-[.12em] text-emerald-300">
                  Step {i + 1}
                </span>
                <h3 className="mb-2 font-bold text-white">{title}</h3>
                <p className="text-sm text-[#9aa3b2]">{text}</p>
              </article>
            ))}
          </div>
        </Section>
        <section className="grid gap-10 py-14 lg:grid-cols-2">
          <div>
            <p className="text-xs font-bold uppercase tracking-[.16em] text-indigo-300">
              Plugin details
            </p>
            <h2 className="mt-3 text-3xl font-extrabold sm:text-4xl">
              Documentation that stays in sync.
            </h2>
            <p className="mt-5 text-[#9aa3b2]">
              Link to document helps designers and developers find the right
              references while they work in Figma. It also keeps track of
              components that still need documentation.
            </p>
          </div>
          <div className="overflow-hidden rounded-2xl border border-[#262b34] bg-[#1a1e25]">
            {details.map(([x, y]) => (
              <div
                className="flex justify-between gap-4 border-b border-[#262b34] px-5 py-4 text-sm last:border-0"
                key={x}
              >
                <span className="text-[#9aa3b2]">{x}</span>
                <b className="text-right">{y}</b>
              </div>
            ))}
          </div>
        </section>
        <section className="rounded-3xl border border-[#262b34] bg-[#13161b] px-6 py-14 text-center">
          <p className="text-xs font-bold uppercase tracking-[.16em] text-indigo-300">
            Get started
          </p>
          <h2 className="mt-3 text-3xl font-extrabold sm:text-4xl">
            Stop hunting for documentation.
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
        </section>
      </div>
    </div>
  );
}
