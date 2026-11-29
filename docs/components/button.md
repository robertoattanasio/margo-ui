# Button

A button with a ripple, and parts for an icon and a label. Built on rib-ui's `Button`.

```ts
Button(props: ButtonProps): JSX.Element
```

| Prop        | Type           | Default      |                                                                          |
| ----------- | -------------- | ------------ | ------------------------------------------------------------------------ |
| `render`    | `ReactElement` | `<button />` | the element to render in its place, `render={<a href="…" />}`            |
| `clickable` | `boolean`      | `true`       | `false` makes it non-interactive, out of the tab order, ripple off       |
| `disabled`  | `boolean`      | `false`      | native `disabled`; a `div` or a link rendered as a button gets `aria-disabled` |
| `active`    | `boolean`      | `false`      | a selected state                                                         |
| `...rest`   | the props of `<button>`, or of the element given to `render` |  | spread on the element            |

## Parts

| Part           | Element | Class                | Built on              |                     |
| -------------- | ------- | -------------------- | --------------------- | ------------------- |
| `Button.Icon`  | `span`  | `margo-button-icon`  | `Button.Icon` of rib  | an icon, `children` |
| `Button.Label` | `span`  | `margo-button-label` | `Button.Label` of rib | a label, `children` |

## Data attributes

| Attribute           |          |
| ------------------- | -------- |
| `data-margo-active` | `active` |

`disabled` is read from `:disabled` and `[aria-disabled="true"]`, `clickable` from `[data-clickable="false"]`: both come from rib-ui.

## Behavior

- Everything rib-ui's `Button` does: a `div` given to `render` behaves as a button (role, tab stop, Enter and Space), a link loses its `href` when disabled, `type="button"` by default.
- Primary border and shadow when active or focused, `on-main` border on hover.
- Scales down while pressed, and ripples from the pointer.
- The label is lowercase and never wraps.
- Dimmed and without pointer events when disabled.
- Parts work from Server Components: only the root is a client component.

Class: `margo-button`. Import `rib-ui/button.css` before `margo-ui/css` is not needed: `margo.css` imports it.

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
