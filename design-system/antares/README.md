# Antares — Design System OneBid (project bidding)

Applies to product slug **`bidocean`** (product name **OneBid**, aka BidOcean).

| What | Where |
| --- | --- |
| Machine-readable token SSOT | [tokens.json](tokens.json) |
| Generated for front-end | [build/](build/) — `npm run build:tokens` |
| **Legal CSS variable names** | [build/tokens.flat.json](build/tokens.flat.json) — keys are the exported names minus the dashes, so **`css_var = "--" + key`** |
| Component layer (CSS classes) | [components/antares.css](components/antares.css) |
| Live component gallery | [components/index.html](components/index.html) |
| Adopted shared icons | [ds.json](ds.json) → `icons[]` |
| This document | production **provenance** — why each value is what it is |

> **Provenance record, not a source.** Every value below is transcribed from `hubexo/frontendweb_react_tnlm` → **`apps/onebid`**, branch **`master`** (confirmed = the deployed staging portal). It documents where each token came from in production and which token plays which role. The machine-readable source of truth is **`tokens.json`** — when this document and `tokens.json` disagree, `tokens.json` wins and this document needs re-syncing. When *production code* changes, update both.

> ⛔ **There is exactly one Antares token build. Do not read any other file.**
>
> **Canonical:** `sirius_design_workspace/design-system/antares/build/tokens.css` — 102 vars, generated from [tokens.json](tokens.json) by `npm run build:tokens`.
>
> **Do NOT use:** `master-design/tokens/build/tokens.bidocean.css` (a **different repo**: `hubexo/master-design`). It is a superseded 43-var build for the same product, and it is dangerous rather than merely stale because the names *look* interchangeable while the values are not:
>
> | Concept | Canonical (Antares) | Legacy (master-design) | Consequence |
> |---|---|---|---|
> | spacing step 2 | `--spacing-2: 16px` | `--space-2: 8px` | **every gap comes out half size** |
> | spacing step 3 | `--spacing-3: 24px` | `--space-3: 12px` | same |
> | brand red | `--color-red-bci` | `--color-brand-DEFAULT` | same hex, different name |
> | hover red | `--color-red-bci-hover: #B20000` (measured) | `--color-brand-hover: #e00000` | legacy value is invented |
> | radius | `--radius-base` / `--radius-control` | `--radius-sm/md/lg/xl/full` | different model |
>
> Deprecating that file is tracked as audit finding 6 and has to be done in the `master-design` repo — it cannot be done from here. Until it is gone, the rule is this paragraph: resolve the DS via `registry.json` → `product.json` → `ds.json`, and take tokens only from the `build/` folder next to this README.
>
> **Never write a variable name from memory.** Derive it: the keys of [build/tokens.flat.json](build/tokens.flat.json) *are* the exported names minus the leading dashes, so `css_var = "--" + key`. That file is regenerated with the build, so it cannot drift. A handoff or page that mentions `--space-*`, `--color-neutral-*`, `--color-text-*`, `--color-surface-*`, `--radius-md` or `--color-semantic-info/danger/success` is reading the wrong vocabulary — those names do not exist here. The Antares equivalents are `--spacing-*`, `--color-grey-*`, `--radius-base` / `--radius-control`, `--color-semantic-blue` / `--color-semantic-green` and `--color-red-bci`.

> 🎨 **Brand identity vs. UI primary — read this first.** The app is **mid-rebrand**, so "brand color" depends on where you look:
> - **BidOcean brand identity:** plum **`#2D1B3D`** + red-orange **`#FF2912`** — both verified in the logos (`onebid-logo-desc.svg` / `bid-ocean-logo.svg`). Seen on **login / auth** screens. Plum-deep **`#321432`** comes from `styles/colors.ts` → `deepPlum` (line 56), **not** from a logo: the logo art uses `#321431` and `#311331`. The two logos also disagree on the red (`#FF0000` vs `#FF2912`) — more evidence of the mid-rebrand.
> - **In-app UI primary:** legacy **`redBci #ff0000`** (MUI `primary.main`), used sparingly on controls/active states. The **in-app logo is still the LeadManager Hubexo mark** (sidebar + topbar); the BidOcean logo only appears on auth pages.
> Both are documented; don't assume one red covers everything.

**Application:** Bid Ocean / OneBid — US region of the Hubexo/TNLM platform.
**Source repo:** `hubexo/frontendweb_react_tnlm` (Turborepo + pnpm). This app = `apps/onebid`; APAC sibling = `apps/leadmanager`.
**Tech stack:** React 19 + TypeScript + Vite · Material UI v5 · Emotion · SCSS modules · custom `tnlm-icon` font.

