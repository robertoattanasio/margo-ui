import type { ButtonProps as RibButtonProps } from "rib-ui";

export type ButtonMicroOwnProps = {
  active?: boolean;
};

export type ButtonMicroProps = RibButtonProps & ButtonMicroOwnProps;
