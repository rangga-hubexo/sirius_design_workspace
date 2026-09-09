# Divergence decisions — doc vs. code

One decision per row, so the "publish both and label it" pattern in `readme.md`
can be deleted. Each row: what the two sources say, the decision, the exact edit,
and whether applying it changes what renders.

**Status key** — 🟢 nothing left to do in this project · 🟡 decided, not yet
applied, changes rendered output · 🔴 needs a product answer.

> **Verified against source 2026-08-07.** Every row below was re-checked against
> `tokens/*.css`, `components/**` and `guidelines/**`. Four rows had stale edit
> instructions; they are corrected in place and marked **[was stale]**.
>
> Edits to `docs/design/design.md` are listed for the record but are **deferred**
> — CLAUDE.md defers syncing the doc back. Nothing in this project blocks on them.

**Open work in this project:** #13 and #14, both raised by the seven components
promoted from Hubexo Rise and both needing a product answer rather than an edit.
#2 and #8 are applied; #3 is owned by Jesper outside this file.

---

## 🟢 #17 — UtilityBar: the shipped top bar · CODE WINS · APPLIED 2026-09-07

The first `UtilityBar` was extracted from the project-information design — a
24px-padded strip with rail trigger, breadcrumb, a 400px search *button* that
opened `Command`, and page actions. None of that ships. The repo's bar
(`apps/frontend/src/components/topnav`) is a `Topnav` header that hides on
scroll-down with a 32px protection gradient under it, wrapping a `UtilityBar`
grid — trigger (mobile only) · `SearchBar` · spacer — with 16px/12px padding.
The search is a real `Input` in a 44px muted pill (540px, 660px while focused
or open) whose results panel attaches flush under the field over the black/40
backdrop. The breadcrumb is rendered by the page, under the bar.

**Decision:** the component now mirrors the repo, structure and values
(`readme.md` → Not built yet, `dsds-rules/navigation.md` rewritten). Where the
repo met this system's rules:

