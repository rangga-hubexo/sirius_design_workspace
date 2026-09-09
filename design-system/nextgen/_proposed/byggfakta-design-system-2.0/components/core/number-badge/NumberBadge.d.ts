import type { ReactNode, HTMLAttributes } from 'react';

export interface NumberBadgeProps extends HTMLAttributes<HTMLSpanElement> {
  variant?: 'default' | 'secondary' | 'muted' | 'success' | 'active';
  children?: ReactNode;
}

export function NumberBadge(props: NumberBadgeProps): any;
