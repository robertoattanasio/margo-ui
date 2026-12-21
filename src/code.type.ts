import type { ComponentProps } from "react";

import type { MargoProps } from "./base.type.js";

export type CodeOwnProps = {
  filled?: boolean;
};

export type CodeProps = ComponentProps<"code"> & MargoProps & CodeOwnProps;
