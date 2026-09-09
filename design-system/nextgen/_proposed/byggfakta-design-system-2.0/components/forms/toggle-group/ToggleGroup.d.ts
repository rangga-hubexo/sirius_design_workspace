import type { ReactNode } from 'react';

export interface ToggleGroupProps {
  type?: 'single' | 'multiple';
  value?: string | string[];
  defaultValue?: string | string[];
  onValueChange?: (value: any) => void;
  children?: ReactNode;
  className?: string;
}

/** Compound: ToggleGroup.Item(value, disabled). Joined pill row of buttons — `single` behaves like a segmented control (re-clicking the active item deselects), `multiple` is independent toggles. Compare Toggle, which is single-select only with a sliding indicator. */
export function ToggleGroup(props: ToggleGroupProps): any;
