# Button

A button with a ripple, and parts for an icon and a label. Built on rib-ui's `Button`.

```ts
Button(props: ButtonProps): JSX.Element
```

| Prop        | Type                              | Required | Default      |                                                                                       |
| ----------- | --------------------------------- | -------- | ------------ | ------------------------------------------------------------------------------------- |
| `render`    | `ReactElement`                    |          | `<button />` | the element to render in its place, `render={<a href="…" />}`                         |
| `clickable` | `boolean`                         |          | `true`       | `false` makes it non-interactive and out of the tab order, and turns the ripple off   |
| `disabled`  | `boolean`                         |          | `false`      | native `disabled`; a `div` or a link rendered as a button gets `aria-disabled`        |
| `type`      | `"button" \| "submit" \| "reset"` |          | `"button"`   | the native `type`, set only on a `<button>`                                           |
| `active`    | `boolean`                         |          | `false`      | a selected state                                                                      |
| `...rest`   | `ComponentProps<"button">`        |          |              | spread on the element; with `render`, the props of the element it renders are allowed |

## Parts

| Part           | Element | Class                | Built on              |         |
| -------------- | ------- | -------------------- | --------------------- | ------- |
| `Button.Icon`  | `span`  | `margo-button-icon`  | `Button.Icon` of rib  | an icon |
| `Button.Label` | `span`  | `margo-button-label` | `Button.Label` of rib | a label |

Both parts take:

| Prop        | Type                     | Required | Default    |                                                          |
| ----------- | ------------------------ | -------- | ---------- | -------------------------------------------------------- |
| `children`  | `ReactNode`              |          |            | the icon or the text                                     |
| `render`    | `ReactElement`           |          | `<span />` | the element to render in its place                       |
| `clickable` | `boolean`                |          | `true`     | `false` makes it non-interactive, without pointer events |
| `...rest`   | `ComponentProps<"span">` |          |            | spread on the element                                    |

## Data attributes

| Attribute           |                                             |
| ------------------- | ------------------------------------------- |
| `data-margo-active` | `active`, always set: `"true"` or `"false"` |

`disabled` is read from `:disabled` and `[aria-disabled="true"]`, `clickable` from `[data-clickable="false"]`: both come from rib-ui. `Button.Icon` has `aria-hidden` and `data-button-icon`, `Button.Label` has `data-button-label`, from rib-ui too.

## Behavior

- Everything rib-ui's `Button` does: a `div` given to `render` behaves as a button (role, tab stop, Enter and Space), a link loses its `href` when disabled.
- Rendered as a link, it has no underline: it looks the same as the button.
- A `border` token wide border in the `border` color, `main` background, `2rem` high, as wide as its content and never wider than its container.
- Primary border when active. On hover, an `on-main` border. On keyboard focus, a primary border and a `1px` `on-main` outline.
- Scales down to 97% while pressed, and ripples from the point where the pointer is released, see [Ripple](./ripple.md).
- The icon is a `1rem` square. The label is `0.875rem`, lowercase and never wraps: when there is no room it ends with an ellipsis, clipping only sideways, `overflow-x: clip`. It is a block trimmed to its cap height and baseline, `text-box: trim-both cap alphabetic`, so the text sits on the center of the button.
- Dimmed to 40% opacity and without pointer events when disabled.
- Parts work from Server Components: only the root is a client component.

Class: `margo-button`.

Stylesheet: `margo-ui/button.css`, which brings `rib-ui/button.css` and `margo-ui/ripple.css`.

## Removed in 8.0

- `as`: use `render`.
- `open` and `Button.IconLabel`: the icon that revealed its label. Compose `Button.Icon` and `Button.Label`.

## Example

```tsx
<Button active onClick={send}>
  <Button.Icon>
    <MdSend />
  </Button.Icon>
  <Button.Label>send</Button.Label>
</Button>

<Button render={<a href="/docs" />}>
  <Button.Label>docs</Button.Label>
</Button>
```
