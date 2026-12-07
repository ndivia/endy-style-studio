# ENDY Style Studio — development notes

Static browser app, no build step or external runtime dependencies. Serve the repository root over HTTP (e.g. `python -m http.server 8000`) and open http://localhost:8000. GitHub Pages can serve the root after explicit activation. Development now uses the single main branch; test incremental changes before treating them as stable.

## Library
The manifest points to independent versioned JSON resources. Adding categories, families, styles, tags and supported output profiles requires data edits, not changes to the editor. Canonical preset definitions use readable IDs and retain legacy IDs; original formulas and metadata are archived locally in data/styles/legacy-presets.json. Old preview URLs are historical metadata only: the UI loads local assets/style-previews/<style_id>.webp, falling back to a local SVG. No dependency on the old site at runtime.

Migration retained all 62 source presets and 947 distinct comma-separated phrases, including complete multiword expressions. Categories are provisional keyword classifications (245 elements require review in Other). No automatic synonym merging. Family filters preserve the source categories and labels; these are not definitive artistic taxonomies. Existing presets may contain scene, outfit or posing terms; they are retained for fidelity, not silently deleted. Full modular separation is pending.

## Workspace
Load replaces the working copy; Mix unions both positive and negative arrays. Tags can be moved by drag/drop or buttons, removed or added. The same tag may appear on both sides; a warning does not alter it. Match compares unordered exact tag membership on both sides and returns to a canonical match when restored. Original strings are used on an exact match for tag output. A model switch never modifies the workspace. Personal styles and tags are separate from official data, saved in namespaced localStorage; export backups. Saving creates a new copy. No cloud synchronization.

## Output
Perchance and Illustrious use generic tag output, with original positive/negative formulas on match. Krea2 and Universal use a basic descriptive adapter and omit the negative field. Optional exclusionMappings and dedicated profiles are data-driven but currently empty; no model-specific formula is represented as tested. Dedicated profile records must include styleRevision, positive and (for separate negative profiles) negative; they are applied only for exact canonical matches with matching revision. Bump style revision when its definition changes. Model calibration, semantic natural-language compilation and tested exclusion conversions remain future work.

## Portability
Import/export uses an explicitly labeled Style Studio draft v1 JSON with embedded tag definitions; it is NOT verified ENDY Card Protocol 1.0. Under the December 7 revision, the ENDY Card is a portable container for native style work, its prompt contribution and optional references. Only Style may be read or modified by this editor; all unrelated Card data and unknown extensions must be preserved. Native drafts remain supported until a compatible migration is agreed. The revised shared format and transfer to the dedicated Image Studio Style slot are pending. External style recognition, external resolver and natural-language reconstruction are no longer in scope. Native exact matching and manual mixing remain implemented. Family randomizer, advanced taxonomy, additional previews and model-specific calibration remain separate internal development topics.

## Test
Run `node --test tests/core.test.mjs` with Node.js. Then serve over HTTP and manually verify library search, family filtering, drag/drop, mixed presets, custom tags, local persistence, export/import, model switching, and responsive layout. Browser and generation quality tests are separate from core tests.

## Visual Style Atlas (0.2.0 development)
The Visual tab is an optional presentation of the same official tag pool. The manifest's atlas path loads `data/atlas/catalog.json` independently; invalid or unavailable atlas data falls back to the full Tags tab. The first collection contains 12 curated families / 41 existing tag references across 8 visual categories. Each option has an explanatory label, text, and schematic degree. Intensity/spectrum groups offer a discrete range as a navigation shortcut; variants/modifiers use independent choices. Choosing a sample only changes the preview; explicitly adding to Positive or Negative updates the workspace. No implicit removals, weights, style changes or model-dependent claims. Reference images show complete canonical styles where the exact tag appears in positive definitions. SVGs are educational schematics, not generated previews. New families/options using existing renderer types can be added in JSON; entirely new renderer types require a rendering module update. The complete original tag catalog remains accessible. Mobile interaction and generation accuracy are not yet tested.

## Master Architecture
See [Architecture alignment — 2026-12-07](ARCHITECTURE.md) for the revised Card scope and integration boundaries. This checkpoint does not change runtime behavior or existing data.

## Canonical preview standard — 2026-12-07
New style preview images use the Perchance portrait resolution **512 × 768 px (2:3)**, saved in the existing `assets/style-previews/` directory using the existing style IDs. Library thumbnails, Workspace previews and Atlas canonical reference images share a 2:3 display frame with `object-fit: contain` so older images are not stretched or cropped. Older assets remain unchanged and may have empty margins until replaced. Schematic Atlas SVG effect samples are independent and retain their original format.
