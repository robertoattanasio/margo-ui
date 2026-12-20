import { Slider } from "../../index.js";
import { Case } from "./case.js";
import { Section } from "./section.js";

export const SliderDemo = () => {
  return (
    <Section
      title="Slider"
      description="A native range input, with the filled part of the track drawn. It fills its container."
    >
      <Case title="Enabled" description="Drag the thumb: the fill follows it.">
        <Slider min={0} max={10} defaultValue={4} aria-label="Volume" />
      </Case>
      <Case title="Disabled" description="Dimmed, it ignores the pointer.">
        <Slider min={0} max={10} defaultValue={4} aria-label="Disabled" disabled />
      </Case>
    </Section>
  );
};
