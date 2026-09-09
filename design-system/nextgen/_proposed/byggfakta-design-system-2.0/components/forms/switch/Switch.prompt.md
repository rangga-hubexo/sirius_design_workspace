Binary on/off toggle for settings rows. Note the shipped-code divergence: the checked track is `--success` green, not the primary near-black — always use the real token, don't "fix" it to primary.

```jsx
<Switch checked={emailAlerts} onCheckedChange={setEmailAlerts} />
```
