---
"margo-ui": major
---

The components are built on [Base UI](https://base-ui.com) (`@base-ui/react`) instead of rib-ui: the behavior, the keyboard and the accessibility come from there. The markup, the state attributes and some props change: see [Migration from 10.x](./docs/migration.md).

- `clickable` is gone. `busy` is new, on every interactive component: the same look, the same place in the tab order, no press and no change.
- Every component that holds state takes the props of its Base UI root, controlled or not: `open`, `defaultOpen` and `onOpenChange` on Layer, Popover, Menu, Tooltip, Select and Collapsible; `value`, `defaultValue` and `onValueChange` on Select, Slider, Radio and Accordion; `checked`, `defaultChecked` and `onCheckedChange` on Checkbox and Toggle; `pressed`, `defaultPressed` and `onPressedChange` on the items of ButtonGroup.
- New components: Accordion, Collapsible, Menu and Radio.
- Layer, Popover, Menu and Tooltip expose `createHandle`, for a trigger written outside the component.
- Hover, keyboard focus, active and disabled look the same on every interactive component.
- Every stylesheet opens with `@layer base, components.core, components.margo;`: the order of the imports never changes the result.
- Every component and every part can be written in a Server Component.
