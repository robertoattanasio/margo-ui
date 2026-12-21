import type { ComponentProps } from "react";

import type { MargoProps } from "./base.type.js";

export type LabelOwnProps = {
  disabled?: boolean;
  spaced?: boolean;
};

export type LabelProps = ComponentProps<"label"> & MargoProps & LabelOwnProps;
