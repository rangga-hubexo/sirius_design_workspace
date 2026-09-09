# Animation plans

Produced by an `improve-animations` audit of the Byggfakta design system. Read-only advisory output — nothing here is applied until someone executes a plan.

## Execution order

| # | Plan | Findings | Severity | Status | Depends on |
| --- | --- | --- | --- | --- | --- |
| 001 | [Card hover: raise amplitude, split enter/exit timing](001-card-hover-amplitude.md) | 1, 2, 3 | HIGH | NOT STARTED | — |

## Findings not yet planned

| # | Sev | Location | Finding |
| --- | --- | --- | --- |
| 4 | LOW | `tokens/colors.css:67,68,70,114` | `--card-hover`, `--accent`, `--secondary` and `--sidebar-background` all resolved to `#f7f7f2` before plan 001. Even after 001 separates the hover value, four resting surfaces still share one token value. Consolidating or deliberately separating them is a product decision, not a motion fix. |

## Missed opportunities

Additive rather than corrective — no plans written, raise with the user first.

- **Notification read/unread.** Rows in the notification list have no transition between read and unread state. The change currently happens as a hard swap.
- **Card press state.** Buttons scale to `--press-scale` (0.97) on press; the saved-work cards — a larger and more obviously clickable target — have no press feedback at all. A card that is more clickable than a button and gives less feedback is backwards.

## Already fixed (do not re-report)

A motion pass immediately before this audit landed the following. They are settled:

- Exit animations for Dropdown, Popover, Tooltip, HoverCard, Select, ContextMenu (shared `.hbx-pop` contract in `components/shared/motion.js`).
- Sheet, Drawer and Dialog converted from keyframes to interruptible transitions.
- `--duration-exit` read from the token via `exitMs()` instead of duplicated as a JS literal.
- Toast exit direction per anchor edge; new toasts no longer kill a dismissing toast mid-flight.
- Six hardcoded `150ms`/`120ms` transitions tokenized.
- `--ease-in-out` added — it was referenced throughout `HomeScreen.dc.html` but never defined, so every transition using it was an invalid declaration the browser dropped.
- Toggle spring 320ms → 220ms, plus `ResizeObserver` and font-ready re-measure.
- Hover gating, `will-change` removal on SegmentedBar, reduced-motion on the OTP caret and spinners.

## Standing exclusions

Per `CLAUDE.md`, the Figma-kit component-family and token coverage advisories are WON'T-FIX and are not audit findings.
