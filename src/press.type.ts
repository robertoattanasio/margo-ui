import type { ComponentProps } from "react";

import type { MargoBusyProps, MargoProps } from "./base.type.js";

export type PressProps = ComponentProps<"button"> & MargoProps & MargoBusyProps;

export type PressIconProps = ComponentProps<"span"> & MargoProps;

export type PressLabelProps = ComponentProps<"span"> & MargoProps;
