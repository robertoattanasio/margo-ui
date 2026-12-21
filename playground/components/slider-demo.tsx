import { Slider } from "../../index.js";
import { Case } from "./case.js";
import { Section } from "./section.js";

export const SliderDemo = () => {
  return (
    <Section
      title="Slider"
      description="A range slider, with the filled part of the track drawn. It fills its container."
    >
      <Case title="Enabled" description="Drag the thumb: the fill follows it.">
        <Slider min={0} max={10} defaultValue={4} aria-label="Volume" />
      </Case>
      <Case title="Disabled" description="Dimmed, it ignores the pointer.">
        <Slider min={0} max={10} defaultValue={4} aria-label="Disabled" disabled />
      </Case>
      <Case title="Busy" description="It looks the same and keeps the focus, but its value cannot change.">
        <Slider min={0} max={10} defaultValue={4} aria-label="Busy" busy />
      </Case>
    </Section>
  );
};
