A `Dialog` that demands a decision — no overlay-click dismiss, no `×` button. Use for destructive/irreversible confirmations only; anything softer is a regular `Dialog`.

```jsx
<AlertDialog open={open} onOpenChange={setOpen}>
  <AlertDialog.Trigger asChild><Button variant="destructive">Delete project</Button></AlertDialog.Trigger>
  <AlertDialog.Content>
    <AlertDialog.Header>
      <AlertDialog.Title>Are you absolutely sure?</AlertDialog.Title>
      <AlertDialog.Description>This action cannot be undone. This will permanently delete the project.</AlertDialog.Description>
    </AlertDialog.Header>
    <AlertDialog.Footer>
      <AlertDialog.Cancel>Cancel</AlertDialog.Cancel>
      <AlertDialog.Action variant="destructive" onClick={() => { doDelete(); setOpen(false); }}>Delete</AlertDialog.Action>
    </AlertDialog.Footer>
  </AlertDialog.Content>
</AlertDialog>
```

`Action` doesn't auto-close (your handler decides, e.g. after an async call succeeds); `Cancel` always closes.
