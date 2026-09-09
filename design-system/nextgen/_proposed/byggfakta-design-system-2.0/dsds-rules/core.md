<!-- BEGIN dsds:generated — built from dsds/. Do not edit by hand. -->

# Design system rules — core

Generated from the DSDS documents in `nextgen-monorepo/packages/ui/dsds/`.
Read a component's section before building with it. Cross-cutting rules —
colour, type, spacing, motion, iconography, content — are in `CLAUDE.md`,
which is always loaded.

---

### Badge

Small status label. Not clickable, and deliberately not a pill — Badge is 8px and static, Pill is fully round and interactive.

| Prop | Values | Default | Required |
|---|---|---|---|
| `variant` | `default` \| `secondary` \| `destructive` \| `outline` \| `information` \| `warning` \| `active` \| `whiteBg` | `"default"` | no |
| `children` | `node` | — | no |

**Rules**

- **MUST NOT** Never emit onClick on a Badge.
  - Instead: use Pill, which is a real button.
  - _Why:_ Badge renders a span; Pill renders a button. Divergence #5 established them as two components precisely so this choice is explicit.
- **MUST NOT** Never emit rounded-full on a Badge.
- **MUST NOT** Never use a Badge for a numeric count.
  - Instead: NumberBadge.
- **MUST NOT** Never invent a variant value.
  - Instead: default, secondary, destructive, outline, information, warning, active, whiteBg.

**Do not use Badge when:**

- Anything the user can click, remove or select. → use `pill`. Pill is a real button and is fully round. Badge is a span; making it clickable gives a control with no keyboard access and the wrong shape.
- Displaying a count or tally. → use `number-badge`. NumberBadge is the pill-shaped counter, with tabular numerals and a minimum width so single and double digits align.

**Badge emission checklist**

- [ ] No onClick, no href, no tabIndex.
- [ ] Label states the status in words, not colour alone.
- [ ] Sentence case.

---

### Button

Pill-shaped button, the system's primary interactive control. Use for the main action in a view, form submits, dialog confirms, and toolbar actions.

| Prop | Values | Default | Required |
|---|---|---|---|
| `variant` | `default` \| `destructive` \| `secondary` \| `ghost` \| `link` \| `select` \| `nude` | `"default"` | no |
| `size` | `default` \| `sm` \| `icon` | `"default"` | no |
| `loading` | `boolean` | `false` | no |
| `isSelected` | `boolean` | — | no |
| `icon` | `node` | — | no |
| `children` | `node` | — | no |

**Rules**

- **MUST** Always give size="icon" an aria-label.
  - _Why:_ The icon size renders no visible text, so the control has no accessible name without one.
- **MUST NOT** Never put a non-navigational icon in children after the label.
  - Instead: pass it via the icon prop, which renders it on the left.
  - _Why:_ readme.md states icon placement is a hard rule: left decorative, right navigational only.
- **MUST NOT** Never emit more than one default-variant Button per surface.
- **MUST NOT** Never invent a variant or size value.
  - Instead: variant is one of default, destructive, secondary, ghost, link, select, nude; size is one of default, sm, icon.
- **MUST NOT** Never use a Button to navigate.
  - Instead: use a link. variant="link" styles an action to read like a link; it does not make it one.
- **MUST NOT** Never hand-roll a selected toggle from variant="select".
  - Instead: use SelectButton, which wraps it.

**Do not use Button when:**

- Navigating to another page or URL. → use `link`. Screen readers announce a button as a button, and browsers do not offer open-in-new-tab or middle-click on one. Use variant="link" only for something that genuinely acts, not navigates.
- A bordered toggle that holds a selected state. → use `select-button`. SelectButton wraps variant="select" with the selected-state plumbing already wired, so callers do not re-implement it.
- A removable chip or filter tag. → use `pill`. Pill is the interactive chip in this system. A small button styled as a chip duplicates it and drifts from its padding and radius.

**Button emission checklist**

- [ ] At most one default-variant button on the surface.
- [ ] size="icon" carries an aria-label.
- [ ] Decorative icon passed via icon; only chevrons/arrows in children.
- [ ] Label is sentence case, imperative, at most one object.
- [ ] isSelected used only with variant="select".

**Drift — `packages/ui` differs:**

- The shipped component has no `icon` prop. Decorative icons are passed as children and positioned by CSS, so the left-decorative / right-navigational rule is not enforced by the API.
- The shipped component has no `isSelected` prop. The selected state is driven by a `data-selected` attribute the caller sets.
- The shipped component adds `asChild` (Radix Slot), which the authoritative implementation does not have. This is how navigation is handled downstream: <Button asChild><Link/></Button>.
- Variants, sizes and loading semantics agree between the two.

---

### NumberBadge

Small pill-shaped counter — unread counts and notification tallies. Always a number or a short numeral string, never prose.

| Prop | Values | Default | Required |
|---|---|---|---|
| `variant` | `default` \| `secondary` \| `muted` \| `success` \| `active` | `"default"` | no |
| `children` | `node` | — | no |

**Rules**

- **MUST NOT** Never emit a NumberBadge on its own.
  - Instead: pair it with an icon or a label.
- **MUST NOT** Never put words in a NumberBadge.
  - Instead: use Badge.
- **MUST** Inside Tabs.Trigger, always write variant="default" on every trigger.
  - _Why:_ The Tabs CSS demotes inactive triggers' counters itself; overriding per-trigger produces a chip that matches the tab-bar surface and disappears.

**Do not use NumberBadge when:**

- Standing alone, with nothing to count. → use `badge`. A counter with no subject is a status label. Badge is the component for that, and it accepts words.
- Carrying a word or phrase. → use `badge`. NumberBadge sets tabular numerals and a minimum width tuned for digits; prose sits awkwardly in it.

**NumberBadge emission checklist**

- [ ] Paired with an icon or label, never standalone.
- [ ] Contents are digits only.
- [ ] The count appears in the parent's accessible name.

---

### Pill

Clickable rounded chip — removable filter tags and selectable keyword chips. Visually close to Badge but a real button, and fully round.

| Prop | Values | Default | Required |
|---|---|---|---|
| `variant` | `default` \| `secondary` | `"default"` | no |
| `children` | `node` | — | no |

**Rules**

- **MUST NOT** Never emit a Pill without an interaction.
  - Instead: use Badge for a static status label.
- **MUST** Always give a removable Pill an aria-label naming the removal.
- **MUST NOT** Never invent a variant beyond default and secondary.

**Do not use Pill when:**

- A status label the user cannot act on. → use `badge`. Badge is the static status label at 8px radius. A Pill promises an action; using one for a read-only status invites a click that does nothing.
- A primary or secondary page action. → use `button`. Pill is sized and padded as a chip. A page action in chip clothing undersells its weight and breaks the button rhythm.

**Pill emission checklist**

- [ ] The chip has an onClick or another real interaction.
- [ ] A removable chip has an aria-label naming what is removed.
- [ ] variant is default or secondary.

---

<!-- END dsds:generated -->
