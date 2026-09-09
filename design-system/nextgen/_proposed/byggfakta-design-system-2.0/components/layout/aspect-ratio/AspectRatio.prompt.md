Locks a media/content block to a fixed width:height ratio — a thumbnail, a map preview, an embed — so surrounding layout never jumps as content loads.

```jsx
<AspectRatio ratio={16 / 9}>
  <image-slot id="cover" placeholder="Project cover photo"></image-slot>
</AspectRatio>
<AspectRatio ratio={1}>
  <img src={logo} style={{ width: '100%', height: '100%', objectFit: 'cover' }} />
</AspectRatio>
```
