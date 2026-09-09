<!-- BEGIN dsds:generated — built from dsds/. Do not edit by hand. -->

# Design system rules — content

Generated from the DSDS documents in `nextgen-monorepo/packages/ui/dsds/`.
Read a component's section before building with it. Cross-cutting rules —
colour, type, spacing, motion, iconography, content — are in `CLAUDE.md`,
which is always loaded.

---

### Avatar

Circular or squared avatar. The fallback shows initials until the image finishes loading, then hides automatically — always provide both, in that order.

| Prop | Values | Default | Required |
|---|---|---|---|
| `size` | `2xl` \| `xl` \| `large` \| `medium` \| `regular` \| `small` \| `xs` | `"regular"` | no |
| `borderRadius` | `full` \| `large` \| `medium` \| `small` \| `squared` | `"full"` | no |
| `background` | `placeholder` \| `muted` \| `info` | — | no |
| `border` | `outline` | — | no |

**Rules**

- **MUST** Always emit Avatar.Image and Avatar.Fallback together, image first.
- **MUST NOT** Never rely on Avatar.Image for a wordmark logo.
  - Instead: pass a plain img as children, which is the sanctioned workaround while divergence #14 is open.
  - _Why:_ Avatar.Image hard-codes object-fit: cover.
- **MUST NOT** Never invent a mint background value on Avatar.
  - Instead: raise it — background offers only placeholder, muted and info.

**Do not use Avatar when:**

- A company wordmark that must not be cropped. → use `avatar`. Avatar.Image hard-codes object-fit cover, which crops a wordmark to an unreadable fragment. Pass a plain img as children until the open divergence on this is resolved.
- A decorative image. → use `aspect-ratio`. Avatar carries identity semantics; a decorative image should not.

**Avatar emission checklist**

- [ ] Image and Fallback both present.
- [ ] Image has alt text.
- [ ] Radius matches person versus entity.

**Drift — `packages/ui` differs:**

- Divergence #14 is open against this component and needs a product answer. Avatar has no mint (--select) background for brand entity tiles — background offers only placeholder, muted and info — so brand identity tiles are still hand-rolled per page.
- Avatar.Image also hard-codes object-fit: cover, which crops company wordmarks to an unreadable fragment. CompanyCard and ProjectCard both work around it by passing a plain img as Avatar children.
- Two options are on the table: add background="active" plus a fit prop on Avatar.Image, or sanction the children escape hatch and document it. The first changes a published API; the second leaves two ways to put an image in an avatar.

---

### Body

The default running-text primitive — any paragraph or inline span that is not a Heading or a Caption.

| Prop | Values | Default | Required |
|---|---|---|---|
| `as` | `p` \| `span` | `"p"` | no |
| `size` | `8xl` \| `6xl` \| `3xl` \| `2xl` \| `sm` \| `base` | `"base"` | no |
| `weight` | `normal` \| `medium` | `"normal"` | no |
| `color` | `foreground` \| `card` \| `popover` \| `primary` \| `secondary` \| `muted` \| `accent` \| `destructive` \| `error` | `"foreground"` | no |
| `lines` | `number` | — | no |

**Rules**

- **MUST NOT** Never use a large Body size in place of a Heading.
- **MUST NOT** Never use Body for 12px meta text.
  - Instead: Caption.
- **MUST NOT** Never use the 8xl or 6xl sizes outside the sanctioned display cases.

**Do not use Body when:**

- Small helper text or a timestamp. → use `caption`. Caption is fixed at 12px and is the component for meta text.
- A section title. → use `heading`. Styled-large body text is invisible to the document outline.

**Body emission checklist**

- [ ] Not standing in for a Heading.
- [ ] Display sizes only where sanctioned.

---

### Caption

Fixed 12px text for timestamps, helper text and table meta. There is no size prop — it is always 12px.

| Prop | Values | Default | Required |
|---|---|---|---|
| `as` | `p` \| `span` | `"p"` | no |
| `color` | `foreground` \| `card` \| `popover` \| `primary` \| `secondary` \| `muted` \| `accent` \| `destructive` \| `error` \| `info` | `"muted"` | no |
| `weight` | `normal` \| `medium` | `"normal"` | no |
| `lines` | `number` | — | no |

**Rules**

- **MUST NOT** Never emit text below 12px.
  - _Why:_ 12px is the smallest step in the type ramp.
- **MUST NOT** Never use Caption for reading-length prose.
  - Instead: Body.

