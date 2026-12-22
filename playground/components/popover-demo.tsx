import { useState } from "react";

import { Button, ButtonMenu, ButtonMicro, Popover } from "../../index.js";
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
      <Case
        title="Your own trigger"
        description="The trigger renders a ButtonMicro, and the panel stays inside the box next to it."
      >
        <Own />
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
      <Popover.Portal>
        <Popover.Positioner align={align}>
          <Popover.Popup>
            <ButtonMenu>
              <ButtonMenu.Label>Newest</ButtonMenu.Label>
            </ButtonMenu>
            <ButtonMenu>
              <ButtonMenu.Label>Oldest</ButtonMenu.Label>
            </ButtonMenu>
          </Popover.Popup>
        </Popover.Positioner>
      </Popover.Portal>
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
        <Popover.Portal>
          <Popover.Positioner align="start">
            <Popover.Popup>
              <Popover.Close>
                <Button.Label>close</Button.Label>
              </Popover.Close>
            </Popover.Popup>
          </Popover.Positioner>
        </Popover.Portal>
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
        <Popover.Portal>
          <Popover.Positioner align="start">
            <Popover.Popup>
              <ButtonMenu>
                <ButtonMenu.Label>Opened from elsewhere</ButtonMenu.Label>
              </ButtonMenu>
            </Popover.Popup>
          </Popover.Positioner>
        </Popover.Portal>
      </Popover>
    </>
  );
};

const Own = () => {
  const [container, setContainer] = useState<HTMLDivElement | null>(null);

  return (
    <div ref={setContainer}>
      <Popover>
        <Popover.Trigger render={<ButtonMicro />}>more</Popover.Trigger>
        <Popover.Portal container={container}>
          <Popover.Positioner align="start">
            <Popover.Popup>
              <ButtonMenu>
                <ButtonMenu.Label>Inside the box</ButtonMenu.Label>
              </ButtonMenu>
            </Popover.Popup>
          </Popover.Positioner>
        </Popover.Portal>
      </Popover>
    </div>
  );
};
