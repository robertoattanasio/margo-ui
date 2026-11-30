# Callout

A highlighted note, with an optional title.

```ts
Callout(props: CalloutProps): JSX.Element
```

| Prop      | Type              | Default   |                                    |
| --------- | ----------------- | --------- | ---------------------------------- |
| `render`    | `ReactElement`    |         | the element to render in its place, `render={<aside />}` by default |
| `...rest` | the props of the element |           | spread on the element              |

## Parts

| Part            | Element | Class                 |                       |
| --------------- | ------- | --------------------- | --------------------- |
| `Callout.Title` | `span`  | `margo-callout-title` | the title, `children` |

Class: `margo-callout`.

Stylesheet: `margo-ui/callout.css`, which brings the rib-ui CSS it builds on.

## Example

```tsx
<Callout>
  <Callout.Title>Note</Callout.Title>
  <p>Styles your classes always override.</p>
</Callout>
```
