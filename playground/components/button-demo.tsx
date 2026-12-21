import { Button } from "../../index.js";
import { Case } from "./case.js";
import { Narrow } from "./narrow.js";
import { Section } from "./section.js";
import { Square } from "./square.js";

export const ButtonDemo = () => {
  return (
    <Section title="Button" description="A button with a ripple, and parts for an icon and a label.">
      <Case title="Content" description="Icon and label sit in the order they are written, with the gap between them.">
        <Button>
          <Button.Label>label</Button.Label>
        </Button>
        <Button>
          <Button.Icon>
            <Square />
          </Button.Icon>
          <Button.Label>icon first</Button.Label>
        </Button>
        <Button>
          <Button.Label>icon last</Button.Label>
          <Button.Icon>
            <Square />
          </Button.Icon>
        </Button>
        <Button aria-label="Icon only">
          <Button.Icon>
            <Square />
          </Button.Icon>
        </Button>
      </Case>
      <Case
        title="States"
        description="Active has a primary border. Disabled is dimmed. Busy looks the same and keeps the focus, but ignores clicks. Rendered as a div it is only a look: it ignores the pointer and the keyboard."
      >
        <Button active>
          <Button.Label>active</Button.Label>
        </Button>
        <Button disabled>
          <Button.Label>disabled</Button.Label>
        </Button>
        <Button busy onClick={() => document.body.setAttribute("data-busy-clicked", "")}>
          <Button.Label>busy</Button.Label>
        </Button>
        <Button busy active>
          <Button.Label>busy active</Button.Label>
        </Button>
        <Button busy disabled>
          <Button.Label>busy disabled</Button.Label>
        </Button>
        <Button render={<div />}>
          <Button.Label>only a look</Button.Label>
        </Button>
      </Case>
      <Case
        title="Rendered as a link"
        description="With render, it is an anchor that looks the same as the button. Busy, it keeps the focus and Enter does not follow it."
      >
        <Button
          id="button-link"
          render={<a href="#button" />}
          onClick={() =>
            document.body.setAttribute("data-link-clicked", `${document.body.getAttribute("data-link-clicked") ?? ""}x`)
          }
        >
          <Button.Label>link</Button.Label>
        </Button>
        <Button busy id="button-busy-link" render={<a href="#followed" />}>
          <Button.Label>busy link</Button.Label>
        </Button>
      </Case>
      <Case title="Uppercase" description="The label forced to uppercase by the consumer: the text must stay centered.">
        <Button>
          <Button.Label style={{ textTransform: "uppercase" }}>label</Button.Label>
        </Button>
        <Button>
          <Button.Icon>
            <Square />
          </Button.Icon>
          <Button.Label style={{ textTransform: "uppercase" }}>icon first</Button.Label>
        </Button>
        <Button active>
          <Button.Label style={{ textTransform: "uppercase" }}>active</Button.Label>
        </Button>
      </Case>
      <Case
        title="Long text"
        description="The label never wraps: the button stays inside its container and the label ends with an ellipsis."
      >
        <Narrow>
          <Button>
            <Button.Label>a text much longer than the box that holds it</Button.Label>
          </Button>
        </Narrow>
      </Case>
    </Section>
  );
};
