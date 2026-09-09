import type { ReactNode } from 'react';

export interface DialogProps {
  open?: boolean;
  defaultOpen?: boolean;
  onOpenChange?: (open: boolean) => void;
  children?: ReactNode;
}

/** Compound: Dialog.Trigger (asChild), .Content (showCloseButton, centered + scrim, own overlay), .Header, .Footer, .Title, .Description, .Close. */
export function Dialog(props: DialogProps): any;
