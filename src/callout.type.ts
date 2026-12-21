import type { ComponentProps } from "react";

import type { MargoProps } from "./base.type.js";

export type CalloutProps = ComponentProps<"aside"> & MargoProps;

export type CalloutTitleProps = ComponentProps<"span"> & MargoProps;
