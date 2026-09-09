import type { ReactNode } from 'react';

export interface RadioGroupProps {
  value?: string;
  defaultValue?: string;
  onValueChange?: (value: string) => void;
  disabled?: boolean;
  children?: ReactNode;
  className?: string;
}

export interface RadioGroupItemProps {
  value: string;
  disabled?: boolean;
  className?: string;
}

/** Compound: `RadioGroup.Item` renders each radio dot. */
export function RadioGroup(props: RadioGroupProps): any;
