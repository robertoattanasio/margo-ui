import type { ReactNode } from "react";
import type { ButtonProps as RibButtonProps } from "rib-ui";

export type ButtonOwnProps = {
  active?: boolean;
};

export type ButtonProps = RibButtonProps & ButtonOwnProps;

export type ButtonIconProps = {
  children: ReactNode;
  className?: string;
};

export type ButtonLabelProps = {
  children: ReactNode;
  className?: string;
};
