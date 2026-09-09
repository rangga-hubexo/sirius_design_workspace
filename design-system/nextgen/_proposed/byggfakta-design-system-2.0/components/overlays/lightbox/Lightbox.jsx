import * as React from 'react';
import { injectCSS, cx } from '../../shared/style-utils.js';
import { usePresence } from '../../shared/motion.js';

/* Full-bleed image viewer. Geometry from "Project Information.fig" →
   Project details page - Images → Lightbox (4126:7095):
   black backdrop, 62px title bar at black/50, 40px gaps, 56px description bar,
   32px chevrons inset 16px, counter and glyphs carrying a 2/2/2 rgba(0,0,0,.8)
   shadow so they stay legible over a light photo.

   Transitions, not keyframes — same contract as Dialog: re-opening mid-close
   retargets from wherever the overlay currently is. */
injectCSS('hbx-lightbox-css', `
.hbx-lightbox{position:fixed;inset:0;z-index:60;display:flex;flex-direction:column;justify-content:center;background:#000;opacity:1;transition:opacity var(--duration-enter) var(--ease-out)}
@starting-style{.hbx-lightbox{opacity:0}}
.hbx-lightbox[data-state=closed]{opacity:0;transition-duration:var(--duration-exit)}
.hbx-lightbox:focus{outline:none}
.hbx-lightbox-stage{display:flex;flex-direction:column;gap:40px;width:100%;max-height:100%;margin:auto;min-height:0}
.hbx-lightbox-bar{display:flex;align-items:center;gap:16px;padding:14px 16px;flex-shrink:0}
.hbx-lightbox-title{display:flex;align-items:center;flex:1;min-width:0;height:62px;padding:16px 64px 16px 16px;background:rgba(0,0,0,.5);overflow:hidden;box-sizing:border-box}
.hbx-lightbox-title span{overflow:hidden;text-overflow:ellipsis;white-space:nowrap;font:var(--font-weight-medium) 20px/30px var(--font-sans);color:var(--brand-white-01)}
.hbx-lightbox-count{flex-shrink:0;font:var(--font-weight-normal) 16px/32px var(--font-sans);font-variant-numeric:tabular-nums;color:var(--brand-white-01);text-shadow:2px 2px 2px rgba(0,0,0,.8)}
.hbx-lightbox-figure{display:flex;align-items:center;justify-content:center;flex:1;min-height:0;padding:0 16px}
.hbx-lightbox-figure img{max-width:100%;max-height:100%;object-fit:contain;display:block}
.hbx-lightbox-desc{display:flex;align-items:center;flex-shrink:0;min-height:56px;padding:16px;background:rgba(0,0,0,.5);box-sizing:border-box;font:var(--type-body);color:var(--brand-white-01)}
.hbx-lightbox-btn{display:inline-flex;align-items:center;justify-content:center;flex-shrink:0;width:32px;height:32px;padding:0;border:0;border-radius:var(--radius-sm);background:none;color:var(--brand-white-01);cursor:pointer;opacity:.85;filter:drop-shadow(2px 2px 2px rgba(0,0,0,.8));transition:opacity var(--duration-color) var(--ease-out),transform var(--duration-release) var(--ease-out)}
.hbx-lightbox-btn svg{width:32px;height:32px}
@media (hover:hover) and (pointer:fine){.hbx-lightbox-btn:hover:not(:disabled){opacity:1}}
.hbx-lightbox-btn:active:not(:disabled){transform:scale(var(--press-scale));transition-duration:var(--duration-press)}
.hbx-lightbox-btn:focus-visible{outline:none;opacity:1;box-shadow:0 0 0 3px rgba(247,247,242,.5)}
.hbx-lightbox-btn:disabled{opacity:.25;cursor:default}
.hbx-lightbox-nav{position:absolute;top:50%;transform:translateY(-50%)}
.hbx-lightbox-nav:active:not(:disabled){transform:translateY(-50%) scale(var(--press-scale))}
.hbx-lightbox-nav--prev{left:16px}
.hbx-lightbox-nav--next{right:16px}
@media (prefers-reduced-motion:reduce){.hbx-lightbox-btn:active:not(:disabled){transform:none}.hbx-lightbox-nav:active:not(:disabled){transform:translateY(-50%)}}
`);

