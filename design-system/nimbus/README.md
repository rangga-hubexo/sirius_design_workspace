# Nimbus — Design System for Lattira Spec

**Product:** `lattira-spec` (the Nimbus app, app-dev.nimbus.thenbs.cloud — dev environment; no
production URL yet). **Founded 2026-09-01.**

## Naming deviation (deliberate)

AGENTS.md rules DS codenames to be neutral star names, never product names (`atlas`, `antares`).
**`nimbus` breaks that rule on purpose:** it is the upstream platform's own name, chosen by the
design owner (Maureen, 2026-09-01) with the trade-off understood. Recorded here, in `ds.json`,
and in the founding PR — never silently.

## Provenance

| What | Where |
| --- | --- |
| Source repo | `https://thenbs.visualstudio.com/Nimbus/_git/nimbus-api` (despite the name, the product monorepo) |
| App | `nx/apps/nimbus-app` (Angular, nx workspace) |
| Branch | `dev` @ `dc57460082` — the azure-pipelines dev artifact (`nimbus-app-dev`) that deploys to app-dev |
| Token source | `src/assets/styles/Utilities/Variables/{colours,fonts,borders,spacing,elements}.scss` |
| Theme | `src/assets/styles/Themes/nbs-theme.scss` — **Angular Material M2** (`mat.m2-define-palette`): primary = brand.secondary `#5f0087`, accent = cta.primary `#007d9e`, warn = add.failure `#af130e`; typography config on `$nbs-font` |
| Ground truth | `reference/lattira-spec/my-projects/` — verified capture (7/7 checks, 0.821% pixel delta) |

## Transcription rules

- Leaf names keep the production `$nbs-*` names minus the `nbs-` prefix (`$nbs-cta-primary` → `color.cta.primary`).
- SASS-derived values are resolved to literals (SASS `darken`/`lighten` = HSL lightness ± points;
  `fade-out(c, a)` = alpha −a). Each group `_note` records the derivation.
- `light`/`hint` style aliases were normalised: `*-light` (alpha fades) became `*-soft`,
  `*-dark` (10% darkens) became `*-strong`, so `color.dark.*` can be the dark-MODE tree without
  name collisions.

## Cross-check against the capture (2026-09-01)

Every colour the verified capture measured resolves to a token, except:

- `rgba(0,0,0,.54)` / `rgba(0,0,0,.87)` — Angular Material default ink (third-party, not NBS).
- `#34495e` — avatar palette literal in `nbs-avatar.component.ts` (component-level, not a theme token).

The capture's "fractional" font sizes (12.25 / 15.75 / 17.5 / 26.25px) are the rem scale on the
**14px root** (`$nbs-font-size: 14px`) — designed values, not drift.

## Not tokens (on purpose)

- The 1,139 `--mat-*` custom properties in the capture are Angular Material's runtime theming
  output — generated FROM this theme, not authored. They are never transcribed.
- Component-level radii compositions seen in capture (`28px` pill, `8px 8px 0 0` tab, `50%`/`100%`
  circles) are component geometry, documented in `components/nimbus.css` as roles, not palette.

## Build

Edit `tokens.json`, then `npm run check`-adjacent flow: `npm run build:tokens` regenerates
`build/tokens.css`, `build/tailwind.preset.js`, `build/tokens.flat.json`. `css_var` for handoffs
comes from `build/tokens.flat.json` keys: `css_var = "--" + key`.


## Component layer growth — 2026-09-02

On the design owner's instruction, the roles the six seed handoffs defined were promoted out of
`_proposed/` into `components/nimbus.css`: app-bar, tab-nav, search-field, select, cookie-banner,
page-header, data-grid, empty-state, icon-button, outlined button, prose, link, table. Values are
the measured `spec[]` entries from the handoff islands — source cited per role in the CSS. The six
islands were lifted to `kind: "parts"` (v1.0.1) with `fe_mapping.target` filled from
`nimbus-api@dev` and classifications confirmed REUSE.
