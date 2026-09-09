import type { ReactNode } from 'react';

export interface TooltipProviderProps {
  /** Ms before a tooltip opens on hover. Default 200. */
  delayDuration?: number;
  /** Ms after one closes during which the next opens instantly. Default 300. */
  skipDelayDuration?: number;
  children?: ReactNode;
}

export interface TooltipProps {
  defaultOpen?: boolean;
  /** Overrides the provider's delay for this one tooltip. */
  delayDuration?: number;
  /** Never opens — for a trigger whose label is already visible. */
  disabled?: boolean;
  children?: ReactNode;
}

export interface TooltipContentProps {
  side?: 'top' | 'bottom' | 'left' | 'right';
  /** Text alignment inside the bubble. Default 'center'. */
  align?: 'center' | 'left' | 'right';
  children?: ReactNode;
}

/**
 * Compound: Tooltip.Provider (shared open delay across a group), .Trigger (asChild, opens on
 * hover and :focus-visible), .Content (four sides, own arrow, flips at the viewport edge).
 * Content is portalled to <body> and positioned from the trigger's rect, so clipping
 * ancestors (`overflow:hidden`) can't cut it off. Closes on Escape and pointerdown.
 */
export function Tooltip(props: TooltipProps): any;
