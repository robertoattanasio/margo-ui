# TextArea

A multi-line field: a box holding a native `<textarea>`. Built on rib-ui's `TextArea`.

```ts
TextArea(props: TextAreaProps): JSX.Element
```

| Prop        | Type                    | Required | Default   |                                                                                        |
| ----------- | ----------------------- | -------- | --------- | -------------------------------------------------------------------------------------- |
| `render`    | `ReactElement`          |          | `<div />` | the element to render in its place                                                     |
| `clickable` | `boolean`               |          | `true`    | `false` takes the pointer away from the whole box; the textarea stays in the tab order |
| `active`    | `boolean`               |          | `false`   | a highlighted state                                                                    |
| `...rest`   | `ComponentProps<"div">` |          |           | spread on the element                                                                  |

## Parts

| Part               | Element    | Class                     | Built on                  |                     |
| ------------------ | ---------- | ------------------------- | ------------------------- | ------------------- |
| `TextArea.Control` | `textarea` | `margo-text-area-control` | `TextArea.Control` of rib | the native textarea |

`TextArea.Control` takes:

| Prop        | Type                         | Required | Default        |                                                           |
| ----------- | ---------------------------- | -------- | -------------- | --------------------------------------------------------- |
| `rows`      | `number`                     |          | `4`            | the native `rows`: its height                             |
| `render`    | `ReactElement`               |          | `<textarea />` | the element to render in its place                        |
| `clickable` | `boolean`                    |          | `true`         | `false` makes it non-interactive and out of the tab order |
| `...rest`   | `ComponentProps<"textarea">` |          |                | spread on the native textarea                             |

## Data attributes

| Attribute           |                                             |
| ------------------- | ------------------------------------------- |
| `data-margo-active` | `active`, always set: `"true"` or `"false"` |

The textarea has `data-text-area-control`, from rib-ui.

## Behavior

- To switch the field off without the disabled look, set `clickable={false}` on `TextArea.Control`: it leaves the tab order too. On the root it only takes the pointer away from the box.
- The root is a box, not the textarea: `value`, `onChange` and the rest go on `TextArea.Control`.
- A click on the box focuses the textarea: rib-ui does it.
- Fixed height from `rows`: rib-ui's auto-grow (`field-sizing: content`) is switched off by `field-sizing: fixed`, and it can't be resized by hand.
- A full-width box with a `surface` background and muted `0.875rem` text.
- Active, or with the textarea focused, the border is primary. On hover, the border and the text are `on-main`, with a soft shadow below.
- Dimmed to 40% opacity and without pointer events when the textarea is disabled.
- Removed in 8.0: `as` (use `render`) and `TextArea.Text` (now `TextArea.Control`).

Class: `margo-text-area`.

Stylesheet: `margo-ui/text-area.css`, which brings `rib-ui/text-area.css`.

## Example

```tsx
<TextArea>
  <TextArea.Control placeholder="Message" value={message} onChange={(event) => setMessage(event.target.value)} />
</TextArea>
```
