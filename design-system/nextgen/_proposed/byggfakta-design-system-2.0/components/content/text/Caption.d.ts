import type { ReactNode, HTMLAttributes } from 'react';

interface CaptionBaseProps extends Omit<HTMLAttributes<HTMLParagraphElement>, 'color'> {
  as?: 'p' | 'span';
  color?: 'foreground' | 'card' | 'popover' | 'primary' | 'secondary' | 'muted' | 'accent' | 'destructive' | 'error' | 'info';
  weight?: 'normal' | 'medium';
  lines?: 1 | 2 | 3;
}
export type CaptionProps = CaptionBaseProps & ({ text: string; children?: never } | { text?: never; children: ReactNode });

/** Fixed 12px — timestamps, helper text, table meta. Always 12px; there is no size prop. */
export function Caption(props: CaptionProps): any;
