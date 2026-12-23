# Ripple

A ripple from the point where the pointer is released.

```ts
Ripple(props: RippleProps): JSX.Element
```

| Prop              | Type           | Required | Default |                             |
| ----------------- | -------------- | -------- | ------- | --------------------------- |
| `children`        | `ReactElement` | yes      |         | one element                 |
| `disabled`        | `boolean`      |          | `false` | no ripple                   |
| `rippleClassName` | `string`       |          |         | added to the ripple element |

## Custom properties

Read by the ripple, set on the child or above it. A component that sets it on its own element, such as [ButtonSquare](./button-square.md), takes it only from a class on that element:

| Property                 | Default |                                    |
| ------------------------ | ------- | ---------------------------------- |
| `--margo-ripple-opacity` | `0.5`   | the opacity the ripple starts from |

## Behavior

- It clones its only child and adds its class next to the child's `className`. The child's own `onPointerUp` still runs, after the decorator's.
- On pointer up it adds a `span.margo-ripple` inside the child, after the child's own children, centered on the pointer and twice the child's diagonal wide, and removes it when its animation ends.
- The child must render its `children`: the ripple is passed to it as one of them.
- The child gets `position: relative` and `overflow: hidden`. The ripple sits at `z-index: 0` and ignores the pointer.
- The ripple is `--margo-color-primary-darken`, growing from the pointer and fading from `--margo-ripple-opacity`, 50% unless set, in 500ms.
- Already applied by [Button](./button.md), [ButtonSquare](./button-square.md), which starts it from 80%, and [Item](./item.md), and by everything dressed as one: the triggers of Layer, Popover, Menu and Collapsible. The trigger of an Accordion has none.
- A client component.

Class: `margo-ripple-host` on the child, `margo-ripple` and `margo-animation-ripple` on the ripple.

Stylesheet: `margo-ui/ripple.css`, which imports no other stylesheet.

## Example

```tsx
<Ripple>
  <div className="tile" onPointerUp={select}>
    …
  </div>
</Ripple>
```
