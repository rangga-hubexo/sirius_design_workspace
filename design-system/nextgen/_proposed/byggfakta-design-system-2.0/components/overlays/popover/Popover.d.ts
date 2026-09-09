import type { ReactNode } from 'react';

export interface PopoverProps {
  open?: boolean;
  defaultOpen?: boolean;
  onOpenChange?: (open: boolean) => void;
  children?: ReactNode;
}

/** Compound: Popover.Trigger (asChild), .Content (align="start"|"center"|"end"), .Anchor. Closes on outside click or Escape. */
export function Popover(props: PopoverProps): any;
