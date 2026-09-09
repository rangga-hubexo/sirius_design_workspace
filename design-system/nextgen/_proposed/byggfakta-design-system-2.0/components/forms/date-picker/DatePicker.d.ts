export interface DatePickerProps {
  value?: Date;
  onValueChange?: (date: Date) => void;
  placeholder?: string;
  className?: string;
}

/** Single-date only, button-triggered popover calendar — the classic form-field date picker. For range/multiple-date selection or an always-visible text-input trigger, use `Calendar` instead. */
export function DatePicker(props: DatePickerProps): any;
