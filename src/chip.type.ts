import type { ComponentProps } from "react";

import type { MargoProps } from "./base.type.js";

export type ChipOwnProps = {
  active?: boolean;
};

export type ChipProps = ComponentProps<"div"> & MargoProps & ChipOwnProps;
