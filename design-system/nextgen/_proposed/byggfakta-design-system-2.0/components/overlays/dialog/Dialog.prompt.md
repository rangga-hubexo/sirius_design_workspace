Centered modal for a focused decision or short form — confirmations, single-record edits. For a task that wants screen edge real estate (filters, a long form) use `Sheet` instead.

```jsx
<Dialog open={open} onOpenChange={setOpen}>
  <Dialog.Trigger asChild><Button>Delete project</Button></Dialog.Trigger>
  <Dialog.Content>
    <Dialog.Header>
      <Dialog.Title>Delete this project?</Dialog.Title>
      <Dialog.Description>This can't be undone.</Dialog.Description>
    </Dialog.Header>
    <Dialog.Footer>
      <Dialog.Close asChild><Button variant="secondary">Cancel</Button></Dialog.Close>
      <Button variant="destructive">Delete</Button>
    </Dialog.Footer>
  </Dialog.Content>
</Dialog>
```

Hand-built port: renders in place (no React portal), no focus trap or scroll lock — add those in the consuming app for production use.
