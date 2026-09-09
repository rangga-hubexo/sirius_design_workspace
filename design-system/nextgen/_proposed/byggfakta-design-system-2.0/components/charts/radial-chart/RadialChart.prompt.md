Radial (arc) chart for progress against a target and small part-of-whole readouts — win rate, pipeline coverage, tender completion. Same approach as the other charts here: plain SVG, no chart runtime.

A single ring with a center readout:

```jsx
<RadialChart
  data={[{ key: 'won', label: 'Win rate', value: 68 }]}
  maxValue={100}
  valueFormatter={(v) => `${v}%`}
/>
```

Concentric rings, one per datum (default variant) — each ring is scaled against `maxValue` (or the largest value when omitted):

```jsx
<RadialChart data={[
  { key: 'prospect', label: 'Prospect', value: 82 },
  { key: 'active', label: 'Active', value: 54 },
  { key: 'won', label: 'Won', value: 31 },
]} maxValue={100} valueFormatter={(v) => `${v}%`} />
```

`variant="stacked"` puts every datum on one ring, laid end to end — a compact donut alternative where the center holds the total. `startAngle`/`endAngle` (degrees, clockwise from 12 o'clock) cut the arc short: `startAngle={-90} endAngle={90}` gives a half-circle gauge, which also re-centers the label and drops the chart's height.

Hovering an arc dims the others and swaps the center readout to that arc's value + label, with a small tooltip on the arc. The `--muted` track behind each ring shows the unfilled remainder; `showTrack={false}` removes it.

Colors: charts default to the green ramp only (`--chart-green-1…6`, light → dark, `tokens/charts.css`); blue, orange and red ramps exist for cases where hue itself carries meaning. For 3+ genuinely categorical rings, pass explicit `data[].color` and check with design — the kit's categorical chart-1…5 slots are explicitly unresolved.
