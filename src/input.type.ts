import type { Input as BaseInput } from "@base-ui/react/input";
import type { ComponentProps } from "react";

import type { MargoBusyProps, MargoProps } from "./base.type.js";

export type InputOwnProps = {
  active?: boolean;
};

export type InputProps = ComponentProps<"div"> & MargoProps & InputOwnProps;

export type InputIconProps = ComponentProps<"span"> & MargoProps;

export type InputControlProps = BaseInput.Props & MargoBusyProps;
