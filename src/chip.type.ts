import type { ComponentProps } from "react";
import type { RibProps } from "rib-ui";

export type ChipOwnProps = {
  active?: boolean;
};

export type ChipProps = ComponentProps<"div"> & Pick<RibProps, "render"> & ChipOwnProps;
