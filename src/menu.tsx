import { Menu as BaseMenu } from "@base-ui/react/menu";

import { Button } from "./button.js";
import { joinState } from "./join.helper.js";
import type {
  MenuCheckboxItemProps,
  MenuItemProps,
  MenuLinkItemProps,
  MenuPopupProps,
  MenuPositionerProps,
  MenuProps,
  MenuRadioItemProps,
  MenuSeparatorProps,
  MenuSubmenuTriggerProps,
  MenuTriggerProps,
} from "./menu.type.js";

export const Menu = (props: MenuProps) => {
  return <BaseMenu.Root {...props} />;
};

Menu.Trigger = (props: MenuTriggerProps) => {
  return <BaseMenu.Trigger render={<Button />} {...props} />;
};

Menu.Portal = BaseMenu.Portal;

Menu.Backdrop = BaseMenu.Backdrop;

Menu.Positioner = ({ className, ...rest }: MenuPositionerProps) => {
  return (
    <BaseMenu.Positioner
      align="start"
      sideOffset={4}
      {...rest}
      className={joinState("margo-menu-positioner", className)}
    />
  );
};

Menu.Popup = ({ className, ...rest }: MenuPopupProps) => {
  return <BaseMenu.Popup {...rest} className={joinState("margo-menu", className)} />;
};

Menu.Item = ({ disabled = false, busy = false, className, ...rest }: MenuItemProps) => {
  return (
    <BaseMenu.Item
      {...rest}
      disabled={disabled || busy}
      aria-busy={busy || undefined}
      className={joinState("margo-button-menu margo-menu-item", className)}
    />
  );
};

Menu.Separator = ({ className, ...rest }: MenuSeparatorProps) => {
  return <BaseMenu.Separator {...rest} className={joinState("margo-menu-separator", className)} />;
};

Menu.Arrow = BaseMenu.Arrow;

Menu.Viewport = BaseMenu.Viewport;

Menu.LinkItem = ({ className, ...rest }: MenuLinkItemProps) => {
  return <BaseMenu.LinkItem {...rest} className={joinState("margo-button-menu margo-menu-item", className)} />;
};

Menu.Group = BaseMenu.Group;

Menu.GroupLabel = BaseMenu.GroupLabel;

Menu.CheckboxItem = ({ disabled = false, busy = false, className, ...rest }: MenuCheckboxItemProps) => {
  return (
    <BaseMenu.CheckboxItem
      {...rest}
      disabled={disabled || busy}
      aria-busy={busy || undefined}
      className={joinState("margo-button-menu margo-menu-item", className)}
    />
  );
};

Menu.CheckboxItemIndicator = BaseMenu.CheckboxItemIndicator;

Menu.RadioGroup = BaseMenu.RadioGroup;

Menu.RadioItem = ({ disabled = false, busy = false, className, ...rest }: MenuRadioItemProps) => {
  return (
    <BaseMenu.RadioItem
      {...rest}
      disabled={disabled || busy}
      aria-busy={busy || undefined}
      className={joinState("margo-button-menu margo-menu-item", className)}
    />
  );
};

Menu.RadioItemIndicator = BaseMenu.RadioItemIndicator;

Menu.SubmenuRoot = BaseMenu.SubmenuRoot;

Menu.SubmenuTrigger = ({ disabled = false, busy = false, className, ...rest }: MenuSubmenuTriggerProps) => {
  return (
    <BaseMenu.SubmenuTrigger
      {...rest}
      disabled={disabled || busy}
      aria-busy={busy || undefined}
      className={joinState("margo-button-menu margo-menu-item", className)}
    />
  );
};

Menu.FilterProvider = BaseMenu.FilterProvider;

Menu.Input = BaseMenu.Input;

Menu.List = BaseMenu.List;

Menu.Clear = BaseMenu.Clear;

Menu.Empty = BaseMenu.Empty;

Menu.createHandle = BaseMenu.createHandle;
