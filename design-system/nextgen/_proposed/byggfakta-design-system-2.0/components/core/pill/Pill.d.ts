import type { ReactNode, ButtonHTMLAttributes } from 'react';

export interface PillProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: 'default' | 'secondary' | 'outline';
  children?: ReactNode;
}

export function Pill(props: PillProps): any;
