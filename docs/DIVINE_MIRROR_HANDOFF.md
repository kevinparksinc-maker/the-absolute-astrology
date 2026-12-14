# The Divine Mirror — Law of Polarity
## Google AI Studio handoff
A working starter is mounted below the natal placement table in ProfileChartScreen. It is a separate symbolic data model, not a mutated ChartResult. Import this branch and preserve the existing application, authentication, fixed-coordinate engine and Canon.

### Implemented
- shared/divineMirror.ts: +180 modulo 360, fixed God/Agent house frames, both natal and inverse overlay calculations, sign rulers, traditional sign dignities, elemental decans, opposition contacts.
- client/src/components/DivineMirrorPanel.tsx: Natal, Inverse, Integrated and Polarity Activation; optional synthetic fixed-star points. Date-only Moon and angles withheld. No extra ephemeris or AI calls.
- shared/divineMirror.test.ts: invariant regression tests.

### Next implementation: full Canon integration
1. Add a dedicated Divine Mirror destination in Explore, using the same active birth profile and master natal calculation. Retain the existing inline panel; add two chart wheels or an overlay with a fixed natal cusp grid, distinct synthetic glyphs and accessible legends. Never pass a synthetic chart into an ordinary astronomical ChartResult renderer without an explicit adapter.
2. Create a typed server-side mirror evidence adapter using buildMirror. Derive Lots from the existing actual natal Lots and then apply the inverse offset; do not recalculate them from imaginary geometry. Add actual fixed-star contact checks against the unchanged star registry, with Canon orbs. Reuse existing sign/house rulers, Nakshatra/pada, Arabic Manazil, Chinese mansion boundary model, both decan systems, and relevant divisional classifications. Track every doctrine as applied, unavailable, or inapplicable with a reason.
3. Integrate with the existing master Canon retrieval and synthesis pipeline in server/astrologyKnowledge/synthesis and server/masterChart. Use every applicable evidence item, with provenance and evidence IDs. Do not duplicate the engine or invent findings. Default to existing Karmic Evolution 70/30 Vedic/Western lens where applicable. Preserve natal dashas, profections, sect, actual sky speeds and time-dependent astronomical strengths; interpret them as natal context only. Do not run synthetic placements as actual natal yogas, astronomical strengths, returns or independent dashas. Internal aspects are invariant under a uniform rotation; cross-chart contacts are distinct.
4. Add five interpretation modes: Shadow, Divine Counterpart, External Mirror, Polarity Activation, Integrated Self. Each must be a user-triggered Generate action; no LLM call merely on viewing a chart. Output each placement's natal evidence, inverse evidence, axis tension, possible integration, contradictory evidence and confidence limitations. Distinguish symbolic interpretation from factual descriptions. Never claim guaranteed soulmates, enemies, hidden motives or predetermined events.
5. In Synastry, compare real partner placements to the mirror targets with findMirrorContacts. This measures symbolic polarity only; report exact contacts and orbs, alongside distinct harmonic, transformational and structural factors from actual synastry. Avoid unsupported compatibility percentages. In Transit, use verified chart snapshot timestamps; distinguish applying/separating only when actual speeds are available. Same-body opposition is a half-cycle contact, not necessarily half of the elapsed orbital period.
6. Add test coverage for 0/360, house boundaries, unknown birth time, node exchange, MC/IC, fixed-star and Lot provenance, all overlays, both reference frames, synastry and transit contact deduplication, Canon coverage and no background AI requests. Run pnpm check, pnpm test and pnpm build. Verify existing natal, horary and other pages still work. Do not merge or deploy until tests and mobile checks pass.

### Definition
Inverse longitude = (natal longitude + 180) modulo 360. Keep natal cusps unchanged. Rotating the cusps too would keep original house numbers. This is opposition geometry, not classical antiscia. The method is a custom symbolic framework, not a validated predictive method.

### Validation status
Starter regression tests are authored, but the full project typecheck, test suite, build and browser checks still need to be run in the development environment.
