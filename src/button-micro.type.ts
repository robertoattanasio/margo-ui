import type { PressProps } from "./press.type.js";

export type ButtonMicroOwnProps = {
  active?: boolean;
};

export type ButtonMicroProps = PressProps & ButtonMicroOwnProps;
