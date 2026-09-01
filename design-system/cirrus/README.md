# Cirrus — Design System Lattira Source (product discovery storefront)

Applies to product slug **`lattira-source`** (product name **Lattira Source**, the public
storefront at `source.lattira.com`).

| What | Where |
| --- | --- |
| Machine-readable token SSOT | [tokens.json](tokens.json) |
| Generated for front-end | [build/](build/) — `npm run build:tokens cirrus` |
| **Legal CSS variable names** | [build/tokens.flat.json](build/tokens.flat.json) — keys are the exported names minus the dashes, so **`css_var = "--" + key`** |
| Adopted shared icons | [ds.json](ds.json) → `icons[]` (empty at founding) |
| This document | provenance record — how this DS was founded and what each value's evidence is |

> **Provenance: FOUNDED FROM MEASUREMENT (2026-09-01), not transcription.** The storefront's
> frontend repo has not been handed over — the `nimbus-api` monorepo (the Lattira Spec product)
> only references `source.lattira.com` as an external URL — so there is no theme source to
> transcribe yet. Every value in `tokens.json` was **measured on the live public storefront**:
> `reference/lattira-source/product-detail`, the verified capture of 2026-08-31 (7/7 checks,
> pixel delta 0%). Values are production truth; **names are provisional** systematic names
> assigned at founding — rename freely until a handoff first adopts one, then never again.
>
> **Upgrade path (antares-style):** when the storefront repo is handed over
> (agents workspace → `capture.config.json → products.lattira-source.frontendRepo`), re-derive
> the names and confirm the values from source, recording findings per value the way
> `design-system/antares/README.md` does. More captures widen the measured evidence either way.

> **Name.** "Cirrus" was chosen by the design owner (Maureen, 2026-09-01). It deviates from the
> star-name convention (antares, atlas) the same way `nimbus` (Lattira Spec) does — both are
> cloud names, and Cirrus is also the Azure DevOps project name that hosts the Lattira code.
> Deviation recorded here, as the convention requires.

> ⛔ **There is exactly one Cirrus token build.** Canonical: `build/tokens.css` +
> `build/tokens.flat.json`, generated from [tokens.json](tokens.json) by
> `npm run build:tokens cirrus`. **Never write a variable name from memory** — the keys of
> `build/tokens.flat.json` *are* the exported names minus the leading dashes.

## What is deliberately NOT in tokens.json

- **`--mat-*` (≈600 variables)** — Angular Material component tokens, *generated* from the app
  theme. They are component-level output, not the palette; they live in the capture's own
  `tokens.json` as evidence.
- **`--cc-*`** — a third-party cookie-consent widget's variables. Not this product's DS.
- **Composite radii** (`0 0 4px 4px`, …) — element geometry built from `radius.base`, not tokens.

## Findings (open)

- **C-1** — production ships the raw string `color.adjust($brand-secondary, -10%)` as the
  `--accent` custom property: uncompiled SCSS in a shipped stylesheet. Evidence that a
  `$brand-secondary` SCSS variable exists in the storefront source; to raise with the storefront
  team when the repo lands. Not tokenized.
- **C-2** — `color.brand.plum-deep #321432` is byte-identical to antares `color.brand.plum-deep`
  (Hubexo `deepPlum`, `colors.ts:56`). Cross-product Hubexo brand value, kept in both DS palettes
  independently until brand governance says otherwise.

**Source of measured values:** `reference/lattira-source/product-detail/tokens.json`
(capture 2026-08-31 · viewport 1440×900@2x · tier core · public route, no login).
