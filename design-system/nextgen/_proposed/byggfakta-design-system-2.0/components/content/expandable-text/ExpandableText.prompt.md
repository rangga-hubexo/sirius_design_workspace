Long text with a "Show more" reveal. Two truncation modes — pick one: `previewChars` (default 200, cuts mid-word with an ellipsis) or `previewLines` (clamps to N lines regardless of length, only shows the toggle if the text actually overflows).

```jsx
<ExpandableText text={project.description} previewChars={180} expandLabel="Show more" collapseLabel="Show less" />
<ExpandableText text={longBio} previewLines={3} expandLabel="Read more" collapseLabel="Read less" />
```
