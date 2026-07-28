# Atlas — Design System LeadManager (construction)

Applies to product slug **`leadmanager`** (TNLM / LeadManager, APAC).

| What | Where |
| --- | --- |
| Machine-readable token SSOT | [tokens.json](tokens.json) |
| Generated for front-end | [build/](build/) — `npm run build:tokens` |
| Live component gallery | [components/index.html](components/index.html) |
| Adopted shared icons | [ds.json](ds.json) → `icons[]` |
| This document | production **provenance** — why each value is what it is |

> **Provenance record, not a source.** Every value, name, and pattern below is transcribed from `hubexo/frontendweb_react_tnlm` → **`apps/leadmanager`** as it exists today. It documents where each token came from in production and which token plays which role. The machine-readable source of truth is **`tokens.json`** — when this document and `tokens.json` disagree, `tokens.json` wins and this document needs re-syncing. When *production code* changes, update both.

> **Known gap.** Atlas has no component CSS layer yet — Antares has `components/antares.css`, Atlas only has the gallery. The gallery's classes are gallery-scoped, so the first LeadManager page to be designed needs `components/atlas.css` extracted from it first. No LeadManager page exists in this repo yet, so nothing is blocked today.

**Application:** Hubexo / TNLM LeadManager (multi-region: APAC + US)
**Source repo:** `hubexo/frontendweb_react_tnlm` — Turborepo + pnpm monorepo (`apps/leadmanager` = APAC, `apps/onebid` = US)
**Tech stack:** Material UI v5 · Emotion (CSS-in-JS) · SCSS Modules · Custom TNLM font-icon set (214 glyphs) · React 19 + TypeScript + Vite 7 (rolldown)

**Authoritative source files** (all under `apps/leadmanager/src/`)

| File | Owns |
|---|---|
| `layout/theme/MainThemeMUI5.ts` | MUI palette, typography variants, breakpoints, shadow scale, all component overrides |
| `styles/colors.ts` | Color tokens (TypeScript exports) |
| `styles/_variables.scss` | SCSS variables (fonts, sidebar width, shadow, radius) |
| `styles/_colors.scss` + `app/index.scss` | CSS custom properties (`--token`) — the `:root` block in `app/index.scss` holds the real hex values |
| `styles/custom.scss` | Global utilities, scrollbar, popover, status badges, link styles |
| `styles/fonts.scss` + `styles/fonts/` | `@font-face` (Proxima Nova family) |
| `styles/_tnlm-font.scss` | Icon glyph set (214 icons, `tnlm-icon` font) |
| `components/TNLM*`, `components/section/` | Component library (~55 components) |
| `layout/main-apac/` + `layout/main-us/` | Page shell (sidebar, topbar, content container) per region |

> **⚠️ Multi-region note:** `apps/leadmanager` (APAC) and `apps/onebid` (US) are currently **byte-identical** in their theme and color files — the two apps launched as full source mirrors and will diverge over time. Region is pinned at build time via the `__APP_APAC__` / `__APP_US__` compile-time flags in each app's `vite.config.ts` (no runtime detection). This document describes `leadmanager`; treat it as valid for `onebid` until the files diverge.

---

## Table of Contents

