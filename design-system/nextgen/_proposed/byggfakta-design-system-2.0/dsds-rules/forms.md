<!-- BEGIN dsds:generated — built from dsds/. Do not edit by hand. -->

# Design system rules — forms

Generated from the DSDS documents in `nextgen-monorepo/packages/ui/dsds/`.
Read a component's section before building with it. Cross-cutting rules —
colour, type, spacing, motion, iconography, content — are in `CLAUDE.md`,
which is always loaded.

---

### Calendar

Date picker with an editable text input that opens a month-grid popover. Typed DD/MM/YYYY values — ranges as a dash-separated pair, multiples comma-separated — commit on blur or Enter; an unparseable value shows a format error.

| Prop | Values | Default | Required |
|---|---|---|---|
| `mode` | `single` \| `range` \| `multiple` | `"single"` | no |
| `selected` | `object` | — | no |
| `onSelect` | `function` | — | no |
| `captionLayout` | `label` \| `dropdown` | `"label"` | no |
| `numberOfMonths` | `number` | `1` | no |
| `showWeekNumber` | `boolean` | `false` | no |
| `showOutsideDays` | `boolean` | `true` | no |
| `disabled` | `object` | — | no |
| `formatErrorMessage` | `string` | `"Invalid date format"` | no |

**Rules**

- **MUST NOT** Never remove Calendar's typed-input path.
  - _Why:_ Typed DD/MM/YYYY entry commits on blur or Enter and navigates the grid; it is the fast path.
- **MUST NOT** Never use Calendar for a plain single-date form field.
  - Instead: DatePicker.
- **MUST** Always use captionLayout="dropdown" for dates potentially years away.

**Do not use Calendar when:**

- A single date in a standard form field. → use `date-picker`. DatePicker is the button-triggered single-date form field. Calendar's always-visible input is more surface than that needs.

**Calendar emission checklist**

- [ ] Bound to a Label.
- [ ] Typed entry and its format error both work.
- [ ] mode matches the selection required.

---

### Checkbox

A 4px-radius checkbox whose checked state fills solid primary rather than showing only an outlined check. Supports an indeterminate dash state for parent and child list selection.

| Prop | Values | Default | Required |
|---|---|---|---|
| `checked` | `true` \| `false` \| `indeterminate` | — | no |
| `defaultChecked` | `boolean` | — | no |
| `onCheckedChange` | `function` | — | no |
| `disabled` | `boolean` | `false` | no |

**Rules**

- **MUST** Always pair a Checkbox with a bound Label.
  - _Why:_ The box alone is a 16px target; the label extends it.
- **MUST NOT** Never use a Checkbox for mutually exclusive options.
  - Instead: RadioGroup.
- **MUST NOT** Never use indeterminate as a third value.
  - Instead: use it only for a partly-selected parent.

**Do not use Checkbox when:**

- A setting that applies immediately. → use `switch`. A switch reads as an immediate on/off; a checkbox reads as a value that will be saved with the form.
- Choosing one of several mutually exclusive options. → use `radio-group`. Checkboxes do not communicate exclusivity to assistive technology.

**Checkbox emission checklist**

- [ ] Bound Label extends the click target.
- [ ] indeterminate used only for partial parent selection.

---

### Combobox

Searchable select — a button trigger showing the current value, opening a filterable list. Composed from this system's own Popover, Command and Button, so it inherits their look. Selecting the already-selected option clears it.

| Prop | Values | Default | Required |
|---|---|---|---|
| `options` | `array` | — | **yes** |
| `value` | `string` | — | no |
| `onValueChange` | `function` | — | no |
| `placeholder` | `string` | — | no |
| `searchPlaceholder` | `string` | — | no |
| `emptyText` | `string` | — | no |

**Rules**

- **MUST** Always set emptyText on a Combobox.
- **MUST NOT** Never use a Combobox for a short list.
  - Instead: Select.
- **MUST NOT** Never use a Combobox where the user may need to enter a new value.
  - Instead: Input. Combobox picks from options only.

**Do not use Combobox when:**

- A short list of options. → use `select`. A filter input over six options is furniture; Select is one interaction shorter.
- Free text the user may invent. → use `input`. Combobox picks from a closed set. It cannot accept a value that is not in options.
- Dispatching actions. → use `command`. Command is the palette for actions; Combobox binds a value to a field.

