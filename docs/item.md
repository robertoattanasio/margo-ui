# Item

A row of a list or a menu, with a ripple. Built on rib-ui's `Button`.

```ts
Item(props: ItemProps): JSX.Element
```

| Prop        | Type                              | Required | Default      |                                                                                       |
| ----------- | --------------------------------- | -------- | ------------ | ------------------------------------------------------------------------------------- |
| `render`    | `ReactElement`                    |          | `<button />` | the element to render in its place, `render={<a href="…" />}`                         |
| `clickable` | `boolean`                         |          | `true`       | `false` makes it non-interactive and out of the tab order, and turns the ripple off   |
| `disabled`  | `boolean`                         |          | `false`      | native `disabled`; a `div` or a link rendered as a button gets `aria-disabled`        |
| `type`      | `"button" \| "submit" \| "reset"` |          | `"button"`   | the native `type`, set only on a `<button>`                                           |
| `active`    | `boolean`                         |          | `false`      | the current item                                                                      |
| `...rest`   | `ComponentProps<"button">`        |          |              | spread on the element; with `render`, the props of the element it renders are allowed |

## Parts

| Part         | Element | Class              |                                                                 |
| ------------ | ------- | ------------------ | --------------------------------------------------------------- |
| `Item.Icon`  | `span`  | `margo-item-icon`  | rib-ui's `Button.Icon`: an icon                                 |
| `Item.Label` | `span`  | `margo-item-label` | rib-ui's `Button.Label` in a span that ends it with an ellipsis |

| Part         | Prop        | Type        | Required | Default                                   |                              |
| ------------ | ----------- | ----------- | -------- | ----------------------------------------- | ---------------------------- |
| `Item.Icon`  | `children`  | `ReactNode` |          | rib-ui's `Chevron`, turned to point right | the icon                     |
| `Item.Icon`  | `className` | `string`    |          |                                           | added next to the part class |
| `Item.Label` | `children`  | `ReactNode` | yes      |                                           | the text                     |
| `Item.Label` | `className` | `string`    |          |                                           | added next to the part class |

## Data attributes

| Attribute           |                                             |
| ------------------- | ------------------------------------------- |
| `data-margo-active` | `active`, always set: `"true"` or `"false"` |

## Behavior

- Everything rib-ui's `Button` does: a `div` given to `render` behaves as a button, a link loses its `href` when disabled, and no handler runs while disabled.
- Rendered as a link, it has no underline: it looks the same as the button.
- Wrapped in [Ripple](./ripple.md).
- A full-width row, `2.5rem` high, with a `surface` background, muted `0.875rem` text and the content at the start.
- Active, a primary border and `on-main` text. On hover, unless active, an `on-main` border and text. On keyboard focus, a primary border and a `1px` `on-main` outline.
- Scales down to 99% while pressed.
- The icon is a `1rem` square. The default chevron is `1.125rem` and has the class `margo-item-chevron`.
- Dimmed to 40% opacity and without pointer events when disabled: a native `:disabled` element, or a `div` or a link with `aria-disabled="true"`.
- Parts work from Server Components: only the root is a client component.

Class: `margo-item`.

Stylesheet: `margo-ui/item.css`, which brings `rib-ui/button.css` and `margo-ui/ripple.css`.

## Example

```tsx
<Item render={<a href="/settings" />} active={path === "/settings"}>
  <Item.Label>Settings</Item.Label>
  <Item.Icon />
</Item>
```
