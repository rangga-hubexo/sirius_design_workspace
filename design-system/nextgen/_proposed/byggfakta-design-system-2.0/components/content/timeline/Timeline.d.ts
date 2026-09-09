import type { ReactNode } from 'react';

export interface TimelineItemData {
  id: string;
  title: ReactNode;
  description?: ReactNode;
  active?: boolean;
  variant?: 'default' | 'secondary' | 'information' | 'destructive' | 'refused' | 'disabled';
}

export interface TimelineProps {
  items?: TimelineItemData[];
  variant?: 'default' | 'secondary' | 'information' | 'destructive' | 'refused' | 'disabled';
  children?: ReactNode;
  className?: string;
}

/**
 * Data-driven (`items`) or manual (`children` of Timeline.Item, each with .Rail + .Content > .Title/.Description) API.
 * In manual mode, pass `last` on the final Timeline.Item so its connector line is hidden.
 */
export function Timeline(props: TimelineProps): any;
