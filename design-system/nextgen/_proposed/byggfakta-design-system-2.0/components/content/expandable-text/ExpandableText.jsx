import * as React from 'react';
import { Button } from '../../core/button/Button.jsx';

function ExpandableText({ text, expandLabel = 'Show more', collapseLabel = 'Show less', previewChars, previewLines, compact = false, textClassName, className, style, ...props }) {
  const [expanded, setExpanded] = React.useState(false);
  const pRef = React.useRef(null);
  const [lineCanExpand, setLineCanExpand] = React.useState(false);
  const isLineMode = previewLines != null;

  React.useEffect(() => {
    if (isLineMode && pRef.current) {
      setLineCanExpand(pRef.current.scrollHeight > pRef.current.clientHeight + 1);
    }
  }, [isLineMode, text, previewLines]);

  const charLimit = previewChars ?? 200;
  const charCanExpand = !isLineMode && text.length > charLimit;
  const canExpand = isLineMode ? lineCanExpand : charCanExpand;
  const displayText = isLineMode ? text : (expanded || !charCanExpand ? text : `${text.slice(0, charLimit)}...`);

  return (
    <div className={className} style={{ display: 'flex', flexDirection: 'column', alignItems: 'flex-start', gap: compact ? 4 : 16, ...style }} {...props}>
      <p
        ref={pRef}
        className={textClassName}
        style={{
          margin: 0, fontFamily: 'var(--font-sans)', fontSize: 16, lineHeight: '24px', color: 'var(--foreground)', overflow: 'hidden',
          display: isLineMode ? '-webkit-box' : undefined,
          WebkitBoxOrient: isLineMode ? 'vertical' : undefined,
          WebkitLineClamp: isLineMode ? (expanded ? 999 : previewLines) : undefined,
        }}
      >
        {displayText}
      </p>
      {canExpand && (
        <Button variant="link" onClick={() => setExpanded((e) => !e)}>
          {expanded ? collapseLabel : expandLabel}
          <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" style={{ transition: 'transform 200ms', transform: expanded ? 'rotate(180deg)' : 'none' }}><polyline points="6 9 12 15 18 9"></polyline></svg>
        </Button>
      )}
    </div>
  );
}

export { ExpandableText };
