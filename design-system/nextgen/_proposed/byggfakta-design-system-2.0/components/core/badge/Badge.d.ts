import type { ReactNode, HTMLAttributes } from 'react';

export interface BadgeProps extends HTMLAttributes<HTMLSpanElement> {
  variant?: 'default' | 'secondary' | 'destructive' | 'outline' | 'information' | 'warning' | 'active' | 'whiteBg';
  children?: ReactNode;
}

export function Badge(props: BadgeProps): any;
