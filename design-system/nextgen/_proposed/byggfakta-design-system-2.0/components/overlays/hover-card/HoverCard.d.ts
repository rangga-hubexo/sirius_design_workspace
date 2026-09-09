import type { ReactNode } from 'react';

export interface HoverCardProps {
  openDelay?: number;
  closeDelay?: number;
  children?: ReactNode;
}

/** Compound: HoverCard.Trigger (asChild), .Content (align="start"|"center"|"end"). A richer, delayed-hover Popover — for a preview card (a linked project, a user profile), not a one-line label (use Tooltip for that). */
export function HoverCard(props: HoverCardProps): any;
