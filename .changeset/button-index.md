---
"margo-ui": minor
---

New `ButtonIndex`: a text link for lists, with a short line that stretches on hover and focus. Its parts, `ButtonIndex.Marker` and `ButtonIndex.Label`, set the side of the line by their order. Stylesheet `margo-ui/button-index.css`.

`Ripple` renders its ripple with `r.show` from react-renderable 2: the dependency moves from `^1.0.4` to `^2.0.0`, so a consumer on react-renderable 2 no longer gets a second copy.
