import type { ComponentProps } from "react";

import type { MargoBusyProps, MargoProps } from "./base.type.js";

export type ButtonGroupProps = ComponentProps<"div"> & MargoProps;

export type ButtonGroupItemProps = ComponentProps<"button"> & MargoProps & MargoBusyProps & { pressed?: boolean };
