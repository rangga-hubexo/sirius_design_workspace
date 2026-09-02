# Site header — proposed cirrus component (`site-header`)

**Status: PROPOSED (NET-NEW).** Not governed — promotion out of `_proposed/` is a separate follow-up on the design owner's explicit instruction (AGENTS.md, asset & component runbook).

**Source of truth:** the manifest 3.1 island of `lattira-source/design-web/product-detail` (part `part-1`, callout 1). This file mirrors it for discoverability; when they disagree, the island wins.

**Provenance:** measured on the verified production capture `reference/lattira-source/product-detail/` (2026-08-31, 7/7 checks, pixel delta 0%).

## Spec

| Prop | Value | Token |
| --- | --- | --- |
| ground | `#321432` | `--color-brand-plum-deep` — same hex as Hubexo deepPlum (cross-product fact C-2 in the cirrus README) |
| primary action / links | `#007D9E` | `--color-brand-teal` |
| text on ground | `#ffffff` | `--color-text-white` |
| type | `Hubexo Product Font stack` | `--font-family-product` |

## States

base (1440), mobile (390), tablet (768) — reference/lattira-source/product-detail[-mobile|-tablet]

## Copy

- **market**: US
- **auth**: Sign in
- **nav**: Browse · BIM Library · I'm a manufacturer

## FE mapping

- target: `storefront app header (repo not handed over — products.lattira-source.frontendRepo pending)`
- rules: existing production component — seed documents it, no build work
