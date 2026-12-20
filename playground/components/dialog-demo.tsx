import { useState } from "react";

import { Button, Dialog, Header, Layer } from "../../index.js";
import { Case } from "./case.js";
import { Section } from "./section.js";

export const DialogDemo = () => {
  return (
    <Section title="Dialog" description="The box of a modal dialog, with a body and a footer. It lives inside a Layer.">
      <Case title="Confirm" description="Header, body and footer. Escape or a click on the backdrop closes it.">
        <Confirm />
      </Case>
    </Section>
  );
};

const Confirm = () => {
  const [open, setOpen] = useState(false);

  return (
    <>
      <Button onClick={() => setOpen(true)}>
        <Button.Label>open</Button.Label>
      </Button>
      <Layer open={open} onClose={() => setOpen(false)}>
        <Dialog role="document" aria-labelledby="dialog-title">
          <Header>
            <Header.Title id="dialog-title">Delete project</Header.Title>
          </Header>
          <Dialog.Body>This can&apos;t be undone.</Dialog.Body>
          <Dialog.Footer>
            <Button onClick={() => setOpen(false)}>
              <Button.Label>cancel</Button.Label>
            </Button>
            <Button active onClick={() => setOpen(false)}>
              <Button.Label>delete</Button.Label>
            </Button>
          </Dialog.Footer>
        </Dialog>
      </Layer>
    </>
  );
};