**Do not use Caption when:**

- Body copy the reader has to read at length. → use `body`. 12px is the floor of the scale and is not a reading size.
- Text that needs to be smaller than 12px. → use `caption`. 12px is the smallest size in the ramp. There is nothing below it.

**Caption emission checklist**

- [ ] Used for meta text only.
- [ ] Nothing essential lives only here. _(should)_

---

### CompanyCard

A company as a saveable card: logo tile, name over role, and a bookmark. The bookmark renders only when a save handler is given, so a read-only card has no dead button.

| Prop | Values | Default | Required |
|---|---|---|---|
| `logo` | `string` | — | no |
| `logoAlt` | `string` | — | no |
| `fit` | `contain` \| `cover` | — | no |
| `name` | `string` | — | no |
| `role` | `string` | — | no |
| `saved` | `boolean` | — | no |
| `saveLabel` | `string` | — | no |

**Rules**

- **MUST NOT** Never use fit cover for a wordmark.
  - Instead: contain.
- **MUST NOT** Never pass a save handler on a read-only card.
- **MUST NOT** Never use CompanyCard for a dense stack.
  - Instead: EntityList.

**Do not use CompanyCard when:**

- A dense stack of many companies. → use `entity-list`. EntityList is the compact form. A grid of cards for twenty companies is a lot of chrome per name.
- A person. → use `contact-row`. ContactRow carries the copyable email and phone a person needs.

**CompanyCard emission checklist**

- [ ] Wordmarks use fit contain.
- [ ] Logo has alt text.
- [ ] No bookmark on read-only cards.

---

### ContactRow

A person with copyable contact details — used inside ProjectCard and stacked in company and branch panels. Email and phone are both optional; omit either and its line disappears while the row keeps its shape.

| Prop | Values | Default | Required |
|---|---|---|---|
| `initials` | `string` | — | no |
| `name` | `string` | — | no |
| `role` | `string` | — | no |
| `email` | `string` | — | no |
| `phone` | `string` | — | no |
| `avatarBackground` | `placeholder` \| `muted` \| `info` | — | no |
| `children` | `node` | — | no |

**Rules**

- **MUST NOT** Never add margins to a ContactRow to space a stack.
  - Instead: 16px and a Separator between rows.
- **MUST** Always give each CopyButton a distinct label.

**Do not use ContactRow when:**

- A company. → use `company-card`. A company has a logo and a role on a project, not an email and a phone.

**ContactRow emission checklist**

- [ ] Stack spacing comes from Separators, not row margins.
- [ ] Copy buttons are individually labelled.

---

### CopyButton

Tiny icon-only button for copying a value next to its display — an id, a URL, an email. It carries its own tooltip and swaps to a checkmark and a success message for 1.5 seconds after a click.

| Prop | Values | Default | Required |
|---|---|---|---|
| `value` | `string` | — | **yes** |
| `iconSize` | `number` | — | no |
| `tooltipLabel` | `string` | — | no |
| `successMessage` | `string` | — | no |

**Rules**

- **MUST** Always set tooltipLabel naming the value.
  - _Why:_ It doubles as the icon-only button's accessible name.
- **MUST** Always announce the copy success politely as well as visually.

**Do not use CopyButton when:**

- Copying a whole block of content. → use `button`. A tiny inline glyph does not read as an action over a whole region; a labelled button does.

**CopyButton emission checklist**

- [ ] tooltipLabel names the value.
- [ ] Success is announced, not just shown.

---

### EntityList

A stack of linked entities with a hover fill and self-managing dividers. Rows must be direct children of one list — the divider logic uses a sibling selector.

| Prop | Values | Default | Required |
|---|---|---|---|
| `rows` | `array` | — | no |
| `href` | `string` | — | no |
| `logo` | `string` | — | no |
| `name` | `node` | — | no |
| `meta` | `node` | — | no |
| `trailing` | `node` | — | no |

**Rules**

- **MUST NOT** Never wrap EntityList.Row elements individually.
  - _Why:_ The divider logic is :has(+ .row:hover) and needs real siblings; a per-row mount silently loses it.
- **MUST NOT** Never split one logical list across two EntityList mounts.
- **MUST NOT** Never add padding to compensate for the row bleed.

**Do not use EntityList when:**

- A few entities that each deserve a target of their own. → use `company-card`. A grid of cards gives two or three entities the weight a compact row does not.
- Tabular data with several comparable columns. → use `table`. A row with a name, a meta line and one trailing value is not a table; more columns than that is.

