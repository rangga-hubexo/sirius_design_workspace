# NextGen — Design System for hubexo rise (Byggfakta Rise)

Shipped as **`@hubexo/ui`** from `github.com/olmero/nextgen-monorepo` → `packages/ui`.
Stack: **Tailwind v4 + Radix UI + CVA**.

**Transcribed from `packages/ui/src/styles/globals.css`** on branch `main` (blob `25ef2ad40`),
read directly on 2026-09-07 once repo access was granted.

## Leaf names are the source's own

`color.primary` → `--color-primary`, `radius.md` → `--radius-md`, `spacing` → `--spacing`,
`font.sans` → `--font-sans` — byte-for-byte what `@theme inline` exports and what the front end
writes. A handoff citing `--color-primary` needs no translation on the way to code, which is the
point of AGENTS.md's no-re-translation rule.

## Three passes in one day, and why the third is the one to trust

| | | |
| --- | --- | --- |
| 1 | **From measurement**, as `vega` | The app's own `:root` across all 18 verified captures — 120 properties, **zero value conflicts**, 118 on every page. Right values, invented names. |
| 2 | **From a hand-over document**, renamed `nextgen` | Right about the radius ramp's names. **Wrong about colour**, and it presented Tailwind defaults and component props as design-system tokens. |
| 3 | **From `globals.css`** | What is here now. |

Pass 2 stated colours as **converted sRGB hex** and never quoted the authored oklch: it gave
`foreground` as `#2B2B2B` where the authored value is `oklch(0.1776 0 0)` = `#111111`. Adopting
those hexes cost **120 of 120** island colour rows their token, dropped the console from 13/22
colours governed to 1/22, and left the 12 masters unable to alias anything — `tokenise-master.mjs`
aliases only on byte-equality.

Reading `globals.css` settled it in one line: **every authored oklch is exactly what the captures
measured.** The capture-founded values were right all along, and pass 3 restores them —
colour is back to **114 of 120** rows (the six are alpha variants the source does not declare
either) and all 12 masters resolve from the DS again at 0% pixel change.

The lesson is recorded because it will recur: **a second-hand extraction is not the source, and a
converted hex is not an authored value.**

## What the source actually declares — and what it does not

- **Radius is derived, not a ramp.** `@theme inline` computes `sm = max(radius − 4px, 0)`,
  `md = radius − 2px`, `lg = radius`, `xl = radius + 4px` from `--radius: 0.625rem`. Resolved here
  to the literals those produce (6/8/10/14px), but the derivation is the contract. **There is no
  `--radius-full`** — a fully-rounded corner is Tailwind's `rounded-full`, not a DS token.
- **Spacing is one value**: `--spacing: 0.25rem`. Tailwind generates every multiple at build time,
  which is why they never reach `:root` and why a measured 10px padding maps to no token at all.
- **There are no font-size tokens.** Three components — `Heading`, `Body`, `Caption` — own every
  text style and take size as a **prop**. A handoff must name the component and its prop. Two
  weights are loaded via `@font-face`: 400 and 500, every weight the captures measured.
- **There are no breakpoint tokens.** Tailwind defaults, inherited unmodified.
- 22 default Tailwind colour scales are set to `initial`, so semantic tokens are the only colours
  the product ships — which is why Radix's greys and Sonner's toast palette sit under `vendor.*`.
- The chart colours carry the source's own comment: *"No values set in the design system for these
  colors."*

Everything Tailwind supplies rather than the DS is kept under `_tailwindDefaults` and
`_componentTypography` — outside the token namespace, so a measured value can be explained
without inventing a token for it.

## Using it

```
npm run build:tokens          # regenerate build/ from tokens.json (the SSOT)
```

`css_var = "--" + key` of `build/tokens.flat.json`, read from the build and never kebab-cased by
hand.

`components/nextgen.css` is **the resolvable component list** — a handoff part may reference
`nextgen/<name>` only for a name with a selector in it. It and `components/index.html` are both
**generated** by `gen_ds_components.py` from what the promoted masters actually render; do not
hand-edit either. Selectors target `[data-slot="…"]`, which is how the product's own markup
identifies its components.
