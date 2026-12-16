import type { ComponentProps } from "react";
import type { RibProps } from "rib-ui";

export type CodeOwnProps = {
  filled?: boolean;
};

export type CodeProps = ComponentProps<"code"> & Pick<RibProps, "render"> & CodeOwnProps;
