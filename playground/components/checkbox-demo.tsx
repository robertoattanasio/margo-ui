import { Checkbox, Label } from "../../index.js";
import { Case } from "./case.js";
import { Section } from "./section.js";

export const CheckboxDemo = () => {
  return (
    <Section title="Checkbox" description="A checkbox with an indeterminate state.">
      <Case title="Values" description="Unchecked, checked with a tick, indeterminate with a bar.">
        <Checkbox aria-label="Unchecked" />
        <Checkbox aria-label="Checked" defaultChecked />
        <Checkbox aria-label="Indeterminate" indeterminate />
      </Case>
      <Case title="Disabled" description="Dimmed, in any value.">
        <Checkbox aria-label="Disabled" disabled />
        <Checkbox aria-label="Disabled checked" disabled defaultChecked />
      </Case>
      <Case title="Busy" description="It looks the same and keeps the focus, but its value cannot change.">
        <Checkbox id="busy-checkbox" aria-label="Busy" busy defaultChecked />
      </Case>
      <Case
        title="With a label"
        description="A Label pointed at the checkbox with htmlFor: a click on the text toggles it."
      >
        <Label htmlFor="checkbox-terms">accept the terms</Label>
        <Checkbox id="checkbox-terms" />
      </Case>
    </Section>
  );
};
