---
"margo-ui": major
---

Built on rib-ui 0.4.0. Breaking: rib-ui's data attributes are renamed, and a `Layer` closes after waiting only for what is marked.

- If your CSS reads rib-ui's attributes on a Margo UI component, rename them: `data-open` is `data-layer-open` on a Layer and `data-popover-open` on a Popover, `data-placement` is `data-popover-placement` or `data-tooltip-placement`, `data-align` is `data-popover-align`, `data-control` is `data-input-control`, `data-select-control`, `data-text-area-control`, `data-checkbox-control` or `data-toggle-control`, `data-indeterminate` is `data-progress-indeterminate`, `data-label` and `data-icon` carry the name of their component (`data-button-label`, `data-input-icon`), `data-item` is `data-button-group-item`. `data-clickable` and every `data-margo-*` keep their names.
- `Layer` no longer waits for every animation inside it before closing, so a ripple or an endless animation no longer holds it open. It waits for its own animations, its backdrop, and the elements marked `data-layer-exit`. `Dialog` and `Sheet` carry the mark, so they fade and slide out as before; write `data-layer-exit` on an element of yours to hold the close for its animation.
- `Layer`, `Sheet`: the way in is a plain transition from the closed look. The `@starting-style` rules are gone: remove yours if you wrote any on top.
- `Layer`: closed, the dialog is no longer drawn (`display: none`), and a `ref`, an `onClick` or an `onCancel` you pass no longer replaces the layer's own. `Popover`: the same for `ref`.
- `Select`: the select fills the whole box and the icon sits inside it, as in rib-ui, so a click on the arrow or on the edge of the box opens the list. The look is the same. If you styled `.margo-select` as a flex row, or relied on its `padding-inline`, the padding is now on `.margo-select-control`.
- `Popover.Trigger` takes `render`: the element you pass becomes the trigger. It was accepted and dropped.
- `Item`: disabled and rendered as a link, it is dimmed like the button.
- `Button`, `Item`, `ButtonIndex`: rendered as a link, they have no underline (`text-decoration-line: none`), so a link looks the same as the button without a reset in the project.
- `ButtonIndex`, `ButtonMicro`: the browser's own button background, border and padding are removed, so they are plain text without a reset in the project.
- `Sheet`: outside a `Layer` it is drawn in place. It was moved off screen whatever its parent.
- `ButtonMicro`: disabled, it is dimmed to 40% like the other buttons. It had no disabled look.
- `Popover.Trigger` passes `type` and `disabled` on to the button: `type="submit"` submits, and `disabled` is the native attribute.
- `Checkbox`, `Toggle`: focused from the keyboard and hovered, the border stays primary, as in `Button` and `Item`.
- `clickable`, from rib-ui, acts on the element it is written on: on a field write it on the control (`Input.Control`, `Select.Control`), not on the box.
- The source files are reorganised: `index.ts` at the package root, `src` flat, one file per role (`button.tsx`, `button.client.tsx`, `button.type.ts`, `button.css`). `margo-ui`, `margo-ui/css` and `margo-ui/<name>.css` are imported as before.
