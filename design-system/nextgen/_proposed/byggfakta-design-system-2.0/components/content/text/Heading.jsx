import * as React from 'react';

const AS_SIZE = { h1: [30, '1.1'], h2: [20, '1.1'], h3: [18, '1.1'], h4: [16, '1.1'], h5: [14, '1.15'] };
const SIZE = { '7xl': [72, '1'], '3xl': [30, '1.1'], '2xl': [24, '1.1'], base: [16, '1.1'], sm: [14, '1.15'], xs: [12, '1.15'] };
const COLOR = { foreground: 'var(--foreground)', card: 'var(--card-foreground)', popover: 'var(--popover-foreground)', primary: 'var(--primary-foreground)', secondary: 'var(--secondary-foreground)', muted: 'var(--muted-foreground)', accent: 'var(--accent-foreground)', destructive: 'var(--destructive-foreground)', error: 'var(--error-foreground)' };

function Heading({ as = 'h1', size, text, weight = 'medium', color = 'foreground', lines, className, style, children, ...props }) {
  const [fs, lh] = SIZE[size] || AS_SIZE[as] || AS_SIZE.h1;
  const Comp = as;
  const clamp = lines ? { display: '-webkit-box', WebkitBoxOrient: 'vertical', WebkitLineClamp: lines, overflow: 'hidden', wordBreak: 'break-word' } : null;
  return (
    <Comp className={className} style={{ margin: 0, fontFamily: 'var(--font-sans)', fontSize: fs, lineHeight: lh, fontWeight: weight === 'normal' ? 'var(--font-weight-normal)' : 'var(--font-weight-medium)', color: COLOR[color] || COLOR.foreground, ...clamp, ...style }} {...props}>
      {text ?? children}
    </Comp>
  );
}

export { Heading };
