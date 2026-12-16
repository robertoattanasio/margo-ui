# Checkbox

A native checkbox, styled, with an indeterminate state. Built on rib-ui's `Checkbox`, with all its parts.

```ts
Checkbox(props: CheckboxProps): JSX.Element
```

| Prop            | Type                                      | Required | Default                     |                                                           |
| --------------- | ----------------------------------------- | -------- | --------------------------- | --------------------------------------------------------- |
| `indeterminate` | `boolean`                                 |          | `false`                     | sets the native `indeterminate` property                  |
| `clickable`     | `boolean`                                 |          | `true`                      | `false` makes it non-interactive and out of the tab order |
| `render`        | `ReactElement`                            |          | `<input type="checkbox" />` | the element to render in place of the input               |
| `className`     | `string`                                  |          |                             | on the root, next to `margo-checkbox`                     |
| `style`         | `CSSProperties`                           |          |                             | on the root                                               |
| `...rest`       | `ComponentProps<"input">`, without `type` |          |                             | spread on the native input, `ref` included                |

## Structure

| Element                   | Class                      | rib-ui part              |
| ------------------------- | -------------------------- | ------------------------ |
| `<label>`                 | `margo-checkbox`           | `Checkbox`               |
| `<input type="checkbox">` |                            | `Checkbox.Control`       |
| `<span>`, the box         | `margo-checkbox-indicator` | `Checkbox.Indicator`     |
| `<span>`, the mark        | `margo-checkbox-mark`      | a child of the indicator |

The input is visually hidden but focusable, with `data-checkbox-control`; the states are read on the root with `:has()`. rib-ui shows the mark only when checked or indeterminate; Margo UI scales and fades it.

## Behavior

- Renders `<input type="checkbox">`: controlled or uncontrolled like the native one.
- `indeterminate` has no HTML attribute: rib-ui writes it on the element through the ref.
- The box is a `1.25rem` square with a `border` token wide border. Checked or indeterminate, the border turns primary and the mark shows: a tick when checked, a short bar when indeterminate.
- On hover, an `on-main` border. On keyboard focus, a primary border and a `1px` `on-main` outline.
- The box scales down to 92% while pressed, unless disabled.
- Dimmed to 40% opacity when disabled; rib-ui takes away its pointer events, and those of `clickable={false}`.
- Its transitions drop to `1ms` under `prefers-reduced-motion: reduce`.
- The root is already a `<label>`: don't wrap it in another. Name it with `aria-label`, or point a `Label` at its input with `htmlFor` and `id`.

Class: `margo-checkbox`.

Stylesheet: `margo-ui/checkbox.css`, which brings `rib-ui/checkbox.css`.

## Example

```tsx
<Checkbox id="all" checked={all} indeterminate={some && !all} onChange={toggleAll} />
<Label htmlFor="all">Select all</Label>
```
