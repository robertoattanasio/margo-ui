# Checkbox

A native checkbox, styled, with an indeterminate state. Built on rib-ui's `Checkbox`, with all its parts.

```ts
Checkbox(props: CheckboxProps): JSX.Element
```

| Prop            | Type                                                   | Default |                                                        |
| --------------- | ------------------------------------------------------ | ------- | ------------------------------------------------------ |
| `indeterminate` | `boolean`                                              | `false` | sets the native `indeterminate` property               |
| `clickable`     | `boolean`                                              | `true`  | `false` makes it non-interactive, out of the tab order |
| `render`        | `ReactElement`                                         |         | the element to render in place of the input            |
| `className`     | `string`                                               |         | on the root                                            |
| `...rest`       | the props of `<input>`, without `type`, `ref` included |         | spread on the native input                             |

## Structure

| Element                   | Class                      | rib-ui part              |
| ------------------------- | -------------------------- | ------------------------ |
| `<label>`                 | `margo-checkbox`           | `Checkbox`               |
| `<input type="checkbox">` |                            | `Checkbox.Control`       |
| `<span>`, the box         | `margo-checkbox-indicator` | `Checkbox.Indicator`     |
| `<span>`, the mark        | `margo-checkbox-mark`      | a child of the indicator |

The input is visually hidden but focusable; the states are read on the root with `:has()`. rib-ui shows the mark only when checked or indeterminate; Margo UI scales and fades it.

## Behavior

- Renders `<input type="checkbox">`: controlled or uncontrolled like the native one.
- `indeterminate` has no HTML attribute: rib-ui writes it on the element through the ref.
- Presses down while pressed, unless disabled.
- The root is already a `<label>`: don't wrap it in another. Name it with `aria-label`, or point a `Label` at its input with `htmlFor` and `id`.

Class: `margo-checkbox`.

Stylesheet: `margo-ui/checkbox.css`, which brings the rib-ui CSS it builds on.

## Example

```tsx
<Checkbox id="all" checked={all} indeterminate={some && !all} onChange={toggleAll} />
<Label htmlFor="all">Select all</Label>
```
