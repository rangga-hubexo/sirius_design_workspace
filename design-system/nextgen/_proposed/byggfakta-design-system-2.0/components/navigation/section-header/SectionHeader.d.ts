import type { ReactNode, MouseEvent, HTMLAttributes } from 'react';

export interface SectionHeaderProps extends Omit<HTMLAttributes<HTMLDivElement>, 'title' | 'onClick'> {
  title?: ReactNode;
  /** Heading level. The visual size never changes — pick the level the outline needs. */
  as?: 'h2' | 'h3' | 'h4' | 'div';
  /** Right-hand link label. Needs actionHref or onAction to render. */
  actionLabel?: string;
  actionHref?: string;
  onAction?: (e: MouseEvent) => void;
  /** Extra controls before the action link, e.g. a filter Select. */
  actions?: ReactNode;
  children?: ReactNode;
}

export function SectionHeader(props: SectionHeaderProps): any;
