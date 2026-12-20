import type {
  ButtonIconProps as RibButtonIconProps,
  ButtonLabelProps as RibButtonLabelProps,
  ButtonProps as RibButtonProps,
} from "rib-ui";

export type ButtonOwnProps = {
  active?: boolean;
};

export type ButtonProps = RibButtonProps & ButtonOwnProps;

export type ButtonIconProps = RibButtonIconProps;

export type ButtonLabelProps = RibButtonLabelProps;
