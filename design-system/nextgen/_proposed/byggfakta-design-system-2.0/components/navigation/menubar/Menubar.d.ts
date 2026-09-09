import type { ReactNode } from 'react';

export interface MenubarProps {
  children?: ReactNode;
}

/**
 * Desktop-style app menu bar. Only one Menubar.Menu is open at a time; hovering another
 * open trigger switches directly to it (native menubar behavior).
 * Compound: Menubar.Menu (value?) wraps .Trigger + .Content per menu.
 * .Item (inset, variant="destructive"), .CheckboxItem, .RadioGroup + .RadioItem,
 * .Label, .Separator, .Group, .Shortcut, .Sub + .SubTrigger + .SubContent.
 */
export function Menubar(props: MenubarProps): any;
