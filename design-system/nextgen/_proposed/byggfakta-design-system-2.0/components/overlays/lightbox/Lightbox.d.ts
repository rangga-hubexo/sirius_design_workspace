export interface LightboxImage {
  src?: string;
  alt?: string;
  /** Title bar text for this slide; falls back to the gallery-level `title`. */
  title?: string;
  /** Description bar text — the file uses "Source: …". */
  description?: string;
}

export interface LightboxProps {
  images: LightboxImage[];
  /** Controlled slide index. Omit for uncontrolled (`defaultIndex`). */
  index?: number;
  defaultIndex?: number;
  open?: boolean;
  defaultOpen?: boolean;
  onOpenChange?: (open: boolean) => void;
  onIndexChange?: (index: number) => void;
  /** Fallback title bar text when a slide has none. */
  title?: string;
  /** Wrap past the last image. Default false — the arrows disable at the ends. */
  loop?: boolean;
  className?: string;
  style?: any;
}

/** Full-screen image viewer: title bar, `n / total` counter, close, prev/next, description bar. Arrow keys navigate, Esc closes, body scroll locks, focus returns to the opener. */
export function Lightbox(props: LightboxProps): any;
