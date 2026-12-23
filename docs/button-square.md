# ButtonSquare

A square button for an icon alone, with a ripple. Built on Base UI's `Button`.

```ts
ButtonSquare(props: ButtonSquareProps): JSX.Element
```

| Prop       | Type                              | Required | Default      |                                                                                                                                              |
| ---------- | --------------------------------- | -------- | ------------ | -------------------------------------------------------------------------------------------------------------------------------------------- |
| `render`   | `ReactElement`                    |          | `<button />` | the element to render in its place: a link, `render={<a href="…" />}` or a router's `Link`, stays a link; any other tag makes it only a look |
| `disabled` | `boolean`                         |          | `false`      | dimmed, not interactive and out of the tab order, and without a ripple                                                                       |
| `busy`     | `boolean`                         |          | `false`      | looks the same and keeps its place in the tab order, but can't be pressed, and without a ripple                                              |
| `type`     | `"button" \| "submit" \| "reset"` |          | `"button"`   | the native `type`, on a `<button>`                                                                                                           |
| `active`   | `boolean`                         |          | `false`      | a selected state: a `primary` border                                                                                                         |
| `size`     | `string`                          |          | `"1.75rem"`  | the side of the square, any CSS length                                                                                                       |
| `...rest`  | `ComponentProps<"button">`        |          |              | spread on the element; the props of another element, such as `href`, go on the one given to `render`                                         |

## Parts

| Part                | Element | Class                      |                         |
| ------------------- | ------- | -------------------------- | ----------------------- |
| `ButtonSquare.Icon` | `span`  | `margo-button-square-icon` | the icon, `aria-hidden` |

`ButtonSquare.Icon` takes:

| Prop       | Type                     | Required | Default    |                                    |
| ---------- | ------------------------ | -------- | ---------- | ---------------------------------- |
| `children` | `ReactNode`              |          |            | the icon                           |
| `render`   | `ReactElement`           |          | `<span />` | the element to render in its place |
| `...rest`  | `ComponentProps<"span">` |          |            | spread on the element              |

## Data attributes

| Attribute           |                                                                     |
| ------------------- | ------------------------------------------------------------------- |
| `data-margo-active` | `active`, always set: `"true"` or `"false"`                         |
| `data-margo-static` | present when it is rendered as a tag that is not a button or a link |

`disabled` is read from `:disabled` and `[aria-disabled="true"]`, `busy` from `[aria-busy="true"]`. `ButtonSquare.Icon` has `aria-hidden`.

## Custom properties

| Property                     | Default   |                                                                       |
| ---------------------------- | --------- | --------------------------------------------------------------------- |
| `--margo-button-square-size` | `1.75rem` | the side of the square; `size` sets it inline, a class can set it too |

## Behavior

- Without `render`, or with a `<button>`, it is a native button, with `type="button"` unless you say otherwise.
- With a link, `render={<a href="…" />}` or a component such as a router's `Link`, it stays a link, and the browser does the rest. Disabled, it gets `aria-disabled="true"` and `tabindex="-1"` and follows no click; an `<a>` also loses its `href`.
- With any other tag, such as `render={<div />}`, it is only a look: it gets `data-margo-static`, ignores the pointer, has no role and no tab stop.
- `busy` sets `aria-busy="true"` and `aria-disabled="true"`: the element keeps its look and its focus, and a click or a key press does nothing.
- A square of `size`, `1.75rem` by default, with the icon in its center and no padding. It never shrinks in a row.
- A `border` token wide border in the `border` color, a `main` background, the `radius` token on the corners.
- A `primary` border when active. On hover, an `on-main` border. On keyboard focus, a `1px` `on-main` outline, `1px` away.
- Scales down to 95% while pressed, and ripples from the point where the pointer is released, from 80% opacity, see [Ripple](./ripple.md). Neither happens while it is disabled, busy or only a look.
- Dimmed to 40% opacity and without pointer events when disabled.
- The icon is a `1rem` square at any size: to change it, give `ButtonSquare.Icon` a class.
- Give it an `aria-label`: the icon is `aria-hidden`, so without one a screen reader has nothing to say. TypeScript does not check it.
- As the trigger of a [Menu](./menu.md) or a [Popover](./popover.md), `render={<ButtonSquare />}`, it keeps its look while the popup is open: no `primary` border. As the trigger of a [Tooltip](./tooltip.md), `render={<ButtonSquare>…</ButtonSquare>}`.
- The root is a client component. The part is a plain element: it works from Server Components.

Class: `margo-button-square`.

Stylesheet: `margo-ui/button-square.css`, which brings `margo-ui/ripple.css` and the styles every pressable shares.

## Example

```tsx
<ButtonSquare aria-label="send" onClick={send}>
  <ButtonSquare.Icon>
    <MdSend />
  </ButtonSquare.Icon>
</ButtonSquare>

<ButtonSquare aria-label="github" render={<a href="https://github.com/robertoattanasio" />}>
  <ButtonSquare.Icon>
    <MdOpenInNew />
  </ButtonSquare.Icon>
</ButtonSquare>
```
