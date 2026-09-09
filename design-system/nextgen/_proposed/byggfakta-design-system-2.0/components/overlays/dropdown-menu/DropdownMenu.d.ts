import type { ReactNode } from 'react';

export interface DropdownMenuProps {
  open?: boolean;
  defaultOpen?: boolean;
  onOpenChange?: (open: boolean) => void;
  children?: ReactNode;
}

/**
 * Compound: DropdownMenu.Trigger (asChild), .Content (align="start"|"end"), .Item (inset, variant="destructive", closes menu on click),
 * .CheckboxItem, .RadioGroup + .RadioItem, .Label, .Separator, .Group, .Shortcut,
 * .Sub + .SubTrigger + .SubContent (hover-opened submenu, flyout to the right).
 */
export function DropdownMenu(props: DropdownMenuProps): any;
