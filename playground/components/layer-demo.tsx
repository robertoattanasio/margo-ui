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
      <Case title="Dismissible" description="The default: Escape or a click on the backdrop closes it.">
        <Dismissible />
      </Case>
      <Case title="Not dismissible" description="Escape and the backdrop do nothing: only the button inside closes it.">
        <Locked />
      </Case>
    </Section>
  );
};

const Dismissible = () => {
  const [open, setOpen] = useState(false);

  return (
    <>
      <Button onClick={() => setOpen(true)}>
        <Button.Label>open</Button.Label>
      </Button>
      <Layer open={open} onClose={() => setOpen(false)}>
        <Card>Escape or the backdrop closes it.</Card>
      </Layer>
    </>
  );
};

const Locked = () => {
  const [open, setOpen] = useState(false);

  return (
    <>
      <Button onClick={() => setOpen(true)}>
        <Button.Label>open</Button.Label>
      </Button>
      <Layer open={open} onClose={() => setOpen(false)} dismissible={false}>
        <Card style={{ display: "flex", flexDirection: "column", gap: "1rem" }}>
          <p>Only this button closes it.</p>
          <Button onClick={() => setOpen(false)}>
            <Button.Label>close</Button.Label>
          </Button>
        </Card>
      </Layer>
    </>
  );
};
