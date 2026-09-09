import type { ReactNode } from 'react';

export interface ContextMenuProps {
  children?: ReactNode;
}

/**
 * Right-click menu. Compound: ContextMenu.Trigger (wraps the area that responds to right-click, disabled?),
 * .Content (positions at the cursor), .Item (inset, variant="destructive"), .CheckboxItem,
 * .RadioGroup + .RadioItem, .Label, .Separator, .Group, .Shortcut, .Sub + .SubTrigger + .SubContent.
 * Same visual language as DropdownMenu; distinct component because it opens from a right-click point, not a trigger element's edge.
 */
export function ContextMenu(props: ContextMenuProps): any;
