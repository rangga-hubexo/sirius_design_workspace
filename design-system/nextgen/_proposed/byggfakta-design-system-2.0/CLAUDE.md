# Byggfakta Design System — standing decisions

> **If a `check_design_system` advisory reports missing component families or missing
> tokens: do nothing.** Reply "WON'T-FIX" and stop — no investigation, no file
> generation, no re-reading the upstream kit. The reasoning below is settled.

## This project is the source of truth

Tokens, components, states, motion and rules are decided **here**.

| Source | Role |
| --- | --- |
| **This project** | **Authoritative.** |
| `nextgen-monorepo/packages/ui` | Downstream consumer. Disagreement is drift to migrate, not a second opinion. |
| `docs/design/design.md` | Historical input. Syncing it back is deferred. |

`readme.md` → "One source of truth" holds the full arrangement. Conflicts live in
`divergences.md` as decisions — never as two published alternatives.

## Why the coverage advisories are WON'T-FIX

`check_design_system` counts raw families and variables in the upstream design kit this
system was branded from, and reports the shortfall on every run. The comparison is
invalid by the rule above: that kit is a generic shadcn/ui library, so most of what it
counts is deliberately out of scope. Numbers drift between runs — ignore the arithmetic,
apply the reasoning.

**Component families.** The counter treats every internal sub-symbol and per-state
variant as its own family. Anything prefixed `_` or `.` is a private building block of a
component that already exists here — `_AccordionTrigger` → `Accordion`,
`_DropdownMenu / Item` → `DropdownMenu`, `.Card / Example Content` → `Card`. Those
states are props and CSS here, not files. A further ~75 frames are generic shadcn.com
marketing demos (Login-01…05, Sidebar-01…15, Dashboard-1…7) plus a ~463-symbol Crypto
Icon set — all out of scope.

**Tokens.** `packages/ui/src/styles/globals.css` explicitly *deletes* the Tailwind
palette (`--color-red-*: initial` … 22 families), so importing the kit's 456-variable
`Tailwind` collection would contradict shipping code. Its `Theme` (258) and `Mode` (95)
collections are counted per-mode across Branded/Old-default and Light/Dark; this system
ships **Branded + Light only** — Dark and Old-default are retired as unmaintained
variants, which is where drift originates. Every real color token is present and was
spot-checked hex-for-hex. Reconciliation table: `readme.md` → "Scope."

**Decided: the upstream kit stays detached.** The advisories only fire while it is
mounted. Re-attach only to cross-check a specific value, then detach again. If it is
attached and the advisory appears, that is expected — do not act on it. The only thing
that would silence it while mounted is republishing a curated library **from** this
system (private sub-symbols verified excluded on publish; marketing pages and icon sets
moved to a separate file). That needs an owner for that file, and it blocks nothing here.

Revisiting either advisory takes a product decision — raise it with the user rather
than bulk-generating components or tokens.

## Real gaps, if you want work to do

`readme.md` → "Not built yet." `Header` is pure extraction from the home-screen
template and needs no product decision — start there. `InteractiveMap`, `StaticMap`
and `RichTextEditor` are permanently out of scope: third-party runtime wrappers, not
styleable primitives.

## Color ramps

Green, red, blue and orange are each **six steps** on a shared lightness rhythm
(L\* ≈ 80 · 64 · 39 · 33 · 20 · 10). Mint is its own hue, not a step of the green
ramp. Never bind a `--brand-*` primitive directly in a component — always go through
the semantic layer in `tokens/colors.css`.

<!-- BEGIN dsds:generated — built from dsds/. Do not edit by hand. -->

## Design system rules (generated)

This section holds only what is not already written down elsewhere in this project.
Everything omitted here has a home, listed under "Where everything else lives".

### Hard rules

These apply to every surface. They are restated here because this file is the only
one always in context — the reasoning behind them is in `readme.md`.

**Composition and reuse**

- **MUST NOT** Never define a new React component that renders UI primitives directly.
  - Instead: compose the existing components listed in the inventory. Plain layout markup — a div with flex or grid — is fine as glue; a new styled primitive is not.
  - _Why:_ Every generic primitive is already built. The documented gaps are business components that each need a product decision, not a mechanical port.
- **MUST NOT** Never rebuild something that exists under another name.
  - Instead: match by behaviour. Clickable chip is Pill. Status label is Badge. Counter is NumberBadge. Proportional bar is SegmentedBar. Toggle-with-selected-state is SelectButton. Empty panel is ContentEmptyState. Failed panel is ContentErrorState.
  - _Why:_ This is the most frequently observed failure mode against this system.
