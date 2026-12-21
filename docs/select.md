# Select

A field that opens a list of options to choose one from. Built on Base UI's `Select`.

```ts
Select(props: SelectProps): JSX.Element
```

| Prop                   | Type                                                 | Required | Default |                                                                                 |
| ---------------------- | ---------------------------------------------------- | -------- | ------- | ------------------------------------------------------------------------------- |
| `value`                | `string \| null`                                     |          |         | the chosen value, when controlled                                               |
| `defaultValue`         | `string \| null`                                     |          |         | the value chosen at first, when not controlled                                  |
| `onValueChange`        | `(value: string, eventDetails) => void`              |          |         | called when an option is chosen                                                 |
| `items`                | `{ value: string; label: ReactNode }[]`              |          |         | the options as data: `Select.Value` reads the label of the chosen one from here |
| `open`                 | `boolean`                                            |          |         | whether the list is open, when controlled                                       |
| `defaultOpen`          | `boolean`                                            |          | `false` | whether the list starts open, when not controlled                               |
| `onOpenChange`         | `(open: boolean, eventDetails) => void`              |          |         | called when the list asks to open or close                                      |
| `onOpenChangeComplete` | `(open: boolean) => void`                            |          |         | called when the list has finished opening or closing, transitions included      |
| `disabled`             | `boolean`                                            |          | `false` | dimmed, not interactive and out of the tab order                                |
| `readOnly`             | `boolean`                                            |          | `false` | the list doesn't open and the value can't change                                |
| `busy`                 | `boolean`                                            |          | `false` | looks the same and keeps the focus, but the list doesn't open                   |
| `required`             | `boolean`                                            |          | `false` | a value is needed before its form is sent                                       |
| `name`                 | `string`                                             |          |         | the name the value is sent with in a form                                       |
| `form`                 | `string`                                             |          |         | the `id` of the form that owns it, when it is rendered outside                  |
| `id`                   | `string`                                             |          |         | the `id` of the field                                                           |
| `autoComplete`         | `string`                                             |          |         | a hint for the browser's autofill                                               |
| `modal`                | `boolean`                                            |          | `true`  | while the list is open, the page doesn't scroll and takes no pointer            |
| `highlightItemOnHover` | `boolean`                                            |          | `true`  | the pointer highlights the option under it                                      |
| `onItemHighlighted`    | `(value: string \| undefined, eventDetails) => void` |          |         | called when an option is highlighted, or none is                                |
| `isItemEqualToValue`   | `(itemValue: string, value: string) => boolean`      |          |         | how an option is matched with the value                                         |
| `itemToStringLabel`    | `(itemValue: string) => string`                      |          |         | the text shown for a value, in place of `items`                                 |
| `itemToStringValue`    | `(itemValue: string) => string`                      |          |         | the text sent in a form for a value                                             |
| `inputRef`             | `Ref<HTMLInputElement>`                              |          |         | a ref to the hidden input                                                       |
| `actionsRef`           | `RefObject<{ close, unmount }>`                      |          |         | Base UI's imperative actions                                                    |
| `children`             | `ReactNode`                                          |          |         | the parts                                                                       |

`items` also takes Base UI's other shapes: a record of value and label, or groups. Type: `SelectOption`, one entry of `items`.

`eventDetails` is Base UI's: it carries the `reason` of the change and the native `event`, and `eventDetails.cancel()` stops the change.

## Parts

| Part             | Element  | Class                  | Built on                                                     |                                     |
| ---------------- | -------- | ---------------------- | ------------------------------------------------------------ | ----------------------------------- |
| `Select.Control` | `button` | `margo-select`         | `Select.Trigger` of Base UI                                  | the field: it opens the list        |
| `Select.Value`   | `span`   | `margo-select-value`   | `Select.Value` of Base UI                                    | the chosen option, or a placeholder |
| `Select.Icon`    | `span`   | `margo-select-icon`    | `Select.Icon` of Base UI                                     | the arrow                           |
| `Select.Content` | `div`    | `margo-select-content` | `Select.Portal`, `Positioner`, `Popup` and `List` of Base UI | the list                            |
| `Select.Item`    | `div`    | `margo-select-item`    | `Select.Item` and `Select.ItemText` of Base UI               | an option                           |

`Select.Control` takes:

| Prop      | Type                       | Required | Default |                                                      |
| --------- | -------------------------- | -------- | ------- | ---------------------------------------------------- |
| `active`  | `boolean`                  |          | `false` | a highlighted state: a `primary` border              |
| `...rest` | `ComponentProps<"button">` |          |         | spread on the button, `id` and `aria-label` included |

`Select.Value` takes:

| Prop          | Type                                         | Required | Default |                                |
| ------------- | -------------------------------------------- | -------- | ------- | ------------------------------ |
| `placeholder` | `ReactNode`                                  |          |         | shown while no value is chosen |
| `...rest`     | `ComponentProps<"span">`, without `children` |          |         | spread on the element          |

`Select.Icon` takes:

