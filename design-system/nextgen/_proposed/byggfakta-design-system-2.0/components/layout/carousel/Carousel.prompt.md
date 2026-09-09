Scrollable, one-slide-at-a-time item viewer with Previous/Next controls that disable at the ends. Horizontal (default) or vertical.

```jsx
<Carousel>
  <Carousel.Content>
    <Carousel.Item>Slide 1</Carousel.Item>
    <Carousel.Item>Slide 2</Carousel.Item>
    <Carousel.Item>Slide 3</Carousel.Item>
  </Carousel.Content>
  <Carousel.Controls />
</Carousel>
```

Hand-built port: the source wraps `embla-carousel-react`; this is native CSS scroll-snap instead (no drag-momentum physics, but same keyboard support — arrow keys move a page — and the same disable-at-the-ends behavior). `fadeEdges` reproduces the source's edge mask exactly. For a "peek the next card" layout, give `Carousel.Item` a fixed width instead of leaving it full-width.
