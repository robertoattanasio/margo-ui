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

## Parts

The parts are Base UI's, one for one, and each takes every prop of its Base UI part. margo-ui dresses some of them and leaves the others as they are.

| Part                         | Class                               | Built on                                |                                                                                   |
| ---------------------------- | ----------------------------------- | --------------------------------------- | --------------------------------------------------------------------------------- |
| `Menu.Trigger`               | `margo-button`                      | `Menu.Trigger` of Base UI               | opens it; renders a [Button](./button.md)                                         |
| `Menu.Portal`                |                                     | `Menu.Portal` of Base UI                | moves the menu to the end of `<body>`, or to its `container`                      |
| `Menu.Backdrop`              |                                     | `Menu.Backdrop` of Base UI              | a layer under the menu, with no look                                              |
| `Menu.Positioner`            | `margo-menu-positioner`             | `Menu.Positioner` of Base UI            | places the menu; `align` is `"start"` and `sideOffset` is `4` unless you set them |
| `Menu.Popup`                 | `margo-menu`                        | `Menu.Popup` of Base UI                 | the menu: it holds the items                                                      |
| `Menu.Item`                  | `margo-button-menu margo-menu-item` | `Menu.Item` of Base UI                  | an action                                                                         |
| `Menu.Separator`             | `margo-menu-separator`              | `Menu.Separator` of Base UI             | a line between two groups of items                                                |
| `Menu.Arrow`                 |                                     | `Menu.Arrow` of Base UI                 | an arrow toward the trigger, with no look                                         |
| `Menu.Viewport`              |                                     | `Menu.Viewport` of Base UI              | animates the content when several triggers share one menu                         |
| `Menu.LinkItem`              | `margo-button-menu margo-menu-item` | `Menu.LinkItem` of Base UI              | an item that is a link                                                            |
| `Menu.Group`                 |                                     | `Menu.Group` of Base UI                 | groups related items, with no look                                                |
| `Menu.GroupLabel`            |                                     | `Menu.GroupLabel` of Base UI            | the label of its group, with no look                                              |
| `Menu.CheckboxItem`          | `margo-button-menu margo-menu-item` | `Menu.CheckboxItem` of Base UI          | an item that turns a setting on or off                                            |
| `Menu.CheckboxItemIndicator` |                                     | `Menu.CheckboxItemIndicator` of Base UI | shows whether its checkbox item is ticked, with no look                           |
| `Menu.RadioGroup`            |                                     | `Menu.RadioGroup` of Base UI            | groups radio items, with no look                                                  |
| `Menu.RadioItem`             | `margo-button-menu margo-menu-item` | `Menu.RadioItem` of Base UI             | an item that works like a radio button                                            |
| `Menu.RadioItemIndicator`    |                                     | `Menu.RadioItemIndicator` of Base UI    | shows whether its radio item is selected, with no look                            |
| `Menu.SubmenuRoot`           |                                     | `Menu.SubmenuRoot` of Base UI           | the root of a menu nested in another; renders no element                          |
| `Menu.SubmenuTrigger`        | `margo-button-menu margo-menu-item` | `Menu.SubmenuTrigger` of Base UI        | the item that opens a submenu                                                     |
| `Menu.FilterProvider`        |                                     | `Menu.FilterProvider` of Base UI        | wraps a menu to filter its items; renders no element                              |
| `Menu.Input`                 |                                     | `Menu.Input` of Base UI                 | the search field that filters the items, with no look                             |
| `Menu.List`                  |                                     | `Menu.List` of Base UI                  | holds the items when the popup also has an input, with no look                    |
| `Menu.Clear`                 |                                     | `Menu.Clear` of Base UI                 | a button that clears the text of the input, with no look                          |
| `Menu.Empty`                 |                                     | `Menu.Empty` of Base UI                 | a message shown when no item matches, with no look                                |

`Menu.Trigger` also takes every prop of [Button](./button.md), such as `active` and `busy`, which Base UI hands to the Button. Your own `render` takes the place of the Button: `render={<ButtonMicro />}`, or `render={<div />}` with `nativeButton={false}`.

`Menu.Item`, `Menu.CheckboxItem`, `Menu.RadioItem` and `Menu.SubmenuTrigger` also take `busy`, which is margo-ui's: the item keeps its look and the arrows still reach it, but it takes no pointer and a click or a key press does nothing. It is `false` unless you set it. `Menu.LinkItem` has none: Base UI gives a link item no `disabled` to build it on.

Where the menu goes, how far from the trigger and on which side are the props of `Menu.Portal` (`container`) and `Menu.Positioner` (`side`, `align`, `sideOffset`, `collisionPadding` and the rest): see Base UI's docs.

The action of a `Menu.Item` is its `onClick`: a click, Enter and Space run it.

