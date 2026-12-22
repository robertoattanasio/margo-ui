import { useState } from "react";

import { Button, Header, Item, Layer, Sheet } from "../../index.js";
import { Case } from "./case.js";
import { Section } from "./section.js";

export const SheetDemo = () => {
  return (
    <Section title="Sheet" description="A panel that slides in from an edge. It lives inside a Layer.">
      <Case title="Placement" description="The edge it slides from.">
        <Panel placement="left" />
        <Panel placement="right" />
        <Panel placement="top" />
        <Panel placement="bottom" />
      </Case>
    </Section>
  );
};

const Panel = ({ placement }: { placement: "top" | "right" | "bottom" | "left" }) => {
  const [open, setOpen] = useState(false);

  return (
    <>
      <Button onClick={() => setOpen(true)}>
        <Button.Label>{placement}</Button.Label>
      </Button>
      <Layer open={open} onOpenChange={setOpen}>
        <Layer.Portal>
          <Layer.Backdrop />
          <Layer.Viewport>
            <Sheet placement={placement}>
              <Header>
                <Header.Title>Menu</Header.Title>
              </Header>
              <Sheet.Body>
                <Item onClick={() => setOpen(false)}>
                  <Item.Label>Close</Item.Label>
                </Item>
              </Sheet.Body>
            </Sheet>
          </Layer.Viewport>
        </Layer.Portal>
      </Layer>
    </>
  );
};
