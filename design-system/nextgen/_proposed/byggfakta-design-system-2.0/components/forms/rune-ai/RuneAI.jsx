import * as React from 'react';
import { injectCSS, cx } from '../../shared/style-utils.js';

injectCSS('hbx-rune-ai-css', `
.hbx-rune-ai-wrap{display:flex;flex-direction:column;gap:16px;width:100%;box-sizing:border-box}
.hbx-rune-ai{display:flex;flex-direction:column;gap:24px;width:100%;min-height:180px;border-radius:16px;background:var(--background);box-shadow:var(--shadow-xs);padding:24px;box-sizing:border-box}
.hbx-rune-ai-body{display:flex;flex:1;flex-direction:column;gap:14px;width:100%;min-height:0}
.hbx-rune-ai-icon{width:24px;height:24px;color:var(--foreground);flex-shrink:0;display:flex}
.hbx-rune-ai-icon svg{width:24px;height:24px;display:block}
.hbx-rune-ai-textarea{flex:1;width:100%;border:none;background:none;outline:none;resize:none;font:400 16px/1.5 var(--font-sans);color:var(--foreground);box-sizing:border-box}
.hbx-rune-ai-textarea::placeholder{color:var(--muted-foreground)}
.hbx-rune-ai-footer{display:flex;width:100%;justify-content:flex-end}
.hbx-rune-ai-submit{display:flex;align-items:center;justify-content:center;width:36px;height:36px;flex-shrink:0;border-radius:9999px;border:1px solid var(--border);background:var(--background);color:var(--secondary-foreground);cursor:pointer;transition:background-color 150ms}
.hbx-rune-ai-submit:hover:not(:disabled){background:var(--secondary)}
.hbx-rune-ai-submit:disabled{opacity:.4;cursor:not-allowed}
.hbx-rune-ai-submit svg{width:16px;height:16px;display:block}
.hbx-rune-ai-suggestions{display:flex;flex-wrap:wrap;gap:8px;width:100%}
.hbx-rune-ai-suggestion{border-radius:9999px;border:1px solid transparent;background:var(--card);color:var(--secondary-foreground);font-size:14px;font-weight:400;padding:6px 10px;cursor:pointer;font-family:var(--font-sans)}
.hbx-rune-ai-suggestion:hover{border-color:var(--border);background:var(--background)}
`);

function ArrowUpIcon() { return <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="m5 12 7-7 7 7"></path><path d="M12 19V5"></path></svg>; }
function SparklesIcon() {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <path fill="currentColor" d="M9.937 15.5A2 2 0 0 0 8.5 14.063l-6.135-1.582a.5.5 0 0 1 0-.962L8.5 9.936A2 2 0 0 0 9.937 8.5l1.582-6.135a.5.5 0 0 1 .963 0L14.063 8.5A2 2 0 0 0 15.5 9.937l6.135 1.581a.5.5 0 0 1 0 .964L15.5 14.063a2 2 0 0 0-1.437 1.437l-1.582 6.135a.5.5 0 0 1-.963 0z"></path>
      <path d="M20 3v4"></path>
      <path d="M22 5h-4"></path>
      <path d="M4 17v2"></path>
      <path d="M5 18H3"></path>
    </svg>
  );
}

function RuneAI({ value, onChange, placeholder = 'What kind of project are you looking for?', onSubmit, suggestions, onSuggestionSelect, disabled, className, style, ...props }) {
  const hasValue = !!(value && String(value).trim());
  return (
    <div className={cx('hbx-rune-ai-wrap', className)} style={style}>
      <div className="hbx-rune-ai">
        <div className="hbx-rune-ai-body">
          <span className="hbx-rune-ai-icon"><SparklesIcon /></span>
          <textarea
            className="hbx-rune-ai-textarea"
            value={value}
            placeholder={placeholder}
            disabled={disabled}
            onChange={(e) => onChange && onChange(e.target.value)}
            onKeyDown={(e) => { if (e.key === 'Enter' && !e.shiftKey) { e.preventDefault(); hasValue && onSubmit && onSubmit(value); } }}
            {...props}
          />
        </div>
        <div className="hbx-rune-ai-footer">
          <button type="button" className="hbx-rune-ai-submit" aria-label="Submit" disabled={!hasValue} onClick={() => onSubmit && onSubmit(value)}>
            <ArrowUpIcon />
          </button>
        </div>
      </div>
      {suggestions && suggestions.length > 0 && (
        <div className="hbx-rune-ai-suggestions">
          {suggestions.map((s) => (
            <button key={s} type="button" className="hbx-rune-ai-suggestion" onClick={() => (onSuggestionSelect ? onSuggestionSelect(s) : onChange && onChange(s))}>{s}</button>
          ))}
        </div>
      )}
    </div>
  );
}

export { RuneAI };
