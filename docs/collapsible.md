# Collapsible

A row that opens a panel under it. Alone it is a box; several in a `Collapsible.Group` share one box. Built on Base UI's `Collapsible`.

```ts
Collapsible(props: CollapsibleProps): JSX.Element
```

| Prop           | Type                                        | Required | Default |                                             |
| -------------- | ------------------------------------------- | -------- | ------- | ------------------------------------------- |
| `open`         | `boolean`                                   |          |         | whether it is open, when controlled         |
| `defaultOpen`  | `boolean`                                   |          | `false` | whether it starts open, when not controlled |
| `onOpenChange` | `(open: boolean, eventDetails) => void`     |          |         | called when the trigger is pressed          |
| `disabled`     | `boolean`                                   |          | `false` | the trigger is dimmed and doesn't open it   |
| `className`    | `string`                                    |          |         | on the root, next to `margo-collapsible`    |
| `style`        | `CSSProperties \| (state) => CSSProperties` |          |         | inline styles, or a function of the state   |
| `...rest`      | `ComponentProps<"div">`                     |          |         | spread on the root                          |

`eventDetails` is Base UI's: it carries the `reason` of the change and the native `event`, and `eventDetails.cancel()` stops the change.

## Parts

| Part                  | Element  | Class                       | Built on                         |                                          |
| --------------------- | -------- | --------------------------- | -------------------------------- | ---------------------------------------- |
| `Collapsible.Trigger` | `button` | `margo-collapsible-trigger` | `Collapsible.Trigger` of Base UI | the row; dressed as an [Item](./item.md) |
| `Collapsible.Content` | `div`    | `margo-collapsible-content` | `Collapsible.Panel` of Base UI   | the panel                                |
| `Collapsible.Group`   | `div`    | `margo-collapsible-group`   |                                  | joins several collapsibles in one box    |

`Collapsible.Trigger` takes every prop of [Item](./item.md) except `render`, `busy` and `active` included: it is always a `<button>`. Inside it go `Item.Label` and `Item.Icon`.

`Collapsible.Content` takes:

| Prop               | Type                                        | Required | Default |                                                                                               |
| ------------------ | ------------------------------------------- | -------- | ------- | --------------------------------------------------------------------------------------------- |
| `keepMounted`      | `boolean`                                   |          | `false` | keeps the panel in the page while closed                                                      |
| `hiddenUntilFound` | `boolean`                                   |          | `false` | the browser's find-in-page finds the text of a closed panel and opens it; it keeps it mounted |
| `className`        | `string`                                    |          |         | on the panel, next to `margo-collapsible-content`                                             |
| `style`            | `CSSProperties \| (state) => CSSProperties` |          |         | inline styles, or a function of the state                                                     |
| `...rest`          | `ComponentProps<"div">`                     |          |         | spread on the panel                                                                           |

`Collapsible.Group` takes:

| Prop      | Type                    | Required | Default   |                                    |
| --------- | ----------------------- | -------- | --------- | ---------------------------------- |
| `render`  | `ReactElement`          |          | `<div />` | the element to render in its place |
| `...rest` | `ComponentProps<"div">` |          |           | spread on the element              |

## Data attributes

| Attribute                                  | On                  |                                             |
| ------------------------------------------ | ------------------- | ------------------------------------------- |
| `data-open`, `data-closed`                 | the root, the panel | whether it is open                          |
| `data-panel-open`                          | the trigger         | present while the panel is open             |
| `data-starting-style`, `data-ending-style` | the panel           | present while it opens, and while it closes |

The trigger also has `aria-expanded`, and `aria-controls` while the panel is in the page.

## Custom properties

| Property                     | On        |                                               |
| ---------------------------- | --------- | --------------------------------------------- |
| `--collapsible-panel-height` | the panel | written by Base UI: the height of its content |

The panel animates its `height` to this value. The trigger also sets the [custom properties of Item](./item.md#custom-properties), to fit the row into the box.

## Behavior

- Controlled with `open` and `onOpenChange`, or not controlled with `defaultOpen`.
- The trigger is a button: a click, Enter and Space open and close the panel.
- A closed panel is not in the page, unless `keepMounted` or `hiddenUntilFound` say otherwise.
- The root is a box: a `border` token wide border in the `border` color, the radius, and nothing drawn outside it. The trigger fills its top, and the panel opens inside it.
- The trigger looks like an [Item](./item.md), with three differences: its chevron points down and turns up when open, in 300ms; its focus outline is drawn inside the row, so the box never clips it; it doesn't scale down while pressed.
- The corners of the trigger follow the box: rounded at the top, and at the bottom only while the panel is closed.
- The panel slides open and closed in 300ms. It has `0.875rem` text and no padding: the space around its content is yours.
- In a `Collapsible.Group` the collapsibles lose their own border and radius and share the group's, with a `border` token wide line between one and the next. Each one still opens on its own: for one open at a time, use [Accordion](./accordion.md).
- `disabled` on the root, or on the trigger, dims the row to 40% opacity and stops it from opening. `busy` on the trigger keeps the look and stops it the same way.
- Its transitions drop to `1ms` under `prefers-reduced-motion: reduce`.

Class: `margo-collapsible`.

Stylesheet: `margo-ui/collapsible.css`, which brings `margo-ui/item.css` and, with it, `margo-ui/ripple.css`.

## Example

```tsx
<Collapsible>
  <Collapsible.Trigger>
    <Item.Label>Shipping</Item.Label>
    <Item.Icon />
  </Collapsible.Trigger>
  <Collapsible.Content>
    <p style={{ padding: "0.75rem" }}>Standard shipping takes three to five days.</p>
  </Collapsible.Content>
</Collapsible>
```

Several, in one box:

```tsx
<Collapsible.Group>
  <Collapsible defaultOpen>
    <Collapsible.Trigger>
      <Item.Label>Shipping</Item.Label>
      <Item.Icon />
    </Collapsible.Trigger>
    <Collapsible.Content>…</Collapsible.Content>
  </Collapsible>
  <Collapsible>
    <Collapsible.Trigger>
      <Item.Label>Returns</Item.Label>
      <Item.Icon />
    </Collapsible.Trigger>
    <Collapsible.Content>…</Collapsible.Content>
  </Collapsible>
</Collapsible.Group>
```
