import { ButtonMicro } from "../../index.js";
import { Case } from "./case.js";
import { Section } from "./section.js";

export const ButtonMicroDemo = () => {
  return (
    <Section title="ButtonMicro" description="A small, plain text button, underlined.">
      <Case title="States" description="Default is muted. Active is primary. Disabled is dimmed.">
        <ButtonMicro>copy</ButtonMicro>
        <ButtonMicro active>active</ButtonMicro>
        <ButtonMicro disabled>disabled</ButtonMicro>
      </Case>
    </Section>
  );
};
