import type { Toggle } from "@base-ui/react/toggle";
import type { Toolbar } from "@base-ui/react/toolbar";
import type { ComponentProps } from "react";

import type { MargoBusyProps, MargoProps } from "./base.type.js";

export type ButtonGroupProps = Omit<Toolbar.Root.Props, "className" | "render" | "orientation"> &
  MargoProps & { className?: string };

export type ButtonGroupItemProps = ComponentProps<"button"> &
  MargoProps &
  MargoBusyProps & {
    pressed?: boolean;
    defaultPressed?: boolean;
    onPressedChange?: (pressed: boolean, eventDetails: Toggle.ChangeEventDetails) => void;
  };
