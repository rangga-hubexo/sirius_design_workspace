import type { ReactNode, HTMLAttributes } from 'react';

interface BodyBaseProps extends Omit<HTMLAttributes<HTMLParagraphElement>, 'color'> {
  as?: 'p' | 'span';
  size?: '8xl' | '6xl' | '3xl' | '2xl' | 'sm' | 'base';
  weight?: 'normal' | 'medium';
  color?: 'foreground' | 'card' | 'popover' | 'primary' | 'secondary' | 'muted' | 'accent' | 'destructive' | 'error';
  lines?: 1 | 2 | 3;
}
export type BodyProps = BodyBaseProps & ({ text: string; children?: never } | { text?: never; children: ReactNode });

/** The default running-text primitive — use for any paragraph or inline span that isn't a Heading or Caption. */
export function Body(props: BodyProps): any;
