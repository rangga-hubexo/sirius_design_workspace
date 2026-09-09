Layout primitive for building forms — row orientation, label/description/error slots, a legend for grouped questions. Compose it around `Input`, `Select`, `Checkbox`, `Switch`, etc.; it doesn't render a control itself.

```jsx
<Field.Set>
  <Field.Legend>Notification preferences</Field.Legend>
  <Field.Group>
    <Field orientation="horizontal">
      <Field.Content>
        <Field.Label htmlFor="email">Email alerts</Field.Label>
        <Field.Description>Weekly digest of new matches.</Field.Description>
      </Field.Content>
      <Switch id="email" />
    </Field>
    <Field invalid>
      <Field.Content>
        <Field.Label htmlFor="name">Company name</Field.Label>
        <Input id="name" aria-invalid />
        <Field.Error>Could not save your comment. Please try again.</Field.Error>
      </Field.Content>
    </Field>
  </Field.Group>
</Field.Set>
```

`orientation="horizontal"` puts content on the left, control on the right — use it for a switch/checkbox settings row.
