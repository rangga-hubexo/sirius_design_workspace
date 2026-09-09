export interface ExpandableTextProps {
  text: string;
  expandLabel?: string;
  collapseLabel?: string;
  /** Character-count truncation mode (default, 200 chars). Ignored if previewLines is set. */
  previewChars?: number;
  /** Line-clamp truncation mode instead of a character count. */
  previewLines?: number;
  compact?: boolean;
  textClassName?: string;
  className?: string;
}

export function ExpandableText(props: ExpandableTextProps): any;