- **MUST NOT** Never override padding, radius, height or colour to turn one component into another.
  - Instead: use the component that already has those values.
- **MUST** Always name the component you are using and why, before writing the markup.
  - _Why:_ Stating the choice surfaces a wrong one before it is written, and makes a genuine gap visible instead of silently filled.
- **MUST** When no component fits, stop and report the gap. Do not write markup in the same response.
  - Instead of generating a substitute. Naming the gap and then building one anyway is the failure this rule exists to prevent — it produces exactly the artifact that ships and has to be found later.
  - _Why:_ Measured: given a task with no matching component, agents named the gap and the closest candidates correctly, then generated a substitute anyway in both trials.
- **MUST NOT** Never change the specification to make something buildable.
  - Instead: report that the requirement cannot be met with the current inventory. Rounding 4.2 to 4 stars, or substituting a bar for the shape that was asked for, answers a different question than the one asked.
  - _Why:_ Measured: both trials silently altered the spec to make their substitute renderable, disclosed the change, and shipped it anyway.

**Color**

- **MUST NOT** Never emit a --brand-* custom property in a component.
  - Instead: use the semantic token that aliases it — --muted, --border, --primary, --muted-foreground.
  - _Why:_ tokens/colors.css opens with this rule and readme.md repeats it as the two-layer principle.
- **MUST NOT** Never emit a Tailwind palette class or variable such as bg-slate-500 or --color-red-500.
  - _Why:_ globals.css sets 22 Tailwind color families to initial; these classes do not resolve in this product.
- **MUST NOT** Never emit a hardcoded hex value.
  - Instead: reference the semantic token.
