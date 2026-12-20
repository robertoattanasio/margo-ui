import { Spinner } from "../../index.js";
import { Case } from "./case.js";
import { Section } from "./section.js";

export const SpinnerDemo = () => {
  return (
    <Section title="Spinner" description="A spinning loader, in the current text color.">
      <Case title="Color" description="It draws with currentColor: the color of its text, or of the text around it.">
        <Spinner label="Saving" />
        <Spinner label="Saving" style={{ color: "var(--margo-color-primary)" }} />
        <Spinner label="Saving" style={{ color: "var(--margo-color-muted)" }} />
      </Case>
      <Case title="Size" description="A 1rem square by default; a width and a height resize it.">
        <Spinner label="Saving" />
        <Spinner label="Saving" style={{ width: "1.5rem", height: "1.5rem" }} />
        <Spinner label="Saving" style={{ width: "2rem", height: "2rem" }} />
        <Spinner label="Saving" style={{ width: "3rem", height: "3rem" }} />
      </Case>
    </Section>
  );
};
