import type { ReactNode } from 'react';

export interface ContentErrorStateProps {
  title: string;
  description: string;
  align?: 'center' | 'left';
  showIcon?: boolean;
  children?: ReactNode;
  className?: string;
}

/** Always shows a warning-triangle icon by default (set showIcon={false} to drop it) — the visual cue that distinguishes it from ContentEmptyState. */
export function ContentErrorState(props: ContentErrorStateProps): any;
