/* eslint-disable no-unused-vars */
import {
  Check,
  Layers3,
  MapPin,
  Search,
  SlidersHorizontal,
} from "lucide-react";
const URL =
  "https://www.figma.com/community/plugin/1684238994908304286/maps-into-figma?q_id=a5de98d7-ddbe-4e40-ac18-f44ce4fcf3f7";
const cards = [
  [
    "Search any location",
    "Find a place by name, then pick the right match from the results.",
    Search,
  ],
  [
    "Style your map",
    "Choose from Minimal, Dark, Monochrome, Aerial and 3D map styles.",
    SlidersHorizontal,
  ],
  [
    "Editable layers",
    "Every path is a real vector node you can restyle in Figma.",
    Layers3,
  ],
  [
    "Preview first",
    "Check the framing and layers before anything is added to your file.",
    Check,
  ],
];
const list = (title, items) => (
  <article className="rounded-2xl border border-[#262b34] bg-[#1a1e25] p-7">
    <h3 className="mb-4 font-bold text-white">{title}</h3>
    <ul className="grid gap-3 text-sm text-[#9aa3b2]">
      {items.map((x) => (
        <li key={x}>✓ {x}</li>
      ))}
    </ul>
  </article>
);
export default function MapsIntoFigmaLanding() {
  return (
    <div className="min-h-screen overflow-hidden bg-[#0b0d10] pb-20 pt-24 text-[#e8ecf1]">
      <div className="pointer-events-none absolute -top-24 left-[-10%] h-[520px] w-[60%] rounded-full bg-teal-400/15 blur-[150px]" />
      <div className="relative mx-auto max-w-6xl px-5 sm:px-6">
        <section className="mb-14 grid items-center gap-12 pt-8 lg:grid-cols-2">
          <div>
            <span className="mb-6 inline-flex items-center gap-2 rounded-full border border-[#262b34] bg-[#13161b] px-3.5 py-1.5 text-xs text-[#9aa3b2]">
              <i className="h-2 w-2 rounded-full bg-teal-300" />
              Figma plugin · Visual assets
            </span>
            <h1 className="text-4xl font-extrabold leading-[1.04] tracking-tight sm:text-5xl lg:text-6xl">
              Turn any location into an{" "}
              <span className="bg-gradient-to-r from-teal-300 to-blue-400 bg-clip-text text-transparent">
                editable vector map.
              </span>
            </h1>
            <p className="mt-6 text-lg leading-relaxed text-[#9aa3b2]">
              Search a place, customize its style and detail, preview the
              result, and insert a clean, layered map straight into your Figma
              file.
            </p>
            <div className="mt-6 flex gap-5 text-sm text-[#9aa3b2]">
              <span>♡ 1 like</span>
              <span>👤 9 users</span>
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
                href="#workflow"
                className="rounded-xl border border-[#262b34] px-6 py-3.5 text-sm font-semibold"
              >
                See the steps
              </a>
            </div>
            <div className="mt-7 flex flex-wrap gap-2">
              {[
                "Editable vector layers",
                "Roads",
                "Buildings",
                "Water",
                "Parks",
              ].map((x) => (
                <span
                  key={x}
                  className="rounded-lg border border-[#262b34] bg-[#1a1e25] px-3 py-1.5 text-xs text-[#9aa3b2]"
                >
                  {x}
                </span>
              ))}
            </div>
          </div>
          <div className="overflow-hidden rounded-2xl border border-[#262b34] bg-[#13161b] shadow-[0_30px_80px_-20px_rgba(0,0,0,.7)]">
            <div className="flex justify-between border-b border-[#262b34] px-4 py-3 text-xs text-[#9aa3b2]">
              <b className="text-sm text-white">Maps into Figma</b>
              <span>Customize Map</span>
            </div>
            <div className="flex flex-wrap gap-2 border-b border-[#262b34] px-4 py-3 text-[11px] text-[#9aa3b2]">
              {[
                "1 Search Location",
                "2 Customize Map",
                "3 Preview",
                "4 Insert into Figma",
              ].map((x, i) => (
                <span
                  key={x}
                  className={`rounded-lg border px-2.5 py-1.5 ${i === 1 ? "border-teal-300/40 bg-teal-300/15 text-teal-300" : "border-transparent"}`}
                >
                  {x}
                </span>
              ))}
            </div>
            <div className="grid gap-4 p-4 sm:grid-cols-2">
              <div>
                <p className="mb-2 text-xs text-[#9aa3b2]">Location</p>
                <div className="rounded-lg border border-[#262b34] bg-[#1a1e25] p-2.5 text-xs">
                  Central Park, New York County
                </div>
                <p className="mb-2 mt-4 text-xs text-[#9aa3b2]">Map style</p>
                <div className="flex gap-2">
                  {[1, 2, 3, 4, 5].map((x) => (
                    <i
                      key={x}
                      className="h-7 w-9 rounded-md border border-[#262b34] bg-gradient-to-br from-slate-300 to-slate-600"
                    />
                  ))}
                </div>
                <p className="mb-2 mt-4 text-xs text-[#9aa3b2]">Detail level</p>
                <div className="flex justify-between rounded-lg border border-[#262b34] p-1 text-xs">
                  <span>Low</span>
                  <b className="rounded bg-teal-300/15 px-2 text-teal-300">
                    Medium
                  </b>
                  <span>High</span>
                </div>
              </div>
              <div>
                <p className="mb-2 text-xs text-[#9aa3b2]">Layers</p>
                {["Roads", "Buildings", "Water", "Boundaries"].map((x, i) => (
                  <div key={x} className="py-1.5 text-xs">
                    <i
                      className={`mr-2 inline-block h-2.5 w-2.5 rounded-sm ${i === 3 ? "bg-[#262b34]" : "bg-teal-300"}`}
                    />
                    {x}
                  </div>
                ))}
                <p className="mb-2 mt-2 text-xs text-[#9aa3b2]">Preview</p>
                <div className="flex h-24 items-center justify-center gap-1 rounded-lg bg-gradient-to-br from-teal-900 to-slate-600 text-xs">
                  <MapPin />
                  Central Park
                </div>
              </div>
            </div>
            <div className="flex justify-between gap-3 px-4 pb-4 text-xs text-[#9aa3b2]">
              <span>We'll show you the preview before adding it to Figma.</span>
              <b className="text-teal-300">Generate Preview →</b>
            </div>
          </div>
        </section>
        <Section
          title="Search, style and insert, without leaving Figma."
          description="Maps into Figma creates a clean, layered map from any location, with every path as a real vector you can restyle."
        >
          <div className="grid gap-5 sm:grid-cols-2 xl:grid-cols-4">
            {cards.map(([title, text, Icon]) => (
              <article
                key={title}
                className="rounded-2xl border border-[#262b34] bg-[#1a1e25] p-7"
              >
                <div className="mb-5 grid h-11 w-11 place-items-center rounded-xl bg-teal-300/15 text-teal-300">
                  <Icon />
                </div>
                <h3 className="mb-2 font-bold text-white">{title}</h3>
                <p className="text-sm text-[#9aa3b2]">{text}</p>
              </article>
            ))}
          </div>
        </Section>
        <Section
          title="Choose what goes on the map."
          description="Turn layers on or off before you generate the preview. Each layer lands in your file as its own set of editable shapes."
        >
          <div className="grid gap-5 md:grid-cols-3">
            {list("Roads and water", [
              "Roads, shown as editable paths",
              "Water bodies, such as lakes and rivers",
            ])}
            {list("Buildings and land use", [
              "Buildings as individual shapes",
              "Parks and land use as filled areas",
            ])}
            {list("Points and labels", [
              "Points of interest",
              "Boundaries, labels and a marker you can move",
            ])}
          </div>
        </Section>
        <Workflow />
        <Details />
        <CTA />
      </div>
    </div>
  );
}
function Section({ title, description, children }) {
  return (
    <section className="mx-auto max-w-6xl px-5 py-14 sm:px-6">
      <div className="mb-10 max-w-2xl">
        <p className="mb-3 text-xs font-bold uppercase tracking-[.16em] text-teal-300">
          {title.includes("Choose") ? "Layers" : "Features"}
        </p>
        <h2 className="text-3xl font-extrabold sm:text-4xl">{title}</h2>
        <p className="mt-4 text-[17px] text-[#9aa3b2]">{description}</p>
      </div>
      {children}
    </section>
  );
}
function Workflow() {
  return (
    <section id="workflow" className="mx-auto max-w-6xl px-5 py-14 sm:px-6">
      <p className="mb-3 text-xs font-bold uppercase tracking-[.16em] text-teal-300">
        How it works
      </p>
      <h2 className="text-3xl font-extrabold sm:text-4xl">
        From search to inserted map in four steps.
      </h2>
      <div className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
        {[
          ["Search location", "Type a place and select the match."],
          ["Customize map", "Pick a style, detail level, radius and layers."],
          ["Preview", "Generate a preview and check the framing."],
          [
            "Insert into Figma",
            "Add the map as a 1200 × 1200 frame on the current page.",
          ],
        ].map(([a, b], i) => (
          <article
            className="rounded-2xl border border-[#262b34] bg-[#1a1e25] p-6"
            key={a}
          >
            <span className="text-xs font-bold uppercase tracking-[.12em] text-teal-300">
              Step {i + 1}
            </span>
            <h3 className="mb-2 mt-3 font-bold">{a}</h3>
            <p className="text-sm text-[#9aa3b2]">{b}</p>
          </article>
        ))}
      </div>
    </section>
  );
}
function Details() {
  return (
    <section className="mx-auto grid max-w-6xl gap-10 px-5 py-14 sm:px-6 lg:grid-cols-2">
      <div>
        <p className="text-xs font-bold uppercase tracking-[.16em] text-teal-300">
          Plugin details
        </p>
        <h2 className="mt-3 text-3xl font-extrabold sm:text-4xl">
          Editable maps, ready for your designs.
        </h2>
        <p className="mt-5 text-[#9aa3b2]">
          Use the map as a visual asset in presentations, product pages or
          reports, then restyle its shapes to match your brand.
        </p>
      </div>
      <div className="overflow-hidden rounded-2xl border border-[#262b34] bg-[#1a1e25]">
        {[
          ["Plugin type", "Figma plugin"],
          ["Publisher", "Explified"],
          ["Category", "Visual assets"],
          ["Users", "9"],
          ["Map styles", "5"],
          ["Insert size", "1200 × 1200 px"],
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
  );
}
function CTA() {
  return (
    <section className="mx-auto max-w-6xl px-5 py-14 sm:px-6">
      <div className="rounded-3xl border border-[#262b34] bg-[#13161b] px-6 py-14 text-center">
        <p className="text-xs font-bold uppercase tracking-[.16em] text-teal-300">
          Get started
        </p>
        <h2 className="mt-3 text-3xl font-extrabold sm:text-4xl">
          Put any place on your canvas.
        </h2>
        <p className="mx-auto mt-4 max-w-xl text-[#9aa3b2]">
          Free to install from the Figma Community. Built and maintained by
          Explified.
        </p>
        <a
          href={URL}
          target="_blank"
          rel="noreferrer"
          className="mt-8 inline-block rounded-xl bg-blue-600 px-6 py-3.5 text-sm font-semibold"
        >
          Open in Figma
        </a>
      </div>
    </section>
  );
}
