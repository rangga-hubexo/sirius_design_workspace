import * as React from 'react';
import { injectCSS, cx } from '../../shared/style-utils.js';

injectCSS('hbx-resizable-css', `
.hbx-resizable-group{display:flex;width:100%;height:100%;overflow:hidden}
.hbx-resizable-group[data-direction=vertical]{flex-direction:column}
.hbx-resizable-panel{overflow:auto;min-width:0;min-height:0}
.hbx-resizable-handle{position:relative;flex-shrink:0;background:var(--border)}
.hbx-resizable-group[data-direction=horizontal] .hbx-resizable-handle{width:1px;cursor:col-resize}
.hbx-resizable-group[data-direction=vertical] .hbx-resizable-handle{height:1px;cursor:row-resize}
.hbx-resizable-handle-grip{position:absolute;top:50%;left:50%;transform:translate(-50%,-50%);display:flex;align-items:center;justify-content:center;width:16px;height:24px;border-radius:4px;border:1px solid var(--border);background:var(--background);z-index:1}
.hbx-resizable-group[data-direction=vertical] .hbx-resizable-handle-grip{width:24px;height:16px}
.hbx-resizable-handle-grip svg{width:10px;height:10px;color:var(--muted-foreground)}
`);

const ResizableCtx = React.createContext(null);

function Resizable({ direction = 'horizontal', children, className, style, ...props }) {
  const groupRef = React.useRef(null);
  const sizesRef = React.useRef(new Map());
  const [, force] = React.useReducer((c) => c + 1, 0);
  const drag = React.useRef(null);

  const onPointerMove = (e) => {
    if (!drag.current || !groupRef.current) return;
    const rect = groupRef.current.getBoundingClientRect();
    const total = direction === 'horizontal' ? rect.width : rect.height;
    const pos = direction === 'horizontal' ? e.clientX - rect.left : e.clientY - rect.top;
    const pct = Math.max(10, Math.min(90, (pos / total) * 100));
    const { beforeId, afterId, startBefore, startAfter } = drag.current;
    const delta = pct - drag.current.startPct;
    sizesRef.current.set(beforeId, Math.max(10, startBefore + delta));
    sizesRef.current.set(afterId, Math.max(10, startAfter - delta));
    force();
  };
  const onPointerUp = () => {
    drag.current = null;
    document.removeEventListener('pointermove', onPointerMove);
    document.removeEventListener('pointerup', onPointerUp);
  };
  const startDrag = (beforeId, afterId, startPct) => {
    drag.current = { beforeId, afterId, startPct, startBefore: sizesRef.current.get(beforeId), startAfter: sizesRef.current.get(afterId) };
    document.addEventListener('pointermove', onPointerMove);
    document.addEventListener('pointerup', onPointerUp);
  };

  return (
    <ResizableCtx.Provider value={{ direction, sizesRef, startDrag, groupRef }}>
      <div ref={groupRef} data-direction={direction} className={cx('hbx-resizable-group', className)} style={style} {...props}>{children}</div>
    </ResizableCtx.Provider>
  );
}

function ResizablePanel({ id, defaultSize = 50, children, className, style, ...props }) {
  const ctx = React.useContext(ResizableCtx);
  const panelId = React.useRef(id || Math.random().toString(36).slice(2)).current;
  if (ctx && !ctx.sizesRef.current.has(panelId)) ctx.sizesRef.current.set(panelId, defaultSize);
  const size = ctx ? ctx.sizesRef.current.get(panelId) : defaultSize;
  return (
    <div data-panel-id={panelId} className={cx('hbx-resizable-panel', className)} style={{ flexBasis: `${size}%`, flexGrow: 0, flexShrink: 0, ...style }} {...props}>
      {children}
    </div>
  );
}

function ResizableHandle({ withHandle = true, beforeId, afterId, className, style, ...props }) {
  const ctx = React.useContext(ResizableCtx);
  const onPointerDown = (e) => {
    if (!ctx || !ctx.groupRef.current) return;
    const rect = ctx.groupRef.current.getBoundingClientRect();
    const total = ctx.direction === 'horizontal' ? rect.width : rect.height;
    const pos = ctx.direction === 'horizontal' ? e.clientX - rect.left : e.clientY - rect.top;
    ctx.startDrag(beforeId, afterId, (pos / total) * 100);
  };
  return (
    <div className={cx('hbx-resizable-handle', className)} onPointerDown={onPointerDown} style={style} {...props}>
      {withHandle && (
        <span className="hbx-resizable-handle-grip">
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><circle cx="9" cy="12" r="1"></circle><circle cx="15" cy="12" r="1"></circle></svg>
        </span>
      )}
    </div>
  );
}

Resizable.Panel = ResizablePanel;
Resizable.Handle = ResizableHandle;
export { Resizable };
