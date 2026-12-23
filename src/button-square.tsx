import { ButtonSquareClient } from "./button-square.client.js";
import type { ButtonSquareIconProps, ButtonSquareProps } from "./button-square.type.js";
import { join } from "./join.helper.js";
import { Press } from "./press.js";

export const ButtonSquare = (props: ButtonSquareProps) => {
  return <ButtonSquareClient {...props} />;
};

ButtonSquare.Icon = ({ className, ...rest }: ButtonSquareIconProps) => {
  return <Press.Icon {...rest} className={join("margo-button-square-icon", className)} />;
};
