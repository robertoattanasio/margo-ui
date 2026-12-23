# margo-ui

A React component kit in plain CSS, built on [Base UI](https://base-ui.com) (`@base-ui/react`): the behaviour, the keyboard and the accessibility come from Base UI, margo-ui adds the look and one way of writing every component, with compound components and styles the consumer's classes always override. Public package on npm.

## Shared rules

What every package shares is written once, in `node_modules/@robertoattanasio/tools/docs/`: [code.md](./node_modules/@robertoattanasio/tools/docs/code.md), [package.md](./node_modules/@robertoattanasio/tools/docs/package.md), [release.md](./node_modules/@robertoattanasio/tools/docs/release.md). Read them first. Below, only what is true in this package.

## Docs

- [README.md](./README.md): install, links to the docs.
- [docs/](./docs/): [theme.md](./docs/theme.md), [styling.md](./docs/styling.md), [migration.md](./docs/migration.md), one file per component and per decorator, named after it in kebab-case (`docs/button.md`, `docs/border-glow.md`).

The same files are read on GitHub, on npm, from `node_modules` and on dev.robertoattanasio.com, which shows them as they are: a page stands on its own as plain markdown, is checked against the code line by line, and every example must compile.

Base UI's own docs ship in the package, `node_modules/@base-ui/react/docs/react/components/<name>.md`: read the page of a component before wrapping it.

A page names Base UI in its first line (``Built on Base UI's `Select` ``) and where the reader has to go to its docs or a limit comes from it, never on every row and every prop: the parts have its names and its props.

Read the component's doc before changing it. When a prop, a part, a state or a style contract changes, update its doc in the same change.

### A page

Every page of a component or a decorator has the same order:

1. `# Name`, as it is written in code: `Button`, `ProgressBar`.
2. One line: what it is, then the Base UI component it is built on, when it is built on one.
3. The signature, in a `ts` block.
4. The table of the props of the root.
5. `## Parts`, when it has parts.
6. `## Structure`, when a part renders more than one element.
7. `## Data attributes`, the states its styles follow.
8. `## Custom properties`, when it reads any.
9. `## Behavior`: the rules, one per line.
10. `## Example`: the smallest code that uses it.

- A table of props has `Prop`, `Type`, `Required` and `Default`, empty when there is nothing to say. The last column has no heading and holds the description. Names, types and values are in backticks.
- `## Parts` opens with the table of the parts: `Part`, `Class`, empty for a part margo-ui leaves as it is, then the description with no heading. Then, for each part or each group of parts that take the same props, one line (`` `Item.Icon` takes: ``, `Both parts take:`, `Every part takes:`) and the table of its props, with the same columns as the root's.
- A part that takes every prop of another component says so in that line, with a link, and its table lists only what it adds: `` `Popover.Trigger` takes every prop of [Button](./button.md). It also takes: ``.
- The props a part hands on are one row, `...rest`: typed `ComponentProps<"span">` on a native element, `every other prop of the part` on a Base UI part, and described as `spread on the element`, or on the part it reaches.
- Never one table with a `Part` column for the props, never the props of a part written only in a sentence. A note about the parts goes after the tables.
- English, short and concrete: the reader meets the library for the first time.
- Links between pages are relative (`./button.md#parts`), so they work on GitHub.
- Code blocks name their language: `ts`, `tsx`, `css`, `sh`, `json`.

## Structure

```
margo.css                    the tokens and base.css, exported as "margo-ui/css"
index.ts                     the only barrel
src/
  base.css                   page resets, in @layer base
  variables.css              the tokens, light and .dark
  <name>.tsx                 the component and its parts
  <name>.client.tsx          the part that needs the browser, when the component has parts
  <name>.css                 its styles: the @layer order, the imports, then core and margo
  <name>.type.ts             its prop types, built on Base UI's
  <name>.constant.ts         its static data, when it has any
  <name>.hook.ts             its hooks, when it has any
  base.type.ts               MargoProps (render) and MargoBusyProps (busy)
  press.tsx                  the button every pressable is made of, never exported
  press.client.tsx           the link and the look of a Press: a disabled or busy one follows no click
  press.helper.ts            pressKindOf: button, link or only a look
  chevron.tsx                the default arrow, never exported
  render.helper.ts           renderElement: render for the components that are only a look
  join.helper.ts             join, and joinState for a className that can be a function of the state
  superset.type.ts           checks that every dressed part takes every prop of its Base UI part
docs/
  <name-kebab-case>.md       one page per component and per decorator, flat
```

## Naming

| What                | Convention                                                 | Example                     |
| ------------------- | ---------------------------------------------------------- | --------------------------- |
| file                | kebab-case, then the role                                  | `progress-bar.type.ts`      |
| component           | PascalCase                                                 | `ProgressBar`               |
| part                | `Component.Part`                                           | `Button.Label`              |
| own props type      | `<Component>OwnProps`                                      | `ChipOwnProps`              |
| props type          | `<Component>Props`                                         | `ChipProps`                 |
| part props type     | `<Component><Part>Props`                                   | `ButtonLabelProps`          |
| CSS class           | `margo-<component>`                                        | `margo-checkbox`            |
| part CSS class      | `margo-<component>-<part>`                                 | `margo-button-label`        |
| variant CSS class   | `margo-<component>--<variant>`                             | `margo-border-glow--ring`   |
| CSS custom property | `--margo-<component>-<thing>`                              | `--margo-progress-bar-fill` |
| token               | `--margo-color-<role>`, `--margo-border`, `--margo-radius` | `--margo-color-primary`     |
| data attribute      | `data-margo-<thing>`, only for a state Base UI has not     | `data-margo-active`         |

Everything in code is in English.

## Components

- A component wraps its Base UI counterpart, or renders through `renderElement` when it is only a look: it adds its `margo-<component>` class, joined with the consumer's `className` by `join`, and the props that are only margo-ui's, such as `active` and `busy`. Classes are never merged: the consumer's win through the cascade.
- margo-ui dresses Base UI and never takes from it. A component built on Base UI has Base UI's anatomy one for one: the root is the component, and every Base UI part is a part of the same name (`Popover.Portal`, `Popover.Positioner`, `Popover.Popup`). A part margo-ui does not dress is Base UI's own, assigned as it is (`Popover.Portal = BasePopover.Portal`). A part margo-ui dresses takes `Base<Name>.<Part>.Props`, adds its class with `joinState`, which keeps Base UI's function form of `className`, and sets its defaults before the consumer's props, so any of them can be overridden. No part joins several Base UI parts, no prop is renamed, no prop is left out: `src/superset.type.ts` checks every dressed part against its Base UI part, and a new one is added there.
- margo-ui adds only what Base UI has not, as extensions: `busy`, `active`, what a link needs, since Base UI's `Button` refuses links, and the click on the box of an Input, which focuses its control. The look follows Base UI's `data-*` attributes and margo-ui's own (`data-margo-active`), never classes added on a condition.
- Button, Item, ButtonIndex, ButtonMenu and ButtonMicro are a `Press`: Base UI's `Button` for a `<button>`, the element itself for a link (`<a>` or a component), and only a look for any other tag. A trigger that looks like a button renders a margo-ui `Button` or `Item` as the default of Base UI's `render`, written before the consumer's props so their `render` replaces it: `<BasePopover.Trigger render={<Button />} {...props} />`. Its type is the Base UI part's props plus `ButtonOwnProps` and `MargoBusyProps`, which Base UI hands to the Button.
- ButtonMenu is the row of every list that floats: the items of Menu and `Select.Item` carry its class, `margo-button-menu`, next to their own, and take `busy` as `disabled` plus `aria-busy`. `Menu.LinkItem` has no `busy`: Base UI gives it no `disabled`.
- A component that floats (Layer, Popover, Menu, Select, Tooltip) is written with Base UI's `Portal`, `Positioner` and `Popup`; margo-ui dresses the positioner and the popup.
- A `render` element, or the child of a decorator, written in a Server Component can reach a client component wrapped as lazy: it is read only through `renderElement` or after `unwrapElement`, never straight from `render.type` or `children.props`.
- A component whose Base UI root has a handle exposes it as `Component.createHandle`, and its `Trigger` takes `handle` and `payload`.
- Defaults are set in the signature. Prop types go in `<name>.type.ts`, built on Base UI's types.
- A component that uses hooks or handles events needs the browser. Without parts, its file is `"use client"`. With parts, that code moves to `<name>.client.tsx`, `"use client"` and never exported, and `<name>.tsx` renders it and carries the parts, so `Component.Part` works from Server Components. Base UI's `useRender` is a hook: a component that is only a look uses `renderElement` instead.
- One stylesheet per component and per decorator, exported as `margo-ui/<name>.css`; `margo-ui/css` holds only the tokens and `base.css`. Each stylesheet opens with `@layer base, components.core, components.margo;`, then imports the stylesheet of every margo-ui component or decorator it renders (Button imports Press and Ripple, Popover imports Button, Accordion imports Collapsible). The order of the imports, and a stylesheet imported twice, never change the result. `press.css` is not exported: the stylesheets that need it import it.
- A component changes the look of one it renders through custom properties the other reads (`--margo-item-radius`, `--margo-item-chevron-rotate`), never with a rule on the other's class: at the same specificity the order of the imports would decide.

### Parts

- Parts are static members: `Button.Label`, `Header.Title`.
- A part takes its content as `children`. Icon and label sit in the JSX order, with the root's `gap` between them and the root's padding around: no slot rules, no optical margins. Where an icon needs an optical nudge, it is a `translate` on that icon, case by case.
- Parts read the root's state through descendant selectors on its native and `data-*` attributes.

### States

- `disabled` is Base UI's: the `disabled` attribute on a native button, `aria-disabled` elsewhere, `data-disabled` on its own components.
- `busy` is margo-ui's, on every interactive component: the same look, the same place in the tab order, no press and no change. It is `aria-busy="true"` plus what stops the change: `disabled` with `focusableWhenDisabled` on a button, `readOnly` on a control, a cancelled change where Base UI has neither. Select is the exception: Base UI gives its control no `aria-busy`, so a busy one is `aria-readonly`. The CSS takes the pointer away and leaves the look alone.
- Every interactive component looks the same in the same state: hover is an `on-main` border, keyboard focus a `1px` `on-main` outline `1px` away and nothing else, active, checked and open a `primary` border, disabled 40% opacity.

## Styles

- Every rule is wrapped in `:where(...)`. `@layer components.core` holds what the component needs to work: the layout of its parts, the pointer taken away when disabled or busy. `@layer components.margo` holds the look. Pseudo-elements go after the `:where()`: `:where(.margo-checkbox)::before`.
- Rules follow the order states take priority in: base, data states, `:focus-within`, `:hover` inside `@media (hover: hover)`, `:focus-visible`, `:active`, disabled. `:hover` and `:active` leave out what cannot be pressed, with the same `:not()` everywhere: `:not(:disabled, [aria-disabled="true"], [data-disabled], [data-readonly], [aria-busy="true"])`. The pointer is already taken away, but a `<label>` hands its hover and its press to the control it points at. The dimmed look leaves busy out: `[aria-disabled="true"]:not([aria-busy="true"])`.
- States are Base UI's attributes: `data-checked`, `data-disabled`, `data-open`, `data-popup-open`, `data-panel-open`, `data-highlighted`, `data-selected`. A `data-margo-*` attribute exists only for a state Base UI has not, such as `active`.
- Tokens are only colors, the border width and the radius. Every other value is written in the component's CSS.
- Values that change with the theme get a second rule on `:where(.dark .margo-<component>)`.
- A border on one side sets its width and style on that side and its color on all sides.
- `outline-style: none`, never the `outline: none` shorthand.
- What opens enters from `[data-starting-style]` and leaves to `[data-ending-style]`, as a plain transition: no `@starting-style`, no keyframes. Base UI waits for it before unmounting. The transition drops to `1ms` under `prefers-reduced-motion: reduce`, in the component's own file.
- Layers stack by `z-index`: Layer `100`, Popover, Menu and Select `110`, Tooltip `120`.
- `@keyframes` stay outside the layer.

## Decorators

Decorators (`border-glow`, `ripple`) clone their only child with `cloneElement`, add their `margo-<decorator>` class with `join`, and call the child's own handlers after theirs.

## Conventions

- Dependencies: `@base-ui/react` and `react-renderable` (only `r.show`, in Ripple). No icon library: the default arrows are `chevron.tsx`. React and React DOM are peer dependencies. `outgrid` is a dev dependency, for the playground only.
- `tsconfig.json` maps `react` to this package's `@types/react` with `paths`, so a linked package does not bring a second copy of the React types.

## Playground

`npm run playground` opens the page where the components are tried. It is not published.

```
playground/
  main.tsx                   the entry: the CSS, then Playground
  vite.config.ts             the outgrid config, the same as dev.robertoattanasio.com
  screens/
    playground.tsx           the page: Top, then main with the Tabs on the left and the Panel of the open tab
    playground.hook.ts       usePlaygroundTab, the open tab read from the URL hash
  components/
    top.tsx                  the header, sticky: the line and the dark toggle
    tabs.tsx                 the menu: a label, then one Tab per component
    section.tsx              the title and the description of a demo
    case.tsx                 one case of a demo
    <name>-demo.tsx          the demo of a component: one Section, a Case per thing to try
  css/
    playground.css           the layer order, the import of outgrid.css, the page, the menu
    outgrid.css              written by outgrid
  config/
    outgrid.config.ts        written by outgrid
  gen/
    outgrid.d.ts             written by outgrid
```

- The layout is the one of the docs on dev.robertoattanasio.com, on [outgrid](https://www.npmjs.com/package/outgrid) with the same config: the header stays on top, 4.5rem tall and with no background, like the one of the docs, `main` is the grid and has no minimum height, the page hides its scrollbar, the menu takes the first 3 columns and the demo the other 9 (`data-og-col`). The menu is a label with the version, as on the site, and one `ButtonMenu` per tab, named after the component, `active` on the open one. From 768px it stays in view while the page scrolls, and scrolls on its own when it is longer than half the screen. Below 768px it comes after the demo.
- One tab per component and per decorator, never one long page and never real pages: only the demo of the open tab is rendered.
- A tab is a link to `#<name>`, the name of the component in kebab-case, the same as its doc file. The hash is the only state: a reload stays on the tab, the back button goes to the one before. A change of tab brings the page back to the top. Without a hash, the first tab is open.
- Tabs are in alphabetical order.
- A demo is one `Section` with a `Case` per thing to try: its title says what the case is, its description what to look at.

## Adding a component

1. Read the Base UI page of the component. Then `src/<name>.tsx` on the Base UI component, `src/<name>.css`, `src/<name>.type.ts` on Base UI's prop types, and `src/<name>.client.tsx` if it has parts and needs the browser.
2. Open `<name>.css` with `@layer base, components.core, components.margo;` and the imports it needs, and add it to `exports` in `package.json` as `./<name>.css`.
3. Export the component and its types from `index.ts`.
4. `docs/<name>.md`, as [A page](#a-page) says: every prop of the Base UI root in the table, a `Structure` table when a part renders more than one element, the data attributes it uses.
5. Link it in `README.md`.
6. `playground/components/<name>-demo.tsx`, its `Tab` in `tabs.tsx` and its case in the `Panel` of `screens/playground.tsx`.
7. `npm run ts:check`.
