<!-- BEGIN dsds:generated — built from dsds/. Do not edit by hand. -->

# Design system rules — navigation

Generated from the DSDS documents in `nextgen-monorepo/packages/ui/dsds/`.
Read a component's section before building with it. Cross-cutting rules —
colour, type, spacing, motion, iconography, content — are in `CLAUDE.md`,
which is always loaded.

---

### Breadcrumb

Trail showing the current page's position in a hierarchy. The last item is Breadcrumb.Page — plain text for the current page, not a link. Everything before it is a Breadcrumb.Link.

**Rules**

- **MUST NOT** Never make the last breadcrumb item a link.
  - Instead: Breadcrumb.Page, which carries aria-current=page.
- **MUST** Always mark separators aria-hidden.
- **MUST NOT** Never use a Breadcrumb for sibling navigation.
  - Instead: Tabs.

**Do not use Breadcrumb when:**

- Switching between sibling views at the same level. → use `tabs`. A breadcrumb describes depth, not alternatives. Peers at the same level belong in Tabs.
- Primary application navigation. → use `sidebar`. The rail is the product's navigation. A breadcrumb is orientation, not a menu.

**Breadcrumb emission checklist**

- [ ] Last item is Breadcrumb.Page with aria-current.
- [ ] Separators are aria-hidden.
- [ ] nav carries aria-label="breadcrumb".

---

### Menubar

Desktop-style horizontal menu bar for dense, power-user surfaces. Click a menu open, then hover across the bar to switch between menus without re-clicking. Only one menu is open at a time.

**Rules**

- **MUST NOT** Never use Menubar for navigation between pages.
  - Instead: NavigationMenu.
- **MUST NOT** Never use Menubar for a single menu.
  - Instead: DropdownMenu.
- **MUST NOT** Never invent item types beyond the shared DropdownMenu language.
  - _Why:_ Menubar, ContextMenu and DropdownMenu reuse one item vocabulary by design.

**Do not use Menubar when:**

- A single button that opens one menu. → use `dropdown-menu`. Menubar exists for the horizontal multi-trigger bar and hover-to-switch behaviour. One menu does not need either.
- Site or app navigation between pages. → use `navigation-menu`. Menubar issues commands; NavigationMenu goes places. The distinction matters to screen-reader users, who hear menu versus navigation.
- Right-click context actions. → use `context-menu`. ContextMenu is the pointer-anchored equivalent and shares the same item language.

**Menubar emission checklist**

- [ ] Items are commands, not links to pages.
- [ ] Item API matches DropdownMenu exactly.

---

### NavigationMenu

Top-level site or app navigation bar where some items open a panel of links beneath them. Only one panel is open at a time.

**Rules**

- **MUST NOT** Never open a NavigationMenu panel on hover.
  - Instead: open on click, matching every other menu in the system.
  - _Why:_ This port deliberately diverges from Radix's hover-opening default for exactly this reason.
- **MUST** Always give panel links a real href.
- **MUST NOT** Never use NavigationMenu for commands.
  - Instead: Menubar or DropdownMenu.

**Do not use NavigationMenu when:**

- Issuing commands rather than navigating. → use `menubar`. Menubar announces as a menu of commands. Using it or this interchangeably misleads screen-reader users about the outcome.
- The product's primary application navigation. → use `sidebar`. The 256px rail is the product's navigation. This component is for surfaces that need a horizontal bar instead.

**NavigationMenu emission checklist**

- [ ] Panels open on click.
- [ ] Every link has an href.
- [ ] One panel open at a time.

---

### PageHeader

Identity block at the top of a details page — a category tile, the title over its location, a mint bookmark, and up to four labeled facts.

| Prop | Values | Default | Required |
|---|---|---|---|
| `title` | `string` | — | **yes** |
| `subtitle` | `string` | — | no |
| `icon` | `node` | — | no |
| `iconName` | `string` | — | no |
| `fields` | `array` | — | no |
| `showSave` | `boolean` | `true` | no |
| `saved` | `boolean` | — | no |
| `saveLabel` | `string` | `"Save project"` | no |
| `actions` | `node` | — | no |
| `children` | `node` | — | no |

**Rules**

- **MUST NOT** Never pass more than four fields to PageHeader.
  - _Why:_ The fields row uses a 128px gap that does not wrap on the 1088px content column.
- **MUST NOT** Never put a sentence in subtitle.
  - Instead: a location. It renders at 30px alongside the title.
- **MUST** Always give the bookmark a saveLabel.
- **MUST NOT** Never nest a PageHeader inside a page section.
  - Instead: SectionHeader.

