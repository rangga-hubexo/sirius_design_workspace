import type { CSSProperties } from 'react';

export interface RadialChartDatum {
  key?: string;
  label: string;
  value: number;
  /** CSS color (e.g. a `var(--chart-*)` token). Defaults to the settled sequential ramp in order. */
  color?: string;
}

export interface RadialChartProps {
  data: RadialChartDatum[];
  /** `concentric` = one ring per datum (progress rings); `stacked` = one ring, segments laid end to end. @default "concentric" */
  variant?: 'concentric' | 'stacked';
  /** Value that fills a full arc. Defaults to the sum (stacked) or the largest value (concentric). Pass 100 for percentages. */
  maxValue?: number;
  /** Diameter in px. @default 260 */
  size?: number;
  /** Arc start in degrees, clockwise from 12 o'clock. @default 0 */
  startAngle?: number;
  /** Arc end in degrees. Use e.g. -90 → 90 for a half-circle gauge. @default 360 */
  endAngle?: number;
  /** Ring thickness in px. @default 18 */
  barWidth?: number;
  /** Gap between concentric rings in px. @default 6 */
  barGap?: number;
  /** Round arc caps. @default true */
  rounded?: boolean;
  /** Draw the unfilled `--muted` track behind each ring. @default true */
  showTrack?: boolean;
  /** Center label: `true` shows the total (stacked) or first value (concentric), a string/number overrides it, `false` hides it. */
  showLabel?: boolean | string | number;
  /** Caption under the center value. @default "Total" */
  labelCaption?: string;
  showLegend?: boolean;
  showTooltip?: boolean;
  valueFormatter?: (value: number) => string;
  className?: string;
  style?: CSSProperties;
}

/** Hand-drawn SVG radial (arc) chart (no chart runtime dependency) — concentric progress rings or one stacked ring, `--muted` track, hover highlight + tooltip, center label and legend. Supports partial arcs for half-circle gauges. The shadcn/Recharts radial-chart pattern rebuilt on this system's own tokens. Colors default to the settled sequential ramps (`--chart-green-*`, `--chart-blue-*`); pass explicit `data[].color` beyond 2 series and confirm with design first, per the unresolved categorical palette in tokens/charts.css. */
export function RadialChart(props: RadialChartProps): any;
