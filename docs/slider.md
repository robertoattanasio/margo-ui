# Slider

A slider with one thumb, and the filled part of its track drawn. Built on Base UI's `Slider`.

```ts
Slider(props: SliderProps): JSX.Element
```

| Prop                     | Type                                        | Required | Default        |                                                                                     |
| ------------------------ | ------------------------------------------- | -------- | -------------- | ----------------------------------------------------------------------------------- |
| `value`                  | `number`                                    |          |                | the value, when controlled                                                          |
| `defaultValue`           | `number`                                    |          |                | the value at first, when not controlled                                             |
| `onValueChange`          | `(value: number, eventDetails) => void`     |          |                | called on every change, while dragging too                                          |
| `onValueCommitted`       | `(value: number, eventDetails) => void`     |          |                | called when the change is done: the pointer is released, or a key is pressed        |
| `min`                    | `number`                                    |          | `0`            | the lowest value                                                                    |
| `max`                    | `number`                                    |          | `100`          | the highest value                                                                   |
| `step`                   | `number`                                    |          | `1`            | the distance between two values                                                     |
| `largeStep`              | `number`                                    |          | `10`           | the step of Page Up, Page Down and Shift with an arrow                              |
| `thumbAlignment`         | `"center" \| "edge" \| "edge-client-only"`  |          | `"center"`     | at the ends, whether the center of the thumb or its edge meets the end of the track |
| `minStepsBetweenValues`  | `number`                                    |          | `0`            | Base UI's, for a slider with two thumbs: no effect here                             |
| `thumbCollisionBehavior` | `"push" \| "swap" \| "none"`                |          | `"push"`       | Base UI's, for a slider with two thumbs: no effect here                             |
| `disabled`               | `boolean`                                   |          | `false`        | dimmed, not interactive and out of the tab order                                    |
| `busy`                   | `boolean`                                   |          | `false`        | looks the same and keeps the focus, but its value can't change                      |
| `aria-label`             | `string`                                    |          |                | its name: it goes on the thumb's input, the element a screen reader reads           |
| `name`                   | `string`                                    |          |                | the name it is sent with in a form                                                  |
| `form`                   | `string`                                    |          |                | the `id` of the form that owns it, when it is rendered outside                      |
| `format`                 | `Intl.NumberFormatOptions`                  |          |                | how the value is written for assistive technology                                   |
| `locale`                 | `Intl.LocalesArgument`                      |          |                | the locale of that format; the user's, left out                                     |
| `orientation`            | `"horizontal" \| "vertical"`                |          | `"horizontal"` | Base UI's; the kit only styles the horizontal one                                   |
| `className`              | `string`                                    |          |                | on the root, next to `margo-slider`                                                 |
| `style`                  | `CSSProperties \| (state) => CSSProperties` |          |                | inline styles, or a function of the state                                           |
| `...rest`                | `ComponentProps<"div">`                     |          |                | spread on the root                                                                  |

`eventDetails` is Base UI's: it carries the `reason` of the change and the native `event`. The value is one number: the kit draws one thumb, not Base UI's range slider.

## Structure

| Element                | Class                    | Base UI part       |
| ---------------------- | ------------------------ | ------------------ |
| `<div role="group">`   | `margo-slider`           | `Slider.Root`      |
| `<div>`                | `margo-slider-control`   | `Slider.Control`   |
| `<div>`, the track     | `margo-slider-track`     | `Slider.Track`     |
| `<div>`, the fill      | `margo-slider-indicator` | `Slider.Indicator` |
| `<div>`, the thumb     | `margo-slider-thumb`     | `Slider.Thumb`     |
| `<input type="range">` |                          | written by Base UI |

The input sits inside the thumb, hidden: it takes the focus and the keys, and carries the value for forms and screen readers.

## Data attributes

| Attribute          |                                 |
| ------------------ | ------------------------------- |
| `data-dragging`    | present while the thumb is held |
| `data-disabled`    | present when disabled           |
| `data-orientation` | `"horizontal"`                  |

They are on every element. `busy` is read from `[aria-busy="true"]` on the root.

## Custom properties

| Property                      | Default                            |
| ----------------------------- | ---------------------------------- |
| `--margo-slider-track`        | `--margo-color-border`             |
| `--margo-slider-fill`         | `--margo-color-primary`            |
| `--margo-slider-thumb`        | `--margo-color-primary`            |
| `--margo-slider-thumb-border` | `--margo-color-primary-darken`     |
| `--margo-slider-thumb-shadow` | a soft shadow, darker in dark mode |
| `--margo-slider-thumb-size`   | `1rem`                             |
| `--margo-slider-track-size`   | `0.25rem`                          |

Set them on the slider's class to restyle it.

## Behavior

- Controlled with `value` and `onValueChange`, or not controlled with `defaultValue`.
- A press anywhere on the track moves the thumb there, and it can be dragged from that same press. The arrows move it by `step`, Page Up, Page Down and Shift with an arrow by `largeStep`, Home and End to the ends.
- `busy` leaves the thumb in the tab order, takes the pointer away and cancels every change, the keyboard's too.
- Full width, `1.25rem` high: the whole height takes the pointer, not only the `0.25rem` track. The track is inset by half a thumb on each side, so the thumb never leaves the slider at its ends.
- The thumb is round, with a `border` token wide border. On hover anywhere on the slider its border turns `on-main`; on keyboard focus it shows a `1px` `on-main` outline; it scales down to 92% while dragged.
- Dimmed to 40% opacity and without pointer events when disabled.
- A client component.

Class: `margo-slider`.

Stylesheet: `margo-ui/slider.css`, which imports no other stylesheet.

## Example

```tsx
<Slider min={0} max={10} value={volume} onValueChange={setVolume} aria-label="Volume" />
```