**Combobox emission checklist**

- [ ] Bound to a Label.
- [ ] emptyText is set.
- [ ] Options list is long enough to justify the filter.

---

### DatePicker

Button-triggered popover calendar for picking one date — the standard form-field pattern, where a button showing the chosen date opens a month grid. Single-date only.

| Prop | Values | Default | Required |
|---|---|---|---|
| `value` | `object` | — | no |
| `onValueChange` | `function` | — | no |
| `placeholder` | `string` | — | no |

**Rules**

- **MUST NOT** Never use DatePicker for a range.
  - Instead: Calendar in range mode.
- **MUST NOT** Never write a placeholder like Pick a date.
  - Instead: name the date, such as Submission deadline.

**Do not use DatePicker when:**

- A date range or several dates. → use `calendar`. DatePicker is single-date and button-triggered only.
- A date the user knows and would rather type. → use `calendar`. Calendar's editable input accepts a typed date; this trigger is a button.

**DatePicker emission checklist**

- [ ] Bound to a Label.
- [ ] Placeholder names the date.

---

### Field

Layout primitive for building forms — row orientation, label, description and error slots, and a legend for grouped questions. It does not render a control itself; compose it around Input, Select, Checkbox and the rest.

| Prop | Values | Default | Required |
|---|---|---|---|
| `orientation` | `vertical` \| `horizontal` \| `responsive` | `"vertical"` | no |
| `invalid` | `boolean` | `false` | no |

**Rules**

- **MUST** Always set invalid on the Field and aria-invalid on the control together.
- **MUST NOT** Never show an error without a Field.Error message.
- **MUST** Always wrap a radio or checkbox group in Field.Set with a Field.Legend.
- **MUST NOT** Never use Field outside a form.

**Do not use Field when:**

- Page layout outside a form. → use `layout`. Field renders form semantics — fieldset and legend — that mislead outside a form.

**Field emission checklist**

- [ ] Label bound to the control by htmlFor.
- [ ] invalid, aria-invalid and Field.Error move together.
- [ ] Grouped questions carry a Legend.

---

### InputOtp

One-time-code entry for verification codes and two-factor prompts. The digit boxes are display-only; a transparent real input overlays them and handles typing, paste and backspace natively.

| Prop | Values | Default | Required |
|---|---|---|---|
| `length` | `number` | — | no |
| `value` | `string` | — | no |
| `onChange` | `function` | — | no |
| `groupSize` | `number` | — | no |
| `disabled` | `boolean` | `false` | no |

**Rules**

- **MUST** Always keep whole-code paste working.
  - _Why:_ A single transparent input overlays the slots precisely so paste and backspace behave natively.
- **MUST** Always set the one-time-code autocomplete hint.
- **MUST NOT** Never use InputOtp for non-numeric input.
  - Instead: Input.

**Do not use InputOtp when:**

- Any non-numeric value. → use `input`. The field accepts digits only.
- A long code or a licence key. → use `input`. Past six or so slots the boxes stop helping and start crowding.

**InputOtp emission checklist**

- [ ] Whole-code paste works.
- [ ] autocomplete hint set.
- [ ] Bound to a Label.

---

### Input

Single-line text input. 36px tall, 8px radius, 1px border, with a box-shadow focus ring.

| Prop | Values | Default | Required |
|---|---|---|---|
| `placeholder` | `string` | — | no |
| `disabled` | `boolean` | `false` | no |
| `aria-invalid` | `boolean` | — | no |

**Rules**

- **MUST NOT** Never use a placeholder as a label.
  - Instead: a Label bound by htmlFor.
- **MUST NOT** Never write an instruction in a placeholder.
  - Instead: a realistic sample value.
  - _Why:_ readme.md: placeholders are examples, not instructions.
- **MUST NOT** Never set aria-invalid without a visible error message.
- **MUST NOT** Never express focus as an outline.
  - Instead: the box-shadow focus ring.

**Do not use Input when:**

- More than one line of prose. → use `textarea`. Textarea gives the room and keeps the same visual language.
- Picking from a fixed set of options. → use `select`. A free-text field for a closed set invites values the system cannot accept.
- Search that opens a palette. → use `command`. The system's search affordance is a button that opens Command, not a live input.

**Input emission checklist**

