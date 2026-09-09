import type { ReactNode } from 'react';

export interface ContentEmptyStateProps {
  title: string;
  description: string;
  align?: 'center' | 'left';
  children?: ReactNode;
  className?: string;
}

/** No icon (compare ContentErrorState, which always shows one) — for "nothing here yet", not "something went wrong". */
export function ContentEmptyState(props: ContentEmptyStateProps): any;
