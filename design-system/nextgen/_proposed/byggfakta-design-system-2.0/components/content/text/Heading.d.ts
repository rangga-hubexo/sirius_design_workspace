import type { ReactNode, HTMLAttributes } from 'react';

interface HeadingBaseProps extends Omit<HTMLAttributes<HTMLHeadingElement>, 'color'> {
  as: 'h1' | 'h2' | 'h3' | 'h4' | 'h5';
  size?: '7xl' | '3xl' | '2xl' | 'base' | 'sm' | 'xs';
  weight?: 'normal' | 'medium';
  color?: 'foreground' | 'card' | 'popover' | 'primary' | 'secondary' | 'muted' | 'accent' | 'destructive' | 'error';
  lines?: 1 | 2 | 3;
}
export type HeadingProps = HeadingBaseProps & ({ text: string; children?: never } | { text?: never; children: ReactNode });

/** `as` sets both the semantic tag and the default size; pass `size` to decouple visual size from heading level. */
export function Heading(props: HeadingProps): any;
