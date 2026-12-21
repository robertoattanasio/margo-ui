import { Button, Menu } from "../../index.js";
import { Case } from "./case.js";
import { Section } from "./section.js";
import { Square } from "./square.js";

export const MenuDemo = () => {
  return (
    <Section title="Menu" description="A list of actions from a button. The arrows move between the items.">
      <Case title="Actions" description="Click the button: Enter runs an item, Escape closes the menu.">
        <Menu>
          <Menu.Trigger id="menu-trigger">
            <Button.Label>actions</Button.Label>
          </Menu.Trigger>
          <Menu.Content>
            <Menu.Item>Rename</Menu.Item>
            <Menu.Item>Duplicate</Menu.Item>
            <Menu.Item disabled>Move</Menu.Item>
            <Menu.Separator />
            <Menu.Item>Delete</Menu.Item>
          </Menu.Content>
        </Menu>
      </Case>
      <Case title="With icons" description="An icon before the text, with the gap of the item between them.">
        <Menu>
          <Menu.Trigger>
            <Button.Label>with icons</Button.Label>
          </Menu.Trigger>
          <Menu.Content align="end">
            <Menu.Item>
              <Square />
              Rename
            </Menu.Item>
            <Menu.Item>
              <Square />
              Duplicate
            </Menu.Item>
          </Menu.Content>
        </Menu>
      </Case>
    </Section>
  );
};
