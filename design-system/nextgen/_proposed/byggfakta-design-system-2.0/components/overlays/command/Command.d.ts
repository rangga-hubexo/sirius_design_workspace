import type { ReactNode } from 'react';

export interface CommandProps {
  children?: ReactNode;
  className?: string;
}

export interface CommandItemProps {
  value?: string;
  onSelect?: (value: string) => void;
  children?: ReactNode;
}

/**
 * Compound: Command.Input (live-filters by substring match against each Item's value/text), .List, .Empty (shows only when zero items match),
 * .Group (heading), .Item, .Separator, .Shortcut, .Dialog (wraps Command in a centered Dialog — a ⌘K command palette).
 */
export function Command(props: CommandProps): any;
