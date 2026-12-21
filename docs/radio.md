# Radio

One choice among a few: a radio button, and the group that holds its value. Built on Base UI's `Radio` and `RadioGroup`.

```ts
Radio(props: RadioProps): JSX.Element
```

| Prop        | Type                                        | Required | Default |                                                               |
| ----------- | ------------------------------------------- | -------- | ------- | ------------------------------------------------------------- |
| `value`     | `string`                                    | yes      |         | the value the group takes when this one is chosen             |
| `disabled`  | `boolean`                                   |          |         | dimmed and not interactive; the group's `disabled` reaches it |
| `busy`      | `boolean`                                   |          | `false` | looks the same and keeps the focus, but can't be chosen       |
| `readOnly`  | `boolean`                                   |          | `false` | can't be chosen; `busy` sets it too                           |
| `required`  | `boolean`                                   |          |         | a choice is needed before the form is sent                    |
| `id`        | `string`                                    |          |         | on the button: point a `Label` at it with `htmlFor`           |
| `inputRef`  | `Ref<HTMLInputElement>`                     |          |         | a ref to the hidden input                                     |
| `className` | `string`                                    |          |         | on the root, next to `margo-radio`                            |
| `style`     | `CSSProperties \| (state) => CSSProperties` |          |         | inline styles, or a function of the state                     |
| `...rest`   | `ComponentProps<"button">`                  |          |         | spread on the root, `aria-label` and `ref` included           |

## Parts

| Part          | Element | Class               | Built on                |                                  |
| ------------- | ------- | ------------------- | ----------------------- | -------------------------------- |
| `Radio.Group` | `div`   | `margo-radio-group` | `RadioGroup` of Base UI | holds the radios and their value |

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
| `className`     | `string`                                    |          |         | on the group, next to `margo-radio-group`                                  |
| `style`         | `CSSProperties \| (state) => CSSProperties` |          |         | inline styles, or a function of the state                                  |
| `...rest`       | `ComponentProps<"div">`                     |          |         | spread on the group, `aria-label` included                                 |

`eventDetails` is Base UI's: it carries the `reason` of the change and the native `event`, and `eventDetails.cancel()` stops the change.

## Structure

| Element                 | Class                   | Base UI part       |
| ----------------------- | ----------------------- | ------------------ |
| `<button role="radio">` | `margo-radio`           | `Radio.Root`       |
| `<span>`, the circle    | `margo-radio-indicator` |                    |
| `<span>`, the dot       | `margo-radio-mark`      | `Radio.Indicator`  |
| `<input type="radio">`  |                         | written by Base UI |

The input comes right after the button, hidden and out of the tab order: it is there for forms. The dot is always in the page, and shown only when chosen.

## Data attributes

| Attribute        |                                |
| ---------------- | ------------------------------ |
| `data-checked`   | present on the chosen radio    |
| `data-unchecked` | present on the others          |
| `data-disabled`  | present when disabled          |
| `data-readonly`  | present when read-only or busy |
| `data-required`  | present when required          |

They are on the radio and on its dot. The radio also has `aria-checked`. A busy group has `aria-busy="true"`.

## Behavior

- A `Radio` lives inside a `Radio.Group`: the group holds the value, controlled with `value` and `onValueChange`, or not controlled with `defaultValue`.
- The group has `role="radiogroup"` and is one stop in the tab order: Tab lands on the chosen radio, the arrows move to the next one and choose it.
- A radio has no text of its own: name it with `aria-label`, or with a [Label](./label.md) pointing at its `id`. Name the group with `aria-label` too.
- The group is a column with `0.5rem` between its children. Lay it out another way from the project: it is a plain flex box.
- `busy` on the group reaches every radio: they stay in the tab order and lose the pointer and the change.
- The circle is `1.25rem` wide with a `border` token wide border. Chosen, the border turns `primary` and the dot shows, scaling and fading in, in 160ms.
- On hover, an `on-main` border. On keyboard focus, a `1px` `on-main` outline around the circle.
- The circle scales down to 92% while pressed, unless busy.
- Dimmed to 40% opacity and without pointer events when disabled.
- Its transitions drop to `1ms` under `prefers-reduced-motion: reduce`.

Class: `margo-radio`.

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
