# Tooltip

A bubble shown next to its trigger, on hover and on focus. Built on rib-ui's `Tooltip`.

```ts
Tooltip(props: TooltipProps): JSX.Element
```

| Prop        | Type                     | Required | Default    |                                                           |
| ----------- | ------------------------ | -------- | ---------- | --------------------------------------------------------- |
| `render`    | `ReactElement`           |          | `<span />` | the element to render in its place                        |
| `clickable` | `boolean`                |          | `true`     | `false` makes it non-interactive and out of the tab order |
| `children`  | `ReactNode`              |          |            | the trigger, then the content                             |
| `...rest`   | `ComponentProps<"span">` |          |            | spread on the element                                     |

## Parts

| Part              | Element | Class                   | Built on                 |                              |
| ----------------- | ------- | ----------------------- | ------------------------ | ---------------------------- |
| `Tooltip.Content` | `span`  | `margo-tooltip-content` | `Tooltip.Content` of rib | the bubble, `role="tooltip"` |

`Tooltip.Content` takes:

| Prop        | Type                                     | Required | Default    |                                                           |
| ----------- | ---------------------------------------- | -------- | ---------- | --------------------------------------------------------- |
| `placement` | `"top" \| "right" \| "bottom" \| "left"` |          | `"top"`    | the side of the trigger                                   |
| `id`        | `string`                                 |          |            | for the trigger's `aria-describedby`                      |
| `render`    | `ReactElement`                           |          | `<span />` | the element to render in its place                        |
| `clickable` | `boolean`                                |          | `true`     | `false` makes it non-interactive and out of the tab order |
| `...rest`   | `ComponentProps<"span">`                 |          |            | spread on the element                                     |

Type: `TooltipPlacement`.

## Data attributes

From rib-ui: `data-tooltip-placement` on `Tooltip.Content`.

## Behavior

- `Tooltip.Content` must be a direct child of the root.
- Shows on hover after 400ms, and at once while anything inside the root has a visible focus (keyboard, not a click): rib-ui does it, in CSS. It hides at once.
- Positioned absolutely around the trigger, centered on its side, `0.375rem` above or below it, `0.5rem` to its left or right, at `z-index: 10`: it doesn't flip or avoid the viewport edges.
- The colors are inverted: an `on-main` bubble with `main` text. The text is `0.75rem`, lowercase and on one line, and fades in and out in 250ms. It is trimmed to its cap height and baseline, `text-box: trim-both cap alphabetic`, with `0.25rem` of padding above and below, so it sits on the center of the bubble with any font.
- Never takes the pointer.
- Removed in 8.0: `as`, `content`, `label` and `id` on the root. The content is `Tooltip.Content`.

Class: `margo-tooltip`.

Stylesheet: `margo-ui/tooltip.css`, which brings `rib-ui/tooltip.css`.

## Example

```tsx
<Tooltip>
  <Button aria-describedby="copy-tip" onClick={copy}>
    <Button.Icon>
      <MdLink />
    </Button.Icon>
  </Button>
  <Tooltip.Content id="copy-tip" placement="top">
    Copy link
  </Tooltip.Content>
</Tooltip>
```
