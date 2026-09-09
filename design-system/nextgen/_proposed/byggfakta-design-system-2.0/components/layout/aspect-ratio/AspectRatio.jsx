import * as React from 'react';

function AspectRatio({ ratio = 1, children, className, style, ...props }) {
  return (
    <div className={className} style={{ position: 'relative', width: '100%', ...style }} {...props}>
      <div style={{ paddingBottom: `${100 / ratio}%` }}></div>
      <div style={{ position: 'absolute', inset: 0 }}>{children}</div>
    </div>
  );
}

export { AspectRatio };
