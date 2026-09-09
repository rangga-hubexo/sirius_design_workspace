Pie/donut chart for share-of-total breakdowns (leads by source, projects by category). Same approach as the other charts here — plain SVG, no chart runtime — reproducing the shadcn/Recharts pie-chart pattern with this system's own tokens.

```jsx
<PieChart data={[
  { key: 'search', label: 'Search', value: 275 },
  { key: 'referral', label: 'Referral', value: 200 },
  { key: 'direct', label: 'Direct', value: 187 },
]} />
```

Donut mode (default) shows a center total that swaps to the hovered slice's value + label; pass `showLabel={false}` for a plain ring, or `donut={false}` for a full pie. Hovering a slice pops it out slightly, dims the rest, and shows a tooltip with value + percentage. The legend lists label + value per slice (a pie has no axis, so the legend carries the numbers a bar/line chart's axis would).

Colors: charts default to the green ramp only (`--chart-green-1…6`, light → dark, `tokens/charts.css`); blue, orange and red ramps exist for cases where hue itself carries meaning. For 3+ genuinely categorical slices, pass explicit `data[].color` and check with design — the kit's categorical chart-1…5 slots are explicitly unresolved.
