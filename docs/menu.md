# Menu

A list of actions that opens from a button. Built on Base UI's `Menu`.

```ts
Menu(props: MenuProps): JSX.Element
```

| Prop                   | Type                                                     | Required | Default      |                                                                                       |
| ---------------------- | -------------------------------------------------------- | -------- | ------------ | ------------------------------------------------------------------------------------- |
| `open`                 | `boolean`                                                |          |              | whether it is open, when controlled                                                   |
| `defaultOpen`          | `boolean`                                                |          | `false`      | whether it starts open, when not controlled                                           |
| `onOpenChange`         | `(open: boolean, eventDetails) => void`                  |          |              | called when it asks to open or close                                                  |
| `onOpenChangeComplete` | `(open: boolean) => void`                                |          |              | called when the menu has finished opening or closing, transitions included            |
| `disabled`             | `boolean`                                                |          | `false`      | it ignores every interaction: the menu never opens                                    |
| `modal`                | `boolean`                                                |          | `true`       | while it is open, the page doesn't scroll and takes no pointer                        |
| `loopFocus`            | `boolean`                                                |          | `true`       | the arrows go from the last item back to the first                                    |
| `highlightItemOnHover` | `boolean`                                                |          | `true`       | the pointer highlights the item under it                                              |
| `onItemHighlighted`    | `(item: HTMLElement \| undefined, eventDetails) => void` |          |              | called when an item is highlighted, or none is                                        |
| `orientation`          | `"vertical" \| "horizontal"`                             |          | `"vertical"` | which arrows move between the items; the kit lays the items out in a column           |
| `closeParentOnEsc`     | `boolean`                                                |          | `false`      | Base UI's, for a submenu: `Escape` closes the whole menu                              |
| `actionsRef`           | `RefObject<{ close, unmount }>`                          |          |              | Base UI's imperative actions: `close()` closes it from code                           |
| `handle`               | `MenuHandle`                                             |          |              | a handle made with `Menu.createHandle()`, to open it from a trigger written elsewhere |
| `triggerId`            | `string \| null`                                         |          |              | the `id` of the trigger it belongs to, when controlled with several triggers          |
| `defaultTriggerId`     | `string \| null`                                         |          |              | the same, next to `defaultOpen`                                                       |
| `children`             | `ReactNode`                                              |          |              | the parts                                                                             |

`eventDetails` is Base UI's. `eventDetails.reason` says why: `"trigger-press"`, `"item-press"`, `"outside-press"`, `"escape-key"`, `"focus-out"`, `"list-navigation"`, `"close-press"`, `"imperative-action"` and a few more, or `"none"`. `eventDetails.cancel()` stops the change, so it stays as it is.

Types: `MenuPlacement`, `MenuAlign`.

## Parts

| Part             | Element  | Class                  | Built on                                           |                                              |
| ---------------- | -------- | ---------------------- | -------------------------------------------------- | -------------------------------------------- |
| `Menu.Trigger`   | `button` | `margo-button`         | `Menu.Trigger` of Base UI                          | opens it; dressed as a [Button](./button.md) |
| `Menu.Content`   | `div`    | `margo-menu`           | `Menu.Portal`, `Positioner` and `Popup` of Base UI | the list                                     |
| `Menu.Item`      | `div`    | `margo-menu-item`      | `Menu.Item` of Base UI                             | an action                                    |
| `Menu.Separator` | `div`    | `margo-menu-separator` | `Menu.Separator` of Base UI                        | a line between two groups of items           |

`Menu.Trigger` takes every prop of [Button](./button.md) except `render`: it is always a `<button>`. It also takes:

| Prop      | Type         | Required | Default |                                                                         |
| --------- | ------------ | -------- | ------- | ----------------------------------------------------------------------- |
| `handle`  | `MenuHandle` |          |         | the handle of the menu it opens, when the trigger is written outside it |
| `payload` | `unknown`    |          |         | a value handed to the menu when this trigger opens it                   |

`Menu.Content` takes:

| Prop        | Type                                     | Required | Default    |                               |
| ----------- | ---------------------------------------- | -------- | ---------- | ----------------------------- |
| `placement` | `"top" \| "right" \| "bottom" \| "left"` |          | `"bottom"` | the side of the trigger       |
| `align`     | `"start" \| "center" \| "end"`           |          | `"start"`  | the alignment along that side |
| `...rest`   | `ComponentProps<"div">`                  |          |            | spread on the list            |

`Menu.Item` takes:

