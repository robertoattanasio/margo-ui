# Table

A table in a horizontally scrolling wrapper, with parts for every element.

```ts
Table(props: TableProps): JSX.Element
```

| Prop      | Type                      | Required | Default     |                                    |
| --------- | ------------------------- | -------- | ----------- | ---------------------------------- |
| `render`  | `ReactElement`            |          | `<table />` | the element to render in its place |
| `...rest` | `ComponentProps<"table">` |          |             | spread on the table                |

## Parts

| Part             | Element | Class                   | Built on |                    |
| ---------------- | ------- | ----------------------- | -------- | ------------------ |
| `Table.Head`     | `thead` | `margo-table-head`      |          | the head           |
| `Table.Body`     | `tbody` | `margo-table-body`      |          | the body           |
| `Table.Row`      | `tr`    | `margo-table-row`       |          | a row              |
| `Table.HeadCell` | `th`    | `margo-table-head-cell` |          | a cell of the head |
| `Table.Cell`     | `td`    | `margo-table-cell`      |          | a cell of the body |

Every part takes:

| Prop      | Type                            | Required | Default         |                                    |
| --------- | ------------------------------- | -------- | --------------- | ---------------------------------- |
| `render`  | `ReactElement`                  |          | its own element | the element to render in its place |
| `...rest` | `ComponentProps` of its element |          |                 | spread on the element              |

## Behavior

- The table sits in a `div.margo-table-wrapper`, which has the border and the radius and scrolls sideways. `className` and the other props go to the table, not the wrapper.
- Full width, `0.75rem` text. The head has a `surface` background; every row but the last has a border below.
- Cells never wrap and are aligned to the top; head cells are medium weight.
- No client code: it works from Server Components.

Class: `margo-table`.

Stylesheet: `margo-ui/table.css`, which imports no other stylesheet.

## Example

```tsx
<Table>
  <Table.Head>
    <Table.Row>
      <Table.HeadCell>Name</Table.HeadCell>
      <Table.HeadCell>Role</Table.HeadCell>
    </Table.Row>
  </Table.Head>
  <Table.Body>
    <Table.Row>
      <Table.Cell>Ada</Table.Cell>
      <Table.Cell>Engineer</Table.Cell>
    </Table.Row>
  </Table.Body>
</Table>
```
