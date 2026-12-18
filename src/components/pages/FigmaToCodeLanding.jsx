import React from "react";
import { ArrowUpRight, Braces, Check, Code2, Layers3, ShieldCheck, Sparkles } from "lucide-react";

const PLUGIN_URL = "https://www.figma.com/community/plugin/1625540435751079730/figma-to-code-transform-designs-into-production-ready-code-instantly";

const features = [
  { icon: Code2, tone: "violet", title: "Multi-framework export", text: "Generate React, Next.js, Vue 3, or clean HTML5 from the same frame." },
  { icon: Braces, tone: "teal", title: "Flexible styling", text: "Choose Tailwind CSS, CSS Modules, or vanilla CSS to fit your stack." },
  { icon: Layers3, tone: "blue", title: "Component libraries", text: "Map output to shadcn/ui, Material UI, Ant Design, and more." },
  { icon: ShieldCheck, tone: "teal", title: "Quality built in", text: "Get semantic markup and accessibility checks with every export." },
];

const codeLines = [
  <><span className="text-violet-300">export default function</span> <span className="text-teal-300">Card</span>() {'{'}</>,
  <>  <span className="text-violet-300">return</span> (</>,
  <>    <span className="text-slate-500">{'{/* generated from your Figma frame */}'}</span></>,
  <>    &lt;<span className="text-teal-300">section</span> <span className="text-fuchsia-300">className</span>=<span className="text-amber-200">"rounded-2xl p-6 bg-white shadow"</span>&gt;</>,
  <>      &lt;<span className="text-teal-300">h3</span> <span className="text-fuchsia-300">className</span>=<span className="text-amber-200">"text-lg font-semibold"</span>&gt;Expert Doctors&lt;/<span className="text-teal-300">h3</span>&gt;</>,
  <>      &lt;<span className="text-teal-300">p</span> <span className="text-fuchsia-300">className</span>=<span className="text-amber-200">"text-sm text-gray-500"</span>&gt;Consult with top specialists.&lt;/<span className="text-teal-300">p</span>&gt;</>,
  <>    &lt;/<span className="text-teal-300">section</span>&gt;</>,
  <>  );</>,
  <>{'}'}</>,
];

