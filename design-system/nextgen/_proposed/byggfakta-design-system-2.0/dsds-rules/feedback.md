<!-- BEGIN dsds:generated — built from dsds/. Do not edit by hand. -->

# Design system rules — feedback

Generated from the DSDS documents in `nextgen-monorepo/packages/ui/dsds/`.
Read a component's section before building with it. Cross-cutting rules —
colour, type, spacing, motion, iconography, content — are in `CLAUDE.md`,
which is always loaded.

---

### Alert

Static, inline banner for a persistent message on the page — a page-level warning, or an inline form-level error summary. For a transient auto-dismissing message use Toast.

| Prop | Values | Default | Required |
|---|---|---|---|
| `variant` | `default` \| `error` \| `info` \| `warning` | `"default"` | no |
| `rounded` | `lg` \| `none` | `"lg"` | no |
| `icon` | `node` | — | no |
| `children` | `node` | — | no |

**Rules**

- **MUST NOT** Never use Alert for a transient message.
  - Instead: Toast.
- **MUST NOT** Never omit Alert.Title.
  - Instead: always give the banner a one-line statement, with the remedy in Alert.Description.
- **MUST NOT** Never write an exclamation mark in an Alert.
- **MUST NOT** Never invent a variant beyond default, error, info and warning.

**Do not use Alert when:**

- A transient confirmation the user does not need to act on. → use `toast`. Toast auto-dismisses and stacks. An Alert for a passing confirmation leaves permanent furniture on the page.
- An empty list or panel with nothing in it. → use `content-empty-state`. ContentEmptyState is the panel for nothing-here-yet, and follows the two-line copy rule.
- A widget that failed to load. → use `content-error-state`. ContentErrorState replaces the failed content in place, rather than sitting above it as a banner.

**Alert emission checklist**

- [ ] Title states the fact; description states the remedy.
- [ ] Icon passed via the icon prop, not as a child.
- [ ] default variant renders with a visible border.

**Drift — `packages/ui` differs:**

- The shipped component has no `icon` prop. It detects a direct SVG child instead and re-columns the grid, so the left-decorative placement is a CSS convention rather than an API guarantee.
- The shipped `default` variant is `bg-card text-card-foreground` with no border class. The authoritative implementation requires a visible border on `default` precisely because it is a white surface on white; as shipped, a default Alert has no edge on a card.
- The `rounded` prop and the other three variants agree.

---

### ContentEmptyState

Standard nothing-here-yet panel for an empty list, table or panel. Two lines only, per the system's copy rule: a flat statement, then what will fill it — never a joke, never an exhortation.

| Prop | Values | Default | Required |
|---|---|---|---|
| `title` | `string` | — | **yes** |
| `description` | `string` | — | **yes** |
| `align` | `center` \| `left` | `"center"` | no |
| `children` | `node` | — | no |

**Rules**

- **MUST** Always write both title and description, and nothing more.
  - _Why:_ Both props are required, and the two-line shape is the system's empty-state standard.
- **MUST NOT** Never add an icon to an empty state.
  - Instead: use ContentErrorState if the situation warrants an icon, because it is an error.
- **MUST NOT** Never write a joke or an exclamation mark.

**Do not use ContentEmptyState when:**

- Content that failed to load. → use `content-error-state`. Empty and failed are different messages. ContentErrorState shows a warning icon so the difference is visible before the copy is read.
- A page-level banner above content that does exist. → use `alert`. This component replaces content. A banner sits above it.

**ContentEmptyState emission checklist**

- [ ] Exactly two lines: statement, then what fills it.
- [ ] No icon.
- [ ] Sentence case, no exclamation mark.

---

### ContentErrorState

Panel for something failed to load — a broken widget, a failed fetch — as opposed to ContentEmptyState's there is genuinely nothing here. Follows the same copy rule: state the fact, then the remedy, no blame.

| Prop | Values | Default | Required |
|---|---|---|---|
| `title` | `string` | — | **yes** |
| `description` | `string` | — | **yes** |
| `align` | `center` \| `left` | `"center"` | no |
| `showIcon` | `boolean` | `true` | no |
| `children` | `node` | — | no |

**Rules**

- **MUST NOT** Never use ContentErrorState for an empty list.
  - Instead: ContentEmptyState.
