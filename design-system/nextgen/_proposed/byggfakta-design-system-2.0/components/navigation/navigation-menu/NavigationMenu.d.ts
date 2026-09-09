import type { ReactNode } from 'react';

export interface NavigationMenuProps {
  children?: ReactNode;
}

/**
 * Compound: NavigationMenu.List > .Item > .Trigger + .Content (a panel of .Link/.LinkDescription),
 * or a plain .Link with `topLevel` for an item with no dropdown. Only one item's panel open at a time.
 */
export function NavigationMenu(props: NavigationMenuProps): any;
