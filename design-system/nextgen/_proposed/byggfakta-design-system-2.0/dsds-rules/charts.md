<!-- BEGIN dsds:generated — built from dsds/. Do not edit by hand. -->

# Design system rules — charts

Generated from the DSDS documents in `nextgen-monorepo/packages/ui/dsds/`.
Read a component's section before building with it. Cross-cutting rules —
colour, type, spacing, motion, iconography, content — are in `CLAUDE.md`,
which is always loaded.

---

### AreaChart

Area chart for trend data — leads over time, projects by month. Hand-drawn SVG with a hover guide line and tooltip, dashed gridlines and a legend.

| Prop | Values | Default | Required |
|---|---|---|---|
| `data` | `array` | — | **yes** |
| `index` | `string` | — | **yes** |
| `series` | `array` | — | **yes** |
| `height` | `number` | `280` | no |
| `axisWidth` | `number` | `40` | no |
| `valueFormatter` | `function` | — | no |
| `showGrid` | `boolean` | `true` | no |
| `showLegend` | `boolean` | `true` | no |
| `showXAxis` | `boolean` | `true` | no |
| `showYAxis` | `boolean` | `true` | no |
| `stacked` | `boolean` | `false` | no |
| `curved` | `boolean` | `true` | no |
| `gradient` | `boolean` | `true` | no |

**Rules**

- **MUST NOT** Never combine stacked with curved.
  - Instead: stacked layers render as straight segments.
  - _Why:_ Smoothing a stack's edges independently can make them cross.
- **MUST NOT** Never bind a --brand-* colour in a chart.
  - Instead: use --chart-green-*, --chart-blue-*, --chart-orange-* or --chart-red-*.
- **MUST NOT** Never pick more than two series colours without an explicit design decision.
  - _Why:_ The categorical palette slots are recorded as unresolved in tokens/charts.css.
- **MUST NOT** Never introduce a charting library.
  - Instead: the authoritative charts are plain SVG with no runtime dependency.
- **MUST** Always pair a chart with a text alternative.

**Do not use AreaChart when:**

- Comparing discrete categories rather than a continuum. → use `bar-chart`. An area implies continuity between points. Discrete categories have none.
- Reading precise values rather than shape. → use `line-chart`. A line chart scales to the data's own min and max rather than pinning to zero, so differences are legible.

**AreaChart emission checklist**

- [ ] At most two series unless colours were agreed with design.
- [ ] Stacked layers are not curved.
- [ ] A text alternative accompanies the figure.

**Drift — `packages/ui` differs:**

- The authoritative implementation is hand-drawn SVG with no chart runtime at all. The downstream ships `recharts@3.8.0` and wraps it in packages/ui/src/components/chart, so the two have entirely different prop surfaces and rendering models.
- This is the largest structural divergence in the system. Anything written against the authoritative chart API will not compile downstream, and vice versa.
- Separately, tokens/charts.css closes with the comment "Charts are built with amCharts" — which contradicts readme.md and all six chart type definitions, both of which state the system ships no chart runtime. One of the two is stale; the comment is the more likely candidate.

---

### BarChart

Bar chart for comparing categories — leads by month, projects by segment. Vertical columns or horizontal bars, grouped or stacked, with a hover band highlight and tooltip.

| Prop | Values | Default | Required |
|---|---|---|---|
| `data` | `array` | — | **yes** |
| `index` | `string` | — | **yes** |
| `series` | `array` | — | **yes** |
| `height` | `number` | `280` | no |
| `axisWidth` | `number` | `40` | no |
| `valueFormatter` | `function` | — | no |
| `showGrid` | `boolean` | `true` | no |
| `showLegend` | `boolean` | `true` | no |
| `showXAxis` | `boolean` | `true` | no |
| `showYAxis` | `boolean` | `true` | no |
| `layout` | `vertical` \| `horizontal` | `"vertical"` | no |
| `stacked` | `boolean` | `false` | no |
| `barRadius` | `number` | `4` | no |
| `labelWidth` | `number` | `120` | no |

**Rules**

- **MUST NOT** Never use a horizontal BarChart without sizing height by category count.
  - Instead: about 32px per category.
