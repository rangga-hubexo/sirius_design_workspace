# Spec accordion — proposed cirrus component (`spec-accordion`)

**Status: PROPOSED (NET-NEW).** Not governed — promotion out of `_proposed/` is a separate follow-up on the design owner's explicit instruction (AGENTS.md, asset & component runbook).

**Source of truth:** the manifest 3.1 island of `lattira-source/design-web/product-detail` (part `part-6`, callout 6). This file mirrors it for discoverability; when they disagree, the island wins.

**Provenance:** measured on the verified production capture `reference/lattira-source/product-detail/` (2026-08-31, 7/7 checks, pixel delta 0%).

## Spec

| Prop | Value | Token |
| --- | --- | --- |
| panel shadow | `Material elevation-1 stack` | `--shadow-card-raised` |
| header text | `rgba(0,0,0,.87)` | `--color-text-high` |
| section h2 | `20px` | `--font-size-20` |

## States

base (panels as production ships them); open/closed variants are uncaptured extra states

## Copy

- **sections**: Application · Description · General information · Specification data - Wood doorsets · Sustainability data

## FE mapping

- target: `Angular Material mat-accordion (production)`
- rules: --mat-* component tokens stay app-owned
