---
"margo-ui": major
---

- One stylesheet per component and per decorator, as rib-ui: `margo-ui/<name>.css`. `margo-ui/css` now holds only the tokens and the base styles: import it, then the stylesheet of every component you use.
- Rules move to `@layer components.margo`, after rib-ui's `components.rib`: the order of the imports never matters. Your rules still win, unlayered, in `components` or in `utilities`.
- Built on rib-ui 0.3.0. Toggle and Checkbox use all their rib-ui parts: the root is now a `<label>`, so don't wrap them in another one. `--margo-toggle-travel` is gone: rib-ui computes the travel. `Popover.Trigger` is rib-ui's, dressed as a Button; `Item.Label` is rib-ui's `Button.Label`.
- Tokens renamed: `--margo-color-low` is `--margo-color-surface`, `--margo-color-low-alpha` is `--margo-color-surface-alpha`, `--margo-color-medium` is `--margo-color-muted`.
- Removed: `BackgroundGlow`, `MaskGradientX`, `MaskGradientY`. A `mask-image` on the element does what the two masks did.
