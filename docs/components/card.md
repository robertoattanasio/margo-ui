# Card

A surface with a border and a radius.

```ts
Card(props: CardProps): JSX.Element
```

| Prop      | Type              | Default |                                    |
| --------- | ----------------- | ------- | ---------------------------------- |
| `render`    | `ReactElement`    |         | the element to render in its place, `render={<div />}` by default |
| `...rest` | the props of the element |         | spread on the element              |

Class: `margo-card`.

## Example

```tsx
<Card as="article">…</Card>
```