> ⚠️ **US ≠ APAC.** OneBid US has its **own** theme and tokens. Do not reuse Atlas (`../atlas/`, LeadManager / APAC) values verbatim — use it only as a structural template. Notably, the **UI font is Roboto — and only Roboto** (see §2), and the US palette is a superset.

### Authoritative source files (all under `apps/onebid/src/`)

| File | Owns |
|---|---|
| `layout/theme/MainThemeMUI5.ts` | MUI palette, typography scale, breakpoints, shadow scale, all component overrides |
| `styles/colors.ts` | Color tokens (TS exports) — the widest set |
| `styles/_variables.scss` | SCSS vars: fonts, sidebar width (60px), radius (8px), shadow |
| `app/index.scss` | `:root` CSS custom properties (the runtime-themable subset) + `body` base |
| `styles/custom.scss` | Global utilities: scrollbar, `.tnlm-popover`, link styles, badges |
| `styles/fonts.scss` | `@font-face` blocks for the Proxima Nova family — **loaded but never applied**, see §2 |
| `components/` | 49 directories — 35 `TNLM*` components + 14 others incl. `section/` layout primitive |
| `layout/main-us/` | Page shell (sidebar, topbar, content container) |

---

## 1. Color tokens

Declared in three parallel places (keep in sync): `styles/colors.ts` (TS, widest), `app/index.scss` `:root` (CSS vars, runtime subset), `styles/_variables.scss` (SCSS).

### 1.1 Brand — red
| Token | Hex | Usage |
|---|---|---|
| `redBci` | `#ff0000` | **Primary brand.** MUI `primary.main` **and** `error.main`. Buttons, active nav, dialog titles, required marks, pagination arrows. |
| `redLight` | `#ffe8e8` | Light red tint / soft badges. |
| `redLightSoft` | `#fff0f1` | Softer tint. |
| `redBorder` | `#DA007C` | Magenta-red accent. |
| `purpleBadge` | `#DF007E` | Badge magenta. |

> ⚠️ `redBci` doubles as **primary** and **error** — there is no separate error red. Don't rely on hue alone to distinguish brand vs error.

### 1.2 Greys (light → dark)
| Token | Hex | Usage |
|---|---|---|
| `white` | `#fff` | Surfaces, cards, sidebar, topbar, inputs. |
| `badgeWhite` | `#FAFAFA` | Badge fills — `notifications-us/constants.ts`, 6 files. Off-white, **not** a surface; no `colors.ts` entry, it is a literal in code. |
| `greyLighter` | `#f9fafc` | Lightest bg. |
| `grayF6` | `#F6F6F6` | DashboardUS ss-navigation, SearchUS saved-search-btn. **1 point from `greyLight`** — pick by usage, not by eye. |
| `greyLight` | `#f7f7f7` | Declared as the body background in `app/index.scss`, but **overridden and never rendered** — `custom.scss:15-17` wins with `!important`. Live role: MUI `secondary.contrastText`. See §6. |
| `backgroundBlue` | `#F5F7FA` | **Content area background**; also `Chip` colorInfo bg. |
| `greyTableStripped` | `#f7f8fa` | Table zebra striping. |
| `gray94` | `#f0f0f0` | Alt border / alert bg. |
| `greyDefault` | `#f3f3f3` | |
| `greyRegular` | `#e0e0e0` | **Most common border** — cards, dialog dividers, tooltip border. |
| `lightGray` | `#E8E8E8` | **Input outline border**, Section header divider. |
| `greyBorder` | `#E5E5E5` | DashboardUS content-card. Sits between `lightGray` and `greyRegular`. |
| `lightGray2` | `#E2E2E2` | ProjectUS sidebar-plan-holders, sidebar-files. |
| `grayD0` | `#D0D0D0` | AuthUS subscription-not-ready. |
| `newGray` | `#cac8c8` | Checkbox / radio unchecked. |
| `greyTableBorder` | `#ced3d8` | Table borders. |
| `greyMain` | `#b0b0b0` | |
| `greyCoolBci` | `#808080` | Secondary text, placeholders. MUI `secondary.main`. |
| `shapeSecondary` | `#7F7F86` | ProjectUS sidebar-files. **1 point from `greyCoolBci`.** |
| `greyText` | `#6a6a73` | Muted text. |
| `greySubtitle` | `#666666` | AuthUS subscription-not-ready. Neutral twin of `greyText` (which leans blue). |
| `black47` | `#474747` | ProjectUS tab-overview, sidebar-plan-holders. Neutral twin of `black` (which leans blue). |
| `black` | `#454550` | **Primary text.** MUI `text.primary` & `text.secondary`, `info.main`, `bci-black`. |
| `ultraDarkGray` | `#393939` | ProjectUS rich-text, tab-pre-bid, tab-overview — **4 files, the most used of the additions**. |