- **MUST NOT** Never truncate the value axis on a bar chart.
- **MUST NOT** Never bind a --brand-* colour in a chart.
  - Instead: use --chart-green-*, --chart-blue-*, --chart-orange-* or --chart-red-*.
- **MUST NOT** Never pick more than two series colours without an explicit design decision.
  - _Why:_ The categorical palette slots are recorded as unresolved in tokens/charts.css.
- **MUST NOT** Never introduce a charting library.
  - Instead: the authoritative charts are plain SVG with no runtime dependency.
- **MUST** Always pair a chart with a text alternative.

**Do not use BarChart when:**

- A continuous trend over time. → use `line-chart`. Bars imply discrete comparison. A trend reads better as a continuous line.
- Share of a single total. → use `pie-chart`. Part-of-whole is what the donut is for; a bar chart makes the reader sum the bars themselves.

**BarChart emission checklist**

- [ ] Value axis starts at zero.
- [ ] Horizontal layout sizes height and labelWidth for the data.
- [ ] A text alternative accompanies the figure.

**Drift — `packages/ui` differs:**

- The authoritative implementation is hand-drawn SVG with no chart runtime at all. The downstream ships `recharts@3.8.0` and wraps it in packages/ui/src/components/chart, so the two have entirely different prop surfaces and rendering models.
- This is the largest structural divergence in the system. Anything written against the authoritative chart API will not compile downstream, and vice versa.
- Separately, tokens/charts.css closes with the comment "Charts are built with amCharts" — which contradicts readme.md and all six chart type definitions, both of which state the system ships no chart runtime. One of the two is stale; the comment is the more likely candidate.

---

### LineChart

Line chart for trend comparison across series — conversion rate, win rate over time. Unlike AreaChart and BarChart the y-axis scales to the data's own min and max rather than pinning to zero.

| Prop | Values | Default | Required |
|---|---|---|---|
| `data` | `array` | — | **yes** |
| `index` | `string` | — | **yes** |
| `series` | `array` | — | **yes** |
| `height` | `number` | `280` | no |
| `axisWidth` | `number` | `40` | no |
| `valueFormatter` | `function` | — | no |
| `showGrid` | `boolean` | `true` | no |
| `showLegend` | `boolean` | `true` | no |
| `showXAxis` | `boolean` | `true` | no |
| `showYAxis` | `boolean` | `true` | no |
| `curved` | `boolean` | `true` | no |
| `showDots` | `boolean` | `false` | no |
| `strokeWidth` | `number` | — | no |

**Rules**

- **MUST NOT** Never present a LineChart as magnitude.
  - Instead: AreaChart or BarChart, both of which pin the axis to zero.
  - _Why:_ LineChart auto-scales to the data's own min and max.
- **MUST NOT** Never bind a --brand-* colour in a chart.
  - Instead: use --chart-green-*, --chart-blue-*, --chart-orange-* or --chart-red-*.
- **MUST NOT** Never pick more than two series colours without an explicit design decision.
  - _Why:_ The categorical palette slots are recorded as unresolved in tokens/charts.css.
- **MUST NOT** Never introduce a charting library.
  - Instead: the authoritative charts are plain SVG with no runtime dependency.
- **MUST** Always pair a chart with a text alternative.

**Do not use LineChart when:**

- Emphasising magnitude or volume. → use `area-chart`. The filled area reads as quantity, and its axis is pinned to zero so the fill is honest.
- Discrete categories with no order between them. → use `bar-chart`. A line between unordered categories implies a progression that does not exist.

**LineChart emission checklist**

- [ ] Caption notes the non-zero baseline.
- [ ] At most two series unless colours were agreed with design.
- [ ] A text alternative accompanies the figure.

**Drift — `packages/ui` differs:**

- The authoritative implementation is hand-drawn SVG with no chart runtime at all. The downstream ships `recharts@3.8.0` and wraps it in packages/ui/src/components/chart, so the two have entirely different prop surfaces and rendering models.
- This is the largest structural divergence in the system. Anything written against the authoritative chart API will not compile downstream, and vice versa.
- Separately, tokens/charts.css closes with the comment "Charts are built with amCharts" — which contradicts readme.md and all six chart type definitions, both of which state the system ships no chart runtime. One of the two is stale; the comment is the more likely candidate.

