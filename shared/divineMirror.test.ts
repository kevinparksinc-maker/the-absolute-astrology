import { describe, expect, it } from "vitest";
import { buildMirror, findMirrorContacts, inverseLongitude, mirrorDistance, oppositeHouse } from "./divineMirror";
import { overlay } from "./hybrid";

describe("Divine Mirror", () => {
  it("wraps longitudes and is an involution", () => {
    expect(inverseLongitude(350)).toBe(170);
    expect(inverseLongitude(180)).toBe(0);
    for (let lon=0;lon<360;lon+=0.5) {
      expect(inverseLongitude(inverseLongitude(lon))).toBe(lon);
    }
    expect(()=>inverseLongitude(NaN)).toThrow();
  });
  it("swaps all six equal-house axes and preserves the house grid", () => {
    for(let house=1;house<=12;house++) {
      expect(oppositeHouse(oppositeHouse(house))).toBe(house);
      const pair=buildMirror([{name:"Sun",longitude:281.7+(house-1)*30+1,kind:"planet"}],{worldview:"agent",ascendant:281.7})[0];
      expect(pair.natal.house).toBe(house);
      expect(pair.inverse.house).toBe(oppositeHouse(house));
    }
    expect(()=>oppositeHouse(0)).toThrow();
  });
  it("recomputes overlays, rulerships and dignities without modifying the source", () => {
    const source=Object.freeze({name:"Venus",longitude:212.75,kind:"planet" as const});
    const pair=buildMirror([source],{worldview:"god",ascendant:null})[0];
    expect(pair.natal.sign).toBe("Scorpio");
    expect(pair.inverse.sign).toBe("Taurus");
    expect(pair.natal.dignityLabels).toContain("Detriment");
    expect(pair.inverse.dignityLabels).toContain("Domicile");
    expect(pair.inverse.overlay).toEqual(overlay(32.75));
    expect(pair.inverse.signRuler).toBe("Venus");
    expect(source.longitude).toBe(212.75);
  });
  it("does not invent agent houses without a natal ascendant", () => {
    const pair=buildMirror([{name:"Sun",longitude:235,kind:"planet"}],{worldview:"agent",ascendant:null})[0];
    expect(pair.natal.house).toBeNull();
    expect(pair.inverse.house).toBeNull();
    expect(pair.inverse.godHouse).toBe(2);
  });
  it("preserves internal angular separation and finds opposition contacts across zero", () => {
    expect(mirrorDistance(355,45)).toBe(mirrorDistance(inverseLongitude(355),inverseLongitude(45)));
    const pair=buildMirror([{name:"Sun",longitude:179,kind:"planet"}],{worldview:"god",ascendant:null})[0];
    expect(findMirrorContacts([pair],[{name:"Mars",longitude:1},{name:"Saturn",longitude:20}],5)).toEqual([{visitor:"Mars",natalPoint:"Sun",orb:2,natalAspect:"opposition"}]);
  });
});
