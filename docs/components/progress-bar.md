# ProgressBar

A thin progress bar, determinate or indeterminate. Built on rib-ui's `Progress`.

```ts
ProgressBar(props: ProgressBarProps): JSX.Element
```

| Prop      | Type               | Default                                     |                                                                 |
| --------- | ------------------ | ------------------------------------------- | --------------------------------------------------------------- |
| `render`  | `ReactElement`     |                                             | the element to render in its place                              |
| `value`   | `number`           |                                             | the progress; without it the bar is indeterminate and loops     |
| `max`     | `number`           | `100`                                       | the value that fills the bar                                    |
| `animate` | `boolean`          | `true`                                      | animates changes of `value`                                     |
| `delay`   | `number \| string` |                                             | before the animation starts. A number is milliseconds           |
| `fill`    | `string`           | a gradient of `primary-darken` to `primary` | any CSS `background`                                            |
| `...rest` | the props of `<div>` |                                           | spread on the element                                           |

## Data attributes

| Attribute            |                                    |
| -------------------- | ---------------------------------- |
| `data-margo-animate` | `animate`                          |
| `data-indeterminate` | from rib-ui: no `value` given   |

## Custom properties

| Property                     | Set from                                    |
| ---------------------------- | ------------------------------------------- |
| `--margo-progress-bar-fill`  | `fill`                                      |
| `--margo-progress-bar-delay` | `delay`                                     |
| `--rib-progress-value`       | written by rib-ui: `value` as a percent  |

## Behavior

- `role="progressbar"` with `aria-valuemin`, `aria-valuemax` and `aria-valuenow`: rib-ui does it. Give it an `aria-label`.
- The fill is rib-ui's `Progress.Indicator`, class `margo-progress-bar-indicator`, as wide as the value.
- Removed in 8.0: `as` (use `render`) and `mode`: leave `value` out for indeterminate.

Class: `margo-progress-bar`.

Stylesheet: `margo-ui/progress-bar.css`, which brings the rib-ui CSS it builds on.

## Example

```tsx
<ProgressBar value={68} aria-label="Upload" />
<ProgressBar aria-label="Loading" />
```
