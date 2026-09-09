import type { ReactNode } from 'react';

export interface ToggleProps {
  value: string;
  onValueChange: (value: string) => void;
  children?: ReactNode;
  className?: string;
}

/** Sibling export `ToggleItem` renders each segment (value, children, disabled). */
export function Toggle(props: ToggleProps): any;
