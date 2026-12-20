import { ButtonIndex } from "../../index.js";
import { Case } from "./case.js";
import { Section } from "./section.js";

export const ButtonIndexDemo = () => {
  return (
    <Section
      title="ButtonIndex"
      description="A text link for lists, with a short line that stretches on hover and focus."
    >
      <Case title="Marker position" description="The line sits where it is written: before or after the label.">
        <ButtonIndex render={<a href="#" />}>
          <ButtonIndex.Marker />
          <ButtonIndex.Label>marker first</ButtonIndex.Label>
        </ButtonIndex>
        <ButtonIndex render={<a href="#" />}>
          <ButtonIndex.Label>marker last</ButtonIndex.Label>
          <ButtonIndex.Marker />
        </ButtonIndex>
      </Case>
      <Case
        title="Uppercase"
        description="The label forced to uppercase by the consumer: it must stay centered on the line."
      >
        <ButtonIndex render={<a href="#" />}>
          <ButtonIndex.Marker />
          <ButtonIndex.Label style={{ textTransform: "uppercase" }}>marker first</ButtonIndex.Label>
        </ButtonIndex>
        <ButtonIndex render={<a href="#" />}>
          <ButtonIndex.Label style={{ textTransform: "uppercase" }}>marker last</ButtonIndex.Label>
          <ButtonIndex.Marker />
        </ButtonIndex>
      </Case>
      <Case title="States" description="Active keeps the line stretched. Disabled is dimmed.">
        <ButtonIndex active>
          <ButtonIndex.Marker />
          <ButtonIndex.Label>active</ButtonIndex.Label>
        </ButtonIndex>
        <ButtonIndex disabled>
          <ButtonIndex.Marker />
          <ButtonIndex.Label>disabled</ButtonIndex.Label>
        </ButtonIndex>
      </Case>
    </Section>
  );
};
