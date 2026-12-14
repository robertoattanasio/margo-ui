# Callout

A highlighted note, with an optional title.

```ts
Callout(props: CalloutProps): JSX.Element
```

| Prop      | Type                      | Required | Default     |                                    |
| --------- | ------------------------- | -------- | ----------- | ---------------------------------- |
| `render`  | `ReactElement`            |          | `<aside />` | the element to render in its place |
| `...rest` | `ComponentProps<"aside">` |          |             | spread on the element              |

## Parts

| Part            | Element | Class                 |           |
| --------------- | ------- | --------------------- | --------- |
| `Callout.Title` | `span`  | `margo-callout-title` | the title |

`Callout.Title` takes the same props as the root, on a `span`:

| Prop      | Type                     | Required | Default    |                                    |
| --------- | ------------------------ | -------- | ---------- | ---------------------------------- |
| `render`  | `ReactElement`           |          | `<span />` | the element to render in its place |
| `...rest` | `ComponentProps<"span">` |          |            | spread on the element              |

## Behavior

- A `surface` background, a `border` token wide primary line on the left, the radius and a soft shadow, with a second shadow in dark mode.
- The title is a block of small primary uppercase text, spaced out.
- No client code: it works from Server Components.

Class: `margo-callout`.

Stylesheet: `margo-ui/callout.css`, which imports no other stylesheet.

## Example

```tsx
<Callout>
  <Callout.Title>Note</Callout.Title>
  <p>Styles your classes always override.</p>
</Callout>
```
