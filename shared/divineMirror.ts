import { normalizeLongitude, overlay, ZODIAC_SIGNS, ELEMENTAL_DECAN_SIGNS } from "./hybrid";

/** A symbolic coordinate, deliberately not a ChartRow or an astronomical body. */
export type MirrorSource = { name: string; longitude: number; kind: "planet" | "node" | "angle" | "star" | "lot" };
export type MirrorFrame = { worldview: "god" | "agent" | "agent-vs-god"; ascendant: number | null };
export function inverseLongitude(longitude: number): number {
  if (!Number.isFinite(longitude)) throw new Error("Divine Mirror requires a finite longitude.");
  return normalizeLongitude(longitude + 180);
}
export function mirrorDistance(a: number, b: number): number {
  if (!Number.isFinite(a) || !Number.isFinite(b)) throw new Error("Invalid mirror contact longitude.");
  const distance = normalizeLongitude(a - b);
  return Math.min(distance, 360 - distance);
}
export function oppositeHouse(house: number): number {
  if (!Number.isInteger(house) || house < 1 || house > 12) throw new Error("Invalid house number.");
  return (house + 5) % 12 + 1;
}
export const POLARITY_AXES = [
  { houses: [1, 7], theme: "Identity / relationship" },
  { houses: [2, 8], theme: "Personal resources / shared resources" },
  { houses: [3, 9], theme: "Immediate knowledge / higher learning" },
  { houses: [4, 10], theme: "Private roots / public responsibility" },
  { houses: [5, 11], theme: "Personal expression / collective participation" },
  { houses: [6, 12], theme: "Service and routine / restoration and release" },
] as const;
const rulers = ["Mars","Venus","Mercury","Moon","Sun","Mercury","Venus","Mars","Jupiter","Saturn","Saturn","Jupiter"] as const;
const dignity: Record<string, { home: string[]; exalt: string; fall: string; detriment: string[] }> = {
  Sun: {home:["Leo"],exalt:"Aries",fall:"Libra",detriment:["Aquarius"]},
  Moon: {home:["Cancer"],exalt:"Taurus",fall:"Scorpio",detriment:["Capricorn"]},
  Mercury: {home:["Gemini","Virgo"],exalt:"Virgo",fall:"Pisces",detriment:["Sagittarius","Pisces"]},
  Venus: {home:["Taurus","Libra"],exalt:"Pisces",fall:"Virgo",detriment:["Aries","Scorpio"]},
  Mars: {home:["Aries","Scorpio"],exalt:"Capricorn",fall:"Cancer",detriment:["Taurus","Libra"]},
  Jupiter: {home:["Sagittarius","Pisces"],exalt:"Cancer",fall:"Capricorn",detriment:["Gemini","Virgo"]},
  Saturn: {home:["Capricorn","Aquarius"],exalt:"Libra",fall:"Aries",detriment:["Cancer","Leo"]},
};
function placement(source: MirrorSource, longitude: number, frame: MirrorFrame) {
  const lon = normalizeLongitude(longitude);
  const signIndex = Math.floor(lon / 30);
  const sign = ZODIAC_SIGNS[signIndex];
  const godHouse = signIndex + 1;
  const agentHouse = frame.ascendant == null ? null : Math.floor(normalizeLongitude(lon - frame.ascendant) / 30) + 1;
  const house = frame.worldview === "god" ? godHouse : agentHouse;
  const degreeMinutes = Math.floor((lon % 30) * 60 + 1e-8);
  const d = source.kind === "planet" ? dignity[source.name] : undefined;
  const dignityLabels = d ? [d.home.includes(sign) ? "Domicile" : "", d.exalt === sign ? "Exaltation" : "", d.fall === sign ? "Fall" : "", d.detriment.includes(sign) ? "Detriment" : ""].filter(Boolean) : [];
  return { longitude: lon, sign, display: sign + " " + Math.floor(degreeMinutes / 60) + "°" + String(degreeMinutes % 60).padStart(2,"0") + "′",
    house, godHouse, agentHouse, signRuler: rulers[signIndex], dignityLabels,
    elementalDecan: ELEMENTAL_DECAN_SIGNS[signIndex][Math.floor((lon % 30) / 10)], overlay: overlay(lon) };
}
export function buildMirror(sources: readonly MirrorSource[], frame: MirrorFrame) {
  if (frame.ascendant !== null && !Number.isFinite(frame.ascendant)) throw new Error("Invalid natal ascendant.");
  return sources.map(source => {
    const opposite = inverseLongitude(source.longitude);
    return { name: source.name, kind: source.kind, provenance: "synthetic-opposition" as const,
      natal: placement(source, source.longitude, frame), inverse: placement(source, opposite, frame) };
  });
}
export type MirrorPair = ReturnType<typeof buildMirror>[number];
/** A conjunction with a synthetic mirror point is an opposition to the original natal point. */
export function findMirrorContacts(pairs: readonly MirrorPair[], visitors: readonly {name: string; longitude: number}[], orb = 5) {
  if (!Number.isFinite(orb) || orb < 0 || orb > 15) throw new Error("Invalid mirror contact orb.");
  return visitors.flatMap(visitor => pairs.flatMap(pair => {
    const distance = mirrorDistance(visitor.longitude, pair.inverse.longitude);
    return distance <= orb ? [{ visitor: visitor.name, natalPoint: pair.name, orb: distance, natalAspect: "opposition" as const }] : [];
  })).sort((a,b) => a.orb - b.orb);
}
