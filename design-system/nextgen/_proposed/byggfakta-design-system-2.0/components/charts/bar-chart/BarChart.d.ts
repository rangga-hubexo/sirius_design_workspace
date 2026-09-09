import type { CSSProperties } from 'react';

export interface BarChartSeries {
  key: string;
  label: string;
  /** CSS color (e.g. a `var(--chart-*)` token). Defaults to the settled sequential ramp in series order. */
  color?: string;
}

export interface BarChartProps {
  /** One object per category on the x-axis; each series' `key` is read off it. */
  data: Record<string, any>[];
  /** Key on each data object used as the x-axis category label. */
  index: string;
  series: BarChartSeries[];
  /** `vertical` = columns rising from the bottom axis; `horizontal` = bars running right from a labelled left axis (long category names). @default "vertical" */
  layout?: 'vertical' | 'horizontal';
  /** Pixel height of the plot. Width fills the container. For `horizontal`, size this by category count (~32px each). @default 280 */
  height?: number;
  /** Stack series cumulatively per category instead of grouping bars side by side. @default false */
  stacked?: boolean;
  /** Corner radius on each bar's end (top edge when vertical, right edge when horizontal; last segment only when stacked). @default 4 */
  barRadius?: number;
  /** Width reserved for category labels in `horizontal` layout. @default 120 */
  labelWidth?: number;
  showGrid?: boolean;
  showLegend?: boolean;
  showXAxis?: boolean;
  showYAxis?: boolean;
  /** Width reserved for y-axis value labels when `showYAxis`. Widen it for long formatted values (e.g. "1 250 mdr"). @default 40 */
  axisWidth?: number;
  valueFormatter?: (value: number) => string;
  className?: string;
  style?: CSSProperties;
}

/** Hand-drawn SVG bar chart (no chart runtime dependency) with a hover band highlight + tooltip, dashed gridlines and a legend (shown for 2+ series) — the shadcn/Recharts bar-chart pattern rebuilt on this system's own tokens. Supports vertical columns and horizontal bars, grouped or stacked. Colors default to the settled sequential ramps (`--chart-green-*`, `--chart-blue-*`); pass explicit `series[].color` for anything beyond 2 series and confirm with design first, per the unresolved categorical palette in tokens/charts.css. */
export function BarChart(props: BarChartProps): any;
