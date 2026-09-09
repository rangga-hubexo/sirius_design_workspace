import * as React from 'react';
import { cx } from '../../shared/style-utils.js';

function CopyButton({ value, iconSize = 14, tooltipLabel = 'Copy', successMessage = 'Copied', onClick, className, style, ...props }) {
  const [copied, setCopied] = React.useState(false);
  const [hover, setHover] = React.useState(false);

  const handleClick = (e) => {
    onClick && onClick(e);
    navigator.clipboard && navigator.clipboard.writeText(value);
    setCopied(true);
    window.setTimeout(() => setCopied(false), 1500);
  };

  return (
    <span style={{ position: 'relative', display: 'inline-flex' }} onMouseEnter={() => setHover(true)} onMouseLeave={() => setHover(false)}>
      <button
        type="button"
        onClick={handleClick}
        className={cx(className)}
        style={{ position: 'relative', display: 'inline-flex', minWidth: 24, minHeight: 24, alignItems: 'center', justifyContent: 'center', margin: -6, padding: 6, border: 0, background: 'none', cursor: 'pointer', color: 'var(--muted-foreground)', ...style }}
        {...props}
      >
        {copied ? (
          <svg width={iconSize} height={iconSize} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"><polyline points="20 6 9 17 4 12"></polyline></svg>
        ) : (
          <svg width={iconSize} height={iconSize} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><rect x="9" y="9" width="13" height="13" rx="2"></rect><path d="M5 15H4a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2h9a2 2 0 0 1 2 2v1"></path></svg>
        )}
      </button>
      {hover && (
        <span style={{ position: 'absolute', bottom: 'calc(100% + 8px)', left: '50%', transform: 'translateX(-50%)', whiteSpace: 'nowrap', zIndex: 10, borderRadius: 6, background: 'var(--primary)', color: 'var(--primary-foreground)', padding: '6px 10px', font: 'var(--type-caption-medium)', boxShadow: 'var(--shadow-sm)', pointerEvents: 'none' }}>
          {copied ? successMessage : tooltipLabel}
        </span>
      )}
    </span>
  );
}

export { CopyButton };
