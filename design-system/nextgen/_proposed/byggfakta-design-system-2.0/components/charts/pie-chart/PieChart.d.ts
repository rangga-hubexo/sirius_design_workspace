import type { CSSProperties, ReactNode } from 'react';

export interface PieChartDatum {
  key?: string;
  label: string;
  value: number;
  /** CSS color (e.g. a `var(--chart-*)` token). Defaults to the settled sequential ramp in slice order. */
  color?: string;
}

export interface PieChartProps {
  data: PieChartDatum[];
  /** Diameter in px (chart is square). @default 240 */
  size?: number;
  /** Donut (ring) vs full pie. @default true */
  donut?: boolean;
  /** Inner radius as a fraction of the outer radius. Only applies when `donut`. @default 0.62 */
  innerRadiusRatio?: number;
  showLegend?: boolean;
  /** Center label in donut mode: `true` shows the formatted total, a string/number overrides it, `false` hides the label entirely. @default true when donut */
  showLabel?: boolean | string | number;
  /** Caption under the center value when nothing is hovered. @default "Total" */
  labelCaption?: string;
  showTooltip?: boolean;
  valueFormatter?: (value: number) => string;
  className?: string;
  style?: CSSProperties;
}

/** Hand-drawn SVG pie/donut chart (no chart runtime dependency) with hover slice highlight + tooltip, an optional donut center total, and a legend — the shadcn/Recharts pie-chart pattern rebuilt on this system's own tokens. Colors default to the settled sequential ramps (`--chart-green-*`, `--chart-blue-*`); pass explicit `data[].color` for anything beyond 2 slices and confirm with design first, per the unresolved categorical palette in tokens/charts.css. */
export function PieChart(props: PieChartProps): any;
