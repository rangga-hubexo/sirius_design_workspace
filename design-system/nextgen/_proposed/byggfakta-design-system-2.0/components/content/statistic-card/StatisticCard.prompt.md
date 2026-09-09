The headline-number card, ported 1:1 from the frontend's `statistic-card`: a title row with an optional icon, and a 60px figure with a muted note bottom-aligned in the card.

```jsx
<StatisticCard>
  <StatisticCard.Header title="This month" icon={<IconDollarSign size={16} />} />
  <StatisticCard.BodyContent>
    <StatisticCard.Body value="SEK 5.3M" description="+10% from last month" />
  </StatisticCard.BodyContent>
</StatisticCard>
```

Always wrap `Body` in `BodyContent` — that is what pins the figure to the bottom when cards in a row have titles of different lengths. For a custom figure, put any `Body size="8xl"` inside `BodyContent` instead.

The title is sentence case, Regular weight, never uppercase — the old `StatCard` eyebrow treatment was not a system value. Lay several out with grid and gap; the card has no outer margin. A wrapping link with `data-group-linked` lifts the card (border + white) on hover, as the dashboard tiles do.
