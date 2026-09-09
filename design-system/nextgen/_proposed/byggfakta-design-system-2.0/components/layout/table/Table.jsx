import * as React from 'react';
import { injectCSS, cx } from '../../shared/style-utils.js';
import { Checkbox } from '../../forms/checkbox/Checkbox.jsx';
import { Skeleton } from '../../feedback/skeleton/Skeleton.jsx';
import { ContentEmptyState } from '../../feedback/content-empty-state/ContentEmptyState.jsx';
import { Badge } from '../../core/badge/Badge.jsx';
import { IconArrowUpDown, IconArrowUp, IconArrowDown, lucideGlyph } from '../../shared/icons.js';
import { syncTable, attachTableSync } from './table-sticky.js';

/* Table v2 (FOUN-2265). One table for projects, companies and tenders: the page
   writes the rows; the table owns sorting, the sticky header, the sticky first
   column, edge fades, selection, loading and empty. Paging and the
   display-columns menu are composed next to it, never inside.

   Sticky header: the horizontal scroller blocks position:sticky against the
   page, and translating a header on scroll jitters, so the thead is mirrored
   into a "ghost" — its own sticky layer above the scroller, overlapping the
   real header exactly at rest. The real header stays for layout and a11y.
   The gap under a pinned page header is 8px (spec said 10; the spacing scale
   has no 10) — divergence #16.

   Row hover is the pill treatment — --muted cells, the row's and the previous
   row's bottom borders go --background, first/last cell round at --radius-xl —
   and applies only to rows with href or onClick: an inert row hovering would
   promise a click that goes nowhere. */
