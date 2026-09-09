import type { ReactNode } from 'react';

export interface PaginationProps {
  children?: ReactNode;
  className?: string;
}

/** Low-level building blocks (no built-in page-range logic): Pagination.Content (ul), .Item (li), .Link (isActive), .Previous, .Next, .Ellipsis. Compose the page-number logic in the consumer. */
export function Pagination(props: PaginationProps): any;
