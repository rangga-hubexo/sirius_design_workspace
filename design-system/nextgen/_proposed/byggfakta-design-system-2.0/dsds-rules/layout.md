<!-- BEGIN dsds:generated — built from dsds/. Do not edit by hand. -->

# Design system rules — layout

Generated from the DSDS documents in `nextgen-monorepo/packages/ui/dsds/`.
Read a component's section before building with it. Cross-cutting rules —
colour, type, spacing, motion, iconography, content — are in `CLAUDE.md`,
which is always loaded.

---

### Accordion

Vertically stacked expand and collapse sections, hairline-divided. Single opens one at a time; multiple allows several. Height animates via a CSS grid-rows transition — one of only two sanctioned layout animations in the system.

| Prop | Values | Default | Required |
|---|---|---|---|
| `type` | `single` \| `multiple` | `"single"` | no |
| `collapsible` | `boolean` | `false` | no |
| `value` | `string` | — | no |
| `defaultValue` | `string` | — | no |
| `onValueChange` | `function` | — | no |

**Rules**

- **MUST NOT** Never animate accordion height with max-height.
  - Instead: grid-template-rows 0fr to 1fr.
  - _Why:_ max-height requires a magic number and animates at the wrong rate once content exceeds it.
- **MUST NOT** Never use an Accordion for a single section.
  - Instead: Collapsible.
- **MUST** Always give the trigger aria-expanded.

**Do not use Accordion when:**

- One standalone Show more block. → use `collapsible`. Collapsible is the single-item primitive Accordion is built on. An Accordion with one item carries list semantics it does not need.
- Switching between peer views of the same subject. → use `tabs`. Tabs keep all options visible at once. An accordion hides them behind labels.
- Hiding content the user must see. → use `card`. Collapsed content is content most readers never open.

**Accordion emission checklist**

- [ ] Height animates on grid-template-rows.
- [ ] Trigger is a button with aria-expanded.
- [ ] Two or more sections; otherwise Collapsible.

---

### AspectRatio

Locks a media or content block to a fixed width-to-height ratio — a thumbnail, a map preview, an embed — so surrounding layout never jumps as content loads.

| Prop | Values | Default | Required |
|---|---|---|---|
| `ratio` | `number` | — | no |
| `children` | `node` | — | no |

**Rules**

- **MUST** Always give the child an explicit object-fit.
- **MUST NOT** Never use AspectRatio as a loading placeholder.
  - Instead: Skeleton.

**Do not use AspectRatio when:**

- A loading placeholder whose shape is known. → use `skeleton`. Skeleton shows a pulsing block that reads as loading. An empty ratio box just looks like a gap.

**AspectRatio emission checklist**

- [ ] Child sets object-fit and fills the box.
- [ ] Used wherever media would otherwise shift layout.

---

### Card

Flat white surface, hairline border, 14px radius — the system's one card shape, used from list rows to detail panels. No drop shadow: hierarchy comes from the border and the flat fill.

| Prop | Values | Default | Required |
|---|---|---|---|
| `py` | `default` \| `sm` | `"default"` | no |
| `children` | `node` | — | no |

**Rules**

- **MUST NOT** Never add shadow to a Card.
  - Instead: rely on the 1px border and the flat --card fill.
  - _Why:_ tokens/elevation.css states hierarchy comes from flat colour and 1px borders, not shadow.
- **MUST NOT** Never give a Card a 16px radius.
  - Instead: --radius-xl at 14px.
  - _Why:_ Divergence #4 resolved to 14px; no 16px component step exists.
- **MUST** Always pass withAction to Card.Header when a Card.Action is present.
- **MUST NOT** Never mix py="sm" with default px on the same card.

**Do not use Card when:**

- Adding a drop shadow to lift a card. → use `card`. Hierarchy in this system comes from flat colour and 1px borders. Shadow is reserved for popovers, which float over content.
- A full-page container. → use `layout`. The content column is the page container. A card around a whole page adds an edge that means nothing.

**Card emission checklist**

- [ ] No shadow.
- [ ] Radius is 14px.
- [ ] Density props are consistent across the card's regions.

---

### Carousel

Scrollable, one-slide-at-a-time item viewer with previous and next controls that disable at the ends. Horizontal or vertical.

| Prop | Values | Default | Required |
|---|---|---|---|
| `orientation` | `horizontal` \| `vertical` | `"horizontal"` | no |
| `fadeEdges` | `boolean` | `false` | no |

**Rules**

- **MUST NOT** Never auto-advance a Carousel.
  - _Why:_ The system forbids decorative and scroll-triggered motion; auto-advance is both.
- **MUST** Always keep arrow-key paging available.
- **MUST NOT** Never put essential content only in a carousel.
  - Instead: a list.

