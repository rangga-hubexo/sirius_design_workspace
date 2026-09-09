import type { ReactNode, CSSProperties } from 'react';

export interface CarouselProps {
  orientation?: 'horizontal' | 'vertical';
  /** Fades the leading/trailing edge with a mask gradient where more content is scrollable. Horizontal only. */
  fadeEdges?: boolean;
  children?: ReactNode;
  className?: string;
  style?: CSSProperties;
}

/**
 * Compound: Carousel.Content (the scroll track), .Item (one slide — basis 100%, so one item shows at a time;
 * give an Item an explicit width via className/style to show several at once), .Previous/.Next (icon buttons,
 * auto-disable at the ends), .Controls (renders Previous+Next together, hides itself when nothing scrolls).
 * Place Previous/Next anywhere — inside Content positioned absolutely over the edges, or below via Controls.
 */
export function Carousel(props: CarouselProps): any;
