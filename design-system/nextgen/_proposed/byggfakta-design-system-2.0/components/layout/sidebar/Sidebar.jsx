import * as React from 'react';
import { injectCSS, cx } from '../../shared/style-utils.js';
import { Tooltip } from '../../overlays/tooltip/Tooltip.jsx';

/* The app shell rail as the product ships it: a floating card inset from the
   viewport, collapsing 256px -> 80px on desktop and turning into an overlay
   drawer under 768px.

   Motion contract: only width and max-height animate as layout (three
   elements total). Labels are clipped by the rail's own overflow, so they
   snap-and-fade instead of animating width on fourteen nodes per frame.
   Fades are asymmetric on purpose — out in --duration-color, in over
   --duration-slide with a 60ms delay, so text never crosses the moving edge. */
injectCSS('hbx-sidebar-css', `
.hbx-sidebar-wrapper{display:flex;min-height:100vh;width:100%;background:var(--background)}
.hbx-sidebar{position:sticky;top:16px;align-self:flex-start;z-index:40;box-sizing:border-box;display:flex;flex-direction:column;flex-shrink:0;height:calc(100vh - 32px);width:var(--sidebar-width);margin:16px 0 16px 16px;border-radius:var(--radius-2xl);background:var(--sidebar-background);color:var(--sidebar-foreground);transition:width var(--duration-slide) var(--ease-in-out)}
/* The rail does NOT clip: the footer's account menu has to escape it. Cropping
   is done by the elements that actually need it — the label spans and the logo
   box — and nothing else reaches the rounded corners, since every child sits
   inside the inner 16px padding. */
.hbx-sidebar[data-side=right]{order:2;margin:16px 16px 16px 0}
.hbx-sidebar[data-variant=flush]{position:sticky;top:0;height:100vh;margin:0;border-radius:0;border-right:var(--border-width) solid var(--sidebar-border)}
.hbx-sidebar[data-variant=inset]{position:relative;top:auto;height:100%;margin:0;border-radius:var(--radius-2xl)}
.hbx-sidebar[data-collapsible=icon]{width:var(--sidebar-width-icon)}
.hbx-sidebar[data-collapsible=offcanvas]{width:0;margin-left:0;margin-right:0;overflow:hidden}
.hbx-sidebar-inner{display:flex;flex-direction:column;height:100%;width:100%;padding:24px 16px 18px;box-sizing:border-box}

.hbx-sidebar-logo{display:flex;align-items:center;padding:0 8px 26px;transition:padding var(--duration-slide) var(--ease-in-out)}
.hbx-sidebar-logo-box{overflow:hidden;flex-shrink:0;width:var(--hbx-logo-w);transition:width var(--duration-slide) var(--ease-in-out)}
.hbx-sidebar-logo-box img,.hbx-sidebar-logo-box svg{display:block;width:auto;height:100%}
.hbx-sidebar-logo a{display:flex;align-items:center;border-radius:var(--radius-sm);text-decoration:none;color:inherit}
.hbx-sidebar-logo a:focus-visible{outline:2px solid var(--sidebar-ring);outline-offset:4px}
.hbx-sidebar[data-collapsible=icon] .hbx-sidebar-logo{padding:0 9px 26px}
.hbx-sidebar[data-collapsible=icon] .hbx-sidebar-logo-box{width:var(--hbx-logo-cw)}

.hbx-sidebar-header{display:flex;align-items:center;gap:8px;padding:0 8px 18px;flex-shrink:0}
.hbx-sidebar-content{display:flex;flex-direction:column;gap:2px;flex:1;min-height:0;overflow:auto}
.hbx-sidebar-footer{position:relative;margin-top:auto;padding-top:12px;flex-shrink:0}
.hbx-sidebar-separator{height:1px;width:auto;margin:10px 14px;background:var(--sidebar-border);border:0;flex-shrink:0}
.hbx-sidebar-footer>.hbx-sidebar-separator:first-child{margin:0 14px 0}
.hbx-sidebar-group{display:flex;width:100%;min-width:0;flex-direction:column;gap:2px}
.hbx-sidebar-group-label{padding:8px 14px 6px;margin-bottom:3px;max-height:34px;overflow:hidden;font-size:14px;font-weight:var(--font-weight-medium);line-height:1.25;color:var(--muted-foreground);white-space:nowrap;opacity:1;transition:max-height var(--duration-slide) var(--ease-in-out),padding var(--duration-slide) var(--ease-in-out),margin-bottom var(--duration-slide) var(--ease-in-out),opacity var(--duration-color) var(--ease-in-out)}
.hbx-sidebar[data-state=expanded] .hbx-sidebar-group-label{transition:max-height var(--duration-slide) var(--ease-in-out),padding var(--duration-slide) var(--ease-in-out),margin-bottom var(--duration-slide) var(--ease-in-out),opacity var(--duration-slide) var(--ease-in-out) 60ms}
.hbx-sidebar[data-collapsible=icon] .hbx-sidebar-group-label{max-height:0;padding:0 14px;margin-bottom:0;opacity:0}
.hbx-sidebar-group-content{width:100%}
.hbx-sidebar-menu{display:flex;width:100%;min-width:0;flex-direction:column;gap:2px;list-style:none;margin:0;padding:0}
.hbx-sidebar-menu-item{position:relative}

.hbx-sidebar-menu-button{display:flex;box-sizing:border-box;width:100%;align-items:center;gap:10px;padding:10px 14px;border:0;border-radius:var(--radius-full);background:none;font-family:var(--font-sans);font-size:14px;font-weight:var(--font-weight-medium);line-height:1.25;text-align:left;text-decoration:none;color:var(--sidebar-foreground);white-space:nowrap;overflow:hidden;cursor:pointer;transition:padding var(--duration-slide) var(--ease-in-out),gap var(--duration-slide) var(--ease-in-out),background-color var(--duration-color) var(--ease-out),color var(--duration-color) var(--ease-out)}
.hbx-sidebar-menu-button:hover{background:var(--sidebar-hover);color:var(--sidebar-foreground)}
.hbx-sidebar-menu-button:focus-visible{outline:2px solid var(--sidebar-ring);outline-offset:2px}
.hbx-sidebar-menu-button[data-active=true]{background:var(--sidebar-accent);color:var(--sidebar-accent-foreground)}
.hbx-sidebar-menu-button svg,.hbx-sidebar-menu-button i[data-lucide]{width:16px;height:16px;flex-shrink:0}
.hbx-sidebar-menu-button--sm{padding:7px 14px;font-size:14px}
.hbx-sidebar-menu-button--lg{padding:13px 14px}
.hbx-sidebar-label{display:inline-block;overflow:hidden;width:170px;opacity:1;transition:width var(--duration-slide) var(--ease-in-out),opacity var(--duration-color) var(--ease-in-out)}
.hbx-sidebar[data-state=expanded] .hbx-sidebar-label{transition:width var(--duration-slide) var(--ease-in-out),opacity var(--duration-slide) var(--ease-in-out) 60ms}
.hbx-sidebar[data-collapsible=icon] .hbx-sidebar-menu-button{padding:10px 16px;gap:0}
.hbx-sidebar[data-collapsible=icon] .hbx-sidebar-label{width:0;opacity:0}
.hbx-sidebar-menu-badge{margin-left:auto;display:inline-flex;height:20px;min-width:20px;flex-shrink:0;align-items:center;justify-content:center;border-radius:var(--radius-full);padding:0 6px;font-size:12px;font-weight:var(--font-weight-medium);color:var(--sidebar-accent-foreground);background:var(--sidebar-accent)}
.hbx-sidebar[data-collapsible=icon] .hbx-sidebar-menu-badge{display:none}

.hbx-sidebar-account{display:flex;box-sizing:border-box;width:100%;align-items:center;gap:10px;padding:8px 10px;border:0;border-radius:var(--radius-lg);background:none;font-family:var(--font-sans);text-align:left;color:inherit;cursor:pointer;position:relative;transition:padding var(--duration-slide) var(--ease-in-out),gap var(--duration-slide) var(--ease-in-out),background-color var(--duration-color) var(--ease-out)}
.hbx-sidebar-account:hover{background:var(--sidebar-hover)}
.hbx-sidebar[data-collapsible=icon] .hbx-sidebar-account{padding:8px;gap:0}
.hbx-sidebar-account-avatar{position:relative;width:32px;height:32px;flex-shrink:0}
.hbx-sidebar-account-avatar-fallback{width:32px;height:32px;border-radius:var(--radius-full);background:var(--info);color:var(--info-foreground);display:flex;align-items:center;justify-content:center;font-size:12px;font-weight:var(--font-weight-medium);overflow:hidden}
.hbx-sidebar-account-avatar-fallback img{width:100%;height:100%;object-fit:cover;display:block}
.hbx-sidebar-account-count{position:absolute;top:-6px;right:-6px;min-width:18px;height:18px;padding:0 4px;box-sizing:border-box;border-radius:var(--radius-full);background:var(--warning);color:var(--warning-foreground);font-size:10px;font-weight:var(--font-weight-medium);line-height:1;display:flex;align-items:center;justify-content:center}
.hbx-sidebar-account-info{display:flex;flex-direction:column;min-width:0;gap:1px;overflow:hidden;width:156px;opacity:1;transition:width var(--duration-slide) var(--ease-in-out),opacity var(--duration-color) var(--ease-in-out)}
.hbx-sidebar[data-state=expanded] .hbx-sidebar-account-info,.hbx-sidebar[data-state=expanded] .hbx-sidebar-account-chevron{transition:width var(--duration-slide) var(--ease-in-out),opacity var(--duration-slide) var(--ease-in-out) 60ms}
.hbx-sidebar[data-collapsible=icon] .hbx-sidebar-account-info,.hbx-sidebar[data-collapsible=icon] .hbx-sidebar-account-chevron{width:0;opacity:0}
.hbx-sidebar-account-name{font-size:14px;font-weight:var(--font-weight-medium);color:var(--foreground);line-height:1.25;white-space:nowrap;overflow:hidden;text-overflow:ellipsis;display:block}
.hbx-sidebar-account-meta{font-size:14px;color:var(--muted-foreground);line-height:1.2;white-space:nowrap;overflow:hidden;text-overflow:ellipsis;display:block}
.hbx-sidebar-account-chevron{overflow:hidden;flex-shrink:0;width:16px;opacity:1;color:var(--muted-foreground);transition:width var(--duration-slide) var(--ease-in-out),opacity var(--duration-color) var(--ease-in-out)}
.hbx-sidebar-account-chevron svg,.hbx-sidebar-account-chevron i[data-lucide]{width:16px;height:16px;display:block}

/* A menu anchored in the footer has nowhere to go but up, and must span the
   rail rather than its own min-width. DropdownMenu.Trigger renders a real
   <button> here, so reset the UA chrome instead of fighting it. */
.hbx-sidebar-footer .hbx-dropdown{display:block;width:100%}
.hbx-sidebar-footer .hbx-dropdown button{display:block;width:100%;margin:0;padding:0;border:0;background:none;font:inherit;color:inherit;text-align:left;cursor:pointer}
.hbx-sidebar-footer .hbx-dropdown-content{top:auto;bottom:calc(100% + 6px);left:0;right:0;min-width:0;max-height:none;overflow:visible;border-radius:12px;padding:5px;gap:1px;transform-origin:bottom left}
.hbx-sidebar-footer .hbx-dropdown-item{padding:9px 10px;border-radius:var(--radius-md)}
.hbx-sidebar-footer .hbx-dropdown-separator{margin:5px 6px}
/* Collapsed, the trigger is a 48px avatar — stretching the menu to it would
   squeeze the items into a column. Anchor it to the rail's inner edge and let
   it size itself outward instead. */
.hbx-sidebar[data-collapsible=icon] .hbx-sidebar-footer .hbx-dropdown-content{left:0;right:auto;min-width:224px}
.hbx-sidebar[data-collapsible=icon][data-side=right] .hbx-sidebar-footer .hbx-dropdown-content{left:auto;right:0;transform-origin:bottom right}

.hbx-sidebar-trigger{display:none;align-items:center;justify-content:center;width:36px;height:36px;border-radius:var(--radius-full);border:0;background:none;color:var(--foreground);cursor:pointer;flex-shrink:0}
.hbx-sidebar-trigger:hover{background:var(--sidebar-hover)}
.hbx-sidebar-trigger:focus-visible{outline:2px solid var(--ring);outline-offset:2px}
.hbx-sidebar-trigger svg{width:20px;height:20px}
.hbx-sidebar-trigger--always{display:inline-flex}
.hbx-sidebar-inset{position:relative;display:flex;width:100%;flex:1;min-width:0;flex-direction:column;background:var(--background)}
.hbx-sidebar-backdrop{display:none}
/* The tooltip root has to fill the row so its rect matches the nav item. */
.hbx-sidebar .hbx-tooltip{display:block;width:100%}

/* Under the breakpoint the rail leaves the flow and becomes a drawer. The
   collapsed icon rail is a desktop affordance only — on mobile it is either
   the full 256px panel or nothing. */
@media (max-width:767px){
  .hbx-sidebar-trigger{display:inline-flex}
  .hbx-sidebar{position:fixed;left:0;top:0;height:100%;width:var(--sidebar-width);margin:0;border-radius:0;z-index:60;transform:translateX(-100%);transition:transform var(--duration-slide) var(--ease-in-out)}
  .hbx-sidebar[data-side=right]{left:auto;right:0;transform:translateX(100%);margin:0}
  .hbx-sidebar[data-collapsible=icon],.hbx-sidebar[data-collapsible=offcanvas]{width:var(--sidebar-width)}
  .hbx-sidebar[data-mobile-open=true]{transform:translateX(0);box-shadow:var(--shadow-lg,0 12px 32px rgba(0,0,0,.18))}
  .hbx-sidebar[data-collapsible=icon] .hbx-sidebar-label,.hbx-sidebar[data-collapsible=icon] .hbx-sidebar-account-info,.hbx-sidebar[data-collapsible=icon] .hbx-sidebar-account-chevron{width:auto;opacity:1}
  .hbx-sidebar[data-collapsible=icon] .hbx-sidebar-label{width:170px}
  .hbx-sidebar[data-collapsible=icon] .hbx-sidebar-account-info{width:156px}
  .hbx-sidebar[data-collapsible=icon] .hbx-sidebar-account-chevron{width:16px}
  .hbx-sidebar[data-collapsible=icon] .hbx-sidebar-group-label{max-height:34px;padding:8px 14px 6px;margin-bottom:3px;opacity:1}
  .hbx-sidebar[data-collapsible=icon] .hbx-sidebar-menu-button{padding:10px 14px;gap:10px}
  .hbx-sidebar[data-collapsible=icon] .hbx-sidebar-logo{padding:0 8px 26px}
  .hbx-sidebar[data-collapsible=icon] .hbx-sidebar-logo-box{width:var(--hbx-logo-w)}
  .hbx-sidebar[data-collapsible=icon] .hbx-sidebar-menu-badge{display:inline-flex}
  .hbx-sidebar-backdrop{display:block;position:fixed;inset:0;z-index:55;background:rgba(17,17,17,.32);border:0;padding:0;opacity:0;pointer-events:none;transition:opacity var(--duration-slide) var(--ease-in-out)}
  .hbx-sidebar-backdrop[data-open=true]{opacity:1;pointer-events:auto}
}
@media (prefers-reduced-motion:reduce){.hbx-sidebar,.hbx-sidebar *,.hbx-sidebar-backdrop{transition:none!important}}
`);

