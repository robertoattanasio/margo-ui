import type { ReactNode } from "react";

import { ButtonSquare, Menu, Tooltip } from "../../index.js";
import { Case } from "./case.js";
import { Section } from "./section.js";
import { Square } from "./square.js";

export const ButtonSquareDemo = () => {
  return (
    <Section title="ButtonSquare" description="A square button for an icon alone, with a ripple.">
      <Case title="Icon" description="The icon sits in the center of the square.">
        <ButtonSquare aria-label="Icon">
          <ButtonSquare.Icon>
            <Square />
          </ButtonSquare.Icon>
        </ButtonSquare>
      </Case>
      <Case title="Sizes" description="The default, 1.75rem; then size 2.125rem and 2.5rem. The icon stays 1rem.">
        <ButtonSquare aria-label="Default">
          <ButtonSquare.Icon>
            <Plus />
          </ButtonSquare.Icon>
        </ButtonSquare>
        <ButtonSquare aria-label="2.125rem" size="2.125rem">
          <ButtonSquare.Icon>
            <Plus />
          </ButtonSquare.Icon>
        </ButtonSquare>
        <ButtonSquare aria-label="2.5rem" size="2.5rem">
          <ButtonSquare.Icon>
            <Plus />
          </ButtonSquare.Icon>
        </ButtonSquare>
      </Case>
      <Case title="Icons" description="Stroked icons of different shapes, to see how each sits in the center.">
        <ButtonSquare aria-label="Add">
          <ButtonSquare.Icon>
            <Plus />
          </ButtonSquare.Icon>
        </ButtonSquare>
        <ButtonSquare aria-label="Close">
          <ButtonSquare.Icon>
            <Close />
          </ButtonSquare.Icon>
        </ButtonSquare>
        <ButtonSquare aria-label="Next">
          <ButtonSquare.Icon>
            <Arrow />
          </ButtonSquare.Icon>
        </ButtonSquare>
        <ButtonSquare aria-label="Search">
          <ButtonSquare.Icon>
            <Search />
          </ButtonSquare.Icon>
        </ButtonSquare>
        <ButtonSquare aria-label="Like">
          <ButtonSquare.Icon>
            <Heart />
          </ButtonSquare.Icon>
        </ButtonSquare>
        <ButtonSquare aria-label="Play">
          <ButtonSquare.Icon>
            <Play />
          </ButtonSquare.Icon>
        </ButtonSquare>
        <ButtonSquare aria-label="More">
          <ButtonSquare.Icon>
            <More />
          </ButtonSquare.Icon>
        </ButtonSquare>
      </Case>
      <Case
        title="States"
        description="Active has a primary border. Disabled is dimmed. Busy looks the same and keeps the focus, but ignores clicks."
      >
        <ButtonSquare aria-label="Active" active>
          <ButtonSquare.Icon>
            <Square />
          </ButtonSquare.Icon>
        </ButtonSquare>
        <ButtonSquare aria-label="Disabled" disabled>
          <ButtonSquare.Icon>
            <Square />
          </ButtonSquare.Icon>
        </ButtonSquare>
        <ButtonSquare aria-label="Busy" busy>
          <ButtonSquare.Icon>
            <Square />
          </ButtonSquare.Icon>
        </ButtonSquare>
      </Case>
      <Case title="Link" description="Rendered as a link, it stays a link and looks the same.">
        <ButtonSquare aria-label="Link" render={<a href="#button-square" />}>
          <ButtonSquare.Icon>
            <Square />
          </ButtonSquare.Icon>
        </ButtonSquare>
      </Case>
      <Case title="Tooltip" description="The tooltip names the icon on hover and on keyboard focus.">
        <Tooltip>
          <Tooltip.Trigger
            render={
              <ButtonSquare aria-label="Search">
                <ButtonSquare.Icon>
                  <Search />
                </ButtonSquare.Icon>
              </ButtonSquare>
            }
          />
          <Tooltip.Portal>
            <Tooltip.Positioner>
              <Tooltip.Popup>search</Tooltip.Popup>
            </Tooltip.Positioner>
          </Tooltip.Portal>
        </Tooltip>
      </Case>
      <Case title="Menu" description="The square is the trigger of the menu.">
        <Menu>
          <Menu.Trigger render={<ButtonSquare aria-label="More" />}>
            <ButtonSquare.Icon>
              <More />
            </ButtonSquare.Icon>
          </Menu.Trigger>
          <Menu.Portal>
            <Menu.Positioner>
              <Menu.Popup>
                <Menu.Item>Rename</Menu.Item>
                <Menu.Item>Duplicate</Menu.Item>
                <Menu.Separator />
                <Menu.Item>Delete</Menu.Item>
              </Menu.Popup>
            </Menu.Positioner>
          </Menu.Portal>
        </Menu>
      </Case>
      <Case title="Tooltip and Menu" description="The same square names itself on hover and opens a menu on press.">
        <Menu>
          <Tooltip>
            <Tooltip.Trigger render={<Menu.Trigger render={<ButtonSquare aria-label="Add" />} />}>
              <ButtonSquare.Icon>
                <Plus />
              </ButtonSquare.Icon>
            </Tooltip.Trigger>
            <Tooltip.Portal>
              <Tooltip.Positioner>
                <Tooltip.Popup>add</Tooltip.Popup>
              </Tooltip.Positioner>
            </Tooltip.Portal>
          </Tooltip>
          <Menu.Portal>
            <Menu.Positioner>
              <Menu.Popup>
                <Menu.Item>File</Menu.Item>
                <Menu.Item>Folder</Menu.Item>
              </Menu.Popup>
            </Menu.Positioner>
          </Menu.Portal>
        </Menu>
      </Case>
    </Section>
  );
};

const Stroke = ({ children }: { children: ReactNode }) => {
  return (
    <svg
      viewBox="0 0 16 16"
      width="16"
      height="16"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.5"
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      {children}
    </svg>
  );
};

const Plus = () => {
  return (
    <Stroke>
      <path d="M8 3v10M3 8h10" />
    </Stroke>
  );
};

const Close = () => {
  return (
    <Stroke>
      <path d="M4 4l8 8M12 4l-8 8" />
    </Stroke>
  );
};

const Arrow = () => {
  return (
    <Stroke>
      <path d="M3 8h10M9 4l4 4-4 4" />
    </Stroke>
  );
};

const Search = () => {
  return (
    <Stroke>
      <circle cx="7" cy="7" r="4" />
      <path d="M10 10l3 3" />
    </Stroke>
  );
};

const Heart = () => {
  return (
    <Stroke>
      <path d="M8 13s-5-3-5-6.5A2.5 2.5 0 0 1 8 5a2.5 2.5 0 0 1 5 1.5C13 10 8 13 8 13z" />
    </Stroke>
  );
};

const Play = () => {
  return (
    <Stroke>
      <path d="M5 3.5v9l7-4.5z" />
    </Stroke>
  );
};

const More = () => {
  return (
    <Stroke>
      <circle cx="3.5" cy="8" r="0.5" />
      <circle cx="8" cy="8" r="0.5" />
      <circle cx="12.5" cy="8" r="0.5" />
    </Stroke>
  );
};
