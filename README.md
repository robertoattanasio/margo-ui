# Margo UI

Margo UI is a set of React components styled with plain CSS, built on [rib-ui](https://github.com/robertoattanasio/rib-ui): the behaviour, the accessibility and the `render` prop come from there, Margo UI adds the look. Many components have smaller parts you can compose, and their state is exposed through native attributes and `data-*` attributes. The component styles have zero specificity, so your own classes can override them directly.

Package: [npmjs.com/package/margo-ui](https://www.npmjs.com/package/margo-ui)

Documentation: [dev.robertoattanasio.com/en/margo-ui](https://dev.robertoattanasio.com/en/margo-ui)

## Installation

```sh
npm install margo-ui
```

React 19 and React DOM 19 are required as peer dependencies. `rib-ui` is a dependency and comes with the package.

Import the tokens and base styles once, then the stylesheet of every component you use, as with rib-ui. In the main stylesheet:

```css
@import "margo-ui/css";
@import "margo-ui/button.css";
@import "margo-ui/popover.css";
```

Each component stylesheet brings the rib-ui CSS it builds on, and the order of the imports doesn't matter: see [Styling](./docs/styling.md).

Then import and compose the components you need:

```tsx
import { Button } from "margo-ui";

<Button onClick={save}>
  <Button.Label>Save</Button.Label>
</Button>;
```

## API

Along with the components, Margo UI includes decorators that add effects to other elements and a theme defined with custom properties. Start with the guides to learn how the theme and styles work:

- [Theme](./docs/theme.md): colors, border and radius tokens, dark mode
- [Styling](./docs/styling.md): layers, classes, states, base styles

### Components

- [Blockquote](./docs/blockquote.md): a quotation block
- [Button](./docs/button.md): a button with a ripple, and parts for an icon and a label
- [ButtonGroup](./docs/button-group.md): a row of joined buttons, one of them the current one
- [ButtonIndex](./docs/button-index.md): a text link for lists, with a short line that stretches on hover and focus
- [ButtonMicro](./docs/button-micro.md): a small, plain text button
- [Callout](./docs/callout.md): a highlighted note, with an optional title
- [Card](./docs/card.md): a surface with a border and a radius
- [Checkbox](./docs/checkbox.md): a native checkbox, styled, with an indeterminate state
- [Chip](./docs/chip.md): a small rounded tag
- [Code](./docs/code.md): inline code
- [Dialog](./docs/dialog.md): the box of a modal dialog, with a body and a footer
- [Header](./docs/header.md): a row with a leading slot, a title and a trailing slot
- [Input](./docs/input.md): a box holding an optional icon and a native `<input>`
- [Item](./docs/item.md): a row of a list or a menu, with a ripple
- [Label](./docs/label.md): a form label
- [Layer](./docs/layer.md): a full-screen modal `<dialog>` with a backdrop
- [Popover](./docs/popover.md): a floating panel placed next to an anchor
- [ProgressBar](./docs/progress-bar.md): a thin progress bar, determinate or indeterminate
- [Select](./docs/select.md): a native `<select>` in a box, with an arrow icon
- [Sheet](./docs/sheet.md): a panel that slides in from an edge, with a body and a footer
- [Slider](./docs/slider.md): a native range input, with the filled part of the track drawn
- [Spinner](./docs/spinner.md): a spinning loader
- [Table](./docs/table.md): a table in a horizontally scrolling wrapper, with parts for every element
- [TextArea](./docs/text-area.md): a box holding a native `<textarea>`
- [Toggle](./docs/toggle.md): a switch, a native checkbox with `role="switch"`
- [Tooltip](./docs/tooltip.md): a bubble shown next to its trigger, on hover and on focus

### Decorators

- [BorderGlow](./docs/border-glow.md): a glow on the child's border, or one of its edges, that follows the mouse
- [Ripple](./docs/ripple.md): a ripple from the point where the pointer is released

## Contributing

See the [contributing guide](https://github.com/robertoattanasio/.github/blob/master/CONTRIBUTING.md): how to report a bug, write an issue and submit a pull request.

## License

[MIT](./LICENSE)
