# ButtonMicro

A small, plain text button. Built on rib-ui's `Button`.

```ts
ButtonMicro(props: ButtonMicroProps): JSX.Element
```

| Prop        | Type                              | Required | Default      |                                                                                       |
| ----------- | --------------------------------- | -------- | ------------ | ------------------------------------------------------------------------------------- |
| `render`    | `ReactElement`                    |          | `<button />` | the element to render in its place, `render={<a href="…" />}`                         |
| `clickable` | `boolean`                         |          | `true`       | `false` makes it non-interactive and out of the tab order                             |
| `disabled`  | `boolean`                         |          | `false`      | native `disabled`; a `div` or a link rendered as a button gets `aria-disabled`        |
| `type`      | `"button" \| "submit" \| "reset"` |          | `"button"`   | the native `type`, set only on a `<button>`                                           |
| `active`    | `boolean`                         |          | `false`      | a selected state                                                                      |
| `...rest`   | `ComponentProps<"button">`        |          |              | spread on the element; with `render`, the props of the element it renders are allowed |

## Data attributes

| Attribute           |                                             |
| ------------------- | ------------------------------------------- |
| `data-margo-active` | `active`, always set: `"true"` or `"false"` |

## Behavior

- Everything rib-ui's `Button` does: a `div` given to `render` behaves as a button, a link loses its `href` when disabled.
- Muted `0.75rem` text, underlined `2px` below, with no focus outline.
- Active, the text is `primary-darken`. On hover and keyboard focus it turns `on-main`.
- Dimmed to 40% opacity when disabled: a native `:disabled` element, or a `div` or a link with `aria-disabled="true"`. rib-ui takes away its pointer events.
- No ripple, no client code.

Class: `margo-button-micro`.

Stylesheet: `margo-ui/button-micro.css`, which brings `rib-ui/button.css`.

## Example

```tsx
<ButtonMicro onClick={copy}>copy</ButtonMicro>
```