**Do not use PageHeader when:**

- A heading above a section within a page. → use `section-header`. SectionHeader is the 18px section strip. A PageHeader inside a page gives two competing identities.
- Carrying five or more facts. → use `page-header`. Four is the measure on a 1088px column and the 128px gap does not wrap. Put anything beyond four in actions or below, in children.

**PageHeader emission checklist**

- [ ] At most four fields.
- [ ] subtitle is a location, not prose.
- [ ] Bookmark has an accessible label.

---

### SectionHeader

The heading strip above a content section: a heading and one optional View all link. The heading is always 18px medium whatever level you pass — the level is for the document outline, not for size.

| Prop | Values | Default | Required |
|---|---|---|---|
| `title` | `node` | — | no |
| `as` | `h2` \| `h3` \| `h4` \| `div` | `"h2"` | no |
| `actionLabel` | `string` | — | no |
| `actionHref` | `string` | — | no |
| `actions` | `node` | — | no |

**Rules**

- **MUST NOT** Never choose the as level for its visual size.
  - Instead: pick the level the document outline needs — the rendered size is fixed at 18px medium.
- **MUST NOT** Never emit more than one action link in a SectionHeader.
  - Instead: put additional controls in actions.

**Do not use SectionHeader when:**

- A section that needs a larger heading. → use `page-header`. If a section needs a bigger heading it is a page header, not a section header.
- Two or more action links in the strip. → use `section-header`. Two links here is a toolbar. Put them in actions so the single action link keeps its meaning.

**SectionHeader emission checklist**

- [ ] as reflects the outline, not the desired size.
- [ ] At most one action link.

---

### UtilityBar

The shipped top bar (repo: `Topnav` + `UtilityBar` + `SearchBar`). A sticky header that hides on scroll-down and reappears on scroll-up, with a 32px background→transparent strip under it. Inside, a three-cell grid (16px/12px padding): the rail trigger on mobile — a same-size spacer otherwise — the universal search, and a matching spacer so the search stays centred. The search is a real text Input in a 44px muted pill, 540px wide, 660px while focused or open; from three characters a results panel attaches flush under it over the black/40 backdrop. Nothing else lives in the bar — no breadcrumb, no actions.

| Prop | Values | Default | Required |
|---|---|---|---|
| `sticky` | `boolean` | `true` | no |
| `hideOnScroll` | `boolean` | `true` | no |
| `hidden` | `boolean` | — | no |
| `scrim` | `boolean` | `true` | no |
| `placeholder` | `string` | `Search for projects, companies, or tenders` | no |
| `searchProps` | `UtilityBarSearchProps` | — | no |
| `children` | `node` | — | no |

Sub-components: `UtilityBar.Search` (`value` / `onChange` / `onReset` / `onSubmit` / `open` / `onOpenChange`), `UtilityBar.SearchSection` (`kind` companies · procurementItems · projects, `totalCount`, `loading`, `onShowMore`), `UtilityBar.CompanySearchCard`, `UtilityBar.ProcurementItemSearchCard`, `UtilityBar.ProjectSearchCard` (each with a `.Skeleton`), `UtilityBar.NoResults`.

**Rules**

- **MUST** Always render UtilityBar inside Sidebar.Provider — the trigger reads the rail context.
- **MUST NOT** Never wrap UtilityBar in the page's padding container.
  - Instead: make it the first child of Sidebar.Inset; it carries its own padding and the scrim strip.
- **MUST NOT** Never put a breadcrumb, page title or page actions inside the bar.
  - Instead: the page renders Breadcrumb under the bar and PageHeader below that.
- **MUST** Always pass results as SearchSection children in the page's domain order — the current domain's section first.
- **MUST NOT** Never hand-roll the search pill from Input.
  - Instead: UtilityBar.Search owns the 44px pill, the expansion, the backdrop and the panel.

**Do not use UtilityBar when:**

- A search that dispatches actions or navigates by keyboard through a list. → use `command`. The universal search is a text query with linked results; Command is a palette.
- Page identity — the title and its facts. → use `page-header`. UtilityBar is orientation and search. PageHeader is identity. They stack, they do not substitute.

**UtilityBar emission checklist**

- [ ] Inside Sidebar.Provider.
- [ ] First child of Sidebar.Inset, outside the page padding wrapper.
- [ ] Breadcrumb rendered by the page under the bar, not inside it.
- [ ] Sections use `kind` so titles, show-more labels and skeletons are the shipped ones.

---

<!-- END dsds:generated -->
