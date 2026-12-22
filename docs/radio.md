# Radio

One choice among a few: a radio button, and the group that holds its value. Built on Base UI's `Radio` and `RadioGroup`.

```ts
Radio(props: RadioProps): JSX.Element
```

| Prop        | Type                                             | Required | Default               |                                                                                             |
| ----------- | ------------------------------------------------ | -------- | --------------------- | ------------------------------------------------------------------------------------------- |
| `value`     | `string`                                         | yes      |                       | the value the group takes when this one is chosen                                           |
| `disabled`  | `boolean`                                        |          |                       | dimmed and not interactive; the group's `disabled` reaches it                               |
| `busy`      | `boolean`                                        |          | `false`               | looks the same and keeps the focus, but can't be chosen                                     |
| `readOnly`  | `boolean`                                        |          | `false`               | can't be chosen; `busy` sets it too                                                         |
| `required`  | `boolean`                                        |          |                       | a choice is needed before the form is sent                                                  |
| `id`        | `string`                                         |          |                       | on the button: point a `Label` at it with `htmlFor`                                         |
| `inputRef`  | `Ref<HTMLInputElement>`                          |          |                       | a ref to the hidden input                                                                   |
| `children`  | `ReactNode`                                      |          | `<Radio.Indicator />` | what goes inside the circle: your own takes the place of the dot                            |
| `render`    | `ReactElement \| (props, state) => ReactElement` |          | `<button />`          | the element to render in its place; pass `nativeButton={false}` when it is not a `<button>` |
| `className` | `string \| (state) => string`                    |          |                       | on the root, next to `margo-radio`                                                          |
| `style`     | `CSSProperties \| (state) => CSSProperties`      |          |                       | inline styles, or a function of the state                                                   |
| `...rest`   | every prop of Base UI's `Radio.Root`             |          |                       | spread on the root, `aria-label` and `ref` included                                         |

## Parts

The parts are Base UI's, one for one, and each takes every prop of its Base UI part: `className` and `style` also as a function of the state, `render` as an element or a function.

| Part              | Class                   | Built on                     |                                                                          |
| ----------------- | ----------------------- | ---------------------------- | ------------------------------------------------------------------------ |
| `Radio`           | `margo-radio`           | `Radio.Root` of Base UI      | the circle; `nativeButton` and `render={<button />}` unless you set them |
| `Radio.Indicator` | `margo-radio-indicator` | `Radio.Indicator` of Base UI | the dot; `keepMounted` unless you set it                                 |
| `Radio.Group`     | `margo-radio-group`     | `RadioGroup` of Base UI      | holds the radios and their value                                         |

The root renders a `Radio.Indicator` when it has no `children`. Your own `children` take its place: write a `Radio.Indicator` inside them to keep the dot.

`Radio.Group` takes:

| Prop            | Type                                        | Required | Default |                                                                            |
| --------------- | ------------------------------------------- | -------- | ------- | -------------------------------------------------------------------------- |
| `value`         | `string`                                    |          |         | the chosen value, when controlled                                          |
| `defaultValue`  | `string`                                    |          |         | the value chosen at first, when not controlled                             |
| `onValueChange` | `(value: string, eventDetails) => void`     |          |         | called when another radio is chosen                                        |
| `disabled`      | `boolean`                                   |          | `false` | disables every radio in it                                                 |
| `busy`          | `boolean`                                   |          | `false` | every radio looks the same and keeps the focus, but the value can't change |
| `readOnly`      | `boolean`                                   |          | `false` | the value can't change; `busy` sets it too                                 |
| `required`      | `boolean`                                   |          | `false` | a choice is needed before the form is sent                                 |
| `name`          | `string`                                    |          |         | the name the value is sent with in a form                                  |
| `form`          | `string`                                    |          |         | the `id` of the form that owns it, when it is rendered outside             |
| `inputRef`      | `Ref<HTMLInputElement>`                     |          |         | a ref to the hidden input                                                  |
| `className`     | `string \| (state) => string`               |          |         | on the group, next to `margo-radio-group`, or a function of the state      |
| `style`         | `CSSProperties \| (state) => CSSProperties` |          |         | inline styles, or a function of the state                                  |
| `...rest`       | every prop of Base UI's `RadioGroup`        |          |         | spread on the group, `aria-label` included                                 |

`eventDetails` is Base UI's: it carries the `reason` of the change and the native `event`, and `eventDetails.cancel()` stops the change.

## Structure

| Element                             | Class                   | Base UI part       |
| ----------------------------------- | ----------------------- | ------------------ |
| `<div role="radiogroup">`           | `margo-radio-group`     | `RadioGroup`       |
| `<button role="radio">`, the circle | `margo-radio`           | `Radio.Root`       |
| `<span>`, the dot                   | `margo-radio-indicator` | `Radio.Indicator`  |
| `<input type="radio">`              |                         | written by Base UI |

The input comes right after the button, hidden and out of the tab order: it is there for forms. The dot is kept in the page, and shown only when chosen: the stylesheet reads `[data-checked]` on it.

## Data attributes

| Attribute        |                                |
| ---------------- | ------------------------------ |
| `data-checked`   | present on the chosen radio    |
| `data-unchecked` | present on the others          |
| `data-disabled`  | present when disabled          |
| `data-readonly`  | present when read-only or busy |
| `data-required`  | present when required          |

They are on the radio and on its indicator. The radio also has `aria-checked`. A busy radio and a busy group have `aria-busy="true"`; the stylesheet reads `[aria-busy="true"]`, on the radio and on its group.

## Behavior

- A `Radio` lives inside a `Radio.Group`: the group holds the value, controlled with `value` and `onValueChange`, or not controlled with `defaultValue`.
- The group has `role="radiogroup"` and is one stop in the tab order: Tab lands on the chosen radio, the arrows move to the next one and choose it.
- A radio has no text of its own: name it with `aria-label`, or with a [Label](./label.md) pointing at its `id`. Name the group with `aria-label` too.
- The group is a column with `0.5rem` between its children. Lay it out another way from the project: it is a plain flex box.
- `busy` on the group reaches every radio: they stay in the tab order and lose the pointer and the change. `readOnly` stops the change and keeps the pointer, without `aria-busy`.
- The circle is `1.25rem` wide with a `border` token wide border and `0.25rem` of padding, which the dot fills. Chosen, the border turns `primary` and the dot shows, scaling and fading in, in 160ms.
- On hover, an `on-main` border. On keyboard focus, a `1px` `on-main` outline around the circle.
- The circle scales down to 92% while pressed, unless busy.
- Dimmed to 40% opacity and without pointer events when disabled.
- Its transitions drop to `1ms` under `prefers-reduced-motion: reduce`.

Class: `margo-radio`, on the circle.

Stylesheet: `margo-ui/radio.css`, which imports no other stylesheet.

## Example

```tsx
<Radio.Group value={period} onValueChange={setPeriod} aria-label="Period">
  <div>
    <Radio id="period-day" value="day" />
    <Label htmlFor="period-day">day</Label>
  </div>
  <div>
    <Radio id="period-week" value="week" />
    <Label htmlFor="period-week">week</Label>
  </div>
</Radio.Group>
```
