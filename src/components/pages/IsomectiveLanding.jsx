import {
  ArrowRight,
  ArrowUpRight,
  Camera,
  Check,
  Cuboid,
  Grid3X3,
  Layers3,
  Move3d,
  SlidersHorizontal,
} from "lucide-react";

const FIGMA_PLUGIN_URL =
  "https://www.figma.com/community/plugin/1688231985027095798/isomective?q_id=a5de98d7-ddbe-4e40-ac18-f44ce4fcf3f7";

const features = [
  ["Depth up to 200 px", "Choose how far an object extends.", Cuboid, "cyan"],
  ["Four directions", "Extend left, right, up or down in one click.", Move3d, "indigo"],
  ["Keep the original", "Leave the 2D object visible in the scene.", Layers3, "cyan"],
  ["Built-in grid", "Generate an isometric grid to line up your layout.", Grid3X3, "indigo"],
];

const tools = [
  {
    title: "Isometric",
    icon: Cuboid,
    items: ["Angle control from 0° to 90°, with quick 30° and 45° presets", "Depth, direction and an isometric grid", "Text stays upright when frames transform"],
  },
  {
    title: "Perspective",
    icon: Camera,
    items: ["Skew X and Y from −90° to 90°, with Shift-drag for precision", "Rotate on X, Y and Z, with depth and scale controls", "Camera field of view, distance and height"],
  },
  {
    title: "Extrusion and shadow",
    icon: SlidersHorizontal,
    items: ["Extrude objects up to 200 px in any direction", "Cast a shadow under your design", "Reset in one click whenever you want"],
  },
];

const steps = [
  ["Pick a tab", "Choose Isometric, Perspective or Presets, depending on the view you want."],
  ["Adjust live", "Watch the result update as you change angle, depth, direction or camera settings."],
  ["Apply to Figma", "Apply the changes to your design when the preview looks right."],
];

function SectionHeading({ eyebrow, title, description }) {
  return (
    <div className="mb-10 max-w-2xl">
      <p className="mb-3 text-xs font-bold uppercase tracking-[0.16em] text-cyan-300">{eyebrow}</p>
      <h2 className="text-3xl font-extrabold leading-tight tracking-tight text-[#e8ecf1] sm:text-4xl">{title}</h2>
      {description && <p className="mt-4 text-base leading-relaxed text-[#9aa3b2] sm:text-[17px]">{description}</p>}
    </div>
  );
}

function PreviewPanel() {
  return (
    <div role="img" aria-label="Isomective toolkit preview" className="overflow-hidden rounded-2xl border border-[#26333b] bg-[#11171c] shadow-[0_30px_80px_-20px_rgba(0,0,0,0.8)]">
      <div className="flex items-center justify-between border-b border-[#26333b] px-4 py-3 text-xs text-[#9aa3b2]
      "><span className="text-sm font-semibold text-white">Isomective</span><span>Live preview</span></div>
      <div className="flex gap-2 border-b border-[#26333b] px-4 py-3 text-xs text-[#9aa3b2]">
        {['Isometric', 'Perspective', 'Presets'].map((tab, i) => <span key={tab} className={`rounded-lg border px-3 py-1.5 ${i === 0 ? 'border-cyan-300/40 bg-cyan-300/15 font-semibold text-cyan-300' : 'border-transparent'}`}>{tab}</span>)}
      </div>
      <div className="grid gap-3 p-4 sm:grid-cols-[1.1fr_1fr]">
        <div className="relative grid min-h-[240px] place-items-center overflow-hidden rounded-xl border border-[#26333b] bg-[#080d11]">
          <div className="absolute inset-0 opacity-30" style={{ backgroundImage: 'linear-gradient(rgba(34,211,238,.18) 1px, transparent 1px), linear-gradient(90deg, rgba(34,211,238,.18) 1px, transparent 1px)', backgroundSize: '28px 28px', transform: 'skewY(-18deg) scale(1.4)' }} />
          <div className="relative h-28 w-28 [transform:rotateX(58deg)_rotateZ(45deg)]">
            <div className="absolute inset-0 rounded-md border border-slate-300/50 bg-slate-200 shadow-[24px_24px_0_0_#475569]" />
            <div className="absolute left-4 top-4 h-6 w-6 rounded-sm bg-cyan-300/80 shadow-[38px_26px_0_0_rgba(56,189,248,.7)]" />
          </div>
          <span className="absolute bottom-3 left-3 rounded-md bg-cyan-300/15 px-2 py-1 text-[11px] font-semibold text-cyan-300">30° isometric</span>
        </div>
        <div className="grid content-start gap-4 rounded-xl border border-[#26333b] bg-[#151d23] p-4">
          {[['Angle', '30°', '33%'], ['Depth', '40 px', '20%']].map(([label, value, width]) => <div key={label}><div className="mb-2 flex justify-between text-xs text-[#9aa3b2]"><span>{label}</span><b className="text-[#e8ecf1]">{value}</b></div><div className="relative h-1 rounded-full bg-[#26333b]"><i className="absolute inset-y-0 left-0 rounded-full bg-gradient-to-r from-cyan-300 to-indigo-400" style={{ width }} /><b className="absolute top-1/2 h-3 w-3 -translate-y-1/2 rounded-full bg-white shadow-[0_0_0_3px_rgba(34,211,238,.25)]" style={{ left: width }} /></div></div>)}
          <div className="grid grid-cols-2 gap-2">{['Left', 'Right', 'Top left', 'Top right'].map((direction, i) => <div key={direction} className={`rounded-lg border px-2 py-2 text-center text-xs font-semibold ${i === 0 ? 'border-cyan-300/40 bg-cyan-300/15 text-cyan-300' : 'border-[#26333b] text-[#9aa3b2]'}`}>{direction}</div>)}</div>
          <div className="rounded-lg bg-blue-600 py-2.5 text-center text-xs font-bold text-white">Apply to Figma</div>
        </div>
      </div>
    </div>
  );
}

