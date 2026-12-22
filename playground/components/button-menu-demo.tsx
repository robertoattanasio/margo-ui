import { ButtonMenu } from "../../index.js";
import { Case } from "./case.js";
import { Narrow } from "./narrow.js";
import { Section } from "./section.js";
import { Square } from "./square.js";

export const ButtonMenuDemo = () => {
  return (
    <Section
      title="ButtonMenu"
      description="The row of a menu, a select or a popover: muted, with a surface on hover. It fills its container."
    >
      <Case title="Content" description="Icon and label sit in the order they are written, with the gap between them.">
        <div style={{ display: "flex", width: "100%", flexDirection: "column", gap: "0.25rem" }}>
          <ButtonMenu>
            <ButtonMenu.Label>label</ButtonMenu.Label>
          </ButtonMenu>
          <ButtonMenu>
            <ButtonMenu.Icon>
              <Square />
            </ButtonMenu.Icon>
            <ButtonMenu.Label>icon first</ButtonMenu.Label>
          </ButtonMenu>
          <ButtonMenu>
            <ButtonMenu.Label>icon last</ButtonMenu.Label>
            <ButtonMenu.Icon>
              <Square />
            </ButtonMenu.Icon>
          </ButtonMenu>
          <ButtonMenu aria-label="Icon only">
            <ButtonMenu.Icon>
              <Square />
            </ButtonMenu.Icon>
          </ButtonMenu>
        </div>
      </Case>
      <Case
        title="States"
        description="Default is muted, hover shows a surface. Active has primary text. Disabled is dimmed. Busy looks the same and keeps the focus, but ignores clicks. Rendered as a div it is only a look: it ignores the pointer and the keyboard."
      >
        <div style={{ display: "flex", width: "100%", flexDirection: "column", gap: "0.25rem" }}>
          <ButtonMenu active>
            <ButtonMenu.Label>active</ButtonMenu.Label>
          </ButtonMenu>
          <ButtonMenu disabled>
            <ButtonMenu.Label>disabled</ButtonMenu.Label>
          </ButtonMenu>
          <ButtonMenu busy>
            <ButtonMenu.Label>busy</ButtonMenu.Label>
          </ButtonMenu>
          <ButtonMenu busy active>
            <ButtonMenu.Label>busy active</ButtonMenu.Label>
          </ButtonMenu>
          <ButtonMenu busy disabled>
            <ButtonMenu.Label>busy disabled</ButtonMenu.Label>
          </ButtonMenu>
          <ButtonMenu render={<div />}>
            <ButtonMenu.Label>only a look</ButtonMenu.Label>
          </ButtonMenu>
        </div>
      </Case>
      <Case
        title="Rendered as a link"
        description="With render, it is an anchor that looks the same as the button. Busy, it keeps the focus and Enter does not follow it."
      >
        <div style={{ display: "flex", width: "100%", flexDirection: "column", gap: "0.25rem" }}>
          <ButtonMenu render={<a href="#button-menu" />}>
            <ButtonMenu.Label>link</ButtonMenu.Label>
          </ButtonMenu>
          <ButtonMenu busy render={<a href="#followed" />}>
            <ButtonMenu.Label>busy link</ButtonMenu.Label>
          </ButtonMenu>
        </div>
      </Case>
      <Case title="Uppercase" description="The label forced to uppercase by the consumer: the text must stay centered.">
        <div style={{ display: "flex", width: "100%", flexDirection: "column", gap: "0.25rem" }}>
          <ButtonMenu>
            <ButtonMenu.Label style={{ textTransform: "uppercase" }}>label</ButtonMenu.Label>
          </ButtonMenu>
          <ButtonMenu>
            <ButtonMenu.Icon>
              <Square />
            </ButtonMenu.Icon>
            <ButtonMenu.Label style={{ textTransform: "uppercase" }}>icon first</ButtonMenu.Label>
          </ButtonMenu>
          <ButtonMenu active>
            <ButtonMenu.Label style={{ textTransform: "uppercase" }}>active</ButtonMenu.Label>
          </ButtonMenu>
        </div>
      </Case>
      <Case
        title="Long text"
        description="The label never wraps: the row stays inside its container and the label ends with an ellipsis."
      >
        <Narrow>
          <ButtonMenu>
            <ButtonMenu.Label>a text much longer than the box that holds it</ButtonMenu.Label>
          </ButtonMenu>
        </Narrow>
      </Case>
    </Section>
  );
};
