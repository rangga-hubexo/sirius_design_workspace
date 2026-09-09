Two visual variants sharing one API. `rounded` (default) is a pill-track segmented control — the everyday choice. `underlined` is for a page-level section switcher over a plain background.

```jsx
<Tabs value={tab} onValueChange={setTab}>
  <Tabs.List>
    <Tabs.Trigger value="overview">Overview</Tabs.Trigger>
    <Tabs.Trigger value="documents">Documents <NumberBadge>12</NumberBadge></Tabs.Trigger>
  </Tabs.List>
  <Tabs.Content value="overview">...</Tabs.Content>
  <Tabs.Content value="documents">...</Tabs.Content>
</Tabs>

<Tabs variant="underlined" value={tab} onValueChange={setTab}>
  <Tabs.List><Tabs.Trigger value="a">Following</Tabs.Trigger><Tabs.Trigger value="b">Discover</Tabs.Trigger></Tabs.List>
</Tabs>
```

**Props by variant.** `Tabs.List`'s `background` (`light`/`dark`/`transparent`) applies to the `rounded` track fill only. `width` applies to `underlined` only: `hug` (default) sizes each tab to its label, `fill` spreads them into equal columns — use it for toolbars that need even divisions, not for two tabs, where a half-container-wide underline reads as a segmented control that lost its pill.

**Counts.** Put a `<NumberBadge>` (default variant) after the label inside `Tabs.Trigger` — same markup on every trigger; tab state does the rest. On the active tab it renders primary; on inactive tabs the tabs CSS demotes it to a quiet chip that never matches the bar surface (white on the light/dark tracks, `--tabs-background-dark` on page-surface bars). Primary is reserved for the active tab — never force it on an inactive one. Semantic variants (`success`, `active`) pass through untouched.

**Motion.** One marker slides between tabs (`translateX` + width, `--duration-fast` `--ease-out`), rather than one active state blinking off and another blinking on. It shares `useSlidingIndicator` in `components/shared/motion.js` with `Toggle`, so the two components that look like the same object move like it — but Tabs uses `--ease-out`, not `--ease-spring`: the spring stays exclusive to Toggle. The marker re-measures on container resize and webfont swap, skipping the transition on those so it tracks the layout instead of chasing it. Under `prefers-reduced-motion` it jumps and only the colour transitions. Panel content is swapped instantly and never fades — a panel that fades in but is replaced instantly is a half-animation, and it would flicker under arrow-key navigation.

**Keyboard and a11y.** Roving `tabIndex`: Tab enters and leaves the tablist rather than walking it, and Left/Right/Home/End move within it, wrapping at the ends. Activation follows focus. Keyboard moves are **not** animated — arrowing across five tabs must not fire five slides — but the instant-move request is dropped if a pointer-initiated slide is still running, since cutting a transition mid-flight teleports the marker. Triggers carry `aria-selected` and `aria-controls`; panels carry `aria-labelledby` and are focusable. Focus shows `--focus-ring` as a box-shadow, matching every other interactive component. The rounded hover fill goes solid under `prefers-contrast: more`.

**Press.** Triggers acknowledge on pointer-**down** via `:active` at zero duration and commit on release; waiting for the click reads as lag. It's a colour step, not a scale — a pill scaling inside a 4px track jitters, and the marker arriving is the real confirmation.
