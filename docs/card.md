# Card

A surface with a border and a radius.

```ts
Card(props: CardProps): JSX.Element
```

| Prop      | Type                    | Required | Default   |                                    |
| --------- | ----------------------- | -------- | --------- | ---------------------------------- |
| `render`  | `ReactElement`          |          | `<div />` | the element to render in its place |
| `...rest` | `ComponentProps<"div">` |          |           | spread on the element              |

## Behavior

- A `main` background, a `border` token wide border in the `border` color, the radius, `1.25rem` of padding and a soft shadow, with a second shadow in dark mode.
- When it takes keyboard focus, such as a card rendered as a link, the border turns primary and a `1px` `on-main` outline appears.
- No client code: it works from Server Components.

Class: `margo-card`.

Stylesheet: `margo-ui/card.css`, which imports no other stylesheet.

## Example

```tsx
<Card render={<article />}>…</Card>
```
