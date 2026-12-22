import { Button, Tooltip } from "../../index.js";
import { Case } from "./case.js";
import { Section } from "./section.js";

export const TooltipDemo = () => {
  return (
    <Section
      title="Tooltip"
      description="A bubble next to its trigger, on hover after 400ms and at once on keyboard focus."
    >
      <Case title="Placement" description="The side of the trigger it shows on.">
        <Tip placement="top" />
        <Tip placement="right" />
        <Tip placement="bottom" />
        <Tip placement="left" />
      </Case>
      <Case
        title="Uppercase"
        description="The text forced to uppercase by the consumer: it must stay centered in the bubble."
      >
        <Tooltip>
          <Tooltip.Trigger
            render={
              <Button>
                <Button.Label>uppercase</Button.Label>
              </Button>
            }
          />
          <Tooltip.Portal>
            <Tooltip.Positioner>
              <Tooltip.Popup style={{ textTransform: "uppercase" }}>copy link</Tooltip.Popup>
            </Tooltip.Positioner>
          </Tooltip.Portal>
        </Tooltip>
      </Case>
      <Case title="Long text" description="One line, as long as the text: it never wraps.">
        <Tooltip>
          <Tooltip.Trigger
            render={
              <Button>
                <Button.Label>long</Button.Label>
              </Button>
            }
          />
          <Tooltip.Portal>
            <Tooltip.Positioner>
              <Tooltip.Popup>a text much longer than the box that holds it</Tooltip.Popup>
            </Tooltip.Positioner>
          </Tooltip.Portal>
        </Tooltip>
      </Case>
    </Section>
  );
};

const Tip = ({ placement }: { placement: "top" | "right" | "bottom" | "left" }) => {
  return (
    <Tooltip>
      <Tooltip.Trigger
        render={
          <Button>
            <Button.Label>{placement}</Button.Label>
          </Button>
        }
      />
      <Tooltip.Portal>
        <Tooltip.Positioner side={placement}>
          <Tooltip.Popup>copy link</Tooltip.Popup>
        </Tooltip.Positioner>
      </Tooltip.Portal>
    </Tooltip>
  );
};
