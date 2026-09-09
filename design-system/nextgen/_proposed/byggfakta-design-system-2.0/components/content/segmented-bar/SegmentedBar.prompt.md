Phase bar — separate 12px pills with a 3px gap, widths proportional to value. Values ride above the bar as floating badges (forest-green pill, mint text, 2px page-coloured border) rather than sitting inside the segments. Hovering the bar dims every segment to 40% except the one under the cursor.

Mark the live phase with `animated` for the "in progress" treatment: 45° stripes derived from that segment's own fill, scrolling on a 1.6s loop, paused on hover and off under `prefers-reduced-motion`.

```jsx
<SegmentedBar segments={[
  { id: 'progress', label: 'Pågående', value: 412, animated: true },
  { id: 'done', label: 'Avslutade', value: 268 },
]} />
```

Set `hideValues` when the badges would collide with dense neighbours, `hideLegend` when labels live elsewhere. Segments take colors from a fixed 4-step green ramp in order; pass `color` per segment only when a specific chart series has to match.
