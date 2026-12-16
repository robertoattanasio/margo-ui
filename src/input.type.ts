import type { ReactNode } from "react";
import type { InputControlProps as RibInputControlProps, InputProps as RibInputProps } from "rib-ui";

export type InputOwnProps = {
  active?: boolean;
};

export type InputProps = RibInputProps & InputOwnProps;

export type InputIconProps = {
  children?: ReactNode;
  className?: string;
};

export type InputControlProps = RibInputControlProps;
