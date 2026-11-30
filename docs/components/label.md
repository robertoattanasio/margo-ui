# Label

A form label.

```ts
Label(props: LabelProps): JSX.Element
```

| Prop       | Type              | Default   |                                                     |
| ---------- | ----------------- | --------- | --------------------------------------------------- |
| `render`    | `ReactElement`    |         | the element to render in its place, `render={<label />}` by default |
| `disabled` | `boolean`         | `false`   | dims it                                             |
| `spaced`   | `boolean`         | `false`   | an indent and a bottom margin, to sit above a field |
| `...rest`  | the props of the element |           | spread on the element                               |

## Data attributes

| Attribute             |            |
| --------------------- | ---------- |
| `data-margo-disabled` | `disabled` |
| `data-margo-spaced`   | `spaced`   |

Class: `margo-label`.

Stylesheet: `margo-ui/label.css`, which brings the rib-ui CSS it builds on.

## Example

```tsx
<Label spaced htmlFor="email">
  email
</Label>
<Input>
  <Input.Control id="email" />
</Input>
```
