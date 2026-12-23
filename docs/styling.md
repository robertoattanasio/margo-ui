# Styling

How the kit's styles are built, how a component tells its state, and how to override them.

## Layers and specificity

- Every rule of a component is wrapped in `:where()`: its specificity is 0.
- The rules sit in two layers. `@layer components.core` holds what a component needs to work: the layout of its parts, and taking the pointer away when it is disabled or busy. `@layer components.margo` holds the look, and comes after.
- `base.css` sits in `@layer base`.
- Every stylesheet opens with `@layer base, components.core, components.margo;`. The order is the same whatever the order of the imports, and importing a stylesheet twice changes nothing.
- Any class of the project wins over the kit, whatever the order of the stylesheets: unlayered, in `@layer components` itself, or in Tailwind's `utilities`. Classes are never merged in JavaScript: the cascade decides.

With Tailwind, import Tailwind first: its own layer order, where `base` comes before `components`, is the one that holds.

## Stylesheets

- `margo-ui/css` holds the [tokens](./theme.md) and `base.css`, nothing else. Import it once.
- Every component and decorator has its own, `margo-ui/<name>.css` with the name in kebab-case: `margo-ui/button.css`, `margo-ui/progress-bar.css`, `margo-ui/border-glow.css`.
- Each one imports the stylesheets of the Margo UI components it renders: `button.css` brings `ripple.css`, `popover.css` brings `button.css`, `accordion.css` brings `collapsible.css`. The page of each component says what its stylesheet brings.
- Nothing has to be imported from Base UI: it ships no CSS.

```css
@import "margo-ui/css";
@import "margo-ui/button.css";
@import "margo-ui/select.css";
```

## Classes

| What        | Class                          | Example                   |
| ----------- | ------------------------------ | ------------------------- |
| a component | `margo-<component>`            | `margo-checkbox`          |
| a part      | `margo-<component>-<part>`     | `margo-button-label`      |
| a variant   | `margo-<component>--<variant>` | `margo-border-glow--ring` |

Every component adds its class next to the `className` it receives. A component that renders another one carries both classes: `Popover.Trigger` is a `margo-button`, `Collapsible.Trigger` is a `margo-item margo-collapsible-trigger`. Given a `render`, a trigger drops the look of the component it renders: `Popover.Trigger` with `render={<ButtonMicro />}` is a `margo-button-micro`.

## Base UI's props

A component or a part built on Base UI takes every prop of its Base UI part: margo-ui adds its look and its own props, such as `active` and `busy`, and never takes one away. `className` and `style` also take a function of the state, and `render` a function too, as in Base UI. The exceptions are the pressables, [Button](./button.md), [Item](./item.md), [ButtonMenu](./button-menu.md), [ButtonIndex](./button-index.md) and [ButtonMicro](./button-micro.md), and `TextArea.Control`: they take the props of their native element, a `className` that is a string and a `render` that is an element. Where margo-ui fills a part with its own elements, such as the mark of a Checkbox or the thumb of a Slider, `children` replaces them.

## The render prop

Most components and parts take `render`: an element rendered in place of the default one, with the component's class, props and handlers merged into it.

```tsx
<Card render={<article />}>…</Card>

<Button render={<a href="/docs" />}>
  <Button.Label>docs</Button.Label>
</Button>
```

- `className` is joined, `style` is merged, handlers are chained and refs combined. The props written on the element you pass win over the component's.
- `render` takes an element, not a component: `render={<Link to="/docs" />}`, never `render={Link}`.

## States

A component tells its state on its own element, so a rule of the project reads it the same way the kit does.

| State                 | Read from                                                                                |
| --------------------- | ---------------------------------------------------------------------------------------- |
| disabled              | `:disabled`, `[aria-disabled="true"]`, `[data-disabled]`                                 |
| busy                  | `[aria-busy="true"]`                                                                     |
| checked               | `[data-checked]`, `[data-unchecked]`, `[data-indeterminate]`                             |
| pressed               | `[aria-pressed="true"]`                                                                  |
| open                  | `[data-open]`, `[data-closed]`, `[data-popup-open]` and `[data-panel-open]` on a trigger |
| entering, leaving     | `[data-starting-style]`, `[data-ending-style]`                                           |
| highlighted, selected | `[data-highlighted]`, `[data-selected]`, on an item of a list                            |
| a state of Margo UI   | `[data-margo-<state>="true"]`                                                            |

