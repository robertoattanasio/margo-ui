# Input

A text field: a box holding an optional icon and a native `<input>`. Built on rib-ui's `Input`.

```ts
Input(props: InputProps): JSX.Element
```

| Prop        | Type              | Default |                                    |
| ----------- | ----------------- | ------- | ---------------------------------- |
| `render`    | `ReactElement`    |         | the element to render in its place |
| `active`    | `boolean`         | `false` | a highlighted state                |
| `...rest`   | the props of `<div>` |      | spread on the element              |

## Parts

| Part         | Element | Class              |                                            |
| ------------ | ------- | ------------------ | ------------------------------------------ |
| `Input.Icon` | `span`  | `margo-input-icon` | an icon, `children`                        |
| `Input.Control` | `input` | `margo-input-control` | the native input, every prop of `<input>`, `clickable` and `render` from rib-ui |

## Data attributes

| Attribute               |                 |
| ----------------------- | --------------- |
| `data-margo-active`     | `active`        |

## Behavior

- `clickable` goes on `Input.Control`, as in rib-ui: the box has no behaviour of its own.
- The root is a box, not the input: `value`, `onChange` and the rest go on `Input.Control`.
- A click on the box focuses the input: rib-ui does it.
- Removed in 8.0: `as` (use `render`) and `Input.Text` (now `Input.Control`).

Class: `margo-input`.

Stylesheet: `margo-ui/input.css`, which brings the rib-ui CSS it builds on.

## Example

```tsx
<Input>
  <Input.Icon />
  <Input.Control type="search" placeholder="Search" value={query} onChange={(event) => setQuery(event.target.value)} />
</Input>
```
