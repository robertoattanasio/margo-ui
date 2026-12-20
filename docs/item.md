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

| Part         | Element | Class              | Built on              |                                                    |
| ------------ | ------- | ------------------ | --------------------- | -------------------------------------------------- |
| `Item.Icon`  | `span`  | `margo-item-icon`  | `Button.Icon` of rib  | an icon                                            |
| `Item.Label` | `span`  | `margo-item-label` | `Button.Label` of rib | the label, in a span that ends it with an ellipsis |

`Item.Icon` takes:

| Prop        | Type                     | Required | Default                                   |                                                          |
| ----------- | ------------------------ | -------- | ----------------------------------------- | -------------------------------------------------------- |
| `children`  | `ReactNode`              |          | rib-ui's `Chevron`, turned to point right | the icon                                                 |
| `render`    | `ReactElement`           |          | `<span />`                                | the element to render in its place                       |
| `clickable` | `boolean`                |          | `true`                                    | `false` makes it non-interactive, without pointer events |
| `...rest`   | `ComponentProps<"span">` |          |                                           | spread on the element                                    |

`Item.Label` takes:

| Prop       | Type                     | Required | Default    |                                          |
| ---------- | ------------------------ | -------- | ---------- | ---------------------------------------- |
| `children` | `ReactNode`              |          |            | the text, inside rib-ui's `Button.Label` |
| `render`   | `ReactElement`           |          | `<span />` | the element to render in its place       |
| `...rest`  | `ComponentProps<"span">` |          |            | spread on the outer span                 |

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
- The label clips only sideways, `overflow-x: clip`, and ends with an ellipsis. It is trimmed to its cap height and baseline, `text-box: trim-both cap alphabetic`, so the text sits on the center of the row.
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
