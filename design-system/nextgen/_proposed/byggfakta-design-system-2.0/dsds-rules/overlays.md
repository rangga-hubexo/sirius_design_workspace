<!-- BEGIN dsds:generated — built from dsds/. Do not edit by hand. -->

# Design system rules — overlays

Generated from the DSDS documents in `nextgen-monorepo/packages/ui/dsds/`.
Read a component's section before building with it. Cross-cutting rules —
colour, type, spacing, motion, iconography, content — are in `CLAUDE.md`,
which is always loaded.

---

### AlertDialog

A Dialog that demands a decision — no overlay-click dismissal and no close button. For destructive and irreversible confirmations only; anything softer is a regular Dialog.

| Prop | Values | Default | Required |
|---|---|---|---|
| `open` | `boolean` | — | no |
| `defaultOpen` | `boolean` | — | no |
| `onOpenChange` | `function` | — | no |
| `variant` | `default` \| `destructive` | `"default"` | no |

**Rules**

- **MUST** Always call the close handler inside AlertDialog.Action's onClick.
  - _Why:_ Action does not auto-close by design, so the caller can await an async result first.
- **MUST NOT** Never use AlertDialog for a reversible action.
  - Instead: Dialog.
- **MUST NOT** Never make the destructive action more prominent than Cancel.
- **MUST** Always give the surface role="alertdialog" and aria-describedby.

**Do not use AlertDialog when:**

- A routine confirmation the user could reasonably dismiss. → use `dialog`. Removing every escape route for a reversible action is a trap, not a safeguard.
- Reporting that something already happened. → use `toast`. There is no decision to make, so there is nothing to block on.

**AlertDialog emission checklist**

- [ ] Action's onClick closes the dialog.
- [ ] Description states the consequence.
- [ ] Cancel is at least as prominent as the destructive action.
- [ ] role="alertdialog" with aria-describedby.

---

### Command

Searchable command palette — type to filter a flat list of actions or records. Each item's value, falling back to its text, is matched against the input case-insensitively.

**Rules**

- **MUST NOT** Never omit Command.Empty.
- **MUST NOT** Never use Command to pick a form value.
  - Instead: Combobox.
- **MUST** Always add a focus trap when wrapping in Command.Dialog.
  - _Why:_ Command.Dialog builds on the authoritative Dialog, which has no focus trap or scroll lock.

**Do not use Command when:**

- Picking a value for a form field. → use `combobox`. Combobox binds a value to a field and carries the input semantics a form needs. A palette dispatches actions.
- A short list of actions from a button. → use `dropdown-menu`. Filtering five items is slower than reading them.

**Command emission checklist**

- [ ] Command.Empty is present.
- [ ] Items carry explicit values where text differs from the match target.
- [ ] Arrow keys navigate; Enter selects.

---

### ContextMenu

Right-click menu, positioned at the cursor rather than anchored to a trigger element. Everything else — items, checkboxes, radio groups, submenus — matches DropdownMenu's API one for one.

**Rules**

- **MUST NOT** Never make a ContextMenu the only route to an action.
  - Instead: also expose it in a visible DropdownMenu or toolbar.
- **MUST NOT** Never give ContextMenu a different visual language from DropdownMenu.

**Do not use ContextMenu when:**

- The only way to reach an action. → use `dropdown-menu`. Right-click is undiscoverable and unavailable on touch. Every context action needs a visible equivalent.

**ContextMenu emission checklist**

- [ ] Every action has a visible equivalent elsewhere.
- [ ] Item API matches DropdownMenu.

---

### Dialog

Centered modal for a focused decision or a short form — confirmations, single-record edits. For a task that wants screen-edge real estate, such as filters or a long form, use Sheet.

| Prop | Values | Default | Required |
|---|---|---|---|
| `open` | `boolean` | — | no |
| `defaultOpen` | `boolean` | — | no |
| `onOpenChange` | `function` | — | no |
| `showCloseButton` | `boolean` | `true` | no |

**Rules**

- **MUST** Always add a focus trap and scroll lock around a Dialog.
  - _Why:_ The authoritative implementation ships neither, and says so: it renders in place with no portal.
- **MUST NOT** Never omit Dialog.Title.
- **MUST NOT** Never use a Dialog for a long form or a filter panel.
  - Instead: Sheet.
- **MUST NOT** Never scale a modal from its trigger.
  - Instead: keep it centred. Modals are the exception to the overlay origin rule.

**Do not use Dialog when:**

- A destructive confirmation that must not be dismissible by clicking away. → use `alert-dialog`. AlertDialog removes the close button and overlay-click dismissal, so the decision has to be made rather than escaped.
- A long form or a filter panel. → use `sheet`. Sheet takes the screen edge and gives the task room without squeezing it into a centred box.
- A transient confirmation. → use `toast`. A modal for something the user need not act on interrupts for nothing.

**Dialog emission checklist**

- [ ] Focus trap and scroll lock are wired.
- [ ] Dialog.Title present and referenced by aria-labelledby.
- [ ] Escape closes; focus returns to the trigger.
- [ ] Exit animates and is faster than enter.

