import type { ReactNode } from "react";
import type { SelectControlProps as RibSelectControlProps, SelectProps as RibSelectProps } from "rib-ui";

export type SelectOwnProps = {
  active?: boolean;
};

export type SelectProps = RibSelectProps & SelectOwnProps;

export type SelectControlProps = RibSelectControlProps;

export type SelectIconProps = {
  children?: ReactNode;
  className?: string;
};
