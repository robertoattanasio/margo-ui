import type { ComponentProps } from "react";

import type { MargoProps } from "./base.type.js";

export type DialogProps = ComponentProps<"div"> & MargoProps;

export type DialogBodyProps = ComponentProps<"div"> & MargoProps;

export type DialogFooterProps = ComponentProps<"div"> & MargoProps;
