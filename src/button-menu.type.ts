import type { PressIconProps, PressLabelProps, PressProps } from "./press.type.js";

export type ButtonMenuOwnProps = {
  active?: boolean;
};

export type ButtonMenuProps = PressProps & ButtonMenuOwnProps;

export type ButtonMenuIconProps = PressIconProps;

export type ButtonMenuLabelProps = PressLabelProps;
