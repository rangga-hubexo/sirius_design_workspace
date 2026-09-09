import * as React from 'react';

const SIZE = { '8xl': [96, '1'], '6xl': [60, '1'], '3xl': [30, '1'], '2xl': [24, '1'], sm: [14, '20px'], base: [16, '24px'] };
const COLOR = { foreground: 'var(--foreground)', card: 'var(--card-foreground)', popover: 'var(--popover-foreground)', primary: 'var(--primary-foreground)', secondary: 'var(--secondary-foreground)', muted: 'var(--muted-foreground)', accent: 'var(--accent-foreground)', destructive: 'var(--destructive-foreground)', error: 'var(--error-foreground)' };

function Body({ as = 'p', text, size = 'base', weight = 'normal', color = 'foreground', lines, className, style, children, ...props }) {
  const [fs, lh] = SIZE[size] || SIZE.base;
  const Comp = as;
  const clamp = lines ? { display: '-webkit-box', WebkitBoxOrient: 'vertical', WebkitLineClamp: lines, overflow: 'hidden', wordBreak: 'break-word' } : null;
  return (
    <Comp className={className} style={{ margin: 0, fontFamily: 'var(--font-sans)', fontSize: fs, lineHeight: lh, fontWeight: weight === 'medium' ? 'var(--font-weight-medium)' : 'var(--font-weight-normal)', color: COLOR[color] || COLOR.foreground, ...clamp, ...style }} {...props}>
      {text ?? children}
    </Comp>
  );
}

export { Body };
