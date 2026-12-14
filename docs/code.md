# Code

Inline code.

```ts
Code(props: CodeProps): JSX.Element
```

| Prop      | Type                     | Required | Default    |                                    |
| --------- | ------------------------ | -------- | ---------- | ---------------------------------- |
| `render`  | `ReactElement`           |          | `<code />` | the element to render in its place |
| `filled`  | `boolean`                |          | `false`    | adds a background                  |
| `...rest` | `ComponentProps<"code">` |          |            | spread on the element              |

## Data attributes

| Attribute           |                                             |
| ------------------- | ------------------------------------------- |
| `data-margo-filled` | `filled`, always set: `"true"` or `"false"` |

## Behavior

- Muted monospace text at `0.75rem`.
- Filled, it gets a little padding, the extra small radius, a translucent `neutral` background and text closer to `on-main`.
- No client code: it works from Server Components.

Class: `margo-code`.

Stylesheet: `margo-ui/code.css`, which imports no other stylesheet.

## Example

```tsx
<Code filled>npm install margo-ui</Code>
```
