import type { ReactNode } from 'react';

export interface GalleryImage {
  id?: string | number;
  src?: string;
  alt?: string;
  /** Caption under the tile and description bar in the viewer — the file uses "Source: …". */
  description?: string;
  /** Monospace label shown on the striped placeholder when `src` is absent. */
  placeholder?: string;
  title?: string;
}

export interface ImageGalleryProps {
  images: GalleryImage[];
  /** 'auto' fills 230–320px tracks (4-up at 1104px, then 3, then 2). A number pins the column count. */
  columns?: 'auto' | number;
  minTile?: number;
  gap?: number;
  /** Mount the built-in Lightbox and open it on tile click. Default true. */
  lightbox?: boolean;
  /** Fallback viewer title when an image has none. */
  title?: string;
  onSelect?: (index: number, image: GalleryImage) => void;
  className?: string;
  style?: any;
  children?: ReactNode;
}

export interface ImageGalleryItemProps {
  image: GalleryImage;
  index?: number;
  onOpen?: (index: number) => void;
  className?: string;
  style?: any;
}

/** Responsive 3:2 image grid with source captions; each tile opens the built-in Lightbox. Compound: ImageGallery.Item for hand-composed grids. */
export function ImageGallery(props: ImageGalleryProps): any;
