import type { ReactNode, HTMLAttributes, AnchorHTMLAttributes } from 'react';

export interface EntityListRowProps extends Omit<AnchorHTMLAttributes<HTMLAnchorElement>, 'children'> {
  href?: string;
  /** Logo image, contained in a 40px tile. Falls back to `icon` / `initials`. */
  logo?: string;
  logoAlt?: string;
  initials?: string;
  icon?: ReactNode;
  name?: ReactNode;
  meta?: ReactNode;
  /** Right-aligned value, e.g. a project count. */
  trailing?: ReactNode;
  children?: ReactNode;
}

export interface EntityListProps extends HTMLAttributes<HTMLDivElement> {
  /** Data form. Omit and pass EntityList.Row children instead. */
  rows?: EntityListRowProps[];
  children?: ReactNode;
}

/** Compound: EntityList.Row. Rows must be direct children — the divider logic uses a sibling selector. */
export function EntityList(props: EntityListProps): any;