**EntityList emission checklist**

- [ ] Rows are direct children of one list.
- [ ] No compensating padding around the bleed.

---

### ExpandableText

Long text with a show-more reveal. Two truncation modes, and you pick one: a character count, which cuts mid-word with an ellipsis, or a line clamp, which shows the toggle only when the text actually overflows.

| Prop | Values | Default | Required |
|---|---|---|---|
| `text` | `string` | — | **yes** |
| `previewChars` | `number` | `200` | no |
| `previewLines` | `number` | — | no |
| `expandLabel` | `string` | — | no |
| `collapseLabel` | `string` | — | no |
| `compact` | `boolean` | `false` | no |

**Rules**

- **MUST NOT** Never set both previewChars and previewLines.
  - _Why:_ previewChars is ignored when previewLines is set.
- **MUST** Always give the toggle aria-expanded.
- **MUST NOT** Never use ExpandableText for non-prose content.
  - Instead: Collapsible.

**Do not use ExpandableText when:**

- A block of non-prose content. → use `collapsible`. Collapsible hides arbitrary content behind a trigger; this component clamps text.

**ExpandableText emission checklist**

- [ ] Exactly one truncation mode set.
- [ ] Toggle carries aria-expanded.

---

### Heading

Section and page headings. The as prop sets both the semantic tag and the default size; pass size to decouple visual size from heading level.

| Prop | Values | Default | Required |
|---|---|---|---|
| `as` | `h1` \| `h2` \| `h3` \| `h4` \| `h5` | — | **yes** |
| `size` | `7xl` \| `3xl` \| `2xl` \| `base` \| `sm` \| `xs` | — | no |
| `weight` | `normal` \| `medium` | `"medium"` | no |
| `color` | `foreground` \| `card` \| `popover` \| `primary` \| `secondary` \| `muted` \| `accent` \| `destructive` \| `error` | `"foreground"` | no |
| `lines` | `number` | — | no |
| `text` | `string` | — | no |

**Rules**

- **MUST NOT** Never pick the as level for its visual size.
  - Instead: set as for the outline and size for the look.
- **MUST NOT** Never skip a heading level.
- **MUST NOT** Never use the 7xl size outside the home greeting.
  - _Why:_ readme.md rations the display sizes to exactly two places in the product.

**Do not use Heading when:**

- Reaching for a bigger size by choosing a higher level. → use `heading`. Pass size instead. Choosing the level for its size produces an outline that does not match the page.
- Emphasised body text. → use `body`. Body takes weight medium. A heading in the middle of prose breaks the outline.

**Heading emission checklist**

- [ ] as reflects the outline; size reflects the design.
- [ ] No skipped levels.
- [ ] Medium weight unless it is the greeting.

---

### ImageGallery

Responsive 3:2 image grid with source captions; each tile opens the built-in Lightbox. An image with no source renders the system's striped placeholder, so a gallery can ship before the photography does.

| Prop | Values | Default | Required |
|---|---|---|---|
| `images` | `array` | — | **yes** |
| `columns` | `string` | `"auto"` | no |
| `minTile` | `number` | — | no |
| `gap` | `number` | — | no |
| `lightbox` | `boolean` | `true` | no |
| `onSelect` | `function` | — | no |

**Rules**

- **MUST** Always give gallery images alt text.
  - _Why:_ The caption carries the source, not a description of the image.
- **MUST NOT** Never mount a separate Lightbox beside an ImageGallery.
  - Instead: it mounts one itself; set lightbox false and use onSelect if the tile should do something else.
- **MUST NOT** Never render an empty tile for missing photography.
  - Instead: pass a placeholder label.

**Do not use ImageGallery when:**

- A single image. → use `aspect-ratio`. A grid of one is a ratio-locked image with extra machinery.
- A horizontally scrolling strip. → use `carousel`. Carousel is the bounded scroll strip; this is a wrapping grid.

**ImageGallery emission checklist**

- [ ] Every image has alt text.
- [ ] Missing images use placeholder labels.
- [ ] Only the built-in Lightbox is mounted.

---

### MetricRow

A labelled share: name, count, and a progress bar, in a fixed 62px row. The height and the inset rule are what make a stack of them read as a rhythm.

