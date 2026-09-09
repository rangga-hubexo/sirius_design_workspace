Read-only renderer for a Tiptap-shaped rich-text JSON document (paragraphs, hard breaks, @mentions) — for displaying user-authored comments, notes, or descriptions captured elsewhere with a rich editor.

```jsx
<RichText document={{
  type: 'doc',
  content: [{ type: 'paragraph', content: [
    { type: 'text', text: 'Assigned to ' },
    { type: 'mention', attrs: { id: 'u_2', label: '@Anna Svensson' } },
    { type: 'text', text: ' for review.' },
  ]}],
}} />
```

Pass `renderMention` to customize the mention chip (defaults to a plain accent-colored, medium-weight span). An empty paragraph node renders a blank line, matching the source editor's convention for deliberate spacing.
