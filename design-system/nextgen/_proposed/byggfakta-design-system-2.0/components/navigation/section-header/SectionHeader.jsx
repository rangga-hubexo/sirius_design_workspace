import * as React from 'react';
import { injectCSS, cx } from '../../shared/style-utils.js';

/* h2 on the left, one optional link on the right. The smallest thing in the
   system, and deliberately so: every content section on a details page opens
   with exactly this pair, and retyping it drifts — 18px vs 20px, chevron vs
   arrow, "View all" vs "See all".

   The chevron is inline SVG, not a Lucide name, so the header carries no
   runtime dependency for its one fixed glyph. */
injectCSS('hbx-section-header-css', `
.hbx-section-header-action{display:inline-flex;align-items:center;gap:4px;flex:none;font:var(--type-body-sm-medium);color:var(--primary);text-decoration:none}
.hbx-section-header-action:hover{text-decoration:underline;text-underline-offset:3px}
.hbx-section-header-action svg{width:16px;height:16px;transition:transform var(--duration-fast) var(--ease-out)}
.hbx-section-header-action:hover svg{transform:translateX(2px)}
@media (prefers-reduced-motion:reduce){.hbx-section-header-action:hover svg{transform:none}}
`);

function Chevron() {
  return <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="m9 18 6-6-6-6"></path></svg>;
}

function SectionHeader({ title, as: Tag = 'h2', actionLabel, actionHref, onAction, actions, className, style, children, ...props }) {
  const hasAction = !!actionLabel && (actionHref || onAction);
  return (
    <div data-slot="section-header" className={cx('hbx-section-header', className)} style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', gap: 16, fontFamily: 'var(--font-sans)', color: 'var(--foreground)', ...style }} {...props}>
      <Tag style={{ margin: 0, font: 'var(--type-h3)', minWidth: 0 }}>{title || children}</Tag>
      {actions}
      {hasAction ? (
        actionHref
          ? <a className="hbx-section-header-action" href={actionHref} onClick={onAction}>{actionLabel}<Chevron /></a>
          : <button type="button" className="hbx-section-header-action" style={{ padding: 0, border: 0, background: 'none', cursor: 'pointer' }} onClick={onAction}>{actionLabel}<Chevron /></button>
      ) : null}
    </div>
  );
}

export { SectionHeader };