| Prop | Values | Default | Required |
|---|---|---|---|
| `label` | `node` | — | no |
| `count` | `node` | — | no |
| `value` | `number` | — | no |
| `variant` | `default` \| `secondary` \| `information` | `"default"` | no |
| `divider` | `boolean` | `true` | no |

**Rules**

- **MUST NOT** Never add gap between MetricRow elements.
  - _Why:_ The fixed 62px height and inset rule are the rhythm; gap turns the dividers into floating lines.
- **MUST** Always pass value as a percentage of the group total.
- **MUST** Always set divider false on the final row.

**Do not use MetricRow when:**

- A single headline number. → use `stat-card`. A bar with nothing to compare against is decoration.
- Ordered phases of one process. → use `segmented-bar`. SegmentedBar shows the phases as one proportional bar rather than as separate rows.

**MetricRow emission checklist**

- [ ] No gap between rows.
- [ ] value is a percentage.
- [ ] Last row has divider off.

---

### ProjectCard

The project card: a 32px category avatar, a title clamped to two lines, and tight fact rows bottom-aligned so facts line up across cards of different title lengths.

| Prop | Values | Default | Required |
|---|---|---|---|
| `variant` | `default` \| `list` | `"default"` | no |
| `href` | `string` | — | no |
| `iconName` | `string` | — | no |
| `title` | `node` | — | no |
| `dates` | `node` | — | no |
| `location` | `node` | — | no |
| `company` | `node` | — | no |
| `contact` | `object` | — | no |
| `saved` | `boolean` | — | no |
| `saveLabel` | `string` | — | no |

**Rules**

- **MUST** Always pass href to a ProjectCard.
  - _Why:_ The cards are navigation, and the hover choreography assumes a link.
- **MUST NOT** Never use iconName for a decorative glyph.
  - Instead: pick the project's category from the set in readme.md.
- **MUST NOT** Never nest the save button inside the card link.
- **MUST NOT** Never pass company when matching the source.

**Do not use ProjectCard when:**

- A company rather than a project. → use `company-card`. CompanyCard carries the logo tile and role line a company needs.
- A dense stack where each row is not a full card. → use `entity-list`. EntityList is the compact linked stack with self-managing dividers.

**ProjectCard emission checklist**

- [ ] href present.
- [ ] iconName is a real category glyph.
- [ ] Bookmark has a label and is outside the card link.
- [ ] Cards sit in an equal-height grid.

---

### RichText

Read-only renderer for a Tiptap-shaped JSON document — paragraphs, hard breaks and mentions only, which is the subset this product's editor emits rather than the full Tiptap schema.

| Prop | Values | Default | Required |
|---|---|---|---|
| `document` | `object` | — | **yes** |
| `renderMention` | `function` | — | no |

**Rules**

- **MUST NOT** Never pass node types outside paragraph, text, hardBreak and mention.
  - _Why:_ Unhandled node types are dropped silently rather than erroring.
- **MUST NOT** Never substitute raw HTML rendering for RichText.
- **MUST NOT** Never use RichText for editing.
  - Instead: the editor, which is out of scope for this system.

**Do not use RichText when:**

- Editing that content. → use `rich-text-editor`. This component is read-only. The editor is a third-party runtime wrapper and permanently out of scope for the design system.
- Rendering arbitrary Tiptap documents. → use `rich-text`. Only paragraph, text, hardBreak and mention nodes are handled. Anything else in the document is dropped silently.
- Rendering untrusted HTML. → use `rich-text`. This takes a structured document, not markup — which is the point. Do not swap it for raw HTML rendering.

**RichText emission checklist**

- [ ] Document uses only the four supported node types.
- [ ] No raw HTML path.

---

### SegmentedBar

Phase bar — separate 12px pills with a 3px gap, widths proportional to value, with values riding above the bar as floating badges. Hovering the bar dims every segment except the one under the cursor.

| Prop | Values | Default | Required |
|---|---|---|---|
| `segments` | `array` | — | **yes** |
| `formatValue` | `function` | — | no |
| `hideLegend` | `boolean` | `false` | no |
| `hideValues` | `boolean` | `false` | no |

**Rules**

- **MUST NOT** Never use animated on more than the one in-progress segment.
  - _Why:_ It is the only decorative motion in the system, sanctioned solely because it encodes state.
- **MUST NOT** Never override segment colours without a matching chart series.
  - Instead: take the fixed four-step green ramp in order.
- **MUST NOT** Never use SegmentedBar for single-value progress.
  - Instead: Progress.

