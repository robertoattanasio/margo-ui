# Accordion

A box of rows that open a panel each, one at a time or several. It is a group of [Collapsible](./collapsible.md)s that share their state. Built on Base UI's `Accordion`.

```ts
Accordion(props: AccordionProps): JSX.Element
```

| Prop               | Type                                             | Required | Default   |                                                                          |
| ------------------ | ------------------------------------------------ | -------- | --------- | ------------------------------------------------------------------------ |
| `value`            | `string[]`                                       |          |           | the values of the open items, when controlled                            |
| `defaultValue`     | `string[]`                                       |          |           | the values of the items open at first, when not controlled               |
| `onValueChange`    | `(value: string[], eventDetails) => void`        |          |           | called when an item opens or closes                                      |
| `multiple`         | `boolean`                                        |          | `false`   | several items can be open together                                       |
| `disabled`         | `boolean`                                        |          | `false`   | every row is dimmed and none opens                                       |
| `keepMounted`      | `boolean`                                        |          | `false`   | keeps the closed panels in the page                                      |
| `hiddenUntilFound` | `boolean`                                        |          | `false`   | the browser's find-in-page finds the text of a closed panel and opens it |
| `className`        | `string \| (state) => string`                    |          |           | on the root, next to `margo-collapsible-group margo-accordion`           |
| `style`            | `CSSProperties \| (state) => CSSProperties`      |          |           | inline styles, or a function of the state                                |
| `render`           | `ReactElement \| (props, state) => ReactElement` |          | `<div />` | the element to render in its place                                       |
| `...rest`          | every other prop of the part                     |          |           | spread on the root                                                       |

`eventDetails` carries the `reason` of the change and the native `event`, and `eventDetails.cancel()` stops the change. `loopFocus` and `orientation` are accepted too, but deprecated: leave them out.

## Parts

The parts are Base UI's, one for one, with the same names and the same props. margo-ui dresses some of them and leaves the others as they are.

| Part                | Class                                                          |                                                                                              |
| ------------------- | -------------------------------------------------------------- | -------------------------------------------------------------------------------------------- |
| `Accordion.Item`    | `margo-collapsible margo-accordion-item`                       | a row and its panel                                                                          |
| `Accordion.Header`  |                                                                | wraps the trigger; a `div` with no look, unless you set `render`                             |
| `Accordion.Trigger` | `margo-item margo-collapsible-trigger margo-accordion-trigger` | the row that opens and closes the panel; looks like an [Item](./item.md), without its ripple |
| `Accordion.Panel`   | `margo-collapsible-panel margo-accordion-panel`                | the panel                                                                                    |

An item is written `Accordion.Header`, with the `Accordion.Trigger` inside it, then `Accordion.Panel`. Base UI renders its header as a heading; margo-ui's default is a `div`, so the outline of the page stays yours.

`Accordion.Item` takes:

| Prop           | Type                                             | Required | Default   |                                                               |
| -------------- | ------------------------------------------------ | -------- | --------- | ------------------------------------------------------------- |
| `value`        | `string`                                         |          |           | its name in the accordion's `value`; left out, one is made    |
| `disabled`     | `boolean`                                        |          | `false`   | its row is dimmed and doesn't open                            |
| `onOpenChange` | `(open: boolean, eventDetails) => void`          |          |           | called when this item opens or closes                         |
| `className`    | `string \| (state) => string`                    |          |           | on the item, next to `margo-collapsible margo-accordion-item` |
| `style`        | `CSSProperties \| (state) => CSSProperties`      |          |           | inline styles, or a function of the state                     |
| `render`       | `ReactElement \| (props, state) => ReactElement` |          | `<div />` | the element to render in its place                            |
| `...rest`      | every other prop of the part                     |          |           | spread on the item                                            |

`Accordion.Trigger` also takes `active` and `busy`, as an [Item](./item.md) does. It has the look of an Item but no ripple. Your own `render` takes the place of its button: `render={<ButtonMicro />}`, or `render={<div />}` with `nativeButton={false}`. Inside it go `Item.Label` and `Item.Icon`. It keeps the classes `margo-collapsible-trigger` and `margo-accordion-trigger`, your `render` too; `margo-item` goes away with the default button.

