import * as React from 'react';
import { injectCSS, cx } from '../../shared/style-utils.js';

injectCSS('hbx-separator-css', `
.hbx-separator{flex-shrink:0;background:var(--border);border:0;margin:0}
.hbx-separator[data-orientation=horizontal]{height:1px;width:100%}
.hbx-separator[data-orientation=vertical]{width:1px;height:100%}
`);

function Separator({ orientation = 'horizontal', decorative = true, className, style, ...props }) {
  return (
    <div
      role={decorative ? 'none' : 'separator'}
      aria-orientation={decorative ? undefined : orientation}
      data-orientation={orientation}
      className={cx('hbx-separator', className)}
      style={style}
      {...props}
    />
  );
}

export { Separator };
