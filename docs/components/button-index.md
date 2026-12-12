# ButtonIndex

A text link for lists, such as a sitemap or the links of a card, led or followed by a short line that stretches on hover and focus. Built on rib-ui's `Button`.

```ts
ButtonIndex(props: ButtonIndexProps): JSX.Element
```

| Prop        | Type                                                         | Default      |                                                                                |
| ----------- | ------------------------------------------------------------ | ------------ | ------------------------------------------------------------------------------ |
| `render`    | `ReactElement`                                               | `<button />` | the element to render in its place, `render={<a href="…" />}`                  |
| `clickable` | `boolean`                                                    | `true`       | `false` makes it non-interactive and out of the tab order                      |
| `disabled`  | `boolean`                                                    | `false`      | native `disabled`; a `div` or a link rendered as a button gets `aria-disabled` |
| `active`    | `boolean`                                                    | `false`      | a selected state: the line stays stretched                                     |
| `...rest`   | the props of `<button>`, or of the element given to `render` |              | spread on the element                                                          |

## Parts

| Part                 | Element | Class                       | Built on |                                      |
| -------------------- | ------- | --------------------------- | -------- | ------------------------------------ |
| `ButtonIndex.Marker` | `span`  | `margo-button-index-marker` |          | the line, `aria-hidden`, no children |
| `ButtonIndex.Label`  | `span`  | `margo-button-index-label`  |          | the text, `children`                 |

The label keeps the full line height, unlike `Button.Label`, which trims it to the cap height: in a list, the lines of text keep their natural rhythm. The side of the line is the order of the parts: `Marker` before `Label` puts it on the left, after it on the right. No context and no state: the parts are plain elements, and the line reads the root's state through the cascade.

## Data attributes

| Attribute           |          |
| ------------------- | -------- |
| `data-margo-active` | `active` |

`disabled` is read from `:disabled` and `[aria-disabled="true"]`, `clickable` from `[data-clickable="false"]`: both come from rib-ui.

## Behavior

- Everything rib-ui's `Button` does: a `div` given to `render` behaves as a button, a link loses its `href` when disabled, `type="button"` by default.
- Muted text, no underline. On hover and focus the text turns `on-main`, as in `ButtonMicro`, and the line stretches from `0.5rem` to `1.75rem`; when active the text is `primary-darken` and the line stays stretched.
- The line is `1px` high in the current color.
- Dimmed when disabled; rib-ui takes away its pointer events.
- No ripple, no client code: the parts work from Server Components.

Class: `margo-button-index`.

Stylesheet: `margo-ui/button-index.css`, which brings the rib-ui CSS it builds on.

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