- The `data-*` attributes without a value come from Base UI: they are present or absent. The page of each component lists the ones it uses.
- A `data-margo-*` attribute exists only for a state Base UI doesn't have, such as `active`. `data-margo-active` is always set, to `"true"` or `"false"`; `data-margo-static` is present or absent; `data-margo-placement` holds a side.

```css
.nav-item[data-margo-active="true"] {
  font-weight: 600;
}
```

## Interaction

Every interactive component reacts the same way. Where one differs, because it has no border or is only text, its own page says how.

| State                    | Look                                                                    |
| ------------------------ | ----------------------------------------------------------------------- |
| hover                    | the border turns `on-main`; text-only buttons turn their text `on-main` |
| keyboard focus           | a `1px` `on-main` outline, `1px` away from the element                  |
| active, checked, open    | the border turns `primary`; text-only buttons turn their text instead   |
| pressed, while held down | Button, Item, Checkbox, Radio and Toggle scale down a little            |
| disabled                 | dimmed to 40% opacity                                                   |
| busy                     | no change at all                                                        |

- Hover styles apply only inside `@media (hover: hover)`: a touch screen never leaves an element looking hovered.
- The outline shows only on keyboard focus, `:focus-visible`: a click never draws it, except on text fields, where the browser treats every focus as visible.
- The border never changes on focus, so it never hides the active or the hover color. Text-only buttons, Select and the text fields also turn their text `on-main`.

## Disabled and busy

Two ways to switch a component off.

| Prop       | Look             | Pointer | Tab order | Tells assistive technology |
| ---------- | ---------------- | ------- | --------- | -------------------------- |
| `disabled` | dimmed to 40%    | ignored | left out  | disabled                   |
| `busy`     | exactly the same | ignored | kept      | busy, and not editable     |

- `disabled` is the native state: a `<button>` gets the `disabled` attribute, anything else `aria-disabled="true"`.
- `busy` is for a moment that will pass, such as a form being sent: the component keeps its look, its value and its place in the tab order, and ignores every attempt to press or change it. It sets `aria-busy="true"`; a [Select](./select.md) sets `aria-readonly="true"` instead. What tells the user that something is happening, a [Spinner](./spinner.md) or a [ProgressBar](./progress-bar.md), is yours to show.
- Every interactive component takes both: [Button](./button.md), [ButtonIndex](./button-index.md), [ButtonMenu](./button-menu.md), [ButtonMicro](./button-micro.md), [Item](./item.md), [ButtonGroup](./button-group.md) and [Menu](./menu.md) on their items, [Checkbox](./checkbox.md), [Toggle](./toggle.md), [Radio](./radio.md), [Slider](./slider.md), [Select](./select.md), [Input](./input.md) and [TextArea](./text-area.md) on their control.
- To show a button that is only a look, with no behavior at all, render it as a `div`: see [Button](./button.md#behavior).

```tsx
<Button busy={sending} onClick={send}>
  <Button.Label>send</Button.Label>
</Button>
```

## Stacking

Layers, popovers, menus, the list of a select and tooltips are rendered in a portal at the end of `<body>`, so a parent with `overflow` or `transform` never clips them.

| What                                                                            | `z-index` |
| ------------------------------------------------------------------------------- | --------- |
| [Layer](./layer.md) and its backdrop                                            | `100`     |
| [Popover](./popover.md), [Menu](./menu.md), the list of a [Select](./select.md) | `110`     |
| [Tooltip](./tooltip.md)                                                         | `120`     |

A popover opened from inside a layer sits above it, and a tooltip above everything. Keep the project's own fixed elements, such as a navbar, below `100`.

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

- Hover styles apply only inside `@media (hover: hover)`.
- With `prefers-reduced-motion: reduce`, the transitions of opening and closing drop to `1ms`: Layer, Sheet, Popover, Menu, Select, Tooltip, Collapsible and Accordion. So do those of Checkbox, Radio and Toggle.
- A popup enters from `[data-starting-style]` and leaves to `[data-ending-style]`: both are plain transitions, and the element is removed from the page when the last one ends.
