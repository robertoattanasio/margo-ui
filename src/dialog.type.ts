import type { ComponentProps } from "react";
import type { RibProps } from "rib-ui";

export type DialogProps = ComponentProps<"div"> & Pick<RibProps, "render">;

export type DialogBodyProps = ComponentProps<"div"> & Pick<RibProps, "render">;

export type DialogFooterProps = ComponentProps<"div"> & Pick<RibProps, "render">;
