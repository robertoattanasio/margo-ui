# BorderGlow

A glow on the child's border, or one of its edges, that follows the mouse.

```ts
BorderGlow(props: BorderGlowProps): JSX.Element
```

| Prop        | Type                                              | Required | Default |                                                                      |
| ----------- | ------------------------------------------------- | -------- | ------- | -------------------------------------------------------------------- |
| `children`  | `ReactElement`                                    | yes      |         | one element                                                          |
| `placement` | `"top" \| "right" \| "bottom" \| "left" \| "all"` |          | `"all"` | the edge that glows, or the whole ring                               |
| `tolerance` | `number`                                          |          | `1`     | the glow's size, as a share of the child's longest side, from 0 to 1 |

Type: `BorderGlowPlacement`.

## Custom properties

| Property                   | Default |                                |
| -------------------------- | ------- | ------------------------------ |
| `--margo-border-glow-x`    | `70%`   | the center of the glow, across |
| `--margo-border-glow-y`    | `70%`   | the center of the glow, down   |
| `--margo-border-glow-size` | `480px` | the size of the glow           |

They are written on the child, in pixels, as the mouse moves over it.

## Behavior

- It clones its only child and adds its class next to the child's `className`. The child's own `onPointerMove` still runs, after the decorator's.
- Adds `margo-border-glow` and a variant: `margo-border-glow--ring` for `all`, `margo-border-glow--edge-<side>` otherwise.
- The glow is a `::before` of the child, as thick as the `border` token, laid over its border. The ring follows the child's radius.
- The child gets `position: relative` and `isolation: isolate`.
- Visible only on hover with a fine pointer, fading in 300ms. Only a mouse moves it: touch and pen are ignored.
- The glow is `--margo-color-primary`, fading out from its center.
- A client component.

Class: `margo-border-glow`.

Stylesheet: `margo-ui/border-glow.css`, which imports no other stylesheet.

## Example

```tsx
<BorderGlow placement="bottom">
  <Header>…</Header>
</BorderGlow>
```
