import { useState } from "react";

import { ButtonGroup } from "../../index.js";
import { Case } from "./case.js";
import { Narrow } from "./narrow.js";
import { Section } from "./section.js";
import { Square } from "./square.js";

export const ButtonGroupDemo = () => {
  return (
    <Section title="ButtonGroup" description="A row of joined buttons, one of them the current one.">
      <Case title="Icons" description="Click an item: the pressed one has a primary border.">
        <Align />
      </Case>
      <Case title="Not controlled" description="Without pressed, every item toggles on its own.">
        <ButtonGroup aria-label="Format">
          <ButtonGroup.Item id="group-free" defaultPressed>
            <span>bold</span>
          </ButtonGroup.Item>
          <ButtonGroup.Item>
            <span>italic</span>
          </ButtonGroup.Item>
        </ButtonGroup>
      </Case>
      <Case title="Text" description="Every item is as wide as the widest one.">
        <ButtonGroup aria-label="Period">
          <ButtonGroup.Item pressed>
            <span>day</span>
          </ButtonGroup.Item>
          <ButtonGroup.Item pressed={false}>
            <span>week</span>
          </ButtonGroup.Item>
          <ButtonGroup.Item pressed={false}>
            <span>month</span>
          </ButtonGroup.Item>
        </ButtonGroup>
      </Case>
      <Case title="Uppercase" description="The text forced to uppercase by the consumer: it must stay centered.">
        <ButtonGroup aria-label="Period uppercase">
          <ButtonGroup.Item pressed>
            <span style={{ textTransform: "uppercase" }}>day</span>
          </ButtonGroup.Item>
          <ButtonGroup.Item pressed={false}>
            <span style={{ textTransform: "uppercase" }}>week</span>
          </ButtonGroup.Item>
          <ButtonGroup.Item pressed={false}>
            <span style={{ textTransform: "uppercase" }}>month</span>
          </ButtonGroup.Item>
        </ButtonGroup>
      </Case>
      <Case title="Disabled" description="Disabled items are dimmed and ignore the pointer.">
        <ButtonGroup aria-label="Disabled">
          <ButtonGroup.Item pressed disabled>
            <span>on</span>
          </ButtonGroup.Item>
          <ButtonGroup.Item pressed={false} disabled>
            <span>off</span>
          </ButtonGroup.Item>
        </ButtonGroup>
      </Case>
      <Case
        title="Long text"
        description="The group never grows past its container: items shrink and their text ends with an ellipsis."
      >
        <Narrow>
          <ButtonGroup aria-label="Long">
            <ButtonGroup.Item pressed>
              <span>a text much longer than the box that holds it</span>
            </ButtonGroup.Item>
            <ButtonGroup.Item pressed={false}>
              <span>short</span>
            </ButtonGroup.Item>
          </ButtonGroup>
        </Narrow>
      </Case>
      <Case title="Busy" description="Busy items look the same and keep the focus, but ignore clicks.">
        <ButtonGroup aria-label="Busy">
          <ButtonGroup.Item id="busy-group-item" pressed busy>
            <span>on</span>
          </ButtonGroup.Item>
          <ButtonGroup.Item pressed={false} busy>
            <span>off</span>
          </ButtonGroup.Item>
        </ButtonGroup>
      </Case>
    </Section>
  );
};

const Align = () => {
  const [align, setAlign] = useState("left");

  return (
    <ButtonGroup aria-label="Align">
      <ButtonGroup.Item pressed={align === "left"} onClick={() => setAlign("left")} aria-label="Left">
        <Square />
      </ButtonGroup.Item>
      <ButtonGroup.Item pressed={align === "center"} onClick={() => setAlign("center")} aria-label="Center">
        <Square />
      </ButtonGroup.Item>
      <ButtonGroup.Item pressed={align === "right"} onClick={() => setAlign("right")} aria-label="Right">
        <Square />
      </ButtonGroup.Item>
    </ButtonGroup>
  );
};
