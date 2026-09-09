import * as React from 'react';
import { injectCSS, cx } from '../../shared/style-utils.js';

injectCSS('hbx-textarea-css', `
.hbx-textarea{display:flex;min-height:64px;width:100%;border-radius:8px;border:1px solid var(--input);background:var(--background);padding:8px 12px;font:var(--type-body-sm);color:var(--foreground);box-shadow:var(--shadow-xs);outline:none;resize:none;transition:border-color 150ms,box-shadow 150ms;box-sizing:border-box}
.hbx-textarea::placeholder{color:var(--muted-foreground)}
.hbx-textarea:focus{border-color:var(--ring);box-shadow:var(--focus-ring)}
.hbx-textarea:disabled{cursor:not-allowed;opacity:.5}
.hbx-textarea[aria-invalid=true]{border-color:var(--destructive)}
.hbx-textarea[aria-invalid=true]:focus{box-shadow:var(--focus-ring-destructive)}
`);

function Textarea({ style, className, ...props }) {
  return <textarea data-slot="textarea" className={cx('hbx-textarea', className)} style={style} {...props} />;
}

export { Textarea };
