One-time-code entry — verification codes, 2FA. Digit boxes are display-only; a transparent real `<input>` overlays them and handles typing, paste, and backspace natively.

```jsx
<InputOtp length={6} value={code} onChange={setCode} groupSize={3} />
```