injectCSS('hbx-table-css', `
.hbx-table-wrap{position:relative;--hbx-table-gap:0px;--hbx-table-head-h:40px;--hbx-sticky-w:0px}
.hbx-table-wrap[data-sticky-header=true]{margin-top:calc(-1 * var(--hbx-table-gap))}
.hbx-table-ghost{position:sticky;top:0;z-index:5;height:calc(var(--hbx-table-head-h) + var(--hbx-table-gap));padding-top:var(--hbx-table-gap);box-sizing:border-box;overflow:hidden;background:transparent;transition:background-color var(--duration-color) var(--ease-out)}
.hbx-table-ghost[data-pinned=true]{background:var(--background)}
.hbx-table-ghost .hbx-table{table-layout:fixed}
.hbx-table-container{position:relative;width:100%;overflow-x:auto}
.hbx-table-wrap[data-sticky-header=true] .hbx-table-container{margin-top:calc(-1 * var(--hbx-table-head-h))}
.hbx-table{width:100%;border-collapse:separate;border-spacing:0;font:var(--type-body-sm);color:var(--foreground);caption-side:bottom}
.hbx-table th,.hbx-table td{width:1%;box-sizing:border-box}
.hbx-table tr>:first-child{width:auto;min-width:240px}
.hbx-table[data-selectable=true] tr>:first-child{width:40px;min-width:40px;padding:0;text-align:center}
.hbx-table[data-selectable=true] tr>:nth-child(2){width:auto;min-width:240px}
.hbx-table-select>.hbx-checkbox{vertical-align:middle}
.hbx-table[data-sticky-col=true] tr>:first-child{position:sticky;left:0;z-index:2}
.hbx-table[data-sticky-col=true][data-selectable=true] tr>:nth-child(2){position:sticky;left:40px;z-index:2}
.hbx-table[data-sticky-col=true] thead tr>:first-child,.hbx-table[data-sticky-col=true][data-selectable=true] thead tr>:nth-child(2){z-index:4}
.hbx-table thead th{height:40px;padding:0 16px;text-align:left;vertical-align:middle;font:var(--type-caption);color:var(--muted-foreground);white-space:nowrap;background:var(--background);border-bottom:1px solid var(--border)}
.hbx-table [data-align=right]{text-align:right}
.hbx-table-sort{display:inline-flex;align-items:center;gap:4px;font:inherit;color:inherit;background:transparent;border:0;padding:0;margin:0;cursor:pointer;border-radius:var(--radius-sm);transition:color var(--duration-color) var(--ease-out)}
.hbx-table-sort:hover{color:var(--foreground)}
.hbx-table-sort:focus-visible{outline:0;box-shadow:var(--focus-ring)}
.hbx-table-sort svg{width:12px;height:12px}
.hbx-table-sort[data-dir=none] svg{opacity:.5}
.hbx-table tbody td{padding:16px;vertical-align:middle;white-space:nowrap;border-bottom:1px solid var(--border);background:var(--hbx-row-bg,transparent);transition:background-color var(--duration-color) var(--ease-out),border-color var(--duration-color) var(--ease-out)}
.hbx-table[data-sticky-col=true] tbody tr>:first-child,.hbx-table[data-sticky-col=true][data-selectable=true] tbody tr>:nth-child(2){background:var(--hbx-row-bg,var(--background))}
.hbx-table tbody tr:last-child>td{border-bottom-color:transparent}
.hbx-table[data-size=default] tbody td{height:48px}
.hbx-table[data-size=md] tbody td{height:64px}
.hbx-table[data-size=lg] tbody td{height:96px}
.hbx-table-row[data-new=true]{--hbx-row-bg:var(--active)}
.hbx-table-row[data-state=selected]{--hbx-row-bg:var(--muted)}
.hbx-table-row[data-interactive=true]{cursor:pointer}
.hbx-table-row[data-interactive=true]:hover{--hbx-row-bg:var(--muted)}
.hbx-table-row[data-interactive=true]:not([data-state=selected]):hover>td{border-bottom-color:var(--background)}
.hbx-table tbody tr:has(+.hbx-table-row[data-interactive=true]:not([data-state=selected]):hover)>td{border-bottom-color:var(--background)}
.hbx-table-row[data-interactive=true]:not([data-state=selected]):hover>td:first-child{border-radius:var(--radius-xl) 0 0 var(--radius-xl)}
.hbx-table-row[data-interactive=true]:not([data-state=selected]):hover>td:last-child{border-radius:0 var(--radius-xl) var(--radius-xl) 0}
.hbx-table-row[data-interactive=true]:hover .hbx-table-entity-tile{background:var(--background)}
.hbx-table-entity{display:flex;align-items:center;gap:16px;min-width:0}
.hbx-table-entity-tile{display:inline-flex;align-items:center;justify-content:center;width:48px;height:48px;flex-shrink:0;border-radius:var(--radius-md);background:var(--muted);color:var(--foreground);overflow:hidden;transition:background-color var(--duration-color) var(--ease-out)}
.hbx-table-entity-tile img{width:100%;height:100%;object-fit:cover;display:block}
.hbx-table-entity-text{display:flex;flex-direction:column;gap:4px;min-width:0}
.hbx-table-entity-title-row{display:flex;align-items:center;gap:8px;min-width:0}
.hbx-table-entity-title{font:var(--font-weight-medium) 16px/1.15 var(--font-sans);color:inherit;text-decoration:none;overflow:hidden;text-overflow:ellipsis;white-space:nowrap;min-width:0;border-radius:var(--radius-sm)}
.hbx-table-entity-title:focus-visible{outline:0;box-shadow:var(--focus-ring)}
.hbx-table-entity-subtitle{font:var(--type-body-sm);color:var(--muted-foreground);overflow:hidden;text-overflow:ellipsis;white-space:nowrap}
.hbx-table tbody td.hbx-table-empty{padding:48px 16px;white-space:normal;text-align:center;border-bottom-color:transparent}
.hbx-table-skeleton-entity{display:flex;align-items:center;gap:16px}
.hbx-table tfoot td{padding:16px;border-top:1px solid var(--border);background:var(--muted);font-weight:var(--font-weight-medium);white-space:nowrap}
.hbx-table-caption{margin-top:16px;font:var(--type-caption);color:var(--muted-foreground);text-align:left}
.hbx-table-fade{position:absolute;top:var(--hbx-table-gap);bottom:0;width:48px;pointer-events:none;opacity:0;z-index:6;transition:opacity var(--duration-exit) var(--ease-out)}
.hbx-table-fade--l{left:var(--hbx-sticky-w);background:linear-gradient(to right,var(--background),transparent)}
.hbx-table-fade--r{right:0;background:linear-gradient(to left,var(--background),transparent)}
.hbx-table-wrap[data-fade-l=true] .hbx-table-fade--l,.hbx-table-wrap[data-fade-r=true] .hbx-table-fade--r{opacity:1;transition-duration:var(--duration-enter)}
`);

const GAP = 8;
const TableCtx = React.createContext(null);
const SectionCtx = React.createContext('body');
const toArray = (children) => React.Children.toArray(children);
const findChild = (children, type) => toArray(children).find((c) => c && c.type === type);
const isEmptyVal = (v) => v == null || v === '' || (typeof v === 'number' && Number.isNaN(v));

