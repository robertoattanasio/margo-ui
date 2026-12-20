import { Blockquote } from "../../index.js";
import { Case } from "./case.js";
import { Section } from "./section.js";

export const BlockquoteDemo = () => {
  return (
    <Section title="Blockquote" description="A quotation block, with a line on the left.">
      <Case title="One paragraph" description="The usual case: a single quote.">
        <Blockquote>
          <p>Simplicity is prerequisite for reliability.</p>
        </Blockquote>
      </Case>
      <Case title="Several children" description="Children stack in a column; the line runs along all of them.">
        <Blockquote>
          <p>Simplicity is prerequisite for reliability.</p>
          <p>— Edsger W. Dijkstra</p>
        </Blockquote>
      </Case>
    </Section>
  );
};
