# Input

A text field: a box holding an optional icon and an `<input>`. The input is Base UI's `Input`.

```ts
Input(props: InputProps): JSX.Element
```

| Prop      | Type                    | Required | Default   |                                         |
| --------- | ----------------------- | -------- | --------- | --------------------------------------- |
| `render`  | `ReactElement`          |          | `<div />` | the element to render in its place      |
| `active`  | `boolean`               |          | `false`   | a highlighted state: a `primary` border |
| `...rest` | `ComponentProps<"div">` |          |           | spread on the box                       |

## Parts

| Part            | Element | Class                 | Built on           |           |
| --------------- | ------- | --------------------- | ------------------ | --------- |
| `Input.Icon`    | `span`  | `margo-input-icon`    |                    | an icon   |
| `Input.Control` | `input` | `margo-input-control` | `Input` of Base UI | the input |

`Input.Icon` takes:

| Prop       | Type                     | Required | Default    |                                    |
| ---------- | ------------------------ | -------- | ---------- | ---------------------------------- |
| `children` | `ReactNode`              |          |            | the icon                           |
| `render`   | `ReactElement`           |          | `<span />` | the element to render in its place |
| `...rest`  | `ComponentProps<"span">` |          |            | spread on the element              |

`Input.Control` takes:

| Prop       | Type                                             | Required | Default     |                                                                                    |
| ---------- | ------------------------------------------------ | -------- | ----------- | ---------------------------------------------------------------------------------- |
| `disabled` | `boolean`                                        |          | `false`     | native `disabled`: the whole box is dimmed and not interactive                     |
| `busy`     | `boolean`                                        |          | `false`     | looks the same and keeps the focus, but its text can't change                      |
| `readOnly` | `boolean`                                        |          | `false`     | native `readOnly`; `busy` sets it too                                              |
| `render`   | `ReactElement \| (props, state) => ReactElement` |          | `<input />` | the element to render in its place                                                 |
| `...rest`  | every prop of Base UI's `Input`                  |          |             | spread on the input: `value`, `onChange`, `type`, `placeholder`, `id` and the rest |

Icon and control sit in the order they are written, with `0.25rem` between them: an icon after the control ends at the edge of the box.

## Data attributes

| Attribute           |                                             |
| ------------------- | ------------------------------------------- |
| `data-margo-active` | `active`, always set: `"true"` or `"false"` |

It is on the box. `disabled` is read from `input:disabled` inside it, `busy` from `input[aria-busy="true"]`.

## Behavior

- The root is a box, not the input: `value`, `onChange`, `disabled`, `busy` and the rest go on `Input.Control`.
- Controlled or not controlled like a native input.
- A click anywhere in the box focuses the input: on the padding and on the icon too. A click on a button, a link or a label inside the box is left alone.
- `busy` leaves the input in the tab order, with its text still selectable, and takes away the pointer and every change. It sets `aria-busy="true"` next to the native `readOnly`.
- A full-width box, `2.5rem` high, with a `surface` background, a transparent `border` token wide border and `0.875rem` text. The text of the input is `on-main`, its placeholder muted, and it ends with an ellipsis when it is too long.
- The icon is a `1rem` square in the muted color, `on-main` while the box is hovered or the input focused.
- Active, a `primary` border. On hover, an `on-main` border. With the input focused, a `1px` `on-main` outline around the box: on a text field the browser shows it after a click too.
- Dimmed to 40% opacity and without pointer events when the input is disabled.

Class: `margo-input`.

Stylesheet: `margo-ui/input.css`, which imports no other stylesheet.

## Example

```tsx
<Input>
  <Input.Icon>
    <MdSearch />
  </Input.Icon>
  <Input.Control type="search" placeholder="Search" value={query} onChange={(event) => setQuery(event.target.value)} />
</Input>
```
