import { Collapsible, Item } from "../../index.js";
import { Case } from "./case.js";
import { Section } from "./section.js";

export const CollapsibleDemo = () => {
  return (
    <Section title="Collapsible" description="A row that opens and closes the content below it.">
      <Case title="Alone" description="Click the row: the content slides open and the arrow turns.">
        <Collapsible style={{ width: "100%" }}>
          <Collapsible.Trigger>
            <Item.Label>Shipping</Item.Label>
            <Item.Icon />
          </Collapsible.Trigger>
          <Collapsible.Content>
            <p style={{ padding: "0.75rem" }}>
              Standard shipping takes three to five days. Orders placed before noon leave the warehouse the same day;
              the others leave the next morning. You get a tracking link by email as soon as the parcel is picked up,
              and a second message on the day of the delivery. If nobody is home the courier tries again the next
              working day, then leaves the parcel at the nearest pickup point, where it waits for ten days before it
              comes back to us. Express shipping takes one day and is free above a hundred euros. Islands and remote
              areas can take two days more.
            </p>
          </Collapsible.Content>
        </Collapsible>
      </Case>
      <Case title="Group" description="Joined in one box, with a line between the rows.">
        <Collapsible.Group style={{ width: "100%" }}>
          <Collapsible>
            <Collapsible.Trigger>
              <Item.Label>Shipping</Item.Label>
              <Item.Icon />
            </Collapsible.Trigger>
            <Collapsible.Content>
              <p style={{ padding: "0.75rem" }}>
                Standard shipping takes three to five days. Orders placed before noon leave the warehouse the same day;
                the others leave the next morning. You get a tracking link by email as soon as the parcel is picked up,
                and a second message on the day of the delivery. If nobody is home the courier tries again the next
                working day, then leaves the parcel at the nearest pickup point, where it waits for ten days before it
                comes back to us. Express shipping takes one day and is free above a hundred euros. Islands and remote
                areas can take two days more.
              </p>
            </Collapsible.Content>
          </Collapsible>
          <Collapsible defaultOpen>
            <Collapsible.Trigger>
              <Item.Label>Returns</Item.Label>
              <Item.Icon />
            </Collapsible.Trigger>
            <Collapsible.Content>
              <p style={{ padding: "0.75rem" }}>Send it back within thirty days.</p>
            </Collapsible.Content>
          </Collapsible>
        </Collapsible.Group>
      </Case>
      <Case
        title="States"
        description="Disabled is dimmed. Busy looks the same and keeps the focus, but does not open."
      >
        <div style={{ display: "flex", width: "100%", flexDirection: "column", gap: "0.5rem" }}>
          <Collapsible disabled>
            <Collapsible.Trigger>
              <Item.Label>Disabled</Item.Label>
              <Item.Icon />
            </Collapsible.Trigger>
            <Collapsible.Content>
              <p style={{ padding: "0.75rem" }}>Hidden.</p>
            </Collapsible.Content>
          </Collapsible>
          <Collapsible>
            <Collapsible.Trigger id="busy-collapsible" busy>
              <Item.Label>Busy</Item.Label>
              <Item.Icon />
            </Collapsible.Trigger>
            <Collapsible.Content>
              <p style={{ padding: "0.75rem" }}>Hidden.</p>
            </Collapsible.Content>
          </Collapsible>
        </div>
      </Case>
    </Section>
  );
};
