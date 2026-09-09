Pill-shaped button, the system's primary interactive control. Use for the main action in a view, form submits, dialog confirms, and toolbar actions.

```jsx
<Button onClick={save}>Create folder</Button>
<Button variant="secondary" size="sm">Cancel</Button>
<Button variant="ghost" size="icon" icon={<i data-lucide="x"/>} />
<Button variant="destructive">Delete</Button>
<Button variant="link">View all</Button>
<Button loading>Saving...</Button>
```

Variants: `default` (near-black green, inverts to mint on hover — the primary CTA), `destructive` (coral, inverts to dark red), `secondary` (bordered, white), `ghost` (no border or fill until hover), `link` (reads like a text link), `select` (bordered toggle — pass `isSelected` for the mint-filled active state, and its SVG icon fills with primary on hover/selected; this is what `SelectButton` wraps), `nude` (strips size and padding — a bare reset for wrapping arbitrary content).

Icons: pass a rendered node via `icon` (decorative, left side only — e.g. `<i data-lucide="folder-plus"/>` and call `window.lucide.createIcons()` after mount). Navigational icons (chevrons, arrows) go in `children`, to the right of the label, never in `icon`.
