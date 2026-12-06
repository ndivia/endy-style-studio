# ENDY Style Studio — Master Architecture alignment
Date: 2026-12-06

## Authoritative scope (user directive, Italian)
Style Studio rimane un'applicazione indipendente, dedicata alla progettazione del linguaggio artistico.

**Competenze:**

- Libreria degli stili canonici.
- Piscina di tag stilistici.
- Composizione mediante drag & drop.
- Scomposizione degli stili esistenti.
- Ibridazione e creazione di nuovi stili.
- Lineart, shading, rendering, texture e tecniche pittoriche.
- Livello di realismo e stilizzazione.
- Trattamento artistico del colore.
- Visual Style Atlas.
- Librerie personali ed elementi Custom.

La posizione delle sorgenti luminose, l'inquadratura, la prospettiva e la composizione della scena appartengono a Idea Studio.

Style Studio gestisce la rappresentazione artistica della luce, non la sua disposizione fisica nella scena.

Gli stili canonici devono rimanere direttamente consultabili da Image Studio. L'editor avanzato consente invece di modificarli, scomporli e salvarne varianti personali senza alterare gli originali.

**Integrazione:**

- ENDY Card Protocol universale.
- Resolver stilistico indipendente.
- Matching con le librerie ufficiali e personali.
- Conservazione dei tag sconosciuti come Custom.
- Possibilità di acquisire nuovi elementi permanenti da Vision Studio.
- Identificativi leggibili e stabili.
- Indipendenza dalla sintassi generativa.
- Send to Image Studio.
- Ricezione di dati da Image Studio e Vision Studio.
- Nessuna comunicazione diretta con Character o Idea.

Eventuali priorità o pesi stilistici dovranno essere intesi come indicazioni descrittive, non come percentuali garantite di fusione visiva.

Preservare quanto già sviluppato e verificare progressivamente la conformità alle nuove competenze.

## Implementation alignment — initial static review
- Preserve the existing standalone editor, all 62 migrated canonical definitions, 947 tag phrases, local previews, personal library and existing exact-match behavior.
- Data remains independent from the model-specific output adapters. Current adapters are generic, not calibrated; do not describe them as validated model-specific style formulations.
- Existing categories are provisional. Composition (56 tags), subject/scene/outfit (50 tags), Other (245 tags), and mixed-purpose light/rendering entries require semantic review. These counts are category counts, not a count of confirmed out-of-scope tags. 37 canonical styles reference at least one composition or content entry. Do not remove or reassign tags automatically based only on category. Artistic perspective rendering and scene perspective, pictorial shadow treatment and physical light placement, decorative borders and camera framing are distinct concepts; mixed phrases require manual review.
- Keep original migrated formulas and stable IDs intact until an explicit reviewed migration is agreed. Any later modular extraction should preserve provenance, originals, existing personal styles and expected matching.
- Current canonical matching is exact positive/negative membership against official styles. Personal storage exists; personal matching is not yet integrated into that resolver.
- Draft v1 import/export preserves unfamiliar embedded tag definitions as local custom entries; it is not the universal ENDY Card Protocol. The protocol contract must be verified before implementation.
- Independent style resolver, direct canonical access from Image Studio, Send to Image Studio, receiving from Image Studio and Vision Studio, and permanent reviewed Vision elements are pending. No direct Character/Idea communication should be added.
- Atlas degrees describe visual examples and select discrete tags; they are neither numeric prompt weights nor guaranteed visual blend proportions.
- Proposed integration and review order: classify mixed/scene tags without deleting; verify shared card contract; build resolver with official/personal matching and unknown-tag preservation; expose canonical library and bridge to Image/Vision; test round trips and browser/mobile behavior.
- This is a documentation-only alignment checkpoint, not a completed migration or runtime verification.
