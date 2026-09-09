import * as React from 'react';
import { injectCSS, cx } from '../../shared/style-utils.js';
import { Avatar } from '../avatar/Avatar.jsx';

/* A stack of linked entities — companies, people, projects — as one component
   rather than a row primitive the caller repeats, because the divider logic
   needs real siblings: `:has(+ .row:hover)` hides the rule above the hovered
   row so the fill reads as one unbroken block instead of a fill with a line
   through its top edge. Split into separate mounts and that selector has
   nothing to match.

   The hover fill is square. A radius here was tried and rejected: at 62px with
   a 1px divider above and below, a rounded fill reads as a card that has
   appeared inside a list, not as a row highlight. */
injectCSS('hbx-entity-list-css', `
.hbx-entity-row{display:flex;align-items:center;justify-content:space-between;gap:12px;min-height:62px;padding:8px 10px;margin:0 -10px;color:inherit;text-decoration:none;box-shadow:inset 0 -1px 0 0 var(--border);transition:background-color var(--duration-color) var(--ease-out)}
.hbx-entity-row:last-of-type,.hbx-entity-row:hover,.hbx-entity-row:has(+ .hbx-entity-row:hover){box-shadow:none}
.hbx-entity-row:hover{background:var(--secondary)}
.hbx-entity-row:focus-visible{outline:2px solid var(--ring);outline-offset:-2px}
@media (prefers-reduced-motion:reduce){.hbx-entity-row{transition:none}}
`);

function EntityList({ rows, className, style, children, ...props }) {
  return (
    <div data-slot="entity-list" className={cx('hbx-entity-list', className)} style={{ display: 'flex', flexDirection: 'column', minWidth: 0, fontFamily: 'var(--font-sans)', color: 'var(--foreground)', ...style }} {...props}>
      {rows ? rows.map((r, i) => <EntityListRow key={r.id || r.name || i} {...r} />) : children}
    </div>
  );
}

function EntityListRow({ href, logo, logoAlt = '', initials, icon, name, meta, trailing, className, style, children, ...props }) {
  const Tag = href ? 'a' : 'div';
  return (
    <Tag href={href} data-slot="entity-list-row" className={cx('hbx-entity-row', className)} style={style} {...props}>
      <span style={{ display: 'flex', alignItems: 'center', gap: 12, minWidth: 0 }}>
        <Avatar size="medium" borderRadius="medium" background={logo ? 'placeholder' : 'muted'}>
          {logo ? <img src={logo} alt={logoAlt} style={{ width: '100%', height: '100%', objectFit: 'contain' }} /> : <Avatar.Fallback>{icon || initials}</Avatar.Fallback>}
        </Avatar>
        <span style={{ minWidth: 0 }}>
          <span style={{ display: 'block', font: 'var(--type-body-medium)', whiteSpace: 'nowrap', overflow: 'hidden', textOverflow: 'ellipsis' }}>{name}</span>
          {meta ? <span style={{ display: 'block', font: 'var(--type-body-sm)', color: 'var(--muted-foreground)', whiteSpace: 'nowrap', overflow: 'hidden', textOverflow: 'ellipsis' }}>{meta}</span> : null}
        </span>
      </span>
      {trailing !== undefined ? <span style={{ flex: 'none', font: 'var(--type-body-sm)' }}>{trailing}</span> : null}
      {children}
    </Tag>
  );
}

EntityList.Row = EntityListRow;

export { EntityList };
