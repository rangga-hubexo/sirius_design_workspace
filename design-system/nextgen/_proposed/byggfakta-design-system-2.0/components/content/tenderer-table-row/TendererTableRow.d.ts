import type { ReactNode, HTMLAttributes } from 'react';

export interface TendererTableRowProps extends HTMLAttributes<HTMLTableRowElement> {
  companyName: string;
  logoUrl?: string;
  /** Avatar fallback when the logo is missing or fails, e.g. two-letter initials. */
  logoFallback?: ReactNode;
  /** Optional status badge under the company name, e.g. "Tender received". */
  statusLabel?: string;
  statusVariant?: 'default' | 'secondary' | 'destructive' | 'outline' | 'information' | 'warning' | 'active' | 'whiteBg';
  contactName?: string;
  budgetLabel?: string;
  /** Right-aligned action. With `actionHref` it renders as an arrow link; without, as plain muted waiting text. */
  actionLabel?: string;
  actionHref?: string;
  /** Render the trailing delete cell even when this row has no `deleteAction`, so columns align across rows. */
  showDeleteColumn?: boolean;
  /** Delete control (e.g. a ghost icon Button); rendered right-aligned in the last cell. */
  deleteAction?: ReactNode;
}

/** One tenderer in a procurement's invite table. Place inside Table.Body of a Table (size "lg"). */
export function TendererTableRow(props: TendererTableRowProps): any;
