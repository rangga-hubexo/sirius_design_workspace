import type { CSSProperties } from 'react';

export interface RadarChartSeries {
  key: string;
  label: string;
  /** CSS color (e.g. a `var(--chart-*)` token). Defaults to the settled sequential ramp in series order. */
  color?: string;
}

export interface RadarChartProps {
  /** One object per axis (spoke); each series' `key` is read off it. */
  data: Record<string, any>[];
  /** Key on each data object used as the axis label. */
  index: string;
  series: RadarChartSeries[];
  /** Diameter in px (chart is square, with room reserved for axis labels). @default 300 */
  size?: number;
  /** Number of concentric grid rings. @default 4 */
  levels?: number;
  /** Fill opacity of each series' polygon. Use 0 for outline-only. @default 0.2 */
  fillOpacity?: number;
  showGrid?: boolean;
  showDots?: boolean;
  showLegend?: boolean;
  showTooltip?: boolean;
  strokeWidth?: number;
  valueFormatter?: (value: number) => string;
  className?: string;
  style?: CSSProperties;
}

/** Hand-drawn SVG radar chart (no chart runtime dependency) — polygon grid, one filled polygon per series, hover-nearest-axis highlight + tooltip, and a legend. The shadcn/Recharts radar-chart pattern rebuilt on this system's own tokens. Colors default to the settled sequential ramps (`--chart-green-*`, `--chart-blue-*`); pass explicit `series[].color` for anything beyond 2 series and confirm with design first, per the unresolved categorical palette in tokens/charts.css. */
export function RadarChart(props: RadarChartProps): any;
