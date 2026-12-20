# Chip

A small rounded tag.

```ts
Chip(props: ChipProps): JSX.Element
```

| Prop      | Type                    | Required | Default   |                                    |
| --------- | ----------------------- | -------- | --------- | ---------------------------------- |
| `render`  | `ReactElement`          |          | `<div />` | the element to render in its place |
| `active`  | `boolean`               |          | `false`   | a selected state                   |
| `...rest` | `ComponentProps<"div">` |          |           | spread on the element              |

## Data attributes

| Attribute           |                                             |
| ------------------- | ------------------------------------------- |
| `data-margo-active` | `active`, always set: `"true"` or `"false"` |

## Behavior

- Small lowercase text on one line, on a light `on-main` tint with the small radius and a soft shadow, with a second shadow in dark mode.
- Never wider than its container: when there is no room, it shrinks and its text ends with an ellipsis. It clips only sideways, `overflow-x: clip`.
- The text is trimmed to its cap height and baseline, `text-box: trim-both cap alphabetic`, so it sits on the center of the chip.
- Active, the colors swap: an `on-main` background and `main` text.
- On keyboard focus, a `1px` `on-main` outline.
- Only a look: to make it clickable, render a button, `render={<button />}`.
- No client code: it works from Server Components.

Class: `margo-chip`.

Stylesheet: `margo-ui/chip.css`, which imports no other stylesheet.

## Example

```tsx
<Chip render={<button />} active={filter === "react"} onClick={() => setFilter("react")}>
  react
</Chip>
```
