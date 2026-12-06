# ENDY Style Studio — 0.1.0 DEV

Static browser app, no build step or external runtime dependencies. Serve the repository root over HTTP (e.g. `python -m http.server 8000`) and open http://localhost:8000. GitHub Pages can serve the root after explicit activation. Do not merge to main before user testing.

## Library
The manifest points to independent versioned JSON resources. Adding categories, families, styles, tags and supported output profiles requires data edits, not changes to the editor. Canonical preset definitions use readable IDs and retain legacy IDs; original formulas and metadata are archived locally in data/styles/legacy-presets.json. Old preview URLs are historical metadata only: the UI loads local assets/style-previews/<style_id>.webp, falling back to a local SVG. No dependency on the old site at runtime.

Migration retained all 62 source presets and 947 distinct comma-separated phrases, including complete multiword expressions. Categories are provisional keyword classifications (245 elements require review in Other). No automatic synonym merging. Family filters preserve the source categories and labels; these are not definitive artistic taxonomies. Existing presets may contain scene, outfit or posing terms; they are retained for fidelity, not silently deleted. Full modular separation is pending.

## Workspace
Load replaces the working copy; Mix unions both positive and negative arrays. Tags can be moved by drag/drop or buttons, removed or added. The same tag may appear on both sides; a warning does not alter it. Match compares unordered exact tag membership on both sides and returns to a canonical match when restored. Original strings are used on an exact match for tag output. A model switch never modifies the workspace. Personal styles and tags are separate from official data, saved in namespaced localStorage; export backups. Saving creates a new copy. No cloud synchronization.

## Output
Perchance and Illustrious use generic tag output, with original positive/negative formulas on match. Krea2 and Universal use a basic descriptive adapter and omit the negative field. Optional exclusionMappings and dedicated profiles are data-driven but currently empty; no model-specific formula is represented as tested. Dedicated profile records must include styleRevision, positive and (for separate negative profiles) negative; they are applied only for exact canonical matches with matching revision. Bump style revision when its definition changes. Model calibration, semantic natural-language compilation and tested exclusion conversions remain future work.

## Portability
Import/export uses an explicitly labeled Style Studio draft v1 JSON with embedded tag definitions; it is NOT verified ENDY Card Protocol 1.0. Resolver, coherent family randomizer, advanced taxonomy, bridge, IndexedDB, previews and model-specific calibration are pending. Manual mixing is implemented.

## Test
Run `node --test tests/core.test.mjs` with Node.js. Then serve over HTTP and manually verify library search, family filtering, drag/drop, mixed presets, custom tags, local persistence, export/import, model switching, and responsive layout. Browser and generation quality tests are separate from core tests.
