import type { ComponentProps } from "react";
import type { RibProps } from "rib-ui";

export type SheetPlacement = "top" | "right" | "bottom" | "left";

export type SheetOwnProps = {
  placement?: SheetPlacement;
};

export type SheetProps = ComponentProps<"div"> & Pick<RibProps, "render"> & SheetOwnProps;

export type SheetBodyProps = ComponentProps<"div"> & Pick<RibProps, "render">;

export type SheetFooterProps = ComponentProps<"div"> & Pick<RibProps, "render">;
