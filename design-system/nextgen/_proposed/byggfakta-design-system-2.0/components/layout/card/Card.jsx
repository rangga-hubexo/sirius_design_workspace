import * as React from 'react';
import { injectCSS, cx } from '../../shared/style-utils.js';

injectCSS('hbx-card-css', `
.hbx-card{display:flex;flex-direction:column;gap:24px;border-radius:var(--radius-xl);border:1px solid var(--border);background:var(--card);color:var(--card-foreground);padding:24px 0;box-sizing:border-box}
.hbx-card--py-sm{padding:16px 0}
.hbx-card-header{display:grid;grid-auto-rows:min-content;align-items:start;gap:6px;padding:0 24px;box-sizing:border-box}
.hbx-card-header--px-sm{padding:0 16px}
.hbx-card-header--with-action{grid-template-columns:1fr auto}
.hbx-card-title{font-size:16px;font-weight:var(--font-weight-medium);line-height:1;color:var(--card-foreground);margin:0}
.hbx-card-description{font:var(--type-body-sm);color:var(--muted-foreground);margin:0}
.hbx-card-action{grid-column:2;justify-self:end;align-self:start}
.hbx-card-content{padding:0 24px;box-sizing:border-box}
.hbx-card-content--px-sm{padding:0 16px}
.hbx-card-footer{display:flex;align-items:center;padding:0 24px;box-sizing:border-box}
.hbx-card-footer--px-sm{padding:0 16px}
`);

function Card({ py = 'default', className, style, children, ...props }) {
  return <div data-slot="card" className={cx('hbx-card', py === 'sm' && 'hbx-card--py-sm', className)} style={style} {...props}>{children}</div>;
}
function CardHeader({ px = 'default', withAction, className, style, children, ...props }) {
  return <div data-slot="card-header" className={cx('hbx-card-header', px === 'sm' && 'hbx-card-header--px-sm', withAction && 'hbx-card-header--with-action', className)} style={style} {...props}>{children}</div>;
}
function CardTitle({ className, style, children, ...props }) {
  return <div data-slot="card-title" className={cx('hbx-card-title', className)} style={style} {...props}>{children}</div>;
}
function CardDescription({ className, style, children, ...props }) {
  return <div data-slot="card-description" className={cx('hbx-card-description', className)} style={style} {...props}>{children}</div>;
}
function CardAction({ className, style, children, ...props }) {
  return <div data-slot="card-action" className={cx('hbx-card-action', className)} style={style} {...props}>{children}</div>;
}
function CardContent({ px = 'default', className, style, children, ...props }) {
  return <div data-slot="card-content" className={cx('hbx-card-content', px === 'sm' && 'hbx-card-content--px-sm', className)} style={style} {...props}>{children}</div>;
}
function CardFooter({ px = 'default', className, style, children, ...props }) {
  return <div data-slot="card-footer" className={cx('hbx-card-footer', px === 'sm' && 'hbx-card-footer--px-sm', className)} style={style} {...props}>{children}</div>;
}

Card.Header = CardHeader;
Card.Title = CardTitle;
Card.Description = CardDescription;
Card.Action = CardAction;
Card.Content = CardContent;
Card.Footer = CardFooter;

export { Card };