### 1.3 Semantic accents
| Token | Hex | Role |
|---|---|---|
| `green` | `#0da738` | **Success** (`success.main` & `.light`). |
| `tortoise` | `#03989e` | **Warning** (`warning.main`) — teal, not amber. |
| `tortoiseLight` | `#d8f4f5` | Warning light / circle-icon bg. |
| `tealNew` | `#0CD2D2` | The **"new" marker** teal + notification-badge fill (`topbar-notifications.tsx`, `utils/constants.ts` — 3 files). No `colors.ts` entry. Distinct from `tortoise`, which is the MUI *warning* colour. |
| `blue` | `#215d95` | **Links** (`a` color), bid price. |
| `blueLight` | `#ecf7ff` | Cyan-leaning. |
| `lightBlueStatus` | `#F2F5FF` | ProjectUS top-details. Violet-leaning twin of `blueLight`. |
| `bciBlue` | `#0039ff` | `.blue-linked`, info-alert accent. |
| `bciAqua10` / `bciAqua` | `#e4f8f9` | Version-cell bg. |
| `magenta` | `#ff7676` | |
| `lightMagenta` | `#FFEBED` | SearchUS filter-posting-type, ProjectUS top-details. Lives in the **red** group — third near-identical pink after `redLight` and `redLightSoft`, and not the same thing as `magenta`. |
| `darkPurple` | `#7b1fa2` · `lightPurple` `#f3e5f5` | Monthly-alert label / bg. |
| `hubexoPurple` | `#4D175A` · `purpleBright` `#AE3CCA` · `deepPlum` `#321432` | Hubexo brand purples (US extras). `hubexoPurple` has **zero references in the app** and is kept only because the product is mid-rebrand — see §1.1. |
| `infoMain` | `#9593F0` | Periwinkle info accent. |
| `textPrimary` | `#333333` | Secondary primary-text (US extra). |

### 1.4 MUI palette mapping (`MainThemeMUI5.ts`)
| MUI slot | Token → hex |
|---|---|
| `primary.main` | `redBci` `#ff0000` |
| `secondary.main` / `.dark` / `.light` / `.contrastText` | `greyCoolBci` `#808080` / `black` `#454550` / `greyRegular` `#e0e0e0` / `greyLight` `#f7f7f7` |
| `info.main` | `black` `#454550` |
| `warning.main` / `.light` | `tortoise` `#03989e` / `tortoiseLight` `#d8f4f5` |
| `success.main` / `.light` | `green` `#0da738` |
| `bci-black.main` (custom) | `black` `#454550` |
| `text.primary` / `text.secondary` | `black` `#454550` |
| `error.main` | `redBci` `#ff0000` |

---

## 2. Typography

**Base:** `html` font-size `0.875rem` (**14px root**), line-height `1.43`. `body` `1rem` (=14px). All rem values below resolve against the 14px root.

- **Base UI font:** `Roboto, sans-serif` (`$font-regular`) — set on `body` and inherited by MUI.
- ⛔ **Proxima Nova is NOT a font of this design system.** `fonts.scss` loads four `@font-face` blocks (`Regular` / `Semibold` / `Bold` / `Light`) and `_variables.scss:34-37` + `variable.js:36-39` declare `$font-prox-*` for them — but **nothing in `apps/onebid` ever applies any of them**. Zero consumers, verified by grep. The applied variable is `_variables.scss:33` `$font-regular: "Roboto", sans-serif`, and `MainThemeMUI5.ts` sets no `fontFamily` at all, so MUI falls back to its own Roboto default. The `font.family.proxima` and `font.family.proxima-bold` tokens were **removed 2026-08-04** (design owner confirmed Roboto; the evidence agrees) — a dead declaration in the same category as the thirteen dead `colors.ts` entries. **Do not reintroduce a second family.** The only other font in the app is `tnlm-icon`, which is a glyph font, not a text family.
- **Where Roboto comes from:** `apps/onebid/index.html:18-20` loads it from **Google Fonts** — `family=Roboto:wght@300;400;700;900&display=swap`, behind `preconnect`. Production ships **no** Roboto files of its own; `styles/fonts/` holds only the unused Proxima faces. A mockup that wants real Roboto must load it the same way, with the **same weight list** — asking for more would make the mockup render better than the live app.

