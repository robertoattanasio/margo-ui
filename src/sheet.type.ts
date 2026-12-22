import type { Dialog as BaseDialog } from "@base-ui/react/dialog";
import type { ComponentProps } from "react";

import type { MargoProps } from "./base.type.js";

export type SheetPlacement = "top" | "right" | "bottom" | "left";

export type SheetOwnProps = {
  placement?: SheetPlacement;
};

export type SheetProps = BaseDialog.Popup.Props & SheetOwnProps;

export type SheetBodyProps = ComponentProps<"div"> & MargoProps;

export type SheetFooterProps = ComponentProps<"div"> & MargoProps;
