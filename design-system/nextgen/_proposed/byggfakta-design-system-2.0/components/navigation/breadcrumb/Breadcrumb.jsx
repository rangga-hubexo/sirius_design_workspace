import * as React from 'react';
import { injectCSS, cx } from '../../shared/style-utils.js';

injectCSS('hbx-breadcrumb-css', `
.hbx-breadcrumb-list{display:flex;flex-wrap:wrap;align-items:center;gap:6px;font:var(--type-body-sm);color:var(--muted-foreground);margin:0;padding:0;list-style:none}
.hbx-breadcrumb-item{display:inline-flex;align-items:center;gap:6px}
.hbx-breadcrumb-link{color:inherit;text-decoration:none;transition:color var(--duration-color) var(--ease-out)}
.hbx-breadcrumb-link:hover{color:var(--foreground)}
.hbx-breadcrumb-page{font-weight:var(--font-weight-normal);color:var(--foreground)}
.hbx-breadcrumb-sep svg{width:14px;height:14px;display:block}
.hbx-breadcrumb-ellipsis{display:flex;align-items:center;justify-content:center;width:24px;height:24px}
`);

function Breadcrumb({ children, style, ...props }) { return <nav aria-label="breadcrumb" style={style} {...props}>{children}</nav>; }
function BreadcrumbList({ children, className, style, ...props }) { return <ol className={cx('hbx-breadcrumb-list', className)} style={style} {...props}>{children}</ol>; }
function BreadcrumbItem({ children, className, style, ...props }) { return <li className={cx('hbx-breadcrumb-item', className)} style={style} {...props}>{children}</li>; }
function BreadcrumbLink({ children, className, style, ...props }) { return <a className={cx('hbx-breadcrumb-link', className)} style={style} {...props}>{children}</a>; }
function BreadcrumbPage({ children, className, style, ...props }) { return <span role="link" aria-disabled="true" aria-current="page" className={cx('hbx-breadcrumb-page', className)} style={style} {...props}>{children}</span>; }
function BreadcrumbSeparator({ children, className, style, ...props }) {
  return (
    <li role="presentation" aria-hidden="true" className={cx('hbx-breadcrumb-sep', className)} style={style} {...props}>
      {children || <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><polyline points="9 18 15 12 9 6"></polyline></svg>}
    </li>
  );
}
function BreadcrumbEllipsis({ className, style, ...props }) {
  return (
    <span role="presentation" aria-hidden="true" className={cx('hbx-breadcrumb-ellipsis', className)} style={style} {...props}>
      <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><circle cx="12" cy="12" r="1"></circle><circle cx="19" cy="12" r="1"></circle><circle cx="5" cy="12" r="1"></circle></svg>
    </span>
  );
}

Breadcrumb.List = BreadcrumbList;
Breadcrumb.Item = BreadcrumbItem;
Breadcrumb.Link = BreadcrumbLink;
Breadcrumb.Page = BreadcrumbPage;
Breadcrumb.Separator = BreadcrumbSeparator;
Breadcrumb.Ellipsis = BreadcrumbEllipsis;

export { Breadcrumb };
