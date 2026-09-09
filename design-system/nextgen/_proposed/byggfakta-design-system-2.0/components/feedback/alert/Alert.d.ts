import type { ReactNode, HTMLAttributes } from 'react';

export interface AlertProps extends HTMLAttributes<HTMLDivElement> {
  variant?: 'default' | 'error' | 'info' | 'warning';
  rounded?: 'lg' | 'none';
  /** Rendered before the title/description, e.g. <i data-lucide="triangle-alert"/>. */
  icon?: ReactNode;
  children?: ReactNode;
}

/** Compound: Alert.Title, Alert.Description. */
export function Alert(props: AlertProps): any;
