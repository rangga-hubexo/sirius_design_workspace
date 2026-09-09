import * as React from 'react';
import { Heading } from '../../content/text/Heading.jsx';
import { Body } from '../../content/text/Body.jsx';

function ContentEmptyState({ title, description, align = 'center', children, className, style, ...props }) {
  const isCenter = align === 'center';
  return (
    <section className={className} style={{ display: 'flex', flexDirection: 'column', maxWidth: 384, margin: isCenter ? '0 auto' : 0, alignItems: isCenter ? 'center' : 'flex-start', ...style }} {...props}>
      <div style={{ display: 'flex', flexDirection: 'column', gap: 8, alignItems: isCenter ? 'center' : 'flex-start', textAlign: isCenter ? 'center' : 'left' }}>
        <Heading as="h2">{title}</Heading>
        <Body color="muted">{description}</Body>
      </div>
      {children && <div style={{ display: 'flex', flexDirection: 'column', gap: 16, paddingTop: 16 }}>{children}</div>}
    </section>
  );
}

export { ContentEmptyState };
