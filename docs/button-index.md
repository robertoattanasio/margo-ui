# ButtonIndex

A text link for lists, such as a sitemap or the links of a card, led or followed by a short line that stretches on hover and focus. Built on Base UI's `Button`.

```ts
ButtonIndex(props: ButtonIndexProps): JSX.Element
```

| Prop       | Type                              | Required | Default      |                                                                                                                                              |
| ---------- | --------------------------------- | -------- | ------------ | -------------------------------------------------------------------------------------------------------------------------------------------- |
| `render`   | `ReactElement`                    |          | `<button />` | the element to render in its place: a link, `render={<a href="…" />}` or a router's `Link`, stays a link; any other tag makes it only a look |
| `disabled` | `boolean`                         |          | `false`      | dimmed, not interactive and out of the tab order                                                                                             |
| `busy`     | `boolean`                         |          | `false`      | looks the same and keeps its place in the tab order, but can't be pressed                                                                    |
| `type`     | `"button" \| "submit" \| "reset"` |          | `"button"`   | the native `type`, on a `<button>`                                                                                                           |
| `active`   | `boolean`                         |          | `false`      | a selected state: `primary-darken` text, and the line stays stretched                                                                        |
| `...rest`  | `ComponentProps<"button">`        |          |              | spread on the element; the props of another element, such as `href`, go on the one given to `render`                                         |

## Parts

| Part                 | Element | Class                       | Built on |                         |
| -------------------- | ------- | --------------------------- | -------- | ----------------------- |
| `ButtonIndex.Marker` | `span`  | `margo-button-index-marker` |          | the line, `aria-hidden` |
| `ButtonIndex.Label`  | `span`  | `margo-button-index-label`  |          | the text                |

`ButtonIndex.Marker` takes:

| Prop      | Type                     | Required | Default    |                                    |
| --------- | ------------------------ | -------- | ---------- | ---------------------------------- |
| `render`  | `ReactElement`           |          | `<span />` | the element to render in its place |
| `...rest` | `ComponentProps<"span">` |          |            | spread on the element              |

`ButtonIndex.Label` takes:

| Prop       | Type                     | Required | Default    |                                    |
| ---------- | ------------------------ | -------- | ---------- | ---------------------------------- |
| `children` | `ReactNode`              |          |            | the text                           |
| `render`   | `ReactElement`           |          | `<span />` | the element to render in its place |
| `...rest`  | `ComponentProps<"span">` |          |            | spread on the element              |

The side of the line is the order of the parts: `Marker` before `Label` puts it on the left, after it on the right. The parts are plain elements, and the line reads the root's state through the cascade.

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
- Muted `0.75rem` text with no border and no background, as wide as its content. It has `0.5rem` of padding above and below, so the area that takes the click is taller than the text: stacked in a list, the links touch each other with no gap to miss.
- The line is `1px` high in the current color, `0.5rem` wide, `0.75rem` away from the text.
- On hover and on keyboard focus the text turns `on-main` and the line stretches to `1.75rem`, in 280ms. Active, the text is `primary-darken` and the line stays stretched.
- On keyboard focus, a `1px` `on-main` outline, `1px` away.
- The label is a block trimmed to its cap height and baseline, `text-box: trim-both cap alphabetic`, so its text sits on the center of the line, with any font.
- Rendered as a link, it has no underline: it looks the same as the button.
- Dimmed to 40% opacity when disabled.
- No ripple, no client code of its own: it works from Server Components.

Class: `margo-button-index`.

Stylesheet: `margo-ui/button-index.css`, which imports no other stylesheet.

## Example

```tsx
<ButtonIndex render={<a href="https://github.com/robertoattanasio" />}>
  <ButtonIndex.Marker />
  <ButtonIndex.Label>github</ButtonIndex.Label>
</ButtonIndex>

<ButtonIndex render={<a href="/docs" />}>
  <ButtonIndex.Label>docs</ButtonIndex.Label>
  <ButtonIndex.Marker />
</ButtonIndex>
```
