import type { ReactNode } from 'react';

export interface BreadcrumbProps {
  children?: ReactNode;
}

/** Compound: Breadcrumb.List (ol), .Item (li), .Link (a), .Page (current, non-link), .Separator (chevron by default), .Ellipsis. */
export function Breadcrumb(props: BreadcrumbProps): any;
