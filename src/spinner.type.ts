import type { ComponentProps } from "react";
import type { RibProps } from "rib-ui";

export type SpinnerOwnProps = {
  label?: string;
};

export type SpinnerProps = ComponentProps<"span"> & Pick<RibProps, "render"> & SpinnerOwnProps;
