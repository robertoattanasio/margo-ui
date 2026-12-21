import { Item } from "../../index.js";
import { Case } from "./case.js";
import { Narrow } from "./narrow.js";
import { Section } from "./section.js";

export const ItemDemo = () => {
  return (
    <Section title="Item" description="A row of a list or a menu, with a ripple. It fills its container.">
      <Case
        title="States"
        description="Default, active with a primary border, disabled dimmed. Busy looks the same and keeps the focus, but ignores clicks."
      >
        <div style={{ display: "flex", width: "100%", flexDirection: "column", gap: "0.5rem" }}>
          <Item>
            <Item.Label>Settings</Item.Label>
            <Item.Icon />
          </Item>
          <Item active>
            <Item.Label>Active</Item.Label>
            <Item.Icon />
          </Item>
          <Item disabled>
            <Item.Label>Disabled</Item.Label>
          </Item>
          <Item busy>
            <Item.Label>Busy</Item.Label>
            <Item.Icon />
          </Item>
        </div>
      </Case>
      <Case title="Rendered as a link" description="With render, it is an anchor that looks the same.">
        <Item render={<a href="#" />}>
          <Item.Label>Profile</Item.Label>
          <Item.Icon />
        </Item>
      </Case>
      <Case title="Uppercase" description="The label forced to uppercase by the consumer: the text must stay centered.">
        <div style={{ display: "flex", width: "100%", flexDirection: "column", gap: "0.5rem" }}>
          <Item>
            <Item.Label style={{ textTransform: "uppercase" }}>Settings</Item.Label>
            <Item.Icon />
          </Item>
          <Item active>
            <Item.Label style={{ textTransform: "uppercase" }}>Active</Item.Label>
            <Item.Icon />
          </Item>
        </div>
      </Case>
      <Case title="Long text" description="The label ends with an ellipsis; the icon stays.">
        <Narrow>
          <Item>
            <Item.Label>a text much longer than the box that holds it</Item.Label>
            <Item.Icon />
          </Item>
        </Narrow>
      </Case>
    </Section>
  );
};
