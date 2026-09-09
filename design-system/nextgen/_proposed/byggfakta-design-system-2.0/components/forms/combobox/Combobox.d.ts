import type { CSSProperties } from 'react';

export interface ComboboxOption {
  value: string;
  label: string;
}

export interface ComboboxProps {
  options: ComboboxOption[];
  value?: string;
  onValueChange?: (value: string) => void;
  placeholder?: string;
  searchPlaceholder?: string;
  emptyText?: string;
  className?: string;
  style?: CSSProperties;
}

/** Composed from Popover + Command + Button — a searchable single-select. Selecting the already-selected option clears it. */
export function Combobox(props: ComboboxProps): any;