const SidebarCtx = React.createContext(null);
const SidebarPanelCtx = React.createContext(null);
const MOBILE_QUERY = '(max-width: 767px)';

function useSidebar() {
  return React.useContext(SidebarCtx) || { open: true, state: 'expanded', isMobile: false, mobileOpen: false, toggleSidebar: () => {} };
}

function SidebarProvider({ defaultOpen = true, open: openProp, onOpenChange, persistKey, className, style, children, ...props }) {
  const isControlled = openProp !== undefined;
  const [internal, setInternal] = React.useState(() => {
    if (!persistKey) return defaultOpen;
    try { const v = localStorage.getItem(persistKey); if (v !== null) return v !== '1'; } catch (e) {}
    return defaultOpen;
  });
  const [isMobile, setIsMobile] = React.useState(() => typeof window !== 'undefined' && window.matchMedia(MOBILE_QUERY).matches);
  const [mobileOpen, setMobileOpen] = React.useState(false);
  const open = isControlled ? openProp : internal;

  React.useEffect(() => {
    const mq = window.matchMedia(MOBILE_QUERY);
    const onChange = (e) => { setIsMobile(e.matches); if (!e.matches) setMobileOpen(false); };
    mq.addEventListener('change', onChange);
    setIsMobile(mq.matches);
    return () => mq.removeEventListener('change', onChange);
  }, []);

  const setOpen = React.useCallback((v) => {
    const next = typeof v === 'function' ? v(open) : v;
    if (!isControlled) setInternal(next);
    if (persistKey) { try { localStorage.setItem(persistKey, next ? '0' : '1'); } catch (e) {} }
    onOpenChange && onOpenChange(next);
  }, [open, isControlled, persistKey, onOpenChange]);

  const toggleSidebar = React.useCallback(() => {
    if (isMobile) setMobileOpen((o) => !o);
    else setOpen((o) => !o);
  }, [isMobile, setOpen]);

  React.useEffect(() => {
    const onKey = (e) => {
      if ((e.key === 'b' || e.key === 'B') && (e.metaKey || e.ctrlKey)) { e.preventDefault(); toggleSidebar(); }
      if (e.key === 'Escape') setMobileOpen(false);
    };
    document.addEventListener('keydown', onKey);
    return () => document.removeEventListener('keydown', onKey);
  }, [toggleSidebar]);

  const ctx = React.useMemo(() => ({
    open, setOpen, toggleSidebar, isMobile, mobileOpen, setMobileOpen,
    state: open ? 'expanded' : 'collapsed'
  }), [open, setOpen, toggleSidebar, isMobile, mobileOpen]);

  return (
    <SidebarCtx.Provider value={ctx}>
      <div className={cx('hbx-sidebar-wrapper', className)} style={style} {...props}>{children}</div>
    </SidebarCtx.Provider>
  );
}

