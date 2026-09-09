import type { ReactNode, HTMLAttributes } from 'react';

export interface MetricRowProps extends HTMLAttributes<HTMLDivElement> {
  label?: ReactNode;
  /** Right-aligned count, e.g. "129 projects". */
  count?: ReactNode;
  /** 0–100. */
  value?: number;
  variant?: 'default' | 'secondary' | 'information';
  /** 1px rule below the row. Turn off on the last row of a stack. */
  divider?: boolean;
}

export function MetricRow(props: MetricRowProps): any;
