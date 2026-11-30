# Toggle

A switch: a native checkbox with `role="switch"`, a track and a thumb. Built on rib-ui's `Toggle`, with all its parts.

```ts
Toggle(props: ToggleProps): JSX.Element
```

`clickable` and `render` come from rib-ui. `className` and `style` go on the root; every other prop goes on the native input: the props of `<input>`, without `type` and `role`, `ref` included.

## Structure

| Element                   | Class                | rib-ui part      |
| ------------------------- | -------------------- | ---------------- |
| `<label>`                 | `margo-toggle`       | `Toggle`         |
| `<input type="checkbox">` |                      | `Toggle.Control` |
| `<span>`, the track       | `margo-toggle-track` | `Toggle.Track`   |
| `<span>`, the knob        | `margo-toggle-thumb` | `Toggle.Thumb`   |

The input is visually hidden but focusable; the states are read on the root with `:has()`.

## Behavior

- Controlled or uncontrolled like the native checkbox.
- When checked, the border and the knob turn `--margo-color-primary`.
- The knob slides in 160ms: rib-ui moves it with `translate`, Margo UI sets the duration.
- Presses down while pressed, unless disabled.
- The root is already a `<label>`: name it with `aria-label`, or point a `Label` at its input with `htmlFor` and `id`.
- Removed in 9.0: `--margo-toggle-travel`. rib-ui computes the travel from the width of the track.

Class: `margo-toggle`.

Stylesheet: `margo-ui/toggle.css`, which brings the rib-ui CSS it builds on.

## Example

```tsx
<Toggle
  checked={dark}
  onChange={(event) => setDark(event.target.checked)}
  aria-label="Dark mode"
/>
```
