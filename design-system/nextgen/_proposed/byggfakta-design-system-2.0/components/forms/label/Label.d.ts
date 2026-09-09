import type { ReactNode, LabelHTMLAttributes } from 'react';

export interface LabelProps extends LabelHTMLAttributes<HTMLLabelElement> {
  size?: 'sm' | 'base';
  weight?: 'normal' | 'medium';
  disabled?: boolean;
  children?: ReactNode;
}

export function Label(props: LabelProps): any;
