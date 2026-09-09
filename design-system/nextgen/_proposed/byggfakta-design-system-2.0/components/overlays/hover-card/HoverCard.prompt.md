Rich preview card that appears after a hover delay (default 300ms) — a linked project's summary, a company's card on hover of its name. For a single line of plain text, use `Tooltip` instead; for click-triggered content, use `Popover`.

```jsx
<HoverCard>
  <HoverCard.Trigger asChild><a href="#">Nordic Tower Phase 2</a></HoverCard.Trigger>
  <HoverCard.Content>
    <div style={{fontWeight:'var(--font-weight-medium)'}}>Nordic Tower Phase 2</div>
    <div style={{color:'var(--muted-foreground)',fontSize:14}}>Stockholm · Commercial · Active tender</div>
  </HoverCard.Content>
</HoverCard>
```
