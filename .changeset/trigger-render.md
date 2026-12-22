---
"margo-ui": major
---

Every component built on Base UI now has Base UI's anatomy, one part for one, and each part takes every prop of its Base UI part: `render`, `className` and `style` as a function of the state, and the rest. margo-ui dresses the parts and takes nothing away.

- The combined `Content` parts are gone. Popover, Menu, Tooltip and Select are written with `Portal`, `Positioner` and `Popup`; Layer with `Portal`, `Backdrop` and `Viewport`. `placement` is Base UI's `side`, on the positioner, and the portal takes `container`.
- `Select.Control` is `Select.Trigger`, and an option is a `Select.Item` with a `Select.ItemText`, in a `Select.List`. Select takes `multiple`, and `onValueChange` gets `null` when the value is cleared.
- `Collapsible.Content` and `Accordion.Content` are `Collapsible.Panel` and `Accordion.Panel`. `Accordion.Header` goes around each `Accordion.Trigger`.
- Triggers take `render` again: `Popover.Trigger render={<ButtonMicro />}`, with `nativeButton={false}` for an element that is not a `<button>`.
- Checkbox, Radio and Toggle: the root is the box itself, and the mark is a part, `Checkbox.Indicator`, `Radio.Indicator`, `Toggle.Thumb`. The classes `margo-checkbox-mark`, `margo-radio-mark` and `margo-toggle-track` are gone.
- Slider and ProgressBar have their parts (`Slider.Control`, `Slider.Track`, `Slider.Indicator`, `Slider.Thumb`, `ProgressBar.Indicator`), drawn for you unless you write them: a Slider can be a range.
- ButtonGroup takes `orientation`, and `ButtonGroup.Item` every prop of Base UI's `Toggle`.
- Classes renamed: `margo-tooltip-positioner` and `margo-tooltip` for the tooltip, `margo-select-list` and `margo-select-item-text` for the select, `margo-collapsible-panel` and `margo-accordion-panel` for the panels.
- `ButtonMenu` is new: the row of a menu, with `ButtonMenu.Icon` and `ButtonMenu.Label`. The items of Menu and Select have its look, and the chosen option of a Select has `primary` text. Stylesheet: `margo-ui/button-menu.css`. The items of a Menu, but `Menu.LinkItem`, and `Select.Item` take `busy`.
- `Accordion.Trigger` has no ripple.
- A tooltip opens after Base UI's own delay, 600ms, where it was 400ms: `Tooltip.Provider` and `delay` on the trigger change it.
- `Popover.Title` and `Layer.Title` render a `div`, not a heading: `render` changes it.
- The list of a Select is as wide as its trigger, and a long option ends with an ellipsis.
- A read-only Radio keeps the pointer, like Checkbox and Toggle.
