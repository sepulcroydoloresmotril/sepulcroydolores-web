---
version: 1
slug: "src-pages-alternative-index-astro"
primary_target: "src/pages/alternative/index.astro"
related_targets: []
---

Scope: `/alternative`, a second, fully isolated home for the Cofradía del Santo Sepulcro y Nuestra Señora de los Dolores de Motril. Visitor mode: Persuade. The current home keeps its implementation untouched; this route shares data and assets only.

Audience: hermanos, people considering joining, and visitors who want to know the cofradía and its patrimonio. Job: understand what this brotherhood is, feel its heritage, reach `Conoce nuestra historia` and the 2026 inscription form. Proof and content: the real texts in `src/locales/es|en/home.ts` and `shared.ts`, the cofradía's own photographs in `public/img`, the real escudo. Constraints: no Layout/Header/Footer from the main theme, no theme-selector script or localStorage, readable without JavaScript and with reduced motion, Spanish and English.

## Direction contract

THESIS: The cofradía as a photographic archive being developed — the page is the darkroom, not the brochure. It refuses the category default this site already ships: a darkened hero slider followed by a stack of equal cards.

OWN-WORLD: Near-black grounds (#111111, #171717) with one committed institutional red plane (#991B1E) that owns whole regions, never an accent. Ivory #F4F2EF ink. Photography strictly silver-gelatin black and white, the cofradía's own. Display voice: Karantina 400, ultra-condensed and ink-heavy, cap-height-driven, set enormous. Serif voice: Bacasime Antique for headlines and lede. Labels: small ivory letter-spaced uppercase sans. No cards, no gradients, no glass, no rounded shells, no drop shadows. Hairline ivory rules and a persistent left chapter rail are the only chrome.

STORY: The visitor lands inside the red plane with the titulars' name at monumental scale and the Cristo Yacente in silver beside it; understands within one viewport that this is a centuries-old Motril brotherhood with real patrimonio; follows the chapter rail through historia, patrimonio, identidad, misión and comunidad; and leaves through `Conoce nuestra historia` or `Inscripción 2026`.

FIRST VIEWPORT: Black header strip with the real escudo left, the two-line brotherhood name beside it, four letter-spaced nav links right. Below it a solid red plane from 10% to 80% of the viewport width-wise full bleed between a black left rail and a black right photo column. Inside the red plane, flush left: `SANTO / SEPULCRO` in Karantina at 233px cap-driven scale, the serif line `y Nuestra Señora de los Dolores`, the lede, then `CONOCE NUESTRA HISTORIA` with a long drawn arrow and `INSCRIPCIÓN 2026` beneath it. Centre-right of the plane, the Cristo Yacente plate at 40% width with its caption below. The far right column is the procession plate, bleeding off the edge. The far left rail carries 01 HISTORIA / 02 PATRIMONIO / 03 COMUNIDAD and MOTRIL GRANADA at its foot. Primary action sits inside the red plane, left, above the fold.

FORM: Memoria revelada (darkroom / silver-gelatin archive), the competitive challenger of the direction round, locked by the user in round two as `memoria-revelada-dark` with the comp `memoria-revelada-red-dark.webp`. Seed key `1b81c64e`, pool `c3b204a1eed6`, mode `experience`, assigned index 6. Signature interaction: the revelado — every photograph enters from a blown-out silver state and settles into its final contrast on scroll, while the red plane tracks the chapter rail; content is fully readable before any of it runs. Motion grammar: one orchestrated developing pass, exponential ease-out, never a repeated per-section entrance.

FINISH: unreviewed and undocumented is unfinished; this build ends with the finish review, the verdict, DESIGN.md, and every shipping raster carrying its provenance.

Unresolved: the plates gate is unmet and recorded in `.impeccable/build/state.json` — no image generation was available this session, so the comp's reinterpreted rasters ship as the cofradía's real originals at their true framing.
