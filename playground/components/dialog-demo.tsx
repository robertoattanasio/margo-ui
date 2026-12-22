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
  return (
    <Layer>
      <Layer.Trigger id="dialog-open">
        <Button.Label>open</Button.Label>
      </Layer.Trigger>
      <Layer.Portal>
        <Layer.Backdrop />
        <Layer.Viewport>
          <Dialog aria-labelledby="dialog-title">
            <Header>
              <Header.Title id="dialog-title">Delete project</Header.Title>
            </Header>
            <Dialog.Body>This can&apos;t be undone.</Dialog.Body>
            <Dialog.Footer>
              <Layer.Close>
                <Button.Label>cancel</Button.Label>
              </Layer.Close>
              <Layer.Close active>
                <Button.Label>delete</Button.Label>
              </Layer.Close>
            </Dialog.Footer>
          </Dialog>
        </Layer.Viewport>
      </Layer.Portal>
    </Layer>
  );
};
