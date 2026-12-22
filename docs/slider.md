# Slider

A slider: one thumb unless you write the parts yourself, and the filled part of its track drawn. Built on Base UI's `Slider`.

```ts
Slider<Value extends number | readonly number[]>(props: SliderProps<Value>): JSX.Element
```

| Prop                     | Type                                                         | Required | Default                                        |                                                                                                                                                                   |
| ------------------------ | ------------------------------------------------------------ | -------- | ---------------------------------------------- | ----------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `value`                  | `number \| readonly number[]`                                |          |                                                | the value, when controlled; an array for a range                                                                                                                  |
| `defaultValue`           | `number \| readonly number[]`                                |          |                                                | the value at first, when not controlled                                                                                                                           |
| `onValueChange`          | `(value: number \| readonly number[], eventDetails) => void` |          |                                                | called on every change, while dragging too                                                                                                                        |
| `onValueCommitted`       | `(value: number \| readonly number[], eventDetails) => void` |          |                                                | called when the change is done: the pointer is released, or a key is pressed                                                                                      |
| `min`                    | `number`                                                     |          | `0`                                            | the lowest value                                                                                                                                                  |
| `max`                    | `number`                                                     |          | `100`                                          | the highest value                                                                                                                                                 |
| `step`                   | `number`                                                     |          | `1`                                            | the distance between two values                                                                                                                                   |
| `largeStep`              | `number`                                                     |          | `10`                                           | the step of Page Up, Page Down and Shift with an arrow                                                                                                            |
| `thumbAlignment`         | `"center" \| "edge" \| "edge-client-only"`                   |          | `"center"`                                     | at the ends, whether the center of the thumb or its edge meets the end of the track                                                                               |
| `minStepsBetweenValues`  | `number`                                                     |          | `0`                                            | for a range: the least number of steps between two thumbs                                                                                                         |
| `thumbCollisionBehavior` | `"push" \| "swap" \| "none"`                                 |          | `"push"`                                       | for a range: what a thumb does when it meets the other one                                                                                                        |
| `disabled`               | `boolean`                                                    |          | `false`                                        | dimmed, not interactive and out of the tab order                                                                                                                  |
| `busy`                   | `boolean`                                                    |          | `false`                                        | looks the same and keeps the focus, but its value can't change                                                                                                    |
| `aria-label`             | `string`                                                     |          |                                                | its name: the default parts hand it to the thumb, on the input a screen reader reads. With your own `children` it stays on the root: name each `Slider.Thumb` too |
| `name`                   | `string`                                                     |          |                                                | the name it is sent with in a form                                                                                                                                |
| `form`                   | `string`                                                     |          |                                                | the `id` of the form that owns it, when it is rendered outside                                                                                                    |
| `format`                 | `Intl.NumberFormatOptions`                                   |          |                                                | how the value is written for assistive technology                                                                                                                 |
| `locale`                 | `Intl.LocalesArgument`                                       |          |                                                | the locale of that format; the user's, left out                                                                                                                   |
| `orientation`            | `"horizontal" \| "vertical"`                                 |          | `"horizontal"`                                 | Base UI's; the kit only styles the horizontal one                                                                                                                 |
| `children`               | `ReactNode`                                                  |          | the control, the track, its fill and one thumb | the parts: write your own for a range                                                                                                                             |
| `className`              | `string \| (state) => string`                                |          |                                                | on the root, next to `margo-slider`, or a function of the state                                                                                                   |
| `style`                  | `CSSProperties \| (state) => CSSProperties`                  |          |                                                | inline styles, or a function of the state                                                                                                                         |
| `...rest`                | every prop of Base UI's `Slider.Root`                        |          |                                                | spread on the root                                                                                                                                                |

`eventDetails` is Base UI's: it carries the `reason` of the change and the native `event`. The slider is generic on its value: `onValueChange` and `onValueCommitted` receive a number when `value` or `defaultValue` is a number, and the array when it is an array. With neither, the value reaches them as `number | readonly number[]`: narrow it before you store it.

## Parts

The parts are Base UI's, one for one, and each takes every prop of its Base UI part. margo-ui dresses some of them and leaves the others as they are.

| Part               | Class                    | Built on                      |                                                                               |
| ------------------ | ------------------------ | ----------------------------- | ----------------------------------------------------------------------------- |
| `Slider.Control`   | `margo-slider-control`   | `Slider.Control` of Base UI   | the area that takes the pointer                                               |
| `Slider.Track`     | `margo-slider-track`     | `Slider.Track` of Base UI     | the line the thumb moves on; holds the indicator and the thumbs               |
| `Slider.Indicator` | `margo-slider-indicator` | `Slider.Indicator` of Base UI | the filled part of the track                                                  |
| `Slider.Thumb`     | `margo-slider-thumb`     | `Slider.Thumb` of Base UI     | the handle, with its hidden input; takes `index`, `aria-label` and `disabled` |
| `Slider.Label`     |                          | `Slider.Label` of Base UI     | a label that names the slider, with no look                                   |
| `Slider.Value`     |                          | `Slider.Value` of Base UI     | the value as text, in an `<output>`, with no look                             |

The root renders a `Slider.Control`, a `Slider.Track`, a `Slider.Indicator` and one `Slider.Thumb` when it has no `children`, and hands its `aria-label` to that thumb. Your own `children` take their place. For a range, pass an array as the value and write a `Slider.Thumb` for each number in it, with its `index` and its own `aria-label`.

## Structure

With the default parts:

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

| Attribute          |                                  |
| ------------------ | -------------------------------- |
| `data-dragging`    | present while the thumb is held  |
| `data-disabled`    | present when disabled            |
| `data-orientation` | `"horizontal"` or `"vertical"`   |
| `data-index`       | on a thumb: its place in a range |

The first three are on the root and on every part. `busy` is read from `[aria-busy="true"]` on the root.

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

Set them on the root's class to restyle it: the parts read them.

## Behavior

- Controlled with `value` and `onValueChange`, or not controlled with `defaultValue`.
- A press anywhere on the track moves the thumb there, and it can be dragged from that same press. The arrows move it by `step`, Page Up, Page Down and Shift with an arrow by `largeStep`, Home and End to the ends.
- `busy` leaves the thumb in the tab order, takes the pointer away and cancels every change, the keyboard's too.
- Full width. The control is `1.25rem` high: the whole height takes the pointer, not only the `0.25rem` track. The track is inset by half a thumb on each side, so the thumb never leaves the slider at its ends.
- The thumb is round, with a `border` token wide border. On hover anywhere on the control its border turns `on-main`; on keyboard focus it shows a `1px` `on-main` outline; it scales down to 92% while dragged.
- Dimmed to 40% opacity and without pointer events when disabled.
- The root needs the browser; the parts work from Server Components.

Class: `margo-slider`, on the root.

Stylesheet: `margo-ui/slider.css`, which imports no other stylesheet.

## Example

```tsx
<Slider min={0} max={10} value={volume} onValueChange={setVolume} aria-label="Volume" />
```

A range, written with the parts:

```tsx
<Slider defaultValue={[20, 80]}>
  <Slider.Control>
    <Slider.Track>
      <Slider.Indicator />
      <Slider.Thumb index={0} aria-label="Lowest price" />
      <Slider.Thumb index={1} aria-label="Highest price" />
    </Slider.Track>
  </Slider.Control>
</Slider>
```
