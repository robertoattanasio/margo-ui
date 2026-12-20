import { Code } from "../../index.js";
import { Case } from "./case.js";
import { Section } from "./section.js";

export const CodeDemo = () => {
  return (
    <Section title="Code" description="Inline code.">
      <Case title="Plain and filled" description="Plain is muted monospace text. Filled adds padding and a background.">
        <Code>npm install margo-ui</Code>
        <Code filled>npm install margo-ui</Code>
      </Case>
      <Case title="Inside text" description="How it sits on the line of a paragraph.">
        <p>
          Run <Code filled>npm install margo-ui</Code> and import <Code>margo-ui/css</Code> once.
        </p>
      </Case>
    </Section>
  );
};
