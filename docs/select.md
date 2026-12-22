# Select

A field that opens a list of options to choose one from. Built on Base UI's `Select`.

```ts
Select<Multiple extends boolean | undefined = false>(props: SelectProps<Multiple>): JSX.Element
```

The value follows `multiple`: without it, `value`, `defaultValue` and `onValueChange` work on a `string` or `null`; with it, on a `string[]`.

| Prop                   | Type                                                        | Required | Default |                                                                                                    |
| ---------------------- | ----------------------------------------------------------- | -------- | ------- | -------------------------------------------------------------------------------------------------- |
| `value`                | `string \| string[] \| null`                                |          |         | the chosen value, when controlled                                                                  |
| `defaultValue`         | `string \| string[] \| null`                                |          |         | the value chosen at first, when not controlled                                                     |
| `onValueChange`        | `(value: string \| string[] \| null, eventDetails) => void` |          |         | called when an option is chosen                                                                    |
| `multiple`             | `boolean`                                                   |          | `false` | several options can be chosen; the value is then an array                                          |
| `items`                | `{ value: string; label: ReactNode }[]`                     |          |         | the options as data: `Select.Value` reads the label of the chosen one from here                    |
| `open`                 | `boolean`                                                   |          |         | whether the list is open, when controlled                                                          |
| `defaultOpen`          | `boolean`                                                   |          | `false` | whether the list starts open, when not controlled                                                  |
| `onOpenChange`         | `(open: boolean, eventDetails) => void`                     |          |         | called when the list asks to open or close                                                         |
| `onOpenChangeComplete` | `(open: boolean) => void`                                   |          |         | called when the list has finished opening or closing, transitions included                         |
| `disabled`             | `boolean`                                                   |          | `false` | dimmed, not interactive and out of the tab order                                                   |
| `readOnly`             | `boolean`                                                   |          | `false` | the value can't change: the trigger takes no pointer, the keyboard still opens the list to read it |
| `busy`                 | `boolean`                                                   |          | `false` | looks the same and keeps the focus, but the list doesn't open                                      |
| `required`             | `boolean`                                                   |          | `false` | a value is needed before its form is sent                                                          |
| `name`                 | `string`                                                    |          |         | the name the value is sent with in a form                                                          |
| `form`                 | `string`                                                    |          |         | the `id` of the form that owns it, when it is rendered outside                                     |
| `id`                   | `string`                                                    |          |         | the `id` of the field                                                                              |
| `autoComplete`         | `string`                                                    |          |         | a hint for the browser's autofill                                                                  |
| `modal`                | `boolean`                                                   |          | `true`  | while the list is open, the page doesn't scroll and takes no pointer                               |
| `highlightItemOnHover` | `boolean`                                                   |          | `true`  | the pointer highlights the option under it                                                         |
| `onItemHighlighted`    | `(value: string \| undefined, eventDetails) => void`        |          |         | called when an option is highlighted, or none is                                                   |
| `isItemEqualToValue`   | `(itemValue: string, value: string) => boolean`             |          |         | how an option is matched with the value                                                            |
| `itemToStringLabel`    | `(itemValue: string) => string`                             |          |         | the text shown for a value, in place of `items`                                                    |
| `itemToStringValue`    | `(itemValue: string) => string`                             |          |         | the text sent in a form for a value                                                                |
| `inputRef`             | `Ref<HTMLInputElement>`                                     |          |         | a ref to the hidden input                                                                          |
| `actionsRef`           | `RefObject<{ close, unmount }>`                             |          |         | Base UI's imperative actions                                                                       |
| `children`             | `ReactNode`                                                 |          |         | the parts                                                                                          |

`items` also takes Base UI's other shapes: a record of value and label, or groups. Type: `SelectOption`, one entry of `items`.

`eventDetails` is Base UI's: it carries the `reason` of the change and the native `event`, and `eventDetails.cancel()` stops the change.

## Parts

The parts are Base UI's, one for one, and each takes every prop of its Base UI part. margo-ui dresses some of them and leaves the others as they are.

