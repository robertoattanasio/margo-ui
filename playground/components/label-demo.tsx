import { Input, Label } from "../../index.js";
import { Case } from "./case.js";
import { Narrow } from "./narrow.js";
import { Section } from "./section.js";

export const LabelDemo = () => {
  return (
    <Section title="Label" description="A form label: small muted uppercase text.">
      <Case
        title="Plain and disabled"
        description="Disabled is only a look: the field it names is disabled on its own."
      >
        <Label>plain</Label>
        <Label disabled>disabled</Label>
      </Case>
      <Case
        title="Spaced, above a field"
        description="Spaced adds an indent that lines its text up with the text of the field below."
      >
        <div style={{ width: "100%" }}>
          <Label spaced htmlFor="label-email">
            email
          </Label>
          <Input>
            <Input.Control id="label-email" placeholder="name@example.com" />
          </Input>
        </div>
      </Case>
      <Case title="Long text" description="One line, ending with an ellipsis.">
        <Narrow>
          <Label>a text much longer than the box that holds it</Label>
        </Narrow>
      </Case>
    </Section>
  );
};
