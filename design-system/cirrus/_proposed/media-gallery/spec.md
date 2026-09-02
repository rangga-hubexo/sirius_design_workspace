# Media gallery — proposed cirrus component (`media-gallery`)

**Status: PROPOSED (NET-NEW).** Not governed — promotion out of `_proposed/` is a separate follow-up on the design owner's explicit instruction (AGENTS.md, asset & component runbook).

**Source of truth:** the manifest 3.1 island of `lattira-source/design-web/product-detail` (part `part-4`, callout 4). This file mirrors it for discoverability; when they disagree, the island wins.

**Provenance:** measured on the verified production capture `reference/lattira-source/product-detail/` (2026-08-31, 7/7 checks, pixel delta 0%).

## Spec

| Prop | Value | Token |
| --- | --- | --- |
| thumb radius | `4px` | `--radius-base` |
| surface | `#fafafa` | `--color-surface-near-white` |
| overlay scrim | `rgba(255,255,255,.8)` | `--color-surface-scrim-white` |

## States

base — 14 product images inlined in the baseline

## FE mapping

- target: `storefront media gallery/carousel`
- rules: seed documents it
