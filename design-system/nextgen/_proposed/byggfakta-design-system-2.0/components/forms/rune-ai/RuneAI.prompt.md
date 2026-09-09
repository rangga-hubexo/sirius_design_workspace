# Rune AI

The AI prompt box. One shape only — a 16px-radius card on `--background` with `--shadow-xs`,
24px padding, the sparkles mark above a growing textarea, and a circular submit button bottom-right
that stays disabled until there is text. Suggestion chips sit below the card, outside it.

**Do not** use this as a search field. It is a prompt surface, not an input primitive.

```jsx
<RuneAI
  value={prompt}
  onChange={setPrompt}
  onSubmit={ask}
  suggestions={['Electrical work in Stockholm', 'Commercial projects starting in 2026']}
/>
```

Enter submits, Shift+Enter inserts a newline. Picking a suggestion fills the box unless
`onSuggestionSelect` is supplied.