export default function IsomectiveLanding() {
  return (
    <div className="relative min-h-screen overflow-hidden pb-20 pt-24 text-[#e8ecf1] selection:bg-cyan-300 selection:text-black">
      <div aria-hidden="true" className="pointer-events-none absolute -top-32 left-[-12%] h-[560px] w-[62%] rounded-full opacity-80 blur-[150px]" style={{ background: 'radial-gradient(ellipse at center, rgba(34,211,238,.2), transparent 70%)' }} />
      <div aria-hidden="true" className="pointer-events-none absolute -top-20 right-[-12%] h-[520px] w-[52%] rounded-full opacity-70 blur-[150px]" style={{ background: 'radial-gradient(ellipse at center, rgba(99,102,241,.2), transparent 70%)' }} />
      <div className="relative mx-auto max-w-6xl space-y-24 px-5 sm:px-6 lg:space-y-28">
        <section className="grid items-center gap-12 lg:grid-cols-2 lg:gap-14">
          <div>
            <div className="mb-6 inline-flex items-center gap-2 rounded-full border border-[#26333b] bg-[#131a1f] px-3.5 py-1.5 text-xs font-medium text-[#9aa3b2]"><span className="h-2 w-2 rounded-full bg-cyan-300 shadow-[0_0_10px_#22d3ee]" />Figma plugin · Isometric &amp; perspective</div>
            <h1 className="max-w-xl text-4xl font-extrabold tracking-tight text-white sm:text-5xl lg:text-6xl" style={{ lineHeight: 1.04, letterSpacing: '-.03em' }}>Turn flat designs into <span className="bg-gradient-to-r from-cyan-300 to-indigo-300 bg-clip-text text-transparent">isometric scenes.</span></h1>
            <p className="mt-6 max-w-xl text-base leading-relaxed text-[#9aa3b2] sm:text-lg">Isometric is a toolkit for turning shapes and frames into isometric or perspective views, without leaving Figma. Preview changes live, then apply them to your design.</p>
            <div className="mt-6 flex flex-wrap gap-x-5 gap-y-2 text-sm text-[#9aa3b2]"><span>👤 3 users</span><span>Works in Figma</span></div>
            <div className="mt-8 flex flex-wrap gap-3"><a href={FIGMA_PLUGIN_URL} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-2 rounded-xl bg-blue-600 px-6 py-3.5 text-sm font-semibold text-white transition-colors hover:bg-blue-700">Open in Figma <ArrowUpRight className="h-4 w-4" /></a><a href="#tools" className="inline-flex items-center gap-2 rounded-xl border border-[#26333b] bg-[#131a1f] px-6 py-3.5 text-sm font-semibold text-[#e8ecf1] transition-colors hover:border-cyan-300/50">See the tools <ArrowRight className="h-4 w-4" /></a></div>
            <div className="mt-7 flex flex-wrap gap-2">{['Isometric', 'Perspective', 'Skew', '3D', 'Camera', 'Extrusion'].map(tag => <span key={tag} className="rounded-lg border border-[#26333b] bg-[#151d23] px-3 py-1.5 text-xs font-semibold text-[#9aa3b2]">{tag}</span>)}</div>
          </div>
          <PreviewPanel />
        </section>

        <section id="features" className="scroll-mt-28"><SectionHeading eyebrow="Features" title="Give flat objects real depth." description="Set how far an object extends, pick a direction, and keep the original 2D object visible in the scene if you want it." /><div className="grid grid-cols-1 gap-5 sm:grid-cols-2 xl:grid-cols-4">{features.map(([title, description, featureIcon, accent]) => { const FeatureIcon = featureIcon; return <article key={title} className="group rounded-2xl border border-[#26333b] bg-[#151d23] p-7 transition-all duration-200 hover:-translate-y-1 hover:border-cyan-300/40"><div className={`mb-5 grid h-11 w-11 place-items-center rounded-xl ${accent === 'cyan' ? 'bg-cyan-300/15 text-cyan-300' : 'bg-indigo-400/15 text-indigo-300'}`}><FeatureIcon className="h-[22px] w-[22px]" /></div><h3 className="mb-2 text-base font-bold text-white">{title}</h3><p className="text-sm leading-relaxed text-[#9aa3b2]">{description}</p></article>; })}</div></section>

        <section id="tools" className="scroll-mt-28"><SectionHeading eyebrow="Tools" title="Isometric and perspective, in one panel." description="Switch between tabs to shape the view you need." /><div className="grid grid-cols-1 gap-5 md:grid-cols-3">{tools.map(({ title, icon: toolIcon, items }) => { const ToolIcon = toolIcon; return <article key={title} className="rounded-2xl border border-[#26333b] bg-[#151d23] p-7 transition-colors hover:border-cyan-300/40"><div className="mb-5 flex h-11 w-11 items-center justify-center rounded-xl bg-indigo-400/15 text-indigo-300"><ToolIcon className="h-[22px] w-[22px]" /></div><h3 className="mb-4 text-lg font-bold text-white">{title}</h3><ul className="grid gap-3">{items.map(item => <li key={item} className="flex gap-2.5 text-sm leading-relaxed text-[#9aa3b2]"><Check className="mt-0.5 h-4 w-4 shrink-0 text-cyan-300" />{item}</li>)}</ul></article>; })}</div></section>

        <section id="workflow" className="scroll-mt-28"><SectionHeading eyebrow="How it works" title="Preview first, then apply." /><div className="grid grid-cols-1 gap-4 md:grid-cols-3">{steps.map(([title, description], index) => <article key={title} className="rounded-2xl border border-[#26333b] bg-[#151d23] p-6 transition-all hover:-translate-y-1 hover:border-indigo-300/40"><span className="mb-3 block text-xs font-bold uppercase tracking-[0.12em] text-indigo-300">Step {index + 1}</span><h3 className="mb-2 text-base font-bold text-white">{title}</h3><p className="text-sm leading-relaxed text-[#9aa3b2]">{description}</p></article>)}</div></section>

        <section className="grid items-start gap-10 lg:grid-cols-2 lg:gap-14"><div className="lg:pt-4"><p className="mb-3 text-xs font-bold uppercase tracking-[0.16em] text-cyan-300">Plugin details</p><h2 className="text-3xl font-extrabold leading-tight tracking-tight text-[#e8ecf1] sm:text-4xl">Preview changes before they land.</h2><p className="mt-5 max-w-xl text-base leading-relaxed text-[#9aa3b2]">Every change is shown in a live preview first, so you can adjust before applying anything to your design.</p></div><div className="overflow-hidden rounded-2xl border border-[#26333b] bg-[#151d23]">{[['Plugin type', 'Figma plugin'], ['Publisher', 'Explified'], ['Users', '3'], ['Works in', 'Figma']].map(([label, value]) => <div key={label} className="flex items-center justify-between gap-5 border-b border-[#26333b] px-5 py-4 text-sm last:border-0 sm:px-6"><span className="text-[#9aa3b2]">{label}</span><span className="font-semibold text-[#e8ecf1]">{value}</span></div>)}</div></section>

        <section className="relative isolate overflow-hidden rounded-3xl border border-[#26333b] bg-[#131a1f] px-6 py-14 text-center sm:px-10 sm:py-16"><div aria-hidden="true" className="pointer-events-none absolute inset-0 -z-10" style={{ background: 'radial-gradient(ellipse 60% 80% at 50% 0%, rgba(34,211,238,.18), transparent 70%)' }} /><p className="text-xs font-bold uppercase tracking-[0.16em] text-cyan-300">Get started</p><h2 className="mt-3 text-3xl font-extrabold leading-tight tracking-tight text-[#e8ecf1] sm:text-4xl">Give your flat designs real depth.</h2><p className="mx-auto mt-4 max-w-xl text-base leading-relaxed text-[#9aa3b2]">Free to install from the Figma Community. Built and maintained by Explified.</p><a href={FIGMA_PLUGIN_URL} target="_blank" rel="noopener noreferrer" className="mt-8 inline-flex items-center gap-2 rounded-xl bg-blue-600 px-6 py-3.5 text-sm font-semibold text-white transition-colors hover:bg-blue-700">Open in Figma <ArrowUpRight className="h-4 w-4" /></a></section>
      </div>
    </div>
  );
}