- [ ] Bound to a Label via htmlFor.
- [ ] Placeholder is a sample value.
- [ ] Invalid state carries a message.

---

### Label

Form field label. Medium weight, sentence case, paired with any form control via htmlFor.

| Prop | Values | Default | Required |
|---|---|---|---|
| `htmlFor` | `string` | — | **yes** |
| `size` | `sm` \| `base` | `"sm"` | no |
| `weight` | `normal` \| `medium` | `"medium"` | no |
| `disabled` | `boolean` | `false` | no |

**Rules**

- **MUST NOT** Never render a Label without htmlFor.
- **MUST NOT** Never write a Label in Title Case or ALL CAPS.
- **MUST NOT** Never use a Label as a heading.
  - Instead: SectionHeader or a Heading.

**Do not use Label when:**

- A section heading. → use `section-header`. A label without a control is a heading wearing the wrong element, and it breaks the document outline.

**Label emission checklist**

- [ ] htmlFor matches the control's id.
- [ ] Sentence case.
- [ ] disabled matches the control.

---

### RadioGroup

Single-select radio group. Selection fills the dot with primary; the border colour does not change. The group lays out its items on a 12px grid gap and nothing more — wrap each item and label pair yourself for the click-target row.

| Prop | Values | Default | Required |
|---|---|---|---|
| `value` | `string` | — | no |
| `defaultValue` | `string` | — | no |
| `onValueChange` | `function` | — | no |
| `disabled` | `boolean` | `false` | no |

**Rules**

- **MUST** Always wrap each RadioGroup.Item with its Label in a row element.
  - _Why:_ RadioGroup only applies a 12px grid gap; it does not build the click-target row.
- **MUST** Always give a RadioGroup a Field.Legend.
- **MUST NOT** Never use a RadioGroup for more than about seven options.
  - Instead: Select.

**Do not use RadioGroup when:**

- More than about seven options. → use `select`. A long radio list crowds the form; a select collapses it until needed.
- Independent options where more than one may apply. → use `checkbox`. Radios enforce exclusivity, which is wrong when several answers are valid.
- A view switch between two states. → use `toggle`. Toggle is the segmented control for switching views; radios are for form values.

**RadioGroup emission checklist**

- [ ] Each item and label share a click-target row.
- [ ] Group carries a Legend.

---

### RuneAI

The product's AI prompt box. One shape only — a 16px-radius card with 24px padding, the sparkles mark above a growing textarea, and a circular submit button that stays disabled until there is text. Suggestion chips sit below the card, outside it.

| Prop | Values | Default | Required |
|---|---|---|---|
| `value` | `string` | — | no |
| `onChange` | `function` | — | no |
| `placeholder` | `string` | — | no |
| `onSubmit` | `function` | — | no |
| `suggestions` | `array` | — | no |
| `onSuggestionSelect` | `function` | — | no |
| `disabled` | `boolean` | `false` | no |

**Rules**

- **MUST NOT** Never use RuneAI as a search or general text field.
  - _Why:_ RuneAI.prompt.md states it plainly: it is a prompt surface, not an input primitive.
- **MUST NOT** Never bind --shadow-xs.
  - Instead: --shadow-card. The stock aliases are deprecated and slated for deletion.
- **MUST** Always keep submit disabled while the box is empty.

**Do not use RuneAI when:**

- A search field. → use `command`. RuneAI is a prompt surface, not an input primitive. The platform's search affordance opens Command.
- A general multi-line text field in a form. → use `textarea`. RuneAI carries the AI mark and submit affordance, which mean something specific.

**RuneAI emission checklist**

- [ ] Not used as a search field.
- [ ] Shadow binds --shadow-card.
- [ ] Enter submits; Shift+Enter inserts a newline.

---

### SelectButton

A Button in the select variant that manages its own selected fill through explicit onSelect and onUnselect callbacks rather than a single toggle — for filter-chip rows where the selection state lives in a parent.

| Prop | Values | Default | Required |
|---|---|---|---|
| `isSelected` | `boolean` | — | **yes** |
| `size` | `default` \| `icon` | `"default"` | no |
| `icon` | `node` | — | no |
| `onSelect` | `function` | — | no |
| `onUnselect` | `function` | — | no |

**Rules**

- **MUST NOT** Never hand-roll a selected toggle from Button variant select.
  - Instead: SelectButton, which wraps it.