- **Weights: usage, loading and tokens are three different sets.** Verified 2026-08-04:

| Weight | Used in production | Downloaded | Token |
|---|---|---|---|
| 300 | 1× | ✅ | `light` |
| 400 | 3× | ✅ | `regular` |
| **500** | **4×** | ❌ **not downloaded** | `medium` |
| **600** | **18×** | ❌ **not downloaded** | `semibold` |
| 700 | 31× | ✅ | `bold` |
| **800** | **3×** | ❌ **not downloaded** | `extrabold` |
| 900 | **0×** | ✅ | — (loaded and wasted) |

  So **500, 600 and 800 are synthesised by the browser**, not rendered from a real face — and 600 is 18 uses, not a corner case. `light` / `medium` / `extrabold` were added to the palette on 2026-08-04 because production uses those values and a page author otherwise has no token to reach for; the conventional CSS names are ours, production only writes the numbers. **Two follow-ups for the front end, not for this design system:** add `500;600;800` to the Google Fonts request, and drop `900`, which is downloaded on every page load and used nowhere.

### 2.1 Type scale (MUI `typography` variants)
| Variant | rem | px | line-height px |
|---|---|---|---|
| `xxxxxLarge` | 3.429 | **48** | **60** ⚠️ |
| `xxxxLarge` | 2.857 | **40** | 57.2 |
| `xxxLarge` | 2.286 | **32** | 45.8 |
| `xxLarge` | 1.714 | **24** | 34.3 |
| `xLarge` | 1.571 | **22** | 31.5 |
| `large` | 1.43 | **20** | 28.6 |
| `subtitle1` | 1.285 | **18** | 25.7 |
| `subtitle2` | 1.143 | **16** | 22.9 · *topbar title, section header (700)* |
| `caption` | 1.0 | **14** | 20 |
| `body2` | 0.929 | **13** | 18.6 |
| `body1` | 0.857 | **12** | 17.1 · *default body* |
| `body3` | 0.786 | **11** | 15.7 |
| `small` | 0.714 | **10** | 14.3 |

`MuiTypography` root sets `letter-spacing: 0`.

---

## 3. Spacing, radius, shadows, breakpoints

- **Spacing unit:** MUI default **8px** (`sx` `p:2` = 16px, `gap:1.5` = 12px, etc.).
- **Radius — production values only, deliberately not a tidy ladder:**

| Token | px | Where |
|---|---|---|
| `radius.control` | **4px** | Buttons & inputs — MUI default, not overridden |
| `radius.sm` | **6px** | `TNLMInfoLabel` (`index.tsx:116`, a `"6px"` string literal) |
| `radius.base` | **8px** | `$border-radius-regular` — cards, dialogs, chips, popovers, Section, `.content-card` |
| `radius.badge` | **10px** | Notification badge (`topbar-notifications.tsx:30`, a plain-style `10`, not an `sx` multiplier) |
| `radius.full` | **50%** | Avatars, circle icons |

  A **0 / 8 / 12 / 16** house scale was considered on 2026-08-04 and **deliberately not adopted**: production ships 4px on every control, so snapping to the scale would have made every mockup's buttons and inputs diverge from the live app. Don't round these. The sidebar nav item's **2.8px** (`sx` multiplier `0.7` against MUI's default 4) is a one-off documented inline in `antares.css`, not a token.
- **Sidebar width:** `$width-sidebar` **60px**.
- **Shadows** (theme `shadows[]`, custom 1–5):
  | # | Value |
  |---|---|
  | 1 | `0 0 1px rgba(0,0,0,.25), 0 1px 2px rgba(0,0,0,.10)` |
  | 2 | `rgba(0,0,0,.08) 0 0 2px 1px` |
  | 3 | `rgba(0,0,0,.25) 0 0 1px, rgba(0,0,0,.1) 0 1px 1px` |
  | 4 | `0 0 1px rgba(0,0,0,.25), 0 1px 1px rgba(0,0,0,.10)` |
  | 5 | `0 2px 5px rgba(0,0,0,.08)` · **used by `Section` (`boxShadow: 5`)** |
  - `Card` uses a literal `2px 2px 10px rgba(0,0,0,.05)`; `$box-shadow-regular` = `2px 2px 10px rgba(0,0,0,.05)`; `.tnlm-popover` = `2px 2px 50px rgba(0,0,0,.1)`.
