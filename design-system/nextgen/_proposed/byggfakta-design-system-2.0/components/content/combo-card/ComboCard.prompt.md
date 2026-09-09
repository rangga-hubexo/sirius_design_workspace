A card whose header is a combobox — pick a value at the top, the card body below shows what it drives. Ported 1:1 from the frontend's `combo-card`.

```jsx
<ComboCard options={['2024', '2025', '2026']} defaultValue="2026" placeholder="Select year" onSelect={setYear} title="Turnover" description="Per quarter">
  <BarChart … />
</ComboCard>
```

The shell is muted with the trigger row on top (value or placeholder, chevron that flips when open) and a `Card` with only a top border below; hovering any button inside turns the shell white. The option list opens as a full-width `Popover` with a search `Input`, arrow-key navigation between options, Enter/Space to pick, and a check on the current value.

Options are plain strings. For a form field that picks a value, use `Combobox`; this is a card, not a field.
