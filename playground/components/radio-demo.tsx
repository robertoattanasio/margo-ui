import { Label, Radio } from "../../index.js";
import { Case } from "./case.js";
import { Section } from "./section.js";

export const RadioDemo = () => {
  return (
    <Section title="Radio" description="One choice in a group: the arrows move between the options.">
      <Case title="Group" description="One option at a time. Tab enters the group, the arrows change the choice.">
        <Radio.Group defaultValue="week" aria-label="Period">
          <Option id="radio-day" value="day" />
          <Option id="radio-week" value="week" />
          <Option id="radio-month" value="month" />
        </Radio.Group>
      </Case>
      <Case title="Disabled" description="Dimmed, in any value.">
        <Radio.Group defaultValue="on" disabled aria-label="Disabled" style={{ flexDirection: "row" }}>
          <Radio value="on" aria-label="On" />
          <Radio value="off" aria-label="Off" />
        </Radio.Group>
      </Case>
      <Case title="Busy" description="It looks the same and keeps the focus, but its value cannot change.">
        <Radio.Group defaultValue="on" busy aria-label="Busy" style={{ flexDirection: "row" }}>
          <Radio id="busy-radio-on" value="on" aria-label="On" />
          <Radio id="busy-radio-off" value="off" aria-label="Off" />
        </Radio.Group>
      </Case>
    </Section>
  );
};

const Option = ({ id, value }: { id: string; value: string }) => {
  return (
    <div style={{ display: "flex", alignItems: "center", gap: "0.5rem" }}>
      <Radio id={id} value={value} />
      <Label htmlFor={id}>{value}</Label>
    </div>
  );
};
