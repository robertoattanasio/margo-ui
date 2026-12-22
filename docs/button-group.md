# ButtonGroup

A row of joined buttons, each one pressed or not: a toolbar, or a choice among a few options. Built on Base UI's `Toolbar` and `Toggle`.

```ts
ButtonGroup(props: ButtonGroupProps): JSX.Element
```

| Prop          | Type                                             | Required | Default        |                                                                          |
| ------------- | ------------------------------------------------ | -------- | -------------- | ------------------------------------------------------------------------ |
| `disabled`    | `boolean`                                        |          | `false`        | every item is disabled                                                   |
| `loopFocus`   | `boolean`                                        |          | `true`         | the arrows go from the last item back to the first                       |
| `orientation` | `"horizontal" \| "vertical"`                     |          | `"horizontal"` | which arrows move between the items; the kit lays the items out in a row |
| `render`      | `ReactElement \| (props, state) => ReactElement` |          | `<div />`      | the element to render in its place                                       |
| `className`   | `string \| (state) => string`                    |          |                | on the root, next to `margo-button-group`, or a function of the state    |
| `...rest`     | every prop of Base UI's `Toolbar.Root`           |          |                | spread on the element, `style` and `aria-label` included                 |

## Parts

The parts are Base UI's, one for one, and each takes every prop of its Base UI part. margo-ui dresses some of them and leaves the others as they are.

| Part                    | Class                     | Built on                                            |                                                                                  |
| ----------------------- | ------------------------- | --------------------------------------------------- | -------------------------------------------------------------------------------- |
| `ButtonGroup.Item`      | `margo-button-group-item` | `Toolbar.Button` of Base UI, rendering its `Toggle` | one of the joined buttons, pressed or not                                        |
| `ButtonGroup.Button`    |                           | `Toolbar.Button` of Base UI                         | a plain button of the toolbar, or the trigger of another component, with no look |
| `ButtonGroup.Link`      |                           | `Toolbar.Link` of Base UI                           | a link among the items, with no look                                             |
| `ButtonGroup.Input`     |                           | `Toolbar.Input` of Base UI                          | an `<input>` the arrows reach like an item, with no look                         |
| `ButtonGroup.Group`     |                           | `Toolbar.Group` of Base UI                          | a `<div>` around some items; its `disabled` reaches them                         |
| `ButtonGroup.Separator` |                           | `Toolbar.Separator` of Base UI                      | a line between items that screen readers announce, with no look                  |

Only `ButtonGroup.Item` is dressed: it also has the `margo-press` class. The joined look is made for a root that holds only items: the rounded corners go to an item that is the first or the last child, and the borders overlap between two items in a row.

`ButtonGroup.Item` takes:

| Prop              | Type                                             | Required | Default      |                                                                                           |
| ----------------- | ------------------------------------------------ | -------- | ------------ | ----------------------------------------------------------------------------------------- |
| `pressed`         | `boolean`                                        |          |              | whether it is pressed, when controlled: sets `aria-pressed`                               |
| `defaultPressed`  | `boolean`                                        |          | `false`      | whether it is pressed at first, when not controlled                                       |
| `onPressedChange` | `(pressed: boolean, eventDetails) => void`       |          |              | called when a press changes it                                                            |
| `disabled`        | `boolean`                                        |          | `false`      | dimmed and not interactive                                                                |
| `busy`            | `boolean`                                        |          | `false`      | looks the same, but can't be pressed                                                      |
| `render`          | `ReactElement \| (props, state) => ReactElement` |          | `<button />` | the element to render in its place                                                        |
| `nativeButton`    | `boolean`                                        |          | `true`       | set to `false` when `render` is not a `<button>`                                          |
| `className`       | `string \| (state) => string`                    |          |              | on the item, next to `margo-press margo-button-group-item`, or a function of the state    |
| `...rest`         | every prop of Base UI's `Toggle`                 |          |              | spread on the element: `value`, `style`, `onClick`, `aria-label`, `children` and the rest |

## Data attributes

| Attribute          | On       |                                                 |
| ------------------ | -------- | ----------------------------------------------- |
| `data-orientation` | both     | `"horizontal"`                                  |
| `data-pressed`     | the item | present while `pressed`, next to `aria-pressed` |
| `data-disabled`    | the item | present while disabled or busy                  |

The parts of Base UI have their own: see its docs.

`busy` is read from `[aria-busy="true"]` on the item.

## Behavior

- The root has `role="toolbar"`: the whole group is one stop in the tab order. Tab enters it and leaves it, the left and right arrows move between the items, and from the last one they go back to the first.
- With `pressed`, an item is controlled and never presses itself: set it from `onClick` or `onPressedChange`, on one item for a single choice or on several for independent toggles. Without it, each item toggles on its own, from `defaultPressed`.
- A disabled item has `aria-disabled="true"` and takes no press, but the arrows still reach it, as in every toolbar: a screen reader user can find out it is there. A busy one works the same way and adds `aria-busy="true"`.
- Give the root an `aria-label`, and one to every item that holds only an icon.
- Every item is as wide as the widest one, at least `2rem`, and `1.75rem` high.
- Never wider than its container: items shrink, and the elements inside them end with an ellipsis. They clip only sideways, `overflow-x: clip`, and are trimmed to their cap height and baseline, `text-box: trim-both cap alphabetic`, so the text sits on the center of the item.
- Every item has its own border, overlapping the next one's, and only the first and last have rounded corners.
- Items have muted `0.75rem` text. Pressed: a `primary` border and `on-main` text. Hover: an `on-main` border and text. Keyboard focus: a `1px` `on-main` outline. The focused item sits on top, then the hovered one, then the pressed one.
- A `Button.Label` inside an item loses its padding, its own font size and its lowercase: the item sets `--margo-button-label-padding`, `--margo-button-label-size` and `--margo-button-label-transform`.
- Dimmed to 40% opacity and without pointer events when disabled. Busy, it only loses the pointer.

Class: `margo-button-group`.

Stylesheet: `margo-ui/button-group.css`, which imports no other stylesheet.

## Example

```tsx
<ButtonGroup aria-label="Align">
  <ButtonGroup.Item pressed={align === "left"} onClick={() => setAlign("left")} aria-label="Left">
    <MdFormatAlignLeft />
  </ButtonGroup.Item>
  <ButtonGroup.Item pressed={align === "right"} onClick={() => setAlign("right")} aria-label="Right">
    <MdFormatAlignRight />
  </ButtonGroup.Item>
</ButtonGroup>
```
