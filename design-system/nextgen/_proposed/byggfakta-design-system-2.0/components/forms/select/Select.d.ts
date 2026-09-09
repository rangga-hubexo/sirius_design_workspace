import type { ReactNode } from 'react';

export interface SelectProps {
  value?: string;
  defaultValue?: string;
  defaultOpen?: boolean;
  onValueChange?: (value: string) => void;
  disabled?: boolean;
  children?: ReactNode;
}

/** Compound: Select.Trigger, .Value, .Content, .Group, .Label, .Item — mirrors the shadcn Select API. */
export function Select(props: SelectProps): any;