- **Motion reads tokens.** The repo's `duration-300 ease-out` on the header
  slide, the pill's radius/background swap and the width expansion is a
  Tailwind default (see #3). Here: `--duration-slide` + `--ease-out` for the
  slide, radius and width; `--duration-color` for the background; the backdrop
  fades in over `--duration-enter` and out over `--duration-exit`.
- **The width expansion animates a layout property** (`max-width` 540→660).
  Kept — it is the product's one visible search behaviour and the element is
  centred in its own grid cell, so it relayouts only itself — and it joins the
  sidebar width and the accordion rows as a sanctioned exception.
- **Off-scale spacing kept verbatim:** 12px bar padding (`py-3`) and the 12px
  tender-row gap (`gap-3`). They join the #14 list of documented exceptions.
- **The side cells are 36px, not the repo's 28px `size-7`.** They exist to mirror
  the rail trigger so the search stays centred, and this system's
  `Sidebar.Trigger` is 36px. Invisible on desktop; the trigger's size is the
  Sidebar's decision, not the bar's.
- **The match highlight is `<strong>` at Medium**, as the product's
  `globals.css` styles it — never faux-bold.
- **`position: fixed` on the backdrop** is the repo's, and the layout rule's
  cookie-consent exception gains a sibling: a full-viewport scrim can be
  nothing else. It stays the only alpha fill besides the ones `readme.md` lists.

**Rendered output changes:** yes — everything about the bar. **Downstream:**
none; the repo is already this.

---

## 🟢 #16 — Table v2 (FOUN-2265) · THIS SYSTEM DECIDES · APPLIED 2026-09-04

The My Projects enhancement spec replaced the v1 `Table` primitive with one
table that owns sorting, the sticky header, the sticky first column, edge
fades, selection, loading and empty, and deleted `DataTable` (paging and the
display-columns menu are composed next to the table — `Pagination`,
`Popover` + `Checkbox`). Where the approved values met this system's hard
rules, the rule won and the change is recorded here; where the spec left a
choice open, the decision is recorded here.

**Rule conflicts, resolved for the system**

- `Table.EntityCell` gap **16px**, not the spec's 12px — the spacing scale has
  no 12; `TendererTableRow` already uses 16 between avatar and text.
- Gap under a pinned page header **8px**, not 10px — same reason.
- Hover borders and the hovered icon tile use `var(--background)`, not `#fff`;
  the hover pill radius is `var(--radius-xl)`, not a literal 14px. Same values,
  no visual change.
- The 48px scroll-edge fades are gradients. They stay: the layout rule bans
  gradients *as decoration*, and these are a scroll affordance, like the
  header protection gradient. `readme.md` → Backgrounds & imagery now names
  both.

**Gaps in the spec, decided**

- Hover (the pill treatment) applies **only to rows with `href` or `onClick`**.
  An inert row hovering would promise a click that goes nowhere — the
  reasoning `TendererTableRow` already carried, now the component's own rule.
- Selected rows fill `--muted`, flat (no pill radius) — continuity with v1.
- Whole-row navigation is `onClick` on the `tr` (inner links, buttons and
  checkboxes are excluded; modifier-click opens a new tab). The `EntityCell`
  title stays the real `<a>` for keyboard and screen readers. No stretched
  overlay: it fights the sticky column.
- The whole header row uses `--type-caption` (400 12px/16px, muted) — the
  spec's sort-button font is exactly that token; plain heads sit in the same
  row and get the same style.
- `stickyTop` is the one addition to the spec's API: an override for the
  measured header offset, for pages where auto-detection has nothing to find.
  Auto-detection also pins to the top of an element scroll region (cards,
  panels) instead of the page header.
- Header protection gradient is found by `[data-header-gradient]` or
  `[data-protection-gradient]` — Hubexo Rise pages add the attribute.
- No `manualSort`: sorting stays uncontrolled as specified. Server-sorted
  pages get a harmless client re-sort of the current page by the same key.

**Rendered output changes:** yes — header type 14px medium → 12px regular,
cell padding 8 → 16, hover only on interactive rows, `DataTable` gone.

**Downstream:** `packages/ui/dsds/components/table.dsds.json` must be
rewritten and `data-table.dsds.json` deleted, then the agent docs regenerated
and re-pushed. A draft of the new file is in `plans/table.dsds.json`. The
generated rule files in this project were hand-edited to match in the
meantime.

---

## 🟢 #15 — Pill `outline` variant · THIS SYSTEM DECIDES · APPLIED 2026-09-01

The repo's `pill-variants.ts` ships only `default` and `secondary`, but app code
builds a third look by hand: `variant="secondary"` +
`className="border-border bg-background"` — in `filter-badge-group.tsx` (with
`hover:bg-accent`) and `copilot-suggestion-chips.tsx`. A repeated override is a
variant without a name.

**Decision:** promoted to `variant="outline"` here — white `--background`, 1px
`--border`, `--secondary-foreground` text; hover fills `--accent` (the filter-badge
treatment; color-only per the hover rule). Named `outline` to match `Badge`'s
white+border variant; `Button` deliberately has none (#6 — its `secondary` is
already white-with-border). **Downstream:** the repo should add `outline` to
`pill-variants.ts` and drop the two className overrides — drift to migrate.

---

## 🔴 #14 — `Avatar` can't render a brand entity tile · NEEDS A PRODUCT ANSWER

Found while promoting `CompanyCard` and `ProjectCard` from Hubexo Rise. Two
things the readme describes but `Avatar` cannot do:

1. **No mint background.** The readme says brand entity avatars are a logo crop
   on `--select`; `Avatar`'s `background` offers only `placeholder` / `muted` /
   `info`. Brand identity tiles are therefore still hand-rolled per page.
2. **`Avatar.Image` hard-codes `object-fit: cover`.** Company logos are
   wordmarks on white — `cover` crops them to an unreadable fragment. Both card
   components work around it by passing a plain `<img>` as `Avatar` children.

**Options.** Add `background="active"` plus a `fit` prop on `Avatar.Image`, or
sanction the children escape hatch and document it. The first changes a
published component's API; the second leaves two ways to put an image in an
avatar. Needs an owner for `Avatar`.

---

## 🟢 #13 — Uppercase eyebrow labels · RESOLVED BY REMOVAL · 2026-09-04

`StatCard` was a Hubexo Rise approximation, not a codebase component. The
codebase's `StatisticCard` (`apps/frontend/src/components/cards/statistic-card`)
has a sentence-case `Body` title, Regular weight, zero tracking — no eyebrow
exists anywhere in shipping code. `StatCard` and its `labelCase` prop are
deleted; `StatisticCard` replaces it 1:1. Nothing to decide.

---

## 🟡 #14 — Off-scale spacing inside the card family · THIS SYSTEM DECIDES

The 1:1 card ports carry the source's spacing verbatim, and some of it is off the
eight-step scale: `ProcurementItemCard` column gap 36px; `OpportunityCard` row gap
14px and tenders-accordion gap 10px; `ContactWithRole` / `TextGroup` / `LabelGroup`
gap 6px; the `Card` header gap 6px (shadcn's `gap-1.5`). Kept as shipped so the
system matches the product pixel-for-pixel today.

**Decision:** round each to the nearer step (36→32, 14→16, 10→8, 6→4 or 8) here
first, then migrate the repo — or sanction 6px as a half-step for icon-to-label
pairs, which is the one recurring case. Until then the values above are the
documented exceptions, not a licence for new ones.

---

## 🟢 #12 — Tabs' active state · THIS SYSTEM DECIDES · APPLIED 2026-08-07

`Tabs` and `Toggle` are the same object visually — a track with one marker — but
behaved differently: Toggle's marker was measured and slid, while Tabs swapped
`background-color` over `--duration-color`, so the pill teleported. Same shape,
two behaviours in one system.

**Decision.** One implementation. `useSlidingIndicator` in
`components/shared/motion.js` is now the single measured-marker primitive; both
components consume it. Tabs' marker slides on `translateX` + width.

**Timing does not follow Toggle.** Tabs uses `--ease-out` at `--duration-fast`.
`--ease-spring` stays exclusive to Toggle per `readme.md` → Motion — overshoot on
a page-level section switcher reads as imprecision, not personality.

**Keyboard moves are exempt.** Arrow-key navigation sets `data-instant` on the
marker (`transition:none`): the system never animates a keyboard-initiated action,
and arrowing across five tabs must not fire five slides.

Also applied in the same pass, none of it a divergence — plain absence:
`:focus-visible` (Tabs was the only interactive component that set `outline:none`
and gave nothing back), `aria-selected`/`aria-controls`/`aria-labelledby`, roving
`tabIndex` with Left/Right/Home/End, `@media (hover:hover)` gating, and a
`prefers-reduced-motion` path. `Toggle` picked up the same focus ring, hover
gating and `aria-pressed`.

**Rejected deliberately:** press `scale(0.97)` on triggers (a pill scaling inside
a 4px track jitters; the marker arriving is the feedback) and a fade on
`Tabs.Content` (a panel that fades in but is replaced instantly is a
half-animation, and it flickers under arrow-key navigation).

---

## 🟢 #13 — `--duration-spring`: 320ms or 220ms · CODE WINS · APPLIED 2026-08-07

`readme.md` → Motion listed `320ms`; `tokens/elevation.css` ships `220ms` with a
reasoning comment attached. The token wins — `readme.md`'s table is corrected to
`220ms` and now carries the reason inline: past ~250ms, overshoot on a
repeatedly-clicked control reads as lag rather than bounce.

---

## 🟢 #3 — Motion timing · DOC WINS · HANDED OFF TO JESPER 2026-08-07

Doc: `120ms`, `cubic-bezier(0.22, 1, 0.36, 1)`. Code: `duration-150 ease-out`.
The 30ms difference is imperceptible; the doc's curve is a deliberate brand
choice and the code's value is a Tailwind default nobody picked.

**Jesper has updated motion timing outside this file — not applied here, and
not to be applied here.** Re-verify `tokens/elevation.css` against his change
before treating any of the notes below as current.

Scope as last verified (2026-08-07), retained for reference: collapse
`--duration-color` (120ms) and `--duration-fast` (150ms) into one
`--duration-fast: 120ms`; repoint the three `--duration-color` consumers
(`Breadcrumb.jsx`, `Tabs.jsx`, `Table.jsx`); replace the literal `120ms` in
`BarChart.jsx`, `PieChart.jsx` and `RadialChart.jsx`. `Tabs.jsx` has no
hardcoded `150ms` — it already reads a token.

---

## 🟢 #2 — Two brand shadows vs. the stock shadcn ramp · APPLIED 2026-08-07

`tokens/elevation.css` states the system's own rule: *hierarchy comes from flat
color and 1px borders, not shadow.* An 8-step shadow ramp contradicts that, and
every step of it was unmodified stock shadcn — inherited, not designed.

**Applied.** `--shadow-card` and `--shadow-popover` are now the only real values
in `tokens/elevation.css`. The eight stock names are aliases onto them (kept so
repo CSS compiles during migration, marked deprecated, delete once migrated):
`2xs`/`xs`/`sm`/`(base)`/`md` → `--shadow-card`; `lg`/`xl`/`2xl` →
`--shadow-popover`. The "both are published" note at the top of the file is gone.

**What changed visibly:** anything on `--shadow-sm`/`--shadow-md` picked up the
softer, wider brand card shadow.

---

## 🟢 #8 — `base/pin` and `success-foreground` · CODE WINS · APPLIED 2026-08-07

**[was stale twice]** This row was first written as two unshipped tokens, then
narrowed to "delete `--pin`, it has no consumer." Both readings were wrong — the
product *does* draw map pins; they just weren't reading the token.

**What was actually true:** `HomeScreen.dc.html` drew three lucide `map-pin`
markers as `color: var(--primary)` (`#0b240e`) with `fill: var(--brand-mint-01)`
(`#d8f2d7`), while `--pin` sat unused at `--brand-green-05` (`#0f3b25`) — a third
green nobody rendered. And a real pin is two colors, so one token could never
express it.

**Decided by product: code wins — the shipped treatment is the pin.** Applied:

- `--success-foreground` — unchanged, stale `/* Figma only */` comment deleted.
- `--pin: var(--primary)` — repointed from `--brand-green-05` to the value that
  actually renders. Figma's `base/pin` green is retired.
- `--pin-fill: var(--brand-mint-01)` — new; the marker interior had no token.
- `HomeScreen.dc.html` — all three markers now read `var(--pin)` /
  `var(--pin-fill)`, closing a direct `--brand-*` binding in a screen file.

**Nothing changes visibly** — the tokens were set to what was already rendering.

**Follow-on, not blocking:** the same screen still binds `--brand-earth-01` (×4)
and `--brand-earth-04` directly for the map placeholder's hatch fill and radius
ring. Same rule violation, different element. Left alone because the placeholder
is mock furniture and `InteractiveMap`/`StaticMap` are out of scope per
`readme.md` — worth a semantic token if a real map component ever lands.

---

## 🟢 #4 — Card radius · DECIDED 2026-08-07 · CODE WINS, 14px

Every radius derives from one `--radius: 10px`; `--radius-xl: 14px` is the top of
the scale and cards use it inside and out. Adding a one-off 16px step for a single
component is how a scale starts drifting.

**Decided by product: ship 14px (`--radius-xl`); 16px is removed, no
`--radius-2xl`.** `tokens/shapes.css` is already correct and no 16px radius
exists anywhere in the project — **nothing to apply here.**
Remaining edit: correct `design.md` *(deferred)*.

---

## 🟢 #1 — Universal hover overlay vs. five hover tokens · CODE WINS

Doc: one `rgba(0,0,0,.06)` overlay everywhere. Code: five hover tokens, and
`default`/`destructive` buttons **fully invert** — near-black forest green flips
to mint. That inversion is the most recognisable interaction in the product; a
flat 6% overlay would erase it.

The five tokens in `tokens/colors.css` (`--card-hover`, `--primary-hover`,
`--secondary-hover`, `--destructive-hover`, `--destructive-hover-foreground`) are
the sole hover authority.

**[was stale]** The old note said to delete the universal-overlay rule from
`guidelines/brand-states.html`. **There is no such rule in that file** — the card
already teaches inversion ("Hover — inverts", neutral surfaces step to `#f7f7f2`)
and is correct as written. No component changes either; code already does this.
Remaining edit: delete the overlay rule from `design.md` *(deferred)*.

---

## 🟢 #9 — Categorical chart palette · ALREADY RESOLVED

`design.md` specified a categorical palette; code improvised one where three slots
duplicated status tokens. `tokens/charts.css` now publishes four 6-step hue ramps
and the rule is **one step per hue**.

**Edit:** delete the row from `readme.md`. Nothing else to do.

---

## 🟢 #11 — `base/success` vs. three drifting greens · ALREADY RESOLVED

`tokens/colors.css` has a single value: `--success` and `--base-success` both
resolve to `--brand-green-02`. The doc's position won.

**Edit:** delete the row from `readme.md`. Keep `--base-success` as an alias only
— it exists so repo code compiles — and stop using it in new components. Drop it
entirely once the repo is migrated.

---

## 🟢 #5 — Badge pills vs. `rounded-md` · CODE WINS

`readme.md` already calls the doc wrong here, and this system's inventory settles
it structurally: **`Badge` is 8px and non-interactive** (status), **`Pill` is
`--radius-full` and interactive** (removable chip). Two components, two shapes —
not one component with a contested radius.

**Edit:** correct `design.md`; state the Badge/Pill split as the rule *(deferred)*.

---

## 🟢 #6 — Figma `Outline` button vs. code `select` · CODE WINS

`Button` ships six variants: `default`, `destructive`, `secondary`, `ghost`,
`link`, `select`. An `Outline` variant would duplicate `secondary`, which is
already white-with-1px-border. `select` is real, shipped, and carries
`data-selected` state semantics Figma's `Outline` doesn't have.

**Edit:** remove `Outline` from the Figma button family; document `select` in
`design.md` *(deferred)*. (`Badge` keeps its own `outline` variant — different
component, no conflict.)

---

## 🟢 #9 — Sidebar hover fill · THIS SYSTEM DECIDES · APPLIED 2026-08-07

The home-screen design file hovered nav items on `--tabs-background-dark` (`#edede5`);
the old `Sidebar` component hovered on `--sidebar-accent` (mint-01) — the same fill it
uses for the **active** item, so hover and active were indistinguishable. Neither is
right: a *tabs* token has no business inside the rail, and hover must not read as
selected.

**Decision:** hover is its own semantic token, `--sidebar-hover: var(--brand-earth-02)`
— one earth step above the rail. Active stays `--sidebar-accent` (mint-01) with
`--sidebar-accent-foreground`. Applied in `tokens/colors.css` and
`components/layout/sidebar/Sidebar.jsx`.

**Downstream:** `nextgen-monorepo/packages/ui` still hovers the rail on mint and
collapses to a 48px icon strip; this system now specifies **80px** and the earth
hover. Drift to migrate, not a second opinion.

---

## Also open in the source, so open here

Not divergences — genuinely undecided, each needs an owner: a scrim/backdrop
token (missing), tab-variant consolidation (three variants in the wild), the
empty-state standard, breakpoints, and form-layout conventions.
