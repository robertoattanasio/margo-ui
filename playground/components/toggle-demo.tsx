import { Label, Toggle } from "../../index.js";
import { Case } from "./case.js";
import { Section } from "./section.js";

export const ToggleDemo = () => {
  return (
    <Section title="Toggle" description="A switch with a track and a knob.">
      <Case title="Values" description="Off, and on with a primary border and knob.">
        <Toggle aria-label="Off" />
        <Toggle aria-label="On" defaultChecked />
      </Case>
      <Case title="Disabled" description="Dimmed, in any value.">
        <Toggle aria-label="Disabled" disabled />
        <Toggle aria-label="Disabled on" disabled defaultChecked />
      </Case>
      <Case title="Busy" description="It looks the same and keeps the focus, but its value cannot change.">
        <Toggle id="busy-toggle" aria-label="Busy" busy defaultChecked />
      </Case>
      <Case
        title="With a label"
        description="A Label pointed at the toggle with htmlFor: a click on the text switches it."
      >
        <Label htmlFor="toggle-notifications">notifications</Label>
        <Toggle id="toggle-notifications" />
      </Case>
    </Section>
  );
};
