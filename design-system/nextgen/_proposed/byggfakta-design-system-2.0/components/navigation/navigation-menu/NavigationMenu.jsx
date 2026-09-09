import * as React from 'react';
import { injectCSS, cx } from '../../shared/style-utils.js';

injectCSS('hbx-navmenu-css', `
.hbx-navmenu{position:relative}
.hbx-navmenu-list{display:flex;align-items:center;gap:4px;list-style:none;margin:0;padding:0}
.hbx-navmenu-item{position:relative}
.hbx-navmenu-trigger{display:flex;align-items:center;gap:4px;height:36px;border-radius:var(--radius-md);padding:0 14px;font:var(--type-body-sm-medium);color:var(--foreground);background:none;border:0;cursor:pointer;box-sizing:border-box}
.hbx-navmenu-trigger:hover{background:var(--accent)}
.hbx-navmenu-trigger[data-state=open]{background:var(--accent)}
.hbx-navmenu-chevron{width:12px;height:12px;transition:transform var(--duration-enter) var(--ease-out)}
.hbx-navmenu-trigger[data-state=open] .hbx-navmenu-chevron{transform:rotate(180deg)}
.hbx-navmenu-content{position:absolute;z-index:50;top:calc(100% + 8px);left:0;min-width:320px;border-radius:10px;border:1px solid var(--border);background:var(--popover);color:var(--popover-foreground);padding:12px;box-shadow:var(--shadow-popover);box-sizing:border-box;display:grid;gap:4px}
.hbx-navmenu-link{display:flex;flex-direction:column;gap:2px;border-radius:8px;padding:8px 10px;text-decoration:none;color:var(--foreground);font:var(--type-body-sm-medium)}
.hbx-navmenu-link:hover{background:var(--accent)}
.hbx-navmenu-link-desc{font-size:12px;font-weight:var(--font-weight-normal);color:var(--muted-foreground)}
.hbx-navmenu-link--top{height:36px;justify-content:center;flex-direction:row;align-items:center;padding:0 14px;border-radius:var(--radius-md)}
`);

const NavMenuCtx = React.createContext(null);
const NavItemCtx = React.createContext(null);

function NavigationMenu({ className, style, children, ...props }) {
  const [openId, setOpenId] = React.useState(null);
  const rootRef = React.useRef(null);
  React.useEffect(() => {
    if (openId == null) return;
    const onDoc = (e) => { if (rootRef.current && !rootRef.current.contains(e.target)) setOpenId(null); };
    const onKey = (e) => { if (e.key === 'Escape') setOpenId(null); };
    document.addEventListener('mousedown', onDoc);
    document.addEventListener('keydown', onKey);
    return () => { document.removeEventListener('mousedown', onDoc); document.removeEventListener('keydown', onKey); };
  }, [openId]);
  return (
    <div ref={rootRef} className={cx('hbx-navmenu', className)} style={style} {...props}>
      <NavMenuCtx.Provider value={{ openId, setOpenId }}>{children}</NavMenuCtx.Provider>
    </div>
  );
}

function NavigationMenuList({ className, style, children, ...props }) { return <ul className={cx('hbx-navmenu-list', className)} style={style} {...props}>{children}</ul>; }

function NavigationMenuItem({ children, ...props }) {
  const id = React.useRef(Math.random().toString(36).slice(2)).current;
  return <NavItemCtx.Provider value={{ id }}><li className="hbx-navmenu-item" {...props}>{children}</li></NavItemCtx.Provider>;
}

function NavigationMenuTrigger({ className, style, children, ...props }) {
  const bar = React.useContext(NavMenuCtx);
  const item = React.useContext(NavItemCtx);
  const isOpen = !!bar && !!item && bar.openId === item.id;
  return (
    <button type="button" data-state={isOpen ? 'open' : 'closed'} className={cx('hbx-navmenu-trigger', className)} onClick={() => bar && item && bar.setOpenId(isOpen ? null : item.id)} style={style} {...props}>
      {children}
      <svg className="hbx-navmenu-chevron" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><polyline points="6 9 12 15 18 9"></polyline></svg>
    </button>
  );
}

function NavigationMenuContent({ className, style, children, ...props }) {
  const bar = React.useContext(NavMenuCtx);
  const item = React.useContext(NavItemCtx);
  const isOpen = !!bar && !!item && bar.openId === item.id;
  if (!isOpen) return null;
  return <div className={cx('hbx-navmenu-content', className)} style={style} {...props}>{children}</div>;
}

function NavigationMenuLink({ topLevel, className, style, children, ...props }) {
  return <a className={cx('hbx-navmenu-link', topLevel && 'hbx-navmenu-link--top', className)} style={style} {...props}>{children}</a>;
}
function NavigationMenuLinkDescription({ className, style, children, ...props }) { return <span className={cx('hbx-navmenu-link-desc', className)} style={style} {...props}>{children}</span>; }

NavigationMenu.List = NavigationMenuList;
NavigationMenu.Item = NavigationMenuItem;
NavigationMenu.Trigger = NavigationMenuTrigger;
NavigationMenu.Content = NavigationMenuContent;
NavigationMenu.Link = NavigationMenuLink;
NavigationMenu.LinkDescription = NavigationMenuLinkDescription;

export { NavigationMenu };
