import type { Dialog as BaseDialog } from "@base-ui/react/dialog";
import type { ComponentProps } from "react";

import type { MargoProps } from "./base.type.js";

export type DialogProps = BaseDialog.Popup.Props;

export type DialogBodyProps = ComponentProps<"div"> & MargoProps;

export type DialogFooterProps = ComponentProps<"div"> & MargoProps;
