import type { CSSProperties } from 'react';

export interface LineChartSeries {
  key: string;
  label: string;
  /** CSS color (e.g. a `var(--chart-*)` token). Defaults to the settled sequential ramp in series order. */
  color?: string;
}

export interface LineChartProps {
  /** One object per point on the x-axis; each series' `key` is read off it. */
  data: Record<string, any>[];
  /** Key on each data object used as the x-axis category label. */
  index: string;
  series: LineChartSeries[];
  /** Pixel height of the plot. Width fills the container. @default 280 */
  height?: number;
  /** Smooth ("natural") curve vs straight line segments. @default true */
  curved?: boolean;
  /** Always show a dot at every point, not just on hover. @default false */
  showDots?: boolean;
  showGrid?: boolean;
  showLegend?: boolean;
  showXAxis?: boolean;
  showYAxis?: boolean;
  /** Width reserved for y-axis value labels when `showYAxis`. Widen it for long formatted values (e.g. "1 250 mdr"). @default 40 */
  axisWidth?: number;
  strokeWidth?: number;
  valueFormatter?: (value: number) => string;
  className?: string;
  style?: CSSProperties;
}

/** Hand-drawn SVG line chart (no chart runtime dependency) with hover tooltip + guide line, dashed gridlines and a legend — the shadcn/Recharts line-chart pattern rebuilt on this system's own tokens. Y-axis auto-scales to the data's min/max (not pinned to zero), unlike AreaChart/BarChart. Colors default to the settled sequential ramps (`--chart-green-*`, `--chart-blue-*`); pass explicit `series[].color` for anything beyond 2 series and confirm with design first, per the unresolved categorical palette in tokens/charts.css. */
export function LineChart(props: LineChartProps): any;