| Prop       | Type                     | Required | Default    |                                    |
| ---------- | ------------------------ | -------- | ---------- | ---------------------------------- |
| `children` | `ReactNode`              |          | a chevron  | the icon                           |
| `render`   | `ReactElement`           |          | `<span />` | the element to render in its place |
| `...rest`  | `ComponentProps<"span">` |          |            | spread on the element              |

`Select.Content` takes:

| Prop      | Type                    | Required | Default |                                              |
| --------- | ----------------------- | -------- | ------- | -------------------------------------------- |
| `...rest` | `ComponentProps<"div">` |          |         | spread on the list, the element that scrolls |

`Select.Item` takes:

| Prop       | Type                    | Required | Default |                             |
| ---------- | ----------------------- | -------- | ------- | --------------------------- |
| `value`    | `string`                | yes      |         | the value of the option     |
| `disabled` | `boolean`               |          | `false` | dimmed, and can't be chosen |
| `children` | `ReactNode`             |          |         | its text                    |
| `...rest`  | `ComponentProps<"div">` |          |         | spread on the element       |

## Structure

`Select.Content` renders more than one element, in a portal at the end of `<body>`:

| Element                | Class                     | Base UI part        |
| ---------------------- | ------------------------- | ------------------- |
| `<div>`                | `margo-select-positioner` | `Select.Positioner` |
| `<div>`, the box       | `margo-select-popup`      | `Select.Popup`      |
| `<div role="listbox">` | `margo-select-content`    | `Select.List`       |

Inside an item, the text is a `div.margo-select-item-label`. `Select` itself renders no element, only a hidden input for forms.

## Data attributes

| Attribute                                  | On                     |                                                        |
| ------------------------------------------ | ---------------------- | ------------------------------------------------------ |
| `data-margo-active`                        | the control            | `active`, always set: `"true"` or `"false"`            |
| `data-popup-open`                          | the control            | present while the list is open                         |
| `data-placeholder`                         | the control, the value | present while no value is chosen                       |
| `data-disabled`                            | the control, an item   | present when disabled                                  |
| `data-highlighted`                         | an item                | present on the option the pointer or the arrows are on |
| `data-selected`                            | an item                | present on the chosen option                           |
| `data-open`, `data-closed`                 | the popup              | whether the list is open                               |
| `data-starting-style`, `data-ending-style` | the popup              | present while it enters, and while it leaves           |
| `data-side`                                | the popup              | the side of the control it is on                       |

A busy select has `aria-readonly="true"` on the control, the same as a `readOnly` one: Base UI gives the control no `aria-busy`.

## Behavior

- The value is controlled with `value` and `onValueChange`, or not controlled with `defaultValue`. The list opens on its own; `open` and `onOpenChange` are there to control it too.
- Pass the options twice: as `items`, the data, and as `Select.Item`s, the rows. `Select.Value` reads the label from `items`: without it, it shows the raw value until the list has opened once.
- The control has `role="combobox"`, the list `role="listbox"`, each item `role="option"`. A click, Enter, Space and the up and down arrows open the list; the arrows move through the options, typing a letter jumps to the option that starts with it, Enter chooses, Escape closes. Focus goes back to the control.
- It has no text of its own: name it with `aria-label` on `Select.Control`, or with a [Label](./label.md) pointing at its `id`.
- The list opens under the control, `4px` away, at least as wide as it and never wider than the viewport minus `2rem`. Base UI places it: it moves to the other side when there is no room.
- While the list is open the page doesn't scroll, as with a native select.
- `busy` leaves the control in the tab order and never opens the list.
- The control is a full-width box, `2.5rem` high, with a `surface` background and a transparent `border` token wide border. The value is `on-main` and ends with an ellipsis; the placeholder is muted.
- Active, or while the list is open, a `primary` border. On hover, an `on-main` border. On keyboard focus, a `1px` `on-main` outline.
- The icon is a `1rem` square, `0.5rem` away from the value: at the end, or at the start when written first. The default chevron is `1.125rem` and has the class `margo-select-arrow`.
- The list has a `main` background, a `border` token wide border, the radius and a soft shadow, with a second shadow in dark mode. It is `14rem` high at most, then it scrolls. Options are `2rem` high: the highlighted one has a `surface` background, the chosen one `primary` text.
- The list fades in and scales up from 98% in 250ms. The transition drops to `1ms` under `prefers-reduced-motion: reduce`.
- Dimmed to 40% opacity and without pointer events when disabled.

Class: `margo-select`, on the control.

Stylesheet: `margo-ui/select.css`, which imports no other stylesheet.

## Example

```tsx
<Label spaced htmlFor="country">
  country
</Label>
<Select
  value={country}
  onValueChange={setCountry}
  items={[
    { value: "it", label: "Italy" },
    { value: "es", label: "Spain" },
  ]}
>
  <Select.Control id="country">
    <Select.Value placeholder="Choose a country" />
    <Select.Icon />
  </Select.Control>
  <Select.Content>
    <Select.Item value="it">Italy</Select.Item>
    <Select.Item value="es">Spain</Select.Item>
  </Select.Content>
</Select>
```
