import type { ButtonMenuIconProps, ButtonMenuLabelProps, ButtonMenuProps } from "./button-menu.type.js";
import { join } from "./join.helper.js";
import { Press } from "./press.js";

export const ButtonMenu = ({ active = false, className, ...rest }: ButtonMenuProps) => {
  return <Press {...rest} data-margo-active={active} className={join("margo-button-menu", className)} />;
};

ButtonMenu.Icon = ({ className, ...rest }: ButtonMenuIconProps) => {
  return <Press.Icon {...rest} className={join("margo-button-menu-icon", className)} />;
};

ButtonMenu.Label = ({ className, ...rest }: ButtonMenuLabelProps) => {
  return <Press.Label {...rest} className={join("margo-button-menu-label", className)} />;
};