**Do not use Carousel when:**

- Content the user must not miss. → use `entity-list`. Off-screen slides are frequently never seen. A list shows everything.

**Carousel emission checklist**

- [ ] No auto-advance.
- [ ] Arrow keys page the track.
- [ ] Controls disable at the ends.

**Drift — `packages/ui` differs:**

- The shipped component wraps embla-carousel-react. The authoritative version is native CSS scroll-snap: no drag-momentum physics, but the same keyboard paging and the same disable-at-the-ends behaviour.
- fadeEdges reproduces the downstream's edge mask exactly.

---

### Collapsible

A single show and hide section — the primitive Accordion is built on. Reach for Accordion when there are several sections; use this for one standalone Show more block.

| Prop | Values | Default | Required |
|---|---|---|---|
| `open` | `boolean` | — | no |
| `defaultOpen` | `boolean` | — | no |
| `onOpenChange` | `function` | — | no |
| `disabled` | `boolean` | `false` | no |

**Rules**

- **MUST NOT** Never use Collapsible for several coordinated sections.
  - Instead: Accordion.
- **MUST** Always give the trigger aria-expanded.
- **MUST NOT** Never animate collapsible height with max-height.

**Do not use Collapsible when:**

- Several sibling sections. → use `accordion`. Accordion coordinates the set, so opening one can close another. Independent Collapsibles cannot.
- Truncating a long text block. → use `expandable-text`. ExpandableText clamps to a line count and handles the more and less affordance for prose.

**Collapsible emission checklist**

- [ ] Trigger carries aria-expanded.
- [ ] Height animates on grid-template-rows.

---

### Pagination

Page-number navigation. A kit of parts rather than a number-range algorithm — build the page list, with ellipses for gaps, in the consuming view.

**Rules**

- **MUST** Always mark the current page with isActive and aria-current.
- **MUST** Always give Previous and Next accessible names.
- **MUST NOT** Never expect Pagination to compute a page range.
  - Instead: build the page list, including ellipses, in the consuming view.

**Do not use Pagination when:**

- Expecting a table to page itself. → use `table` with `pagination` composed next to it. Table owns sorting, selection, loading and empty — deliberately not paging or the display-columns menu; the page places Pagination (and a Popover + Checkbox columns menu) beside it.

**Pagination emission checklist**

- [ ] Current page carries isActive and aria-current.
- [ ] Previous and Next have accessible names.
- [ ] Ellipsis is aria-hidden.

---

### Resizable

Drag-to-resize split panes — a file browser beside a preview, a table beside a filter rail. Each panel needs an explicit id, and the handle between two panels references both by id.

| Prop | Values | Default | Required |
|---|---|---|---|
| `direction` | `horizontal` \| `vertical` | `"horizontal"` | no |
| `id` | `string` | — | **yes** |
| `defaultSize` | `number` | — | no |
| `beforeId` | `string` | — | **yes** |
| `afterId` | `string` | — | **yes** |

**Rules**

- **MUST** Always give each Resizable.Panel an id and each Handle a beforeId and afterId.
  - _Why:_ Sizes live in a ref map, not per-panel state, so the handle cannot infer its neighbours.
- **MUST** Always size the group explicitly.
- **MUST NOT** Never ship a drag-only handle.
  - Instead: support arrow keys on the focused handle.

**Do not use Resizable when:**

- A fixed two-column layout. → use `layout`. If the split never changes, a grid is simpler and needs no handle in the tab order.

**Resizable emission checklist**

- [ ] Every panel has an id; every handle has beforeId and afterId.
- [ ] Group has an explicit size on the split axis.
- [ ] Handle responds to arrow keys.

---

### ScrollArea

Scrollable region with a slim themed scrollbar instead of the browser default — a long list inside a fixed-height panel, or a sidebar's content area. Give it an explicit height, or a flex or grid context that constrains it.

| Prop | Values | Default | Required |
|---|---|---|---|
| `children` | `node` | — | no |
| `style` | `object` | — | no |

**Rules**

- **MUST** Always constrain a ScrollArea's height.
  - _Why:_ It is a plain overflow container; unconstrained it grows to fit and never scrolls.
- **MUST NOT** Never nest a ScrollArea around whole-page content.
  - Instead: let the page scroll, so the sticky top bar behaves.

**Do not use ScrollArea when:**

- Whole-page scrolling. → use `layout`. The page's own scroll carries the sticky top bar's hide-on-scroll behaviour. A nested scroll container breaks it.

**ScrollArea emission checklist**

- [ ] Height or flex constraint is set.
- [ ] Region is keyboard-scrollable.

---

### Separator