- **MUST NOT** Never set showIcon to false without a reason.
  - _Why:_ The icon is the visual cue distinguishing failure from emptiness.
- **MUST NOT** Never write an exclamation mark or assign blame.

**Do not use ContentErrorState when:**

- A list that is simply empty. → use `content-empty-state`. Nothing has gone wrong. An error panel over an empty list tells the user to fix something that is not broken.
- A validation failure inside a form. → use `alert`. The form still exists and is still usable. An Alert summarises above the fields rather than replacing them.

**ContentErrorState emission checklist**

- [ ] Title is the fact; description is the remedy.
- [ ] showIcon left on. _(should)_
- [ ] A Retry action is offered where one exists. _(should)_

---

### CookieConsent

Bottom-anchored cookie notice, built on Card. default is a full card with header and footer; small is a single-row banner for a lighter touch.

| Prop | Values | Default | Required |
|---|---|---|---|
| `variant` | `default` \| `small` | `"default"` | no |
| `policyUrl` | `string` | — | no |
| `texts` | `object` | — | no |
| `onAccept` | `function` | — | no |
| `onDecline` | `function` | — | no |

**Rules**

- **MUST** Always gate CookieConsent on a stored consent decision.
  - _Why:_ The authoritative implementation is presentation-only and renders whenever mounted.
- **MUST NOT** Never style decline as less prominent than accept.
- **MUST NOT** Never hardcode consent copy in place of the texts prop.

**Do not use CookieConsent when:**

- Any other persistent notice. → use `alert`. Bottom-fixed placement is reserved. Alert is the in-flow banner for everything else.

**CookieConsent emission checklist**

- [ ] Mount is gated on a stored decision.
- [ ] Accept and decline carry equal weight.
- [ ] All copy flows through texts and is translatable.

**Drift — `packages/ui` differs:**

- Here the downstream is the richer one. The shipped component owns persistence: it calls a useCookieConsent hook backed by js-cookie, reads consentStatus, and mounts itself only when no decision is stored.
- The authoritative implementation is presentation-only and always renders, which is why the guideline above puts the gating burden on the caller. Worth reconciling in the other direction — the shipped behaviour is the better contract.

---

### Progress

Determinate progress bar for upload and import status, and multi-step completion. value is 0 to 100.

| Prop | Values | Default | Required |
|---|---|---|---|
| `value` | `number` | `0` | no |
| `variant` | `default` \| `secondary` \| `information` | `"default"` | no |
| `className` | `string` | — | no |

**Rules**

- **MUST NOT** Never animate the progress indicator's width.
  - Instead: scaleX with transform-origin left.
  - _Why:_ readme.md names progress bars as the canonical scaleX case; width relayouts every frame.
- **MUST NOT** Never emit transition: all.
- **MUST NOT** Never use Progress for an indeterminate operation.
  - Instead: Spinner.

**Do not use Progress when:**

- An operation with no known end. → use `spinner`. A bar that never fills, or fills at an invented rate, is worse than an honest spinner.
- Showing segments of a whole that are not progress — a breakdown by category. → use `segmented-bar`. SegmentedBar is the proportional bar. Progress means one value advancing toward completion.

**Progress emission checklist**

- [ ] Indicator advances via transform, not width.
- [ ] role="progressbar" with aria-valuenow present.
- [ ] value is a real measured number, not an estimate.

**Drift — `packages/ui` differs:**

- The shipped indicator carries `transition-all` and advances by setting an inline `style={{ width }}` percentage. That breaks two rules of the motion contract at once: `transition: all` is forbidden outright, and width is a layout property the system says never to animate — progress bars are named as the canonical scaleX + transform-origin:left case.
- The three variants agree, though all three shipped tracks resolve to `bg-muted` so the variant only changes the indicator.
- The shipped component builds on Radix Progress, which supplies role=progressbar and the aria value trio.

---

### Skeleton

Loading placeholder — a pulsing flat-fill block. It has no intrinsic size: always set width and height to match whatever it stands in for.

| Prop | Values | Default | Required |
|---|---|---|---|
| `className` | `string` | — | no |
| `style` | `object` | — | no |

**Rules**

- **MUST** Always give a Skeleton an explicit width and height.
  - _Why:_ The component has no intrinsic size and collapses to zero without them.
- **MUST NOT** Never emit a single large Skeleton for a whole region.
  - Instead: compose shapes matching the real layout.
