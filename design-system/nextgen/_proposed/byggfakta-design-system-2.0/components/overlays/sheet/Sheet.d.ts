import type { ReactNode } from 'react';

export interface SheetProps {
  open?: boolean;
  defaultOpen?: boolean;
  onOpenChange?: (open: boolean) => void;
  children?: ReactNode;
}

/** Compound: Sheet.Trigger (asChild supported), .Content (side="left"|"right"|"top"|"bottom", includes its own overlay + close button), .Header, .Footer, .Title, .Description, .Close. */
export function Sheet(props: SheetProps): any;
