import type { ReactNode, ButtonHTMLAttributes } from 'react';

export interface ButtonProps extends Omit<ButtonHTMLAttributes<HTMLButtonElement>, 'children'> {
  /** `select` is an undocumented-in-Figma variant that ships in code — a bordered toggle button with a `data-selected` state. `nude` strips size and padding — a bare inline reset for wrapping arbitrary content. */
  variant?: 'default' | 'destructive' | 'secondary' | 'ghost' | 'link' | 'select' | 'nude';
  /** default: 36px tall. sm: 32px. icon: 36×36 square, no label. */
  size?: 'default' | 'sm' | 'icon';
  /** Shows a spinner in place of the icon and no-ops the click handler. */
  loading?: boolean;
  /** Only meaningful with variant="select" — shows the mint selected fill. */
  isSelected?: boolean;
  /** Rendered before the label, e.g. <i data-lucide="plus"/>. Hidden while loading. */
  icon?: ReactNode;
  children?: ReactNode;
}

export function Button(props: ButtonProps): any;
