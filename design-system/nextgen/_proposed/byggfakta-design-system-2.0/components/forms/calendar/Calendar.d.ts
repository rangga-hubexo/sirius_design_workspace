export type CalendarSingleValue = Date | undefined;
export type CalendarRangeValue = { from?: Date; to?: Date };
export type CalendarMultipleValue = Date[];

export interface CalendarProps {
  mode?: 'single' | 'range' | 'multiple';
  selected?: CalendarSingleValue | CalendarRangeValue | CalendarMultipleValue;
  onSelect?: (value: any) => void;
  defaultOpen?: boolean;
  /** 'label' (default): month name as text. 'dropdown': month + year selects for fast far navigation. */
  captionLayout?: 'label' | 'dropdown';
  /** Side-by-side month grids; nav arrows sit on the outer months. Default 1. */
  numberOfMonths?: number;
  /** ISO week numbers in a leading column. */
  showWeekNumber?: boolean;
  /** Render prev/next-month days in the grid corners. Default true. */
  showOutsideDays?: boolean;
  /** Unselectable days: predicate, list of dates, or bounds {before?, after?}. */
  disabled?: ((date: Date) => boolean) | Date[] | { before?: Date; after?: Date };
  /** Year range for the dropdown caption. Defaults: now-100 .. now+10. */
  fromYear?: number;
  toYear?: number;
  /** Force the input's error styling (overrides internal format-error state). */
  error?: boolean;
  /** Shown under the input when a typed value doesn't parse. Default "Invalid date format". */
  formatErrorMessage?: string;
  onInputChange?: (e: any) => void;
  className?: string;
}

/** Text-input-triggered calendar. The input is editable: typed DD/MM/YYYY values (ranges "a - b", multiples comma-separated) commit on blur/Enter; unparseable input shows the format error. */
export function Calendar(props: CalendarProps): any;
