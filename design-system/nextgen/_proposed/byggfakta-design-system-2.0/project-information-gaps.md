# Project information page — component gaps

What `ProjectInformation.dc.html` needed, what the design system already had, and what
is still built inline in the page and should be promoted. Source:
`Project Information.fig` → `/Project-details-page/Overview` (node `4460:9675`).

**Nothing in this list is a coverage advisory.** These are the real business components
the Overview screen uses that this system has no counterpart for. See `CLAUDE.md` for why
`check_design_system`'s family/token arithmetic is separately WON'T-FIX.

**Page structure (Aug 2026).** The screen is now a shell plus one file per tab:
`ProjectInformation.dc.html` owns the sidebar, `UtilityBar`, `PageHeader` and the tab strip
(open tab persisted in the URL hash); `ProjectOverviewTab.dc.html`,
`ProjectMaterialsTab.dc.html` and `ProjectInformation-ImagesTab.dc.html` hold tab content
and mount via `dc-import`. Tenders, Companies &amp; people and Comments render a
`ContentEmptyState` placeholder until built — one tab at a time.

---

## Used from the design system, unchanged

`Button` (default / secondary / ghost, `size="icon"`, `size="sm"`) · `Badge`
(`secondary` / `outline` / `active` / `information`) · `NumberBadge` · `Avatar` +
`Avatar.Fallback` · `Separator` · `Tabs` + `.List` + `.Trigger` · `Breadcrumb` + parts ·
`CopyButton` · `Timeline` (data-driven `items`) · `Textarea` · `Toaster` / `Toast` ·
Lucide icons from CDN.

Two matched hex-for-hex with no adjustment and are worth recording:

