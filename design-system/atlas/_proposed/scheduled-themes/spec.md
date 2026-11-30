# Scheduled themes — proposed atlas component (`scheduled-themes`)

**Status: PROPOSED (NET-NEW).** Not governed — promotion out of `_proposed/` is a separate follow-up on the design owner's explicit instruction (AGENTS.md, asset & component runbook). The artwork has no front-end counterpart yet, so it is not in `media.json`; it moves there when it is added upstream in `frontendweb_react_tnlm`.

**What it is:** the seasonal theme layer LeadManager shows per region on three surfaces — splash screen, greeting banner, sidebar — for ticket **HBXPILM-F-379 – Scheduled themes for several occasions (Phase 2)** (HDW `27ac8789-7177-4056-900b-ca80fc9a400e`). It is a visual layer only: layout, behaviour, splash timing, transitions and skip are Phase 1's and do not change.

**Provenance:** drawn for this ticket by the design owner's request (2026-11-30). Nothing here is measured from production. The occasion-to-region matrix below is the design owner's instruction of the same date; Product has not approved it, and no dates are set.

## Files

| File | Purpose |
| --- | --- |
| `themes.json` | The matrix as data: occasion → regions, the three artwork files, banner tint and accent token. **Read this, not the filenames.** |
| `assets/illus-theme-<occasion>-<surface>.svg` | The artwork. 11 files. |
| `demo.html` | Preview of every frame. Open it in a browser. Not a page. |

## The matrix

The matrix is deliberately small. An occasion shared across regions is **one** artwork set; only a truly regional occasion gets its own.

| Occasion | Nordics | UKI | APAC | NA | CE |
| --- | --- | --- | --- | --- | --- |
| `christmas` | Lucia variant | shared | Default | shared | shared |
| `lunar-new-year` | Default | Default | own set | Default | Default |
| `thanksgiving` | Default | Default | Default | own set | Default |

- **Shared** = the `christmas` splash, banner and sidebar, unchanged.
- **Lucia variant** (Nordics only) = the same Christmas artwork with Lucia candles in the round badge instead of the snowflake, on the splash and the banner. The sidebar is the shared Christmas one. It is a small adjustment to the shared set, not a separate theme.
- **Default** = the unthemed view. An empty cell is never a blend of two themes.
- **Frame names** are `<occasion>-<region>`: `christmas-nordics`, `christmas-uki`, `christmas-ce`, `christmas-na`, `lunar-new-year-apac`, `thanksgiving-na`, plus `default`. Seven frames cover the matrix.
- NA has two occasions back to back (Thanksgiving, then Christmas). Each is a complete set; never show parts of both.

## Surfaces

| Surface | viewBox | Placement | What must not change |
| --- | --- | --- | --- |
| Splash | `0 0 1440 900` | Behind the logo, covering the splash, centred (`xMidYMid slice`). | The logo, its size and position, the progress indicator. The logo sits on the pale arch (760 wide, centred); the silhouette starts 200 px below the logo's centre, so the logo and the progress indicator stay clear — do not place anything else on the arch. |
| Banner | `0 0 320 56` | Right edge of the banner, scaled to the banner's height, touching its bottom edge. The banner background takes `banner_tint`. | Footprint, greeting type, text colour (`--color-grey-black`). Text never overlaps the artwork. |
| Sidebar | `0 0 60 140` | Bottom of the rail, under the last item, full rail width. | Rail background, every item, and the resting / hover / selected / keyboard-focus states — the decoration never sits behind an item, so those states are the Default ones. |

`accent` is for the banner icon and other non-text graphics only. Never colour text with it.

## Colours — atlas tokens only

The artwork follows one poster style: a flat solid colour field, a pale arch, one large silhouette in the field colour rising from the bottom of the arch (tree · lantern · pumpkin), one small motif repeated on it (candy canes · blossoms · leaves), and a round badge on the arch's shoulder. Flat fills only — no gradients, shadows or outlines, and no lettering (the greeting wording is not approved). Do not add motifs.

Every fill and stroke in the artwork is an atlas token value: `color-semantic-tortoise`, `color-semantic-bci-aqua-10`, `color-red-border`, `color-red-light-soft`, `color-semantic-dark-purple`, `color-semantic-light-purple`, `color-red-bci`, `color-red-light`, `color-semantic-magenta`, `color-brand-hubexo-purple`, `color-grey-white`, and `#FF9F43` at 20 % opacity, which is `color-semantic-background-orange`. No token is added, so `token_delta` stays empty.

The SVG files hold those values as literals because an image cannot read a CSS variable. In a page they are image data, the same as the logo.

## Contrast (WCAG 2.1 AA), computed

| Theme | Banner tint | Greeting text `--color-grey-black` | Accent on tint (graphics, needs 3:1) |
| --- | --- | --- | --- |
| Default | `color-grey-white` | 9.46:1 | 13.24:1 |
| christmas (incl. Lucia) | `color-semantic-bci-aqua-10` | 8.60:1 | 3.19:1 |
| lunar-new-year | `color-red-light-soft` | 8.55:1 | 4.44:1 |
| thanksgiving | `color-semantic-background-orange` on white | 8.22:1 | 7.13:1 |

Sidebar states are unchanged from Default, so their contrast is Default's. Splash: the logo sits on the pale arch (`color-semantic-bci-aqua-10` · `color-red-light-soft` · `color-semantic-background-orange` on white), never on the solid field.

## States

`default` (no theme scheduled · asset failed to load · theme past its end date · Phase 1 switch off) and one themed state per frame above. There is no theme control of any kind — no picker, toggle or close.

## Using it in a prototype

1. Read `themes.json`; build one frame per entry in `frames`, named exactly that.
2. Inline each SVG in the page (pages are self-contained and do not link into `design-system/`).
3. Classify the three parts `EXTENSION` of the Phase 1 surfaces and point `component` at `design-system/atlas/_proposed/scheduled-themes/`.
4. Do not redraw, recolour or crop the artwork, and do not draw artwork for a cell the matrix marks Default.
5. **The page shows the three surfaces and nothing else.** Each frame is the splash, the greeting banner and the sidebar as a user would see them. Do not write requirement text, region chips, state samples (`resting` / `hover` / `selected` / `keyboard focus`) or explanatory notes into the page to show that a requirement is met — that is review commentary, not product UI. The matrix, the fallback rules (asset failed, theme expired, switch off), the contrast results and the "desktop only" scope go in the handoff island (`requirements`, `parts[].states`, `tier_locks`, `open[]`), and a requirement with nothing of its own to show gets no element and no `data-req` in the page.
6. A frame shows only its own region. Do not list all five regions on every frame.
7. Sidebar states are shown on the rail itself (hover, selected and keyboard focus on a real item), never as labelled sample chips somewhere else on the page.

## Still open (not answered by this folder)

- Product approval of the matrix, and the start/end dates.
- Greeting wording per occasion, region and language.
- Whether one failed asset reverts all three surfaces or only its own.
- What a user already in session sees when a start or end date passes.
