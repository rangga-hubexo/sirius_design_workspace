import * as React from 'react';
import { injectCSS } from '../../shared/style-utils.js';

injectCSS('hbx-collapsible-css', `
.hbx-collapsible-content{display:grid;grid-template-rows:0fr;transition:grid-template-rows var(--duration-enter) var(--ease-out)}
@media (prefers-reduced-motion:reduce){.hbx-collapsible-content{transition:none}}
.hbx-collapsible-content[data-state=open]{grid-template-rows:1fr}
.hbx-collapsible-content-inner{overflow:hidden}
`);

const CollapsibleCtx = React.createContext(null);

function Collapsible({ open, defaultOpen, onOpenChange, disabled, className, style, children, ...props }) {
  const [internal, setInternal] = React.useState(!!defaultOpen);
  const isControlled = open !== undefined;
  const current = isControlled ? open : internal;
  const setOpen = (v) => { if (!isControlled) setInternal(v); onOpenChange && onOpenChange(v); };
  return (
    <CollapsibleCtx.Provider value={{ open: current, setOpen, disabled }}>
      <div data-slot="collapsible" data-state={current ? 'open' : 'closed'} className={className} style={style} {...props}>{children}</div>
    </CollapsibleCtx.Provider>
  );
}

function CollapsibleTrigger({ asChild, children, className, style, ...props }) {
  const ctx = React.useContext(CollapsibleCtx);
  const onClick = () => ctx && !ctx.disabled && ctx.setOpen(!ctx.open);
  if (asChild && React.isValidElement(children)) {
    return React.cloneElement(children, { onClick: (e) => { children.props.onClick && children.props.onClick(e); onClick(); }, 'data-state': ctx && ctx.open ? 'open' : 'closed' });
  }
  return <button type="button" data-slot="collapsible-trigger" data-state={ctx && ctx.open ? 'open' : 'closed'} disabled={ctx && ctx.disabled} className={className} style={style} onClick={onClick} {...props}>{children}</button>;
}

function CollapsibleContent({ className, style, children, ...props }) {
  const ctx = React.useContext(CollapsibleCtx);
  const open = !!ctx && ctx.open;
  return (
    <div data-slot="collapsible-content" data-state={open ? 'open' : 'closed'} className="hbx-collapsible-content">
      <div className="hbx-collapsible-content-inner">
        <div className={className} style={style} {...props}>{children}</div>
      </div>
    </div>
  );
}

Collapsible.Trigger = CollapsibleTrigger;
Collapsible.Content = CollapsibleContent;

export { Collapsible };
