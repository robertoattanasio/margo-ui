# Toggle

A switch: a native checkbox with `role="switch"`, a track and a thumb. Built on rib-ui's `Toggle`, with all its parts.

```ts
Toggle(props: ToggleProps): JSX.Element
```

| Prop        | Type                                                 | Required | Default                                   |                                                           |
| ----------- | ---------------------------------------------------- | -------- | ----------------------------------------- | --------------------------------------------------------- |
| `clickable` | `boolean`                                            |          | `true`                                    | `false` makes it non-interactive and out of the tab order |
| `render`    | `ReactElement`                                       |          | `<input type="checkbox" role="switch" />` | the element to render in place of the input               |
| `className` | `string`                                             |          |                                           | on the root, next to `margo-toggle`                       |
| `style`     | `CSSProperties`                                      |          |                                           | on the root                                               |
| `...rest`   | `ComponentProps<"input">`, without `type` and `role` |          |                                           | spread on the native input, `ref` included                |

## Structure

| Element                   | Class                | rib-ui part      |
| ------------------------- | -------------------- | ---------------- |
| `<label>`                 | `margo-toggle`       | `Toggle`         |
| `<input type="checkbox">` |                      | `Toggle.Control` |
| `<span>`, the track       | `margo-toggle-track` | `Toggle.Track`   |
| `<span>`, the knob        | `margo-toggle-thumb` | `Toggle.Thumb`   |

The input is visually hidden but focusable, with `data-toggle-control`; the states are read on the root with `:has()`. The track has `aria-hidden`.

## Behavior

- Controlled or uncontrolled like the native checkbox.
- The track is `2.25rem` by `1.25rem`, round, with a `border` token wide border; the knob is a circle in `on-main`.
- When checked, the border and the knob turn `--margo-color-primary`.
- The knob slides in 160ms: rib-ui moves it with `translate`, Margo UI sets the duration.
- On hover, an `on-main` border. On keyboard focus, a primary border and a `1px` `on-main` outline.
- The track scales down to 92% while pressed, unless disabled.
- Dimmed to 40% opacity when disabled; rib-ui takes away its pointer events, and those of `clickable={false}`.
- Its transitions drop to `1ms` under `prefers-reduced-motion: reduce`.
- The root is already a `<label>`: name it with `aria-label`, or point a `Label` at its input with `htmlFor` and `id`.
- Removed in 9.0: `--margo-toggle-travel`. rib-ui computes the travel from the width of the track.

Class: `margo-toggle`.

Stylesheet: `margo-ui/toggle.css`, which brings `rib-ui/toggle.css`.

## Example

```tsx
<Toggle checked={dark} onChange={(event) => setDark(event.target.checked)} aria-label="Dark mode" />
```
