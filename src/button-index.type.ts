import type { ComponentProps } from "react";

import type { MargoProps } from "./base.type.js";
import type { PressProps } from "./press.type.js";

export type ButtonIndexOwnProps = {
  active?: boolean;
};

export type ButtonIndexProps = PressProps & ButtonIndexOwnProps;

export type ButtonIndexMarkerProps = ComponentProps<"span"> & MargoProps;

export type ButtonIndexLabelProps = ComponentProps<"span"> & MargoProps;
