import { Table } from "../../index.js";
import { Case } from "./case.js";
import { Narrow } from "./narrow.js";
import { Section } from "./section.js";

export const TableDemo = () => {
  return (
    <Section title="Table" description="A table in a wrapper that scrolls sideways. It fills its container.">
      <Case
        title="Head and body"
        description="The head has a surface background; every row but the last has a border below."
      >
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
            <Table.Row>
              <Table.Cell>Grace</Table.Cell>
              <Table.Cell>Admiral</Table.Cell>
            </Table.Row>
          </Table.Body>
        </Table>
      </Case>
      <Case title="Long text" description="Cells never wrap: the wrapper scrolls sideways.">
        <Narrow>
          <Table>
            <Table.Body>
              <Table.Row>
                <Table.Cell>a text much longer than the box that holds it</Table.Cell>
                <Table.Cell>Engineer</Table.Cell>
              </Table.Row>
            </Table.Body>
          </Table>
        </Narrow>
      </Case>
    </Section>
  );
};
