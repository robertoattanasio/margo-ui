import { ProgressBar } from "../../index.js";
import { Case } from "./case.js";
import { Section } from "./section.js";

export const ProgressBarDemo = () => {
  return (
    <Section title="ProgressBar" description="A thin progress bar. It fills its container.">
      <Case title="Determinate" description="With a value: the fill is as wide as the value.">
        <ProgressBar value={68} aria-label="Upload" style={{ width: "100%" }} />
      </Case>
      <Case title="Indeterminate" description="Without a value: a fill crosses the bar without end.">
        <ProgressBar aria-label="Loading" style={{ width: "100%" }} />
      </Case>
    </Section>
  );
};
