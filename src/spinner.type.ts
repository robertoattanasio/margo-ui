import type { ComponentProps } from "react";

import type { MargoProps } from "./base.type.js";

export type SpinnerOwnProps = {
  label?: string;
};

export type SpinnerProps = ComponentProps<"span"> & MargoProps & SpinnerOwnProps;
