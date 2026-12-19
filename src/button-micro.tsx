import { Button as RibButton } from "rib-ui";

import type { ButtonMicroProps } from "./button-micro.type.js";
import { join } from "./join.helper.js";

export const ButtonMicro = ({ active = false, className, ...rest }: ButtonMicroProps) => {
  return <RibButton {...rest} data-margo-active={active} className={join("margo-button-micro", className)} />;
};
