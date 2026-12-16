import type { ComponentProps } from "react";
import type { RibProps } from "rib-ui";

export type CardProps = ComponentProps<"div"> & Pick<RibProps, "render">;