function nodeText(node) {
  if (node == null || typeof node === 'boolean') return '';
  if (typeof node === 'string' || typeof node === 'number') return String(node);
  if (Array.isArray(node)) return node.map(nodeText).join('');
  if (node.props) return node.type === TableEntityCell ? String(node.props.title ?? '') : nodeText(node.props.children);
  return '';
}
function cellSortValue(cell) {
  if (!cell || !cell.props) return null;
  if (cell.props.sortValue !== undefined) return cell.props.sortValue;
  if (cell.type === TableEntityCell) return cell.props.title ?? null;
  const t = nodeText(cell.props.children).trim();
  return t === '' ? null : t;
}
function compareVals(a, b) {
  if (a instanceof Date || b instanceof Date) return new Date(a).getTime() - new Date(b).getTime();
  if (typeof a === 'number' && typeof b === 'number') return a - b;
  return String(a).localeCompare(String(b), undefined, { numeric: true, sensitivity: 'base' });
}
/* Empty values sort last in both directions; ties and rows without a matching
   cell keep their relative order. */
function sortRows(rows, idx, dir) {
  const keyed = rows.map((r, i) => ({ r, i, v: r && r.props ? cellSortValue(toArray(r.props.children)[idx]) : null }));
  keyed.sort((a, b) => {
    const ea = isEmptyVal(a.v), eb = isEmptyVal(b.v);
    if (ea || eb) return ea && eb ? a.i - b.i : ea ? 1 : -1;
    const c = compareVals(a.v, b.v);
    return c === 0 ? a.i - b.i : dir === 'asc' ? c : -c;
  });
  return keyed.map((k) => k.r);
}
function readColumns(children) {
  const header = findChild(children, TableHeader);
  const row = header && findChild(header.props.children, TableRow);
  if (!row) return [];
  return toArray(row.props.children).filter((c) => c && c.props).map((c) => ({ sortKey: c.props.sortKey, align: c.props.align, entity: !!c.props.entity }));
}

function Table({ size = 'default', stickyHeader = true, stickyFirstColumn = true, fade = true, selectable = false, selected, onSelectionChange, defaultSort, onSortChange, loading = false, empty, stickyTop, className, style, children, ...props }) {
  const wrapRef = React.useRef(null), ghostRef = React.useRef(null), containerRef = React.useRef(null), tableRef = React.useRef(null);
  const stRef = React.useRef({});
  const rowsRef = React.useRef(new Set());
  const [, bump] = React.useState(0);
  const [sort, setSort] = React.useState(defaultSort || null);
  const [internalSel, setInternalSel] = React.useState([]);
  const sel = selected || internalSel;
  const setSel = (next) => { if (!selected) setInternalSel(next); if (onSelectionChange) onSelectionChange(next); };
  const ids = Array.from(rowsRef.current);
  const allSelected = ids.length > 0 && ids.every((id) => sel.includes(id));
  const someSelected = !allSelected && ids.some((id) => sel.includes(id));
  const ctx = {
    size, selectable, loading, empty, sort, columns: readColumns(children), allSelected, someSelected,
    isSelected: (id) => sel.includes(id),
    toggleRow: (id) => setSel(sel.includes(id) ? sel.filter((x) => x !== id) : [...sel, id]),
    toggleAll: () => setSel(allSelected ? sel.filter((x) => !ids.includes(x)) : Array.from(new Set([...sel, ...ids]))),
    registerRow: (id) => { if (!rowsRef.current.has(id)) { rowsRef.current.add(id); bump((n) => n + 1); } },
    unregisterRow: (id) => { if (rowsRef.current.delete(id)) bump((n) => n + 1); },
    cycleSort: (key) => {
      const next = !sort || sort.key !== key ? { key, dir: 'asc' } : sort.dir === 'asc' ? { key, dir: 'desc' } : null;
      setSort(next);
      if (onSortChange) onSortChange(next);
    },
  };
  const els = React.useMemo(() => ({ get wrap() { return wrapRef.current; }, get ghost() { return ghostRef.current; }, get container() { return containerRef.current; }, get table() { return tableRef.current; } }), []);
  const optsRef = React.useRef(null);
  optsRef.current = { gap: GAP, stickyFirstColumn, selectable, stickyTop };
  React.useLayoutEffect(() => { syncTable(els, optsRef.current, stRef.current); });
  React.useEffect(() => attachTableSync(els, () => optsRef.current, stRef.current), [els, stickyHeader]);
  const tableAttrs = { 'data-size': size, 'data-selectable': selectable ? 'true' : undefined, 'data-sticky-col': stickyFirstColumn ? 'true' : undefined };
  return (
    <TableCtx.Provider value={ctx}>
      <div ref={wrapRef} data-slot="table-wrap" className="hbx-table-wrap" data-sticky-header={stickyHeader ? 'true' : undefined}>
        {stickyHeader ? <div ref={ghostRef} className="hbx-table-ghost" aria-hidden="true"><table className="hbx-table" {...tableAttrs}></table></div> : null}
        <div ref={containerRef} className="hbx-table-container">
          <table ref={tableRef} data-slot="table" className={cx('hbx-table', className)} style={style} {...tableAttrs} {...props}>{children}</table>
        </div>
        {fade ? <div className="hbx-table-fade hbx-table-fade--l"></div> : null}
        {fade ? <div className="hbx-table-fade hbx-table-fade--r"></div> : null}
      </div>
    </TableCtx.Provider>
  );
}

