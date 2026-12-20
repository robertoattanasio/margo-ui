import type { ComponentProps } from "react";
import type { ButtonProps as RibButtonProps, RibProps } from "rib-ui";

export type ButtonIndexOwnProps = {
  active?: boolean;
};

export type ButtonIndexProps = RibButtonProps & ButtonIndexOwnProps;

export type ButtonIndexMarkerProps = ComponentProps<"span"> & Pick<RibProps, "render">;

export type ButtonIndexLabelProps = ComponentProps<"span"> & Pick<RibProps, "render">;