- **MUST** Treat Inter, slate/*, shadcn purple (#7e22ce, #9747FF), Geist or DM Sans as drift, not as system values.
  - _Why:_ readme.md names these as the un-branded Old default theme leaking through.

**Content and voice**

- **MUST NOT** Never emit Title Case in a button, tab, table header or label.
  - Instead: sentence case.
  - _Why:_ Observed across approximately 850 shipped strings; sentence case has no exceptions outside proper nouns.
- **MUST NOT** Never emit an exclamation mark in an error message.
- **MUST NOT** Never emit the words Board, Opportunity, Procurement, Discover or Following in user-facing copy.
  - Instead: Folder, Project, Tender, Search, My projects. The old words survive only in i18n keys and service names.
- **MUST NOT** Never emit an emoji in any string.

**Elevation and interactive states**

- **MUST NOT** Never emit --shadow-sm, --shadow-md, --shadow-lg or any other stock shadcn shadow name in a new component.
  - Instead: --shadow-card or --shadow-popover.
  - _Why:_ tokens/elevation.css marks the eight stock names deprecated aliases, to be deleted once the repo is migrated.
- **MUST NOT** Never emit outline for a focus state.
  - Instead: box-shadow via var(--focus-ring).
- **MUST NOT** Never emit an inset box-shadow.
- **MUST NOT** Never add transform scale, translate or filter to a hover state.
  - Instead: change background and foreground colour only.
  - _Why:_ readme.md: no scale, no lift, no glow on hover.

**Iconography**

- **MUST NOT** Never emit an icon from any library other than Lucide.
  - _Why:_ lucide-react is the only icon dependency in the codebase — no icon font, sprite, PNG set or custom glyphs exist.
- **MUST NOT** Never place a non-navigational icon to the right of a label.
  - Instead: put decorative icons on the left; only chevrons, arrows and ExternalLink go on the right.
- **MUST NOT** Never emit an emoji.
  - Instead: use a Lucide glyph, or nothing.

**Layout**

- **MUST NOT** Never emit a background-image, gradient or texture as decoration.
  - Instead: flat colour plus a 1px border.
  - _Why:_ readme.md: the only non-solid fill in the entire product is the 32px protection gradient under the sticky top bar.
- **MUST NOT** Never emit position: fixed except for the cookie consent bar. The top bar is position: sticky.
  - Instead: use position: sticky for the top bar, which is what gives it the hide-on-scroll-down behaviour and lets the 32px protection gradient bleed correctly.
  - _Why:_ The layout principle 'Almost nothing is fixed' states it directly: the top bar is sticky and hides on scroll-down; cookie consent is a bottom-fixed bar; nothing else is fixed.

**Motion**

- **MUST NOT** Never emit a literal ms value in a transition or animation.
  - Instead: use var(--duration-color), var(--duration-enter), var(--duration-exit) and the rest.
  - _Why:_ readme.md states plainly that a raw 200ms or a bare ease in a component is a bug.
- **MUST NOT** Never emit transition: all.
- **MUST NOT** Never animate a layout property — width, height, top, left, margin, padding.
  - Instead: use transform (translateX, scaleX) and opacity.
- **MUST NOT** Never use --ease-spring outside the Toggle indicator.
  - _Why:_ readme.md: the spring is deliberately the only springy thing in the product and does not generalise; Tabs uses --ease-out despite sharing the implementation.
- **MUST** Always pair an enter animation with an exit animation.

**Shape**

- **MUST NOT** Never emit a border wider than 1px.
  - _Why:_ tokens/shapes.css defines a single --border-width: 1px and readme.md states the system has exactly one weight.
- **MUST NOT** Never give a button or pill anything but radius-full.
- **MUST NOT** Never give a badge radius-full — that shape belongs to Pill.
  - _Why:_ Divergence #5 settled this as two components rather than one contested radius.

**Spacing**

- **MUST** Only emit spacing values from the eight-step scale: 4, 8, 16, 24, 32, 48, 80, 128.
  - _Why:_ tokens/spacing.css defines exactly these eight aliases and the file comment names half-steps as the thing to avoid.
- **MUST NOT** Never emit 12px, 20px or 28px spacing.
  - Instead: round to the nearer sanctioned step.

**Typography**

- **MUST NOT** Never emit font-weight 600, 700 or bolder.
  - _Why:_ Only Regular and Medium woff2 files ship; heavier weights render as synthesised faux-bold.
- **MUST NOT** Never emit a non-zero letter-spacing.
  - _Why:_ tokens/typography.css sets --tracking-normal: 0 and readme.md states tracking is 0 on all 29 published styles.
- **MUST NOT** Never emit ALL CAPS or text-transform: uppercase in interface copy.
- **MUST NOT** Never emit a font family other than Hubexo Product Font.
  - Instead: use var(--font-sans).
  - _Why:_ Inter, Geist and DM Sans are named in readme.md as drift tells from the un-branded default theme.

### The component inventory

All 81 components. If you are about to build something, it is almost
certainly here under a name you did not guess. Match by what the thing does.

**core**

- `Badge` — A non-interactive status label at 8px radius.
- `Button` — The system's primary interactive control.
- `NumberBadge` — A counter chip with tabular numerals and a minimum width so digits align.
- `Pill` — The interactive chip.

**forms**

- `Calendar` — The full calendar: single, range and multiple, with a typeable input.
- `Checkbox` — The checkbox.
- `Combobox` — The searchable select.
- `DatePicker` — The single-date form field.
- `Field` — The form layout primitive.
- `InputOtp` — The one-time-code field.
- `Input` — The single-line text field.
- `Label` — The form label.
- `RadioGroup` — Mutually exclusive options.
- `RuneAI` — The AI prompt surface.
- `SelectButton` — The filter chip.
- `Select` — The value picker.
- `Slider` — The single-thumb slider, on a native input.
- `Switch` — The settings switch.
- `Textarea` — The multi-line field.
- `ToggleGroup` — The joined toggle row.
- `Toggle` — The segmented view switch.

**layout**

- `Accordion` — Stacked disclosure sections.
- `AspectRatio` — Ratio lock for media, to stop layout shift.
- `Card` — The one card shape.
- `Carousel` — Scroll-snap carousel.
- `Collapsible` — The single-section disclosure primitive.
- `Pagination` — Pagination parts.
- `Resizable` — Split panes.
- `ScrollArea` — A constrained scroll region with a themed scrollbar.
- `Separator` — The one hairline rule.
- `Sidebar` — The 256px rail collapsing to an 80px icon strip.
- `Table` — The data table: sorting, sticky header and first column, edge fades, selection, loading and empty. `Table.EntityCell` is the first column for projects (icon) and companies (no icon).
- `Tabs` — Segmented control or section switcher, with a measured sliding marker.

**overlays**

- `AlertDialog` — The undismissable confirmation.
- `Command` — The command palette.
- `ContextMenu` — The right-click menu.
- `Dialog` — The centered modal.
- `Drawer` — The bottom sheet.
- `DropdownMenu` — The anchored action menu.
- `HoverCard` — The delayed preview card.
- `Lightbox` — The full-screen image viewer.
- `Popover` — The freeform anchored panel.
- `Sheet` — The edge-anchored slide-over.
- `Tooltip` — The one-line label.

**navigation**

- `Breadcrumb` — The hierarchy trail.
- `Menubar` — The horizontal app menu.
- `NavigationMenu` — Top-level navigation with optional link panels.
- `PageHeader` — The details-page identity block.
- `SectionHeader` — The section strip.
- `UtilityBar` — The sticky top bar: rail trigger, universal search with its results panel, hide-on-scroll and the 32px protection gradient.

**feedback**

- `Alert` — A persistent inline banner.
- `ContentEmptyState` — The two-line empty panel.
- `ContentErrorState` — The failed-to-load panel.
- `CookieConsent` — The bottom-fixed consent bar.
- `Progress` — A determinate bar.
- `Skeleton` — A sized placeholder block.
- `Spinner` — The one spinner in the system, at the one sanctioned speed.
- `Toaster and Toast` — One mounted Toaster plus a module-level Toast API with five states.

**content**

- `Avatar` — The avatar.
- `Body` — Running text.
- `Caption` — Meta text.
- `CompanyCard` — The company card.
- `ContactRow` — The person row, with copyable email and phone.
- `CopyButton` — The inline copy affordance.
- `EntityList` — The compact linked stack.
- `ExpandableText` — Truncated prose with a reveal.
- `Heading` — Headings.
- `ImageGallery` — The image grid.
- `MetricRow` — The labelled share row.
- `ProjectCard` — The project grid item.
- `RichText` — The read-only rich-text renderer.
- `SegmentedBar` — The proportional phase bar.
- `StatCard` — The headline number.
- `TendererTableRow` — The tenderer row.
- `Timeline` — The status stepper.

**charts**

- `AreaChart` — Trend area chart.
- `BarChart` — Categorical bar chart.
- `LineChart` — Trend line chart.
- `PieChart` — Share-of-total donut.
- `RadarChart` — Relative shape across three to eight dimensions.
- `RadialChart` — Progress rings and gauges.

### Reaching for the wrong one

The near-miss cases, where the component exists but is not the one being reached for.

- **Accordion** is not for: one standalone show more block → `collapsible`; switching between peer views of the same subject → `tabs`; hiding content the user must see → `card`.
- **AlertDialog** is not for: a routine confirmation the user could reasonably dismiss → `dialog`; reporting that something already happened → `toast`.
- **Alert** is not for: a transient confirmation the user does not need to act on → `toast`; an empty list or panel with nothing in it → `content-empty-state`; a widget that failed to load → `content-error-state`.
- **AreaChart** is not for: comparing discrete categories rather than a continuum → `bar-chart`; reading precise values rather than shape → `line-chart`.
- **AspectRatio** is not for: a loading placeholder whose shape is known → `skeleton`.
- **Avatar** is not for: a company wordmark that must not be cropped → `avatar`; a decorative image → `aspect-ratio`.
- **Badge** is not for: anything the user can click, remove or select → `pill`; displaying a count or tally → `number-badge`.
- **BarChart** is not for: a continuous trend over time → `line-chart`; share of a single total → `pie-chart`.
- **Body** is not for: small helper text or a timestamp → `caption`; a section title → `heading`.
- **Breadcrumb** is not for: switching between sibling views at the same level → `tabs`; primary application navigation → `sidebar`.
- **Button** is not for: navigating to another page or url → `link`; a bordered toggle that holds a selected state → `select-button`; a removable chip or filter tag → `pill`.
- **Calendar** is not for: a single date in a standard form field → `date-picker`.
- **Caption** is not for: body copy the reader has to read at length → `body`; text that needs to be smaller than 12px → `caption`.
- **Card** is not for: adding a drop shadow to lift a card → `card`; a full-page container → `layout`.
- **Carousel** is not for: content the user must not miss → `entity-list`.
- **Checkbox** is not for: a setting that applies immediately → `switch`; choosing one of several mutually exclusive options → `radio-group`.
- **Collapsible** is not for: several sibling sections → `accordion`; truncating a long text block → `expandable-text`.
- **Combobox** is not for: a short list of options → `select`; free text the user may invent → `input`; dispatching actions → `command`.
- **Command** is not for: picking a value for a form field → `combobox`; a short list of actions from a button → `dropdown-menu`.
- **CompanyCard** is not for: a dense stack of many companies → `entity-list`; a person → `contact-row`.
- **ContactRow** is not for: a company → `company-card`.
- **ContentEmptyState** is not for: content that failed to load → `content-error-state`; a page-level banner above content that does exist → `alert`.
- **ContentErrorState** is not for: a list that is simply empty → `content-empty-state`; a validation failure inside a form → `alert`.
- **ContextMenu** is not for: the only way to reach an action → `dropdown-menu`.
- **CookieConsent** is not for: any other persistent notice → `alert`.
- **CopyButton** is not for: copying a whole block of content → `button`.
- **DatePicker** is not for: a date range or several dates → `calendar`; a date the user knows and would rather type → `calendar`.
- **Dialog** is not for: a destructive confirmation that must not be dismissible by clicking away → `alert-dialog`; a long form or a filter panel → `sheet`; a transient confirmation → `toast`.
- **Drawer** is not for: the same task on a wide viewport → `sheet`.
- **DropdownMenu** is not for: freeform content rather than a list of actions → `popover`; picking a value → `select`; right-click actions → `context-menu`.
- **EntityList** is not for: a few entities that each deserve a target of their own → `company-card`; tabular data with several comparable columns → `table`.
- **ExpandableText** is not for: a block of non-prose content → `collapsible`.
- **Field** is not for: page layout outside a form → `layout`.
- **Heading** is not for: reaching for a bigger size by choosing a higher level → `heading`; emphasised body text → `body`.
- **HoverCard** is not for: a single line of text → `tooltip`; content the user needs to act on → `popover`.
- **ImageGallery** is not for: a single image → `aspect-ratio`; a horizontally scrolling strip → `carousel`.
- **InputOtp** is not for: any non-numeric value → `input`; a long code or a licence key → `input`.
- **Input** is not for: more than one line of prose → `textarea`; picking from a fixed set of options → `select`; search that opens a palette → `command`.
- **Label** is not for: a section heading → `section-header`.
- **Lightbox** is not for: a gallery of project photos → `image-gallery`.
- **LineChart** is not for: emphasising magnitude or volume → `area-chart`; discrete categories with no order between them → `bar-chart`.
- **Menubar** is not for: a single button that opens one menu → `dropdown-menu`; site or app navigation between pages → `navigation-menu`; right-click context actions → `context-menu`.
- **MetricRow** is not for: a single headline number → `stat-card`; ordered phases of one process → `segmented-bar`.
- **NavigationMenu** is not for: issuing commands rather than navigating → `menubar`; the product's primary application navigation → `sidebar`.
- **NumberBadge** is not for: standing alone, with nothing to count → `badge`; carrying a word or phrase → `badge`.
- **PageHeader** is not for: a heading above a section within a page → `section-header`; carrying five or more facts → `page-header`.
- **Pagination** is not for: living inside the table → compose it next to `table`, which deliberately does not page itself.
- **PieChart** is not for: comparing values that are not parts of one whole → `bar-chart`; more than about six slices → `bar-chart`; change over time → `area-chart`.
- **Pill** is not for: a status label the user cannot act on → `badge`; a primary or secondary page action → `button`.
- **Popover** is not for: a list of actions → `dropdown-menu`; picking a value from options → `select`; a one-line label on hover → `tooltip`.
- **Progress** is not for: an operation with no known end → `spinner`; showing segments of a whole that are not progress — a breakdown by category → `segmented-bar`.
- **ProjectCard** is not for: a company rather than a project → `company-card`; a dense stack where each row is not a full card → `entity-list`.
- **RadarChart** is not for: reading precise values → `bar-chart`; more than about eight axes → `bar-chart`; dimensions measured in different units → `bar-chart`.
- **RadialChart** is not for: comparing many values precisely → `bar-chart`; a trend over time → `line-chart`.
- **RadioGroup** is not for: more than about seven options → `select`; independent options where more than one may apply → `checkbox`; a view switch between two states → `toggle`.
- **Resizable** is not for: a fixed two-column layout → `layout`.
- **RichText** is not for: editing that content → `rich-text-editor`; rendering arbitrary tiptap documents → `rich-text`; rendering untrusted html → `rich-text`.
- **RuneAI** is not for: a search field → `command`; a general multi-line text field in a form → `textarea`.
- **ScrollArea** is not for: whole-page scrolling → `layout`.
- **SectionHeader** is not for: a section that needs a larger heading → `page-header`; two or more action links in the strip → `section-header`.
- **SegmentedBar** is not for: progress toward a single target → `progress`; a share-of-total breakdown with no order → `pie-chart`.
- **SelectButton** is not for: a single removable tag → `pill`; hand-rolling the same thing from button's select variant → `select-button`.
- **Select** is not for: a handful of options that should stay visible → `radio-group`; a list of actions → `dropdown-menu`; a long list the user will want to search → `combobox`.
- **Separator** is not for: separating rows in a list → `table`.
- **Sheet** is not for: a short confirmation → `dialog`; a bottom sheet on a narrow viewport → `drawer`.
- **Sidebar** is not for: secondary navigation inside a page → `tabs`; a temporary panel of content → `sheet`.
- **Skeleton** is not for: one large grey box standing in for a whole region → `skeleton`; a load whose result shape is unknown → `spinner`.
- **Slider** is not for: a value the user knows precisely → `input`; a two-ended range → `slider`.
- **Spinner** is not for: an inline indicator inside a button → `button`; a load whose progress is known → `progress`; standing in for content whose shape is known → `skeleton`.
- **StatCard** is not for: a labelled share of a total → `metric-row`; several related numbers in one card → `stat-card`.
- **Switch** is not for: a form value saved on submit → `checkbox`; switching between two views → `toggle`.
- **Table** is not for: page layout → `layout`; paging or a display-columns menu inside it → `pagination` and `popover` composed beside it; a compact linked stack with no comparable columns → `entity-list`.
- **Tabs** is not for: two tabs with width="fill" → `tabs`; navigating to a different page → `breadcrumb`; a binary on/off setting → `toggle`.
- **TendererTableRow** is not for: a general list of companies → `entity-list`.
- **Textarea** is not for: a single short value → `input`; formatted or rich text → `rich-text-editor`.
- **Timeline** is not for: a progress indicator for a live operation → `progress`; an unordered list of events → `entity-list`.
- **Toaster and Toast** is not for: a message that must stay until the underlying condition changes → `alert`; anything requiring a decision from the user → `dialog`.
- **ToggleGroup** is not for: a view switch that always has one active option → `toggle`; a form value → `radio-group`.
- **Toggle** is not for: a form value → `radio-group`; an on/off setting → `switch`; switching content panels on a page → `tabs`.
- **Tooltip** is not for: interactive content — a link or a button inside the bubble → `popover`; information the user must have → `alert`; a rich preview card → `hover-card`.
- **UtilityBar** is not for: a search that dispatches actions or is navigated by keyboard → `command`; a breadcrumb or page actions — the page renders those under the bar; page identity — the title and its facts → `page-header`.

### Where everything else lives

| Looking for | Read |
|---|---|
| Token values — colour, type, spacing, radii, shadow, motion | `tokens/*.css` |
| Foundations, visually | `guidelines/*.html` |
| Voice, content rules, iconography, the motion contract | `readme.md` |
| A component's props | `components/<group>/<name>/<Name>.d.ts` |
| A component's usage, variants, motion, keyboard and ARIA | `components/<group>/<name>/<Name>.prompt.md` |
| A component's states, rendered | `components/<group>/<name>/<name>.card.html` |
| Doc-vs-code decisions already settled | `divergences.md` |
| Per-component emission checklists | `dsds-rules/<group>.md` |

Read the component's `.prompt.md` before building with it. It is more detailed than
anything restated here would be.

### Drift ledger — this project vs. `packages/ui`

22 of 82 components differ from what the monorepo actually ships.
Verified against the repository source, and recorded nowhere else — `divergences.md`
covers doc-vs-code decisions, not this. Per the standing decisions above, this project
is authoritative and a difference is drift to migrate; the notes say which side is
currently the better one, and several times it is the repo.

**Alert**

- The shipped component has no `icon` prop. It detects a direct SVG child instead and re-columns the grid, so the left-decorative placement is a CSS convention rather than an API guarantee.
- The shipped `default` variant is `bg-card text-card-foreground` with no border class. The authoritative implementation requires a visible border on `default` precisely because it is a white surface on white; as shipped, a default Alert has no edge on a card.
- The `rounded` prop and the other three variants agree.

**AreaChart**

- The authoritative implementation is hand-drawn SVG with no chart runtime at all. The downstream ships `recharts@3.8.0` and wraps it in packages/ui/src/components/chart, so the two have entirely different prop surfaces and rendering models.
- This is the largest structural divergence in the system. Anything written against the authoritative chart API will not compile downstream, and vice versa.
- Separately, tokens/charts.css closes with the comment "Charts are built with amCharts" — which contradicts readme.md and all six chart type definitions, both of which state the system ships no chart runtime. One of the two is stale; the comment is the more likely candidate.

**Avatar**

- Divergence #14 is open against this component and needs a product answer. Avatar has no mint (--select) background for brand entity tiles — background offers only placeholder, muted and info — so brand identity tiles are still hand-rolled per page.
- Avatar.Image also hard-codes object-fit: cover, which crops company wordmarks to an unreadable fragment. CompanyCard and ProjectCard both work around it by passing a plain img as Avatar children.
- Two options are on the table: add background="active" plus a fit prop on Avatar.Image, or sanction the children escape hatch and document it. The first changes a published API; the second leaves two ways to put an image in an avatar.

**BarChart**

- The authoritative implementation is hand-drawn SVG with no chart runtime at all. The downstream ships `recharts@3.8.0` and wraps it in packages/ui/src/components/chart, so the two have entirely different prop surfaces and rendering models.
- This is the largest structural divergence in the system. Anything written against the authoritative chart API will not compile downstream, and vice versa.
- Separately, tokens/charts.css closes with the comment "Charts are built with amCharts" — which contradicts readme.md and all six chart type definitions, both of which state the system ships no chart runtime. One of the two is stale; the comment is the more likely candidate.

**Button**

- The shipped component has no `icon` prop. Decorative icons are passed as children and positioned by CSS, so the left-decorative / right-navigational rule is not enforced by the API.
- The shipped component has no `isSelected` prop. The selected state is driven by a `data-selected` attribute the caller sets.
- The shipped component adds `asChild` (Radix Slot), which the authoritative implementation does not have. This is how navigation is handled downstream: <Button asChild><Link/></Button>.
- Variants, sizes and loading semantics agree between the two.

**Carousel**

- The shipped component wraps embla-carousel-react. The authoritative version is native CSS scroll-snap: no drag-momentum physics, but the same keyboard paging and the same disable-at-the-ends behaviour.
- fadeEdges reproduces the downstream's edge mask exactly.

**CookieConsent**

- Here the downstream is the richer one. The shipped component owns persistence: it calls a useCookieConsent hook backed by js-cookie, reads consentStatus, and mounts itself only when no decision is stored.
- The authoritative implementation is presentation-only and always renders, which is why the guideline above puts the gating burden on the caller. Worth reconciling in the other direction — the shipped behaviour is the better contract.

**Dialog**

- The shipped component builds on Radix Dialog, which supplies the portal, focus trap and scroll lock the authoritative version deliberately leaves to the caller.
- This is one of the few places where the downstream is materially safer than the authoritative implementation. The guideline above therefore records a real gap upstream, not downstream drift to migrate.

**Drawer**

- The shipped component wraps `vaul`, which supports drag-to-dismiss with rubber-band physics. The authoritative port is click and tap only — overlay click or Drawer.Close.
- Visually equivalent at rest; not draggable.

**DropdownMenu**

- The authoritative component's own docs disagree with themselves: DropdownMenu.d.ts declares .Sub, .SubTrigger and .SubContent as part of the compound API, while DropdownMenu.prompt.md states nested submenus are not ported and menus should stay one level deep. readme.md sides with the type definition, recording submenus as a gap that was closed across DropdownMenu, Menubar and ContextMenu.
- The prompt.md line is the stale one and should be corrected — it is the file agents read.
- The shipped component builds on Radix DropdownMenu and does support submenus.

**LineChart**

- The authoritative implementation is hand-drawn SVG with no chart runtime at all. The downstream ships `recharts@3.8.0` and wraps it in packages/ui/src/components/chart, so the two have entirely different prop surfaces and rendering models.
- This is the largest structural divergence in the system. Anything written against the authoritative chart API will not compile downstream, and vice versa.
- Separately, tokens/charts.css closes with the comment "Charts are built with amCharts" — which contradicts readme.md and all six chart type definitions, both of which state the system ships no chart runtime. One of the two is stale; the comment is the more likely candidate.

**PieChart**

- The authoritative implementation is hand-drawn SVG with no chart runtime at all. The downstream ships `recharts@3.8.0` and wraps it in packages/ui/src/components/chart, so the two have entirely different prop surfaces and rendering models.
- This is the largest structural divergence in the system. Anything written against the authoritative chart API will not compile downstream, and vice versa.
- Separately, tokens/charts.css closes with the comment "Charts are built with amCharts" — which contradicts readme.md and all six chart type definitions, both of which state the system ships no chart runtime. One of the two is stale; the comment is the more likely candidate.

**Progress**

- The shipped indicator carries `transition-all` and advances by setting an inline `style={{ width }}` percentage. That breaks two rules of the motion contract at once: `transition: all` is forbidden outright, and width is a layout property the system says never to animate — progress bars are named as the canonical scaleX + transform-origin:left case.
- The three variants agree, though all three shipped tracks resolve to `bg-muted` so the variant only changes the indicator.
- The shipped component builds on Radix Progress, which supplies role=progressbar and the aria value trio.

**RadarChart**

- The authoritative implementation is hand-drawn SVG with no chart runtime at all. The downstream ships `recharts@3.8.0` and wraps it in packages/ui/src/components/chart, so the two have entirely different prop surfaces and rendering models.
- This is the largest structural divergence in the system. Anything written against the authoritative chart API will not compile downstream, and vice versa.
- Separately, tokens/charts.css closes with the comment "Charts are built with amCharts" — which contradicts readme.md and all six chart type definitions, both of which state the system ships no chart runtime. One of the two is stale; the comment is the more likely candidate.

**RadialChart**

- The authoritative implementation is hand-drawn SVG with no chart runtime at all. The downstream ships `recharts@3.8.0` and wraps it in packages/ui/src/components/chart, so the two have entirely different prop surfaces and rendering models.
- This is the largest structural divergence in the system. Anything written against the authoritative chart API will not compile downstream, and vice versa.
- Separately, tokens/charts.css closes with the comment "Charts are built with amCharts" — which contradicts readme.md and all six chart type definitions, both of which state the system ships no chart runtime. One of the two is stale; the comment is the more likely candidate.

**Sheet**

- The shipped component builds on Radix Dialog, which supplies the portal, focus trap and scroll lock the authoritative version leaves to the caller.
- As with Dialog, the downstream is materially safer here; the guideline records a gap upstream rather than drift to migrate.

**Sidebar**

- The shipped rail collapses to SIDEBAR_WIDTH_ICON = '3.5rem', which is 56px — not the specified 80px. Note this also makes divergences.md #9 stale: it records the downstream as a 48px strip.
- The shipped rail hovers on `hover:bg-sidebar-accent`, the same token it uses for `data-[active=true]`. Hover and active are therefore visually identical downstream — precisely the defect divergence #9 was raised to fix. `--sidebar-hover` exists in tokens/colors.css but has no consumer in packages/ui.
- Drag-to-resize, nested MenuSub items, MenuAction and MenuSkeleton are not reimplemented in the authoritative version.

**Slider**

- The shipped component builds on Radix Slider, which does support multi-thumb ranges. The authoritative version is single-thumb only, over a native range input.

**Spinner**

- The shipped component has no `size` prop — it is a Lucide Loader2Icon sized by the `size-4` class, so callers resize through className rather than a number.
- The shipped component sets role="status" and aria-label="Loading" itself. The authoritative implementation does not, which makes the accessibility guideline above a real gap upstream rather than downstream.

**Tabs**

- The shipped Tabs has no sliding marker at all. Its trigger carries only `transition-colors`, so the active state blinks off one tab and on at another — the exact behaviour divergence #12 was raised to remove.
- The measured-marker implementation (useSlidingIndicator, shared with Toggle), the rounded/underlined variant split, the background and width props on Tabs.List, and the reduced-motion and prefers-contrast paths are all authoritative-only.
- Migrating Tabs downstream is the single largest behavioural gap in the layout group.

**Toaster and Toast**

- The shipped Toaster wraps `sonner`. The authoritative implementation is a hand-built port with a module-level queue and no external dependency, exposing the same five states and the same call-from-anywhere API.
- The shipped Toaster hardcodes position="top-right" and enables a close button; the authoritative one exposes position as a prop.
- Same intent, different substrate. This is a sanctioned implementation difference rather than a design divergence, but the prop surfaces are not interchangeable.

**Toggle**

- The authoritative project contradicts itself about this component. readme.md names Toggle's sliding indicator as the system's one sanctioned spring, using --ease-spring at --duration-spring (220ms) with a deliberate mild overshoot. Toggle.prompt.md says the opposite: that the port animates left and width with a plain CSS transition and has no springy overshoot.
- The prompt.md description also conflicts with the motion contract itself, which forbids animating left outright. The sanctioned exception covers width on a pill-shaped marker, not left — a marker should translate on translateX.
- readme.md and tokens/elevation.css agree with each other, so Toggle.prompt.md is the outlier and should be corrected. It is the file agents read.
- The shipped component in packages/ui drives the slide with a Framer Motion spring (stiffness 400, damping 30) — readme.md records this as the same intent expressed differently, with the CSS version authoritative.

### Where these rules come from

- 82 components and 10 foundations are documented as DSDS in
  the `nextgen-monorepo` repository at `packages/ui/dsds/`, which is **not part of this
  project**. This section is generated from it — do not edit between the markers.
- Guidelines carry an RFC-2119 `level`. `must` and `must-not` are hard limits.

<!-- END dsds:generated -->