| Part                     | Class                                 | Built on                            |                                                                                                 |
| ------------------------ | ------------------------------------- | ----------------------------------- | ----------------------------------------------------------------------------------------------- |
| `Select.Label`           |                                       | `Select.Label` of Base UI           | a label tied to the trigger, with no look                                                       |
| `Select.Trigger`         | `margo-select`                        | `Select.Trigger` of Base UI         | the field: it opens the list                                                                    |
| `Select.Value`           | `margo-select-value`                  | `Select.Value` of Base UI           | the chosen option, or its `placeholder`                                                         |
| `Select.Icon`            | `margo-select-icon`                   | `Select.Icon` of Base UI            | the arrow; its children are a chevron unless you set them                                       |
| `Select.Portal`          |                                       | `Select.Portal` of Base UI          | moves the popup to the end of `<body>`, or to its `container`                                   |
| `Select.Backdrop`        |                                       | `Select.Backdrop` of Base UI        | a layer under the popup, with no look                                                           |
| `Select.Positioner`      | `margo-select-positioner`             | `Select.Positioner` of Base UI      | places the popup; `alignItemWithTrigger` is `false` and `sideOffset` is `4` unless you set them |
| `Select.Popup`           | `margo-select-popup`                  | `Select.Popup` of Base UI           | the box around the list                                                                         |
| `Select.List`            | `margo-select-list`                   | `Select.List` of Base UI            | the list of options: the element that scrolls                                                   |
| `Select.Item`            | `margo-button-menu margo-select-item` | `Select.Item` of Base UI            | an option, with its `value`                                                                     |
| `Select.ItemText`        | `margo-select-item-text`              | `Select.ItemText` of Base UI        | the text of an option                                                                           |
| `Select.ItemIndicator`   |                                       | `Select.ItemIndicator` of Base UI   | shows whether its option is the chosen one, with no look                                        |
| `Select.Arrow`           |                                       | `Select.Arrow` of Base UI           | an arrow toward the trigger, with no look                                                       |
| `Select.ScrollUpArrow`   |                                       | `Select.ScrollUpArrow` of Base UI   | scrolls the list up while the pointer is on it, with no look                                    |
| `Select.ScrollDownArrow` |                                       | `Select.ScrollDownArrow` of Base UI | scrolls the list down while the pointer is on it, with no look                                  |
| `Select.Group`           |                                       | `Select.Group` of Base UI           | groups related options, with no look                                                            |
| `Select.GroupLabel`      |                                       | `Select.GroupLabel` of Base UI      | the label of its group, with no look                                                            |
| `Select.Separator`       |                                       | `Select.Separator` of Base UI       | a line between options or groups, with no look                                                  |
| `Select.FilterProvider`  |                                       | `Select.FilterProvider` of Base UI  | wraps a select to filter its options; renders no element                                        |
| `Select.Input`           |                                       | `Select.Input` of Base UI           | the search field that filters the options, with no look                                         |
| `Select.Clear`           |                                       | `Select.Clear` of Base UI           | a button that clears the text of the input, with no look                                        |
| `Select.Empty`           |                                       | `Select.Empty` of Base UI           | a message shown when no option matches, with no look                                            |

`Select.Trigger` also takes `active`, which is margo-ui's: a highlighted state, with a `primary` border. It is `false` unless you set it. `Select.Value` takes `placeholder`, shown while no value is chosen. `Select.Item` also takes `busy`, margo-ui's too: the option keeps its look and can't be chosen.

Where the popup goes, how far from the trigger and on which side are the props of `Select.Portal` (`container`) and `Select.Positioner` (`side`, `align`, `sideOffset`, `collisionPadding` and the rest): see Base UI's docs.

`Select` itself renders no element, only a hidden input for forms.

## Data attributes

