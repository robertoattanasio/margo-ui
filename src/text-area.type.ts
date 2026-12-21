import type { ComponentProps } from "react";

import type { MargoBusyProps, MargoProps } from "./base.type.js";

export type TextAreaOwnProps = {
  active?: boolean;
};

export type TextAreaProps = ComponentProps<"div"> & MargoProps & TextAreaOwnProps;

export type TextAreaControlProps = ComponentProps<"textarea"> & MargoBusyProps;
