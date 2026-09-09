export interface InputOtpProps {
  length?: number;
  value?: string;
  onChange?: (value: string) => void;
  /** Splits the slots into two visual groups (e.g. 3+3) with a dash between. */
  groupSize?: number;
  disabled?: boolean;
  className?: string;
}

/** One real input overlays the visual slots (transparent, captures typing/paste/backspace) — click anywhere on the slots to focus it. Digits only. */
export function InputOtp(props: InputOtpProps): any;
