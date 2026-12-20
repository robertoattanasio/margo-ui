import { Button, Header } from "../../index.js";
import { Case } from "./case.js";
import { Narrow } from "./narrow.js";
import { Section } from "./section.js";
import { Square } from "./square.js";

export const HeaderDemo = () => {
  return (
    <Section title="Header" description="A row with a leading slot, a title and a trailing slot.">
      <Case title="All the slots" description="The title takes the space left between leading and trailing.">
        <Header style={{ width: "100%" }}>
          <Header.Leading>
            <Square />
          </Header.Leading>
          <Header.Title>Filters</Header.Title>
          <Header.Trailing>
            <Close />
          </Header.Trailing>
        </Header>
      </Case>
      <Case title="Only a trailing slot" description="Without a title, the trailing slot still sits at the end.">
        <Header style={{ width: "100%" }}>
          <Header.Trailing>
            <Close />
          </Header.Trailing>
        </Header>
      </Case>
      <Case title="Long title" description="The title wraps and is cut after two lines; the slots never shrink.">
        <Narrow>
          <Header>
            <Header.Title>
              a text much longer than the box that holds it, and then some more to reach a third line
            </Header.Title>
            <Header.Trailing>
              <Close />
            </Header.Trailing>
          </Header>
        </Narrow>
      </Case>
    </Section>
  );
};

const Close = () => {
  return (
    <Button aria-label="Close">
      <Button.Icon>
        <Square />
      </Button.Icon>
    </Button>
  );
};
