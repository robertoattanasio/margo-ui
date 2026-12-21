# ProgressBar

A thin progress bar, determinate or indeterminate. Built on Base UI's `Progress`.

```ts
ProgressBar(props: ProgressBarProps): JSX.Element
```

| Prop               | Type                                                        | Required | Default                                     |                                                             |
| ------------------ | ----------------------------------------------------------- | -------- | ------------------------------------------- | ----------------------------------------------------------- |
| `value`            | `number`                                                    |          |                                             | the progress; without it the bar is indeterminate and loops |
| `min`              | `number`                                                    |          | `0`                                         | the value of an empty bar                                   |
| `max`              | `number`                                                    |          | `100`                                       | the value that fills the bar                                |
| `animate`          | `boolean`                                                   |          | `true`                                      | animates changes of `value`                                 |
| `delay`            | `number \| string`                                          |          |                                             | before the animation starts. A number is milliseconds       |
| `fill`             | `string`                                                    |          | a gradient of `primary-darken` to `primary` | any CSS `background`                                        |
| `format`           | `Intl.NumberFormatOptions`                                  |          |                                             | how the value is written for assistive technology           |
| `locale`           | `Intl.LocalesArgument`                                      |          |                                             | the locale of that format; the user's, left out             |
| `getAriaValueText` | `(formattedValue: string, value: number \| null) => string` |          |                                             | writes `aria-valuetext` from the value                      |
| `aria-valuetext`   | `string`                                                    |          |                                             | a fixed text for the value                                  |
| `className`        | `string`                                                    |          |                                             | on the root, next to `margo-progress-bar`                   |
| `style`            | `CSSProperties`                                             |          |                                             | merged with its own                                         |
| `...rest`          | `ComponentProps<"div">`                                     |          |                                             | spread on the root, `aria-label` included                   |

## Structure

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

## Custom properties

| Property                     | Set from                     |
| ---------------------------- | ---------------------------- |
| `--margo-progress-bar-fill`  | `fill`                       |
| `--margo-progress-bar-delay` | `delay`, `0ms` when left out |

## Behavior

- `role="progressbar"` with `aria-valuemin`, `aria-valuemax`, `aria-valuenow` and `aria-valuetext`, the value as a percent: Base UI writes them. Give it an `aria-label`.
- `0.125rem` high, with no track color of its own: give the root a background for one.
- The fill is as wide as the value, a percent of the range that Base UI sets on it. With `animate`, a new value slides in 300ms.
- Indeterminate, a fill half as wide crosses the bar every 800ms, without end.
- `delay` delays both the slide and the loop.

Class: `margo-progress-bar`.

Stylesheet: `margo-ui/progress-bar.css`, which imports no other stylesheet.

## Example

```tsx
<ProgressBar value={68} aria-label="Upload" />
<ProgressBar aria-label="Loading" />
```
