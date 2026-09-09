import * as React from 'react';
import { injectCSS, cx } from '../../shared/style-utils.js';

injectCSS('hbx-accordion-css', `
.hbx-accordion-item{border-bottom:1px solid var(--border)}
.hbx-accordion-item:last-child{border-bottom:0}
.hbx-accordion-header{display:flex}
.hbx-accordion-trigger{flex:1;display:flex;align-items:flex-start;justify-content:space-between;gap:16px;border-radius:var(--radius-md);padding:16px 0;text-align:left;font:var(--type-body-sm-medium);color:var(--foreground);background:none;border:0;cursor:pointer;outline:none}
@media (hover:hover) and (pointer:fine){.hbx-accordion-trigger:hover{text-decoration:underline}}
.hbx-accordion-trigger:disabled{pointer-events:none;opacity:.5}
.hbx-accordion-chevron{width:16px;height:16px;flex-shrink:0;color:var(--muted-foreground);transition:transform var(--duration-enter) var(--ease-out);margin-top:2px}
.hbx-accordion-trigger[data-state=open] .hbx-accordion-chevron{transform:rotate(180deg)}
.hbx-accordion-content{display:grid;grid-template-rows:0fr;transition:grid-template-rows var(--duration-enter) var(--ease-out);font:var(--type-body-sm)}
@media (prefers-reduced-motion:reduce){.hbx-accordion-content{transition:none}.hbx-accordion-chevron{transition:none}}
.hbx-accordion-content[data-state=open]{grid-template-rows:1fr}
.hbx-accordion-content-inner{overflow:hidden}
.hbx-accordion-content-body{padding-bottom:16px;color:var(--foreground)}
`);

const AccordionCtx = React.createContext(null);
const ItemCtx = React.createContext(null);

function Accordion({ type = 'single', collapsible = true, value, defaultValue, onValueChange, className, style, children, ...props }) {
  const [internal, setInternal] = React.useState(defaultValue !== undefined ? defaultValue : (type === 'multiple' ? [] : undefined));
  const isControlled = value !== undefined;
  const current = isControlled ? value : internal;
  const toggle = (itemValue) => {
    let next;
    if (type === 'multiple') {
      const arr = Array.isArray(current) ? current : [];
      next = arr.includes(itemValue) ? arr.filter((v) => v !== itemValue) : [...arr, itemValue];
    } else {
      next = current === itemValue ? (collapsible ? undefined : current) : itemValue;
    }
    if (!isControlled) setInternal(next);
    onValueChange && onValueChange(next);
  };
  const isOpen = (itemValue) => (type === 'multiple' ? Array.isArray(current) && current.includes(itemValue) : current === itemValue);
  return (
    <AccordionCtx.Provider value={{ isOpen, toggle }}>
      <div data-slot="accordion" className={className} style={style} {...props}>{children}</div>
    </AccordionCtx.Provider>
  );
}

function AccordionItem({ value, disabled, className, style, children, ...props }) {
  return (
    <ItemCtx.Provider value={{ value, disabled }}>
      <div data-slot="accordion-item" className={cx('hbx-accordion-item', className)} style={style} {...props}>{children}</div>
    </ItemCtx.Provider>
  );
}

function AccordionTrigger({ className, style, children, ...props }) {
  const accordionCtx = React.useContext(AccordionCtx);
  const itemCtx = React.useContext(ItemCtx);
  const open = accordionCtx && itemCtx ? accordionCtx.isOpen(itemCtx.value) : false;
  return (
    <div className="hbx-accordion-header">
      <button type="button" data-slot="accordion-trigger" data-state={open ? 'open' : 'closed'} disabled={itemCtx && itemCtx.disabled} className={cx('hbx-accordion-trigger', className)} onClick={() => accordionCtx && itemCtx && accordionCtx.toggle(itemCtx.value)} style={style} {...props}>
        {children}
        <svg className="hbx-accordion-chevron" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><polyline points="6 9 12 15 18 9"></polyline></svg>
      </button>
    </div>
  );
}

function AccordionContent({ className, style, children, ...props }) {
  const accordionCtx = React.useContext(AccordionCtx);
  const itemCtx = React.useContext(ItemCtx);
  const open = accordionCtx && itemCtx ? accordionCtx.isOpen(itemCtx.value) : false;
  return (
    <div data-slot="accordion-content" data-state={open ? 'open' : 'closed'} className="hbx-accordion-content">
      <div className="hbx-accordion-content-inner">
        <div className={cx('hbx-accordion-content-body', className)} style={style} {...props}>{children}</div>
      </div>
    </div>
  );
}

Accordion.Item = AccordionItem;
Accordion.Trigger = AccordionTrigger;
Accordion.Content = AccordionContent;

export { Accordion };
