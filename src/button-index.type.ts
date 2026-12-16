import type { ReactNode } from "react";
import type { ButtonProps as RibButtonProps } from "rib-ui";

export type ButtonIndexOwnProps = {
  active?: boolean;
};

export type ButtonIndexProps = RibButtonProps & ButtonIndexOwnProps;

export type ButtonIndexMarkerProps = {
  className?: string;
};

export type ButtonIndexLabelProps = {
  children: ReactNode;
  className?: string;
};
