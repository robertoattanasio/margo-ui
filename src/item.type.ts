import type { ComponentProps } from "react";
import type { ButtonIconProps as RibButtonIconProps, ButtonProps as RibButtonProps, RibProps } from "rib-ui";

export type ItemOwnProps = {
  active?: boolean;
};

export type ItemProps = RibButtonProps & ItemOwnProps;

export type ItemIconProps = RibButtonIconProps;

export type ItemLabelProps = ComponentProps<"span"> & Pick<RibProps, "render">;
