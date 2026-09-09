import type { ReactNode, HTMLAttributes } from 'react';

export interface ComboCardProps extends Pick<HTMLAttributes<HTMLDivElement>, 'className' | 'style'> {
  /** The selectable values; the list filters on the typed text, case-insensitively. */
  options: string[] | readonly string[];
  defaultValue?: string;
  onSelect?: (option: string) => void;
  /** Shown when the filter matches nothing. Default "No items found." */
  noItemsFoundText?: string;
  /** Card header under the trigger, both optional. */
  title?: string;
  description?: string;
  /** Trigger text until a value is picked, and the filter input's placeholder. */
  placeholder?: string;
  /** Leading glyph in the trigger. */
  icon?: ReactNode;
  /** The content the selection drives — a chart, a table. */
  children?: ReactNode;
}

export function ComboCard(props: ComboCardProps): any;
