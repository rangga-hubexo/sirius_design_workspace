# Related content tiles — proposed cirrus component (`content-tile`)

**Status: PROPOSED (NET-NEW).** Not governed — promotion out of `_proposed/` is a separate follow-up on the design owner's explicit instruction (AGENTS.md, asset & component runbook).

**Source of truth:** the manifest 3.1 island of `lattira-source/design-web/product-detail` (part `part-8`, callout 8). This file mirrors it for discoverability; when they disagree, the island wins.

**Provenance:** measured on the verified production capture `reference/lattira-source/product-detail/` (2026-08-31, 7/7 checks, pixel delta 0%).

## Spec

| Prop | Value | Token |
| --- | --- | --- |
| tile radius | `4px` | `--radius-base` |
| tile shadow | `rgba(219,224,222,.35) 0 3px 6px 0` | `--shadow-card` |
| title | `16px` | `--font-size-16` |

## States

base

## FE mapping

- target: `app-landing-page-content-tile`
- rules: seed documents it
