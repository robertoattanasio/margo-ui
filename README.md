# Margo UI

Margo UI is a set of React components styled with plain CSS, built on [Base UI](https://base-ui.com): the behavior, the keyboard and the accessibility come from there, Margo UI adds the look and one way of writing every component. Many components have smaller parts you can compose, and their state is exposed through native attributes and `data-*` attributes. The component styles have zero specificity, so your own classes can override them directly.

Package: [npmjs.com/package/margo-ui](https://www.npmjs.com/package/margo-ui)

Documentation: [dev.robertoattanasio.com/en/margo-ui](https://dev.robertoattanasio.com/en/margo-ui)

## Installation

```sh
npm install margo-ui
```

React 19 and React DOM 19 are required as peer dependencies. Base UI is a dependency and comes with the package: there is nothing else to install, and no CSS of its own to import.

Import the tokens and base styles once, then the stylesheet of every component you use. In the main stylesheet:

```css
@import "margo-ui/css";
@import "margo-ui/button.css";
@import "margo-ui/button-menu.css";
@import "margo-ui/popover.css";
```

Every component and every part can be written in a Server Component: the ones that need the browser are client components inside the package.

Each component stylesheet brings the ones it builds on, and the order of the imports doesn't matter: see [Styling](./docs/styling.md).

Then import and compose the components you need:

```tsx
import { Button, ButtonMenu, Popover } from "margo-ui";

<Button onClick={save}>
  <Button.Label>save</Button.Label>
</Button>

<Popover>
  <Popover.Trigger>
    <Button.Label>sort</Button.Label>
  </Popover.Trigger>
  <Popover.Portal>
    <Popover.Positioner>
      <Popover.Popup>
        <ButtonMenu onClick={newest}>
          <ButtonMenu.Label>Newest</ButtonMenu.Label>
        </ButtonMenu>
      </Popover.Popup>
    </Popover.Positioner>
  </Popover.Portal>
</Popover>;
```

## API

Along with the components, Margo UI includes decorators that add effects to other elements and a theme defined with custom properties. Start with the guides to learn how the theme and styles work:

- [Theme](./docs/theme.md): colors, border and radius tokens, dark mode
- [Styling](./docs/styling.md): layers, classes, states, `render`, disabled and busy, base styles
- [Migration from 10.x](./docs/migration.md): what changes in your code, component by component

### Components

- [Accordion](./docs/accordion.md): a box of rows that open a panel each, one at a time or several
- [Blockquote](./docs/blockquote.md): a quotation block
- [Button](./docs/button.md): a button with a ripple, and parts for an icon and a label
- [ButtonGroup](./docs/button-group.md): a row of joined buttons, each one pressed or not
- [ButtonIndex](./docs/button-index.md): a text link for lists, with a short line that stretches on hover and focus
- [ButtonMenu](./docs/button-menu.md): the row of a menu, a select or a popover
- [ButtonMicro](./docs/button-micro.md): a small, plain text button
- [ButtonSquare](./docs/button-square.md): a square button for an icon alone, with a ripple
- [Callout](./docs/callout.md): a highlighted note, with an optional title
- [Card](./docs/card.md): a surface with a border and a radius
- [Checkbox](./docs/checkbox.md): a checkbox, with an indeterminate state
- [Chip](./docs/chip.md): a small rounded tag
- [Code](./docs/code.md): inline code
- [Collapsible](./docs/collapsible.md): a row that opens a panel under it, alone or joined with others in one box
- [Dialog](./docs/dialog.md): the box of a modal dialog, with a body and a footer
- [Header](./docs/header.md): a row with a leading slot, a title and a trailing slot
- [Input](./docs/input.md): a box holding an optional icon and an `<input>`
- [Item](./docs/item.md): a row of a list or a menu, with a ripple
- [Label](./docs/label.md): a form label
- [Layer](./docs/layer.md): a full-screen modal layer with a backdrop, for a dialog or a sheet
- [Menu](./docs/menu.md): a list of actions that opens from a button
- [Popover](./docs/popover.md): a floating panel next to the button that opens it
- [ProgressBar](./docs/progress-bar.md): a thin progress bar, determinate or indeterminate
- [Radio](./docs/radio.md): one choice among a few, in a group
- [Select](./docs/select.md): a field that opens a list of options to choose one from
- [Sheet](./docs/sheet.md): a panel that slides in from an edge, with a body and a footer
- [Slider](./docs/slider.md): a slider with one thumb, and the filled part of its track drawn
- [Spinner](./docs/spinner.md): a spinning loader
- [Table](./docs/table.md): a table in a horizontally scrolling wrapper, with parts for every element
- [TextArea](./docs/text-area.md): a box holding a `<textarea>`
- [Toggle](./docs/toggle.md): a switch, with a track and a thumb that slides
- [Tooltip](./docs/tooltip.md): a small bubble shown next to its trigger, on hover and on keyboard focus

### Decorators

- [BorderGlow](./docs/border-glow.md): a glow on the child's border, or one of its edges, that follows the mouse
- [Ripple](./docs/ripple.md): a ripple from the point where the pointer is released

## Contributing

See the [contributing guide](https://github.com/robertoattanasio/.github/blob/master/CONTRIBUTING.md): how to report a bug, write an issue and submit a pull request.

## License

[MIT](./LICENSE)
