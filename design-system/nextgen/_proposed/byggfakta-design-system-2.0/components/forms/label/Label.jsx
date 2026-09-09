import * as React from 'react';
import { injectCSS, cx } from '../../shared/style-utils.js';

injectCSS('hbx-label-css', `
.hbx-label{display:inline-flex;align-items:center;gap:8px;line-height:1;cursor:pointer;user-select:none;color:var(--foreground);font-family:var(--font-sans)}
.hbx-label[data-disabled=true]{cursor:not-allowed;opacity:.5}
.hbx-label--sm{font-size:14px}
.hbx-label--base{font-size:16px}
.hbx-label--normal{font-weight:var(--font-weight-normal)}
.hbx-label--medium{font-weight:var(--font-weight-medium)}
`);

function Label({ size = 'sm', weight = 'medium', disabled, children, htmlFor, style, className, ...props }) {
  return (
    <label htmlFor={htmlFor} className={cx(`hbx-label hbx-label--${size} hbx-label--${weight}`, className)} data-disabled={disabled || undefined} style={style} {...props}>
      {children}
    </label>
  );
}

export { Label };
