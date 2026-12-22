# ButtonMenu

The row of a menu: a quiet button with a surface on hover, an icon and a label. It is the look of the items of [Menu](./menu.md) and [Select](./select.md), and the button to write inside a [Popover](./popover.md). Built on Base UI's `Button`.

```ts
ButtonMenu(props: ButtonMenuProps): JSX.Element
```

| Prop       | Type                              | Required | Default      |                                                                                                                                              |
| ---------- | --------------------------------- | -------- | ------------ | -------------------------------------------------------------------------------------------------------------------------------------------- |
| `render`   | `ReactElement`                    |          | `<button />` | the element to render in its place: a link, `render={<a href="…" />}` or a router's `Link`, stays a link; any other tag makes it only a look |
| `disabled` | `boolean`                         |          | `false`      | dimmed, not interactive and out of the tab order                                                                                             |
| `busy`     | `boolean`                         |          | `false`      | looks the same and keeps its place in the tab order, but can't be pressed                                                                    |
| `type`     | `"button" \| "submit" \| "reset"` |          | `"button"`   | the native `type`, on a `<button>`                                                                                                           |
| `active`   | `boolean`                         |          | `false`      | a selected state: `primary` text                                                                                                             |
| `...rest`  | `ComponentProps<"button">`        |          |              | spread on the element; the props of another element, such as `href`, go on the one given to `render`                                         |

## Parts

| Part               | Element | Class                     |                                                        |
| ------------------ | ------- | ------------------------- | ------------------------------------------------------ |
| `ButtonMenu.Icon`  | `span`  | `margo-button-menu-icon`  | an icon in a `1rem` square, hidden from screen readers |
| `ButtonMenu.Label` | `span`  | `margo-button-menu-label` | the text                                               |

Both take `render` and every prop of a `span`. They sit in the order they are written, `0.5rem` apart: the label takes the room left, so an icon written after it sits at the end of the row. They work inside a `Menu.Item` and a `Select.Item` too.

## Data attributes

| Attribute           |                                                                     |
| ------------------- | ------------------------------------------------------------------- |
| `data-margo-active` | `active`, always set: `"true"` or `"false"`                         |
| `data-margo-static` | present when it is rendered as a tag that is not a button or a link |

`disabled` is read from `:disabled`, `[aria-disabled="true"]` and `[data-disabled]`, which is what an item of a Menu or a Select has; `busy` from `[aria-busy="true"]`.

## Behavior

- Without `render`, or with a `<button>`, it is Base UI's `Button`: a native button, with `type="button"` unless you say otherwise.
- With a link, `render={<a href="…" />}` or a component such as a router's `Link`, it stays a link: Base UI is not involved, the browser does the rest. Disabled, it gets `aria-disabled="true"` and `tabindex="-1"` and follows no click; an `<a>` also loses its `href`.
- With any other tag, such as `render={<div />}`, it is only a look: it gets `data-margo-static`, ignores the pointer, has no role and no tab stop. Use it to draw the component where nothing can be pressed.
- `busy` sets `aria-busy="true"` and `aria-disabled="true"`: the element keeps its look and its focus, and a click or a key press does nothing. A link stays in the tab order too, and neither the pointer nor Enter follows it.
- A row as wide as its container and at least `2rem` high, with `0.5rem` of padding on its sides and the small radius: muted `0.875rem` text, no border, no background and, as a link, no underline. Its content starts from the start of the row and stays on one line: a `ButtonMenu.Label` too long for the row ends with an ellipsis.
- On hover, and when a menu or a select highlights it (`data-highlighted`), a `surface` background and `on-main` text.
- Active, the text is `primary`. The chosen option of a Select (`data-selected`) looks the same.
- On keyboard focus, a `1px` `on-main` outline, `1px` away.
- Dimmed to 40% opacity when disabled, not when busy.
- No ripple, no client code of its own: it works from Server Components.

Class: `margo-button-menu`. `Menu.Item` and the other items of a Menu, and `Select.Item`, carry it too.

Stylesheet: `margo-ui/button-menu.css`, which imports no other stylesheet. `margo-ui/menu.css` and `margo-ui/select.css` bring it.

## Example

```tsx
<Popover>
  <Popover.Trigger>
    <Button.Label>sort</Button.Label>
  </Popover.Trigger>
  <Popover.Portal>
    <Popover.Positioner align="start">
      <Popover.Popup>
        <ButtonMenu active>
          <ButtonMenu.Label>Newest</ButtonMenu.Label>
        </ButtonMenu>
        <ButtonMenu>
          <ButtonMenu.Label>Oldest</ButtonMenu.Label>
        </ButtonMenu>
      </Popover.Popup>
    </Popover.Positioner>
  </Popover.Portal>
</Popover>
```
