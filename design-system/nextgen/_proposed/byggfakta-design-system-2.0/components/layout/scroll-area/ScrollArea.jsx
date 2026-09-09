import * as React from 'react';
import { injectCSS, cx } from '../../shared/style-utils.js';

injectCSS('hbx-scroll-area-css', `
.hbx-scroll-area{position:relative;overflow:auto;scrollbar-width:thin;scrollbar-color:var(--border) transparent}
.hbx-scroll-area::-webkit-scrollbar{width:10px;height:10px}
.hbx-scroll-area::-webkit-scrollbar-track{background:transparent}
.hbx-scroll-area::-webkit-scrollbar-thumb{background:var(--border);border-radius:9999px;border:2px solid var(--background);background-clip:padding-box}
.hbx-scroll-area::-webkit-scrollbar-thumb:hover{background:var(--muted-foreground);background-clip:padding-box}
`);

function ScrollArea({ children, className, style, ...props }) {
  return <div className={cx('hbx-scroll-area', className)} style={style} {...props}>{children}</div>;
}

export { ScrollArea };
