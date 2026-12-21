# Item

A row of a list or a menu, with a ripple. Built on Base UI's `Button`.

```ts
Item(props: ItemProps): JSX.Element
```

| Prop       | Type                              | Required | Default      |                                                                                                                                              |
| ---------- | --------------------------------- | -------- | ------------ | -------------------------------------------------------------------------------------------------------------------------------------------- |
| `render`   | `ReactElement`                    |          | `<button />` | the element to render in its place: a link, `render={<a href="…" />}` or a router's `Link`, stays a link; any other tag makes it only a look |
| `disabled` | `boolean`                         |          | `false`      | dimmed, not interactive and out of the tab order, and without a ripple                                                                       |
| `busy`     | `boolean`                         |          | `false`      | looks the same and keeps its place in the tab order, but can't be pressed, and without a ripple                                              |
| `type`     | `"button" \| "submit" \| "reset"` |          | `"button"`   | the native `type`, on a `<button>`                                                                                                           |
| `active`   | `boolean`                         |          | `false`      | the current item: a `primary` border and `on-main` text                                                                                      |
| `...rest`  | `ComponentProps<"button">`        |          |              | spread on the element; the props of another element, such as `href`, go on the one given to `render`                                         |

## Parts

| Part         | Element | Class              | Built on |                                                    |
| ------------ | ------- | ------------------ | -------- | -------------------------------------------------- |
| `Item.Icon`  | `span`  | `margo-item-icon`  |          | an icon                                            |
| `Item.Label` | `span`  | `margo-item-label` |          | the label, in a span that ends it with an ellipsis |

`Item.Icon` takes:

| Prop       | Type                     | Required | Default                   |                                    |
| ---------- | ------------------------ | -------- | ------------------------- | ---------------------------------- |
| `children` | `ReactNode`              |          | a chevron, pointing right | the icon                           |
| `render`   | `ReactElement`           |          | `<span />`                | the element to render in its place |
| `...rest`  | `ComponentProps<"span">` |          |                           | spread on the element              |

`Item.Label` takes:

| Prop       | Type                     | Required | Default    |                                    |
| ---------- | ------------------------ | -------- | ---------- | ---------------------------------- |
| `children` | `ReactNode`              |          |            | the text                           |
| `render`   | `ReactElement`           |          | `<span />` | the element to render in its place |
| `...rest`  | `ComponentProps<"span">` |          |            | spread on the outer span           |

Icon and label sit in the order they are written. The label takes the space left, so an icon after it ends at the edge of the row.

## Data attributes

| Attribute           |                                                                     |
| ------------------- | ------------------------------------------------------------------- |
| `data-margo-active` | `active`, always set: `"true"` or `"false"`                         |
| `data-margo-static` | present when it is rendered as a tag that is not a button or a link |

`disabled` is read from `:disabled` and `[aria-disabled="true"]`, `busy` from `[aria-busy="true"]`. `Item.Icon` has `aria-hidden`.

## Custom properties

| Property                        | Default          |                                      |
| ------------------------------- | ---------------- | ------------------------------------ |
| `--margo-item-radius`           | `--margo-radius` | the radius of the row                |
| `--margo-item-outline-offset`   | `1px`            | the distance of the focus outline    |
| `--margo-item-press-scale`      | `0.99`           | the scale while pressed              |
| `--margo-item-chevron-rotate`   | `-90deg`         | the rotation of the default chevron  |
| `--margo-item-chevron-duration` | `0s`             | the time the chevron takes to rotate |

Set them on the item, or on a parent, to fit it into a container: [Collapsible](./collapsible.md) does it for its trigger.

## Behavior

- Without `render`, or with a `<button>`, it is Base UI's `Button`: a native button, with `type="button"` unless you say otherwise.
- With a link, `render={<a href="…" />}` or a component such as a router's `Link`, it stays a link: Base UI is not involved, the browser does the rest. Disabled, it gets `aria-disabled="true"` and `tabindex="-1"` and follows no click; an `<a>` also loses its `href`.
- With any other tag, such as `render={<div />}`, it is only a look: it gets `data-margo-static`, ignores the pointer, has no role and no tab stop. Use it to draw the component where nothing can be pressed.
- `busy` sets `aria-busy="true"` and `aria-disabled="true"`: the element keeps its look and its focus, and a click or a key press does nothing. A link stays in the tab order too, and neither the pointer nor Enter follows it.
- A full-width row, `2.5rem` high, with a `surface` background, a transparent `border` token wide border, muted `0.875rem` text and the content at the start.
- Active, a `primary` border and `on-main` text. On hover, unless active, an `on-main` border and text. On keyboard focus, a `1px` `on-main` outline.
- Scales down to 99% while pressed, and ripples from the point where the pointer is released, see [Ripple](./ripple.md). Neither happens while it is disabled, busy or only a look.
- Dimmed to 40% opacity and without pointer events when disabled.
- The icon is a `1rem` square. The default chevron is `1.125rem` and has the class `margo-item-chevron`.
- The label clips only sideways, `overflow-x: clip`, and ends with an ellipsis. It is trimmed to its cap height and baseline, `text-box: trim-both cap alphabetic`, so the text sits on the center of the row.
- Rendered as a link, it has no underline: it looks the same as the button.
- The root is a client component. The parts are plain elements: they work from Server Components.

Class: `margo-item`.

Stylesheet: `margo-ui/item.css`, which brings `margo-ui/ripple.css`.

## Example

```tsx
<Item render={<a href="/settings" />} active={path === "/settings"}>
  <Item.Label>Settings</Item.Label>
  <Item.Icon />
</Item>
```