1. [Foundations](#1-foundations)
2. [Color System](#2-color-system)
3. [Typography](#3-typography)
4. [Spacing](#4-spacing)
5. [Radius, Elevation & Borders](#5-radius-elevation--borders)
6. [Layout & Page Shell](#6-layout--page-shell)
7. [Z-Index & Layering](#7-z-index--layering)
8. [Motion](#8-motion)
9. [Iconography](#9-iconography)
10. [Components](#10-components)
11. [Status & Semantic Visuals](#11-status--semantic-visuals)
12. [Form Patterns](#12-form-patterns)
13. [Composition Patterns](#13-composition-patterns)
14. [Naming Conventions](#14-naming-conventions)
15. [Accessibility Notes](#15-accessibility-notes)
16. [Figma Setup Checklist](#16-figma-setup-checklist)
17. [Quick Reference](#17-quick-reference)
18. [Known Inconsistencies](#18-known-inconsistencies)

---

## 1. Foundations

### 1.1 Base unit & rem → px conversion

The root font-size is overridden in the MUI `CssBaseline`:

```
html { font-size: 0.875rem; line-height: 1.43; }   /* 0.875 × 16px = 14px */
body { font-size: 1rem;     line-height: 1.429rem; } /* 1rem == 14px */
```

- **`1rem = 14px`** throughout the app (not the browser default 16px). Every `rem` value in `MainThemeMUI5.ts` is written against this 14px base — that is why the typography comments read `1rem // 14px`, `3.429rem // 48px`, etc.
- The **icon font** uses a separate base: `TNLMIcon` documents `1em == 16px` and sizes glyphs in `em`.
- Default line-height ratio is **1.43** (applied to nearly every type step as `size × 1.43`).

### 1.2 MUI spacing factor

MUI's default spacing factor (`8px`) is unchanged. So any `sx` spacing shorthand converts as `n × 8px`:

| `sx` value | px |
|---|---|
| `0.5` | 4 |
| `1` | 8 |
| `1.5` | 12 |
| `2` | 16 |
| `3` | 24 |

### 1.3 Default font

Body text is **Roboto** (`$font-regular: "Roboto", sans-serif`), applied on `body` in `app/index.scss` with `-webkit-font-smoothing: antialiased`. The **Proxima Nova** family (Regular / Semibold / Bold / Light) is loaded via `@font-face` for branded headings and specific UI (see §3.1).

### 1.4 Multi-region awareness

Region is a compile-time flag, not runtime. When mocking a screen, pick the correct region shell:
- **APAC (LeadManager):** `layout/main-apac/`
- **US (OneBid):** `layout/main-us/`

Both shells exist inside each app; the active one is selected by `__APP_APAC__` / `__APP_US__`.

---

## 2. Color System

### 2.1 Where each token lives

The same palette is declared in three parallel places — keep them in sync:

| Layer | File | Form |
|---|---|---|
| TypeScript (imported by theme & components) | `styles/colors.ts` | `export const redBci = "#ff0000"` |
| CSS custom properties (real hex) | `app/index.scss` `:root` | `--redBci: #ff0000` |
| SCSS aliases (reference the CSS vars) | `styles/_colors.scss` | `$redBci: var(--redBci)` |
| SCSS literals (legacy, hard-coded) | `styles/_variables.scss` | `$red-bci: #ff0000` |

> `colors.ts` is the widest set (69 exports). `app/index.scss` `:root` exposes the CSS-variable subset actually themable at runtime.

### 2.2 Brand — Red

| Token (`colors.ts`) | Hex | Usage |
|---|---|---|
| `redBci` | `#ff0000` | **Primary brand color.** MUI `palette.primary.main` AND `palette.error.main`. Buttons, active nav icon, dialog titles, pagination arrows, required marks. |
| `redLight` | `#ffe8e8` | Light red tint — "latest project" cell, soft badges. |
| `redLightSoft` | `#fff0f1` | Softer red tint. |
| `redBorder` | `#DA007C` | Magenta-red border accent. |
| `purpleBadge` | `#DF007E` | Badge magenta. |
| `pinkLight` | `#FFF3F3` | Pink background wash. |
| `lightMagenta` | `#FFEBED` | "Without alert" badge background. |

> ⚠️ `redBci` (`#ff0000`) doubles as both **primary** and **error** in the MUI palette — there is no distinct error red. Don't rely on hue alone to distinguish brand vs error (see §15).

### 2.3 Greys (light → dark)

| Token | Hex | Usage |
|---|---|---|
| `white` | `#fff` | Surfaces, cards, sidebar, topbar, inputs. |
| `ghostWhite` | `#F7F6F9` | Off-white wash. |
| `greyLighter` | `#f9fafc` | Lightest grey background. |
| `greyLighter2` | `#f6f7fa` | |
| `greyLight` | `#f7f7f7` | App body background (SCSS). |
| `greyTableStripped` | `#f7f8fa` | Table zebra striping. |
| `backgroundBlue` | `#F5F7FA` | **App content background** (`body { background: #f5f7fa }`). |
| `gray94` | `#f0f0f0` | Sidebar border, `.tnlm-alert` default bg. |
| `greyDefault` | `#f3f3f3` | |
| `greyRegular` | `#e0e0e0` | **Most common border color** (`#E0E0E0`): cards, dividers, dialog title/action borders, tooltip border. |
| `lightGray` | `#E8E8E8` | Input notched-outline border, Section header divider. |
| `greyBorder` | `#E5E5E5` | |
| `newGray` | `#cac8c8` | Checkbox / radio unchecked color. |
| `greyTableBorder` | `#ced3d8` | Table borders. |
| `greyMain` | `#b0b0b0` | |
| `greyCoolBci` | `#808080` | Secondary text, input placeholders, visited-link grey. MUI `palette.secondary.main`. |
| `greyText` | `#6a6a73` | Muted text. |
| `black` | `#454550` | **Primary text color.** MUI `text.primary`, `text.secondary`, `info.main`, `bci-black.main`, `secondary.dark`. |

### 2.4 Semantic accents

| Token | Hex | Role |
|---|---|---|
| `green` | `#0da738` | **Success** (`palette.success.main` & `.light`). Task complete/upcoming/today badges. |
| `tortoise` | `#03989e` | **Warning** (`palette.warning.main`) — teal, not amber. |
| `tortoiseLight` | `#d8f4f5` | Warning light / circle-icon background. |
| `blue` | `#215d95` | Links (`a { color }`), bid-price text. |
| `blueLight` | `#ecf7ff` | |
| `bciBlue` | `#0039ff` | `.blue-linked` links, info-alert accent (`rgba(0,57,255,…)`). |
| `bciAqua10` | `#e4f8f9` | Version-cell background. |
| `magenta` | `#ff7676` | |
| `darkPurple` | `#7b1fa2` | Monthly-alert label. |
| `lightPurple` | `#f3e5f5` | Monthly-alert background. |
| `hubexoPurple` | `#4D175A` | Hubexo brand purple. |
| `purpleBright` | `#AE3CCA` | |
| `infoMain` | `#9593F0` | Periwinkle info accent. |
| `backgroundOrange` | `#FF9F4333` | Orange wash (with alpha). |

### 2.5 MUI palette mapping (`MainThemeMUI5.ts`)

| MUI palette slot | Token → hex |
|---|---|
| `primary.main` | `redBci` `#ff0000` |
| `secondary.main` | `greyCoolBci` `#808080` |
| `secondary.dark` | `black` `#454550` |
| `secondary.light` | `greyRegular` `#e0e0e0` |
| `secondary.contrastText` | `greyLight` `#f7f7f7` |
| `info.main` | `black` `#454550` |
| `warning.main` / `.light` | `tortoise` `#03989e` / `tortoiseLight` `#d8f4f5` |
| `success.main` / `.light` | `green` `#0da738` |
| `error.main` | `redBci` `#ff0000` |
| `bci-black.main` *(custom)* | `black` `#454550` |
| `text.primary` / `.secondary` | `black` `#454550` |

> **Custom palette entry:** `"bci-black"` is registered as a full palette color and a `Button` color override (`<Button color="bci-black" variant="outlined">` → white bg, `lightGray` border).

---

## 3. Typography

### 3.1 Font families (`_variables.scss`, `fonts.scss`)

| SCSS var | Family |
|---|---|
| `$font-regular` | `"Roboto", sans-serif` — **default body font** |
| `$font-prox-reg` | `"Proxima Nova Regular", sans-serif` |
| `$font-prox-semibold` | `"Proxima Nova Semibold", sans-serif` |
| `$font-prox-bold` | `"Proxima Nova Bold", sans-serif` |
| `$font-prox-light` | `"Proxima Nova Light", sans-serif` |

Proxima Nova is self-hosted (`.otf`, `.ttf`, `.woff`, `.woff2` in `styles/fonts/`). ESRI map widgets force `"Roboto", "Helvetica", "Arial", sans-serif`.

### 3.2 Type scale (custom MUI variants)

All values assume **1rem = 14px**. Line-height = `size × 1.43`.

| Variant | rem | px | Line-height (rem) |
|---|---|---|---|
| `xxxxxLarge` | 3.429 | 48 | 4.286 |
| `xxxxLarge` | 2.857 | 40 | 4.086 |
| `xxxLarge` | 2.286 | 32 | 3.271 |
| `xxLarge` | 1.714 | 24 | 2.451 |
| `xLarge` | 1.571 | 22 | 2.247 |
| `large` | 1.43 | 20 | 2.042 |
| `subtitle1` | 1.285 | 18 | 1.837 |
| `subtitle2` | 1.143 | 16 | 1.635 |
| `caption` | 1.0 | 14 | 1.429 |
| `body2` | 0.929 | 13 | 1.328 |
| `body1` | 0.857 | 12 | 1.224 |
| `body3` | 0.786 | 11 | 1.124 |
| `small` | 0.714 | 10 | 1.021 |

> **Custom variants** `xxxxxLarge…large`, `body3`, `small` are declared via TypeScript module augmentation and usable as `<Typography variant="body3">`. Note the scale is **inverted** from MUI defaults: `caption` (14px) is larger than `body1` (12px) and `body2` (13px).
> ⚠️ `custom.scss` overrides `.MuiTypography-body1` to `font-size: 12px; line-height: 16.06px; letter-spacing: 0.00938em` — matching the variant.
> Global `MuiTypography` override sets `letter-spacing: 0`.

### 3.3 Font weights

Common weights in use: **400** (regular), **600** (semibold — section/popover headers), **700 / bold** (buttons, dialog titles, nav titles, `.label-bold`). Buttons force `font-weight: 700`.

### 3.4 Heading hierarchy guide

| Purpose | Variant | Weight |
|---|---|---|
| Page/hero number | `xxxxxLarge` / `xxxxLarge` | — |
| Section title (in `Section.Header`) | `subtitle2` (16px) | 700 |
| Dialog title | 16px | 700, color `redBci` |
| Topbar page title | `subtitle2` | bold |
| Body copy | `body1` (12px) / `body2` (13px) | 400 |
| Fine print | `body3` (11px) / `small` (10px) | 400 |

---

## 4. Spacing

### 4.1 Standard scale

Driven by the MUI 8px factor (see §1.2). Prefer `sx` shorthands (`p`, `m`, `gap`) over hard-coded px.

### 4.2 Component-specific paddings (from theme & components)

| Element | Padding / spacing |
|---|---|
| Button | `5px 16px`, `minWidth: 32` |
| IconButton (small) | `3px`, font-size `1.125rem` |
| OutlinedInput input | `8.145px 10px`, font-size `14px` |
| Checkbox | `6.5px` (`.nopadding` → 0) |
| Dialog title | `20px 22px` |
| Dialog actions | `21px 31px` |
| Card content | `12px` |
| `Section` header | `py: 2` (16), `mx: 2` (16) |
| `Section` body | `p: 2` (16) |
| `TNLMPaper` | `padding: 3` (24) |
| `.box-icon` | `8px` |
| `.tnlm-popover` header/footer/body | `12px` |
| Sidebar | `p: 1` (8), `gap: 1` |

---

## 5. Radius, Elevation & Borders

### 5.1 Border radius

| Token / value | px | Usage |
|---|---|---|
| `$border-radius-regular` | **8** | The default radius. Cards, buttons (`.btn`), popovers, chips, dialogs, `Section`, `TNLMPaper`, contact-status. |
| `sx borderRadius: 2` | 8 (2 × 4px base) | Section / Paper (MUI `shape.borderRadius` default = 4). |
| `sx borderRadius: 0.7` | ~2.8 | Sidebar nav item hover square. |
| `10px` | 10 | `.version-cell`, `.latest-project-cell`, `.tnlm-alert.label` pills. |
| `4px` | 4 | `.batch` badge, watchlist button, animated btn-icon. |
| `50%` | circle | `.circle-icon`, `.tnlm-alert.circle`, `.batch .tnlm-icon`. |
| `15px` | 15 | Scrollbar thumb. |

### 5.2 Elevation / shadow scale

The MUI `shadows` array is customized at low indices (`shadows[6]…[24]` keep MUI defaults):

| Index | Value | Used by |
|---|---|---|
| `1` | `0px 0px 1px rgba(0,0,0,.25), 0px 1px 2px rgba(0,0,0,.10)` | subtle lift |
| `2` | `rgba(0,0,0,.08) 0px 0px 2px 1px` | **TNLMPaper** |
| `3` | `rgba(0,0,0,.25) 0px 0px 1px, rgba(0,0,0,.1) 0px 1px 1px` | |
| `4` | `0px 0px 1px rgba(0,0,0,.25), 0px 1px 1px rgba(0,0,0,.10)` | |
| `5` | `0px 2px 5px 0px rgba(0,0,0,.08)` | **Section** (`boxShadow: 5`) |

Other named shadows:
- `$box-shadow-regular` = `2px 2px 10px rgba(0,0,0,0.05)` — `.card`, MUI `Card` override.
- `.tnlm-popover` = `2px 2px 50px rgba(0,0,0,0.1)`.
- Topbar = `0 2px 4px #e0e0e0`.
- MUI `Dialog` paper = **no shadow** (`boxShadow: none`); `.MuiButton-contained` = **no shadow**.

### 5.3 Border colors (most common → least)

1. `#E0E0E0` (`greyRegular`) — cards, dividers, dialog title/actions, tooltip, `hr`, chips-container.
2. `#E8E8E8` (`lightGray`) — input outline, disabled input, `Section` header divider.
3. `#ced3d8` (`greyTableBorder`) — tables.
4. `#f0f0f0` (`gray94`) — sidebar.

### 5.4 Card vs TNLMPaper vs Section — which to pick

| Component | Radius | Shadow | Border | When to use |
|---|---|---|---|---|
| MUI `Card` (`TNLMCard`) | 8px | `2px 2px 10px rgba(0,0,0,.05)` | `1px #E0E0E0` | Generic bordered card. |
| `TNLMPaper` | 8px | `0 0 2px 1px rgba(0,0,0,.08)` | none | Borderless featured surface, `padding:3`, `space-between` row. |
| `Section` (`components/section`) | 8px | `shadows[5]` | header divider only | Titled content block with `Section.Header` + `Section.Body`, built-in skeleton loading. |

---

## 6. Layout & Page Shell

### 6.1 App skeleton (logged-in pages) — `layout/MainLayout.scss`

```
.main-layout-wrapper (flex column, height 100vh)
 └─ #main-layout (flex row, flex:1, overflow auto)
     ├─ #app-sidebar        (fixed 60px rail)
     └─ .main-layout-content (width: calc(100% - 60px))
         ├─ #app-topbar
         └─ .main-content → .main-content-container
```

### 6.2 Sidebar — `layout/main-apac/widgets/sidebar.tsx`

- **Width `60px`** (`$width-sidebar`), `bgcolor: white`, `border: 1px #f0f0f0`, `position: sticky; top: 0`, `zIndex: 10`, `p: 1`, `gap: 1`.
- Vertical icon rail. Logo at top (`height: 40`), spacer, then nav items.
- Nav item: `aspectRatio 1/1`, `borderRadius: 0.7`, hover/active `bgcolor: rgba(0,0,0,0.05)`.
- Icon: `TNLMIcon size={1.8}`, **active route → `redBci`**, inactive → `black`. Right-placed tooltip label (primary color, bold).
- Hidden below `md` (`display: { xs: none, md: flex }`).

### 6.3 Topbar — `layout/main-apac/widgets/topbar.tsx`

- `bgcolor: white`, **height `52` (xs) / `60` (md)**, `zIndex: 9`, `boxShadow: 0 2px 4px #e0e0e0` (unless route sets `NoShadow`).
- Left: mobile drawer trigger + page title (`subtitle2`, bold). Right: injected `children` (profile, notifications, etc.).

### 6.4 Main content container

`.main-layout-content` = `calc(100% - 60px)` wide, flex column. App content background is `#f5f7fa` (`backgroundBlue`).

### 6.5 Breakpoints (`MainThemeMUI5.ts`)

| Key | px |
|---|---|
| `xs` | 0 |
| `sm` | 600 |
| `tablet` *(custom)* | 768 |
| `md` | 900 |
| `lg` | 1200 |
| `xl` | 1536 |
| `xxl` *(custom)* | 2560 |

Plus CSS var `--breakpoint-mobile: 900`. `md` (900) is the primary mobile↔desktop cutover (sidebar appears at `md`).

---

## 7. Z-Index & Layering

| Layer | z-index | Source |
|---|---|---|
| Sidebar | `10` | `sidebar.tsx` |
| Topbar | `9` | `topbar.tsx` |
| `.global-overlay` | `2` | `custom.scss` (bg `rgba(0,0,0,0.5)`) |
| `.hide-fixed` | `-100` | off-screen utility |
| MUI Popover backdrop | `rgba(0,0,0,.2)` scrim | theme override |
| Snackbar container | offset `top: 54px` | `.notistack-SnackbarContainer` |

MUI's default modal/drawer/tooltip z-indices are otherwise unchanged.

---

## 8. Motion

Motion is deliberately light — mostly MUI defaults.

- **Accordion:** `slotProps.transition.unmountOnExit: true` (content unmounts when collapsed); `MuiAccordionSummary` min-height forced to `0`.
- **Animate.css** (`animate.min.scss`) is imported globally for utility keyframe classes.
- `.btn-icon.animated`: `animation-duration: 2.5s; iteration-count: infinite`.
- Links: hover → `text-decoration: underline` (no color transition defined).
- Swiper carousels (imported CSS) use their own pagination/navigation transitions.

No custom global transition tokens are defined; use MUI's standard `theme.transitions` when animating.

---

## 9. Iconography

### 9.1 `TNLMIcon` — `components/TNLMIcon/index.tsx`

```tsx
<TNLMIcon icon="folder" size={1.2} color={redBci} className="menu" />
```

- Renders `<i class="tnlm-font {icon}">` using the custom `tnlm-icon` font.
- Props: `icon` (glyph name), `size` (em, **default `0.9`**), `color`, `className`, `title`, `style`.
- **`1em == 16px`** for the icon font specifically.

### 9.2 Sizing convention (em)

| `size` | ≈ px | Typical use |
|---|---|---|
| `0.9` (default) | ~14 | inline text icons |
| `1.2` | ~19 | Section header icons |
| `1.8` | ~29 | sidebar nav icons |

### 9.3 Color usage

Icons inherit via the `color` prop. Active/brand = `redBci`; default = `black`; muted = `greyCoolBci`.

### 9.4 Icon catalogue (`styles/_tnlm-font.scss`)

**214 glyphs**, glyph range `\e900+`, referenced as `.tnlm-font.<name>`. Names (partial, alphabetical-ish by declaration):

`add`, `add-new`, `add-keyaccount`, `admin`, `alert-i`, `alert-list`, `alert-msg`, `alert-paper`, `all-menu`, `analytix`, `announcement`, `app`, `archive`, `arrow-back`, `arrow-down`, `arrow-left`, `arrow-right`, `arrow-up`, `arrow-round-left`, `arrow-round-right`, `article`, `available`, `bar-chart`, `basic`, `bci-researcher`, `bci-text`, `bell-o`, `bold`, `book-open`, `bookmark`, `briefcase`, `building`, `building-element`, `burger`, `calendar`, `category`, `chart`, `chart-line`, `chart-pie`, `check-empty`, `check-full`, `clock`, `close`, `collapse-all`, `company-contact`, `comparison`, `comparison-copy`, `contact`, `contact-role`, `custom-link`, `da-number`, `data`, `data-form`, `deal_data_field`, `development-type`, `diamond-fill`, `diamond-line`, `diamond-twins`, `dictionary`, `dnd`, `document`, `dollar`, `dollar-paper`, `download`, `download-2`, `eco`, `email-bounce`, `enquiries`, `enter`, `error-solid`, `expand`, `expand-all`, `export`, `export-files`, `eye-slashes`, `fax`, `feature`, `files`, `files-o`, `filter`, `floor-area`, `folder`, `follow-up-complete`, `followup-today`, `fullpage`, `fullpage-exit`, `gavel`, `government-id`, `green`, `group-companies`, `help-circle`, `history`, `home`, `home-o`, `hubexo-icon`, `image`, `info-o`, `interest`, `italic`, `keyaccount`, `lead-manager`, `leaderboard`, `link`, `live-tutorial`, `location-point`, `lock`, `login`, `lost`, `mail`, `map`, `map-o`, `map-pin`, `master-plan`, `metric`, `miniCompany`, `more-app`, `moved-folder`, `navigation-pointer`, `next`, `notification`, `notification-active`, `notification-o`, `number`, `open-in-new`, `option`, `order-list`, `order-number`, `other`, `ownership-type`, `paper-arrow-out-export`, `pen`, `pencil-edit-list`, `person`, `person-group`, `phone`, `pin`, `pipeline-empty`, `pipeline-myfolder`, `place`, `place-o`, `policy`, `postcode-o`, `prev`, `printer`, `progress`, `project`, `project-id`, `projectpipeline`, `quoted`, `related-contact`, `relationship-mapping`, `researcher-note`, `researcher-remark`, `resolved`, `role`, `saved-search`, `search`, `search-2`, `search-function`, `setting`, `share`, `sheet`, `sign-out`, `site`, `site-area`, `site-unit`, `sort`, `sort-table`, `sort-table-asc`, `sort-table-desc`, `stage`, `status`, `storey`, `strike-through`, `strip`, `subfolder-o`, `suggestion`, `survey`, `survey-insight`, `task`, `task-all`, `task-complete`, `task-o`, `task-overdue`, `task-today`, `task-upcoming`, `telephone`, `tender-status`, `thumbdown`, `tick-mark`, `total-matched-project`, `town`, `trash`, `trophy`, `tutorial-checked`, `type`, `underlinev`, `user-check`, `user-enquiries`, `user-happiness`, `user-o`, `user-plus`, `version`, `version-o`, `view-card`, `view-table`, `view_kanban`, `website`, `win`, `wont-research`, `working-with` … *(214 total — see `_tnlm-font.scss` for the complete list and glyph codes)*.

---

## 10. Components

Component library lives in `apps/leadmanager/src/components/` (prefix `TNLM*`, plus lowercase `section/`, `text/`, `badges/`, `form-field/`). Styling is driven by the theme overrides in `MainThemeMUI5.ts` unless a component file says otherwise.

### 10.1 Button — MUI `Button`
- Defaults: `color: "inherit"`, `disableElevation: true`, ripple enabled.
- `textTransform: unset`, `fontWeight: 700`, `fontSize: 14px`, `padding: 5px 16px`, `minWidth: 32`, `outline: none`.
- `contained` has no border and **no shadow** (`.MuiButton-contained { box-shadow: none }`).
- Custom variant: `variant="outlined" color="bci-black"` → white bg, `#E8E8E8` border.
- `.button-cancel` utility → transparent bg, `#454550` text.

### 10.2 Icon Button — MUI `IconButton`
- `sizeSmall`: `padding: 3px`, `fontSize: 1.125rem`. `.button-new-tab-icon` mirrors this (no border/bg).

### 10.3 Section — `components/section/index.tsx` (compound)
- `Section` + `Section.Header` (title `subtitle2`/700, optional `TNLMIcon size={1.2}`, `headerRight` slot, bottom divider `1px #E8E8E8`) + `Section.Body` (`p: 2`).
- Container: white, `borderRadius: 2` (8px), `boxShadow: 5`. Built-in `isLoading` → `SkeletonLoader row={4}`.

### 10.4 Card — MUI `Card` (`TNLMCard`)
- `borderRadius: 8px`, `boxShadow: 2px 2px 10px rgba(0,0,0,.05)`, `border: 1px #E0E0E0`. `CardContent` padding `12px`.

### 10.5 TNLMPaper — `components/TNLMPaper/index.tsx`
- MUI `Paper` wrapper: `padding: 3` (24), `border: 0`, `boxShadow: 0 0 2px 1px rgba(0,0,0,.08)`, `borderRadius: 2`, `display: flex`, `align-items: center`, `justify-content: space-between`, `overflow: hidden`.

### 10.6 Dialog — MUI `Dialog`
- Paper: `borderRadius: 8`, **no shadow**, `paperWidthSm.maxWidth: 816`.
- Title: `padding: 20px 22px`, `fontSize: 16`, `fontWeight: 700`, **color `redBci`**, `border-bottom: 1px #E0E0E0`.
- Content: `padding: 0`. Actions: `padding: 21px 31px`, `border-top: 1px #E0E0E0`.
- See also `TNLMConfirmationDialog`.

### 10.7 Tabs — MUI `Tab`
- `disableRipple: true`, `textTransform: unset`, selected → color `black`. (`TNLMTabs` wrapper.)

### 10.8 Form components
- **OutlinedInput:** white bg; input `padding 8.145px 10px`, `fontSize 14`; notched outline `#E8E8E8`; error → red outline; disabled → bg `#FBFBFB`, text `black`, outline `#E8E8E8`. Placeholder color `greyCoolBci`, opacity 1.
- **FormControl:** `rowGap: 5`, `maxWidth: 100%`; `.form-control-full` → `width: 100%`.
- **Checkbox:** unchecked color `newGray` (`#cac8c8`), `padding 6.5`, indeterminate `redBci`; `.nopadding` → 0.
- **Radio:** color `newGray`.
- **Switch:** custom `IOSSwitch` component; checked+disabled thumb stays white.
- Related components: `TNLMSelect`, `TNLMSelectMultiGroup`, `TNLMAutocomplete`, `TNLMCheckbox`, `TNLMDatepicker`, `TNLMInputCurrency`, `TNLMInputPassword`, `TNLMErrorField`, `TNLMSuccessField`, `form-field/`.

### 10.9 Table — `components/TNLMTable`
- `TNLMTable.module.scss`; sticky header `backgroundColor: white`; borders `greyTableBorder` `#ced3d8`; zebra stripe `greyTableStripped` `#f7f8fa`. Ships `Loader.tsx`, `NoTableData.tsx`, `TableVirtualized.tsx` (Virtuoso).

### 10.10 Accordion — MUI
- `transition.unmountOnExit: true`; summary `min-height: 0`; `.show-companies-content` expanded margin `16px 0`.

### 10.11 Chip — MUI
- `borderRadius: 8`; `colorInfo` → bg `#F5F7FA`, text `black`.

### 10.12 Avatar — `components/Avatar`

### 10.13 Tooltip — MUI `Tooltip`
- White bg, `1px #E0E0E0` border, black text; arrow white with `#E0E0E0`. (`TNLMTooltip` wrapper.)

### 10.14 Popover — MUI `Popover` + global `.tnlm-popover`
- MUI root scrim `rgba(0,0,0,.2)` (transparent for `#menu-`); paper `borderRadius: 8`.
- `.tnlm-popover`: 8px radius, `1px greyRegular` border, white bg, `box-shadow 2px 2px 50px rgba(0,0,0,.1)`; header (red, 600, 12px pad, bottom border), body, footer (top border). `#mouse-over-popover` and `#menu-` backgrounds forced transparent.

### 10.15 Alert — MUI `Alert` (standard variants)
- `standardSuccess` → bg `#FFF1E6` (orange-tinted). `standardInfo` → bg `rgba(0,57,255,.05)`, border `rgba(0,57,255,.1)`. `standardWarning` → bg `#FFFADF`, border `#FFDF94`.

### 10.16 Pagination — MUI
- First/last arrow buttons → `redBci` bg, white icon; disabled → white bg, `greyRegular` border, `greyText` icon. Page items → white bg; selected border `redBci`.

### 10.17 Skeleton & Loaders
- `SkeletonLoader`, `TNLMLoader`. `Section` auto-shows `SkeletonLoader row={4}` while loading.

### 10.18 Snackbar / Toast — Notistack (`custom-snackbar/`)
- Container offset `top: 54px`.

### 10.19 Other library components
`TNLMSearchBar`, `TNLMSearchCmps`, `TNLMSelect`, `TNLMPagination`, `TNLMTabs`, `TNLMMap` / `TNLMMapHeader` / `TNLMMapPopup` / `osm-map` (Leaflet/ESRI), `TNLMWatchlist`, `TNLMInsight`, `TNLMInfoLabel`, `TNLMListColumn`, `TNLMVList`, `TNLMCopyToClipboard`, `TNLMDisplayCurrency`, `TNLMWarning`, `TNLMPopoverCard`, `TNLMPopupInfo`, `badges/`, `animated-image`, `Image`, `IOSSwitch`, `ShareToEmail`, `PrintPreview`, `TNLMZendesk`, `TNLMCapcha`, `TNLMIframe`, `TNLMRedirect`, `TNLMConditionalRender`.

---

## 11. Status & Semantic Visuals

### 11.1 Task / batch badges — `.batch` (`custom.scss`)
Inline pill: `padding 2px 8px`, `border 1px #E0E0E0`, `border-radius 4px`, bold; icon in a 50% circle.

| Modifier | Icon color / bg |
|---|---|
| `.batch-completed` | icon circle bg `green`, white glyph |
| `.batch-overdue` | glyph `redBci` |
| `.batch-upcoming` | glyph `green` |
| `.batch-today` | glyph `green` |

Task glyphs: `task-complete`, `task-overdue`, `task-today`, `task-upcoming`, `task-all`, `task-o`.

### 11.2 Alert-frequency labels — `.tnlm-alert` (`custom.scss`)
Base bg `#f0f0f0`; `.label` → pill (`border-radius 10px`, `line-height 28px`, `12px`, color `#a0a0a0`); `.circle` → 16×16 circle.

| Frequency | bg | label color |
|---|---|---|
| `.daily` | `#e8f5e9` | `#1b5e20` (green) |
| `.weekly` | `#e3f2fd` | `#0d47a1` (blue) |
| `.monthly` | `#f3e5f5` | `#7b1fa2` (purple) |
| `.without-alert` | `#ffebed` | `#ff0000` (red) |

### 11.3 Content cells / badges
- `.version-cell` → bg `#e4f8f9`, `border-radius 10px`, bold, `0.7em`.
- `.latest-project-cell` → bg `#ffe8e8`, red text `#ff0000`, `border-radius 10px`, `11px`.
- `.contact-status-4` → `1px #e0e0e0` border, `border-radius 8px`, grey `#808080`.
- `.bid-price` → blue text/icon, bg `rgba(12,210,210,.1)`, `border-radius 8px`, bold.
- `mark` (search highlight) → bg `#ffecb3`.

### 11.4 Link colors (`custom.scss`)
| Class | Color | Behavior |
|---|---|---|
| `a` (default) | `blue` `#215d95` | hover underline |
| `a.black-linked` | `#454550`, bold | `.active-effect:visited` → grey `#808080` |
| `a.blue-linked` | `bciBlue` `#0039ff` | hover underline |
| `a.link-underline` | — | always underlined |
| `a:visited` (global) | `#333399` | |

---

## 12. Form Patterns

### 12.1 Vertical form layout
`FormControl` stacks label + field with `rowGap: 5`. Use `.form-control-full` for full-width fields. `.input-switch` handles inline switch rows (label `padding-top: 10px`).

### 12.2 Inline / toolbar filters
`TNLMSearchBar` + `filter/` compose horizontal filter rows above lists.

### 12.3 Required & helper text
`TNLMErrorField` / `TNLMSuccessField` render validation states; error inputs get a red outline (`Mui-error fieldset { border-color: red }`). `.label-radio-with-title` pattern: bold `.title` (14px) + `.subtitle` (13px).

### 12.4 Form in a Dialog
Compose MUI `Dialog` (§10.6) with `DialogTitle` (red, bold) + `DialogContent` (`padding: 0` — add your own) + `DialogActions` (`21px 31px`, top border). Use `TNLMConfirmationDialog` for confirm/cancel flows.

---

## 13. Composition Patterns

### 13.1 Page layout
Sidebar (60px) + Topbar (52/60px) + scrollable content on `#f5f7fa`. Wrap primary content blocks in `Section` (titled) or `TNLMPaper` (featured). Page title flows into the Topbar via route config.

### 13.2 Master–detail (list + drawer/popover)
List views (`TNLMTable` / `TNLMVList` virtualized) with row selection opening `TNLMPopoverCard` / detail panels. Maps (`TNLMMap`) pair with `TNLMMapPopup`.

### 13.3 Empty states
`TNLMTable/NoTableData.tsx` for empty tables; icon + message pattern elsewhere.

### 13.4 Loading states
`Section` `isLoading` → `SkeletonLoader row={4}`; `TNLMTable/Loader.tsx`; `TNLMLoader` / `SkeletonLoader` generally.

### 13.5 Error state
`TNLMErrorField` for field-level; `TNLMWarning` and MUI `Alert` (standard variants) for block-level messaging.

---

## 14. Naming Conventions

### 14.1 Files & folders
- Component folder = component name, entry `index.tsx` (some legacy `index.jsx`). Prefix shared components with **`TNLM`** (`TNLMTable`, `TNLMSelect`). Lowercase folders for primitives (`section/`, `text/`, `badges/`, `form-field/`).
- Module styles: `Name.module.scss`. Global partials: `_name.scss`.

### 14.2 Color tokens
- **TypeScript** (`colors.ts`): `camelCase` (`redBci`, `greyCoolBci`, `bciBlue`).
- **CSS vars** (`app/index.scss`): `--camelCase` (`--redBci`).
- **SCSS literals** (`_variables.scss`): `$kebab-case` (`$red-bci`, `$grey-cool-bci`).

### 14.3 Typography variants
`camelCase` custom variants (`xxxLarge`, `body3`, `small`) alongside MUI defaults.

### 14.4 Icon names
`kebab-case` glyph names (`arrow-down`, `task-complete`, `map-pin`); a few legacy `camelCase`/`snake_case` (`miniCompany`, `view_kanban`, `deal_data_field`).

### 14.5 i18n
Text wrapped in `t("…")` via `react-i18next`; translations in `src/lang/`.

### 14.6 Test IDs
`data-testid` in kebab/prefixed form (`app-sidebar-logo`, `mainsidebar-{path}`, `app-topbar`).

### 14.7 Figma component naming (mirror the codebase)
Name Figma components after their code counterparts — `Button`, `Section / Header`, `TNLMPaper`, `Dialog`, `Tab`, `Batch / Completed`, `Alert / Daily` — so design and code map 1:1.

---

## 15. Accessibility Notes

### 15.1 Color contrast
Primary text `#454550` on white/`#f5f7fa` passes AA. Verify muted greys (`greyCoolBci #808080`, `greyText #6a6a73`) against light backgrounds for small text.

### 15.2 Don't rely on color alone
`redBci #ff0000` is **both brand-primary and error** — pair error states with an icon (`error-solid`) or text, never color only. Status badges (§11) already pair color with an icon/label; keep that.

### 15.3 Focus states
Buttons set `outline: none !important` — ensure interactive elements have a visible focus indicator in mockups (MUI ripple is not a focus ring).

### 15.4 Icon-only buttons
Sidebar & icon buttons need accessible labels — sidebar uses right-placed `Tooltip`s; provide `title`/`aria-label` for icon-only controls.

### 15.5 Touch targets
Sidebar items are `aspectRatio 1/1` in a 60px rail (≈44px inner) — adequate. Small icon buttons (`padding: 3px`) can fall below 44px; enlarge hit area for touch.

---

## 16. Figma Setup Checklist

**Phase 1 — Foundations:** set base grid to 8px; note `1rem = 14px`; document region flag.
**Phase 2 — Color styles:** create styles from the `:root` set in `app/index.scss` (§2), grouped Brand / Grey / Semantic. Flag the primary=error red overlap.
**Phase 3 — Text styles:** one style per variant in §3.2 (Roboto), line-height `size × 1.43`. Add Proxima Nova styles for branded headings.
**Phase 4 — Effect styles:** shadows from §5.2 (`Card`, `TNLMPaper`, `Section`, `Popover`, `Topbar`).
**Phase 5 — Icon library:** import the 214 `tnlm-icon` glyphs; name them exactly as §9.4.
**Phase 6 — Atomic components:** Button (+ `bci-black` outlined), IconButton, Inputs, Checkbox/Radio/Switch, Chip, Tooltip, Tabs.
**Phase 7 — Composite components:** Card, TNLMPaper, Section (Header/Body), Dialog, Popover, Pagination, Table, Alert, Snackbar.
**Phase 8 — Layout:** 60px sidebar, 52/60px topbar, content on `#f5f7fa`, breakpoints from §6.5.
**Phase 9 — Status & badges:** batch task badges, `.tnlm-alert` frequency chips, version/latest cells, bid-price, link styles.
**Phase 10 — Documentation:** mirror this doc's structure on a Figma cover page; link each component to its code path.

---

## 17. Quick Reference

| Thing | Value |
|---|---|
| Base rem | `1rem = 14px` (html `0.875rem`) |
| Spacing factor | `8px` (MUI) |
| Default radius | `8px` |
| Brand / primary / error | `#ff0000` (`redBci`) |
| Primary text | `#454550` (`black`) |
| Secondary text / placeholder | `#808080` (`greyCoolBci`) |
| Success | `#0da738` (`green`) |
| Warning (teal) | `#03989e` (`tortoise`) |
| Link | `#215d95` (`blue`) / `#0039ff` (`bciBlue`) |
| App bg | `#f5f7fa` (`backgroundBlue`) |
| Common border | `#E0E0E0` (`greyRegular`) |
| Input border | `#E8E8E8` (`lightGray`) |
| Body font | Roboto |
| Branded font | Proxima Nova (Reg/Semibold/Bold/Light) |
| Sidebar | `60px`, white, z-index `10` |
| Topbar | `52`/`60px`, white, z-index `9` |
| Card shadow | `2px 2px 10px rgba(0,0,0,.05)` |
| Section shadow | `0px 2px 5px 0px rgba(0,0,0,.08)` |
| Icons | 214 glyphs, `TNLMIcon`, `1em = 16px`, default size `0.9` |

---

## 18. Known Inconsistencies

Observed in code today — flag before hardening the design system:

1. **Primary == Error red.** `redBci #ff0000` is both `palette.primary.main` and `palette.error.main`. No dedicated error hue.
2. **Warning is teal, not amber.** `palette.warning.main = tortoise #03989e`, but `standardWarning` Alert bg is amber (`#FFFADF`) — mixed signals.
3. **Success Alert is orange.** `MuiAlert.standardSuccess` bg `#FFF1E6` (orange), while success token is green `#0da738`.
4. **Inverted type scale.** `caption` (14px) > `body2` (13px) > `body1` (12px) — opposite of MUI defaults; easy to misuse.
5. **Triple-declared colors.** Same palette lives in `colors.ts`, `app/index.scss` `:root`, `_colors.scss`, and hard-coded literals in `_variables.scss`/`custom.scss` (e.g. `#ff0000`, `#454550`, `#e0e0e0` appear inline throughout). Risk of drift.
6. **Hard-coded hex in `custom.scss`.** Many badges/links use raw hex (`#a0a0a0`, `#333399`, `#e8f5e9`…) not in the token set.
7. **`redSoftBackground = "FFDDDD"`** in `colors.ts` is missing its `#`.
8. **SCSS string colors.** `$grey-table-stripped: "#F7F8FA"` and `$grey-table-border: "#CED3D8"` are quoted strings, not color values.
9. **Buttons kill focus outline** (`outline: none !important`) — accessibility gap (§15.3).
