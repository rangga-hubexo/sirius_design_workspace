Bar chart for comparing categories (leads by month, projects by segment). Same approach as `AreaChart` — plain SVG, no chart runtime — reproducing the shadcn/Recharts bar-chart pattern with this system's own tokens.

```jsx
<BarChart
  index="month"
  data={[{ month: 'Jan', leads: 186 }, { month: 'Feb', leads: 305 }, { month: 'Mar', leads: 237 }]}
  series={[{ key: 'leads', label: 'Leads' }]}
/>
```

Grouped multi-series (default colors: `--chart-green-1` then `--chart-blue-6`):

```jsx
<BarChart index="month" data={data} series={[
  { key: 'tenders', label: 'Tenders' },
  { key: 'projects', label: 'Projects' },
]} />
```

Pass `stacked` to sum series per category into one bar instead of grouping them side by side — only the last stacked segment gets the rounded end.

`layout="horizontal"` runs the bars rightwards from a labelled left axis — the right choice for long category names (counties, contract forms, activity types). Size `height` by category count (~32px each) and set `labelWidth` to fit the longest label:

```jsx
<BarChart layout="horizontal" index="county" data={counties} height={520} labelWidth={150}
  series={[{ key: 'value', label: 'Project value' }]} />
```

Hovering highlights the whole category band (`--muted` at 50%, matching the table-row hover convention) and shows a floating tooltip with one row per series. The legend appears for 2+ series and uses the same colors. `barRadius` controls the end rounding (0 for square bars).

Colors: charts default to the green ramp only (`--chart-green-1…6`, light → dark, `tokens/charts.css`); blue, orange and red ramps exist for cases where hue itself carries meaning. For 3+ genuinely categorical series, pass explicit `series[].color` and check with design — the kit's categorical chart-1…5 slots are explicitly unresolved.
