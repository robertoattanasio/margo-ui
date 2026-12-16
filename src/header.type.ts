import type { ComponentProps } from "react";
import type { RibProps } from "rib-ui";

export type HeaderProps = ComponentProps<"header"> & Pick<RibProps, "render">;

export type HeaderLeadingProps = ComponentProps<"span"> & Pick<RibProps, "render">;

export type HeaderTitleProps = ComponentProps<"span"> & Pick<RibProps, "render">;

export type HeaderTrailingProps = ComponentProps<"span"> & Pick<RibProps, "render">;