A 1px hairline rule. Vertical orientation needs an explicit height from its flex or grid parent — a 1px-wide, full-height line has no intrinsic size.

| Prop | Values | Default | Required |
|---|---|---|---|
| `orientation` | `horizontal` \| `vertical` | `"horizontal"` | no |
| `decorative` | `boolean` | `true` | no |

**Rules**

- **MUST** Always constrain the parent's height when using a vertical Separator.
  - _Why:_ A 1px-wide, 100%-tall line has no intrinsic size and renders as nothing.
- **MUST NOT** Never render a Separator thicker than 1px.
- **MUST NOT** Never set decorative false without a semantic reason.

**Do not use Separator when:**

- Separating rows in a list. → use `table`. A list of rows already has structure. Table and EntityList draw their own dividers and keep the row semantics.

**Separator emission checklist**

- [ ] Vertical separators sit in a height-constrained parent.
- [ ] 1px weight.

---

### Sidebar

The app shell's primary nav rail — a floating inset card, 256px expanded, an 80px icon rail collapsed, and an overlay drawer under 768px. Hover is its own token, one earth step above the rail; active is mint.

| Prop | Values | Default | Required |
|---|---|---|---|
| `side` | `left` \| `right` | `"left"` | no |
| `variant` | `floating` \| `flush` \| `inset` | `"floating"` | no |
| `collapsible` | `icon` \| `offcanvas` \| `none` | `"icon"` | no |
| `persistKey` | `string` | — | no |
| `showOn` | `mobile` \| `always` | `"mobile"` | no |
| `isActive` | `boolean` | — | no |

**Rules**

- **MUST NOT** Never use --sidebar-accent for the rail's hover state.
  - Instead: --sidebar-hover. Accent is the active fill.
  - _Why:_ Divergence #9: using one token for both made hover and active indistinguishable.
- **MUST NOT** Never re-implement the collapse with inline styles.
  - Instead: it is all CSS off data-state.
- **MUST NOT** Never collapse the rail to less than 80px.
- **MUST** Always give a collapsed MenuButton an aria-label.

**Do not use Sidebar when:**

- Secondary navigation inside a page. → use `tabs`. There is one rail per application. A second one competes with it for the role of primary navigation.
- A temporary panel of content. → use `sheet`. Sheet is the transient side panel. The rail is permanent furniture.

**Sidebar emission checklist**

- [ ] Hover and active use different tokens.
- [ ] Collapsed rail is 80px.
- [ ] Collapsed items carry aria-label.

**Drift — `packages/ui` differs:**

- The shipped rail collapses to SIDEBAR_WIDTH_ICON = '3.5rem', which is 56px — not the specified 80px. Note this also makes divergences.md #9 stale: it records the downstream as a 48px strip.
- The shipped rail hovers on `hover:bg-sidebar-accent`, the same token it uses for `data-[active=true]`. Hover and active are therefore visually identical downstream — precisely the defect divergence #9 was raised to fix. `--sidebar-hover` exists in tokens/colors.css but has no consumer in packages/ui.
- Drag-to-resize, nested MenuSub items, MenuAction and MenuSkeleton are not reimplemented in the authoritative version.

---

### Table

