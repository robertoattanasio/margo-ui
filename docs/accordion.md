# Accordion

A box of rows that open a panel each, one at a time or several. It is a group of [Collapsible](./collapsible.md)s that share their state. Built on Base UI's `Accordion`.

```ts
Accordion(props: AccordionProps): JSX.Element
```

| Prop               | Type                                        | Required | Default |                                                                          |
| ------------------ | ------------------------------------------- | -------- | ------- | ------------------------------------------------------------------------ |
| `value`            | `string[]`                                  |          |         | the values of the open items, when controlled                            |
| `defaultValue`     | `string[]`                                  |          |         | the values of the items open at first, when not controlled               |
| `onValueChange`    | `(value: string[], eventDetails) => void`   |          |         | called when an item opens or closes                                      |
| `multiple`         | `boolean`                                   |          | `false` | several items can be open together                                       |
| `disabled`         | `boolean`                                   |          | `false` | every row is dimmed and none opens                                       |
| `keepMounted`      | `boolean`                                   |          | `false` | keeps the closed panels in the page                                      |
| `hiddenUntilFound` | `boolean`                                   |          | `false` | the browser's find-in-page finds the text of a closed panel and opens it |
| `className`        | `string`                                    |          |         | on the root, next to `margo-accordion`                                   |
| `style`            | `CSSProperties \| (state) => CSSProperties` |          |         | inline styles, or a function of the state                                |
| `...rest`          | `ComponentProps<"div">`                     |          |         | spread on the root                                                       |

`eventDetails` is Base UI's: it carries the `reason` of the change and the native `event`, and `eventDetails.cancel()` stops the change. Base UI's `loopFocus` and `orientation` are accepted too, but deprecated: leave them out.

## Parts

| Part                | Element  | Class                     | Built on                                    |                                          |
| ------------------- | -------- | ------------------------- | ------------------------------------------- | ---------------------------------------- |
| `Accordion.Item`    | `div`    | `margo-accordion-item`    | `Accordion.Item` of Base UI                 | a row and its panel                      |
| `Accordion.Trigger` | `button` | `margo-accordion-trigger` | `Accordion.Header` and `Trigger` of Base UI | the row; dressed as an [Item](./item.md) |
| `Accordion.Content` | `div`    | `margo-accordion-content` | `Accordion.Panel` of Base UI                | the panel                                |

`Accordion.Item` takes:

| Prop           | Type                                        | Required | Default |                                                                  |
| -------------- | ------------------------------------------- | -------- | ------- | ---------------------------------------------------------------- |
| `value`        | `string`                                    |          |         | its name in the accordion's `value`; left out, Base UI makes one |
| `disabled`     | `boolean`                                   |          | `false` | its row is dimmed and doesn't open                               |
| `onOpenChange` | `(open: boolean, eventDetails) => void`     |          |         | called when this item opens or closes                            |
| `className`    | `string`                                    |          |         | on the item, next to `margo-accordion-item`                      |
| `style`        | `CSSProperties \| (state) => CSSProperties` |          |         | inline styles, or a function of the state                        |
| `...rest`      | `ComponentProps<"div">`                     |          |         | spread on the item                                               |

`Accordion.Trigger` takes every prop of [Item](./item.md) except `render`, `busy` and `active` included: it is always a `<button>`. Inside it go `Item.Label` and `Item.Icon`.

`Accordion.Content` takes:

| Prop               | Type                                        | Required | Default |                                                                     |
| ------------------ | ------------------------------------------- | -------- | ------- | ------------------------------------------------------------------- |
| `keepMounted`      | `boolean`                                   |          | `false` | keeps this panel in the page while closed                           |
| `hiddenUntilFound` | `boolean`                                   |          | `false` | the browser's find-in-page finds its text while closed and opens it |
| `className`        | `string`                                    |          |         | on the panel, next to `margo-accordion-content`                     |
| `style`            | `CSSProperties \| (state) => CSSProperties` |          |         | inline styles, or a function of the state                           |
| `...rest`          | `ComponentProps<"div">`                     |          |         | spread on the panel                                                 |

Every part also carries the class of the [Collapsible](./collapsible.md) part it looks like: the root `margo-collapsible-group`, the item `margo-collapsible`, the trigger `margo-item margo-collapsible-trigger`, the panel `margo-collapsible-content`. A rule written for one styles the other.

## Structure

The trigger is wrapped in a `div`, Base UI's `Accordion.Header`, with no class and no look. It is a `div`, not a heading: the outline of the page stays yours.

## Data attributes

| Attribute                                  | On                          |                                             |
| ------------------------------------------ | --------------------------- | ------------------------------------------- |
| `data-open`                                | the item, the panel         | present while the item is open              |
| `data-panel-open`                          | the trigger                 | present while its panel is open             |
| `data-disabled`                            | every part                  | present when disabled                       |
| `data-index`                               | the item, trigger and panel | the position of the item, from `0`          |
| `data-starting-style`, `data-ending-style` | the panel                   | present while it opens, and while it closes |

The trigger also has `aria-expanded`, and `aria-controls` while the panel is in the page.

## Custom properties

| Property                   | On        |                                               |
| -------------------------- | --------- | --------------------------------------------- |
| `--accordion-panel-height` | the panel | written by Base UI: the height of its content |

## Behavior

- Controlled with `value` and `onValueChange`, or not controlled with `defaultValue`. The value is always an array, with one entry when `multiple` is off and none when everything is closed.
- Opening a row closes the one that was open; pressing the open row closes it too. With `multiple`, every row opens and closes on its own.
- Each trigger is a button and a stop in the tab order: Tab moves between the rows, a click, Enter and Space open and close.
- A closed panel is not in the page, unless `keepMounted` or `hiddenUntilFound` say otherwise.
- It looks like a [Collapsible.Group](./collapsible.md): one box with a `border` token wide border and the radius, a line between the rows, the chevron that turns, the panel that slides open in 300ms. The panel has no padding: the space around its content is yours.
- `disabled` on the root, on an item or on a trigger dims the row to 40% opacity and stops it from opening.
- Its transitions drop to `1ms` under `prefers-reduced-motion: reduce`.

Class: `margo-accordion`.

Stylesheet: `margo-ui/accordion.css`, which brings `margo-ui/collapsible.css` and, with it, `margo-ui/item.css` and `margo-ui/ripple.css`.

## Example

```tsx
<Accordion defaultValue={["shipping"]}>
  <Accordion.Item value="shipping">
    <Accordion.Trigger>
      <Item.Label>Shipping</Item.Label>
      <Item.Icon />
    </Accordion.Trigger>
    <Accordion.Content>
      <p style={{ padding: "0.75rem" }}>Standard shipping takes three to five days.</p>
    </Accordion.Content>
  </Accordion.Item>
  <Accordion.Item value="returns">
    <Accordion.Trigger>
      <Item.Label>Returns</Item.Label>
      <Item.Icon />
    </Accordion.Trigger>
    <Accordion.Content>
      <p style={{ padding: "0.75rem" }}>Send it back within thirty days.</p>
    </Accordion.Content>
  </Accordion.Item>
</Accordion>
```
