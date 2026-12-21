import type { ComponentProps } from "react";

import type { MargoProps } from "./base.type.js";

export type HeaderProps = ComponentProps<"header"> & MargoProps;

export type HeaderLeadingProps = ComponentProps<"span"> & MargoProps;

export type HeaderTitleProps = ComponentProps<"span"> & MargoProps;

export type HeaderTrailingProps = ComponentProps<"span"> & MargoProps;
