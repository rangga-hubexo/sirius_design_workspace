export interface SliderProps {
  min?: number;
  max?: number;
  step?: number;
  value?: number[];
  defaultValue?: number[];
  onValueChange?: (value: number[]) => void;
  disabled?: boolean;
  className?: string;
}

/** Single-thumb range slider (the source's multi-thumb range mode is not ported). */
export function Slider(props: SliderProps): any;
