# Blockquote

A quotation block.

```ts
Blockquote(props: BlockquoteProps): JSX.Element
```

| Prop      | Type              | Default        |                                    |
| --------- | ----------------- | -------------- | ---------------------------------- |
| `render`    | `ReactElement`    |         | the element to render in its place, `render={<blockquote />}` by default |
| `...rest` | the props of the element |                | spread on the element              |

Class: `margo-blockquote`.

Stylesheet: `margo-ui/blockquote.css`, which brings the rib-ui CSS it builds on.

## Example

```tsx
<Blockquote>
  <p>Simplicity is prerequisite for reliability.</p>
</Blockquote>
```