function Sidebar({ side = 'left', variant = 'floating', collapsible = 'icon', className, style, children, ...props }) {
  const ctx = useSidebar();
  const collapsed = ctx.state === 'collapsed';
  const panel = React.useMemo(() => ({ side, collapsible }), [side, collapsible]);
  return (
    <React.Fragment>
      <aside data-slot="sidebar" data-side={side} data-variant={variant} data-state={ctx.state} data-mobile-open={ctx.mobileOpen ? 'true' : 'false'} data-collapsible={collapsed ? collapsible : ''} className={cx('hbx-sidebar', className)} style={style} {...props}>
        <div className="hbx-sidebar-inner">
          <SidebarPanelCtx.Provider value={panel}>
            <Tooltip.Provider>{children}</Tooltip.Provider>
          </SidebarPanelCtx.Provider>
        </div>
      </aside>
      <button type="button" aria-hidden={!ctx.mobileOpen} tabIndex={ctx.mobileOpen ? 0 : -1} aria-label="Close navigation" className="hbx-sidebar-backdrop" data-open={ctx.mobileOpen ? 'true' : 'false'} onClick={() => ctx.setMobileOpen && ctx.setMobileOpen(false)} />
    </React.Fragment>
  );
}

function SidebarTrigger({ showOn = 'mobile', className, style, onClick, children, ...props }) {
  const ctx = useSidebar();
  return (
    <button type="button" aria-label="Toggle navigation" aria-expanded={ctx.isMobile ? ctx.mobileOpen : ctx.open} className={cx('hbx-sidebar-trigger', showOn === 'always' && 'hbx-sidebar-trigger--always', className)} style={style} onClick={(e) => { onClick && onClick(e); ctx.toggleSidebar(); }} {...props}>
      {children || (
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><line x1="3" y1="6" x2="21" y2="6"></line><line x1="3" y1="12" x2="21" y2="12"></line><line x1="3" y1="18" x2="21" y2="18"></line></svg>
      )}
    </button>
  );
}

