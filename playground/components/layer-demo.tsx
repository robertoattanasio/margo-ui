import { useState } from "react";

import { Button, Card, Layer } from "../../index.js";
import { Case } from "./case.js";
import { Section } from "./section.js";

export const LayerDemo = () => {
  return (
    <Section
      title="Layer"
      description="A full-screen modal with a backdrop. It holds a Dialog, a Sheet or anything else."
    >
      <Case
        title="Dismissible"
        description="Not controlled: the trigger opens it, Escape or a click on the backdrop closes it."
      >
        <Dismissible />
      </Case>
      <Case
        title="Not dismissible"
        description="Controlled: Escape and the backdrop do nothing, only the button inside closes it."
      >
        <Locked />
      </Case>
    </Section>
  );
};

const Dismissible = () => {
  return (
    <Layer>
      <Layer.Trigger id="layer-open">
        <Button.Label>open</Button.Label>
      </Layer.Trigger>
      <Layer.Portal>
        <Layer.Backdrop />
        <Layer.Viewport>
          <Layer.Popup render={<Card />}>Escape or the backdrop closes it.</Layer.Popup>
        </Layer.Viewport>
      </Layer.Portal>
    </Layer>
  );
};

const Locked = () => {
  const [open, setOpen] = useState(false);

  return (
    <Layer
      open={open}
      disablePointerDismissal
      onOpenChange={(nextOpen, eventDetails) => {
        if (eventDetails.reason !== "escape-key") setOpen(nextOpen);
      }}
    >
      <Layer.Trigger id="layer-locked">
        <Button.Label>open</Button.Label>
      </Layer.Trigger>
      <Layer.Portal>
        <Layer.Backdrop />
        <Layer.Viewport>
          <Layer.Popup render={<Card style={{ display: "flex", flexDirection: "column", gap: "1rem" }} />}>
            <p>Only this button closes it.</p>
            <Layer.Close>
              <Button.Label>close</Button.Label>
            </Layer.Close>
          </Layer.Popup>
        </Layer.Viewport>
      </Layer.Portal>
    </Layer>
  );
};
