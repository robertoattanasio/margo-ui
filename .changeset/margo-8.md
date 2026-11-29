---
"margo-ui": major
---

margo-ui 8 is built on [rib-ui](https://www.npmjs.com/package/rib-ui): the behaviour, the accessibility and the `render` prop come from there, margo-ui adds the look. The UI is the same; the API follows rib-ui's.

### Changed

- `render` replaces `as` on every component: `render={<a href="/docs" />}` instead of `as="a" href="/docs"`. Props, `className`, `style`, handlers and refs are merged on the element you give. Types lose their generics: `ButtonProps`, not `ButtonProps<"a">`.
- `disabled` is native everywhere: the attribute on a native element, `aria-disabled` and `tabindex="-1"` on a `div` or a link rendered as a button. Style it with `:disabled` and `[aria-disabled="true"]`; `data-margo-disabled` is gone.
- `clickable={false}` no longer sets `inert`: rib-ui makes the element non-interactive and takes it out of the tab order, with no visual change. It goes on the interactive part: `Input.Control`, `Select.Control`, `TextArea.Control`, not on the box.
- `Checkbox`, `Toggle` and `Slider` are rib-ui's controls with margo-ui's classes. `Slider` reads `--rib-slider-value` instead of `--margo-slider-value`, and its track is thinner (`0.25rem`).
- `Input` and `TextArea`: the native control is `Input.Control` and `TextArea.Control` (were `Input.Text`, `TextArea.Text`), classes `margo-input-control` and `margo-text-area-control`. `TextArea.Control` keeps a fixed height from `rows`.
- `Select` is a compound: `Select` is the box, `Select.Control` the native `<select>` with your `<option>`s as children, `Select.Icon` the arrow. `options`, `itemExtractor`, `valueExtractor`, `placeholder` and `canBeEmpty` are gone: a placeholder is a first `<option value="" disabled hidden>`.
- `ButtonGroup.Item` takes `pressed` instead of `active`, read from `[aria-pressed="true"]`. Its content is `Button.Icon` and `Button.Label`.
- `Tooltip` is a compound: `Tooltip` wraps the trigger, `Tooltip.Content` is the bubble, with `placement` (`"top"` by default) and the `id` for the trigger's `aria-describedby`. `content`, `label` and `id` on the root are gone. It shows on hover after 400ms and on keyboard focus at once, not on a click.
- `Popover.Body` is `Popover.Content`, and `Popover.Trigger` is a `Button` with `expanded`, which sets `aria-expanded`. The open state is `data-open`, the placement `data-placement` and `data-align`, from rib-ui. `visibility` and dismissal are rib-ui's.
- `Layer` keys its styles on `data-open`: rib-ui removes it first, animates the layer out while it is still modal, then closes the dialog. The backdrop fades out in every browser, and `showModal()` moves the focus inside. Children of a Layer, and the Sheet, must key their open state on `.margo-layer[data-open]`, not on `[open]`.
- `ProgressBar` is rib-ui's `Progress`: `mode` is gone, leave `value` out for an indeterminate bar; `max` is new; the fill is `Progress.Indicator`, class `margo-progress-bar-indicator`, reading `--rib-progress-value`.
- Icons and labels sit in the JSX order, with the root's `gap` between them and the root's padding around them: `Input`, `Select` and `Item` lose their slot rules (`data-margo-input-slot`, `data-margo-item-slot`) and the padding on the icon. An icon that needs an optical nudge gets a `translate` of its own.
- `Item` and `ButtonMicro` are rib-ui `Button`s with margo-ui's classes; `Item.Icon` is `Button.Icon`.
- Every component's CSS imports the rib-ui CSS it builds on, so `margo-ui/css` stays the one stylesheet to import.
- `react-icons` is no longer a dependency: the arrows of `Select.Icon` and `Item.Icon` are rib-ui's `Chevron`, and `Input.Icon` has no default icon any more, give it its `children`.

### Removed

- `Button.IconLabel` and `open` on `Button`: compose `Button.Icon` and `Button.Label`.
- `PointerHolder`.
- `as` on every component, `Input.Text`, `TextArea.Text`, `Popover.Body`, the `Select` data props, `ProgressBar`'s `mode`, `ButtonGroup.Item`'s `active`, `Tooltip`'s `content`, `label` and `id`, `data-margo-disabled`, `data-margo-open`, `data-margo-placement`, `data-margo-align`, `data-margo-filled`, `data-margo-mode`.
- `react-renderable`'s `Tag` is no longer used; the package stays a dependency only for `Guard` in `Ripple`.
