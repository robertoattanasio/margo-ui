import { Label, Select } from "../../index.js";
import { Case } from "./case.js";
import { Narrow } from "./narrow.js";
import { Section } from "./section.js";

export const SelectDemo = () => {
  return (
    <Section
      title="Select"
      description="A select in a box, with an arrow and a list of options. It fills its container."
    >
      <Case title="Placeholder and value" description="The placeholder is muted; a chosen option is not.">
        <div style={{ width: "100%" }}>
          <Label spaced htmlFor="select-placeholder">
            placeholder
          </Label>
          <Select
            items={[
              { value: "it", label: "Italy" },
              { value: "es", label: "Spain" },
            ]}
          >
            <Select.Control id="select-placeholder">
              <Select.Value placeholder="Choose a country" />
              <Select.Icon />
            </Select.Control>
            <Select.Content>
              <Select.Item value="it">Italy</Select.Item>
              <Select.Item value="es">Spain</Select.Item>
            </Select.Content>
          </Select>
        </div>
        <div style={{ width: "100%" }}>
          <Label spaced htmlFor="select-value">
            value
          </Label>
          <Select
            defaultValue="it"
            items={[
              { value: "it", label: "Italy" },
              { value: "es", label: "Spain" },
            ]}
          >
            <Select.Control id="select-value">
              <Select.Value />
              <Select.Icon />
            </Select.Control>
            <Select.Content>
              <Select.Item value="it">Italy</Select.Item>
              <Select.Item value="es">Spain</Select.Item>
            </Select.Content>
          </Select>
        </div>
      </Case>
      <Case title="States" description="Active has a primary border. Disabled is dimmed.">
        <div style={{ width: "100%" }}>
          <Label spaced htmlFor="select-active">
            active
          </Label>
          <Select defaultValue="it" items={[{ value: "it", label: "Italy" }]}>
            <Select.Control id="select-active" active>
              <Select.Value />
              <Select.Icon />
            </Select.Control>
            <Select.Content>
              <Select.Item value="it">Italy</Select.Item>
            </Select.Content>
          </Select>
        </div>
        <div style={{ width: "100%" }}>
          <Label spaced disabled htmlFor="select-disabled">
            disabled
          </Label>
          <Select defaultValue="it" disabled items={[{ value: "it", label: "Italy" }]}>
            <Select.Control id="select-disabled">
              <Select.Value />
              <Select.Icon />
            </Select.Control>
            <Select.Content>
              <Select.Item value="it">Italy</Select.Item>
            </Select.Content>
          </Select>
        </div>
      </Case>
      <Case title="Long option" description="The selected text ends with an ellipsis.">
        <Narrow>
          <Label spaced htmlFor="select-long">
            long option
          </Label>
          <Select
            defaultValue="long"
            items={[{ value: "long", label: "a text much longer than the box that holds it" }]}
          >
            <Select.Control id="select-long">
              <Select.Value />
              <Select.Icon />
            </Select.Control>
            <Select.Content>
              <Select.Item value="long">a text much longer than the box that holds it</Select.Item>
            </Select.Content>
          </Select>
        </Narrow>
      </Case>
      <Case title="Busy" description="It looks the same and keeps the focus, but its value cannot change.">
        <Select defaultValue="it" busy items={[{ value: "it", label: "Italy" }]}>
          <Select.Control id="busy-select" aria-label="Busy">
            <Select.Value />
            <Select.Icon />
          </Select.Control>
          <Select.Content>
            <Select.Item value="it">Italy</Select.Item>
          </Select.Content>
        </Select>
      </Case>
    </Section>
  );
};