- **Breakpoints:** `xs 0 · sm 600 · tablet 768 · md 900 · lg 1200 · xl 1536 · xxl 2560`. CSS var `--breakpoint-mobile: 900` (sidebar/mobile cutover at `md`).

---

## 4. Layout & page shell (`layout/main-us/`)

```
.main-layout-wrapper            height 100vh · flex column
 └─ #main-layout                flex row · flex:1 · height:0 · overflow:auto  ← THE SCROLL CONTAINER
     ├─ Sidebar                 60px fixed rail · bg white · 1px #f0f0f0 on ALL FOUR sides
     │                          sticky top:0 · z-index 10
     └─ .main-layout-content    flex column · width: calc(100% - 60px)
         ├─ Topbar              bg white · height 52 (xs) / 60 (md) · shadow · z-index 9
         └─ .main-content       flex:1 · height:0 · NO background · overflow commented out
             └─ Container(maxWidth=false, px: md 3 / xs 0)
```

> ⚠️ **Three things this tree used to get wrong** (audit finding 3 — verified against
> `layout/MainLayout.scss` and `layout/main-us/widgets/layout.tsx:156-180`):
> 1. **The scroll container is `#main-layout`**, not `.main-content`. `.main-content`'s own
>    `overflow` is commented out in the SCSS.
> 2. **`.main-content` has no background.** Neither does `#main-layout`. The body
>    `#F5F7FA` shows through both — see §6.
> 3. **There is no white content card at shell level.** White starts at `Section` /
>    `TNLMPaper` / the `MainContent` card. `MainContent`
>    (`layout/main-us/widgets/main-content.tsx`) is a **page-level** surface — white,
>    padding 24, radius 8, `shadows[1]`, radius 0 below `md` — used in 9 files across
>    DashboardUS, ProjectTrackerUS, SettingUS and notifications-us. Antares ships it as
>    `.content-card`, deliberately **not** named `main-content`: production uses that name
>    for both the transparent shell pane and this card, and conflating them is what
>    produced the wrong model in the first place.

- **Sidebar:** vertical icon rail. Logo top; nav items `aspectRatio 1/1`, hover/active `rgba(0,0,0,.05)`, **active icon → `redBci`**, inactive → `black`, right-placed tooltip label. Item count is **tier-driven** (Grande 3, Tall 1) — see `sitemap.html`.
- **Topbar:** left = page title (`subtitle2`, bold, from route config) + mobile drawer trigger; right = notifications bell + profile menu.
- **Content:** wrap primary blocks in `Section` (titled), `TNLMPaper` (featured card), or
  `.content-card` (the production `MainContent` — the plain white 24-padding card that
  Dashboard, Project Tracker and Settings are built out of).

---

## 5. Component overrides (theme) — the ones mockups need most

