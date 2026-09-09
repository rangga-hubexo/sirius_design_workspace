Clickable rounded chip — removable filter tags, selectable keyword chips. Visually similar to `Badge` but is a real `<button>`; use `Badge` for a non-interactive status label.

Variants: `default` (forest green fill), `secondary` (earth fill, hover reveals white + border), `outline` (white + 1px border at rest, hover fills `--accent`) — use `outline` on earth/muted surfaces where `secondary` would disappear. In the repo `outline` corresponds to `variant="secondary"` + `className="border-border bg-background"` (filter badges, copilot suggestion chips); here it is a named variant.

```jsx
<Pill>Sustainable buildings <i data-lucide="x"/></Pill>
<Pill variant="secondary" onClick={clear}>Stockholm ×</Pill>
<Pill variant="outline" onClick={clear}>Region: Stockholm <i data-lucide="circle-x"/></Pill>
```
