# Button

A button with a ripple, and parts for an icon and a label. Built on Base UI's `Button`.

```ts
Button(props: ButtonProps): JSX.Element
```

| Prop       | Type                              | Required | Default      |                                                                                                                                              |
| ---------- | --------------------------------- | -------- | ------------ | -------------------------------------------------------------------------------------------------------------------------------------------- |
| `render`   | `ReactElement`                    |          | `<button />` | the element to render in its place: a link, `render={<a href="…" />}` or a router's `Link`, stays a link; any other tag makes it only a look |
| `disabled` | `boolean`                         |          | `false`      | dimmed, not interactive and out of the tab order, and without a ripple                                                                       |
| `busy`     | `boolean`                         |          | `false`      | looks the same and keeps its place in the tab order, but can't be pressed, and without a ripple                                              |
| `type`     | `"button" \| "submit" \| "reset"` |          | `"button"`   | the native `type`, on a `<button>`                                                                                                           |
| `active`   | `boolean`                         |          | `false`      | a selected state: a `primary` border                                                                                                         |
| `...rest`  | `ComponentProps<"button">`        |          |              | spread on the element; the props of another element, such as `href`, go on the one given to `render`                                         |

## Parts

| Part           | Element | Class                | Built on |         |
| -------------- | ------- | -------------------- | -------- | ------- |
| `Button.Icon`  | `span`  | `margo-button-icon`  |          | an icon |
| `Button.Label` | `span`  | `margo-button-label` |          | a label |

Both parts take:

| Prop       | Type                     | Required | Default    |                                    |
| ---------- | ------------------------ | -------- | ---------- | ---------------------------------- |
| `children` | `ReactNode`              |          |            | the icon or the text               |
| `render`   | `ReactElement`           |          | `<span />` | the element to render in its place |
| `...rest`  | `ComponentProps<"span">` |          |            | spread on the element              |

Icon and label sit in the order they are written, with `0.75rem` between them: `Icon` before `Label` puts it on the left, after it on the right. An icon alone makes a square button: give it an `aria-label`.

## Data attributes

| Attribute           |                                                                     |
| ------------------- | ------------------------------------------------------------------- |
| `data-margo-active` | `active`, always set: `"true"` or `"false"`                         |
| `data-margo-static` | present when it is rendered as a tag that is not a button or a link |

`disabled` is read from `:disabled` and `[aria-disabled="true"]`, `busy` from `[aria-busy="true"]`. `Button.Icon` has `aria-hidden`.

## Custom properties

Read by `Button.Label`, for a component that holds one and needs it plainer:

| Property                         | Default     |                          |
| -------------------------------- | ----------- | ------------------------ |
| `--margo-button-label-padding`   | `0.125rem`  | the padding on its sides |
| `--margo-button-label-size`      | `0.875rem`  | its font size            |
| `--margo-button-label-transform` | `lowercase` | its `text-transform`     |

## Behavior

- Without `render`, or with a `<button>`, it is Base UI's `Button`: a native button, with `type="button"` unless you say otherwise.
- With a link, `render={<a href="…" />}` or a component such as a router's `Link`, it stays a link: Base UI is not involved, the browser does the rest. Disabled, it gets `aria-disabled="true"` and `tabindex="-1"` and follows no click; an `<a>` also loses its `href`.
- With any other tag, such as `render={<div />}`, it is only a look: it gets `data-margo-static`, ignores the pointer, has no role and no tab stop. Use it to draw the component where nothing can be pressed.
- `busy` sets `aria-busy="true"` and `aria-disabled="true"`: the element keeps its look and its focus, and a click or a key press does nothing. A link stays in the tab order too, and neither the pointer nor Enter follows it.
- A `border` token wide border in the `border` color, a `main` background, `2rem` high, as wide as its content and never wider than its container.
- A `primary` border when active. On hover, an `on-main` border. On keyboard focus, a `1px` `on-main` outline.
- Scales down to 97% while pressed, and ripples from the point where the pointer is released, see [Ripple](./ripple.md). Neither happens while it is disabled, busy or only a look.
- Dimmed to 40% opacity and without pointer events when disabled.
- The icon is a `1rem` square. The label is `0.875rem`, lowercase and never wraps: when there is no room it ends with an ellipsis, clipping only sideways, `overflow-x: clip`. It is a block trimmed to its cap height and baseline, `text-box: trim-both cap alphabetic`, so the text sits on the center of the button.
- Rendered as a link, it has no underline: it looks the same as the button.
- The root is a client component. The parts are plain elements: they work from Server Components.

Class: `margo-button`.

Stylesheet: `margo-ui/button.css`, which brings `margo-ui/ripple.css`.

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

<Button busy={saving} onClick={save}>
  <Button.Label>save</Button.Label>
</Button>
```
