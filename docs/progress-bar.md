# ProgressBar

A thin progress bar, determinate or indeterminate. Built on Base UI's `Progress`.

```ts
ProgressBar(props: ProgressBarProps): JSX.Element
```

| Prop               | Type                                                        | Required | Default                                     |                                                                       |
| ------------------ | ----------------------------------------------------------- | -------- | ------------------------------------------- | --------------------------------------------------------------------- |
| `value`            | `number \| null`                                            |          | `null`                                      | the progress; without it the bar is indeterminate and loops           |
| `min`              | `number`                                                    |          | `0`                                         | the value of an empty bar                                             |
| `max`              | `number`                                                    |          | `100`                                       | the value that fills the bar                                          |
| `animate`          | `boolean`                                                   |          | `true`                                      | animates changes of `value`                                           |
| `delay`            | `number \| string`                                          |          |                                             | before the animation starts. A number is milliseconds                 |
| `fill`             | `string`                                                    |          | a gradient of `primary-darken` to `primary` | any CSS `background`                                                  |
| `format`           | `Intl.NumberFormatOptions`                                  |          |                                             | how the value is written for assistive technology                     |
| `locale`           | `Intl.LocalesArgument`                                      |          |                                             | the locale of that format; the user's, left out                       |
| `getAriaValueText` | `(formattedValue: string, value: number \| null) => string` |          |                                             | writes `aria-valuetext` from the value                                |
| `aria-valuetext`   | `string`                                                    |          |                                             | a fixed text for the value                                            |
| `children`         | `ReactNode`                                                 |          | `<ProgressBar.Indicator />`                 | what goes inside the bar: your own takes the place of the fill        |
| `className`        | `string \| (state) => string`                               |          |                                             | on the root, next to `margo-progress-bar`, or a function of the state |
| `style`            | `CSSProperties \| (state) => CSSProperties`                 |          |                                             | merged with its own, which set the two custom properties below        |
| `...rest`          | every prop of Base UI's `Progress.Root`                     |          |                                             | spread on the root, `aria-label` included                             |

## Parts

The parts are Base UI's, one for one, and each takes every prop of its Base UI part. margo-ui dresses some of them and leaves the others as they are.

| Part                    | Class                          | Built on                        |                                                                |
| ----------------------- | ------------------------------ | ------------------------------- | -------------------------------------------------------------- |
| `ProgressBar.Track`     |                                | `Progress.Track` of Base UI     | a `<div>` around the indicator, with no look                   |
| `ProgressBar.Indicator` | `margo-progress-bar-indicator` | `Progress.Indicator` of Base UI | the fill                                                       |
| `ProgressBar.Value`     |                                | `Progress.Value` of Base UI     | the value as text, in a `<span>`, with no look                 |
| `ProgressBar.Label`     |                                | `Progress.Label` of Base UI     | a `<span>` that names the bar for screen readers, with no look |

The root renders a `ProgressBar.Indicator` when it has no `children`. Your own `children` take its place. The root is the bar itself, `0.125rem` high and clipped, so a `ProgressBar.Label` or `ProgressBar.Value` inside the root is cut off unless you give the root another height.

## Structure

With the default parts:

| Element                    | Class                          | Base UI part         |
| -------------------------- | ------------------------------ | -------------------- |
| `<div role="progressbar">` | `margo-progress-bar`           | `Progress.Root`      |
| `<div>`, the fill          | `margo-progress-bar-indicator` | `Progress.Indicator` |

Base UI also writes a hidden `span` inside the root, for screen readers.

## Data attributes

| Attribute            |                                              |
| -------------------- | -------------------------------------------- |
| `data-margo-animate` | `animate`, always set: `"true"` or `"false"` |
| `data-indeterminate` | present when no `value` is given             |
| `data-progressing`   | present while the value is below `max`       |
| `data-complete`      | present when the value reaches `max`         |

`data-margo-animate` is on the root only. The other three are on the root and on every part.

## Custom properties

| Property                     | Set from                     |
| ---------------------------- | ---------------------------- |
| `--margo-progress-bar-fill`  | `fill`                       |
| `--margo-progress-bar-delay` | `delay`, `0ms` when left out |

## Behavior

- `role="progressbar"` with `aria-valuemin`, `aria-valuemax`, `aria-valuenow` and `aria-valuetext`, the value as a percent: Base UI writes them. Give it an `aria-label`, or a `ProgressBar.Label`.
- `0.125rem` high, with no track color of its own: give the root a background for one.
- The fill is as wide as the value, a percent of the range that Base UI sets on it. With `animate`, a new value slides in 300ms.
- Indeterminate, a fill half as wide crosses the bar every 800ms, without end.
- `delay` delays both the slide and the loop.

Class: `margo-progress-bar`, on the root.

Stylesheet: `margo-ui/progress-bar.css`, which imports no other stylesheet.

## Example

```tsx
<ProgressBar value={68} aria-label="Upload" />
<ProgressBar aria-label="Loading" />
```
