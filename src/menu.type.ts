import type { Menu as BaseMenu } from "@base-ui/react/menu";
import type { ComponentProps, ReactNode } from "react";

import type { ButtonProps } from "./button.type.js";

export type MenuPlacement = "top" | "right" | "bottom" | "left";

export type MenuAlign = "start" | "center" | "end";

export type MenuProps = Omit<BaseMenu.Root.Props, "children"> & {
  children?: ReactNode;
};

export type MenuTriggerProps = ButtonProps & { handle?: BaseMenu.Handle<unknown>; payload?: unknown };

export type MenuContentOwnProps = {
  placement?: MenuPlacement;
  align?: MenuAlign;
};

export type MenuContentProps = ComponentProps<"div"> & MenuContentOwnProps;

export type MenuItemProps = ComponentProps<"div"> & { disabled?: boolean; closeOnClick?: boolean };

export type MenuSeparatorProps = ComponentProps<"div">;
