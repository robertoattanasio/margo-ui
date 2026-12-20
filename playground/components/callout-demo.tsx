import { Callout } from "../../index.js";
import { Case } from "./case.js";
import { Section } from "./section.js";

export const CalloutDemo = () => {
  return (
    <Section title="Callout" description="A highlighted note, with an optional title.">
      <Case title="With a title" description="The title is small primary uppercase text above the content.">
        <Callout style={{ width: "100%" }}>
          <Callout.Title>Note</Callout.Title>
          <p>Styles your classes always override.</p>
        </Callout>
      </Case>
      <Case title="Without a title" description="Only the content.">
        <Callout style={{ width: "100%" }}>
          <p>Styles your classes always override.</p>
        </Callout>
      </Case>
    </Section>
  );
};
