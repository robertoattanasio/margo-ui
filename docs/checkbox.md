# Checkbox

A checkbox, with an indeterminate state. Built on Base UI's `Checkbox`.

```ts
Checkbox(props: CheckboxProps): JSX.Element
```

| Prop              | Type                                             | Required | Default                  |                                                                                             |
| ----------------- | ------------------------------------------------ | -------- | ------------------------ | ------------------------------------------------------------------------------------------- |
| `checked`         | `boolean`                                        |          |                          | whether it is ticked, when controlled                                                       |
| `defaultChecked`  | `boolean`                                        |          | `false`                  | whether it starts ticked, when not controlled                                               |
| `onCheckedChange` | `(checked: boolean, eventDetails) => void`       |          |                          | called when it is ticked or unticked                                                        |
| `indeterminate`   | `boolean`                                        |          | `false`                  | a mixed state, neither ticked nor unticked: it draws a bar                                  |
| `disabled`        | `boolean`                                        |          | `false`                  | dimmed, not interactive and out of the tab order                                            |
| `busy`            | `boolean`                                        |          | `false`                  | looks the same and keeps the focus, but its value can't change                              |
| `readOnly`        | `boolean`                                        |          | `false`                  | its value can't change; `busy` sets it too                                                  |
| `required`        | `boolean`                                        |          | `false`                  | must be ticked before its form is sent                                                      |
| `name`            | `string`                                         |          |                          | the name it is sent with in a form                                                          |
| `value`           | `string`                                         |          |                          | the value sent when ticked; the browser's default is `"on"`                                 |
| `uncheckedValue`  | `string`                                         |          |                          | the value sent when not ticked; left out, nothing is sent                                   |
| `form`            | `string`                                         |          |                          | the `id` of the form that owns it, when it is rendered outside                              |
| `id`              | `string`                                         |          |                          | on the button: point a `Label` at it with `htmlFor`                                         |
| `inputRef`        | `Ref<HTMLInputElement>`                          |          |                          | a ref to the hidden input                                                                   |
| `parent`          | `boolean`                                        |          | `false`                  | it controls the other checkboxes of a Base UI `CheckboxGroup`                               |
| `children`        | `ReactNode`                                      |          | `<Checkbox.Indicator />` | what goes inside the box: your own takes the place of the mark                              |
| `render`          | `ReactElement \| (props, state) => ReactElement` |          | `<button />`             | the element to render in its place; pass `nativeButton={false}` when it is not a `<button>` |
| `className`       | `string \| (state) => string`                    |          |                          | on the root, next to `margo-checkbox`, or a function of the state                           |
| `style`           | `CSSProperties \| (state) => CSSProperties`      |          |                          | inline styles, or a function of the state                                                   |
| `...rest`         | every prop of Base UI's `Checkbox.Root`          |          |                          | spread on the root, `aria-label` and `ref` included                                         |

`eventDetails` is Base UI's: it carries the `reason` of the change and the native `event`, and `eventDetails.cancel()` stops the change.

## Parts

The parts are Base UI's, one for one, and each takes every prop of its Base UI part: `className` and `style` also as a function of the state, `render` as an element or a function.

| Part                 | Class                      | Built on                        |                                                                       |
| -------------------- | -------------------------- | ------------------------------- | --------------------------------------------------------------------- |
| `Checkbox`           | `margo-checkbox`           | `Checkbox.Root` of Base UI      | the box; `nativeButton` and `render={<button />}` unless you set them |
| `Checkbox.Indicator` | `margo-checkbox-indicator` | `Checkbox.Indicator` of Base UI | the mark; `keepMounted` unless you set it                             |

The root renders a `Checkbox.Indicator` when it has no `children`. Your own `children` take its place: write a `Checkbox.Indicator` inside them to keep the mark, with its own props or your own content.

## Structure

| Element                             | Class                      | Base UI part         |
| ----------------------------------- | -------------------------- | -------------------- |
| `<button role="checkbox">`, the box | `margo-checkbox`           | `Checkbox.Root`      |
| `<span>`, the mark                  | `margo-checkbox-indicator` | `Checkbox.Indicator` |
| `<input type="checkbox">`           |                            | written by Base UI   |

The input comes right after the button, hidden and out of the tab order: it is there for forms. The mark is kept in the page, and shown only when checked or indeterminate: the stylesheet reads `[data-checked]` and `[data-indeterminate]` on it.

## Data attributes

| Attribute            |                                |
| -------------------- | ------------------------------ |
| `data-checked`       | present when ticked            |
| `data-unchecked`     | present when not ticked        |
| `data-indeterminate` | present when indeterminate     |
| `data-disabled`      | present when disabled          |
| `data-readonly`      | present when read-only or busy |
| `data-required`      | present when required          |

They are on the root and on the indicator. The root also has `aria-checked`, `"mixed"` when indeterminate. `busy` is read from `[aria-busy="true"]`.

## Behavior

- Controlled with `checked` and `onCheckedChange`, or not controlled with `defaultChecked`.
- A click, Space and a click on its `Label` toggle it. It has no text of its own: name it with `aria-label`, or with a [Label](./label.md) pointing at its `id`.
- `busy` leaves it in the tab order and takes away the pointer and the change: its value stays what it is.
- The box is a `1.25rem` square with a `border` token wide border and `0.25rem` of padding, which the mark fills. Checked or indeterminate, the border turns `primary` and the mark shows: a tick when checked, a short bar when indeterminate. The mark scales and fades in, in 160ms.
- On hover, an `on-main` border. On keyboard focus, a `1px` `on-main` outline around the box.
- The box scales down to 92% while pressed, unless busy.
- Dimmed to 40% opacity and without pointer events when disabled.
- Its transitions drop to `1ms` under `prefers-reduced-motion: reduce`.

Class: `margo-checkbox`, on the box.

Stylesheet: `margo-ui/checkbox.css`, which imports no other stylesheet.

## Example

```tsx
<Checkbox id="all" checked={all} indeterminate={some && !all} onCheckedChange={toggleAll} />
<Label htmlFor="all">Select all</Label>
```
