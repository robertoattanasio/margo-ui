import type { ButtonMicroProps } from "./button-micro.type.js";
import { join } from "./join.helper.js";
import { Press } from "./press.js";

export const ButtonMicro = ({ active = false, className, ...rest }: ButtonMicroProps) => {
  return <Press {...rest} data-margo-active={active} className={join("margo-button-micro", className)} />;
};
