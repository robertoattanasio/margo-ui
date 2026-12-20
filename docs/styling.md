# Styling

How the kit's styles are built, and how to override them.

## Layers and specificity

- Component rules sit in `@layer components.margo`, wrapped in `:where()`: their specificity is 0. The rib-ui rules under them sit in `@layer components.rib`.
- Every component stylesheet opens with `@layer components.rib, components.margo;`: rib-ui always comes first and Margo UI after, whatever the order of the imports, even if a stylesheet comes twice.
- `base.css` sits in `@layer base`.
- Any class of the project wins over the kit, whatever the order of the stylesheets: unlayered, in `@layer components` itself, or in Tailwind's `utilities`. Classes are never merged in JavaScript: the cascade decides.

## Stylesheets

- `margo-ui/css` holds the [tokens](./theme.md) and `base.css`, nothing else. Import it once.
- Every component and decorator has its own, `margo-ui/<name>.css` with the name in kebab-case: `margo-ui/button.css`, `margo-ui/progress-bar.css`, `margo-ui/border-glow.css`.
- Each one imports what it builds on: its rib-ui CSS, and the stylesheet of a Margo UI component it renders (`button.css` brings `ripple.css`, `popover.css` brings `button.css`). Importing one twice changes nothing.

## Classes

| What        | Class                          | Example                   |
| ----------- | ------------------------------ | ------------------------- |
| a component | `margo-<component>`            | `margo-checkbox`          |
| a part      | `margo-<component>-<part>`     | `margo-button-label`      |
| a variant   | `margo-<component>--<variant>` | `margo-border-glow--ring` |

Every component adds its class next to the `className` it receives.

## States

A state is read from the native attributes first (`:disabled`, `:checked`, `[open]`, `aria-pressed`, `aria-expanded`), then from rib-ui's (`data-layer-open`, `data-popover-placement`, `data-clickable`). A `data-margo-*` attribute exists only for a state rib-ui doesn't have, such as `active`: it is always set, to `"true"` or `"false"`, such as `data-margo-active="true"`. Style them from the project the same way:

```css
.nav-item[data-margo-active="true"] {
  font-weight: 600;
}
```

`disabled` uses the native attribute on a native element, `aria-disabled` and `tabindex="-1"` on anything else. `clickable={false}` sets `data-clickable="false"` and `tabindex="-1"` and blocks clicks, pointer presses, Enter and Space, without changing the look.

## Base styles

`base.css`, in `@layer base`, resets a few elements across the page:

- `box-sizing: border-box` on everything.
- No list style on `li`.
- No margin on `blockquote` and `p`.
- Form controls (`button`, `input`, `select`, `optgroup`, `textarea`) inherit the font, the letter spacing and the color of the page.
- `button` has no margin, no padding, no border and no background, and aligns its text to the left; enabled buttons and `[role="button"]` get `cursor: pointer`.
- No native appearance on `select`, `option`, number spinners and the date picker icon.
- Autofilled inputs keep `--margo-color-on-main` as their text color.
- `svg` never shows an outline and never shrinks or grows in a flex row.

## Motion

- Layer, Sheet, Popover, Checkbox and Toggle drop their transitions to 1ms with `prefers-reduced-motion: reduce`.
- Hover styles apply only inside `@media (hover: hover)`.