- **MUST** Always set aria-pressed to match isSelected.
- **MUST NOT** Never use SelectButton for a removable tag.
  - Instead: Pill.

**Do not use SelectButton when:**

- A single removable tag. → use `pill`. Pill is the removable chip. SelectButton is a persistent filter that stays in place whether on or off.
- Hand-rolling the same thing from Button's select variant. → use `select-button`. This component is that wrapper, with the selected-state plumbing already wired.

**SelectButton emission checklist**

- [ ] isSelected is owned by the parent.
- [ ] aria-pressed matches isSelected.
- [ ] Icon-only chips carry a name.

---

### Select

Custom dropdown select — a click-to-open popover rather than a native select element. Closes on outside click, Escape, or selecting an item.

| Prop | Values | Default | Required |
|---|---|---|---|
| `value` | `string` | — | no |
| `defaultValue` | `string` | — | no |
| `onValueChange` | `function` | — | no |
| `disabled` | `boolean` | `false` | no |
| `size` | `default` \| `sm` | `"default"` | no |

**Rules**

- **MUST NOT** Never use a Select for actions.
  - Instead: DropdownMenu.
- **MUST NOT** Never use a Select for fewer than about five options.
  - Instead: RadioGroup.
- **MUST** Always give Select.Value a placeholder naming the choice.

**Do not use Select when:**

- A handful of options that should stay visible. → use `radio-group`. Below about five options a radio group shows everything at once and costs one fewer click.
- A list of actions. → use `dropdown-menu`. Select holds a value; a menu dispatches commands. The distinction is announced differently.
- A long list the user will want to search. → use `combobox`. Combobox adds the filter input a long list needs.

**Select emission checklist**

- [ ] Bound to a Label.
- [ ] Placeholder names the choice.
- [ ] Items are values, not actions.

---

### Slider

Single-thumb range slider, backed by a native range input for real drag and keyboard support under a custom-drawn track. The multi-thumb range mode is not ported.

| Prop | Values | Default | Required |
|---|---|---|---|
| `min` | `number` | — | no |
| `max` | `number` | — | no |
| `step` | `number` | — | no |
| `value` | `array` | — | no |
| `onValueChange` | `function` | — | no |
| `disabled` | `boolean` | `false` | no |

**Rules**

- **MUST** Always show the slider's current value as text.
- **MUST NOT** Never use a Slider for a precise value.
  - Instead: Input.
- **MUST NOT** Never attempt a two-thumb range.
  - Instead: two bounded inputs. The range mode is not ported.

**Do not use Slider when:**

- A value the user knows precisely. → use `input`. Dragging to an exact number is slower and less certain than typing it.
- A two-ended range. → use `slider`. The multi-thumb range mode is not ported. Use two bounded inputs until it is.

**Slider emission checklist**

- [ ] Bound to a Label.
- [ ] Current value shown as text.
- [ ] step matches the needed precision. _(should)_

**Drift — `packages/ui` differs:**

- The shipped component builds on Radix Slider, which does support multi-thumb ranges. The authoritative version is single-thumb only, over a native range input.

---

### Switch

Binary on/off toggle for settings rows. The checked track is the success green rather than the primary near-black — that is the real token, not a mistake to correct.

| Prop | Values | Default | Required |
|---|---|---|---|
| `checked` | `boolean` | — | no |
| `defaultChecked` | `boolean` | — | no |
| `onCheckedChange` | `function` | — | no |
| `disabled` | `boolean` | `false` | no |

**Rules**

- **MUST NOT** Never change the Switch checked track to primary.
  - Instead: leave it on --success. The green is deliberate and documented.
  - _Why:_ Switch.prompt.md calls this out explicitly: always use the real token, do not fix it to primary.
- **MUST NOT** Never use a Switch for a value saved on submit.
  - Instead: Checkbox.
- **MUST NOT** Never animate the thumb with left.
  - Instead: translateX.

**Do not use Switch when:**

- A form value saved on submit. → use `checkbox`. A switch implies the change has already taken effect. For a value that is saved later, a checkbox sets the right expectation.
- Switching between two views. → use `toggle`. A switch is on or off, not this or that. A view switch has two equal options.

**Switch emission checklist**

- [ ] Checked track uses --success.
- [ ] Change applies immediately.
- [ ] Thumb animates on transform.

