# ButtonMicro

A small, plain text button.

```ts
ButtonMicro(props: ButtonMicroProps): JSX.Element
```

| Prop      | Type              | Default    |                                    |
| --------- | ----------------- | ---------- | ---------------------------------- |
| `render`    | `ReactElement`    |         | the element to render in its place, `render={<button />}` by default |
| `active`  | `boolean`         | `false`    | a selected state                   |
| `...rest` | the props of the element |            | spread on the element              |

## Data attributes

| Attribute           |          |
| ------------------- | -------- |
| `data-margo-active` | `active` |

## Behavior

- No ripple, no client code.

Class: `margo-button-micro`.

Stylesheet: `margo-ui/button-micro.css`, which brings the rib-ui CSS it builds on.

## Example

```tsx
<ButtonMicro onClick={copy}>copy</ButtonMicro>
```