const ChevronLeft = () => <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="m15 18-6-6 6-6"></path></svg>;
const ChevronRight = () => <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="m9 18 6-6-6-6"></path></svg>;
const Close = () => <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M18 6 6 18"></path><path d="m6 6 12 12"></path></svg>;

function Lightbox({ images = [], index, defaultIndex = 0, open, defaultOpen = false, onOpenChange, onIndexChange, title, loop = false, className, style, ...props }) {
  const [uOpen, setUOpen] = React.useState(!!defaultOpen);
  const [uIndex, setUIndex] = React.useState(defaultIndex);
  const isOpen = open === undefined ? uOpen : open;
  const at = index === undefined ? uIndex : index;
  const ref = React.useRef(null);
  const restoreRef = React.useRef(null);
  const { mounted, state } = usePresence(isOpen);

  const setOpen = (v) => { if (open === undefined) setUOpen(v); if (onOpenChange) onOpenChange(v); };
  const go = React.useCallback((next) => {
    const n = images.length;
    if (!n) return;
    const wrapped = loop ? (next + n) % n : Math.min(Math.max(next, 0), n - 1);
    if (index === undefined) setUIndex(wrapped);
    if (onIndexChange) onIndexChange(wrapped);
  }, [images.length, loop, index, onIndexChange]);

  /* Arrow keys and Esc are the whole navigation contract here — the buttons
     are the same three actions with a pointer. Bound to the document so the
     keys work wherever focus lands after the overlay mounts. */
  React.useEffect(() => {
    if (!isOpen) return undefined;
    const onKey = (e) => {
      if (e.key === 'Escape') { e.stopPropagation(); setOpen(false); }
      else if (e.key === 'ArrowLeft') { e.preventDefault(); go(at - 1); }
      else if (e.key === 'ArrowRight') { e.preventDefault(); go(at + 1); }
    };
    document.addEventListener('keydown', onKey, true);
    return () => document.removeEventListener('keydown', onKey, true);
  });

  /* Scroll lock + focus. The page behind must not scroll under the overlay,
     and focus has to come back to whatever opened it on close. */
  React.useEffect(() => {
    if (!isOpen || typeof document === 'undefined') return undefined;
    restoreRef.current = document.activeElement;
    const prev = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    const id = window.requestAnimationFrame(() => { if (ref.current) ref.current.focus(); });
    return () => {
      document.body.style.overflow = prev;
      window.cancelAnimationFrame(id);
      const el = restoreRef.current;
      if (el && el.focus) el.focus();
    };
  }, [isOpen]);

  if (!mounted || !images.length) return null;
  const image = images[Math.min(Math.max(at, 0), images.length - 1)] || {};
  const heading = image.title || title || '';
  const atStart = !loop && at <= 0;
  const atEnd = !loop && at >= images.length - 1;

  return (
    <div ref={ref} tabIndex={-1} role="dialog" aria-modal="true" aria-label={heading || 'Image viewer'} data-state={state} className={cx('hbx-lightbox', className)} style={style} {...props}>
      <div className="hbx-lightbox-stage">
        <div className="hbx-lightbox-bar">
          <div className="hbx-lightbox-title"><span>{heading}</span></div>
          <div className="hbx-lightbox-count">{at + 1} / {images.length}</div>
          <button type="button" className="hbx-lightbox-btn" aria-label="Close" onClick={() => setOpen(false)}><Close /></button>
        </div>
        <div className="hbx-lightbox-figure">
          {image.src
            ? <img src={image.src} alt={image.alt || heading} />
            : <div style={{ width: 'min(1408px, 100%)', aspectRatio: '3 / 2', background: 'var(--brand-earth-06)', backgroundImage: 'repeating-linear-gradient(45deg, rgba(247,247,242,.18) 0, rgba(247,247,242,.18) 1px, transparent 1px, transparent 16px)' }}></div>}
        </div>
        <div className="hbx-lightbox-desc">{image.description || ''}</div>
      </div>
      <button type="button" className="hbx-lightbox-btn hbx-lightbox-nav hbx-lightbox-nav--prev" aria-label="Previous image" disabled={atStart} onClick={() => go(at - 1)}><ChevronLeft /></button>
      <button type="button" className="hbx-lightbox-btn hbx-lightbox-nav hbx-lightbox-nav--next" aria-label="Next image" disabled={atEnd} onClick={() => go(at + 1)}><ChevronRight /></button>
    </div>
  );
}

export { Lightbox };
