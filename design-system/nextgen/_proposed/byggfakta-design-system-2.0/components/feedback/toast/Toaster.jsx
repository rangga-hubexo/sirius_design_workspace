import * as React from 'react';
import { injectCSS, cx } from '../../shared/style-utils.js';
import { injectMotion, exitMs } from '../../shared/motion.js';

injectMotion();

injectCSS('hbx-toast-css', `
.hbx-toaster{position:fixed;z-index:100;display:flex;flex-direction:column;gap:8px;width:356px;pointer-events:none;box-sizing:border-box}
/* Toasts enter and leave towards their own screen edge — a bottom-anchored
   toast must not slide down into the edge it is docked against. */
.hbx-toaster{--toast-y:-8px}
.hbx-toaster--bottom{--toast-y:8px}
.hbx-toast{display:flex;align-items:flex-start;gap:10px;width:100%;border-radius:var(--radius-lg);border:1px solid var(--border);background:var(--popover);color:var(--popover-foreground);padding:14px 16px;box-shadow:var(--shadow-popover);pointer-events:auto;box-sizing:border-box;opacity:1;transform:translateY(0) scale(1);transition:opacity var(--duration-enter) var(--ease-out),transform var(--duration-enter) var(--ease-out)}
@starting-style{.hbx-toast{opacity:0;transform:translateY(var(--toast-y)) scale(.96)}}
.hbx-toast[data-state=closed]{opacity:0;transform:translateY(var(--toast-y)) scale(.96);transition-duration:var(--duration-exit)}
.hbx-toast-icon{flex-shrink:0;width:16px;height:16px;margin-top:2px;display:flex}
.hbx-toast-icon svg{width:16px;height:16px;display:block}
.hbx-toast--success .hbx-toast-icon{color:var(--success)}
.hbx-toast--error .hbx-toast-icon{color:var(--destructive)}
.hbx-toast--info .hbx-toast-icon{color:var(--info)}
.hbx-toast--warning .hbx-toast-icon{color:var(--warning)}
.hbx-toast--loading .hbx-toast-icon{color:var(--muted-foreground)}
.hbx-toast-body{flex:1;min-width:0;display:flex;flex-direction:column;gap:2px}
.hbx-toast-message{font:var(--type-body-sm-medium);color:var(--foreground)}
.hbx-toast-desc{font:var(--type-body-sm);color:var(--muted-foreground)}
.hbx-toast-close{flex-shrink:0;display:inline-flex;align-items:center;justify-content:center;width:20px;height:20px;border:0;background:none;color:var(--muted-foreground);cursor:pointer;border-radius:4px;margin:-2px -4px 0 0;padding:0}
.hbx-toast-close{transition:background-color var(--duration-color) var(--ease-out)}
@media (hover:hover) and (pointer:fine){.hbx-toast-close:hover{background:var(--secondary)}}
.hbx-toast-close svg{width:14px;height:14px;display:block}
.hbx-toast-spinner{display:inline-block;width:16px;height:16px;border-radius:50%;border:2px solid currentColor;border-right-color:transparent;animation:hbx-spin var(--spin-duration) linear infinite}
@media (prefers-reduced-motion:reduce){.hbx-toast,.hbx-toast[data-state=closed]{transform:none}}
`);

let toasts = [];
let listeners = [];
function notify() { listeners.forEach((l) => l(toasts)); }
function dismiss(id) {
  const leaving = id ? toasts.filter((t) => t.id === id) : toasts;
  if (!leaving.length) return;
  const ids = leaving.map((t) => t.id);
  toasts = toasts.map((t) => (ids.includes(t.id) ? { ...t, exiting: true } : t));
  notify();
  window.setTimeout(() => { toasts = toasts.filter((t) => !ids.includes(t.id)); notify(); }, exitMs());
}
function addToast(type, message, opts = {}) {
  const id = opts.id || Math.random().toString(36).slice(2);
  const t = { id, type, message, description: opts.description };
  // Keep exiting toasts in the list — their own timer removes them. Dropping
  // them here killed the exit animation whenever a new toast arrived.
  toasts = [t, ...toasts.filter((x) => x.id !== id)];
  notify();
  if (type !== 'loading' && opts.duration !== Infinity) {
    window.setTimeout(() => dismiss(id), opts.duration || 3500);
  }
  return id;
}

const Toast = {
  success: (m, o) => addToast('success', m, o),
  error: (m, o) => addToast('error', m, o),
  info: (m, o) => addToast('info', m, o),
  warning: (m, o) => addToast('warning', m, o),
  loading: (m, o) => addToast('loading', m, o),
  message: (m, o) => addToast('message', m, o),
  dismiss,
};

function useToastList() {
  const [list, setList] = React.useState(toasts);
  React.useEffect(() => {
    listeners.push(setList);
    return () => { listeners = listeners.filter((l) => l !== setList); };
  }, []);
  return list;
}

const ICONS = {
  success: <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M21.801 10A10 10 0 1 1 17 3.335"></path><path d="m9 11 3 3L22 4"></path></svg>,
  error: <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><circle cx="12" cy="12" r="10"></circle><path d="m15 9-6 6"></path><path d="m9 9 6 6"></path></svg>,
  info: <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><circle cx="12" cy="12" r="10"></circle><path d="M12 16v-4"></path><path d="M12 8h.01"></path></svg>,
  warning: <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M12 9v4"></path><path d="M10.3 3.86 1.82 18a2 2 0 0 0 1.71 3h16.94a2 2 0 0 0 1.71-3L14.7 3.86a2 2 0 0 0-3.4 0Z"></path><path d="M12 17h.01"></path></svg>,
  loading: <span className="hbx-toast-spinner"></span>,
};

function Toaster({ position = 'top-right', className, style, ...props }) {
  const list = useToastList();
  const pos = {
    'top-right': { top: 16, right: 16 },
    'top-left': { top: 16, left: 16 },
    'bottom-right': { bottom: 16, right: 16 },
    'bottom-left': { bottom: 16, left: 16 },
  }[position] || { top: 16, right: 16 };
  const edge = String(position).startsWith('bottom') ? 'bottom' : 'top';
  return (
    <div className={cx('hbx-toaster', `hbx-toaster--${edge}`, className)} style={{ ...pos, ...style }} {...props}>
      {list.map((t) => (
        <div key={t.id} role="status" data-state={t.exiting ? 'closed' : 'open'} className={cx('hbx-toast', `hbx-toast--${t.type}`)}>
          {ICONS[t.type] && <span className="hbx-toast-icon">{ICONS[t.type]}</span>}
          <div className="hbx-toast-body">
            <div className="hbx-toast-message">{t.message}</div>
            {t.description && <div className="hbx-toast-desc">{t.description}</div>}
          </div>
          <button type="button" className="hbx-toast-close" aria-label="Dismiss" onClick={() => dismiss(t.id)}>
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><line x1="18" y1="6" x2="6" y2="18"></line><line x1="6" y1="6" x2="18" y2="18"></line></svg>
          </button>
        </div>
      ))}
    </div>
  );
}

export { Toaster, Toast };
