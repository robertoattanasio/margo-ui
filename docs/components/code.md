# Code

Inline code.

```ts
Code(props: CodeProps): JSX.Element
```

| Prop      | Type              | Default  |                                    |
| --------- | ----------------- | -------- | ---------------------------------- |
| `render`    | `ReactElement`    |         | the element to render in its place, `render={<code />}` by default |
| `filled`  | `boolean`         | `false`  | adds a background                  |
| `...rest` | the props of the element |          | spread on the element              |

## Data attributes

| Attribute           |          |
| ------------------- | -------- |
| `data-margo-filled` | `filled` |

Class: `margo-code`.

Stylesheet: `margo-ui/code.css`, which brings the rib-ui CSS it builds on.

## Example

```tsx
<Code filled>npm install margo-ui</Code>
```
