# Blockquote

A quotation block.

```ts
Blockquote(props: BlockquoteProps): JSX.Element
```

| Prop      | Type                           | Required | Default          |                                    |
| --------- | ------------------------------ | -------- | ---------------- | ---------------------------------- |
| `render`  | `ReactElement`                 |          | `<blockquote />` | the element to render in its place |
| `...rest` | `ComponentProps<"blockquote">` |          |                  | spread on the element              |

## Behavior

- A column of its children, with a `border` token wide `primary-darken` line on the left and `1rem` of space after it.
- No client code: it works from Server Components.

Class: `margo-blockquote`.

Stylesheet: `margo-ui/blockquote.css`, which imports no other stylesheet.

## Example

```tsx
<Blockquote>
  <p>Simplicity is prerequisite for reliability.</p>
</Blockquote>
```
