Line chart for trend comparison across series (conversion rate, win rate over time). Same approach as `AreaChart`/`BarChart` — plain SVG, no chart runtime — reproducing the shadcn/Recharts line-chart pattern with this system's own tokens.

```jsx
<LineChart
  index="month"
  data={[{ month: 'Jan', leads: 186 }, { month: 'Feb', leads: 305 }, { month: 'Mar', leads: 237 }]}
  series={[{ key: 'leads', label: 'Leads' }]}
/>
```

Multiple series (default colors: `--chart-green-1` then `--chart-blue-6`):

```jsx
<LineChart index="month" data={data} series={[
  { key: 'tenders', label: 'Tenders' },
  { key: 'projects', label: 'Projects' },
]} />
```

Unlike `AreaChart`/`BarChart`, the y-axis scales to the data's actual min/max rather than pinning to zero — appropriate for a line chart read as trend/comparison rather than magnitude. Hover shows a vertical guide line, a dot per series at the active point, and a floating tooltip (same visual language as the other two charts). `showDots` makes every point's dot permanent instead of hover-only; `curved` toggles the smoothed line vs straight segments.

Colors: charts default to the green ramp only (`--chart-green-1…6`, light → dark, `tokens/charts.css`); blue, orange and red ramps exist for cases where hue itself carries meaning. For 3+ genuinely categorical series, pass explicit `series[].color` and check with design — the kit's categorical chart-1…5 slots are explicitly unresolved.
