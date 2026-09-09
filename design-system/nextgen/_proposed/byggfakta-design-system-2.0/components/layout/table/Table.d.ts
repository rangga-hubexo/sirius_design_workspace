import type { ReactNode, HTMLAttributes, TdHTMLAttributes, ThHTMLAttributes } from 'react';

export interface TableSort { key: string; dir: 'asc' | 'desc' }
export interface TableEmpty { title: string; description: string; action?: ReactNode }

export interface TableProps extends HTMLAttributes<HTMLTableElement> {
  /** Minimum row height: 48 / 64 / 96px. Entity rows are 80px regardless. */
  size?: 'default' | 'md' | 'lg';
  /** Pin the header row while the page scrolls (mirrored header in its own sticky layer). Default true. */
  stickyHeader?: boolean;
  /** Pin the first cell of every row at left:0 during horizontal scroll. Default true. */
  stickyFirstColumn?: boolean;
  /** 48px --background → transparent edge fades while horizontally scrollable. Default true. */
  fade?: boolean;
  /** Adds a 40px Checkbox column before the first cell plus select-all in the header. */
  selectable?: boolean;
  /** Controlled selection — rows identified by Table.Row rowId. */
  selected?: string[];
  onSelectionChange?: (ids: string[]) => void;
  /** Initial uncontrolled sort. */
  defaultSort?: TableSort;
  /** Notification only; sorting state stays internal. null when the cycle reaches "off". */
  onSortChange?: (sort: TableSort | null) => void;
  /** Five Skeleton rows under the real header, shaped by the header (Table.Head entity). */
  loading?: boolean;
  /** ContentEmptyState under the header when the body has no rows and not loading. */
  empty?: TableEmpty;
  /** Override the measured offset (px from the top of the scroll container) the pinned header sits under. Default: measured from the nearest sticky page header. */
  stickyTop?: number;
  children?: ReactNode;
}

export interface TableRowProps extends HTMLAttributes<HTMLTableRowElement> {
  /** Identity for selection. */
  rowId?: string;
  /** Whole row navigates on click; inner links and checkboxes keep working. Put the real link in the row (Table.EntityCell href). */
  href?: string;
  /** Row background --active. */
  isNew?: boolean;
}

export interface TableHeadProps extends ThHTMLAttributes<HTMLTableCellElement> {
  /** Makes the column sortable (asc → desc → off). Body rows sort by the same-index cell. */
  sortKey?: string;
  /** right for numeric columns. */
  align?: 'left' | 'right';
  /** The column holds Table.EntityCell — shapes the loading skeleton. */
  entity?: boolean;
}

export interface TableCellProps extends TdHTMLAttributes<HTMLTableCellElement> {
  /** Used by the uncontrolled sort; falls back to the cell's text. */
  sortValue?: number | string | Date | null;
  align?: 'left' | 'right';
}

export interface TableEntityCellProps extends TdHTMLAttributes<HTMLTableCellElement> {
  /** Lucide name ("hotel"), BUG-* category code, image URL or node. Omit for companies. */
  icon?: string | ReactNode;
  title: string;
  subtitle?: string;
  href?: string;
  /** Rendered as Badge after the title. */
  badge?: string;
  /** Defaults to title. */
  sortValue?: number | string | Date | null;
}

/** Compound: Table.Header/.Body/.Footer, .Row (rowId, href, isNew), .Head (sortKey, align, entity), .Cell (sortValue, align), .EntityCell (icon, title, subtitle, href, badge), .Caption. Owns sorting, sticky header, sticky first column, edge fades, selection, loading and empty — never paging or the display-columns menu. */
export function Table(props: TableProps): any;