**Button** (`MuiButton`) — `fontWeight 700`, `fontSize 14px`, `padding 5px 16px`, `textTransform: none`, `minWidth 32`, no elevation, radius 4. Variant `outlined color="bci-black"` → border `#E8E8E8`, white bg.
**OutlinedInput** — bg white, `notchedOutline` border `#E8E8E8`, `input` padding `8.145px 10px` / `14px`; disabled bg `#FBFBFB`, text stays `#454550`; error border red.
**Checkbox / Radio** — unchecked color `newGray #cac8c8`; checkbox indeterminate `redBci`; checkbox padding `6.5`.
**Card** — radius 8, border `#E0E0E0`, shadow `2px 2px 10px rgba(0,0,0,.05)`; `CardContent` padding 12.
**Section** (`components/section`) — bg white, `boxShadow 5`, radius 8. Header: `border-bottom 1px #E8E8E8`, `py 16`, `mx 16`, title `subtitle2 / 700` + optional icon (`size 1.2`) + `headerRight` slot. Body: padding 16.
**Dialog** — paper radius 8, no shadow, `paperWidthSm` max 816. Title: `color redBci`, `16px / 700`, padding `20px 22px`, `border-bottom 1px #E0E0E0`. Content padding 0. Actions padding `21px 31px`, `border-top 1px #E0E0E0`.
**Tab** — `textTransform: none`, `disableRipple`; selected color `black` (underline via indicator).
**Chip** — radius 8; `colorInfo` bg `#F5F7FA`, color `black`.
**Tooltip** — bg white, border `1px #E0E0E0`, text black.
**Table** (`TNLMTable.module.scss`) — `border-collapse: separate`, `margin-bottom 15px`. Header cell: **bold `14px`/`16px`, color `#6a6a73` (greyText)**, sortable → pointer. Body: zebra on even rows (`#f7f8fa`). Row: `border-left 3px transparent`; **active/selected row → `border-left 3px redBci` + red bar** (no hover fill). Cell divider `#ced3d8`; last row no border. Empty state: title `18px / 600 / greyText`.
**Alert** — success bg `#FFF1E6` (peach — note it's *not* green); info bg `rgba(0,57,255,.05)` border `rgba(0,57,255,.1)`; warning bg `#FFFADF` border `#FFDF94`.
**Pagination** — first/last buttons `redBci` bg + white arrow; disabled → white bg, `greyRegular` border, `greyText` arrow; page items white, selected border `redBci`.
**Popover** — paper radius 8; scrim `rgba(0,0,0,.2)` (transparent for `#menu-`). `.tnlm-popover`: radius 8, white, shadow `2px 2px 50px rgba(0,0,0,.1)`, header red / body+footer black.

---

## 6. Global utilities (`custom.scss`)

- **Links:** `a { color: #215d95 }` (blue); `.blue-linked` → `#0039ff`; visited/disabled greys `#808080`.
- **Scrollbar:** thin; thumb `#c8c6c4` (hover `#a1a09e`), track transparent, radius 15.
- **Body bg:** `#f5f7fa` — `custom.scss:15-17` ships `body { background-color: #f5f7fa !important }`, which overrides the `$greyLight` `#f7f7f7` declared in `app/index.scss`. The `!important` wins, so `#f7f7f7` never paints the body. Content/scroll surfaces are the same `#f5f7fa`.
- **Icon font:** `tnlm-icon` (214 glyphs) — see `styles/_tnlm-font.scss`. In mockups, substitute inline SVG or a placeholder square at the documented icon sizes (`1.2` ≈ 19px, `1.8` ≈ 29px sidebar).

---

## 7. Component library inventory (`components/`)

`animated-image · Avatar · BannerUpgradePlan · IOSSwitch · Image · SkeletonLoader · TNLMAccordion · TNLMAccordionListSelect · TNLMAutocomplete · TNLMCard · TNLMCheckbox · TNLMConditionalRender · TNLMConfirmationDialog · TNLMCopyToClipboard · TNLMDatepicker · TNLMDropdownOption · TNLMErrorField · TNLMIcon · TNLMIframe · TNLMImgIcon · TNLMInfoLabel · TNLMInputCurrency · TNLMInputPassword · TNLMListColumn · TNLMLoader · TNLMMapHeader · TNLMPagination · TNLMPaper · TNLMPopoverCard · TNLMPopupInfo · TNLMRedirect · TNLMSearchBar · TNLMSelect · TNLMSelectMultiGroup · TNLMSuccessField · TNLMTable · TNLMTabs · TNLMTooltip · TNLMVList · TNLMWarning · TNLMZendesk · badges · custom-snackbar · form-field · new-view-tooltip · osm-map · section · stacked-avatar · text`

---

## 8. How to build a page (Model B workflow)

A page lives at `products/master-design/bidocean/design-web/<page>/` with the four-file anatomy (`index.html`, `handoff.html`, `meta.json`, `assets/`). Scaffold it with `npm run new:page bidocean web <page>`, or promote it from a `reference/bidocean/<page>/` capture.

1. Open the page's React component: `apps/onebid/src/pages/<Page>US/` (+ its `widgets/` and `components/`).
2. Read the JSX tree → note the shell (`Section` / `TNLMPaper`), the components used, and their props.
3. Rebuild that structure as static HTML in `index.html`, linking **`components/antares.css`** (which encodes every token/override above and `@import`s the generated tokens):
   ```html
   <link rel="stylesheet" href="../../../../../design-system/antares/components/antares.css">
   ```
   Reference tokens through CSS vars — never write a raw hex or magic number into a page.
4. Verify visually against the production capture in `reference/bidocean/<page>/`; adjust spacing/color to match.
5. Document the anatomy, component inventory and changelog in the `handoff.html` JSON island, using fully-qualified component references (`antares/button`).

> Fonts: production uses **Roboto**, and nothing else (§2). `antares.css` falls back to a system stack (webfont CDNs are blocked in published artifacts) — fidelity is closest when viewing the file locally with Roboto installed.
