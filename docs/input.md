# Input

A text field: a box holding an optional icon and a native `<input>`. Built on rib-ui's `Input`.

```ts
Input(props: InputProps): JSX.Element
```

| Prop        | Type                    | Required | Default   |                                                                                     |
| ----------- | ----------------------- | -------- | --------- | ----------------------------------------------------------------------------------- |
| `render`    | `ReactElement`          |          | `<div />` | the element to render in its place                                                  |
| `clickable` | `boolean`               |          | `true`    | `false` takes the pointer away from the whole box; the input stays in the tab order |
| `active`    | `boolean`               |          | `false`   | a highlighted state                                                                 |
| `...rest`   | `ComponentProps<"div">` |          |           | spread on the element                                                               |

## Parts

| Part            | Element | Class                 | Built on               |                  |
| --------------- | ------- | --------------------- | ---------------------- | ---------------- |
| `Input.Icon`    | `span`  | `margo-input-icon`    | `Input.Icon` of rib    | an icon          |
| `Input.Control` | `input` | `margo-input-control` | `Input.Control` of rib | the native input |

`Input.Icon` takes:

| Prop        | Type                     | Required | Default    |                                                          |
| ----------- | ------------------------ | -------- | ---------- | -------------------------------------------------------- |
| `children`  | `ReactNode`              |          |            | the icon                                                 |
| `render`    | `ReactElement`           |          | `<span />` | the element to render in its place                       |
| `clickable` | `boolean`                |          | `true`     | `false` makes it non-interactive, without pointer events |
| `...rest`   | `ComponentProps<"span">` |          |            | spread on the element                                    |

`Input.Control` takes:

| Prop        | Type                      | Required | Default     |                                                           |
| ----------- | ------------------------- | -------- | ----------- | --------------------------------------------------------- |
| `render`    | `ReactElement`            |          | `<input />` | the element to render in its place                        |
| `clickable` | `boolean`                 |          | `true`      | `false` makes it non-interactive and out of the tab order |
| `...rest`   | `ComponentProps<"input">` |          |             | spread on the native input                                |

## Data attributes

| Attribute           |                                             |
| ------------------- | ------------------------------------------- |
| `data-margo-active` | `active`, always set: `"true"` or `"false"` |

The icon has `aria-hidden` and `data-input-icon`, the input `data-input-control`, from rib-ui.

## Behavior

- To switch the field off without the disabled look, set `clickable={false}` on `Input.Control`: it leaves the tab order too. On the root it only takes the pointer away from the box.
- The root is a box, not the input: `value`, `onChange` and the rest go on `Input.Control`.
- A click on the box focuses the input: rib-ui does it.
- The icon is a `1rem` square.
- A full-width box, `2.5rem` high, with a `surface` background and muted `0.875rem` text. The input ends with an ellipsis when its text is too long.
- Active, or with the input focused, the border is primary. On hover, the border and the text are `on-main`.
- Dimmed to 40% opacity and without pointer events when the input is disabled.
- Removed in 8.0: `as` (use `render`) and `Input.Text` (now `Input.Control`).

Class: `margo-input`.

Stylesheet: `margo-ui/input.css`, which brings `rib-ui/input.css`.

## Example

```tsx
<Input>
  <Input.Icon>
    <MdSearch />
  </Input.Icon>
  <Input.Control type="search" placeholder="Search" value={query} onChange={(event) => setQuery(event.target.value)} />
</Input>
```
