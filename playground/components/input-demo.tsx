import { Input, Label } from "../../index.js";
import { Case } from "./case.js";
import { Narrow } from "./narrow.js";
import { Section } from "./section.js";
import { Square } from "./square.js";

export const InputDemo = () => {
  return (
    <Section
      title="Input"
      description="A text field: a box holding an optional icon and a native input. It fills its container."
    >
      <Case title="Content" description="Plain, or with an icon before the text.">
        <div style={{ width: "100%" }}>
          <Label spaced htmlFor="input-plain">
            plain
          </Label>
          <Input>
            <Input.Control id="input-plain" placeholder="Plain" />
          </Input>
        </div>
        <div style={{ width: "100%" }}>
          <Label spaced htmlFor="input-search">
            with icon
          </Label>
          <Input>
            <Input.Icon style={{ translate: "-0.125rem 0" }}>
              <Square />
            </Input.Icon>
            <Input.Control id="input-search" type="search" placeholder="Search" />
          </Input>
        </div>
      </Case>
      <Case title="States" description="Active has a primary border, as when focused. Disabled is dimmed.">
        <div style={{ width: "100%" }}>
          <Label spaced htmlFor="input-active">
            active
          </Label>
          <Input active>
            <Input.Control id="input-active" placeholder="Active" />
          </Input>
        </div>
        <div style={{ width: "100%" }}>
          <Label spaced disabled htmlFor="input-disabled">
            disabled
          </Label>
          <Input>
            <Input.Control id="input-disabled" placeholder="Disabled" disabled />
          </Input>
        </div>
      </Case>
      <Case title="Long value" description="The text ends with an ellipsis.">
        <Narrow>
          <Label spaced htmlFor="input-long">
            long value
          </Label>
          <Input>
            <Input.Control id="input-long" defaultValue="a text much longer than the box that holds it" />
          </Input>
        </Narrow>
      </Case>
      <Case title="Busy" description="It looks the same and keeps the focus, but its value cannot change.">
        <Input>
          <Input.Control id="busy-input" aria-label="Busy" defaultValue="Busy" busy />
        </Input>
      </Case>
    </Section>
  );
};
