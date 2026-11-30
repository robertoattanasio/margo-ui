# Chip

A small rounded tag.

```ts
Chip(props: ChipProps): JSX.Element
```

| Prop      | Type              | Default |                                    |
| --------- | ----------------- | ------- | ---------------------------------- |
| `render`    | `ReactElement`    |         | the element to render in its place, `render={<div />}` by default |
| `active`  | `boolean`         | `false` | a selected state                   |
| `...rest` | the props of the element |         | spread on the element              |

## Data attributes

| Attribute           |          |
| ------------------- | -------- |
| `data-margo-active` | `active` |

Class: `margo-chip`.

Stylesheet: `margo-ui/chip.css`, which brings the rib-ui CSS it builds on.

## Example

```tsx
<Chip as="button" active={filter === "react"} onClick={() => setFilter("react")}>
  react
</Chip>
```
