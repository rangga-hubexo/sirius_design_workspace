4px-radius checkbox, checked state fills solid primary (not just an outline check). Supports an indeterminate ("some selected") dash state for parent/child list selection.

```jsx
<Checkbox checked={isChecked} onCheckedChange={setIsChecked} />
<Checkbox checked="indeterminate" />
<Checkbox disabled />
```

Always pair with `Label` (click target should include the label, not just the 16px box).
