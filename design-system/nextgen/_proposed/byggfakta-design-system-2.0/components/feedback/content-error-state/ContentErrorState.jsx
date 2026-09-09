import * as React from 'react';
import { Heading } from '../../content/text/Heading.jsx';
import { Body } from '../../content/text/Body.jsx';

function TriangleAlert() {
  return <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" width="24" height="24"><path d="M12 9v4"></path><path d="M10.3 3.86 1.82 18a2 2 0 0 0 1.71 3h16.94a2 2 0 0 0 1.71-3L14.7 3.86a2 2 0 0 0-3.4 0Z"></path><path d="M12 17h.01"></path></svg>;
}

function ContentErrorState({ title, description, align = 'center', showIcon = true, children, className, style, ...props }) {
  const isCenter = align === 'center';
  return (
    <section className={className} style={{ display: 'flex', flexDirection: 'column', gap: 16, maxWidth: 384, margin: isCenter ? '0 auto' : 0, alignItems: isCenter ? 'center' : 'flex-start', ...style }} {...props}>
      {showIcon && (
        <div style={{ display: 'flex', width: 48, height: 48, flexShrink: 0, alignItems: 'center', justifyContent: 'center', borderRadius: 9999, background: 'var(--muted)', color: 'var(--muted-foreground)' }}>
          <TriangleAlert />
        </div>
      )}
      <div style={{ display: 'flex', flexDirection: 'column', gap: 8, alignItems: isCenter ? 'center' : 'flex-start', textAlign: isCenter ? 'center' : 'left' }}>
        <Heading as="h2">{title}</Heading>
        <Body color="muted">{description}</Body>
      </div>
      {children && <div style={{ display: 'flex', flexDirection: 'column', gap: 16, paddingTop: 16 }}>{children}</div>}
    </section>
  );
}

export { ContentErrorState };
