import type { ComponentProps } from "react";
import type { RibProps } from "rib-ui";

export type LabelOwnProps = {
  disabled?: boolean;
  spaced?: boolean;
};

export type LabelProps = ComponentProps<"label"> & Pick<RibProps, "render"> & LabelOwnProps;
