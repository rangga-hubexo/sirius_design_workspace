# Vega — Design System for hubexo rise (Byggfakta Rise)

**Status: PROVISIONAL — founded from measurement, 2026-09-07.**

Vega is the design system bound to the product `hubexo-rise` (byggfakta.hubexo.com).
Named by the design owner under the AGENTS.md star-name convention (Vega, α Lyrae), so —
unlike `cirrus` and `nimbus` — this name carries no recorded deviation.

## Where the values come from

Not from source. `github.com/olmero/nextgen-monorepo` is private and access was not granted
(verified three ways 2026-09-05: not an org member, repo 404 authenticated, scope ≠ membership).

Every value is transcribed 1:1 from the **application's own `:root` custom properties**, taken
from the union of `reference/hubexo-rise/*/tokens.json` across **all 18 verified captures**:

| Fact | Value |
| --- | --- |
| Custom properties observed | 120 |
| Value conflicts between pages | **0** |
| Present on all 18 pages | 118 |
| Tokens in `build/tokens.flat.json` | 145 |
| Component families measured | 30 (77 distinct `data-slot` values) |

Zero conflicts across 18 independently captured pages is why this founding is trustworthy: the app
ships a **Tailwind v4 + shadcn/ui** token layer, so these are *authored* tokens, not scraped pixels.

## What is deliberately not here

- **A spacing scale.** Production declares exactly one spacing property (`--spacing: .25rem`, the
  Tailwind v4 base step). The 1..N steps are generated at build time and never reach `:root`.
  Inventing them would be fabrication — resolve when repo access lands.
- **The Tailwind `--color-*` layer.** Evidenced here by `--color-constructionStarts` referencing
  `--color-chart-2`, but tokens not declared on `:root` are not observable from a capture.
- **Third-party defaults as brand tokens.** Radix's gray scale and Sonner's dark toast palette are
  recorded under `vendor.*` so the capture is fully accounted for, but they are kept out of
  `color/radius/shadow/font` and therefore out of the Tailwind preset. Do not design against them.

## The open question this hangs on

`capture.config.json` records it: a Swedish product (byggfakta.hubexo.com) building from a
**Swiss-org** `nextgen` monorepo suggests a shared multi-market platform. If that turns out to be
true, Vega may need to merge into — or be renamed to — a shared Hubexo DS. Founding ahead of that
answer was the owner's explicit call (2026-09-07), same precedent as cirrus and nimbus.

**To unblock:** an `olmero` org admin grants read on the repo, and the team names the branch/tag
matching the deployed build of byggfakta.hubexo.com.

## Using it

```
npm run build:tokens          # regenerate build/ from tokens.json (the SSOT)
```

`css_var` is read from the build, never kebab-cased by hand: the keys of
`build/tokens.flat.json` are the exported names minus the leading dashes, so
`css_var = "--" + key` (`color.brand.primary` → `--color-brand-primary`).

`components/vega.css` is **the resolvable component list** — a handoff part may reference
`vega/<name>` only for a name with a selector in that file. There are no component folders.
Selectors target `[data-slot="…"]` because that is how the product's own markup identifies
components; a rule here applies to the real rendered app.
