Grid of project images — 3:2 tiles at radius 8 with a 14/20 muted source caption, 24px gutters, and an expand affordance on hover. Clicking a tile opens the built-in `Lightbox`.

```jsx
<ImageGallery
  title="Sustainable Office Building"
  images={[
    { src: 'assets/facade.png', alt: 'Facade from the quay', description: 'Source: Stockholm Architectural Bureau' },
    { placeholder: 'site photo', description: 'Source: Site survey, March 2026' },
  ]}
/>
```

`columns` defaults to `'auto'` — 230–320px tracks, which gives 4-up at the 1104px content width and steps down to 3 and 2 without a breakpoint list. Pass a number to pin it.

An image with no `src` renders the system's striped placeholder with its `placeholder` label, so a gallery can ship before the photography does. Set `lightbox={false}` and handle `onSelect` when the tile should do something else.
