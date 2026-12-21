# Toggle

A switch: a track and a thumb that slides. Built on Base UI's `Switch`.

```ts
Toggle(props: ToggleProps): JSX.Element
```

| Prop              | Type                                        | Required | Default |                                                                |
| ----------------- | ------------------------------------------- | -------- | ------- | -------------------------------------------------------------- |
| `checked`         | `boolean`                                   |          |         | whether it is on, when controlled                              |
| `defaultChecked`  | `boolean`                                   |          | `false` | whether it starts on, when not controlled                      |
| `onCheckedChange` | `(checked: boolean, eventDetails) => void`  |          |         | called when it is switched on or off                           |
| `disabled`        | `boolean`                                   |          | `false` | dimmed, not interactive and out of the tab order               |
| `busy`            | `boolean`                                   |          | `false` | looks the same and keeps the focus, but its value can't change |
| `readOnly`        | `boolean`                                   |          | `false` | its value can't change; `busy` sets it too                     |
| `required`        | `boolean`                                   |          | `false` | must be on before its form is sent                             |
| `name`            | `string`                                    |          |         | the name it is sent with in a form                             |
| `value`           | `string`                                    |          |         | the value sent when on; the browser's default is `"on"`        |
| `uncheckedValue`  | `string`                                    |          |         | the value sent when off; left out, nothing is sent             |
| `form`            | `string`                                    |          |         | the `id` of the form that owns it, when it is rendered outside |
| `id`              | `string`                                    |          |         | on the button: point a `Label` at it with `htmlFor`            |
| `inputRef`        | `Ref<HTMLInputElement>`                     |          |         | a ref to the hidden input                                      |
| `className`       | `string`                                    |          |         | on the root, next to `margo-toggle`                            |
| `style`           | `CSSProperties \| (state) => CSSProperties` |          |         | inline styles, or a function of the state                      |
| `...rest`         | `ComponentProps<"button">`                  |          |         | spread on the root, `aria-label` and `ref` included            |

`eventDetails` is Base UI's: it carries the `reason` of the change and the native `event`, and `eventDetails.cancel()` stops the change.

## Structure

| Element                   | Class                | Base UI part       |
| ------------------------- | -------------------- | ------------------ |
| `<button role="switch">`  | `margo-toggle`       | `Switch.Root`      |
| `<span>`, the track       | `margo-toggle-track` |                    |
| `<span>`, the thumb       | `margo-toggle-thumb` | `Switch.Thumb`     |
| `<input type="checkbox">` |                      | written by Base UI |

The input comes right after the button, hidden and out of the tab order: it is there for forms.

## Data attributes

| Attribute        |                                |
| ---------------- | ------------------------------ |
| `data-checked`   | present when on                |
| `data-unchecked` | present when off               |
| `data-disabled`  | present when disabled          |
| `data-readonly`  | present when read-only or busy |
| `data-required`  | present when required          |

They are on the root and on the thumb. The root also has `aria-checked`. `busy` is read from `[aria-busy="true"]`.

## Behavior

- Controlled with `checked` and `onCheckedChange`, or not controlled with `defaultChecked`.
- A click, Space, Enter and a click on its `Label` switch it. It has no text of its own: name it with `aria-label`, or with a [Label](./label.md) pointing at its `id`.
- `busy` leaves it in the tab order and takes away the pointer and the change: its value stays what it is.
- The track is `2.25rem` by `1.25rem`, round, with a `border` token wide border; the thumb is a circle in `on-main`.
- When on, the border and the thumb turn `primary`.
- The thumb slides to the other end in 160ms. Its travel is computed from the width of the track, so a wider track needs nothing else, and it mirrors in a right-to-left page.
- On hover, an `on-main` border. On keyboard focus, a `1px` `on-main` outline around the track.
- The track scales down to 92% while pressed, unless busy.
- Dimmed to 40% opacity and without pointer events when disabled.
- Its transitions drop to `1ms` under `prefers-reduced-motion: reduce`.

Class: `margo-toggle`.

Stylesheet: `margo-ui/toggle.css`, which imports no other stylesheet.

## Example

```tsx
<Toggle checked={dark} onCheckedChange={setDark} aria-label="Dark mode" />
```
