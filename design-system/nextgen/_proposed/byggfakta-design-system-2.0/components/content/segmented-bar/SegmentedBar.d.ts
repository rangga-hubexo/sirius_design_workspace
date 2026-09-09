import type { ReactNode } from 'react';

export interface SegmentedBarSegment {
  id: string;
  label: string;
  value: number;
  /** Renders the segment as scrolling 45° stripes — the "in progress" state. Paused on hover, disabled under prefers-reduced-motion. */
  animated?: boolean;
  /** Override the palette fill for this segment. */
  color?: string;
}

export interface SegmentedBarProps {
  segments: SegmentedBarSegment[];
  formatValue?: (value: number, segment: SegmentedBarSegment) => ReactNode;
  hideLegend?: boolean;
  /** Hide the floating value badges over the bar. */
  hideValues?: boolean;
  className?: string;
}

/** Phase bar: separate 12px pills with a 3px gap, widths proportional to value, values shown as floating badges centred over each segment. Hovering the bar dims every segment except the one under the cursor. Fixed 4-step green palette (categorical chart colors are unresolved in this system's tokens). */
export function SegmentedBar(props: SegmentedBarProps): any;
