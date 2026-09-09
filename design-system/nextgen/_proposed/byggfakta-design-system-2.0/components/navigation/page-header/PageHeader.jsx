import * as React from 'react';
import { injectCSS, cx } from '../../shared/style-utils.js';

/* The project-details identity block: category tile, 30px title over a 30px
   muted location, the mint bookmark, and a row of labeled facts. Extracted
   from the project-information screen — every details tab reuses it, so the
   geometry lives here rather than being retyped per tab.

   Field gap is the file's 128px, deliberately not a token: it is a one-off
   rhythm for four short facts on a 1088px measure, not a spacing step. */
injectCSS('hbx-page-header-css', `
.hbx-page-header-save{display:flex;align-items:center;justify-content:center;width:42px;height:42px;flex-shrink:0;padding:0;border:0;border-radius:9999px;background:var(--select);color:var(--primary);cursor:pointer;transition:background-color var(--duration-color) var(--ease-out),transform var(--duration-fast) var(--ease-out)}
.hbx-page-header-save:hover{background:var(--brand-green-01)}
.hbx-page-header-save:active{transform:scale(.94)}
.hbx-page-header-save:focus-visible{outline:2px solid var(--ring);outline-offset:2px}
.hbx-page-header-save svg,.hbx-page-header-save i[data-lucide]{width:18px;height:18px;display:block}
.hbx-page-header-tile svg,.hbx-page-header-tile i[data-lucide]{width:36px;height:36px;display:block}
@media (prefers-reduced-motion:reduce){.hbx-page-header-save{transition:none}.hbx-page-header-save:active{transform:none}}
`);

function PageHeader({ title, subtitle, icon, iconName, fields, showSave = true, saved = false, onSave, saveLabel = 'Save project', actions, className, style, children, ...props }) {
  const glyph = icon || (iconName ? <i data-lucide={iconName}></i> : null);
  return (
    <div className={cx('hbx-page-header', className)} style={{ display: 'flex', flexDirection: 'column', gap: 24, fontFamily: 'var(--font-sans)', color: 'var(--foreground)', ...style }} {...props}>
      <div style={{ display: 'flex', gap: 20, alignItems: 'flex-start' }}>
        {glyph ? <div className="hbx-page-header-tile" style={{ width: 64, height: 64, flexShrink: 0, borderRadius: 8, background: 'var(--muted)', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>{glyph}</div> : null}
        <div style={{ flex: 1, minWidth: 0, display: 'flex', flexDirection: 'column', gap: 1 }}>
          <h1 style={{ margin: 0, font: '500 30px/1 var(--font-sans)', whiteSpace: 'nowrap', overflow: 'hidden', textOverflow: 'ellipsis' }}>{title}</h1>
          {subtitle ? <p style={{ margin: 0, font: '400 30px/1 var(--font-sans)', color: 'var(--muted-foreground)' }}>{subtitle}</p> : null}
        </div>
        {actions}
        {showSave ? (
          <button type="button" className="hbx-page-header-save" aria-label={saveLabel} aria-pressed={saved} onClick={onSave}>
            <i data-lucide="bookmark" style={saved ? { fill: 'currentColor' } : undefined}></i>
          </button>
        ) : null}
      </div>
      {fields && fields.length ? (
        <PageHeaderFields>
          {fields.map((f, i) => <PageHeaderField key={f.label || i} label={f.label} value={f.value} />)}
        </PageHeaderFields>
      ) : null}
      {children}
    </div>
  );
}

function PageHeaderField({ label, value, className, style, children, ...props }) {
  return (
    <div className={className} style={{ display: 'flex', flexDirection: 'column', gap: 4, ...style }} {...props}>
      <span style={{ font: '400 12px/16px var(--font-sans)', color: 'var(--muted-foreground)' }}>{label}</span>
      <span style={{ font: '400 16px/24px var(--font-sans)', whiteSpace: 'nowrap' }}>{value !== undefined ? value : children}</span>
    </div>
  );
}

/* The row wrapper, exposed so template callers can write the facts as markup
   instead of passing a `fields` array through a data hole. */
function PageHeaderFields({ className, style, children, ...props }) {
  return <div className={className} style={{ display: 'flex', gap: 128, alignItems: 'flex-start', ...style }} {...props}>{children}</div>;
}

PageHeader.Fields = PageHeaderFields;
PageHeader.Field = PageHeaderField;

export { PageHeader };
