import type { PressIconProps, PressProps } from "./press.type.js";

export type ButtonSquareOwnProps = {
  active?: boolean;
  size?: string;
};

export type ButtonSquareProps = PressProps & ButtonSquareOwnProps;

export type ButtonSquareIconProps = PressIconProps;
