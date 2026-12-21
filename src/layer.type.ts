import type { Dialog as BaseDialog } from "@base-ui/react/dialog";
import type { ComponentProps, ReactNode } from "react";

import type { MargoProps } from "./base.type.js";
import type { ButtonProps } from "./button.type.js";

export type LayerProps = Omit<BaseDialog.Root.Props, "children"> & {
  children?: ReactNode;
};

export type LayerTriggerProps = ButtonProps & { handle?: BaseDialog.Handle<unknown>; payload?: unknown };

export type LayerContentProps = ComponentProps<"div">;

export type LayerPopupProps = ComponentProps<"div"> & MargoProps;

export type LayerCloseProps = ButtonProps;
