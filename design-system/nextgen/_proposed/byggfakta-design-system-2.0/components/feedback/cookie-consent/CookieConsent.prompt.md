Bottom-anchored cookie notice, built on `Card`. `default` is a full card with header/footer; `small` is a single-row banner for a lighter touch.

```jsx
<CookieConsent policyUrl="/legal/cookies" onAccept={savePrefs} onDecline={rejectAll} />
<CookieConsent variant="small" onAccept={savePrefs} onDecline={rejectAll} />
```

Divergence: the source persists the decision to a cookie and only mounts once via a `useCookieConsent` hook — this port is presentation-only and always renders; gate it with the consuming app's own `open`/mounted condition (e.g. `{!hasConsented && <CookieConsent .../>}`).
