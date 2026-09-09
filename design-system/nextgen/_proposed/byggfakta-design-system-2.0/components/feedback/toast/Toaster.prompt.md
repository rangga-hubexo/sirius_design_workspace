Transient, auto-dismissing notification stack. Mount one `<Toaster />` near your app root, then call `Toast.success(...)` etc. from anywhere — it's a plain function call, not a hook, so it works from event handlers, promises, or outside React entirely.

```jsx
<Toaster />
// elsewhere:
Toast.success('Filter saved');
Toast.error('Could not save your comment.', { description: 'Please try again.' });
const id = Toast.loading('Exporting…');
// later: Toast.dismiss(id);
```

Hand-built port of the source's `sonner`-based Toaster — same five states (success/error/info/warning/loading) and the same call-from-anywhere API, no external dependency. Use `Alert` instead for a persistent, non-dismissing page message.
