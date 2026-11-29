import type { ReactNode } from "react";
import type { ButtonProps as RibButtonProps } from "rib-ui";

export type ItemOwnProps = {
  active?: boolean;
};

export type ItemProps = RibButtonProps & ItemOwnProps;

export type ItemIconProps = {
  children?: ReactNode;
  className?: string;
};

export type ItemLabelProps = {
  children: ReactNode;
  className?: string;
};
