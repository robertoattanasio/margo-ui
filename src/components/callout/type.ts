import type { ComponentProps } from "react";
import type { RibProps } from "rib-ui";

export type CalloutProps = ComponentProps<"aside"> & Pick<RibProps, "render">;

export type CalloutTitleProps = ComponentProps<"span"> & Pick<RibProps, "render">;
