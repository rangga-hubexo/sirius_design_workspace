import type { ReactNode } from 'react';

export interface ScrollAreaProps {
  children?: ReactNode;
  className?: string;
  style?: React.CSSProperties;
}

/** Give it an explicit height (or a flex/grid context that constrains it) — it's a plain overflow:auto container with a themed thin scrollbar, not a fixed-size box on its own. Divergence: the source uses a custom Radix thumb; this is a styled native scrollbar (same visual weight, real OS scroll behavior). */
export function ScrollArea(props: ScrollAreaProps): any;
