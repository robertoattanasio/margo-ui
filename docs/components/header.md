# Header

A row with a leading slot, a title and a trailing slot.

```ts
Header(props: HeaderProps): JSX.Element
```

| Prop      | Type              | Default    |                                    |
| --------- | ----------------- | ---------- | ---------------------------------- |
| `render`    | `ReactElement`    |         | the element to render in its place, `render={<header />}` by default |
| `...rest` | the props of the element |            | spread on the element              |

## Parts

| Part              | Element | Class                   |                                              |
| ----------------- | ------- | ----------------------- | -------------------------------------------- |
| `Header.Leading`  | `span`  | `margo-header-leading`  | before the title, such as a back button      |
| `Header.Title`    | `span`  | `margo-header-title`    | the title. Takes `id`, for `aria-labelledby` |
| `Header.Trailing` | `span`  | `margo-header-trailing` | after the title, such as a close button      |

## Data attributes

| Attribute                |               |
| ------------------------ | ------------- |
| `data-margo-header-slot` | on every part |

Class: `margo-header`.

Stylesheet: `margo-ui/header.css`, which brings the rib-ui CSS it builds on.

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
