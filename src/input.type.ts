import type {
  InputControlProps as RibInputControlProps,
  InputIconProps as RibInputIconProps,
  InputProps as RibInputProps,
} from "rib-ui";

export type InputOwnProps = {
  active?: boolean;
};

export type InputProps = RibInputProps & InputOwnProps;

export type InputIconProps = RibInputIconProps;

export type InputControlProps = RibInputControlProps;
