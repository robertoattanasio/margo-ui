import type { PressIconProps, PressLabelProps, PressProps } from "./press.type.js";

export type ButtonOwnProps = {
  active?: boolean;
};

export type ButtonProps = PressProps & ButtonOwnProps;

export type ButtonIconProps = PressIconProps;

export type ButtonLabelProps = PressLabelProps;
