Static, inline banner for a persistent message on the page (a page-level warning, an inline form-level error summary). For a transient auto-dismissing message, use `Toast` instead.

```jsx
<Alert variant="warning" icon={<i data-lucide="triangle-alert"/>}>
  <Alert.Title>Subscription expiring soon</Alert.Title>
  <Alert.Description>Your plan renews in 3 days. Update billing to avoid interruption.</Alert.Description>
</Alert>
```

`default` (unlike other variants) has a visible border since it's a white-on-white surface otherwise.
