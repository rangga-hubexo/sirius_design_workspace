import type { ReactNode, MouseEvent } from 'react';

export interface AlertDialogProps {
  open?: boolean;
  defaultOpen?: boolean;
  onOpenChange?: (open: boolean) => void;
  children?: ReactNode;
}

export interface AlertDialogActionProps {
  variant?: 'default' | 'destructive';
  onClick?: (e: MouseEvent) => void;
  children?: ReactNode;
}

/**
 * Built on Dialog, with no close button and no overlay-click dismiss (must resolve via Action or Cancel — the point of "alert").
 * Compound: AlertDialog.Trigger, .Content, .Header, .Footer, .Title, .Description, .Action (confirms, does NOT auto-close — call your close handler inside onClick), .Cancel (always closes).
 */
export function AlertDialog(props: AlertDialogProps): any;
