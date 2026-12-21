import { useState } from "react";

import { Button, Item, Popover } from "../../index.js";
import { Case } from "./case.js";
import { Section } from "./section.js";

export const PopoverDemo = () => {
  return (
    <Section title="Popover" description="A floating panel next to its trigger. A click outside or Escape closes it.">
      <Case title="Alignment" description="Below the trigger, aligned to its start, center or end.">
        <Menu align="start" />
        <Menu align="center" />
        <Menu align="end" />
      </Case>
      <Case title="Controlled" description="The state lives outside: another button opens it too.">
        <Controlled />
      </Case>
      <Case title="Handle" description="The trigger is written outside the popover: a handle ties the two.">
        <Detached />
      </Case>
    </Section>
  );
};

const Menu = ({ align }: { align: "start" | "center" | "end" }) => {
  return (
    <Popover>
      <Popover.Trigger>
        <Button.Label>{align}</Button.Label>
      </Popover.Trigger>
      <Popover.Content align={align}>
        <Item>
          <Item.Label>Newest</Item.Label>
        </Item>
        <Item>
          <Item.Label>Oldest</Item.Label>
        </Item>
      </Popover.Content>
    </Popover>
  );
};

const Controlled = () => {
  const [open, setOpen] = useState(false);

  return (
    <>
      <Popover open={open} onOpenChange={setOpen}>
        <Popover.Trigger id="popover-controlled">
          <Button.Label>filters</Button.Label>
        </Popover.Trigger>
        <Popover.Content align="start">
          <Popover.Close>
            <Button.Label>close</Button.Label>
          </Popover.Close>
        </Popover.Content>
      </Popover>
      <Button id="popover-outside" onClick={() => setOpen(true)}>
        <Button.Label>open from outside</Button.Label>
      </Button>
    </>
  );
};

const Detached = () => {
  const [handle] = useState(() => Popover.createHandle());

  return (
    <>
      <Popover.Trigger id="popover-detached" handle={handle}>
        <Button.Label>detached</Button.Label>
      </Popover.Trigger>
      <Popover handle={handle}>
        <Popover.Content align="start">
          <Item>
            <Item.Label>Opened from elsewhere</Item.Label>
          </Item>
        </Popover.Content>
      </Popover>
    </>
  );
};
