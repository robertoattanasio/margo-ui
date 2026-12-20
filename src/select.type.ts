import type {
  SelectControlProps as RibSelectControlProps,
  SelectIconProps as RibSelectIconProps,
  SelectProps as RibSelectProps,
} from "rib-ui";

export type SelectOwnProps = {
  active?: boolean;
};

export type SelectProps = RibSelectProps & SelectOwnProps;

export type SelectControlProps = RibSelectControlProps;

export type SelectIconProps = RibSelectIconProps;