function TableHeader({ className, style, children, ...props }) {
  return <SectionCtx.Provider value="header"><thead data-slot="table-header" className={cx('hbx-table-header', className)} style={style} {...props}>{children}</thead></SectionCtx.Provider>;
}
function TableFooter({ className, style, children, ...props }) {
  return <SectionCtx.Provider value="footer"><tfoot data-slot="table-footer" className={cx('hbx-table-footer', className)} style={style} {...props}>{children}</tfoot></SectionCtx.Provider>;
}

function skeletonRows(ctx) {
  const cols = ctx.columns.length ? ctx.columns : [{}, {}, {}];
  return Array.from({ length: 5 }, (_, i) => (
    <tr key={'sk' + i} className="hbx-table-row" data-slot="table-row" aria-hidden="true">
      {ctx.selectable ? <td className="hbx-table-select"><Skeleton style={{ width: 16, height: 16, borderRadius: 4, margin: '0 auto' }} /></td> : null}
      {cols.map((c, j) => (
        <td key={j} data-align={c.align === 'right' ? 'right' : undefined}>
          {c.entity
            ? <div className="hbx-table-skeleton-entity"><Skeleton style={{ width: 48, height: 48 }} /><div style={{ display: 'flex', flexDirection: 'column', gap: 8 }}><Skeleton style={{ width: 160, height: 16 }} /><Skeleton style={{ width: 96, height: 12 }} /></div></div>
            : <Skeleton style={{ width: j === 0 ? 160 : 96, height: 16, marginLeft: c.align === 'right' ? 'auto' : 0 }} />}
        </td>
      ))}
    </tr>
  ));
}

function TableBody({ className, style, children, ...props }) {
  const ctx = React.useContext(TableCtx);
  let content;
  if (ctx && ctx.loading) content = skeletonRows(ctx);
  else {
    let rows = toArray(children);
    if (ctx && rows.length === 0 && ctx.empty) {
      const span = ctx.columns.length + (ctx.selectable ? 1 : 0);
      content = <tr className="hbx-table-row" data-slot="table-row"><td className="hbx-table-empty" colSpan={span || 1}><ContentEmptyState title={ctx.empty.title} description={ctx.empty.description}>{ctx.empty.action}</ContentEmptyState></td></tr>;
    } else {
      if (ctx && ctx.sort) { const idx = ctx.columns.findIndex((c) => c.sortKey === ctx.sort.key); if (idx >= 0) rows = sortRows(rows, idx, ctx.sort.dir); }
      content = rows;
    }
  }
  return <SectionCtx.Provider value="body"><tbody data-slot="table-body" className={cx('hbx-table-body', className)} style={style} {...props}>{content}</tbody></SectionCtx.Provider>;
}

const INNER_INTERACTIVE = 'a,button,input,select,textarea,label,[role=checkbox],[role=button],[role=menuitem]';