**Drift — `packages/ui` differs:**

- The shipped component builds on Radix Dialog, which supplies the portal, focus trap and scroll lock the authoritative version deliberately leaves to the caller.
- This is one of the few places where the downstream is materially safer than the authoritative implementation. The guideline above therefore records a real gap upstream, not downstream drift to migrate.

---

### Drawer

Bottom sheet for mobile and narrow viewports — the same job as Sheet, anchored to the bottom edge with rounded top corners and a grab handle.

| Prop | Values | Default | Required |
|---|---|---|---|
| `open` | `boolean` | — | no |
| `defaultOpen` | `boolean` | — | no |
| `onOpenChange` | `function` | — | no |

**Rules**

- **MUST NOT** Never rely on drag-to-dismiss for a Drawer.
  - Instead: overlay click or Drawer.Close. The authoritative port is click and tap only.
- **MUST NOT** Never use a Drawer on a wide viewport.
  - Instead: Sheet.
- **MUST** Always add a focus trap and scroll lock.

**Do not use Drawer when:**

- The same task on a wide viewport. → use `sheet`. A bottom sheet on a desktop viewport wastes the width and puts controls far from the pointer.

**Drawer emission checklist**

- [ ] Overlay click and Close both dismiss.
- [ ] Focus trap and scroll lock wired.

**Drift — `packages/ui` differs:**

- The shipped component wraps `vaul`, which supports drag-to-dismiss with rubber-band physics. The authoritative port is click and tap only — overlay click or Drawer.Close.
- Visually equivalent at rest; not draggable.

---

### DropdownMenu

Action menu anchored to a trigger — row overflow menus, toolbar more buttons. Its item vocabulary is shared verbatim with Menubar and ContextMenu.

**Rules**

- **MUST NOT** Never use a DropdownMenu to pick a value.
  - Instead: Select.
- **MUST NOT** Never nest submenus more than one level deep.
- **MUST** Always place a destructive item last, after a separator, with variant destructive.
- **MUST NOT** Never invent item types outside the shared menu vocabulary.
  - Instead: Item, CheckboxItem, RadioGroup and RadioItem, Label, Separator, Group, Shortcut, Sub.
  - _Why:_ DropdownMenu, Menubar and ContextMenu share one item language by design.

**Do not use DropdownMenu when:**

- Freeform content rather than a list of actions. → use `popover`. Menu items carry action semantics and keyboard traversal that freeform content does not want.
- Picking a value. → use `select`. Select is a listbox with a value; a menu is a set of commands.
- Right-click actions. → use `context-menu`. ContextMenu opens at the cursor and shares this component's item language exactly.

**DropdownMenu emission checklist**

- [ ] Items are actions, not values.
- [ ] Destructive item is last, after a separator.
- [ ] One level of submenu at most. _(should)_

**Drift — `packages/ui` differs:**

- The authoritative component's own docs disagree with themselves: DropdownMenu.d.ts declares .Sub, .SubTrigger and .SubContent as part of the compound API, while DropdownMenu.prompt.md states nested submenus are not ported and menus should stay one level deep. readme.md sides with the type definition, recording submenus as a gap that was closed across DropdownMenu, Menubar and ContextMenu.
- The prompt.md line is the stale one and should be corrected — it is the file agents read.
- The shipped component builds on Radix DropdownMenu and does support submenus.

---

### HoverCard

Rich preview card that appears after a hover delay — a linked project's summary, a company's card on hover of its name. For a single line of plain text use Tooltip; for click-triggered content use Popover.

| Prop | Values | Default | Required |
|---|---|---|---|
| `openDelay` | `number` | `300` | no |
| `closeDelay` | `number` | — | no |
| `align` | `start` \| `center` \| `end` | `"center"` | no |

**Rules**

- **MUST NOT** Never put essential or interactive content in a HoverCard.
  - Instead: Popover, which is click-triggered.
- **MUST NOT** Never use a HoverCard for one line of text.
  - Instead: Tooltip.
- **MUST** Always gate the hover behind @media (hover: hover) and (pointer: fine).

**Do not use HoverCard when:**

- A single line of text. → use `tooltip`. A card for one line is disproportionate, and Tooltip already handles the delay and placement.
- Content the user needs to act on. → use `popover`. Hover-triggered content is unreachable on touch and hard to keep open while moving toward it.

**HoverCard emission checklist**

- [ ] Content is a preview, duplicated elsewhere.
- [ ] Hover is pointer-gated.

---

### Lightbox

Full-screen image viewer for a gallery — black backdrop, title bar, an n-of-total counter, close, previous and next chevrons, and a description bar. Arrow keys navigate, Escape closes, body scroll locks and focus returns to the opener.

| Prop | Values | Default | Required |
|---|---|---|---|
| `images` | `array` | — | **yes** |
| `index` | `number` | — | no |
| `defaultIndex` | `number` | — | no |
| `open` | `boolean` | — | no |
| `onOpenChange` | `function` | — | no |
| `onIndexChange` | `function` | — | no |
| `title` | `string` | — | no |
| `loop` | `boolean` | `false` | no |

