import * as React from 'react';

const COLOR = { foreground: 'var(--foreground)', card: 'var(--card-foreground)', popover: 'var(--popover-foreground)', primary: 'var(--primary-foreground)', secondary: 'var(--secondary-foreground)', muted: 'var(--muted-foreground)', accent: 'var(--accent-foreground)', destructive: 'var(--destructive-foreground)', error: 'var(--error-foreground)', info: 'var(--info-foreground)' };

function Caption({ as = 'p', text, color = 'foreground', weight = 'normal', lines, className, style, children, ...props }) {
  const Comp = as;
  const clamp = lines ? { display: '-webkit-box', WebkitBoxOrient: 'vertical', WebkitLineClamp: lines, overflow: 'hidden', wordBreak: 'break-word' } : null;
  return (
    <Comp className={className} style={{ margin: 0, fontFamily: 'var(--font-sans)', fontSize: 12, lineHeight: '16px', fontWeight: weight === 'medium' ? 'var(--font-weight-medium)' : 'var(--font-weight-normal)', color: COLOR[color] || COLOR.foreground, ...clamp, ...style }} {...props}>
      {text ?? children}
    </Comp>
  );
}

export { Caption };
