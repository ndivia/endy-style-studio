# ENDY Style Studio — Master Architecture alignment
Last revision: 2026-12-07

The December 7 Card System revision takes precedence over incompatible December 6 integration instructions. The artistic scope remains unchanged.

## Artistic scope (user directive, 2026-12-06, retained)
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

Eventuali priorità o pesi stilistici dovranno essere intesi come indicazioni descrittive, non come percentuali garantite di fusione visiva.

Preservare quanto già sviluppato e verificare progressivamente la conformità alle nuove competenze.

## Authoritative Card System revision — 2026-12-07 (Italian)

Il Card Protocol viene semplificato.

Style Studio deve concentrarsi sulla creazione e modifica degli stili artistici, sulle proprie librerie, sullo Style Editor e sul Visual Style Atlas.

- Esportare gli stili costruiti attraverso gli strumenti nativi.
- Includere il contributo stilistico al prompt e le eventuali immagini di riferimento.
- Utilizzare ENDY Card come formato di salvataggio, condivisione e trasferimento tra dispositivi.
- Leggere e modificare esclusivamente la sezione Style.
- Conservare integralmente Character, Idea e qualsiasi futura estensione della Card.
- Trasferire lo stile nello slot Style dedicato di Image Studio.

Non sviluppare sistemi di riconoscimento automatico degli stili a partire da immagini o descrizioni esterne.

Non è richiesta la ricostruzione delle selezioni native attraverso il linguaggio naturale.

L'evoluzione delle librerie e degli strumenti interni rimane indipendente dagli altri Studio.

Queste disposizioni sostituiscono le precedenti indicazioni incompatibili della Master Architecture.

## Implementation alignment — static review, revised 2026-12-07
- Preserve the existing standalone editor, all 62 migrated canonical definitions, 947 tag phrases, local previews, personal library and existing exact-match behavior.
- Data remains independent from the model-specific output adapters. Current adapters are generic, not calibrated; do not describe them as validated model-specific style formulations.
- Existing categories are provisional. Composition (56 tags), subject/scene/outfit (50 tags), Other (245 tags), and mixed-purpose light/rendering entries require semantic review. These counts are category counts, not a count of confirmed out-of-scope tags. 37 canonical styles reference at least one composition or content entry. Do not remove or reassign tags automatically based only on category. Artistic perspective rendering and scene perspective, pictorial shadow treatment and physical light placement, decorative borders and camera framing are distinct concepts; mixed phrases require manual review.
- Keep original migrated formulas and stable IDs intact until an explicit reviewed migration is agreed. Any later modular extraction should preserve provenance, originals, existing personal styles and expected matching.
- Preserve current native exact positive/negative membership matching against official styles, mixing, personal storage and Custom tags. Native matching is an editor feature, not a recognizer of external descriptions or images. No external style resolver is required.
- Existing draft v1 import/export preserves unfamiliar embedded tag definitions as local custom entries. Retain compatibility with these local drafts. This is not yet ENDY Card support. Verify the revised shared contract before changing serialization; the older experimental natural-language Card Lab is not a frozen contract.
- Withdraw automatic external style recognition, natural-language-to-native reconstruction, external resolver and automatic Vision-driven catalog acquisition from the roadmap. Native libraries and tools evolve independently. Direct canonical consultation from Image Studio remains a prior compatible goal; Card transfer targets only the dedicated Style slot. No direct editor-to-editor communication is required.
- Atlas degrees describe visual examples and select discrete tags; they are neither numeric prompt weights nor guaranteed visual blend proportions.
- Proposed next implementation: agree the revised shared Card contract; export the native style's prompt contribution and optional references; support native save/share/device transfer without inferring selections from free text; edit only Style in an existing Card, preserving all other values and unknown extensions, including unrelated metadata inside Style where applicable; transfer to Image Studio's dedicated Style slot; verify non-destructive round trips and browser/mobile behavior. Native selection metadata may be carried explicitly if the shared contract permits it; this is a design proposal, not an agreed wire format. Reference portability (embedded assets or durable references) and exact field names remain to be agreed. Do not silently overwrite occupied Style content or erase unrelated fields. Keep the pending artistic taxonomy review separate.
- This is a documentation-only alignment checkpoint, not a completed migration or runtime verification.

## Master Architecture 1.5 — Simplicity First (2026-12-11)
The official execution environment is https://perchance.org/endy-style. Reuse the current editor and Atlas; GitHub supports source backup, large JSON libraries and preview resources. No auxiliary generators, Cloudflare, preventive infrastructure or duplicated creative engines. Collapse equivalent output profiles; integrate AI through the native plugin only when requested. Preserve personal data and existing drafts; use the shared Card contract when implemented. Bridge only where actually needed. See [PERCHANCE.md](PERCHANCE.md). User's December 11 directive takes precedence over incompatible earlier integration plans.