| Prop           | Type                    | Required | Default |                                            |
| -------------- | ----------------------- | -------- | ------- | ------------------------------------------ |
| `onClick`      | `MouseEventHandler`     |          |         | the action: a click, Enter or Space run it |
| `disabled`     | `boolean`               |          | `false` | dimmed, and can't be run                   |
| `closeOnClick` | `boolean`               |          | `true`  | whether running it closes the menu         |
| `children`     | `ReactNode`             |          |         | its text, with an icon before or after it  |
| `...rest`      | `ComponentProps<"div">` |          |         | spread on the element                      |

`Menu.Separator` takes:

| Prop      | Type                    | Required | Default |                       |
| --------- | ----------------------- | -------- | ------- | --------------------- |
| `...rest` | `ComponentProps<"div">` |          |         | spread on the element |

## Structure

`Menu` renders no element. `Menu.Content` renders two, in a portal at the end of `<body>`:

| Element                       | Class                   | Base UI part      |
| ----------------------------- | ----------------------- | ----------------- |
| `<div>`                       | `margo-menu-positioner` | `Menu.Positioner` |
| `<div role="menu">`, the list | `margo-menu`            | `Menu.Popup`      |

## Data attributes

| Attribute                                  | On          |                                                      |
| ------------------------------------------ | ----------- | ---------------------------------------------------- |
| `data-popup-open`                          | the trigger | present while the menu is open                       |
| `data-open`, `data-closed`                 | the list    | whether it is open                                   |
| `data-starting-style`, `data-ending-style` | the list    | present while it enters, and while it leaves         |
| `data-side`, `data-align`                  | the list    | where it ended up, after Base UI placed it           |
| `data-highlighted`                         | an item     | present on the item the pointer or the arrows are on |
| `data-disabled`                            | an item     | present when disabled                                |

The trigger also has `aria-haspopup="menu"`, `aria-expanded` and `aria-controls`. The list is named after the trigger, with `aria-labelledby`, and each item has `role="menuitem"`.

## Behavior

- `Menu.createHandle()` makes a handle: given to the root and to a `Menu.Trigger` written anywhere else in the page, it ties the two. Create it once, outside the component or in a state. Its type is `MenuHandle`. A `payload` given to the trigger reaches the menu through a function as its children: `{({ payload }) => …}`.
- It opens on its own from the trigger; `open` and `onOpenChange` are there to control it.
- A click, Enter, Space and the down arrow open it. The arrows move between the items, and from the last one back to the first; a disabled item is reached, but can't be run. Typing a letter jumps to the item that starts with it. Enter and Space run the item, `Escape` closes the menu, and the focus goes back to the trigger.
- Running an item closes the menu, unless it has `closeOnClick={false}`.
- While it is open the page doesn't scroll and takes no pointer: the first click outside only closes it.
- It is in the page only while open: it mounts on opening, and unmounts when its closing transition ends.
- Placed `4px` from the trigger, at `z-index: 110`, at least `10rem` wide and as wide as the trigger. Base UI places it: it moves to the other side when there is no room, and scrolls when it is taller than the space it has.
- A `main` background, a `border` token wide border, the radius and a soft shadow, with a second shadow in dark mode.
- An item is a row at least `2rem` high, smaller and softer than an [Item](./item.md): muted `0.875rem` text, the small radius, `0.5rem` between an icon and the text. Highlighted, a `surface` background and `on-main` text. Disabled, dimmed to 40% opacity.
- The separator is a `border` token high line in the `border` color.
- Fades in and scales up from 98%, from the side of the trigger, in 250ms. The transition drops to `1ms` under `prefers-reduced-motion: reduce`.

Class: `margo-menu`, on the list.

Stylesheet: `margo-ui/menu.css`, which brings `margo-ui/button.css`.

## Example

```tsx
<Menu>
  <Menu.Trigger>
    <Button.Label>actions</Button.Label>
  </Menu.Trigger>
  <Menu.Content>
    <Menu.Item onClick={rename}>Rename</Menu.Item>
    <Menu.Item onClick={duplicate}>Duplicate</Menu.Item>
    <Menu.Separator />
    <Menu.Item onClick={remove}>Delete</Menu.Item>
  </Menu.Content>
</Menu>
```

A trigger written outside, tied by a handle:

```tsx
const handle = Menu.createHandle();

<Menu.Trigger handle={handle}>
  <Button.Label>open</Button.Label>
</Menu.Trigger>

<Menu handle={handle}>
  <Menu.Content>
    <Menu.Item onClick={rename}>Rename</Menu.Item>
  </Menu.Content>
</Menu>;
```
