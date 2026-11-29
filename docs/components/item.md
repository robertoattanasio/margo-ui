# Item

A row of a list or a menu, with a ripple.

```ts
Item(props: ItemProps): JSX.Element
```

| Prop        | Type                             | Default    |                                                              |
| ----------- | -------------------------------- | ---------- | ------------------------------------------------------------ |
| `render`    | `ReactElement`    |         | the element to render in its place, `render={<button />}` by default |
| `clickable` | `boolean`                        | `true`     | `false` makes it non-interactive, out of the tab order, ripple off |
| `disabled`  | `boolean`                        | `false`    | native `disabled`; a `div` or a link rendered as a button gets `aria-disabled` |
| `active`    | `boolean`                        | `false`    | the current item                                             |
| `onClick`   | `MouseEventHandler<HTMLElement>` |            | not called while `disabled`                                  |
| `...rest`   | the props of the element                |            | spread on the element                                        |

## Parts

| Part         | Element | Class              |                                        |
| ------------ | ------- | ------------------ | -------------------------------------- |
| `Item.Icon`  | `span`  | `margo-item-icon`  | an icon. Without `children`, rib-ui's `Chevron` turned right |
| `Item.Label` | `span`  | `margo-item-label` | the label, `children`                  |

## Data attributes

| Attribute              |                |
| ---------------------- | -------------- |
| `data-margo-active`    | `active`       |

## Behavior

- Wrapped in [Ripple](../decorators/ripple.md).
- Parts work from Server Components: only the root is a client component.

Class: `margo-item`.

## Example

```tsx
<Item as="a" href="/settings" active={path === "/settings"}>
  <Item.Label>Settings</Item.Label>
  <Item.Icon />
</Item>
```
