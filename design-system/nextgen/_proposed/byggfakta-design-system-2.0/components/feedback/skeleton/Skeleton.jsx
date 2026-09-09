import * as React from 'react';
import { injectCSS, cx } from '../../shared/style-utils.js';

injectCSS('hbx-skeleton-css', `
@keyframes hbx-pulse{0%,100%{opacity:1}50%{opacity:.5}}
.hbx-skeleton{border-radius:var(--radius-md);background:var(--accent);animation:hbx-pulse 2s cubic-bezier(.4,0,.6,1) infinite}
`);

function Skeleton({ className, style, ...props }) {
  return <div data-slot="skeleton" className={cx('hbx-skeleton', className)} style={style} {...props} />;
}

export { Skeleton };
