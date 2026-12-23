# Header

A row with a leading slot, a title and a trailing slot.

```ts
Header(props: HeaderProps): JSX.Element
```

| Prop      | Type                       | Required | Default      |                                    |
| --------- | -------------------------- | -------- | ------------ | ---------------------------------- |
| `render`  | `ReactElement`             |          | `<header />` | the element to render in its place |
| `...rest` | `ComponentProps<"header">` |          |              | spread on the element              |

## Parts

| Part              | Element | Class                   |                                         |
| ----------------- | ------- | ----------------------- | --------------------------------------- |
| `Header.Leading`  | `span`  | `margo-header-leading`  | before the title, such as a back button |
| `Header.Title`    | `span`  | `margo-header-title`    | the title                               |
| `Header.Trailing` | `span`  | `margo-header-trailing` | after the title, such as a close button |

Every part takes:

| Prop      | Type                     | Required | Default    |                                    |
| --------- | ------------------------ | -------- | ---------- | ---------------------------------- |
| `render`  | `ReactElement`           |          | `<span />` | the element to render in its place |
| `...rest` | `ComponentProps<"span">` |          |            | spread on the element              |

Give the title an `id` to name a dialog with `aria-labelledby`.

## Data attributes

| Attribute                |                         |
| ------------------------ | ----------------------- |
| `data-margo-header-slot` | `"true"`, on every part |

## Behavior

- A full-width row with `1rem 1.25rem` of padding and `0.75rem` between the parts.
- The title takes the space left, `1.125rem` and semibold in `on-main`, cut after two lines.
- Leading and trailing never shrink. The trailing slot sits at the end of the row when it comes after the title or alone; right after the leading slot, it stays next to it.
- No client code: it works from Server Components.

Class: `margo-header`.

Stylesheet: `margo-ui/header.css`, which imports no other stylesheet.

## Example

```tsx
<Header>
  <Header.Title>Filters</Header.Title>
  <Header.Trailing>
    <Button aria-label="Close" onClick={close}>
      <Button.Icon>
        <MdClose />
      </Button.Icon>
    </Button>
  </Header.Trailing>
</Header>
```
