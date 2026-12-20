# Select

A native `<select>` in a box, with an arrow icon. Built on rib-ui's `Select`.

```ts
Select(props: SelectProps): JSX.Element
```

| Prop        | Type                    | Required | Default   |                                                                                      |
| ----------- | ----------------------- | -------- | --------- | ------------------------------------------------------------------------------------ |
| `render`    | `ReactElement`          |          | `<div />` | the element to render in its place                                                   |
| `clickable` | `boolean`               |          | `true`    | `false` takes the pointer away from the whole box; the select stays in the tab order |
| `active`    | `boolean`               |          | `false`   | a highlighted state                                                                  |
| `...rest`   | `ComponentProps<"div">` |          |           | spread on the box                                                                    |

## Parts

| Part             | Element  | Class                  | Built on                |                   |
| ---------------- | -------- | ---------------------- | ----------------------- | ----------------- |
| `Select.Control` | `select` | `margo-select-control` | `Select.Control` of rib | the native select |
| `Select.Icon`    | `span`   | `margo-select-icon`    | `Select.Icon` of rib    | the arrow         |

`Select.Control` takes:

| Prop        | Type                       | Required | Default      |                                                           |
| ----------- | -------------------------- | -------- | ------------ | --------------------------------------------------------- |
| `children`  | `ReactNode`                |          |              | the `<option>`s                                           |
| `render`    | `ReactElement`             |          | `<select />` | the element to render in its place                        |
| `clickable` | `boolean`                  |          | `true`       | `false` makes it non-interactive and out of the tab order |
| `...rest`   | `ComponentProps<"select">` |          |              | spread on the native select                               |

`Select.Icon` takes:

| Prop        | Type                     | Required | Default            |                                                          |
| ----------- | ------------------------ | -------- | ------------------ | -------------------------------------------------------- |
| `children`  | `ReactNode`              |          | rib-ui's `Chevron` | the icon                                                 |
| `render`    | `ReactElement`           |          | `<span />`         | the element to render in its place                       |
| `clickable` | `boolean`                |          | `true`             | `false` makes it non-interactive, without pointer events |
| `...rest`   | `ComponentProps<"span">` |          |                    | spread on the element                                    |

## Data attributes

| Attribute           |                                             |
| ------------------- | ------------------------------------------- |
| `data-margo-active` | `active`, always set: `"true"` or `"false"` |

The icon has `aria-hidden` and `data-select-icon`, the select `data-select-control`, from rib-ui.

## Behavior

- The options are yours: write the `<option>`s inside `Select.Control`. A placeholder is a first option with `value=""`, `disabled` and `hidden`; the control turns `--margo-color-muted` while it is the one selected.
- The native arrow is always off. The select fills the whole box, as in rib-ui, and `Select.Icon` sits inside it: at the end, or at the start when written first. The icon lets the pointer through, so a click on it, or anywhere in the box, opens the list.
- To switch the select off without the disabled look, set `clickable={false}` on `Select.Control`: it leaves the tab order too. On the root it only takes the pointer away from the box.
- The icon is a `1rem` square, `0.75rem` from the edge. The default chevron is `1.125rem` and has the class `margo-select-arrow`.
- A full-width box, `2.5rem` high, with a `surface` background and muted `0.875rem` text. The selected text ends with an ellipsis.
- Active, or with the select focused, the border is primary. On hover, the border and the text are `on-main`.
- The options of the open list have a `main` background, the selected one `primary-darken`.
- Dimmed to 40% opacity and without pointer events when the select is disabled.
- Removed in 8.0: `options`, `itemExtractor`, `valueExtractor`, `placeholder` and `canBeEmpty`.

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