/* `href` makes the mark a home link — the standard "logo goes home" affordance.
   Without it the logo stays a plain, non-interactive block. */
function SidebarLogo({ src, alt = '', width = 138, height = 28, collapsedWidth = 30, href, onClick, className, style, children, ...props }) {
  const box = (
    <div className="hbx-sidebar-logo-box" style={{ '--hbx-logo-w': typeof width === 'number' ? `${width}px` : width, '--hbx-logo-cw': typeof collapsedWidth === 'number' ? `${collapsedWidth}px` : collapsedWidth, height: typeof height === 'number' ? `${height}px` : height }}>
      {children || (src ? <img src={src} alt={alt} /> : null)}
    </div>
  );
  return (
    <div data-slot="sidebar-logo" className={cx('hbx-sidebar-logo', className)} style={style} {...props}>
      {href || onClick ? <a href={href} onClick={onClick} aria-label={alt || 'Home'}>{box}</a> : box}
    </div>
  );
}

function SidebarInset({ className, style, children, ...props }) { return <div data-slot="sidebar-inset" className={cx('hbx-sidebar-inset', className)} style={style} {...props}>{children}</div>; }
function SidebarHeader({ className, style, children, ...props }) { return <div data-slot="sidebar-header" className={cx('hbx-sidebar-header', className)} style={style} {...props}>{children}</div>; }
function SidebarContent({ className, style, children, ...props }) { return <nav data-slot="sidebar-content" className={cx('hbx-sidebar-content', className)} style={style} {...props}>{children}</nav>; }
function SidebarFooter({ className, style, children, ...props }) { return <div data-slot="sidebar-footer" className={cx('hbx-sidebar-footer', className)} style={style} {...props}>{children}</div>; }
function SidebarSeparator({ className, style, ...props }) { return <div data-slot="sidebar-separator" className={cx('hbx-sidebar-separator', className)} style={style} {...props} />; }
function SidebarGroup({ className, style, children, ...props }) { return <div data-slot="sidebar-group" className={cx('hbx-sidebar-group', className)} style={style} {...props}>{children}</div>; }
function SidebarGroupLabel({ className, style, children, ...props }) { return <div data-slot="sidebar-group-label" className={cx('hbx-sidebar-group-label', className)} style={style} {...props}>{children}</div>; }
function SidebarGroupContent({ className, style, children, ...props }) { return <div data-slot="sidebar-group-content" className={cx('hbx-sidebar-group-content', className)} style={style} {...props}>{children}</div>; }
function SidebarMenu({ className, style, children, ...props }) { return <ul data-slot="sidebar-menu" className={cx('hbx-sidebar-menu', className)} style={style} {...props}>{children}</ul>; }
function SidebarMenuItem({ className, style, children, ...props }) { return <li data-slot="sidebar-menu-item" className={cx('hbx-sidebar-menu-item', className)} style={style} {...props}>{children}</li>; }

