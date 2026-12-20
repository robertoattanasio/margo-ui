import { useState } from "react";

import { Chip } from "../../index.js";
import { Case } from "./case.js";
import { Narrow } from "./narrow.js";
import { Section } from "./section.js";

export const ChipDemo = () => {
  return (
    <Section title="Chip" description="A small rounded tag. Only a look: render a button to make it clickable.">
      <Case title="Static" description="A div: a tag that does nothing.">
        <Chip>react</Chip>
        <Chip>css</Chip>
      </Case>
      <Case title="As a filter" description="Rendered as buttons: click one, the active one swaps its colors.">
        <Filters />
      </Case>
      <Case title="Uppercase" description="The text forced to uppercase by the consumer: it must stay centered.">
        <Chip style={{ textTransform: "uppercase" }}>react</Chip>
        <Chip style={{ textTransform: "uppercase" }}>css</Chip>
        <Chip active style={{ textTransform: "uppercase" }}>
          active
        </Chip>
      </Case>
      <Case
        title="Long text"
        description="The text never wraps: the chip stays inside its container and the text ends with an ellipsis."
      >
        <Narrow>
          <Chip>a text much longer than the box that holds it</Chip>
        </Narrow>
      </Case>
    </Section>
  );
};

const Filters = () => {
  const [filter, setFilter] = useState("react");

  return (
    <>
      <Chip render={<button />} active={filter === "react"} onClick={() => setFilter("react")}>
        react
      </Chip>
      <Chip render={<button />} active={filter === "css"} onClick={() => setFilter("css")}>
        css
      </Chip>
    </>
  );
};