**Do not use SegmentedBar when:**

- Progress toward a single target. → use `progress`. Progress is one value advancing; this is a division of a whole.
- A share-of-total breakdown with no order. → use `pie-chart`. A bar implies sequence. Unordered parts read better as a donut.

**SegmentedBar emission checklist**

- [ ] At most one animated segment.
- [ ] Colours follow the fixed ramp.
- [ ] Reduced-motion path drops the stripes.

---

### StatCard

A single headline number: eyebrow label, figure, hairline rule. It ships two figure sizes because the system's 60px display statistic does not fit a third-width column — pick by measure, not by emphasis.

| Prop | Values | Default | Required |
|---|---|---|---|
| `label` | `node` | — | no |
| `value` | `node` | — | no |
| `size` | `default` \| `lg` | `"default"` | no |
| `labelCase` | `uppercase` \| `sentence` | `"uppercase"` | no |
| `rule` | `boolean` | `true` | no |

**Rules**

- **MUST NOT** Never use size lg in a column narrower than about 460px.
  - _Why:_ The 60px figure clips or wraps for values like SEK 33B.
- **MUST NOT** Never add margins to a StatCard to space a row.
  - Instead: grid and gap on the container.

**Do not use StatCard when:**

- A labelled share of a total. → use `metric-row`. MetricRow pairs the count with a bar showing its share, which a bare figure does not.
- Several related numbers in one card. → use `stat-card`. One card, one number. Lay several out in a grid instead.

**StatCard emission checklist**

- [ ] size chosen by column width.
- [ ] Spacing comes from the grid, not the card.
- [ ] labelCase decision is deliberate. _(should)_

---

### TendererTableRow

One tenderer in a procurement's invite table — company identity, contact, budget, and the tender's state as an action. Goes inside the body of a large Table.

| Prop | Values | Default | Required |
|---|---|---|---|
| `companyName` | `string` | — | **yes** |
| `logoUrl` | `string` | — | no |
| `logoFallback` | `node` | — | no |
| `statusLabel` | `string` | — | no |
| `statusVariant` | `default` \| `secondary` \| `destructive` \| `outline` \| `information` \| `warning` \| `active` \| `whiteBg` | — | no |
| `contactName` | `string` | — | no |
| `budgetLabel` | `string` | — | no |
| `actionLabel` | `string` | — | no |
| `actionHref` | `string` | — | no |
| `showDeleteColumn` | `boolean` | `false` | no |
| `deleteAction` | `node` | — | no |

**Rules**

- **MUST NOT** Never let statusLabel and actionLabel describe different states.
  - _Why:_ State is deliberately expressed twice and the two must agree.
- **MUST NOT** Never vary showDeleteColumn between rows of one table.
- **MUST NOT** Never enable row hover on a tenderer table.
  - Instead: only the link and delete control are targets.
- **MUST** Always name the tenderer in the delete control's accessible name.

**Do not use TendererTableRow when:**

- A general list of companies. → use `entity-list`. This row encodes tender state and budget. Outside a procurement those columns are empty furniture.

**TendererTableRow emission checklist**

- [ ] Badge and action agree.
- [ ] showDeleteColumn uniform across rows, header cell added.
- [ ] Delete controls are individually named.
- [ ] Row hover suppressed.

---

### Timeline

Vertical stepper for a project or tender's status history. Steps at or before the active one are lit in the step's colour; later steps are dimmed grey.

| Prop | Values | Default | Required |
|---|---|---|---|
| `items` | `array` | — | no |
| `variant` | `default` \| `secondary` \| `information` \| `destructive` \| `refused` \| `disabled` | `"default"` | no |
| `children` | `node` | — | no |

**Rules**

- **MUST** Always pass last on the final Timeline.Item in manual mode.
  - _Why:_ Without it the connector line continues past the last step.
- **MUST NOT** Never mark more than one item active.
- **MUST NOT** Never distinguish destructive from refused by colour.
  - _Why:_ Both map to --destructive; this system has no separate categorical red.

**Do not use Timeline when:**

- A progress indicator for a live operation. → use `progress`. A timeline shows discrete named steps, not a continuous measure.
- An unordered list of events. → use `entity-list`. The rail asserts sequence. Without one, a list is clearer.

**Timeline emission checklist**

- [ ] Exactly one active item.
- [ ] last set on the final item in manual mode.
- [ ] Status carried by label, not colour alone.

---

<!-- END dsds:generated -->
