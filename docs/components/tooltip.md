# Tooltip

A bubble shown next to its trigger, on hover and on focus. Built on rib-ui's `Tooltip`.

```ts
Tooltip(props: TooltipProps): JSX.Element
```

| Prop       | Type                  | Default |                                    |
| ---------- | --------------------- | ------- | ---------------------------------- |
| `render`   | `ReactElement`        |         | the element to render in its place |
| `children` | `ReactNode`           |         | the trigger, then the content      |
| `...rest`  | the props of `<span>` |         | spread on the element              |

## Parts

| Part              | Element | Class                   |                                                        |
| ----------------- | ------- | ----------------------- | ------------------------------------------------------ |
| `Tooltip.Content` | `span`  | `margo-tooltip-content` | the bubble, `role="tooltip"`; `placement` and `id`     |

`Tooltip.Content` takes `placement` (`"top" | "right" | "bottom" | "left"`, `"top"` by default), an `id` for the trigger's `aria-describedby`, and the props of `<span>`.

## Behavior

- Shows on hover after 400ms, and at once while the trigger has a visible focus (keyboard, not a click): rib-ui does it, in CSS.
- Positioned absolutely around the trigger: it doesn't flip or avoid the viewport edges.
- The bubble's text is lowercase and on one line, and fades in and out.
- Removed in 8.0: `as`, `content`, `label` and `id` on the root. The content is `Tooltip.Content`.

Class: `margo-tooltip`.

Stylesheet: `margo-ui/tooltip.css`, which brings the rib-ui CSS it builds on.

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
