# margo-ui

A React component kit in plain CSS, built on rib-ui: the behaviour and the accessibility come from rib-ui, margo-ui adds the look, with compound components and styles the consumer's classes always override. Public package on npm.

## Shared rules

What every package shares is written once, in `node_modules/@robertoattanasio/tools/docs/`: [code.md](./node_modules/@robertoattanasio/tools/docs/code.md), [package.md](./node_modules/@robertoattanasio/tools/docs/package.md), [release.md](./node_modules/@robertoattanasio/tools/docs/release.md). Read them first. Below, only what is true in this package.

## Docs

- [README.md](./README.md): install, links to the docs.
- [docs/](./docs/): [theme.md](./docs/theme.md), [styling.md](./docs/styling.md), one file per component and per decorator, named after it in kebab-case (`docs/button.md`, `docs/border-glow.md`).

Read the component's doc before changing it. When a prop, a part, a state or a style contract changes, update its doc in the same change.

## Structure

```
margo.css                    the tokens and base.css, exported as "margo-ui/css"
index.ts                     the only barrel
src/
  base.css                   page resets, in @layer base
  variables.css              the tokens, light and .dark
  <name>.tsx                 the component and its parts
  <name>.client.tsx          the part that needs the browser, when the component has parts
  <name>.css                 its styles: the @layer order, then the import of its rib-ui CSS
  <name>.type.ts             its prop types, built on rib-ui's
  <name>.constant.ts         its static data, when it has any
  <name>.hook.ts             its hooks, when it has any
  join.helper.ts             joins class names
  support.helper.ts          isMargoLayerSupported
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
| data attribute      | `data-margo-<thing>`, only for a state rib-ui has not      | `data-margo-active`         |

Everything in code is in English.

## Components

- A component wraps its rib-ui counterpart, or renders through `renderElement` from rib-ui when it is only a look: it adds its `margo-<component>` class, joined with the consumer's `className` by `join`, and the props that are only margo-ui's, such as `active`. Classes are never merged: the consumer's win through the cascade.
- Props are rib-ui's: `render` in place of the old `as`, `clickable`, native `disabled`, the native element's props. Margo-ui adds only what is about its look. A component built around a native control takes that control's props through rib-ui's `Control` part.
- States are the native ones first (`:disabled`, `:checked`, `[open]`, `aria-pressed`, `aria-expanded`) and rib-ui's (`data-layer-open`, `data-popover-placement`, `data-clickable`). A `data-margo-*` attribute exists only for a state rib-ui has not, such as `active`.
- Defaults are set in the signature. Prop types go in `<name>.type.ts`, built on rib-ui's types.
- A component that uses hooks or handles events needs the browser. Without parts, its file is `"use client"`. With parts, that code moves to `<name>.client.tsx`, `"use client"` and never exported, and `<name>.tsx` renders it and carries the parts, so `Component.Part` works from Server Components.
- One stylesheet per component and per decorator, exported as `margo-ui/<name>.css`; `margo-ui/css` holds only the tokens and `base.css`. Each stylesheet opens with `@layer components.rib, components.margo;`, then imports what it builds on: its rib-ui CSS, `rib-ui/button.css` for a part that is a rib-ui Button, the stylesheet of a margo-ui component or decorator it renders (Button imports Ripple, Popover imports Button). The order of the imports, and a stylesheet imported twice, never change the result.
- The CSS never restates a state rib-ui already handles, such as the hidden tooltip or the closed popover: a later rule at the same specificity would override rib-ui's. It adds the look of each state.

### Parts

- Parts are static members: `Button.Label`, `Header.Title`.
- A part takes its content as `children`. Icon and label sit in the JSX order, with the root's `gap` between them and the root's padding around: no slot rules, no optical margins. Where an icon needs an optical nudge, it is a `translate` on that icon, case by case.
- Parts read the root's state through descendant selectors on its native and `data-*` attributes.

### States

- `disabled` is native, through rib-ui: the `disabled` attribute on a native element, `aria-disabled` and `tabindex="-1"` on a `div` or a link rendered as a button.
- `clickable={false}`, through rib-ui, makes an element non-interactive and out of the tab order without changing how it looks, for UI-only states like a loading button.

## Styles

- Every rule is wrapped in `:where(...)` inside `@layer components.margo`, after rib-ui's `components.rib`. Pseudo-elements go after the `:where()`: `:where(.margo-checkbox:checked)::before`.
- Rules follow the order states take priority in: base, data states, `:focus-within`, `:hover` inside `@media (hover: hover)`, `:focus-visible`, `:active`, disabled.
- Tokens are only colors, the border width and the radius. Every other value is written in the component's CSS.
- Values that change with the theme get a second rule on `:where(.dark .margo-<component>)`.
- A border on one side sets its width and style on that side and its color on all sides.
- `outline-style: none`, never the `outline: none` shorthand.
- The open and close transitions of Layer, Sheet and Popover drop to `1ms` under `prefers-reduced-motion: reduce`, in the component's own file.
- Layer and Popover key their open state on rib-ui's `data-layer-open` and `data-popover-open`, never on `[open]`: rib-ui removes the attribute first and closes after the animations it waits for. It waits only for the root and for the elements marked `data-layer-exit` or `data-popover-exit`: `Dialog` and `Sheet` carry `data-layer-exit`. The way in is a plain transition from the closed look: no `@starting-style`.
- `@keyframes` and page-level rules, like `html:has(.margo-layer[data-layer-open])`, stay outside the layer.

## Decorators

Decorators (`border-glow`, `ripple`) clone their only child with `cloneElement`, add their `margo-<decorator>` class with `join`, and call the child's own handlers after theirs.

## Conventions

- Dependencies: `rib-ui` and `react-renderable` (only `r.show`, in Ripple). No icon library: the default arrows are rib-ui's `Chevron`. React and React DOM are peer dependencies.
- `tsconfig.json` maps `react` to this package's `@types/react` with `paths`, so a linked rib-ui does not bring a second copy of the React types.

## Adding a component

1. `src/<name>.tsx` on the rib-ui component, `src/<name>.css` importing `rib-ui/<name>.css`, `src/<name>.type.ts`, and `src/<name>.client.tsx` if it has parts and needs the browser.
2. Open `<name>.css` with `@layer components.rib, components.margo;` and the imports it needs, and add it to `exports` in `package.json` as `./<name>.css`.
3. Export the component and its types from `index.ts`.
4. `docs/<name>.md`, same layout as the others (see `docs/library-doc.md` in dev.robertoattanasio.com).
5. Link it in `README.md`.
6. `npm run ts:check`.