---

### PieChart

Pie or donut chart for share-of-total breakdowns — leads by source, projects by category. Donut mode shows a centre total that swaps to the hovered slice. The legend carries the numbers an axis would.

| Prop | Values | Default | Required |
|---|---|---|---|
| `data` | `array` | — | **yes** |
| `size` | `number` | `240` | no |
| `donut` | `boolean` | `true` | no |
| `innerRadiusRatio` | `number` | `0.62` | no |
| `showLabel` | `string` | — | no |
| `labelCaption` | `string` | `"Total"` | no |
| `showLegend` | `boolean` | `true` | no |
| `showTooltip` | `boolean` | `true` | no |
| `valueFormatter` | `function` | — | no |

**Rules**

- **MUST NOT** Never render more than about six slices.
  - Instead: group the tail into an Other slice, or use a bar chart.
- **MUST NOT** Never hide the legend on a pie chart.
  - _Why:_ The legend carries the values that a bar or line chart's axis would.
- **MUST NOT** Never bind a --brand-* colour in a chart.
  - Instead: use the --chart-* ramps.
- **MUST NOT** Never pick more than two series colours without an explicit design decision.
  - _Why:_ The categorical palette slots are recorded as unresolved in tokens/charts.css.
- **MUST NOT** Never introduce a charting library.
  - Instead: the authoritative charts are plain SVG with no runtime dependency.
- **MUST** Always pair a chart with a text alternative.

**Do not use PieChart when:**

- Comparing values that are not parts of one whole. → use `bar-chart`. A pie asserts that the slices sum to something meaningful. If they do not, the shape lies.
- More than about six slices. → use `bar-chart`. Thin slices become unreadable and unlabellable, and the colour ramp runs out at six steps.
- Change over time. → use `area-chart`. A pie has no time axis; two pies side by side make the reader do the differencing.

**PieChart emission checklist**

- [ ] Six slices or fewer.
- [ ] Legend is shown.
- [ ] At most two series colours unless agreed with design.
- [ ] Only --chart-* tokens are bound.
- [ ] A text alternative accompanies the figure.

**Drift — `packages/ui` differs:**

- The authoritative implementation is hand-drawn SVG with no chart runtime at all. The downstream ships `recharts@3.8.0` and wraps it in packages/ui/src/components/chart, so the two have entirely different prop surfaces and rendering models.
- This is the largest structural divergence in the system. Anything written against the authoritative chart API will not compile downstream, and vice versa.
- Separately, tokens/charts.css closes with the comment "Charts are built with amCharts" — which contradicts readme.md and all six chart type definitions, both of which state the system ships no chart runtime. One of the two is stale; the comment is the more likely candidate.

---

### RadarChart

Radar chart for comparing a few entities across the same handful of dimensions — supplier scorecards, project fit across criteria. Values scale against the largest value across all series, so it reads as relative shape rather than absolute magnitude.

| Prop | Values | Default | Required |
|---|---|---|---|
| `data` | `array` | — | **yes** |
| `index` | `string` | — | **yes** |
| `series` | `array` | — | **yes** |
| `size` | `number` | `300` | no |
| `levels` | `number` | `4` | no |
| `fillOpacity` | `number` | `0.2` | no |
| `showDots` | `boolean` | `true` | no |
| `showGrid` | `boolean` | `true` | no |
| `showLegend` | `boolean` | `true` | no |
| `valueFormatter` | `function` | — | no |

**Rules**

- **MUST NOT** Never render a RadarChart with fewer than three or more than about eight axes.
- **MUST NOT** Never mix units across spokes.
  - Instead: one shared scale, or a bar chart per unit.
- **MUST NOT** Never present a radar chart as absolute magnitude.
  - _Why:_ Values are scaled against the largest value across all series.
- **MUST NOT** Never bind a --brand-* colour in a chart.
  - Instead: use the --chart-* ramps.
- **MUST NOT** Never pick more than two series colours without an explicit design decision.
  - _Why:_ The categorical palette slots are recorded as unresolved in tokens/charts.css.
