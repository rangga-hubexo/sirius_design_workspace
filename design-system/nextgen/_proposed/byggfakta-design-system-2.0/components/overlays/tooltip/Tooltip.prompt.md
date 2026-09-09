One-line label on hover/focus — an icon button's name, a truncated value's full text. Never put interactive content or essential information inside one.

```jsx
<Tooltip.Provider>            {/* optional: one shared open delay for a group */}
  <Tooltip>
    <Tooltip.Trigger asChild><Button variant="ghost" size="icon" icon={<i data-lucide="info"/>} /></Tooltip.Trigger>
    <Tooltip.Content side="right" align="left">Synced from Boverket</Tooltip.Content>
  </Tooltip>
</Tooltip.Provider>
```

**Placement.** Four sides. Content is portalled to `<body>` and positioned from the trigger's rect, so a clipping ancestor (`overflow:hidden`, a scroll container, the collapsed sidebar rail) can't cut it off. Each side flips to its opposite when the viewport edge is nearer than the bubble; the arrow and the pop's `transform-origin` follow the resolved side. `align` sets text alignment inside the bubble — left for stacked nav labels, the default centre for short values.

**Timing.** Opens after `delayDuration` (200ms), closes immediately. Inside a `Tooltip.Provider`, moving to another trigger within `skipDelayDuration` (300ms) opens instantly — sweeping a rail of icons doesn't re-arm the wait each time.

**Accessibility.** Opens on hover and `:focus-visible` only, never on plain programmatic focus. `Trigger` wires `aria-describedby` unless the child already has its own `aria-label`/`aria-labelledby` — in that case the name is on the control and the tooltip is decorative, so it isn't announced twice. Closes on `Escape` and on any pointerdown. `disabled` suppresses it entirely, for a trigger whose label is already visible.
