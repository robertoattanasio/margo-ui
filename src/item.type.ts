import type { PressIconProps, PressLabelProps, PressProps } from "./press.type.js";

export type ItemOwnProps = {
  active?: boolean;
};

export type ItemProps = PressProps & ItemOwnProps;

export type ItemIconProps = PressIconProps;

export type ItemLabelProps = PressLabelProps;
