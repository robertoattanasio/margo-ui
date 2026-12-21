import { Menu as BaseMenu } from "@base-ui/react/menu";

import { Button } from "./button.js";
import { join } from "./join.helper.js";
import type { MenuContentProps, MenuItemProps, MenuProps, MenuSeparatorProps, MenuTriggerProps } from "./menu.type.js";

export const Menu = (props: MenuProps) => {
  return <BaseMenu.Root {...props} />;
};

Menu.Trigger = ({ handle, payload, ...rest }: MenuTriggerProps) => {
  return <BaseMenu.Trigger handle={handle} payload={payload} render={<Button {...rest} />} />;
};

Menu.createHandle = BaseMenu.createHandle;

Menu.Content = ({ placement = "bottom", align = "start", className, ...rest }: MenuContentProps) => {
  return (
    <BaseMenu.Portal>
      <BaseMenu.Positioner side={placement} align={align} sideOffset={4} className="margo-menu-positioner">
        <BaseMenu.Popup {...rest} className={join("margo-menu", className)} />
      </BaseMenu.Positioner>
    </BaseMenu.Portal>
  );
};

Menu.Item = ({ className, ...rest }: MenuItemProps) => {
  return <BaseMenu.Item {...rest} className={join("margo-menu-item", className)} />;
};

Menu.Separator = ({ className, ...rest }: MenuSeparatorProps) => {
  return <BaseMenu.Separator {...rest} className={join("margo-menu-separator", className)} />;
};
