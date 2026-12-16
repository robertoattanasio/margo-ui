# ProgressBar

A thin progress bar, determinate or indeterminate. Built on rib-ui's `Progress`.

```ts
ProgressBar(props: ProgressBarProps): JSX.Element
```

| Prop        | Type                    | Required | Default                                     |                                                             |
| ----------- | ----------------------- | -------- | ------------------------------------------- | ----------------------------------------------------------- |
| `render`    | `ReactElement`          |          | `<div />`                                   | the element to render in its place                          |
| `clickable` | `boolean`               |          | `true`                                      | `false` makes it non-interactive and out of the tab order   |
| `value`     | `number`                |          |                                             | the progress; without it the bar is indeterminate and loops |
| `max`       | `number`                |          | `100`                                       | the value that fills the bar                                |
| `animate`   | `boolean`               |          | `true`                                      | animates changes of `value`                                 |
| `delay`     | `number \| string`      |          |                                             | before the animation starts. A number is milliseconds       |
| `fill`      | `string`                |          | a gradient of `primary-darken` to `primary` | any CSS `background`                                        |
| `...rest`   | `ComponentProps<"div">` |          |                                             | spread on the element; `style` is merged with its own       |

## Data attributes

| Attribute                     |                                              |
| ----------------------------- | -------------------------------------------- |
| `data-margo-animate`          | `animate`, always set: `"true"` or `"false"` |
| `data-progress-indeterminate` | from rib-ui: no `value` given                |

## Custom properties

| Property                     | Set from                                                                |
| ---------------------------- | ----------------------------------------------------------------------- |
| `--margo-progress-bar-fill`  | `fill`                                                                  |
| `--margo-progress-bar-delay` | `delay`, `0ms` when left out                                            |
| `--rib-progress-value`       | written by rib-ui: `value` as a percent of `max`, clamped from 0 to 100 |

## Behavior

- `role="progressbar"` with `aria-valuemin` at `0`, `aria-valuemax` and `aria-valuenow`: rib-ui does it. Give it an `aria-label`.
- `0.125rem` high, with no track color of its own.
- The fill is rib-ui's `Progress.Indicator`, class `margo-progress-bar-indicator`, as wide as the value. With `animate`, a new value slides in 300ms.
- Indeterminate, a fill half as wide crosses the bar every 800ms, without end.
- `delay` delays both the slide and the loop.
- Removed in 8.0: `as` (use `render`) and `mode`: leave `value` out for indeterminate.

Class: `margo-progress-bar`.

Stylesheet: `margo-ui/progress-bar.css`, which brings `rib-ui/progress.css`.

## Example

```tsx
<ProgressBar value={68} aria-label="Upload" />
<ProgressBar aria-label="Loading" />
```
