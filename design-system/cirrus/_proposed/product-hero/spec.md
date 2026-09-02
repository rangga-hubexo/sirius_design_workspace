# Product hero — proposed cirrus component (`product-hero`)

**Status: PROPOSED (NET-NEW).** Not governed — promotion out of `_proposed/` is a separate follow-up on the design owner's explicit instruction (AGENTS.md, asset & component runbook).

**Source of truth:** the manifest 3.1 island of `lattira-source/design-web/product-detail` (part `part-3`, callout 3). This file mirrors it for discoverability; when they disagree, the island wins.

**Provenance:** measured on the verified production capture `reference/lattira-source/product-detail/` (2026-08-31, 7/7 checks, pixel delta 0%).

## Spec

| Prop | Value | Token |
| --- | --- | --- |
| h1 title | `24px, Hubexo Product Font` | `--font-size-24` |
| verified badge text | `#347D3F on tint` | `--color-text-green` |
| Compare button | `teal outline, 4px radius` | `--color-brand-teal` — radius = --radius-base |
| card shadow | `rgba(219,224,222,.35) 0 3px 6px 0` | `--shadow-card` |

## States

base; verified-by-manufacturer badge present in the capture

## Copy

- **title**: Studio 3D™ Soundproof Interior Doors
- **badge**: Verified by manufacturer 2 months ago
- **compare**: Compare

## FE mapping

- target: `storefront product hero`
- rules: seed documents it
