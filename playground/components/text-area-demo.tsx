import { Label, TextArea } from "../../index.js";
import { Case } from "./case.js";
import { Section } from "./section.js";

export const TextAreaDemo = () => {
  return (
    <Section title="TextArea" description="A multi-line field with a fixed height. It fills its container.">
      <Case title="Rows" description="The height comes from rows: the default, and two rows.">
        <div style={{ width: "100%" }}>
          <Label spaced htmlFor="text-area-default">
            default
          </Label>
          <TextArea>
            <TextArea.Control id="text-area-default" placeholder="Message" />
          </TextArea>
        </div>
        <div style={{ width: "100%" }}>
          <Label spaced htmlFor="text-area-rows">
            two rows
          </Label>
          <TextArea>
            <TextArea.Control id="text-area-rows" placeholder="Message" rows={2} />
          </TextArea>
        </div>
      </Case>
      <Case title="States" description="Active has a primary border. Disabled is dimmed.">
        <div style={{ width: "100%" }}>
          <Label spaced htmlFor="text-area-active">
            active
          </Label>
          <TextArea active>
            <TextArea.Control id="text-area-active" placeholder="Active" />
          </TextArea>
        </div>
        <div style={{ width: "100%" }}>
          <Label spaced disabled htmlFor="text-area-disabled">
            disabled
          </Label>
          <TextArea>
            <TextArea.Control id="text-area-disabled" placeholder="Disabled" disabled />
          </TextArea>
        </div>
      </Case>
      <Case title="Busy" description="It looks the same and keeps the focus, but its value cannot change.">
        <TextArea>
          <TextArea.Control id="busy-text-area" aria-label="Busy" defaultValue="Busy" busy />
        </TextArea>
      </Case>
    </Section>
  );
};