function TableRow({ rowId, href, isNew, className, style, children, onClick, ...props }) {
  const ctx = React.useContext(TableCtx);
  const section = React.useContext(SectionCtx);
  const id = rowId != null ? String(rowId) : null;
  const inBody = section === 'body';
  const selectable = !!(ctx && ctx.selectable);
  React.useEffect(() => {
    if (!selectable || !inBody || id == null) return undefined;
    ctx.registerRow(id);
    return () => ctx.unregisterRow(id);
  }, [selectable, inBody, id]);
  const selected = selectable && inBody && id != null && ctx.isSelected(id);
  const interactive = !!(href || onClick);
  const handleClick = (e) => {
    if (onClick) onClick(e);
    if (!href || e.defaultPrevented) return;
    if (e.target && e.target.closest && e.target.closest(INNER_INTERACTIVE)) return;
    if (e.metaKey || e.ctrlKey || e.shiftKey) window.open(href, '_blank'); else window.location.assign(href);
  };
  let lead = null;
  if (selectable) {
    if (section === 'header') lead = <th className="hbx-table-select" data-slot="table-select" scope="col"><Checkbox aria-label="Select all rows" checked={ctx.allSelected ? true : ctx.someSelected ? 'indeterminate' : false} onCheckedChange={ctx.toggleAll} /></th>;
    else if (inBody) lead = <td className="hbx-table-select" data-slot="table-select" onClick={(e) => e.stopPropagation()}>{id != null ? <Checkbox aria-label="Select row" checked={selected} onCheckedChange={() => ctx.toggleRow(id)} /> : null}</td>;
    else lead = <td className="hbx-table-select" data-slot="table-select"></td>;
  }
  return (
    <tr data-slot="table-row" data-state={selected ? 'selected' : undefined} data-new={isNew ? 'true' : undefined} data-interactive={interactive ? 'true' : undefined} className={cx('hbx-table-row', className)} style={style} onClick={interactive ? handleClick : undefined} {...props}>
      {lead}{children}
    </tr>
  );
}

function TableHead({ sortKey, align, entity, className, style, children, ...props }) {
  const ctx = React.useContext(TableCtx);
  const sortable = !!(sortKey && ctx);
  const dir = sortable && ctx.sort && ctx.sort.key === sortKey ? ctx.sort.dir : null;
  const Icon = dir === 'asc' ? IconArrowUp : dir === 'desc' ? IconArrowDown : IconArrowUpDown;
  return (
    <th data-slot="table-head" scope="col" data-align={align === 'right' ? 'right' : undefined} aria-sort={sortable ? (dir === 'asc' ? 'ascending' : dir === 'desc' ? 'descending' : 'none') : undefined} className={cx('hbx-table-head', className)} style={style} {...props}>
      {sortable
        ? <button type="button" className="hbx-table-sort" data-dir={dir || 'none'} onClick={() => ctx.cycleSort(sortKey)}>{children}<Icon size={12} /></button>
        : <span>{children}</span>}
    </th>
  );
}

function TableCell({ sortValue, align, className, style, children, ...props }) {
  return <td data-slot="table-cell" data-align={align === 'right' ? 'right' : undefined} className={cx('hbx-table-cell', className)} style={style} {...props}>{children}</td>;
}

const looksLikeUrl = (s) => /^(https?:|data:|blob:|\/|\.\/|\.\.\/)/.test(s) || /\.(png|jpe?g|svg|webp|gif|avif)(\?|#|$)/i.test(s);

/* First-column cell for projects and companies. `icon`: Lucide name, BUG-*
   category code, image URL or node — omit it for companies, the text block is
   unchanged. `sortValue` defaults to the title. */
function TableEntityCell({ icon, title, subtitle, href, badge, sortValue, className, style, children, ...props }) {
  let tile = null;
  if (icon != null && icon !== false && icon !== '') {
    const isUrl = typeof icon === 'string' && looksLikeUrl(icon);
    const inner = React.isValidElement(icon) ? icon : isUrl ? <img src={icon} alt="" /> : lucideGlyph(icon, { size: 20 });
    tile = <span className="hbx-table-entity-tile" aria-hidden="true">{inner}</span>;
  }
  return (
    <td data-slot="table-entity-cell" className={cx('hbx-table-cell', 'hbx-table-entity-cell', className)} style={style} {...props}>
      <div className="hbx-table-entity">
        {tile}
        <div className="hbx-table-entity-text">
          <div className="hbx-table-entity-title-row">
            {href ? <a className="hbx-table-entity-title" href={href}>{title}</a> : <span className="hbx-table-entity-title">{title}</span>}
            {badge ? <Badge>{badge}</Badge> : null}
          </div>
          {subtitle ? <div className="hbx-table-entity-subtitle">{subtitle}</div> : null}
        </div>
        {children}
      </div>
    </td>
  );
}

function TableCaption({ className, style, children, ...props }) { return <caption data-slot="table-caption" className={cx('hbx-table-caption', className)} style={style} {...props}>{children}</caption>; }

Table.Header = TableHeader;
Table.Body = TableBody;
Table.Footer = TableFooter;
Table.Row = TableRow;
Table.Head = TableHead;
Table.Cell = TableCell;
Table.EntityCell = TableEntityCell;
Table.Caption = TableCaption;

export { Table };