`Accordion.Panel` takes:

| Prop               | Type                                             | Required | Default   |                                                                       |
| ------------------ | ------------------------------------------------ | -------- | --------- | --------------------------------------------------------------------- |
| `keepMounted`      | `boolean`                                        |          | `false`   | keeps this panel in the page while closed                             |
| `hiddenUntilFound` | `boolean`                                        |          | `false`   | the browser's find-in-page finds its text while closed and opens it   |
| `className`        | `string \| (state) => string`                    |          |           | on the panel, next to `margo-collapsible-panel margo-accordion-panel` |
| `style`            | `CSSProperties \| (state) => CSSProperties`      |          |           | inline styles, or a function of the state                             |
| `render`           | `ReactElement \| (props, state) => ReactElement` |          | `<div />` | the element to render in its place                                    |
| `...rest`          | every other prop of the part                     |          |           | spread on the panel                                                   |

Every dressed part also carries the class of the [Collapsible](./collapsible.md) part it looks like: the root `margo-collapsible-group`, the item `margo-collapsible`, the trigger `margo-collapsible-trigger`, next to the `margo-item` of its default button, the panel `margo-collapsible-panel`. A rule written for one styles the other.

## Data attributes

| Attribute                                  | On                                  |                                             |
| ------------------------------------------ | ----------------------------------- | ------------------------------------------- |
| `data-open`                                | the item, the header, the panel     | present while the item is open              |
| `data-panel-open`                          | the trigger                         | present while its panel is open             |
| `data-disabled`                            | every part                          | present when disabled                       |
| `data-index`                               | the item, header, trigger and panel | the position of the item, from `0`          |
| `data-starting-style`, `data-ending-style` | the panel                           | present while it opens, and while it closes |

The trigger also has `aria-expanded`, and `aria-controls` while the panel is open.

## Custom properties

| Property                   | On        |                                            |
| -------------------------- | --------- | ------------------------------------------ |
| `--accordion-panel-height` | the panel | the height of its content, written for you |

## Behavior

- Controlled with `value` and `onValueChange`, or not controlled with `defaultValue`. The value is always an array, with one entry when `multiple` is off and none when everything is closed.
- Opening a row closes the one that was open; pressing the open row closes it too. With `multiple`, every row opens and closes on its own.
- Each trigger is a button and a stop in the tab order: Tab moves between the rows, a click, Enter and Space open and close.
- A closed panel is not in the page, unless `keepMounted` or `hiddenUntilFound` say otherwise.
- It looks like a [Collapsible.Group](./collapsible.md): one box with a `border` token wide border and the radius, a line between the rows, the chevron that turns, the panel that slides open in 300ms. The panel has no padding: the space around its content is yours.
- `disabled` on the root, on an item or on a trigger dims the row to 40% opacity and stops it from opening. `busy` on a trigger keeps the look and stops it the same way.
- Its transitions drop to `1ms` under `prefers-reduced-motion: reduce`.

Class: `margo-accordion`.

Stylesheet: `margo-ui/accordion.css`, which brings `margo-ui/collapsible.css` and, with it, `margo-ui/item.css` and `margo-ui/ripple.css`.

## Example

```tsx
<Accordion defaultValue={["shipping"]}>
  <Accordion.Item value="shipping">
    <Accordion.Header>
      <Accordion.Trigger>
        <Item.Label>Shipping</Item.Label>
        <Item.Icon />
      </Accordion.Trigger>
    </Accordion.Header>
    <Accordion.Panel>
      <p style={{ padding: "0.75rem" }}>Standard shipping takes three to five days.</p>
    </Accordion.Panel>
  </Accordion.Item>
  <Accordion.Item value="returns">
    <Accordion.Header>
      <Accordion.Trigger>
        <Item.Label>Returns</Item.Label>
        <Item.Icon />
      </Accordion.Trigger>
    </Accordion.Header>
    <Accordion.Panel>
      <p style={{ padding: "0.75rem" }}>Send it back within thirty days.</p>
    </Accordion.Panel>
  </Accordion.Item>
</Accordion>
```