- **MUST** Always mark a skeleton region aria-hidden and announce loading once for the region.

**Do not use Skeleton when:**

- One large grey box standing in for a whole region. → use `skeleton`. Compose two or three shapes that match the real layout. A single block tells the user nothing about what is coming and reflows the page when it arrives.
- A load whose result shape is unknown. → use `spinner`. A skeleton promises a specific layout. If the shape is unknown, a spinner is the honest signal.

**Skeleton emission checklist**

- [ ] Explicit width and height on every block.
- [ ] Shapes mirror the real content layout. _(should)_
- [ ] Region announces loading once; blocks are aria-hidden.

---

### Spinner

Standalone loading indicator for page and section-level loading states. Button renders its own inline spinner via its loading prop — this one is for everything else. Inherits colour from its parent.

| Prop | Values | Default | Required |
|---|---|---|---|
| `size` | `number` | — | no |
| `className` | `string` | — | no |

**Rules**

- **MUST** Always give a Spinner role="status" and an accessible label.
- **MUST NOT** Never place a Spinner inside a Button.
  - Instead: pass loading to the Button, which renders its own and no-ops the click.
- **MUST NOT** Never redefine the spin keyframe locally.
  - _Why:_ A duplicate hbx-spin definition has already silently overridden the shared one once.
- **MUST NOT** Never hardcode the spin duration.
  - Instead: var(--spin-duration).

**Do not use Spinner when:**

- An inline indicator inside a button. → use `button`. Button's loading prop renders its own spinner in the icon slot and no-ops the click handler. A hand-placed Spinner inside a button leaves the button clickable.
- A load whose progress is known. → use `progress`. A determinate bar tells the user how long is left; a spinner tells them only that something is happening.
- Standing in for content whose shape is known. → use `skeleton`. Skeleton previews the real layout, so the page does not reflow when content arrives.

**Spinner emission checklist**

- [ ] role="status" and an accessible label are present.
- [ ] Not nested inside a Button.
- [ ] No local keyframe definition.

**Drift — `packages/ui` differs:**

- The shipped component has no `size` prop — it is a Lucide Loader2Icon sized by the `size-4` class, so callers resize through className rather than a number.
- The shipped component sets role="status" and aria-label="Loading" itself. The authoritative implementation does not, which makes the accessibility guideline above a real gap upstream rather than downstream.

---

### Toaster and Toast

Transient, auto-dismissing notification stack. Mount one Toaster near the app root, then call Toast.success and friends from anywhere — a plain function call rather than a hook, so it works from event handlers, promises, or outside React entirely.

| Prop | Values | Default | Required |
|---|---|---|---|
| `position` | `top-right` \| `top-left` \| `bottom-right` \| `bottom-left` | `"top-right"` | no |
| `duration` | `number` | `3500` | no |
| `description` | `string` | — | no |
| `id` | `string` | — | no |

**Rules**

- **MUST NOT** Never mount more than one Toaster.
  - _Why:_ The queue is module-level, so a second Toaster renders every toast twice.
- **MUST** Always dismiss a Toast.loading by its returned id.
  - _Why:_ Loading toasts never auto-dismiss.
- **MUST NOT** Never use a Toast for a persistent condition or a required decision.
  - Instead: Alert for persistence, Dialog for a decision.
- **MUST NOT** Never write an exclamation mark in a toast.

**Do not use Toaster and Toast when:**

- A message that must stay until the underlying condition changes. → use `alert`. Toasts auto-dismiss. A persistent condition needs a banner that stays on the page.
- Anything requiring a decision from the user. → use `dialog`. A toast can vanish before it is read. A decision needs a surface that waits.

**Toast emission checklist**

- [ ] Exactly one Toaster is mounted at the root.
- [ ] Every Toast.loading has a matching dismiss.
- [ ] Message is the fact; description is the remedy.

**Drift — `packages/ui` differs:**

- The shipped Toaster wraps `sonner`. The authoritative implementation is a hand-built port with a module-level queue and no external dependency, exposing the same five states and the same call-from-anywhere API.
- The shipped Toaster hardcodes position="top-right" and enables a close button; the authoritative one exposes position as a prop.
- Same intent, different substrate. This is a sanctioned implementation difference rather than a design divergence, but the prop surfaces are not interchangeable.

---

<!-- END dsds:generated -->
