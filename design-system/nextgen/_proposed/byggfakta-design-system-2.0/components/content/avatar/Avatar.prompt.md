Circular (or squared) avatar. `Avatar.Fallback` shows initials until `Avatar.Image` finishes loading, then hides automatically — always provide both, in that order.

```jsx
<Avatar size="regular">
  <Avatar.Image src={user.photoUrl} alt={user.name} />
  <Avatar.Fallback>AK</Avatar.Fallback>
</Avatar>

<Avatar.Group>
  <Avatar size="small"><Avatar.Fallback>AK</Avatar.Fallback></Avatar>
  <Avatar size="small"><Avatar.Fallback>JL</Avatar.Fallback></Avatar>
  <Avatar size="small" background="info"><Avatar.Fallback>+3</Avatar.Fallback></Avatar>
</Avatar.Group>
```
