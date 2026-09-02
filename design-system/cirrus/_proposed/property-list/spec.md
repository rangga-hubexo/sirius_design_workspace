# Property list — proposed cirrus component (`property-list`)

**Status: PROPOSED (NET-NEW).** Not governed — promotion out of `_proposed/` is a separate follow-up on the design owner's explicit instruction (AGENTS.md, asset & component runbook).

**Source of truth:** the manifest 3.1 island of `lattira-source/design-web/product-detail` (part `part-7`, callout 7). This file mirrors it for discoverability; when they disagree, the island wins.

**Provenance:** measured on the verified production capture `reference/lattira-source/product-detail/` (2026-08-31, 7/7 checks, pixel delta 0%).

## Spec

| Prop | Value | Token |
| --- | --- | --- |
| label (h4) | `14px, #757575` | `--font-size-14` — colour = --color-text-grey-75 |
| value text | `rgba(0,0,0,.87)` | `--color-text-high` |

## States

base

## Copy

- **labels**: Color · Finish · Material · Shape · Length · Width · Height · Uniclass · USMS

## FE mapping

- target: `cirrus-property-guidance (the app's own component namespace is already 'cirrus-')`
- rules: seed documents it
