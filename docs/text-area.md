# TextArea

A multi-line field: a box holding a `<textarea>`. The textarea goes through Base UI's `Field.Control`.

```ts
TextArea(props: TextAreaProps): JSX.Element
```

| Prop      | Type                    | Required | Default   |                                         |
| --------- | ----------------------- | -------- | --------- | --------------------------------------- |
| `render`  | `ReactElement`          |          | `<div />` | the element to render in its place      |
| `active`  | `boolean`               |          | `false`   | a highlighted state: a `primary` border |
| `...rest` | `ComponentProps<"div">` |          |           | spread on the box                       |

## Parts

| Part               | Element    | Class                     | Built on                   |              |
| ------------------ | ---------- | ------------------------- | -------------------------- | ------------ |
| `TextArea.Control` | `textarea` | `margo-text-area-control` | `Field.Control` of Base UI | the textarea |

`TextArea.Control` takes:

| Prop       | Type                         | Required | Default |                                                                               |
| ---------- | ---------------------------- | -------- | ------- | ----------------------------------------------------------------------------- |
| `rows`     | `number`                     |          | `4`     | the native `rows`: its height                                                 |
| `disabled` | `boolean`                    |          | `false` | native `disabled`: the whole box is dimmed and not interactive                |
| `busy`     | `boolean`                    |          | `false` | looks the same and keeps the focus, but its text can't change                 |
| `readOnly` | `boolean`                    |          | `false` | native `readOnly`; `busy` sets it too                                         |
| `...rest`  | `ComponentProps<"textarea">` |          |         | spread on the textarea: `value`, `onChange`, `placeholder`, `id` and the rest |

## Data attributes

| Attribute           |                                             |
| ------------------- | ------------------------------------------- |
| `data-margo-active` | `active`, always set: `"true"` or `"false"` |

It is on the box. `disabled` is read from `textarea:disabled` inside it, `busy` from `textarea[aria-busy="true"]`.

## Behavior

- The root is a box, not the textarea: `value`, `onChange`, `disabled`, `busy` and the rest go on `TextArea.Control`.
- Controlled or not controlled like a native textarea.
- The textarea fills the whole box, padding included: a click anywhere in the box focuses it.
- Its height comes from `rows` and stays fixed: it doesn't grow with its text, `field-sizing: fixed`, and can't be resized by hand. To let it grow, set `field-sizing: content` on `margo-text-area-control` from the project.
- `busy` leaves the textarea in the tab order, with its text still selectable, and takes away the pointer and every change. It sets `aria-busy="true"` next to the native `readOnly`.
- A full-width box with a `surface` background, a transparent `border` token wide border and `0.875rem` text. The text is `on-main`, the placeholder muted, with `0.5rem 0.75rem` of padding.
- Active, a `primary` border. On hover, an `on-main` border and a soft shadow below. With the textarea focused, a `1px` `on-main` outline around the box: on a text field the browser shows it after a click too.
- Dimmed to 40% opacity and without pointer events when the textarea is disabled.
- No client code of its own.

Class: `margo-text-area`.

Stylesheet: `margo-ui/text-area.css`, which imports no other stylesheet.

## Example

```tsx
<TextArea>
  <TextArea.Control placeholder="Message" value={message} onChange={(event) => setMessage(event.target.value)} />
</TextArea>
```