| Attribute                                  | On                     |                                                        |
| ------------------------------------------ | ---------------------- | ------------------------------------------------------ |
| `data-margo-active`                        | the trigger            | `active`, always set: `"true"` or `"false"`            |
| `data-popup-open`                          | the trigger            | present while the list is open                         |
| `data-placeholder`                         | the trigger, the value | present while no value is chosen                       |
| `data-disabled`                            | the trigger, an item   | present when disabled; on an item, when busy too       |
| `aria-busy`                                | an item                | `"true"` when busy                                     |
| `data-highlighted`                         | an item                | present on the option the pointer or the arrows are on |
| `data-selected`                            | an item                | present on the chosen option                           |
| `data-open`, `data-closed`                 | the popup              | whether the list is open                               |
| `data-starting-style`, `data-ending-style` | the popup              | present while it enters, and while it leaves           |
| `data-side`                                | the popup              | the side of the trigger it is on                       |

A busy select has `aria-readonly="true"` on the trigger, the same as a `readOnly` one: Base UI gives the trigger no `aria-busy`.

## Behavior

- The value is controlled with `value` and `onValueChange`, or not controlled with `defaultValue`. The list opens on its own; `open` and `onOpenChange` are there to control it too.
- Pass the options twice: as `items`, the data, and as `Select.Item`s, the rows. `Select.Value` reads the label from `items`: without it, it shows the raw value, unless `itemToStringLabel` or a function as the children of `Select.Value` gives the text.
- The trigger has `role="combobox"`, the list `role="listbox"`, each item `role="option"`. A click, Enter, Space and the up and down arrows open the list; the arrows move through the options, typing a letter jumps to the option that starts with it, Enter chooses, Escape closes. Focus goes back to the trigger.
- It has no text of its own: name it with `Select.Label`, with `aria-label` on `Select.Trigger`, or with a [Label](./label.md) pointing at its `id`.
- The positioner places the popup under the trigger, `4px` away, at `z-index: 110`, as wide as the trigger: an option too long for it ends with an ellipsis. Base UI places it: it moves to the other side when there is no room. With `alignItemWithTrigger` on `Select.Positioner`, the popup covers the trigger instead, with the chosen option over it.
- While the list is open the page doesn't scroll, as with a native select.
- `busy` leaves the trigger in the tab order and never opens the list. `readOnly` only locks the value: the trigger ignores the pointer, but Enter, Space and the arrows still open the list, and no option can be chosen.
- The trigger is a full-width box, `2.5rem` high, with `0.75rem` of padding on its sides, a `surface` background, a transparent `border` token wide border and the radius. Its text is `0.875rem`. The value is `on-main` and ends with an ellipsis; the placeholder is muted.
- Active, or while the list is open, a `primary` border. On hover, an `on-main` border and an `on-main` arrow. On keyboard focus, a `1px` `on-main` outline, `1px` away, and an `on-main` arrow.
- The icon is a `1rem` square, `0.5rem` away from the value: at the end, or at the start when written first. The default chevron is `1.125rem` and has the class `margo-select-arrow`.
- The popup has a `main` background, a `border` token wide border, the radius and a soft shadow, with a second shadow in dark mode, and is never wider than the viewport minus `2rem`. The list is `14rem` high at most, then it scrolls: a column with `0.25rem` between its options and `0.5rem` of padding. An option has the look of a [ButtonMenu](./button-menu.md): at least `2rem` high and muted, the highlighted one with a `surface` background and `on-main` text, the chosen one with `primary` text, a disabled one dimmed to 40% opacity. A `Select.ItemText` too long for its row ends with an ellipsis.
- The popup fades in and scales up from 98% in 250ms. The transition drops to `1ms` under `prefers-reduced-motion: reduce`.
- The trigger is dimmed to 40% opacity and without pointer events when disabled.

Class: `margo-select`, on the trigger.

Stylesheet: `margo-ui/select.css`, which brings `margo-ui/button-menu.css`.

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
  <Select.Trigger id="country">
    <Select.Value placeholder="Choose a country" />
    <Select.Icon />
  </Select.Trigger>
  <Select.Portal>
    <Select.Positioner>
      <Select.Popup>
        <Select.List>
          <Select.Item value="it">
            <Select.ItemText>Italy</Select.ItemText>
          </Select.Item>
          <Select.Item value="es">
            <Select.ItemText>Spain</Select.ItemText>
          </Select.Item>
        </Select.List>
      </Select.Popup>
    </Select.Positioner>
  </Select.Portal>
</Select>
```
