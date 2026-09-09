import type { ReactNode } from 'react';

export interface TabsProps {
  variant?: 'rounded' | 'underlined';
  value?: string;
  defaultValue?: string;
  onValueChange?: (value: string) => void;
  children?: ReactNode;
  className?: string;
}

export interface TabsListProps {
  /** rounded variant only — the track fill. */
  background?: 'light' | 'dark' | 'transparent';
  /** underlined variant only. hug (default) sizes each tab to its label; fill spreads them into equal columns. */
  width?: 'hug' | 'fill';
  children?: ReactNode;
  className?: string;
}

/**
 * Compound: Tabs.List, Tabs.Trigger, Tabs.Content.
 * One measured sliding marker per list (shared with Toggle), full WAI-ARIA tabs
 * keyboard support, and a visible focus ring.
 */
export function Tabs(props: TabsProps): any;