/* `iconName` renders the lucide placeholder for callers that pass strings
   (templates, DCs); `icon` takes a node for JSX callers. `label` is an
   alternative to children so a caller with neither JSX nor text children
   still gets the animated label span.

   Collapsed on desktop, the row is an icon with no accessible name, so the
   label becomes an `aria-label` and a tooltip on the open side of the rail.
   The native `title` is only the fallback for when no tooltip is shown —
   keeping both would race the OS tooltip against the styled one. */
function SidebarMenuButton({ href, isActive, size = 'default', icon, iconName, label, title, className, style, children, ...props }) {
  const ctx = useSidebar();
  const panel = React.useContext(SidebarPanelCtx);
  const Tag = href ? 'a' : 'button';
  const tagProps = href ? { href } : { type: 'button' };
  const text = label !== undefined ? label : children;
  const glyph = icon || (iconName ? <i data-lucide={iconName}></i> : null);
  const name = typeof text === 'string' ? text : undefined;
  const tip = !!panel && panel.collapsible === 'icon' && ctx.state === 'collapsed' && !ctx.isMobile && !!name;
  const button = (
    <Tag
      data-slot="sidebar-menu-button"
      data-active={isActive ? 'true' : undefined}
      aria-current={href && isActive ? 'page' : undefined}
      aria-label={tip ? name : undefined}
      title={tip ? undefined : (title || name)}
      className={cx('hbx-sidebar-menu-button', size !== 'default' && `hbx-sidebar-menu-button--${size}`, className)}
      style={style}
      {...tagProps}
      {...props}
    >
      {glyph}
      <span className="hbx-sidebar-label">{text}</span>
    </Tag>
  );
  if (!tip) return button;
  return (
    <Tooltip>
      <Tooltip.Trigger asChild>{button}</Tooltip.Trigger>
      <Tooltip.Content side={panel.side === 'right' ? 'left' : 'right'} align="left">{text}</Tooltip.Content>
    </Tooltip>
  );
}
function SidebarMenuBadge({ className, style, children, ...props }) { return <span data-slot="sidebar-menu-badge" className={cx('hbx-sidebar-menu-badge', className)} style={style} {...props}>{children}</span>; }

