# Select

A native `<select>` in a box, with an arrow icon. Built on rib-ui's `Select`.

```ts
Select(props: SelectProps): JSX.Element
```

| Prop      | Type                    | Required | Default   |                                    |
| --------- | ----------------------- | -------- | --------- | ---------------------------------- |
| `render`  | `ReactElement`          |          | `<div />` | the element to render in its place |
| `active`  | `boolean`               |          | `false`   | a highlighted state                |
| `...rest` | `ComponentProps<"div">` |          |           | spread on the box                  |

## Parts

| Part             | Element  | Class                  | Built on                |                   |
| ---------------- | -------- | ---------------------- | ----------------------- | ----------------- |
| `Select.Control` | `select` | `margo-select-control` | `Select.Control` of rib | the native select |
| `Select.Icon`    | `span`   | `margo-select-icon`    | `Select.Icon` of rib    | the arrow         |

`Select.Control` takes:

| Prop        | Type                       | Required | Default      |                                                           |
| ----------- | -------------------------- | -------- | ------------ | --------------------------------------------------------- |
| `children`  | `ReactNode`                |          |              | the `<option>`s                                           |
| `render`    | `ReactElement`             |          | `<select />` | the element to render in place of the select              |
| `clickable` | `boolean`                  |          | `true`       | `false` makes it non-interactive and out of the tab order |
| `...rest`   | `ComponentProps<"select">` |          |              | spread on the native select                               |

`Select.Icon` takes only these props:

| Prop        | Type        | Required | Default            |                              |
| ----------- | ----------- | -------- | ------------------ | ---------------------------- |
| `children`  | `ReactNode` |          | rib-ui's `Chevron` | the icon                     |
| `className` | `string`    |          |                    | added next to the part class |

## Data attributes

| Attribute           |                                             |
| ------------------- | ------------------------------------------- |
| `data-margo-active` | `active`, always set: `"true"` or `"false"` |

The icon has `aria-hidden` and `data-icon`, the select `data-control`, from rib-ui.

## Behavior

- The options are yours: write the `<option>`s inside `Select.Control`. A placeholder is a first option with `value=""`, `disabled` and `hidden`; the control turns `--margo-color-muted` while it is the one selected.
- The native arrow is always off. `Select.Icon` sits after the control, or before it when written first, and lets the pointer through.
- A full-width box, `2.5rem` high, with a `surface` background and muted `0.875rem` text. The selected text ends with an ellipsis.
- Active, or with the select focused, the border is primary. On hover, the border and the text are `on-main`.
- The options of the open list have a `main` background, the selected one `primary-darken`.
- Dimmed to 40% opacity and without pointer events when the select is disabled.
- Removed in 8.0: `options`, `itemExtractor`, `valueExtractor`, `placeholder`, `canBeEmpty`, and `clickable` on the root (it goes on `Select.Control`).

Class: `margo-select`.

Stylesheet: `margo-ui/select.css`, which brings `rib-ui/select.css`.

## Example

```tsx
<Select>
  <Select.Control value={country} onChange={(event) => setCountry(event.target.value)} aria-label="Country">
    <option value="" disabled hidden>
      Choose a country
    </option>
    <option value="it">Italy</option>
    <option value="es">Spain</option>
  </Select.Control>
  <Select.Icon />
</Select>
```