---

### Textarea

Multi-line text input, in the same visual language as Input. Fixed size with no resize handle — let the container scroll instead.

| Prop | Values | Default | Required |
|---|---|---|---|
| `rows` | `number` | — | no |
| `placeholder` | `string` | — | no |
| `disabled` | `boolean` | `false` | no |

**Rules**

- **MUST NOT** Never add resize to a Textarea.
- **MUST NOT** Never use a Textarea for a single short value.
  - Instead: Input.
- **MUST NOT** Never use a placeholder as a label.

**Do not use Textarea when:**

- A single short value. → use `input`. A multi-line box for a one-line value invites line breaks the field cannot use.
- Formatted or rich text. → use `rich-text-editor`. A textarea stores plain text; formatting typed into it is lost.

**Textarea emission checklist**

- [ ] Bound to a Label.
- [ ] No resize handle.
- [ ] rows reflects the expected length. _(should)_

---

### ToggleGroup

Joined row of toggle buttons sharing one border — text formatting controls, view-mode switches. single is exclusive and re-clicking the active item deselects it; multiple lets several stay pressed at once.

| Prop | Values | Default | Required |
|---|---|---|---|
| `type` | `single` \| `multiple` | `"single"` | no |
| `value` | `string` | — | no |
| `onValueChange` | `function` | — | no |

**Rules**

- **MUST** Always give ToggleGroup items accessible names.
- **MUST NOT** Never use ToggleGroup where one option must always be selected.
  - Instead: Toggle.
  - _Why:_ single mode deselects the active item on re-click.
- **MUST NOT** Never use ToggleGroup as a form value.
  - Instead: RadioGroup or Checkbox.

**Do not use ToggleGroup when:**

- A view switch that always has one active option. → use `toggle`. Toggle is single-select only and slides an indicator. ToggleGroup's single mode allows an empty state, which a view switch should not have.
- A form value. → use `radio-group`. Radios carry the exclusivity semantics and the legend a form question needs.

**ToggleGroup emission checklist**

- [ ] Items carry names and aria-pressed.
- [ ] type matches whether an empty state is valid.

---

### Toggle

Segmented single-select control — a list-and-map view switch, for example — with a sliding pill indicator behind the active item.

| Prop | Values | Default | Required |
|---|---|---|---|
| `value` | `string` | — | **yes** |
| `onValueChange` | `function` | — | **yes** |
| `children` | `node` | — | no |

**Rules**

- **MUST NOT** Never animate the Toggle marker with left.
  - Instead: translateX, plus width for the pill cap.
  - _Why:_ The motion contract forbids animating left; only width on a pill-shaped marker is sanctioned.
- **MUST NOT** Never use --ease-spring anywhere except this indicator.
- **MUST NOT** Never use a Toggle for a form value or an on/off setting.
  - Instead: RadioGroup or Switch.
- **MUST** Always give icon-only segments an accessible name.

**Do not use Toggle when:**

- A form value. → use `radio-group`. Toggle switches views. A form value needs radio semantics and a legend.
- An on/off setting. → use `switch`. A switch is one thing on or off; a toggle is a choice between equals.
- Switching content panels on a page. → use `tabs`. Tabs own panel semantics, aria-controls and the keyboard model for content switching.

**Toggle emission checklist**

- [ ] Marker animates on translateX and width, not left.
- [ ] Spring used only here.
- [ ] Segments carry accessible names and aria-pressed.

**Drift — `packages/ui` differs:**

- The authoritative project contradicts itself about this component. readme.md names Toggle's sliding indicator as the system's one sanctioned spring, using --ease-spring at --duration-spring (220ms) with a deliberate mild overshoot. Toggle.prompt.md says the opposite: that the port animates left and width with a plain CSS transition and has no springy overshoot.
- The prompt.md description also conflicts with the motion contract itself, which forbids animating left outright. The sanctioned exception covers width on a pill-shaped marker, not left — a marker should translate on translateX.
- readme.md and tokens/elevation.css agree with each other, so Toggle.prompt.md is the outlier and should be corrected. It is the file agents read.
- The shipped component in packages/ui drives the slide with a Framer Motion spring (stiffness 400, damping 30) — readme.md records this as the same intent expressed differently, with the CSS version authoritative.

---

<!-- END dsds:generated -->