- **`Tabs` (rounded, `background="light"`)** is exactly the file's
  `.project-information-tab` — `--muted` track, 4px padding/gap, full radius, 32px
  trigger at `0 20px`, active fill `--tabs-active` (#70e77f). No new component needed.
- **`Timeline`** is exactly `.timeline-event-row` + `.timeline-rail` — 12px dot, 2px
  connector, gap 12, title 14/20, description 12/16, past green / future `--disabled`.

---

## Missing — 10 families, built inline in the page

| # | `.fig` family | Variants | What it is | Proposed home |
| --- | --- | --- | --- | --- |
| 1 | **Project details header** | 3 (Project state) | 64px category tile · 30px title over 30px muted location · mint 42px bookmark · 4 labeled fields at 128px gaps | `components/navigation/page-header/PageHeader` |
| 2 | **Labeled field** | — (21 instances) | 12/16 muted label over 16/24 value | `components/content/detail-field/DetailField` |
| 3 | **Row** + **Cell** | — | 2-up label/value grid; 14/20 label with `:`, 16/24 value | same file — `DetailField` + `DetailGrid` wrapper |
| 4 | **Design & Planning** / **Main contractor** (+ `.Stages-badge/*`, `.timeline-rail`, `.timeline-event-row`, `Stages/timeline`) | 2 + 2, 15 stage badges | Collapsible stage timeline with a current-stage badge in the header | `components/content/stage-timeline/StageTimeline` |
| 5 | **Researcher Card** | 2 (State) | Latest update / History tab pair, posting date, body, researcher contact, next-expected-update badge | `components/content/researcher-card/ResearcherCard` |
| 6 | **Sales coach** | 2 (Default, No answer) | Mint AI panel — Analysis / Match / Recommended next step, thumbs feedback, feedback dialog + toast | `components/feedback/ai-insight/AiInsightCard` |
| 7 | **Top Candidate** | 2 (Collapsed, Expanded) | Role group header (icon tile, role, "4 suggested companies") wrapping a 2×2 card grid + show more/less | `components/content/candidate-group/CandidateGroup` |
| 8 | **Company card** + **Recommendations card** | 6 + 2 | Logo/name/org-no, location, category badges, separator, main contact | `components/content/company-card/CompanyCard` |
| 9 | **Project card** | 2 | Category tile, title, save button, icon+text meta rows, optional status badge | `components/content/project-card/ProjectCard` |
| 10 | **Map Marker** | — | 24px white ring pin, `--pin` stroke, `--pin-fill` centre | `components/content/map-pin/MapPin` |

**Built since (Images tab).** ~~**Image-grid** (3 variants: Columns 2/3/4) + **Image +
Description** (2: Default/Hover)~~ → `components/content/image-gallery/ImageGallery`
(+`.Item`); ~~the **Lightbox** frame~~ → `components/overlays/lightbox/Lightbox`. The
file's Columns=2/3/4 set ships as one `columns` prop defaulting to `'auto'` — the tile's
own min 230 / max 320 expressed as a grid track, which gives 4-up at the 1104px content
width and steps to 3 and 2 without a breakpoint list. The Hover variant is a CSS state,
not a file. The file's expand button is decoration inside the tile button rather than a
second focus stop, because it fires the same action.

Also in the frame but deliberately **not** new components:

- **Utility Bar** — `Breadcrumb` + `Command` + two `Button`s. Worth extracting as a
  layout piece next to `PageHeader`, but it introduces no new visual vocabulary.
- **The 15 `Stage=*` badge symbols** (Early planning … Completed) are one `Badge` with a
  `stage` prop, not 15 files — same rule as the rest of this system's per-state symbols.
- **`Icon / *`, `Dialog / Close Icon`, `Tabs / Trigger`, `Checkbox`, `Toast`,
  `Textarea Surface`** — already covered by Lucide-from-CDN or an existing component.
- **The map itself** — `StaticMap` / `InteractiveMap` remain permanently out of scope
  (third-party runtime wrappers). `MapPin` is the styleable part.

---

## Proposed sequencing

**Wave 1 — pure extraction, no product decision.** Mechanical ports of geometry already
transcribed from the file. ~~`PageHeader` (#1)~~, ~~`UtilityBar`~~ and ~~`ImageGallery` +
`Lightbox`~~ are **built** — `components/navigation/page-header/`,
`components/navigation/utility-bar/`, `components/content/image-gallery/` and
`components/overlays/lightbox/`, all consumed by `ProjectInformation.dc.html`. Remaining:
`DetailField` + `DetailGrid` (#2, #3), `MapPin` (#10).

**Wave 2 — composition of existing primitives.** `StageTimeline` (#4) = `Timeline` +
`Badge` + `Collapsible`. `CandidateGroup` (#7) = header row + `CompanyCard` grid +
`Collapsible`. Both are assembly, not new visual language.

**Wave 3 — needs a data shape and copy sign-off.** `CompanyCard` (#8), `ProjectCard`
(#9), `ResearcherCard` (#5), `AiInsightCard` (#6). Each carries real product semantics
(which contact is "main", what a recommendation sentence is allowed to assert, what the
researcher tab set actually is), so each needs an owner rather than a mechanical port.

---

## Open questions

1. **Naming.** `AiInsightCard` or `SalesCoachCard` for #6? `ProjectCard` or the readme's
   `Opportunity-Card` for #9? `CompanyCard` currently has to cover both the
   involved-companies and the recommendations use — one component with a `variant`, or
   two?
2. **Stage vocabulary.** The 7 design-and-planning and 8 main-contractor stage names are
   fixed product vocabulary. Should they ship as an enum in the design system (so the
   badge and the timeline can't drift), or stay page data?
3. **Tab counts.** The file's tab badges all read `8` (Figma placeholder). The template
   ships with counts off (`showTabCounts` tweak) — real counts need a data source.
4. **Sector badges.** The file repeats one badge 4× as a placeholder. The page shows
   `Commercial, Industrial & Transportation` (the file's real string) plus three plausible
   taxonomy chips — replace with the real sector taxonomy.
5. **Architect candidates.** The file's collapsed Architect row says "4 suggested
   companies" but never shows them. The page now expands to four placeholder
   architecture firms (Tengbom, White, Link, C.F. Møller) with invented org numbers and
   collaboration counts — replace with real recommendation data.
5. **Researcher card tabs.** The file renders 8 trigger slots with 6 hidden; the two
   visible read `Latest update` and `History`. Confirmed?
6. **Project photography.** The file carries exactly two bitmaps for this tab (one grid
   tile repeated, one lightbox shot); the Images tab ships those two plus five striped
   placeholders and invented sources. Real photos and credits needed. The file's counter
   reads `2 / 7`, so seven is the intended set size.

---

## Motion

The three collapsing surfaces (both stage timelines, the candidate grid, the Architect
group) animate on the system's one sanctioned height animation
(`grid-template-rows: 0fr → 1fr`, `--duration-enter`, `--ease-out`, snapping under
reduced motion). All four chevrons rotate 180° over `--duration-fast`.

**These are driven by DOM attributes, not component state, and that is deliberate.** A
`setState` in this page re-renders the whole tree and replaces every node, which destroys
the from-state a CSS transition needs — so `Collapsible` and any state-driven transition
silently snapped instead of animating. The toggles now flip `data-collapse` /
`data-chev` / the label text in place (`Component.flip()`), and the transitions run.
Two related traps worth remembering: `renderVals()` must return **stable** references
(a fresh array or arrow function each call reads as new input and re-renders forever),
and `lucide.createIcons()` must only run when an `i[data-lucide]` placeholder is actually
present, or it and React chase each other.

Append **`?debug=motion`** to the page URL to outline every animated surface with a
label — blue dashed for what animates today, red dashed for what is still static
(`#1` dialog enter/exit, `#4` utility-bar hide-on-scroll, `#5` press feedback on the two
raw `<button>`s).

Two additions beyond the audit: the researcher card is `position:sticky` and fades out as
its container's bottom edge takes it away (`animation-timeline: view()`, guarded by
`@supports`) — the only scroll-driven motion on the page, and worth a line in the system's
motion contract if it stays. And `#4`'s 32px `background → transparent` protection
gradient now ships; only the hide-on-scroll half remains.
