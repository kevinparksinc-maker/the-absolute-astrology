import { useMemo, useState } from "react";
import { buildMirror, findMirrorContacts, POLARITY_AXES, type MirrorSource, type MirrorPair } from "@shared/divineMirror";
import type { ChartResult } from "../../../server/astronomy";

function Placement({ p }: { p: MirrorPair["natal"] }) {
  return <div className="space-y-1 text-xs leading-relaxed text-slate-300">
    <p className="font-semibold text-slate-100">{p.display} · {p.house === null ? "House unavailable" : "H" + p.house}</p>
    <p>{p.overlay.nakshatra} · Pada {p.overlay.pada} · {p.overlay.nakshatraRuler}</p>
    <p>{p.overlay.manzil} · {p.overlay.chineseMansion}</p>
    <p>{p.overlay.decan} · Elemental {p.elementalDecan}</p>
    <p>Sign ruler: {p.signRuler}{p.dignityLabels.length ? " · " + p.dignityLabels.join(", ") : ""}</p>
  </div>;
}

export function DivineMirrorPanel({ chart }: { chart: ChartResult }) {
  const [mode, setMode] = useState<"natal" | "inverse" | "integrated" | "activation">("integrated");
  const [showStars, setShowStars] = useState(false);
  const precise = chart.momentPrecision === "exact" && chart.input.birthTimeKnown !== false;
  const pairs = useMemo(() => {
    const sources: MirrorSource[] = [];
    const add = (row: {name: string; longitude: number} | null, kind: MirrorSource["kind"]) => {
      if (row && !sources.some(s => s.name === row.name)) sources.push({name:row.name,longitude:row.longitude,kind});
    };
    chart.movingBodies.forEach(row => { if (precise || row.name !== "Moon") add(row,"planet"); });
    add(chart.northNode,"node"); add(chart.southNode,"node");
    if (precise && chart.agentViewAvailable) {
      add(chart.ascendant,"angle"); add(chart.descendant,"angle"); add(chart.midheaven,"angle");
      if (chart.midheaven) add({name:"Imum Coeli",longitude:chart.midheaven.longitude + 180},"angle");
    }
    if (showStars) chart.frozenStars.forEach(row => add(row,"star"));
    return buildMirror(sources,{worldview:chart.worldview,ascendant:precise && chart.agentViewAvailable ? chart.ascendant?.longitude ?? null : null});
  }, [chart, precise, showStars]);
  const contacts = useMemo(() => findMirrorContacts(pairs.filter(p=>p.kind !== "star"),chart.transits,5),[pairs,chart.transits]);
  if (chart.readingScope === "transit") return null;
  return <section aria-label="Divine Mirror" className="space-y-5 rounded-2xl border border-amber-300/30 bg-slate-950/90 p-4 sm:p-6">
    <header className="space-y-2">
      <p className="text-xs font-semibold uppercase tracking-[.22em] text-amber-200">The Law of Polarity</p>
      <h2 className="font-serif text-2xl text-white">The Divine Mirror</h2>
      <p className="text-sm text-slate-300">Decode the complementary half of your celestial blueprint. Every inverse point is exactly 180° from its natal coordinate, in the same fixed house frame.</p>
      <p className="text-xs text-slate-400">Custom symbolic projection, not a second astronomical sky or a prediction of another person's intentions.</p>
      {!precise && <p role="status" className="text-xs text-amber-200">Birth time is uncertain. Moon and angles are withheld; other positions use the available reference moment. Local houses are unavailable.</p>}
    </header>
    <div className="flex flex-wrap gap-2" aria-label="Mirror view">
      {(["natal","inverse","integrated","activation"] as const).map(view=><button key={view} type="button" aria-pressed={mode===view} onClick={()=>setMode(view)} className={"rounded-xl border px-3 py-2 text-sm capitalize " + (mode===view?"border-amber-300/60 bg-amber-300/15 text-amber-100":"border-white/15 text-slate-300")}>{view==="activation"?"Polarity activation":view}</button>)}
    </div>
    <div className="grid gap-2 sm:grid-cols-2">
      {POLARITY_AXES.map(axis=><p key={axis.houses[0]} className="rounded-lg border border-white/10 px-3 py-2 text-xs text-slate-300"><span className="font-semibold text-amber-200">H{axis.houses[0]} ↔ H{axis.houses[1]}</span> · {axis.theme}</p>)}
    </div>
    {mode==="activation" ? <div className="space-y-3">
      <p className="text-sm text-slate-300">Transit snapshot: {chart.transitDate}. Contacts within 5° of a mirror point are oppositions to its original natal point. These are symbolic timing contacts, not guaranteed events.</p>
      {contacts.length===0?<p className="text-sm text-slate-400">No contacts in this snapshot.</p>:contacts.map((c,i)=><p key={i} className="rounded-lg border border-white/10 p-3 text-sm">{c.visitor} → inverse {c.natalPoint} · {c.orb.toFixed(2)}° orb</p>)}
    </div> : <>
      <label className="flex items-center gap-2 text-sm text-slate-300"><input type="checkbox" checked={showStars} onChange={e=>setShowStars(e.target.checked)} /> Include symbolic fixed-star counterparts (not relocated stars)</label>
      <div className="space-y-2">
        {pairs.map(pair=><article key={pair.name} className="rounded-xl border border-white/10 p-3">
          <h3 className="mb-2 text-sm font-semibold text-amber-100">{pair.name}{pair.kind==="star"?" · fixed-star axis":""}</h3>
          <div className={mode==="integrated"?"grid grid-cols-1 gap-3 sm:grid-cols-2":"grid gap-3"}>
            {mode!=="inverse"&&<div><p className="mb-1 text-xs uppercase tracking-wide text-slate-400">Natal</p><Placement p={pair.natal}/></div>}
            {mode!=="natal"&&<div><p className="mb-1 text-xs uppercase tracking-wide text-amber-200">Symbolic inverse</p><Placement p={pair.inverse}/></div>}
          </div>
        </article>)}
      </div>
    </>}
  </section>;
}
