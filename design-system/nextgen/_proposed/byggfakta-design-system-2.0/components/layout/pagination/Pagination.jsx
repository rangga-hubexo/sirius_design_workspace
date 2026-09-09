import * as React from 'react';
import { injectCSS, cx } from '../../shared/style-utils.js';

injectCSS('hbx-pagination-css', `
.hbx-pagination{margin:0 auto;display:flex;width:100%;justify-content:center}
.hbx-pagination-content{display:flex;flex-direction:row;align-items:center;gap:4px;list-style:none;margin:0;padding:0}
.hbx-pagination-link{display:inline-flex;align-items:center;justify-content:center;gap:4px;height:36px;min-width:36px;padding:0 8px;border-radius:var(--radius-full);font:var(--type-body-sm-medium);color:var(--secondary-foreground);text-decoration:none;cursor:pointer;box-sizing:border-box;border:1px solid transparent;background:transparent}
.hbx-pagination-link:hover:not([data-active=true]){background:var(--accent)}
.hbx-pagination-link[data-active=true]{background:var(--background);border-color:var(--border);cursor:auto}
.hbx-pagination-link[data-active=true]:hover{background:var(--secondary)}
.hbx-pagination-link svg{width:16px;height:16px}
.hbx-pagination-ellipsis{display:flex;width:36px;height:36px;align-items:center;justify-content:center;color:var(--muted-foreground)}
.hbx-pagination-ellipsis svg{width:16px;height:16px}
`);

function Pagination({ className, style, children, ...props }) {
  return <nav role="navigation" aria-label="pagination" className={cx('hbx-pagination', className)} style={style} {...props}>{children}</nav>;
}
function PaginationContent({ className, style, children, ...props }) { return <ul className={cx('hbx-pagination-content', className)} style={style} {...props}>{children}</ul>; }
function PaginationItem({ children, ...props }) { return <li {...props}>{children}</li>; }
function PaginationLink({ isActive, className, style, children, ...props }) {
  return <a aria-current={isActive ? 'page' : undefined} data-active={isActive || undefined} className={cx('hbx-pagination-link', className)} style={style} {...props}>{children}</a>;
}
function PaginationPrevious({ label = 'Previous', className, ...props }) {
  return (
    <PaginationLink aria-label={label} className={className} {...props}>
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><polyline points="15 18 9 12 15 6"></polyline></svg>
      <span>{label}</span>
    </PaginationLink>
  );
}
function PaginationNext({ label = 'Next', className, ...props }) {
  return (
    <PaginationLink aria-label={label} className={className} {...props}>
      <span>{label}</span>
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><polyline points="9 18 15 12 9 6"></polyline></svg>
    </PaginationLink>
  );
}
function PaginationEllipsis({ className, style, ...props }) {
  return <span aria-hidden="true" className={cx('hbx-pagination-ellipsis', className)} style={style} {...props}><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><circle cx="12" cy="12" r="1"></circle><circle cx="19" cy="12" r="1"></circle><circle cx="5" cy="12" r="1"></circle></svg></span>;
}

Pagination.Content = PaginationContent;
Pagination.Item = PaginationItem;
Pagination.Link = PaginationLink;
Pagination.Previous = PaginationPrevious;
Pagination.Next = PaginationNext;
Pagination.Ellipsis = PaginationEllipsis;

export { Pagination };
