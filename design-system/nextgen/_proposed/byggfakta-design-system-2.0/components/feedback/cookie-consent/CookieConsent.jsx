import * as React from 'react';
import { Card } from '../../layout/card/Card.jsx';
import { Button } from '../../core/button/Button.jsx';

function CookiePolicyLink({ policyUrl, children }) {
  return <a href={policyUrl} target="_blank" rel="noopener noreferrer" style={{ color: 'var(--link)', textDecoration: 'underline', textUnderlineOffset: 4 }}>{children}</a>;
}
function CookieGlyph({ size = 16 }) {
  return <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" style={{ flexShrink: 0 }}><circle cx="12" cy="12" r="10"></circle><path d="M8.5 8.5v.01M16 15.5v.01M12 12v.01M11 17v.01M7 14v.01"></path></svg>;
}

function CookieConsent({ variant = 'default', policyUrl = '/policy', texts, onAccept, onDecline, className, style, ...props }) {
  const t = { title: 'We use cookies', descriptionPrefix: 'We use cookies to ensure you get the best experience on our website. For more information, please see our', policyLink: 'cookie policy', accept: 'Accept', decline: 'Decline', ...texts };
  const policyAnchor = <CookiePolicyLink policyUrl={policyUrl}>{t.policyLink}</CookiePolicyLink>;

  if (variant === 'small') {
    return (
      <div role="dialog" aria-label={t.title} className={className} style={{ position: 'fixed', left: 0, right: 0, bottom: 0, zIndex: 200, padding: 16, ...style }} {...props}>
        <Card py="sm" style={{ margin: '0 auto', maxWidth: 640, boxShadow: 'var(--shadow-popover)' }}>
          <Card.Content px="sm">
            <div style={{ display: 'flex', flexWrap: 'wrap', alignItems: 'center', justifyContent: 'space-between', gap: 16 }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: 8, fontSize: 14, color: 'var(--muted-foreground)' }}>
                <CookieGlyph />
                <span>{t.descriptionPrefix} {policyAnchor}.</span>
              </div>
              <div style={{ display: 'flex', gap: 8, flexShrink: 0 }}>
                <Button variant="secondary" size="sm" onClick={onDecline}>{t.decline}</Button>
                <Button size="sm" onClick={onAccept}>{t.accept}</Button>
              </div>
            </div>
          </Card.Content>
        </Card>
      </div>
    );
  }

  return (
    <div role="dialog" aria-label={t.title} className={className} style={{ position: 'fixed', left: 0, right: 0, bottom: 0, zIndex: 200, padding: 16, ...style }} {...props}>
      <Card style={{ maxWidth: 440, boxShadow: 'var(--shadow-popover)' }}>
        <Card.Header>
          <Card.Title style={{ display: 'flex', alignItems: 'center', gap: 8 }}><CookieGlyph size={18} />{t.title}</Card.Title>
          <Card.Description>{t.descriptionPrefix} {policyAnchor}.</Card.Description>
        </Card.Header>
        <Card.Footer style={{ justifyContent: 'flex-end', gap: 8 }}>
          <Button variant="secondary" onClick={onDecline}>{t.decline}</Button>
          <Button onClick={onAccept}>{t.accept}</Button>
        </Card.Footer>
      </Card>
    </div>
  );
}

export { CookieConsent };
