---
"margo-ui": patch
---

Fixes and refinements before 11 leaves the prerelease.

- A disabled or busy component no longer shows its hover or its pressed look. It happened through a `<label>`, which hands its hover and its press to the control it points at: the label of a disabled Checkbox lit its border.
- A spaced `Label` keeps its space as padding, where it was a margin: the pointer goes from the label to its field without leaving them, and the border of an Input or a TextArea stays lit on the way.
- The box of an Input and of a TextArea shows its hover while the pointer is on their label.
- The docs are checked against the code again, and name Base UI where it matters: the `Built on` column of the parts is gone.
