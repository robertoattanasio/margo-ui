---
"margo-ui": patch
---

Parts take the props of their rib-ui part and spread them on the element, as the roots do: `Button.Icon`, `Button.Label`, `Item.Icon`, `Input.Icon` and `Select.Icon` take `render`, `clickable` and every prop of their span; `Item.Label`, `ButtonIndex.Marker` and `ButtonIndex.Label` take `render` and every prop of their span. An `aria-label`, a `style`, a `title` or a `data-*` attribute written on a part now reaches the element.

The Parts section of every doc has the same shape: the table of the parts with a `Built on` column, then a table of props for each part or group of parts.
