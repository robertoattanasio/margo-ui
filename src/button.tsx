import { ButtonClient } from "./button.client.js";
import type { ButtonIconProps, ButtonLabelProps, ButtonProps } from "./button.type.js";
import { join } from "./join.helper.js";
import { Press } from "./press.js";

export const Button = (props: ButtonProps) => {
  return <ButtonClient {...props} />;
};

Button.Icon = ({ className, ...rest }: ButtonIconProps) => {
  return <Press.Icon {...rest} className={join("margo-button-icon", className)} />;
};

Button.Label = ({ className, ...rest }: ButtonLabelProps) => {
  return <Press.Label {...rest} className={join("margo-button-label", className)} />;
};