## Data attributes

| Attribute                                  | On          |                                                      |
| ------------------------------------------ | ----------- | ---------------------------------------------------- |
| `data-popup-open`                          | the trigger | present while the menu is open                       |
| `data-open`, `data-closed`                 | the popup   | whether it is open                                   |
| `data-starting-style`, `data-ending-style` | the popup   | present while it enters, and while it leaves         |
| `data-side`, `data-align`                  | the popup   | where it ended up, after Base UI placed it           |
| `data-highlighted`                         | an item     | present on the item the pointer or the arrows are on |
| `data-disabled`                            | an item     | present when disabled or busy                        |
| `aria-busy`                                | an item     | `"true"` when busy                                   |

The trigger also has `aria-haspopup="menu"`, `aria-expanded` and `aria-controls`. The popup has `role="menu"` and is named after the trigger, with `aria-labelledby`, and each item has `role="menuitem"`, `"menuitemcheckbox"` for a checkbox item and `"menuitemradio"` for a radio item.

## Behavior

- `Menu.createHandle()` makes a handle: given to the root and to a `Menu.Trigger` written anywhere else in the page, it ties the two. Create it once, outside the component or in a state. Its type is `MenuHandle`. A `payload` given to the trigger reaches the menu through a function as its children: `{({ payload }) => …}`.
- It opens on its own from the trigger; `open` and `onOpenChange` are there to control it.
- A click, Enter, Space and the down arrow open it. The arrows move between the items, and from the last one back to the first; a disabled item is reached, but can't be run. Typing a letter jumps to the item that starts with it. Enter and Space run the item, `Escape` closes the menu, and the focus goes back to the trigger.
- Running a `Menu.Item` closes the menu, unless it has `closeOnClick={false}`. A checkbox, a radio and a link item leave it open, unless they have `closeOnClick`.
- While it is open the page doesn't scroll and takes no pointer: the first click outside only closes it.
- It is in the page only while open: it mounts on opening, and unmounts when its closing transition ends.
- The positioner places it under the trigger, `4px` away and aligned with its start, at `z-index: 110`. Base UI places it: it moves to the other side when there is no room.
- The popup is at least `10rem` wide and never narrower than the trigger, nor wider than the viewport minus `2rem`. It is a column with `0.125rem` between its items and `0.375rem` of padding, and it scrolls when it is taller than the space it has.
- A `main` background, a `border` token wide border, the radius and a soft shadow, with a second shadow in dark mode.
- An item has the look of a [ButtonMenu](./button-menu.md): a row at least `2rem` high, with muted `0.875rem` text and the small radius. Highlighted, a `surface` background and `on-main` text. Disabled, dimmed to 40% opacity; busy, it is not dimmed. `ButtonMenu.Icon` and `ButtonMenu.Label` go inside it: a label too long for the row ends with an ellipsis.
- The separator is a `border` token high line in the `border` color.
- Fades in and scales up from 98%, from the side of the trigger, in 250ms. The transition drops to `1ms` under `prefers-reduced-motion: reduce`.

Class: `margo-menu`, on the popup.

Stylesheet: `margo-ui/menu.css`, which brings `margo-ui/button.css` and `margo-ui/button-menu.css`.

## Example

```tsx
<Menu>
  <Menu.Trigger>
    <Button.Label>actions</Button.Label>
  </Menu.Trigger>
  <Menu.Portal>
    <Menu.Positioner>
      <Menu.Popup>
        <Menu.Item onClick={rename}>Rename</Menu.Item>
        <Menu.Item onClick={duplicate}>Duplicate</Menu.Item>
        <Menu.Separator />
        <Menu.Item onClick={remove}>Delete</Menu.Item>
      </Menu.Popup>
    </Menu.Positioner>
  </Menu.Portal>
</Menu>
```

A trigger written outside, tied by a handle:

```tsx
const handle = Menu.createHandle();

<Menu.Trigger handle={handle}>
  <Button.Label>open</Button.Label>
</Menu.Trigger>

<Menu handle={handle}>
  <Menu.Portal>
    <Menu.Positioner>
      <Menu.Popup>
        <Menu.Item onClick={rename}>Rename</Menu.Item>
      </Menu.Popup>
    </Menu.Positioner>
  </Menu.Portal>
</Menu>;
```

On another side, with the menu kept inside your own element:

```tsx
<Menu>
  <Menu.Trigger render={<ButtonMicro />}>more</Menu.Trigger>
  <Menu.Portal container={navRef}>
    <Menu.Positioner side="top" align="end">
      <Menu.Popup>
        <Menu.Item onClick={rename}>Rename</Menu.Item>
      </Menu.Popup>
    </Menu.Positioner>
  </Menu.Portal>
</Menu>
```
