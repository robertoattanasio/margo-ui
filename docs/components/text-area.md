# TextArea

A multi-line field: a box holding a native `<textarea>`. Built on rib-ui's `TextArea`.

```ts
TextArea(props: TextAreaProps): JSX.Element
```

| Prop        | Type              | Default |                                    |
| ----------- | ----------------- | ------- | ---------------------------------- |
| `render`    | `ReactElement`    |         | the element to render in its place |
| `active`    | `boolean`         | `false` | a highlighted state                |
| `...rest`   | the props of `<div>` |      | spread on the element              |

## Parts

| Part            | Element    | Class                  |                                                                         |
| --------------- | ---------- | ---------------------- | ----------------------------------------------------------------------- |
| `TextArea.Control` | `textarea` | `margo-text-area-control` | the native textarea, every prop of `<textarea>`, `clickable` and `render` from rib-ui. `rows` defaults to `4` |

## Data attributes

| Attribute           |          |
| ------------------- | -------- |
| `data-margo-active` | `active` |

## Behavior

- `clickable` goes on `TextArea.Control`, as in rib-ui: the box has no behaviour of its own.
- The root is a box, not the textarea: `value`, `onChange` and the rest go on `TextArea.Control`.
- Fixed height from `rows`: rib-ui's auto-grow (`field-sizing: content`) is switched off by `field-sizing: fixed`.
- Removed in 8.0: `as` (use `render`) and `TextArea.Text` (now `TextArea.Control`).

Class: `margo-text-area`.

Stylesheet: `margo-ui/text-area.css`, which brings the rib-ui CSS it builds on.

## Example

```tsx
<TextArea>
  <TextArea.Control placeholder="Message" value={message} onChange={(event) => setMessage(event.target.value)} />
</TextArea>
```
