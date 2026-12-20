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
    </Section>
  );
};

const Menu = ({ align }: { align: "start" | "center" | "end" }) => {
  const [open, setOpen] = useState(false);

  return (
    <Popover.Anchor>
      <Popover.Trigger expanded={open} onClick={() => setOpen(!open)}>
        <Button.Label>{align}</Button.Label>
      </Popover.Trigger>
      <Popover open={open} onClose={() => setOpen(false)} align={align}>
        <Popover.Content>
          <Item>
            <Item.Label>Newest</Item.Label>
          </Item>
          <Item>
            <Item.Label>Oldest</Item.Label>
          </Item>
        </Popover.Content>
      </Popover>
    </Popover.Anchor>
  );
};
