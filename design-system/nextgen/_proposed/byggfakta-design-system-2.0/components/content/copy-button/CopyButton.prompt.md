Tiny icon-only button for copying a value next to its display (an ID, a URL, an email) — shows its own tooltip, swaps to a checkmark and "Copied" for 1.5s after a click.

```jsx
<span style={{display:'flex',alignItems:'center',gap:6}}>
  project.referenceId
  <CopyButton value={project.referenceId} tooltipLabel="Copy reference ID" successMessage="Copied!" />
</span>
```
