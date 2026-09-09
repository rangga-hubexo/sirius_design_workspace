import type { ReactNode } from 'react';

export interface PageHeaderFieldItem {
  label: string;
  value: ReactNode;
}

export interface PageHeaderProps {
  title: string;
  /** Sits under the title at the same 30px size, muted — location, not a tagline. */
  subtitle?: string;
  /** Icon node for the 64px category tile (JSX callers). */
  icon?: ReactNode;
  /** Lucide icon name for the tile (template/DC callers). */
  iconName?: string;
  /** Labeled facts row, 12/16 label over 16/24 value at 128px gaps. Four is the design's measure. Template callers use PageHeader.Fields as children instead. */
  fields?: PageHeaderFieldItem[];
  /** The mint bookmark. Set false on pages that can't be saved. */
  showSave?: boolean;
  saved?: boolean;
  onSave?: () => void;
  /** aria-label for the bookmark. Default 'Save project'. */
  saveLabel?: string;
  /** Extra controls left of the bookmark. */
  actions?: ReactNode;
  /** Appended below the fields row — e.g. the details-page Tabs. */
  children?: ReactNode;
  className?: string;
  style?: React.CSSProperties;
}

export interface PageHeaderFieldProps {
  label: string;
  value?: ReactNode;
  children?: ReactNode;
  className?: string;
  style?: React.CSSProperties;
}

export function PageHeader(props: PageHeaderProps): any;
export namespace PageHeader {
  export function Fields(props: { children?: ReactNode; className?: string; style?: React.CSSProperties }): any;
  export function Field(props: PageHeaderFieldProps): any;
}
