import * as React from 'react';
import { injectCSS, cx } from '../../shared/style-utils.js';

injectCSS('hbx-rich-text-css', `
.hbx-rich-text{display:flex;flex-direction:column;gap:8px;font:var(--type-body-sm);color:var(--foreground)}
.hbx-rich-text p{margin:0}
.hbx-rich-text [data-type=mention]{color:var(--accent-foreground);font-weight:var(--font-weight-medium)}
`);

function defaultRenderMention(mention) {
  return <span data-type="mention" data-id={mention.id}>{mention.label}</span>;
}

function isParagraphEmpty(node) {
  return node.type === 'paragraph' && (!node.content || node.content.length === 0);
}

function renderInline(node, key, renderMention) {
  if (node.type === 'text') return node.text;
  if (node.type === 'hardBreak') return <br key={key} />;
  if (node.type === 'mention') return <React.Fragment key={key}>{renderMention(node.attrs)}</React.Fragment>;
  return null;
}

function RichText({ document, renderMention = defaultRenderMention, className, style, ...props }) {
  const blocks = (document && document.content) || [];
  return (
    <div data-slot="rich-text" className={cx('hbx-rich-text', className)} style={style} {...props}>
      {blocks.map((node, i) => (
        <p key={i}>{isParagraphEmpty(node) ? <br /> : node.content.map((inline, j) => renderInline(inline, j, renderMention))}</p>
      ))}
    </div>
  );
}

export { RichText };