- **MUST NOT** Never introduce a charting library.
  - Instead: the authoritative charts are plain SVG with no runtime dependency.
- **MUST** Always pair a chart with a text alternative.

**Do not use RadarChart when:**

- Reading precise values. → use `bar-chart`. Radar encodes value as distance from a centre along rotated axes, which nobody reads precisely. Bars are directly comparable.
- More than about eight axes. → use `bar-chart`. Past eight spokes the polygon stops being a readable shape.
- Dimensions measured in different units. → use `bar-chart`. All spokes share one scale. Mixing units makes the polygon's shape meaningless.

**RadarChart emission checklist**

- [ ] Three to eight axes.
- [ ] All spokes share one unit and scale.
- [ ] At most two series colours unless agreed with design.
- [ ] Only --chart-* tokens are bound.
- [ ] A text alternative accompanies the figure.

**Drift — `packages/ui` differs:**

- The authoritative implementation is hand-drawn SVG with no chart runtime at all. The downstream ships `recharts@3.8.0` and wraps it in packages/ui/src/components/chart, so the two have entirely different prop surfaces and rendering models.
- This is the largest structural divergence in the system. Anything written against the authoritative chart API will not compile downstream, and vice versa.
- Separately, tokens/charts.css closes with the comment "Charts are built with amCharts" — which contradicts readme.md and all six chart type definitions, both of which state the system ships no chart runtime. One of the two is stale; the comment is the more likely candidate.

---

### RadialChart

Radial arc chart for progress against a target and small part-of-whole readouts — win rate, pipeline coverage, tender completion. Concentric progress rings, or one stacked ring, with partial arcs available for half-circle gauges.

| Prop | Values | Default | Required |
|---|---|---|---|
| `data` | `array` | — | **yes** |
| `variant` | `concentric` \| `stacked` | `"concentric"` | no |
| `maxValue` | `number` | — | no |
| `size` | `number` | `260` | no |
| `startAngle` | `number` | `0` | no |
| `endAngle` | `number` | `360` | no |
| `barWidth` | `number` | `18` | no |
| `barGap` | `number` | `6` | no |
| `showTrack` | `boolean` | `true` | no |
| `showLabel` | `string` | — | no |
| `valueFormatter` | `function` | — | no |

**Rules**

- **MUST** Always pass maxValue for a percentage or a target-based ring.
  - _Why:_ Concentric rings otherwise scale against the largest value in the set.
- **MUST NOT** Never turn off showTrack on a progress ring.
  - Instead: keep the muted track so the remainder is visible.
- **MUST NOT** Never use concentric rings for precise comparison.
  - Instead: a bar chart.
- **MUST NOT** Never bind a --brand-* colour in a chart.
  - Instead: use the --chart-* ramps.
- **MUST NOT** Never pick more than two series colours without an explicit design decision.
  - _Why:_ The categorical palette slots are recorded as unresolved in tokens/charts.css.
- **MUST NOT** Never introduce a charting library.
  - Instead: the authoritative charts are plain SVG with no runtime dependency.
- **MUST** Always pair a chart with a text alternative.

**Do not use RadialChart when:**

- Comparing many values precisely. → use `bar-chart`. Concentric rings have different circumferences, so equal values draw unequal arc lengths. Bars do not have that problem.
- A trend over time. → use `line-chart`. A ring has no time axis.

**RadialChart emission checklist**

- [ ] maxValue is set for percentages and targets.
- [ ] showTrack is on.
- [ ] At most two series colours unless agreed with design.
- [ ] Only --chart-* tokens are bound.
- [ ] A text alternative accompanies the figure.

**Drift — `packages/ui` differs:**

- The authoritative implementation is hand-drawn SVG with no chart runtime at all. The downstream ships `recharts@3.8.0` and wraps it in packages/ui/src/components/chart, so the two have entirely different prop surfaces and rendering models.
- This is the largest structural divergence in the system. Anything written against the authoritative chart API will not compile downstream, and vice versa.
- Separately, tokens/charts.css closes with the comment "Charts are built with amCharts" — which contradicts readme.md and all six chart type definitions, both of which state the system ships no chart runtime. One of the two is stale; the comment is the more likely candidate.

---

<!-- END dsds:generated -->
