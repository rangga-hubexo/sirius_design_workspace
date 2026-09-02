# Action tiles (download / BIM / add-to-collection) — proposed cirrus component (`action-tile`)

**Status: PROPOSED (NET-NEW).** Not governed — promotion out of `_proposed/` is a separate follow-up on the design owner's explicit instruction (AGENTS.md, asset & component runbook).

**Source of truth:** the manifest 3.1 island of `lattira-source/design-web/product-detail` (part `part-5`, callout 5). This file mirrors it for discoverability; when they disagree, the island wins.

**Provenance:** measured on the verified production capture `reference/lattira-source/product-detail/` (2026-08-31, 7/7 checks, pixel delta 0%).

## Spec

| Prop | Value | Token |
| --- | --- | --- |
| action colour | `#007D9E` | `--color-brand-teal` |
| tile tint | `#ECF5F7` | `--color-surface-teal-tint-soft` |
| radius | `4px` | `--radius-base` |

## States

base; hover/menus are uncaptured extra states

## Copy

- **actions**: Download · Add to collection

## FE mapping

- target: `app-download-action / app-add-to-collection-action / app-tile-actions`
- rules: seed documents production components
