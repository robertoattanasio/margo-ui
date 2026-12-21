import type { Dialog as BaseDialog } from "@base-ui/react/dialog";
import type { ComponentProps } from "react";

import type { MargoProps } from "./base.type.js";
import type { ButtonProps } from "./button.type.js";

export type LayerProps = BaseDialog.Root.Props;

export type LayerHandle = BaseDialog.Handle<unknown>;

export type LayerTriggerProps = Omit<ButtonProps, "render"> & { handle?: LayerHandle; payload?: unknown };

export type LayerContentProps = ComponentProps<"div">;

export type LayerPopupProps = ComponentProps<"div"> & MargoProps;

export type LayerCloseProps = Omit<ButtonProps, "render">;
