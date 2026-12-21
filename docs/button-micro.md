# ButtonMicro

A small, plain text button, underlined. Built on Base UI's `Button`.

```ts
ButtonMicro(props: ButtonMicroProps): JSX.Element
```

| Prop       | Type                              | Required | Default      |                                                                                                                                              |
| ---------- | --------------------------------- | -------- | ------------ | -------------------------------------------------------------------------------------------------------------------------------------------- |
| `render`   | `ReactElement`                    |          | `<button />` | the element to render in its place: a link, `render={<a href="…" />}` or a router's `Link`, stays a link; any other tag makes it only a look |
| `disabled` | `boolean`                         |          | `false`      | dimmed, not interactive and out of the tab order                                                                                             |
| `busy`     | `boolean`                         |          | `false`      | looks the same and keeps its place in the tab order, but can't be pressed                                                                    |
| `type`     | `"button" \| "submit" \| "reset"` |          | `"button"`   | the native `type`, on a `<button>`                                                                                                           |
| `active`   | `boolean`                         |          | `false`      | a selected state: `primary-darken` text                                                                                                      |
| `...rest`  | `ComponentProps<"button">`        |          |              | spread on the element; the props of another element, such as `href`, go on the one given to `render`                                         |

## Data attributes

| Attribute           |                                                                     |
| ------------------- | ------------------------------------------------------------------- |
| `data-margo-active` | `active`, always set: `"true"` or `"false"`                         |
| `data-margo-static` | present when it is rendered as a tag that is not a button or a link |

`disabled` is read from `:disabled` and `[aria-disabled="true"]`, `busy` from `[aria-busy="true"]`.

## Behavior

- Without `render`, or with a `<button>`, it is Base UI's `Button`: a native button, with `type="button"` unless you say otherwise.
- With a link, `render={<a href="…" />}` or a component such as a router's `Link`, it stays a link: Base UI is not involved, the browser does the rest. Disabled, it gets `aria-disabled="true"` and `tabindex="-1"` and follows no click; an `<a>` also loses its `href`.
- With any other tag, such as `render={<div />}`, it is only a look: it gets `data-margo-static`, ignores the pointer, has no role and no tab stop. Use it to draw the component where nothing can be pressed.
- `busy` sets `aria-busy="true"` and `aria-disabled="true"`: the element keeps its look and its focus, and a click or a key press does nothing. A link stays in the tab order too, and neither the pointer nor Enter follows it.
- Muted `0.75rem` text, underlined `2px` below, with no border, no background and no padding: it is as big as its text.
- Active, the text is `primary-darken`. On hover and on keyboard focus it turns `on-main`; keyboard focus also draws a `1px` `on-main` outline.
- Dimmed to 40% opacity when disabled.
- No ripple, no client code of its own: it works from Server Components.

Class: `margo-button-micro`.

Stylesheet: `margo-ui/button-micro.css`, which imports no other stylesheet.

## Example

```tsx
<ButtonMicro onClick={copy}>copy</ButtonMicro>

<ButtonMicro render={<a href="/changelog" />} active={path === "/changelog"}>
  changelog
</ButtonMicro>
```
