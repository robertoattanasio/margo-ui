import { Accordion, Item } from "../../index.js";
import { Case } from "./case.js";
import { Section } from "./section.js";

export const AccordionDemo = () => {
  return (
    <Section title="Accordion" description="Rows joined in one box: one open at a time, or several.">
      <Case title="One at a time" description="Click a row: it opens and the other one closes.">
        <Accordion defaultValue={["shipping"]} style={{ width: "100%" }}>
          <Accordion.Item value="shipping">
            <Accordion.Header>
              <Accordion.Trigger id="accordion-shipping">
                <Item.Label>Shipping</Item.Label>
                <Item.Icon />
              </Accordion.Trigger>
            </Accordion.Header>
            <Accordion.Panel>
              <p style={{ padding: "0.75rem" }}>
                Standard shipping takes three to five days. Orders placed before noon leave the warehouse the same day;
                the others leave the next morning. You get a tracking link by email as soon as the parcel is picked up.
              </p>
            </Accordion.Panel>
          </Accordion.Item>
          <Accordion.Item value="returns">
            <Accordion.Header>
              <Accordion.Trigger id="accordion-returns">
                <Item.Label>Returns</Item.Label>
                <Item.Icon />
              </Accordion.Trigger>
            </Accordion.Header>
            <Accordion.Panel>
              <p style={{ padding: "0.75rem" }}>Send it back within thirty days.</p>
            </Accordion.Panel>
          </Accordion.Item>
          <Accordion.Item value="payments" disabled>
            <Accordion.Header>
              <Accordion.Trigger id="accordion-payments">
                <Item.Label>Payments</Item.Label>
                <Item.Icon />
              </Accordion.Trigger>
            </Accordion.Header>
            <Accordion.Panel>
              <p style={{ padding: "0.75rem" }}>Hidden.</p>
            </Accordion.Panel>
          </Accordion.Item>
        </Accordion>
      </Case>
      <Case title="Multiple" description="More rows stay open together.">
        <Accordion multiple defaultValue={["shipping"]} style={{ width: "100%" }}>
          <Accordion.Item value="shipping">
            <Accordion.Header>
              <Accordion.Trigger id="accordion-multiple-shipping">
                <Item.Label>Shipping</Item.Label>
                <Item.Icon />
              </Accordion.Trigger>
            </Accordion.Header>
            <Accordion.Panel>
              <p style={{ padding: "0.75rem" }}>Standard shipping takes three to five days.</p>
            </Accordion.Panel>
          </Accordion.Item>
          <Accordion.Item value="returns">
            <Accordion.Header>
              <Accordion.Trigger id="accordion-multiple-returns">
                <Item.Label>Returns</Item.Label>
                <Item.Icon />
              </Accordion.Trigger>
            </Accordion.Header>
            <Accordion.Panel>
              <p style={{ padding: "0.75rem" }}>Send it back within thirty days.</p>
            </Accordion.Panel>
          </Accordion.Item>
        </Accordion>
      </Case>
    </Section>
  );
};