**Rules**

- **MUST** Always give every Lightbox image an alt.
- **MUST NOT** Never use Lightbox directly for a gallery of tiles.
  - Instead: ImageGallery, which mounts one itself.
- **MUST NOT** Never hide the n-of-total counter.

**Do not use Lightbox when:**

- A gallery of project photos. → use `image-gallery`. ImageGallery mounts a Lightbox itself and wires the tile triggers, so reaching for this directly duplicates that.

**Lightbox emission checklist**

- [ ] Every image has alt text.
- [ ] Counter is visible.
- [ ] Escape closes and focus returns to the opener.

---

### Popover

Small floating panel anchored to a trigger — a compact form, an info card, secondary actions that do not need a full list structure. Fixed 288px content width.

| Prop | Values | Default | Required |
|---|---|---|---|
| `open` | `boolean` | — | no |
| `onOpenChange` | `function` | — | no |
| `align` | `start` \| `center` \| `end` | `"center"` | no |

**Rules**

- **MUST NOT** Never use a Popover for a list of actions.
  - Instead: DropdownMenu.
- **MUST NOT** Never use a Popover for a hover label.
  - Instead: Tooltip.
- **MUST** Always return focus to the trigger on close.
- **MUST NOT** Never scale a popover from zero.
  - Instead: scale .96 to 1 with transform-origin at the trigger.

**Do not use Popover when:**

- A list of actions. → use `dropdown-menu`. DropdownMenu brings the item, checkbox, radio and keyboard semantics a list of actions needs.
- Picking a value from options. → use `select`. Select carries the listbox semantics and the typeahead a value picker needs.
- A one-line label on hover. → use `tooltip`. A popover requires a click and takes focus; a label should not.

**Popover emission checklist**

- [ ] Closes on outside click and Escape.
- [ ] Focus returns to the trigger.
- [ ] Scales from the trigger, not from zero.

---

### Sheet

Edge-anchored slide-over panel with a scrim, for a secondary task without leaving the page — filters, a record's detail, a form. Defaults to sliding in from the right.

| Prop | Values | Default | Required |
|---|---|---|---|
| `open` | `boolean` | — | no |
| `onOpenChange` | `function` | — | no |
| `side` | `left` \| `right` \| `top` \| `bottom` | `"right"` | no |

**Rules**

- **MUST** Always add a focus trap and scroll lock around a Sheet.
  - _Why:_ The authoritative implementation ships neither and says so.
- **MUST NOT** Never omit Sheet.Title.
- **MUST NOT** Never use a Sheet for a one-line confirmation.
  - Instead: Dialog.

**Do not use Sheet when:**

- A short confirmation. → use `dialog`. A full-height panel for one sentence is disproportionate.
- A bottom sheet on a narrow viewport. → use `drawer`. Drawer is the bottom-anchored form with rounded top corners and a grab handle.

**Sheet emission checklist**

- [ ] Focus trap and scroll lock wired.
- [ ] Sheet.Title present.
- [ ] Exit animates faster than enter.

**Drift — `packages/ui` differs:**

- The shipped component builds on Radix Dialog, which supplies the portal, focus trap and scroll lock the authoritative version leaves to the caller.
- As with Dialog, the downstream is materially safer here; the guideline records a gap upstream rather than drift to migrate.

---

### Tooltip

One-line label on hover and focus — an icon button's name, a truncated value's full text. Content is portalled to the body and positioned from the trigger's rect, so a clipping ancestor cannot cut it off.

| Prop | Values | Default | Required |
|---|---|---|---|
| `delayDuration` | `number` | `200` | no |
| `skipDelayDuration` | `number` | `300` | no |
| `disabled` | `boolean` | `false` | no |
| `side` | `top` \| `bottom` \| `left` \| `right` | `"top"` | no |
| `align` | `center` \| `left` \| `right` | `"center"` | no |

**Rules**

- **MUST NOT** Never put a link, button or any focusable element inside a Tooltip.
  - _Why:_ It closes on pointerdown and cannot be entered by keyboard.
- **MUST NOT** Never put information the user needs only in a Tooltip.
  - Instead: put it on the page.
- **MUST** Always wrap a group of tooltip triggers in one Tooltip.Provider.
- **MUST NOT** Never add a Tooltip to a trigger whose label is already visible.
  - Instead: pass disabled.

**Do not use Tooltip when:**

- Interactive content — a link or a button inside the bubble. → use `popover`. A tooltip closes on pointerdown and cannot be reached by keyboard, so anything inside it is unusable.
- Information the user must have. → use `alert`. A tooltip is hover-gated and invisible on touch. Essential information must be on the page.
- A rich preview card. → use `hover-card`. HoverCard is the delayed, richer surface for a preview.

**Tooltip emission checklist**

- [ ] Content is one line of plain text.
- [ ] Nothing inside is focusable.
- [ ] One Provider wraps the group. _(should)_

---

<!-- END dsds:generated -->
