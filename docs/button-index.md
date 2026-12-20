# ButtonIndex

A text link for lists, such as a sitemap or the links of a card, led or followed by a short line that stretches on hover and focus. Built on rib-ui's `Button`.

```ts
ButtonIndex(props: ButtonIndexProps): JSX.Element
```

| Prop        | Type                              | Required | Default      |                                                                                       |
| ----------- | --------------------------------- | -------- | ------------ | ------------------------------------------------------------------------------------- |
| `render`    | `ReactElement`                    |          | `<button />` | the element to render in its place, `render={<a href="…" />}`                         |
| `clickable` | `boolean`                         |          | `true`       | `false` makes it non-interactive and out of the tab order                             |
| `disabled`  | `boolean`                         |          | `false`      | native `disabled`; a `div` or a link rendered as a button gets `aria-disabled`        |
| `type`      | `"button" \| "submit" \| "reset"` |          | `"button"`   | the native `type`, set only on a `<button>`                                           |
| `active`    | `boolean`                         |          | `false`      | a selected state: the line stays stretched                                            |
| `...rest`   | `ComponentProps<"button">`        |          |              | spread on the element; with `render`, the props of the element it renders are allowed |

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

The label keeps the full line height, unlike `Button.Label`, which trims it to the cap height: in a list, the lines of text keep their natural rhythm. The side of the line is the order of the parts: `Marker` before `Label` puts it on the left, after it on the right. No context and no state: the parts are plain elements, and the line reads the root's state through the cascade.

## Data attributes

| Attribute           |                                             |
| ------------------- | ------------------------------------------- |
| `data-margo-active` | `active`, always set: `"true"` or `"false"` |

`disabled` is read from `:disabled` and `[aria-disabled="true"]`, `clickable` from `[data-clickable="false"]`: both come from rib-ui.

## Behavior

- Everything rib-ui's `Button` does: a `div` given to `render` behaves as a button, a link loses its `href` when disabled.
- Muted `0.75rem` text, with no focus outline. On hover and keyboard focus the text turns `on-main`, as in `ButtonMicro`, and the line stretches from `0.5rem` to `1.75rem`; when active the text is `primary-darken` and the line stays stretched.
- The line is `1px` high in the current color.
- The label is a block trimmed to its cap height and baseline, `text-box: trim-both cap alphabetic`, so its text sits on the center of the line, with any font.
- Rendered as a link, it has no underline: it looks the same as the button.
- Dimmed to 40% opacity when disabled; rib-ui takes away its pointer events.
- No ripple, no client code: the parts work from Server Components.

Class: `margo-button-index`.

Stylesheet: `margo-ui/button-index.css`, which brings `rib-ui/button.css`.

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
