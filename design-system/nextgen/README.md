# NextGen — Design System for hubexo rise (Byggfakta Rise)

Shipped as **`@hubexo/ui`** from `github.com/olmero/nextgen-monorepo` → `packages/ui`.
Stack: **Tailwind v4 + Radix UI + CVA**. Theming: **light only** — no `.dark` block exists in the
source yet.

**Renamed from the provisional codename `vega` on 2026-09-07.** AGENTS.md's star-name convention
exists to stop an agent inventing a product name for a system that has none; the source names
itself, so the real name wins. That is not a deviation.

## Two foundings in one day, and why both are recorded

| | |
| --- | --- |
| **Morning — from measurement** | Founded as `vega` from the app's own `:root` custom properties: the union of `reference/hubexo-rise/*/tokens.json` across all 18 verified captures — 120 properties, **zero value conflicts** between pages, 118 present on every page. |
| **Afternoon — re-based on source** | `packages/ui` was handed over as two extracted documents. Colour, radius, spacing, typography and breakpoint values are now the source's. |

The measurement pass was not wasted: the source **confirmed** every structural claim it had flagged
as "measured, not deduped" — `secondary`/`muted`/`accent` really are one value, `link` really equals
`accent-foreground`, `border`/`input`/`disabled` really share a value, `success`/`base-success`
really are one role, and only weights 400 and 500 are loaded. It also caught things a hand pass had
got wrong, which is why `components/nextgen.css` and the islands are generated, not authored.

## What the source resolved

- **A spacing scale.** Tailwind v4's default 4px scale, unmodified (`--spacing: 0.25rem`). The
  measurement pass could only ever see the base step — Tailwind generates the multiples at build
  time and they never reach `:root`, which left 54 measured padding rows with nothing to cite.
- **The radius ramp's real names**: `sm 6 · md 8 · lg 10 · xl 14 · full`, base `0.625rem`. The
  measurement pass had invented `radius-2/6/8/10/12/14/16/24` — the values overlapped, the names
  were wrong.
- **The type ramp**, and something more important than the numbers: there is **no raw `h1`/`p`
  styling anywhere in the product**. Three components — `Heading`, `Body`, `Caption` — own every
  text style platform-wide, each exposing size/weight/color props. A handoff should name the
  component and its prop, not a utility.
- **Breakpoints** (Tailwind defaults), absent entirely before — a capture at one viewport cannot
  reveal a breakpoint.
- **Component variants**, e.g. Button `default · destructive · secondary · ghost · link · select ·
  nude` × `default · sm · icon`, and that it is a pill platform-wide.
- **That the split into `vendor.*` was right**: every default Tailwind colour scale is explicitly
  deleted in `globals.css`, so anything scale-shaped on `:root` (Radix's greys, Sonner's toast
  palette) came from a component library, not from the product.

## ⚠ The one thing that does not reconcile

**The source's stated colours are not what production renders.** `foreground` is `#2B2B2B` in the
hand-over and `oklch(17.76% 0 0)` = `#111111` in all 18 captures — an 11-point lightness gap, far
beyond rounding. Conversion validated: `#808080` → Oklab L `0.5999` against the published `0.5989`,
round-trip exact.

Two candidate causes, and the evidence cannot separate them:

1. the hand-over states colours as **converted sRGB hex and never quotes the authored oklch**, so
   its conversions may simply be approximate; or
2. **repo HEAD is ahead of the deployed build** — no branch or commit was named, the Stage 1 fact
   outstanding since 2026-09-05.

Structure agrees strongly while values disagree with no clean systematic offset (five of six
sampled colours are lighter in the source, one darker), which is exactly the pattern both
explanations predict.

**Measured cost of choosing the source values** (the design owner's call, 2026-09-07):

| | before (measured values) | after (source values) |
| --- | --- | --- |
| Island colour rows with a token | 113 / 120 | **0 / 120** |
| Colours governed, per the console | 13 / 22 | **1 / 22** |
| Colour declarations resolving in `nextgen.css` | ~50 | **2** |
| `border-radius` rows with a token | 51 / 56 | **51 / 51** |
| `font-size` rows with a token | 120 / 120 | 120 / 120 |
| Masters resolving from the DS | 13 (`:root → DS`) | **0** — see below |

`tokenise-master.mjs` aliases a production declaration onto a token only when the two are
byte-equal, so with these values nothing aliases. The 13 masters that had been tokenised were
restored to their pure captures: they stay **pixel-true**, and they stop resolving from this build.
Leaving the stale layer in place would have been worse — it was a snapshot of the old values, so the
masters would have *looked* tokenised while no longer following the DS at all.

**Reading `packages/ui/src/styles/globals.css` directly — the authored oklch plus its commit — is
what settles this.** Direct repo access is still not granted: the repo answers 404 for
`maureen2026`, who is not an `olmero` org member (re-verified 2026-09-07).

## Using it

```
npm run build:tokens          # regenerate build/ from tokens.json (the SSOT)
```

`css_var` is read from the build, never kebab-cased by hand: the keys of `build/tokens.flat.json`
are the exported names minus the leading dashes, so `css_var = "--" + key`
(`color.brand.primary` → `--color-brand-primary`).

`components/nextgen.css` is **the resolvable component list** — a handoff part may reference
`nextgen/<name>` only for a name with a selector in it. It and `components/index.html` are both
**generated** by `gen_ds_components.py` from what the promoted masters actually render; do not
hand-edit either. Selectors target `[data-slot="…"]` because that is how the product's own markup
identifies its components.
