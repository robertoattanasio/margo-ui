---
"margo-ui": patch
---

The text-box trim is applied: `Button.Label`, `Item.Label`, the items of `ButtonGroup`, `Chip`, `ButtonIndex.Label` and `Tooltip.Content` are block boxes with `text-box: trim-both cap alphabetic`, so their text sits in the vertical center, lowercase or uppercase. A flex box ignored the trim.

Button and Chip never grow wider than their container: the label ends with an ellipsis. `Button.Label`, `Item.Label` and `Chip` clip with `overflow-x: clip`, so ascenders and descenders are no longer cut.

Chip has a `0.25rem` vertical padding, Tooltip a `0.25rem 0.5rem` padding. The items of ButtonGroup no longer scale down when pressed.

`base.css` removes the margin of `blockquote` and `p`, lets form controls inherit font, letter spacing and color, and resets the margin, padding, border and background of `button`.
