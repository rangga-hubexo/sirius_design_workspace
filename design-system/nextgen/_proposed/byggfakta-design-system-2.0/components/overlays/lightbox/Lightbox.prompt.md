Full-screen image viewer for a gallery — black backdrop, 62px title bar, `n / total` counter, close, prev/next chevrons and a description bar. Arrow keys navigate, Esc closes; body scroll locks and focus returns to the element that opened it.

`ImageGallery` mounts one of these itself, so reach for `Lightbox` directly only when the trigger is not a gallery tile (a hero image, a document preview, a map snapshot).

```jsx
const [at, setAt] = React.useState(0);
const [open, setOpen] = React.useState(false);
<Lightbox
  images={[{ src: 'assets/facade.png', alt: 'Facade', description: 'Source: Stockholm Architectural Bureau' }]}
  title="Sustainable Office Building"
  open={open} onOpenChange={setOpen}
  index={at} onIndexChange={setAt}
/>
```

Slides carry their own `title`/`description`; the gallery-level `title` is the fallback. `loop` is off by default — the arrows disable at the ends rather than wrapping.
