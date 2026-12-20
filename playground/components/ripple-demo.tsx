import { Card, Ripple } from "../../index.js";
import { Case } from "./case.js";
import { Section } from "./section.js";

export const RippleDemo = () => {
  return (
    <Section
      title="Ripple"
      description="A decorator: a ripple from the point where the pointer is released. Button and Item already have it."
    >
      <Case title="On any element" description="Press and release anywhere on the card.">
        <Ripple>
          <Card style={{ padding: "2rem" }}>Press me</Card>
        </Ripple>
      </Case>
      <Case title="Disabled" description="No ripple.">
        <Ripple disabled>
          <Card style={{ padding: "2rem" }}>No ripple</Card>
        </Ripple>
      </Case>
    </Section>
  );
};
