import type { ReactNode } from 'react';

export interface DrawerProps {
  open?: boolean;
  defaultOpen?: boolean;
  onOpenChange?: (open: boolean) => void;
  children?: ReactNode;
}

/** Compound: Drawer.Trigger (asChild), .Content (bottom sheet with a drag handle bar), .Header, .Footer, .Title, .Description, .Close. */
export function Drawer(props: DrawerProps): any;
