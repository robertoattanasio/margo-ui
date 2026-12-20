import { Label, Select } from "../../index.js";
import { Case } from "./case.js";
import { Narrow } from "./narrow.js";
import { Section } from "./section.js";

export const SelectDemo = () => {
  return (
    <Section title="Select" description="A native select in a box, with an arrow. It fills its container.">
      <Case title="Placeholder and value" description="The placeholder is muted; a chosen option is not.">
        <div style={{ width: "100%" }}>
          <Label spaced htmlFor="select-placeholder">
            placeholder
          </Label>
          <Select>
            <Select.Control id="select-placeholder" defaultValue="">
              <option value="" disabled hidden>
                Choose a country
              </option>
              <option value="it">Italy</option>
              <option value="es">Spain</option>
            </Select.Control>
            <Select.Icon />
          </Select>
        </div>
        <div style={{ width: "100%" }}>
          <Label spaced htmlFor="select-value">
            value
          </Label>
          <Select>
            <Select.Control id="select-value" defaultValue="it">
              <option value="it">Italy</option>
              <option value="es">Spain</option>
            </Select.Control>
            <Select.Icon />
          </Select>
        </div>
      </Case>
      <Case title="States" description="Active has a primary border. Disabled is dimmed.">
        <div style={{ width: "100%" }}>
          <Label spaced htmlFor="select-active">
            active
          </Label>
          <Select active>
            <Select.Control id="select-active" defaultValue="it">
              <option value="it">Italy</option>
            </Select.Control>
            <Select.Icon />
          </Select>
        </div>
        <div style={{ width: "100%" }}>
          <Label spaced disabled htmlFor="select-disabled">
            disabled
          </Label>
          <Select>
            <Select.Control id="select-disabled" defaultValue="it" disabled>
              <option value="it">Italy</option>
            </Select.Control>
            <Select.Icon />
          </Select>
        </div>
      </Case>
      <Case title="Long option" description="The selected text ends with an ellipsis.">
        <Narrow>
          <Label spaced htmlFor="select-long">
            long option
          </Label>
          <Select>
            <Select.Control id="select-long" defaultValue="long">
              <option value="long">a text much longer than the box that holds it</option>
            </Select.Control>
            <Select.Icon />
          </Select>
        </Narrow>
      </Case>
    </Section>
  );
};
