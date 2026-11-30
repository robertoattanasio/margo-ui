# Select

A native `<select>` in a box, with an arrow icon. Built on rib-ui's `Select`.

```ts
Select(props: SelectProps): JSX.Element
```

| Prop      | Type                 | Default |                                    |
| --------- | -------------------- | ------- | ---------------------------------- |
| `render`  | `ReactElement`       |         | the element to render in its place |
| `active`  | `boolean`            | `false` | a highlighted state                |
| `...rest` | the props of `<div>` |         | spread on the box                  |

## Parts

| Part             | Element  | Class                  |                                                                                                   |
| ---------------- | -------- | ---------------------- | ------------------------------------------------------------------------------------------------- |
| `Select.Control` | `select` | `margo-select-control` | the native select: its `<option>`s as `children`, every prop of `<select>`, `clickable` and `render` from rib-ui |
| `Select.Icon`    | `span`   | `margo-select-icon`    | the arrow, over the end of the control, or over the start when written first. Without `children`, rib-ui's `Chevron` |

## Data attributes

| Attribute           |          |
| ------------------- | -------- |
| `data-margo-active` | `active` |

## Behavior

- The options are yours: write the `<option>`s inside `Select.Control`. A placeholder is a first option with `value=""`, `disabled` and `hidden`; the control turns `--margo-color-muted` while it is the one selected.
- `Select.Icon` switches the native arrow off: rib-ui does it.
- Removed in 8.0: `options`, `itemExtractor`, `valueExtractor`, `placeholder`, `canBeEmpty`, and `clickable` on the root (it goes on `Select.Control`).

Class: `margo-select`.

Stylesheet: `margo-ui/select.css`, which brings the rib-ui CSS it builds on.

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
