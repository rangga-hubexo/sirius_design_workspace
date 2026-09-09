import * as React from 'react';
import { injectCSS, cx } from '../../shared/style-utils.js';

injectCSS('hbx-alert-css', `
.hbx-alert{position:relative;display:grid;grid-template-columns:0 1fr;align-items:start;gap:2px 0;width:100%;padding:12px 16px;font-family:var(--font-sans);font-size:16px;box-sizing:border-box}
.hbx-alert[data-has-icon=true]{grid-template-columns:16px 1fr;column-gap:12px}
.hbx-alert-icon{grid-row:1/3;width:16px;height:16px;margin-top:2px;color:currentColor}
.hbx-alert-icon svg{width:16px;height:16px;display:block}
.hbx-alert--lg{border-radius:var(--radius-lg)}
.hbx-alert--none{border-radius:0}
.hbx-alert--default{background:var(--card);color:var(--card-foreground);border:1px solid var(--border)}
.hbx-alert--error{background:var(--destructive);color:var(--destructive-foreground)}
.hbx-alert--info{background:var(--info);color:var(--info-foreground)}
.hbx-alert--warning{background:var(--warning);color:var(--warning-foreground)}
.hbx-alert-title{grid-column:2;font-weight:var(--font-weight-medium);overflow:hidden;text-overflow:ellipsis;white-space:nowrap}
.hbx-alert-description{grid-column:2;display:flex;flex-direction:column;gap:4px;font-size:14px;line-height:1.5}
`);

const VARIANTS = ['default', 'error', 'info', 'warning'];

function Alert({ variant = 'default', rounded = 'lg', icon, children, className, style, ...props }) {
  const v = VARIANTS.includes(variant) ? variant : 'default';
  return (
    <div role="alert" data-slot="alert" data-has-icon={icon ? 'true' : undefined} className={cx('hbx-alert', `hbx-alert--${v}`, `hbx-alert--${rounded}`, className)} style={style} {...props}>
      {icon && <span className="hbx-alert-icon">{icon}</span>}
      {children}
    </div>
  );
}
function AlertTitle({ children, className, style, ...props }) { return <div className={cx('hbx-alert-title', className)} style={style} {...props}>{children}</div>; }
function AlertDescription({ children, className, style, ...props }) { return <div className={cx('hbx-alert-description', className)} style={style} {...props}>{children}</div>; }

Alert.Title = AlertTitle;
Alert.Description = AlertDescription;

export { Alert };
