import type { Menu as BaseMenu } from "@base-ui/react/menu";
import type { ComponentProps } from "react";

import type { ButtonProps } from "./button.type.js";

export type MenuPlacement = "top" | "right" | "bottom" | "left";

export type MenuAlign = "start" | "center" | "end";

export type MenuProps = BaseMenu.Root.Props;

export type MenuHandle = BaseMenu.Handle<unknown>;

export type MenuTriggerProps = Omit<ButtonProps, "render"> & { handle?: MenuHandle; payload?: unknown };

export type MenuContentOwnProps = {
  placement?: MenuPlacement;
  align?: MenuAlign;
};

export type MenuContentProps = ComponentProps<"div"> & MenuContentOwnProps;

export type MenuItemProps = ComponentProps<"div"> & { disabled?: boolean; closeOnClick?: boolean };

export type MenuSeparatorProps = ComponentProps<"div">;