export default function FigmaToCodeLanding() {
  return (
    <div className="relative overflow-hidden bg-[#0b0d10] text-[#e8ecf1] [--muted:#9aa3b2] [--line:#262b34]">
      <div aria-hidden="true" className="pointer-events-none absolute inset-x-0 top-0 h-[650px] bg-[radial-gradient(ellipse_at_18%_12%,rgba(139,92,246,.19),transparent_45%),radial-gradient(ellipse_at_84%_8%,rgba(45,212,191,.14),transparent_42%)]" />
      <div className="relative mx-auto max-w-[1120px] px-5 sm:px-8">
        <section className="grid min-h-[650px] items-center gap-12 pb-20 pt-32 sm:pt-36 lg:grid-cols-[.95fr_1.05fr] lg:gap-14">
          <div>
            <div className="mb-6 inline-flex items-center gap-2 rounded-full border border-[#262b34] bg-[#13161b] px-3 py-1.5 text-xs font-medium text-slate-300"><span className="h-2 w-2 rounded-full bg-violet-400 shadow-[0_0_12px_#8b5cf6]" /> Figma plugin · For Figma &amp; FigJam</div>
            <h1 className="max-w-xl text-4xl font-extrabold leading-[1.06] tracking-[-.04em] sm:text-5xl lg:text-[60px]">Figma to Code <span className="bg-gradient-to-r from-violet-400 to-teal-300 bg-clip-text text-transparent">— production-ready</span></h1>
            <p className="mt-6 max-w-xl text-base leading-7 text-[var(--muted)] sm:text-lg">Turn your Figma frames and components into production-ready frontend code in seconds. Clean, responsive, semantic code, ready to drop into your codebase.</p>
            <div className="mt-5 flex flex-wrap gap-x-5 gap-y-2 text-sm text-[var(--muted)]"><span>♡ 1 like</span><span>♙ 202 users</span><span>Updated recently</span></div>
            <div className="mt-8 flex flex-wrap gap-3">
              <a href={PLUGIN_URL} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-2 rounded-xl bg-blue-500 px-5 py-3.5 text-sm font-semibold text-white transition hover:-translate-y-0.5 hover:bg-blue-600">Open in Figma <ArrowUpRight size={17} /></a>
              <a href="#figma-code-features" className="rounded-xl border border-[#303641] px-5 py-3.5 text-sm font-semibold transition hover:border-teal-300">See features</a>
            </div>
            <div className="mt-6 flex flex-wrap gap-2">{["React", "Next.js", "Vue 3", "HTML & CSS", "Tailwind"].map((item) => <span key={item} className="rounded-lg border border-[#262b34] bg-[#1a1e25] px-2.5 py-1 text-xs font-semibold text-slate-300">{item}</span>)}</div>
          </div>

          <div role="img" aria-label="Preview of React code generated from a Figma frame" className="overflow-hidden rounded-2xl border border-[#262b34] bg-[#13161b] shadow-[0_30px_80px_-20px_rgba(0,0,0,.75)]">
            <div className="flex items-center justify-between border-b border-[#262b34] px-4 py-3 text-xs text-slate-400"><div className="flex gap-1.5"><i className="h-2.5 w-2.5 rounded-full bg-[#ff6b6b]"/><i className="h-2.5 w-2.5 rounded-full bg-[#f5bd4f]"/><i className="h-2.5 w-2.5 rounded-full bg-[#51c878]"/></div><b className="font-semibold text-slate-200">Card.tsx</b><span>React + TypeScript</span></div>
            <pre className="overflow-x-auto px-4 py-6 text-[11px] leading-7 sm:px-6 sm:text-[13px]"><code>{codeLines.map((line, index) => <div key={index}>{line}</div>)}</code></pre>
            <div className="flex items-center gap-3 border-t border-[#262b34] px-5 py-4 text-xs text-slate-400"><span className="grid h-10 w-10 place-items-center rounded-full border-[3px] border-teal-300 font-bold text-teal-300">91</span><span><b className="text-slate-200">Good quality</b><br/>Fidelity, responsiveness, and accessibility checked</span><Sparkles className="ml-auto text-violet-300" size={18}/></div>
          </div>
        </section>

        <section id="figma-code-features" className="scroll-mt-24 pb-20 pt-2 sm:pb-24">
          <div className="mb-10 max-w-2xl"><p className="text-xs font-bold uppercase tracking-[.16em] text-violet-300">Features</p><h2 className="mt-3 text-3xl font-extrabold leading-tight tracking-tight sm:text-4xl">Clean components, not messy inline styles.</h2><p className="mt-4 text-base leading-7 text-[var(--muted)]">Translate designs into clean, responsive, semantic code tailored for modern frontend development. No bloated code, ready to drop into your codebase.</p></div>
          <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">{features.map(({ icon: Icon, tone, title, text }) => <article key={title} className="group rounded-2xl border border-[#262b34] bg-[#1a1e25] p-6 transition duration-200 hover:-translate-y-1 hover:border-violet-400/50"><div className={`mb-5 grid h-11 w-11 place-items-center rounded-xl ${tone === "teal" ? "bg-teal-300/10 text-teal-300" : tone === "blue" ? "bg-blue-400/10 text-blue-400" : "bg-violet-400/10 text-violet-300"}`}><Icon size={21}/></div><h3 className="text-base font-bold">{title}</h3><p className="mt-2 text-sm leading-6 text-[var(--muted)]">{text}</p></article>)}</div>
        </section>

        <section id="figma-code-frameworks" className="pb-20 sm:pb-24">
          <div className="mb-10 max-w-2xl"><p className="text-xs font-bold uppercase tracking-[.16em] text-violet-300">Frameworks</p><h2 className="mt-3 text-3xl font-extrabold tracking-tight sm:text-4xl">Export to the stack you already use.</h2></div>
          <div className="grid gap-4 md:grid-cols-3">{[{name:"React", detail:["TypeScript and JSX", "Next.js App Router, SSR-friendly"]},{name:"Vue 3",detail:["Composition API", "<script setup> output"]},{name:"HTML & CSS",detail:["Clean HTML5 markup", "Tailwind or vanilla CSS"]}].map(({name,detail})=><article key={name} className="rounded-2xl border border-[#262b34] bg-[#1a1e25] p-6"><h3 className="text-lg font-bold">{name}</h3><ul className="mt-4 space-y-3 text-sm text-[var(--muted)]">{detail.map(item=><li key={item} className="flex gap-2"><Check size={16} className="shrink-0 text-violet-300"/>{item}</li>)}</ul></article>)}</div>
        </section>

        <section id="figma-code-workflow" className="pb-20 sm:pb-24">
          <div className="mb-10 max-w-2xl"><p className="text-xs font-bold uppercase tracking-[.16em] text-violet-300">Workflow</p><h2 className="mt-3 text-3xl font-extrabold tracking-tight sm:text-4xl">From Figma frame to GitHub in three steps.</h2></div>
          <div className="grid gap-4 md:grid-cols-3">{[{n:"Step 1",title:"Generate code",text:"Select a Figma frame and generate code for your chosen framework and styling."},{n:"Step 2",title:"Check quality",text:"Review the quality score and the list of issues, then apply one-click fixes."},{n:"Step 3",title:"Fix & push",text:"Connect your GitHub repository and push generated components straight into your project."}].map(({n,title,text})=><article key={n} className="rounded-2xl border border-[#262b34] bg-[#1a1e25] p-6"><span className="text-xs font-bold uppercase tracking-widest text-teal-300">{n}</span><h3 className="mt-3 text-lg font-bold">{title}</h3><p className="mt-2 text-sm leading-6 text-[var(--muted)]">{text}</p></article>)}</div>
        </section>

        <section className="pb-20 sm:pb-24"><div className="grid items-start gap-10 md:grid-cols-2 md:gap-14"><div><p className="text-xs font-bold uppercase tracking-[.16em] text-violet-300">Plugin details</p><h2 className="mt-3 text-3xl font-extrabold tracking-tight">Built for designers and developers.</h2><p className="mt-4 text-base leading-7 text-[var(--muted)]">Works in Figma and FigJam. Generate production-ready code and connect to GitHub while keeping your design workflow in one place.</p></div><div className="overflow-hidden rounded-2xl border border-[#262b34] bg-[#1a1e25]">{[["Plugin type","Figma plugin"],["Works in","Figma, FigJam"],["Publisher","Explified"],["Frameworks","React, Next.js, Vue 3, HTML"],["License","Community Free Resource License"],["Support","figma@explified.com"]].map(([label,value],index)=><div key={label} className={`flex justify-between gap-4 px-5 py-4 text-sm ${index ? "border-t border-[#262b34]" : ""}`}><span className="text-[var(--muted)]">{label}</span><span className="text-right font-semibold">{value}</span></div>)}</div></div></section>

        <section className="pb-20 sm:pb-24"><div className="relative overflow-hidden rounded-[22px] border border-[#262b34] bg-[#13161b] px-6 py-12 text-center sm:px-10 sm:py-16"><div className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_50%_0%,rgba(139,92,246,.2),transparent_70%)]"/><div className="relative"><p className="text-xs font-bold uppercase tracking-[.16em] text-violet-300">Get started</p><h2 className="mt-3 text-3xl font-extrabold tracking-tight sm:text-4xl">Ship your designs as code, faster.</h2><p className="mx-auto mt-4 max-w-xl text-base text-[var(--muted)]">Free to install from the Figma Community. Built and maintained by Explified.</p><div className="mt-7 flex flex-wrap justify-center gap-3"><a href={PLUGIN_URL} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-2 rounded-xl bg-blue-500 px-5 py-3.5 text-sm font-semibold text-white transition hover:bg-blue-600">Open in Figma <ArrowUpRight size={17}/></a><a href="mailto:figma@explified.com" className="rounded-xl border border-[#303641] px-5 py-3.5 text-sm font-semibold hover:border-teal-300">Contact support</a></div></div></div></section>
      </div>
    </div>
  );
}
