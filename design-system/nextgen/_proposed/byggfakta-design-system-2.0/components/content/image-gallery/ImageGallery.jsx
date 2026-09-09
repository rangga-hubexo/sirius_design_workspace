import * as React from 'react';
import { injectCSS, cx } from '../../shared/style-utils.js';
import { Lightbox } from '../../overlays/lightbox/Lightbox.jsx';

/* Image grid + captions. Geometry from "Project Information.fig" →
   Image-grid (4126:7052) and Image + Description (4126:6961 / 4136:4822):
   3:2 tile at radius 8, 8px gap to a 14/20 muted caption, 24px grid gutters,
   tile min 230 / max 320. Hover reveals the secondary 36px expand button the
   file draws at 8px from the tile's top-right corner.

   The tile itself is the button — the expand glyph is the same action, so it
   renders as decoration inside it rather than a second focus stop. */
injectCSS('hbx-image-gallery-css', `
.hbx-gallery{display:grid;gap:24px}
.hbx-gallery-item{display:flex;flex-direction:column;gap:8px;min-width:0}
.hbx-gallery-tile{position:relative;display:block;width:100%;aspect-ratio:3 / 2;padding:0;border:0;border-radius:var(--radius-md);overflow:hidden;background:var(--muted);cursor:pointer;box-shadow:0 0 0 0 transparent;transition:box-shadow var(--duration-color) var(--ease-out),transform var(--duration-release) var(--ease-out)}
.hbx-gallery-tile img{width:100%;height:100%;object-fit:cover;display:block}
.hbx-gallery-tile:focus-visible{outline:none;box-shadow:var(--focus-ring)}
.hbx-gallery-tile:active{transform:scale(var(--press-scale));transition-duration:var(--duration-press)}
.hbx-gallery-placeholder{width:100%;height:100%;display:flex;align-items:flex-end;padding:12px;box-sizing:border-box;background-color:var(--brand-earth-01);background-image:repeating-linear-gradient(45deg,var(--border) 0,var(--border) 1px,transparent 1px,transparent 16px)}
.hbx-gallery-placeholder span{font:var(--font-weight-normal) 11px/16px var(--font-mono,ui-monospace,SFMono-Regular,Menlo,monospace);color:var(--muted-foreground);background:var(--background);padding:2px 6px;border-radius:var(--radius-sm)}
.hbx-gallery-action{position:absolute;top:8px;right:8px;display:inline-flex;align-items:center;justify-content:center;width:36px;height:36px;border-radius:var(--radius-full);background:var(--background);border:1px solid var(--border);color:var(--secondary-foreground);opacity:0;transition:opacity var(--duration-color) var(--ease-out),background-color var(--duration-color) var(--ease-out)}
.hbx-gallery-action svg{width:16px;height:16px}
@media (hover:hover) and (pointer:fine){.hbx-gallery-tile:hover .hbx-gallery-action{opacity:1}.hbx-gallery-tile:hover .hbx-gallery-action{background:var(--background)}}
.hbx-gallery-tile:focus-visible .hbx-gallery-action{opacity:1}
.hbx-gallery-caption{font:var(--type-body-sm);color:var(--muted-foreground);margin:0;overflow:hidden;text-overflow:ellipsis;white-space:nowrap}
@media (prefers-reduced-motion:reduce){.hbx-gallery-tile:active{transform:none}}
`);

const Expand = () => <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M15 3h6v6"></path><path d="M9 21H3v-6"></path><path d="M21 3 14 10"></path><path d="M3 21l7-7"></path></svg>;

function ImageGalleryItem({ image = {}, index = 0, onOpen, className, style, ...props }) {
  const label = image.alt || image.description || `Image ${index + 1}`;
  return (
    <figure className={cx('hbx-gallery-item', className)} style={{ margin: 0, ...style }} {...props}>
      <button type="button" className="hbx-gallery-tile" aria-label={`Open ${label}`} onClick={() => onOpen && onOpen(index)}>
        {image.src
          ? <img src={image.src} alt={image.alt || ''} loading="lazy" />
          : <div className="hbx-gallery-placeholder"><span>{image.placeholder || 'project photo'}</span></div>}
        <span className="hbx-gallery-action"><Expand /></span>
      </button>
      {image.description && <figcaption className="hbx-gallery-caption">{image.description}</figcaption>}
    </figure>
  );
}

/* `columns: 'auto'` is the file's own min 230 / max 320 tile expressed as a
   track: 4-up at the 1104px content width, 3-up and 2-up as it narrows, with
   no breakpoint list to keep in sync. A number pins the count instead. */
function ImageGallery({ images = [], columns = 'auto', minTile = 230, gap = 24, lightbox = true, title, onSelect, className, style, children, ...props }) {
  const [at, setAt] = React.useState(0);
  const [open, setOpen] = React.useState(false);
  const openAt = (i) => {
    setAt(i);
    if (onSelect) onSelect(i, images[i]);
    if (lightbox) setOpen(true);
  };
  return (
    <React.Fragment>
      <div className={cx('hbx-gallery', className)} style={{ gridTemplateColumns: columns === 'auto' ? `repeat(auto-fill, minmax(${minTile}px, 1fr))` : `repeat(${columns}, minmax(0, 1fr))`, gap, ...style }} {...props}>
        {children || images.map((image, i) => <ImageGalleryItem key={image.id || i} image={image} index={i} onOpen={openAt} />)}
      </div>
      {lightbox && <Lightbox images={images} title={title} open={open} onOpenChange={setOpen} index={at} onIndexChange={setAt} />}
    </React.Fragment>
  );
}

ImageGallery.Item = ImageGalleryItem;

export { ImageGallery };