/* The footer identity row: avatar (+ unread count), name, org, affordance
   chevron. Presentational — wrap it in DropdownMenu.Trigger for the menu. */
function SidebarAccount({ name, meta, initials, avatarSrc, count, className, style, children, ...props }) {
  return (
    <div data-slot="sidebar-account" className={cx('hbx-sidebar-account', className)} style={style} {...props}>
      <div className="hbx-sidebar-account-avatar">
        <div className="hbx-sidebar-account-avatar-fallback">{avatarSrc ? <img src={avatarSrc} alt={name || ''} /> : initials}</div>
        {count ? <span className="hbx-sidebar-account-count">{count}</span> : null}
      </div>
      <div className="hbx-sidebar-account-info">
        <span className="hbx-sidebar-account-name">{name}</span>
        {meta ? <span className="hbx-sidebar-account-meta">{meta}</span> : null}
      </div>
      <div className="hbx-sidebar-account-chevron">{children || <i data-lucide="chevrons-up-down"></i>}</div>
    </div>
  );
}

Sidebar.Provider = SidebarProvider;
Sidebar.Trigger = SidebarTrigger;
Sidebar.Logo = SidebarLogo;
Sidebar.Inset = SidebarInset;
Sidebar.Header = SidebarHeader;
Sidebar.Content = SidebarContent;
Sidebar.Footer = SidebarFooter;
Sidebar.Separator = SidebarSeparator;
Sidebar.Group = SidebarGroup;
Sidebar.GroupLabel = SidebarGroupLabel;
Sidebar.GroupContent = SidebarGroupContent;
Sidebar.Menu = SidebarMenu;
Sidebar.MenuItem = SidebarMenuItem;
Sidebar.MenuButton = SidebarMenuButton;
Sidebar.MenuBadge = SidebarMenuBadge;
Sidebar.Account = SidebarAccount;

export { Sidebar, useSidebar };
