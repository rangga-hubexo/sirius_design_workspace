import type { CSSProperties } from 'react';

export interface AreaChartSeries {
  key: string;
  label: string;
  /** CSS color (e.g. a `var(--chart-*)` token). Defaults to the settled sequential ramp in series order. */
  color?: string;
}

export interface AreaChartProps {
  /** One object per point on the x-axis; each series' `key` is read off it. */
  data: Record<string, any>[];
  /** Key on each data object used as the x-axis category label. */
  index: string;
  series: AreaChartSeries[];
  /** Pixel height of the plot. Width fills the container. @default 280 */
  height?: number;
  /** Stack series cumulatively instead of overlaying them. @default false */
  stacked?: boolean;
  /** Smooth ("natural") curve vs straight line segments; applies to stacked layers too. @default true */
  curved?: boolean;
  showGrid?: boolean;
  showLegend?: boolean;
  showXAxis?: boolean;
  showYAxis?: boolean;
  /** Width reserved for y-axis value labels when `showYAxis`. Widen it for long formatted values (e.g. "1 250 mdr"). @default 40 */
  axisWidth?: number;
  /** Fill areas with a top-to-bottom fade instead of a flat tint. @default true */
  gradient?: boolean;
  valueFormatter?: (value: number) => string;
  className?: string;
  style?: CSSProperties;
}

/** Hand-drawn SVG area chart (no chart runtime dependency) with hover tooltip, dashed gridlines and a legend — the shadcn/Recharts area-chart pattern rebuilt on this system's own tokens. Colors default to the settled sequential ramps (`--chart-green-*`, `--chart-blue-*`); pass explicit `series[].color` for anything beyond 2 series and confirm with design first, per the unresolved categorical palette in tokens/charts.css. */
export function AreaChart(props: AreaChartProps): any;
