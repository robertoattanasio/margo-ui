import { Card } from "../../index.js";
import { Case } from "./case.js";
import { Section } from "./section.js";

export const CardDemo = () => {
  return (
    <Section title="Card" description="A surface with a border, a radius and padding.">
      <Case title="Plain" description="A box for any content.">
        <Card>A card</Card>
      </Case>
      <Case
        title="Rendered as a link"
        description="Focus it with Tab: the border turns primary and an outline appears."
      >
        <Card render={<a href="#" />}>A card that is a link</Card>
      </Case>
    </Section>
  );
};
