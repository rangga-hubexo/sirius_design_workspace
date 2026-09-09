import type { CSSProperties } from 'react';

export interface RuneAIProps {
  value?: string;
  /** Receives the new string value directly — not a ChangeEvent. */
  onChange?: (value: string) => void;
  placeholder?: string;
  /** Fired on Enter (Shift+Enter inserts a newline) and on the submit button. */
  onSubmit?: (value: string) => void;
  disabled?: boolean;
  /** Quick-prompt chips rendered below the box. */
  suggestions?: string[];
  /** Defaults to onChange(suggestion) (fills the box) when omitted. */
  onSuggestionSelect?: (suggestion: string) => void;
  className?: string;
  style?: CSSProperties;
}

/**
 * Rune AI — the product's AI prompt box. Multi-line textarea with the sparkles mark,
 * a circular submit button disabled until there's text, and optional suggestion chips below.
 * There is no plain search-field variant; use the platform search field for that.
 */
export function RuneAI(props: RuneAIProps): any;
