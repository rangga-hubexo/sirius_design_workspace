import type { ReactNode } from 'react';

export interface CollapsibleProps {
  open?: boolean;
  defaultOpen?: boolean;
  onOpenChange?: (open: boolean) => void;
  disabled?: boolean;
  children?: ReactNode;
  className?: string;
}

/** Compound: Collapsible.Trigger (asChild supported), .Content. The single-item primitive behind Accordion. */
export function Collapsible(props: CollapsibleProps): any;