The data table — one component for projects, companies and tenders (FOUN-2265, divergence #16). The page writes the rows, so column sets are free; the table owns sorting, the sticky header, the sticky first column, scroll-edge fades, selection, loading and empty. No zebra striping.

| Prop | Values | Default | Required |
|---|---|---|---|
| `size` | `default` \| `md` \| `lg` | `"default"` | no |
| `stickyHeader` | `boolean` | `true` | no |
| `stickyFirstColumn` | `boolean` | `true` | no |
| `fade` | `boolean` | `true` | no |
| `selectable` | `boolean` | `false` | no |
| `selected` | `string[]` | — | no |
| `onSelectionChange` | `function` | — | no |
| `defaultSort` | `{ key, dir }` | — | no |
| `onSortChange` | `function` | — | no |
| `loading` | `boolean` | `false` | no |
| `empty` | `{ title, description, action? }` | — | no |
| `stickyTop` | `number` | measured | no |
| `children` | `node` | — | no |

Parts: `Table.Header`, `.Body`, `.Footer`, `.Row` (`rowId`, `href`, `isNew`), `.Head` (`sortKey`, `align`, `entity`), `.Cell` (`sortValue`, `align`), `.EntityCell` (`icon`, `title`, `subtitle`, `href`, `badge`, `sortValue`), `.Caption`.

**Rules**

- **MUST** Always use Table.EntityCell for the first column of a project or company row — with `icon` for projects, without it for companies.
  - _Why:_ The two entity variants are one prop, not two components.
- **MUST NOT** Never pass `icon` to a company's EntityCell.
- **MUST** Always keep a real link in a row that has `href` — the EntityCell title, or a link in a cell.
  - _Why:_ Row click is `onClick` on the `tr`; the link is the keyboard and screen-reader path.
- **MUST NOT** Never add hover to an inert row.
  - _Why:_ Hover applies only to rows with `href` or `onClick`; a hover that promises a click going nowhere is the failure TendererTableRow was written to avoid.
- **MUST** Always give numeric columns `align="right"` on both the head and its cells, and a numeric `sortValue`.
- **MUST NOT** Never put paging or a display-columns menu inside the table.
  - Instead: compose `Pagination` and `Popover` + `Checkbox` next to it.
- **MUST NOT** Never add zebra striping to a Table.
  - _Why:_ Row states are `--muted` (hover, selected) and `--active` (isNew); a third fill competes with both.
- **MUST** Always give a Table a caption or accessible name.
- **MUST** Always mark the entity column's head with `entity` so the loading skeleton takes its shape.

**Do not use Table when:**

- Page layout. → use `layout`. A table announces rows and columns of data. Using one for layout tells screen-reader users a relationship that is not there.
- A compact linked stack with no comparable columns. → use `entity-list`.

**Table emission checklist**

- [ ] First column is Table.EntityCell (icon for projects, none for companies) or a free Cell for tenders.
- [ ] Rows with href carry a real link; inert rows have no href.
- [ ] Sortable heads have sortKey; their cells have sortValue when the text is not the sort order.
- [ ] Numeric columns right-aligned on head and cells.
- [ ] Pagination and the columns menu sit beside the table, not inside.
- [ ] The table has a caption or accessible name.

**Drift — `packages/ui` differs:**

- The shipped `table.tsx` is still the v1 primitive (thead/tbody/tr/th/td with class overrides). Sorting, the ghost sticky header, the sticky column, fades, selection, loading, empty and `Table.EntityCell` are authoritative-only until the Hubexo Rise rollout (02 Find projects · 04 My projects index · 04 Folder detail · 06 Find companies · 03 Tenders tab · 05 Tenders index · 05 Procurement detail invites) lands and each page drops its local `.of-*` CSS and ghost/fade JS.
- `data-table` no longer exists in this system; `packages/ui/dsds/components/data-table.dsds.json` should be deleted when `table.dsds.json` is rewritten (draft: `plans/table.dsds.json`).

---

### Tabs

Two visual variants sharing one API. rounded is a pill-track segmented control — the everyday choice. underlined is for a page-level section switcher over a plain background. One measured marker slides between tabs rather than one state blinking off and another blinking on.

| Prop | Values | Default | Required |
|---|---|---|---|
| `variant` | `rounded` \| `underlined` | `"rounded"` | no |
| `value` | `string` | — | no |
| `defaultValue` | `string` | — | no |
| `onValueChange` | `function` | — | no |
| `background` | `light` \| `dark` \| `transparent` | — | no |
| `width` | `hug` \| `fill` | `"hug"` | no |

**Rules**

- **MUST NOT** Never use --ease-spring on the Tabs marker.
  - Instead: --ease-out at --duration-fast.
  - _Why:_ The spring is deliberately exclusive to Toggle; it does not generalise.
- **MUST NOT** Never fade Tabs.Content.
- **MUST** Always write variant="default" on every NumberBadge inside a trigger.
- **MUST NOT** Never use width="fill" with two tabs.

**Do not use Tabs when:**

- Two tabs with width="fill". → use `tabs`. A half-container-wide underline reads as a segmented control that lost its pill. Use hug for two tabs.
- Navigating to a different page. → use `breadcrumb`. Tabs swap panels within one view. A tab that navigates away breaks the back button's meaning.
- A binary on/off setting. → use `toggle`. Toggle carries pressed semantics and owns the spring. Tabs are for content panels.

**Tabs emission checklist**

- [ ] Marker uses --ease-out, not the spring.
- [ ] Panels swap instantly, no fade.
- [ ] aria-selected, aria-controls and aria-labelledby are wired.
- [ ] NumberBadge default variant on every trigger.

**Drift — `packages/ui` differs:**

- The shipped Tabs has no sliding marker at all. Its trigger carries only `transition-colors`, so the active state blinks off one tab and on at another — the exact behaviour divergence #12 was raised to remove.
- The measured-marker implementation (useSlidingIndicator, shared with Toggle), the rounded/underlined variant split, the background and width props on Tabs.List, and the reduced-motion and prefers-contrast paths are all authoritative-only.
- Migrating Tabs downstream is the single largest behavioural gap in the layout group.

---

<!-- END dsds:generated -->
