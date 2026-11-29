import { Button as RibButton } from "rib-ui";

import { join } from "../../utils/join/join.js";
import { ButtonClient } from "./button-client.js";

import type { ButtonIconProps, ButtonLabelProps, ButtonProps } from "./type.js";

export const Button = (props: ButtonProps) => <ButtonClient {...props} />;

Button.Icon = ({ children, className }: ButtonIconProps) => (
  <RibButton.Icon className={join("margo-button-icon", className)}>{children}</RibButton.Icon>
);

Button.Label = ({ children, className }: ButtonLabelProps) => (
  <RibButton.Label className={join("margo-button-label", className)}>{children}</RibButton.Label>
);
