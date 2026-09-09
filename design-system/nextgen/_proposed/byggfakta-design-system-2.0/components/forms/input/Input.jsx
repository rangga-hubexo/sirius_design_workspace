import * as React from 'react';
import { injectCSS, cx } from '../../shared/style-utils.js';

injectCSS('hbx-input-css', `
.hbx-input{display:flex;height:36px;width:100%;min-width:0;border-radius:8px;border:1px solid var(--input);background:var(--background);padding:4px 12px;font:var(--type-body-sm);color:var(--foreground);box-shadow:var(--shadow-xs);outline:none;transition:border-color 150ms,box-shadow 150ms;box-sizing:border-box}
.hbx-input::placeholder{color:var(--muted-foreground)}
.hbx-input:focus{border-color:var(--ring);box-shadow:var(--focus-ring)}
.hbx-input:disabled{cursor:not-allowed;opacity:.5}
.hbx-input[aria-invalid=true]{border-color:var(--destructive)}
.hbx-input[aria-invalid=true]:focus{box-shadow:var(--focus-ring-destructive)}
`);

function Input({ style, className, ...props }) {
  return <input data-slot="input" className={cx('hbx-input', className)} style={style} {...props} />;
}

export { Input };
