import { ButtonMenu, Label, Select } from "../../index.js";
import { Case } from "./case.js";
import { Narrow } from "./narrow.js";
import { Section } from "./section.js";
import { Square } from "./square.js";

export const SelectDemo = () => {
  return (
    <Section
      title="Select"
      description="A select in a box, with an arrow and a list of options. It fills its container."
    >
      <Case title="Placeholder and value" description="The placeholder is muted; a chosen option is not.">
        <div style={{ width: "100%" }}>
          <Label spaced htmlFor="select-placeholder">
            placeholder
          </Label>
          <Select
            items={[
              { value: "it", label: "Italy" },
              { value: "es", label: "Spain" },
              { value: "fr", label: "France, busy" },
            ]}
          >
            <Select.Trigger id="select-placeholder">
              <Select.Value placeholder="Choose a country" />
              <Select.Icon />
            </Select.Trigger>
            <Select.Portal>
              <Select.Positioner>
                <Select.Popup>
                  <Select.List>
                    <Select.Item value="it">
                      <Select.ItemText>Italy</Select.ItemText>
                    </Select.Item>
                    <Select.Item value="es">
                      <Select.ItemText>Spain</Select.ItemText>
                    </Select.Item>
                    <Select.Item value="fr" busy>
                      <Select.ItemText>France, busy</Select.ItemText>
                    </Select.Item>
                  </Select.List>
                </Select.Popup>
              </Select.Positioner>
            </Select.Portal>
          </Select>
        </div>
        <div style={{ width: "100%" }}>
          <Label spaced htmlFor="select-value">
            value
          </Label>
          <Select
            defaultValue="it"
            items={[
              { value: "it", label: "Italy" },
              { value: "es", label: "Spain" },
            ]}
          >
            <Select.Trigger id="select-value">
              <Select.Value />
              <Select.Icon />
            </Select.Trigger>
            <Select.Portal>
              <Select.Positioner>
                <Select.Popup>
                  <Select.List>
                    <Select.Item value="it">
                      <Select.ItemText>Italy</Select.ItemText>
                    </Select.Item>
                    <Select.Item value="es">
                      <Select.ItemText>Spain</Select.ItemText>
                    </Select.Item>
                  </Select.List>
                </Select.Popup>
              </Select.Positioner>
            </Select.Portal>
          </Select>
        </div>
      </Case>
      <Case title="States" description="Active has a primary border. Disabled is dimmed.">
        <div style={{ width: "100%" }}>
          <Label spaced htmlFor="select-active">
            active
          </Label>
          <Select defaultValue="it" items={[{ value: "it", label: "Italy" }]}>
            <Select.Trigger id="select-active" active>
              <Select.Value />
              <Select.Icon />
            </Select.Trigger>
            <Select.Portal>
              <Select.Positioner>
                <Select.Popup>
                  <Select.List>
                    <Select.Item value="it">
                      <Select.ItemText>Italy</Select.ItemText>
                    </Select.Item>
                  </Select.List>
                </Select.Popup>
              </Select.Positioner>
            </Select.Portal>
          </Select>
        </div>
        <div style={{ width: "100%" }}>
          <Label spaced disabled htmlFor="select-disabled">
            disabled
          </Label>
          <Select defaultValue="it" disabled items={[{ value: "it", label: "Italy" }]}>
            <Select.Trigger id="select-disabled">
              <Select.Value />
              <Select.Icon />
            </Select.Trigger>
            <Select.Portal>
              <Select.Positioner>
                <Select.Popup>
                  <Select.List>
                    <Select.Item value="it">
                      <Select.ItemText>Italy</Select.ItemText>
                    </Select.Item>
                  </Select.List>
                </Select.Popup>
              </Select.Positioner>
            </Select.Portal>
          </Select>
        </div>
      </Case>
      <Case title="Long option" description="The selected text ends with an ellipsis.">
        <Narrow>
          <Label spaced htmlFor="select-long">
            long option
          </Label>
          <Select
            defaultValue="long"
            items={[{ value: "long", label: "a text much longer than the box that holds it" }]}
          >
            <Select.Trigger id="select-long">
              <Select.Value />
              <Select.Icon />
            </Select.Trigger>
            <Select.Portal>
              <Select.Positioner>
                <Select.Popup>
                  <Select.List>
                    <Select.Item value="long">
                      <Select.ItemText>a text much longer than the box that holds it</Select.ItemText>
                    </Select.Item>
                  </Select.List>
                </Select.Popup>
              </Select.Positioner>
            </Select.Portal>
          </Select>
        </Narrow>
      </Case>
      <Case
        title="Long options, with an icon"
        description="The list is as wide as the trigger: the text of an option ends with an ellipsis and the icon stays at the end of the row."
      >
        <Narrow>
          <Label spaced htmlFor="select-long-icon">
            long options
          </Label>
          <Select
            defaultValue="long"
            items={[
              { value: "long", label: "a text much longer than the box that holds it" },
              { value: "longer", label: "another text that does not fit in its row" },
              { value: "short", label: "short" },
            ]}
          >
            <Select.Trigger id="select-long-icon">
              <Select.Value />
              <Select.Icon />
            </Select.Trigger>
            <Select.Portal>
              <Select.Positioner>
                <Select.Popup>
                  <Select.List>
                    <Select.Item value="long">
                      <Select.ItemText>a text much longer than the box that holds it</Select.ItemText>
                      <ButtonMenu.Icon>
                        <Square />
                      </ButtonMenu.Icon>
                    </Select.Item>
                    <Select.Item value="longer">
                      <Select.ItemText>another text that does not fit in its row</Select.ItemText>
                      <ButtonMenu.Icon>
                        <Square />
                      </ButtonMenu.Icon>
                    </Select.Item>
                    <Select.Item value="short">
                      <Select.ItemText>short</Select.ItemText>
                      <ButtonMenu.Icon>
                        <Square />
                      </ButtonMenu.Icon>
                    </Select.Item>
                  </Select.List>
                </Select.Popup>
              </Select.Positioner>
            </Select.Portal>
          </Select>
        </Narrow>
      </Case>
      <Case title="Busy" description="It looks the same and keeps the focus, but its value cannot change.">
        <Select defaultValue="it" busy items={[{ value: "it", label: "Italy" }]}>
          <Select.Trigger id="busy-select" aria-label="Busy">
            <Select.Value />
            <Select.Icon />
          </Select.Trigger>
          <Select.Portal>
            <Select.Positioner>
              <Select.Popup>
                <Select.List>
                  <Select.Item value="it">
                    <Select.ItemText>Italy</Select.ItemText>
                  </Select.Item>
                </Select.List>
              </Select.Popup>
            </Select.Positioner>
          </Select.Portal>
        </Select>
      </Case>
    </Section>
  );
};
