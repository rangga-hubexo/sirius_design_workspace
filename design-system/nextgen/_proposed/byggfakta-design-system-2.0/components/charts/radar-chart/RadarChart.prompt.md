Radar chart for comparing a few entities across the same handful of dimensions (supplier scorecards, project fit across criteria). Same approach as the other charts here — plain SVG, no chart runtime — reproducing the shadcn/Recharts radar-chart pattern with this system's own tokens.

```jsx
<RadarChart
  index="criterion"
  data={[
    { criterion: 'Price', supplier: 186 },
    { criterion: 'Delivery', supplier: 305 },
    { criterion: 'Quality', supplier: 237 },
    { criterion: 'Capacity', supplier: 273 },
    { criterion: 'Compliance', supplier: 209 },
  ]}
  series={[{ key: 'supplier', label: 'Supplier A' }]}
/>
```

Two series overlaid (default colors: `--chart-green-1` then `--chart-blue-6`):

```jsx
<RadarChart index="criterion" data={data} series={[
  { key: 'a', label: 'Supplier A' },
  { key: 'b', label: 'Supplier B' },
]} />
```

Moving the pointer picks the nearest axis, dashes its spoke, emphasises its label, and shows one tooltip row per series. `fillOpacity={0}` gives outline-only polygons (better with 3+ series, where stacked translucent fills get muddy); `levels` sets the number of grid rings; `showDots={false}` drops the vertex dots.

Keep the axis count between 3 and about 8 — more spokes than that and the shape stops being readable. Values are scaled against the largest value across all series, so a radar chart reads as *relative* shape, not absolute magnitude.

Colors: charts default to the green ramp only (`--chart-green-1…6`, light → dark, `tokens/charts.css`); blue, orange and red ramps exist for cases where hue itself carries meaning. For 3+ genuinely categorical series, pass explicit `series[].color` and check with design — the kit's categorical chart-1…5 slots are explicitly unresolved.
