Area chart for trend data (leads over time, projects by month). Built as plain SVG, not a wrapped chart runtime — this system ships zero JS dependencies (recharts, amCharts, d3), matching every other component here — so it's the shadcn/Recharts area-chart pattern reproduced with this system's own tokens instead of that stack.

```jsx
<AreaChart
  index="month"
  data={[{ month: 'Jan', leads: 186 }, { month: 'Feb', leads: 305 }, { month: 'Mar', leads: 237 }]}
  series={[{ key: 'leads', label: 'Leads' }]}
/>
```

Two series overlaid (default colors are the sequential ramps: `--chart-green-1` then `--chart-blue-6`):

```jsx
<AreaChart index="month" data={data} series={[
  { key: 'desktop', label: 'Desktop' },
  { key: 'mobile', label: 'Mobile' },
]} />
```

Pass `stacked` to sum series cumulatively instead of overlaying — stacked layers render as straight segments rather than the curved default, since independently smoothing a stack's top and bottom edges can make them cross.

Hover shows a guide line + a floating tooltip (bg `--popover`, border `--border`, `--shadow-popover`) with one row per series; the legend row below the plot uses the same series colors. `showYAxis`/`showGrid`/`showLegend` are on-by-default toggles for a denser or sparser read.

Colors: charts default to the green ramp only (`--chart-green-1…6`, light → dark, `tokens/charts.css`); blue, orange and red ramps exist for cases where hue itself carries meaning. The default palette cycles green-2, green-5, green-1, green-3, green-6 — steps of the green ramp, ordered so neighbouring series contrast. For 3+ genuinely categorical series, pass explicit `series[].color` and check with design — the kit's categorical chart-1…5 slots are explicitly unresolved (three duplicate status tokens).
