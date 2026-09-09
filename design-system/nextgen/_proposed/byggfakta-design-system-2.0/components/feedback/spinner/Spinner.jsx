import * as React from 'react';
import { injectCSS, cx } from '../../shared/style-utils.js';
import { injectMotion } from '../../shared/motion.js';

injectMotion();
injectCSS('hbx-spinner-css', `
.hbx-spinner-icon{display:inline-block;flex-shrink:0;animation:hbx-spin var(--spin-duration) linear infinite}
`);

function Spinner({ size = 16, className, style, ...props }) {
  return (
    <svg role="status" aria-label="Loading" width={size} height={size} viewBox="0 0 24 24" fill="none" className={cx('hbx-spinner-icon', className)} style={style} {...props}>
      <path d="M21 12a9 9 0 1 1-6.219-8.56" stroke="currentColor" strokeWidth="2" strokeLinecap="round"></path>
    </svg>
  );
}

export { Spinner };
