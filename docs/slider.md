# Slider

A native range input, with the filled part of the track drawn. Built on rib-ui's `Slider`.

```ts
Slider(props: SliderProps): JSX.Element
```

| Prop        | Type                                      | Required | Default                  |                                                           |
| ----------- | ----------------------------------------- | -------- | ------------------------ | --------------------------------------------------------- |
| `min`       | `number \| string`                        |          | `0`                      | the native `min`                                          |
| `max`       | `number \| string`                        |          | `100`                    | the native `max`                                          |
| `clickable` | `boolean`                                 |          | `true`                   | `false` makes it non-interactive and out of the tab order |
| `render`    | `ReactElement`                            |          | `<input type="range" />` | the element to render in its place                        |
| `...rest`   | `ComponentProps<"input">`, without `type` |          |                          | spread on the element, `ref` included                     |

## Custom properties

| Property                      | Default                               |
| ----------------------------- | ------------------------------------- |
| `--margo-slider-track`        | `--margo-color-border`                |
| `--margo-slider-fill`         | `--margo-color-primary`               |
| `--margo-slider-thumb`        | `--margo-color-primary`               |
| `--margo-slider-thumb-border` | `--margo-color-primary-darken`        |
| `--margo-slider-thumb-shadow` | a soft shadow, darker in dark mode    |
| `--margo-slider-thumb-size`   | `1rem`                                |
| `--margo-slider-track-size`   | `0.25rem`                             |
| `--rib-slider-value`          | written by rib-ui: the filled percent |

Set them on the slider's class to restyle it.

## Behavior

- Controlled or uncontrolled like the native input.
- The filled part follows `value`, or `defaultValue`, or the middle of the range. On every `input` event rib-ui writes it on the element directly, so it follows the thumb before React renders again. Your own `onInput` still runs.
- In Firefox the filled part is the native `::-moz-range-progress`, not `--rib-slider-value`.
- Full width, `1.25rem` high. The thumb is round with a `border` token wide border; it scales down to 92% while pressed, and shows an `on-main` outline on keyboard focus.
- Dimmed to 40% opacity when disabled; rib-ui takes away its pointer events.
- A client component.

Class: `margo-slider`.

Stylesheet: `margo-ui/slider.css`, which brings `rib-ui/slider.css`.

## Example

```tsx
<Slider min={0} max={10} value={volume} onChange={(event) => setVolume(event.target.valueAsNumber)} />
```
